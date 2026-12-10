/**
 * Elockman Game Studio — Ortak Firebase Auth & Cloud Firestore Kayıt Katmanı
 * Desteklenen girişler: Misafir (Anonymous), Google (Gmail), Apple + Hesabı Sil.
 * Çevrimdışı ortamda oyunu bloklamaz; internet varken arka planda eşitler.
 */
(function (root) {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyCiXhqPtWwqqkdQcGRK6FBuBohR-t8NbP8',
    authDomain: 'elockman-studio-2026.firebaseapp.com',
    projectId: 'elockman-studio-2026',
    storageBucket: 'elockman-studio-2026.firebasestorage.app',
    messagingSenderId: '1092559334661',
    appId: '1:1092559334661:web:bf36c86ab2dc84a58d1b6c',
    measurementId: 'G-NKHE55TNKG'
  };

  const SDK_VER = '11.1.0';
  const APP_CHECK_SITE_KEY = ''; // Set reCAPTCHA v3 / Enterprise site key in Firebase Console when App Check enforcement is ready
  const SDK_URLS = [
    'vendor/firebase/firebase-app-compat.js',
    'vendor/firebase/firebase-auth-compat.js',
    'vendor/firebase/firebase-firestore-compat.js'
  ];
  const ANALYTICS_SDK_URL = 'vendor/firebase/firebase-analytics-compat.js';
  const APP_CHECK_SDK_URL = 'vendor/firebase/firebase-app-check-compat.js';

  let _cfg = null;
  let _auth = null;
  let _db = null;
  let _analytics = null;
  let _appCheck = null;
  let _user = null;
  let _sdkPromise = null;
  let _syncTimer = null;
  let _lastSyncAt = 0;
  let _lastErr = '';
  let _sessionStarted = false;
  const _analyticsQueue = [];

  function detectPlatform() {
    const cap = root.Capacitor;
    if (cap && typeof cap.getPlatform === 'function') {
      const p = String(cap.getPlatform() || '').toLowerCase();
      if (p === 'ios' || p === 'android') return p;
    }
    return 'web';
  }

  function sanitizeParams(params) {
    const out = {};
    if (!params || typeof params !== 'object') return out;
    const keys = Object.keys(params).slice(0, 20);
    for (const k of keys) {
      const key = String(k).replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 40);
      if (!key) continue;
      const v = params[k];
      if (v === undefined || v === null) continue;
      if (typeof v === 'number' || typeof v === 'boolean') out[key] = v;
      else out[key] = String(v).slice(0, 100);
    }
    return out;
  }

  function flushAnalyticsQueue() {
    if (!_analytics || !_analyticsQueue.length) return;
    while (_analyticsQueue.length) {
      const item = _analyticsQueue.shift();
      try {
        if (item.type === 'event') _analytics.logEvent(item.name, item.params);
        else if (item.type === 'prop') _analytics.setUserProperties(item.props);
      } catch (e) {}
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function ensureSdk() {
    if (_auth && _db) return true;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
    if (!_sdkPromise) {
      _sdkPromise = (async () => {
        if (!root.firebase || !root.firebase.auth || !root.firebase.firestore) {
          for (const u of SDK_URLS) {
            await loadScript(u);
          }
        }
        if (!root.firebase.apps.length) {
          root.firebase.initializeApp(FIREBASE_CONFIG);
        }
        if (APP_CHECK_SITE_KEY) {
          try {
            if (!root.firebase.appCheck) await loadScript(APP_CHECK_SDK_URL);
            if (typeof root.firebase.appCheck === 'function' && !_appCheck) {
              _appCheck = root.firebase.appCheck();
              _appCheck.activate(APP_CHECK_SITE_KEY, true);
            }
          } catch (acErr) {}
        }
        _auth = root.firebase.auth();
        _db = root.firebase.firestore();
        try {
          if (!root.firebase.analytics) await loadScript(ANALYTICS_SDK_URL);
          if (typeof root.firebase.analytics === 'function' && !_analytics) {
            _analytics = root.firebase.analytics();
            flushAnalyticsQueue();
          }
        } catch (anErr) {}
        return true;
      })().catch((err) => {
        _lastErr = err && err.message ? err.message : 'SDK load failed';
        _sdkPromise = null;
        return false;
      });
    }
    return _sdkPromise;
  }

  function logEvent(name, params) {
    try {
      const cleanName = String(name || '').replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 40);
      if (!cleanName) return false;
      const merged = Object.assign(
        {
          game_id: (_cfg && _cfg.gameId) ? String(_cfg.gameId) : 'unknown',
          platform: detectPlatform(),
          app_version: (_cfg && _cfg.version != null) ? String(_cfg.version) : '1'
        },
        sanitizeParams(params)
      );
      if (_analytics) {
        _analytics.logEvent(cleanName, merged);
        return true;
      }
      if (_analyticsQueue.length < 50) {
        _analyticsQueue.push({ type: 'event', name: cleanName, params: merged });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function setUserProperty(props) {
    try {
      const clean = sanitizeParams(props);
      if (_analytics) {
        _analytics.setUserProperties(clean);
        return true;
      }
      if (_analyticsQueue.length < 50) {
        _analyticsQueue.push({ type: 'prop', props: clean });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function docRef(uid) {
    if (!_db || !uid || !_cfg) return null;
    return _db.collection('users').doc(uid).collection('saves').doc(_cfg.gameId);
  }

  async function syncUp() {
    try {
      if (!_cfg || !(await ensureSdk())) return false;
      const u = _auth.currentUser;
      if (!u) return false;
      const stateObj = _cfg.getState();
      const payload = JSON.stringify(stateObj);
      if (payload.length > 500000) return false; // 512KB rule cap
      await docRef(u.uid).set(
        {
          payload,
          updatedAt: Date.now(),
          version: parseInt(_cfg.version, 10) || 1
        },
        { merge: true }
      );
      _lastSyncAt = Date.now();
      _lastErr = '';
      if (_cfg.onStatus) _cfg.onStatus(getStatus());
      return true;
    } catch (e) {
      _lastErr = e && e.message ? e.message : 'Sync failed';
      if (_cfg && _cfg.onStatus) _cfg.onStatus(getStatus());
      return false;
    }
  }

  async function syncDown(forceApply) {
    try {
      if (!_cfg || !(await ensureSdk())) return false;
      const u = _auth.currentUser;
      if (!u) return false;
      const snap = await docRef(u.uid).get();
      if (!snap.exists) return false;
      const data = snap.data();
      if (!data || typeof data.payload !== 'string') return false;
      const cloudState = JSON.parse(data.payload);
      const localState = _cfg.getState();
      const cloudDay = Number(cloudState && cloudState.day) || 0;
      const localDay = Number(localState && localState.day) || 0;
      if (forceApply || cloudDay > localDay) {
        _cfg.applyState(cloudState);
        _lastSyncAt = Date.now();
        if (_cfg.onStatus) _cfg.onStatus(getStatus());
        return true;
      }
      return false;
    } catch (e) {
      _lastErr = e && e.message ? e.message : 'Load failed';
      return false;
    }
  }

  async function signInWithProvider(provider) {
    if (!(await ensureSdk())) {
      throw new Error('İnternet bağlantısı gerekli');
    }
    const cur = _auth.currentUser;
    let res;
    if (cur && cur.isAnonymous) {
      try {
        res = await cur.linkWithPopup(provider);
        await syncUp();
        return res.user;
      } catch (err) {
        if (err && (err.code === 'auth/credential-already-in-use' || err.code === 'auth/email-already-in-use')) {
          res = await _auth.signInWithPopup(provider);
          await syncDown(true);
          return res.user;
        }
        throw err;
      }
    } else {
      res = await _auth.signInWithPopup(provider);
      await syncDown(false);
      await syncUp();
      return res.user;
    }
  }

  async function signInGoogle() {
    const prov = new root.firebase.auth.GoogleAuthProvider();
    return signInWithProvider(prov);
  }

  async function signInApple() {
    const prov = new root.firebase.auth.OAuthProvider('apple.com');
    prov.addScope('email');
    return signInWithProvider(prov);
  }

  async function signOut() {
    if (!(await ensureSdk())) return;
    await _auth.signOut();
    try {
      await _auth.signInAnonymously();
    } catch (e) {}
  }

  async function deleteAccount() {
    if (!(await ensureSdk())) {
      throw new Error('İnternet bağlantısı gerekli');
    }
    const u = _auth.currentUser;
    if (!u) return true;
    const userDoc = _db.collection('users').doc(u.uid);
    const savesSnap = await userDoc.collection('saves').get();
    await Promise.all(savesSnap.docs.map((d) => d.ref.delete()));
    try {
      const profileSnap = await userDoc.collection('profile').get();
      await Promise.all(profileSnap.docs.map((d) => d.ref.delete()));
    } catch (e) {}
    await userDoc.delete();
    try {
      await u.delete();
    } catch (e) {
      if (e && e.code === 'auth/requires-recent-login') {
        throw new Error('Güvenlik gereği hesabınızı silmek için lütfen tekrar giriş yapın.');
      }
      throw e;
    }
    _lastSyncAt = 0;
    try {
      await _auth.signInAnonymously();
    } catch (e) {}
    if (_cfg && _cfg.onStatus) _cfg.onStatus(getStatus());
    return true;
  }

  function scheduleSync() {
    if (_syncTimer) clearTimeout(_syncTimer);
    _syncTimer = setTimeout(() => {
      syncUp();
    }, 5000);
  }

  function getStatus() {
    const u = _user;
    let provider = 'guest';
    if (u && !u.isAnonymous && Array.isArray(u.providerData) && u.providerData.length) {
      const pid = u.providerData[0].providerId || '';
      if (pid.includes('google')) provider = 'google';
      else if (pid.includes('apple')) provider = 'apple';
      else provider = 'linked';
    }
    return {
      ready: !!(_auth && _db),
      online: typeof navigator === 'undefined' ? true : navigator.onLine !== false,
      uid: u ? u.uid : null,
      isAnonymous: u ? !!u.isAnonymous : true,
      email: u && u.email ? u.email : '',
      provider,
      lastSyncAt: _lastSyncAt,
      lastErr: _lastErr
    };
  }

  function init(cfg) {
    _cfg = cfg;
    if (!_sessionStarted) {
      _sessionStarted = true;
      const lang = (typeof navigator !== 'undefined' && navigator.language) ? String(navigator.language).slice(0, 5) : 'unknown';
      logEvent('game_session_start', { lang });
    }
    ensureSdk().then((ok) => {
      if (!ok || !_auth) return;
      _auth.onAuthStateChanged((u) => {
        _user = u;
        if (!u) {
          _auth.signInAnonymously().catch(() => {});
        } else {
          syncDown(false).then((applied) => {
            if (!applied) syncUp();
          });
        }
        if (_cfg && _cfg.onStatus) _cfg.onStatus(getStatus());
      });
    });
  }

  root.ElockmanCloud = {
    init,
    scheduleSync,
    syncUp,
    syncDown,
    signInGoogle,
    signInApple,
    signOut,
    deleteAccount,
    getStatus,
    logEvent,
    setUserProperty
  };
  root.ElockmanAnalytics = {
    logEvent,
    setUserProperty
  };
})(typeof window !== 'undefined' ? window : globalThis);
