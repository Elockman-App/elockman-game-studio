/**
 * Elockman Game Studio — Unified Growth, Analytics, Cross-Promo & Retention Module
 * 1) Analytics bridge: Native Firebase Analytics (if present) + Web GA4 (`gtag`)
 * 2) Cross-Promo modal: Fetches live https://elockmangames.com/promo.json with offline fallback
 * 3) Local Notifications (D1 / D3 / D7): Zero-server retention hooks via @capacitor/local-notifications
 * 4) Web-to-App Conversion Banner: Non-intrusive UTM install CTA when playing on web
 */
(function () {
  'use strict';

  const PROMO_URL = 'https://elockmangames.com/promo.json';
  const WEB_CTA_DISMISS_KEY = 'elockman_web_cta_dismissed_v1';

  const FALLBACK_GAMES = [
    {
      id: 'hipodrom-ahiri',
      name: 'Hipodrom Ahırı',
      nameEn: 'Stable Master: Horse Racing',
      tagline: 'At yetiştir, ahırını büyüt, derbi kazan!',
      taglineEn: 'Breed thoroughbreds & win the derby!',
      androidUrl: 'https://play.google.com/store/apps/details?id=com.hipodrom.ahiri',
      webUrl: 'https://elockmangames.com/games/hipodrom-ahiri/',
      liveOnPlay: true
    },
    {
      id: 'ring-tycoon',
      name: 'Ring Efsanesi',
      nameEn: 'Ring Legend: Boxing Tycoon',
      tagline: 'Boks salonunu kur, şampiyon kemerini kazan!',
      taglineEn: 'Build your boxing gym & claim the belt!',
      androidUrl: 'https://play.google.com/store/apps/details?id=com.elockman.ringtycoon',
      webUrl: 'https://elockmangames.com/games/ring-tycoon/',
      liveOnPlay: false
    },
    {
      id: 'orbit-escape',
      name: 'Orbit Escape',
      nameEn: 'Orbit Escape: Space Survival',
      tagline: 'Asteroitlerden kaç, enerji çekirdeklerini topla!',
      taglineEn: 'Dodge asteroids & survive deep space!',
      androidUrl: 'https://play.google.com/store/apps/details?id=com.elockman.orbitescape',
      webUrl: 'https://elockmangames.com/games/orbit-escape/',
      liveOnPlay: false
    },
    {
      id: 'garaj-efsanesi',
      name: 'Garaj Efsanesi',
      nameEn: 'Garage Legend: Street Racing',
      tagline: '3B aracını modifiye et, drag yarışlarını kazan!',
      taglineEn: 'Tune your 3D ride & win street drag races!',
      androidUrl: 'https://play.google.com/store/apps/details?id=com.elockman.garajefsanesi',
      webUrl: 'https://elockmangames.com/games/garaj-efsanesi/',
      liveOnPlay: false
    },
    {
      id: 'kulup-efsanesi',
      name: 'Kulüp Efsanesi',
      nameEn: 'Club Legend: Football Manager',
      tagline: 'İlk 11\'ini kur, taktiğini seç, kupaları topla!',
      taglineEn: 'Set your XI & lift the league trophy!',
      androidUrl: 'https://play.google.com/store/apps/details?id=com.elockman.kulupefsanesi',
      webUrl: 'https://elockmangames.com/games/kulup-efsanesi/',
      liveOnPlay: false
    }
  ];

  const RETENTION_COPY = {
    'hipodrom-ahiri': {
      tr: [
        ['🐎 Ahırın seni bekliyor!', 'Atların dinlendi, bugünkü derbi yarışına katılmaya hazır!'],
        ['🏆 Derbi Günü!', 'Yeni yarışlar açıldı — ahırına gir ve ikramiyeyi kap!'],
        ['🌟 Efsane Jokey Dönüyor', 'Ahırında yeni taylar ve özel sponsor desteği seni bekliyor.']
      ],
      en: [
        ['🐎 Your Stable Awaits!', 'Your horses are rested and ready for today\'s derby!'],
        ['🏆 Derby Day!', 'Fresh races are open — enter the track and claim the purse!'],
        ['🌟 Time to Race Again', 'Your stable is ready for training and new derby trophies.']
      ]
    },
    'ring-tycoon': {
      tr: [
        ['🥊 Ring Seni Bekliyor!', 'Dövüşçülerin dinlendi, yeni unvan maçı zamanı!'],
        ['🏆 Kemer Maçı Hazır!', 'Salonuna dön ve rakibini nakavt et!'],
        ['🔥 Şampiyonluk Yarışı', 'Yeni rakipler ve büyük ödüllü maçlar seni bekliyor.']
      ],
      en: [
        ['🥊 Back to the Ring!', 'Your fighters are rested and ready for a bout!'],
        ['🏆 Title Fight Ready!', 'Return to your gym and go for the knockout!'],
        ['🔥 Championship Call', 'New contenders and big purse bouts await your corner.']
      ]
    },
    'orbit-escape': {
      tr: [
        ['🚀 Filo Hazır!', 'Yeni asteroit sektöründe rekorunu kırmaya hazır mısın?'],
        ['⚡ Enerji Çekirdekleri', 'Uzay gemin hazır — yeni bir kaçış turu başlat!'],
        ['🌌 Derin Uzay Çağırıyor', 'Geri dön ve en yüksek skorunu geç!']
      ],
      en: [
        ['🚀 Launch Ready!', 'Ready to beat your high score in the asteroid belt?'],
        ['⚡ Energy Cores Await', 'Your ship is charged — jump back into orbit!'],
        ['🌌 Deep Space Calls', 'Return to the cockpit and set a new survival record!']
      ]
    },
    'garaj-efsanesi': {
      tr: [
        ['🏎️ Garajda İş Var!', 'Aracın hazır, yeni sokak drag yarışına çık!'],
        ['🔧 Modifiye Zamanı!', 'Yeni parçalarla beygir gücünü artır ve pisti yak!'],
        ['🏁 Sokak Yarışı Başlıyor', 'Rakipler pistte bekliyor — gazı kökle!']
      ],
      en: [
        ['🏎️ Garage is Open!', 'Your tuned car is ready for a street drag race!'],
        ['🔧 Upgrade Time!', 'Boost your horsepower and dominate the strip!'],
        ['🏁 Race Night', 'Rivals are lined up — jump back into the garage!']
      ]
    },
    'kulup-efsanesi': {
      tr: [
        ['⚽ Maç Günü Geldi!', 'Takımın dinlendi, ilk 11\'ini seç ve sahaya çık!'],
        ['🏆 Lig Yarışı Kızışıyor!', 'Transfer fırsatları ve yeni hafta maçı seni bekliyor.'],
        ['🏟️ Taraftar Seni Bekliyor', 'Kulübünün başına geç ve şampiyonluk yürüyüşünü sürdür!']
      ],
      en: [
        ['⚽ Match Day!', 'Your squad is rested — pick your XI and kick off!'],
        ['🏆 Title Race Heats Up!', 'Transfer targets and the next fixture are ready.'],
        ['🏟️ The Fans Are Waiting', 'Return to the touchline and lead your club to glory!']
      ]
    }
  };

  let _gameId = 'hipodrom-ahiri';
  let _lang = 'tr';
  let _catalog = FALLBACK_GAMES;
  let _inited = false;

  function isNative() {
    try {
      return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    } catch (e) {
      return false;
    }
  }

  function isIos() {
    try {
      return !!(window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'ios');
    } catch (e) {
      return false;
    }
  }

  function withUtm(url, source, campaign) {
    if (!url) return url;
    try {
      const u = new URL(url);
      if (u.hostname.includes('play.google.com')) {
        u.searchParams.set('referrer', `utm_source=${source}&utm_medium=elockman&utm_campaign=${campaign}`);
      } else {
        u.searchParams.set('utm_source', source);
        u.searchParams.set('utm_medium', 'elockman');
        u.searchParams.set('utm_campaign', campaign);
      }
      return u.toString();
    } catch (e) {
      return url;
    }
  }

  function logEvent(name, params) {
    if (!name) return;
    const payload = Object.assign({ game_id: _gameId, platform: isNative() ? 'native' : 'web' }, params || {});
    try {
      if (window.ElockmanCloud && typeof window.ElockmanCloud.logEvent === 'function') {
        window.ElockmanCloud.logEvent(String(name), payload);
      }
    } catch (e) {}
    try {
      const fa = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.FirebaseAnalytics;
      if (fa && typeof fa.logEvent === 'function') {
        fa.logEvent({ name: String(name), params: payload }).catch(() => {});
      }
    } catch (e) {}
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', String(name), payload);
      }
    } catch (e) {}
  }

  async function refreshCatalog() {
    if (isIos()) return;
    try {
      const res = await fetch(PROMO_URL, { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && Array.isArray(data.games) && data.games.length) {
        _catalog = data.games;
      }
    } catch (e) {}
  }

  async function scheduleRetentionNotifications() {
    if (!isNative()) return;
    const LN = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
    if (!LN || typeof LN.schedule !== 'function') return;
    try {
      let perm = await LN.checkPermissions();
      if (perm && perm.display === 'prompt') {
        perm = await LN.requestPermissions();
      }
      if (!perm || perm.display !== 'granted') return;

      const ids = [1001, 1003, 1007];
      try { await LN.cancel({ notifications: ids.map((id) => ({ id })) }); } catch (e) {}

      const langKey = _lang === 'tr' ? 'tr' : 'en';
      const copy = (RETENTION_COPY[_gameId] && RETENTION_COPY[_gameId][langKey]) || RETENTION_COPY['hipodrom-ahiri'][langKey];
      const now = Date.now();
      const offsetsHours = [24, 72, 168];

      await LN.schedule({
        notifications: offsetsHours.map((hrs, idx) => ({
          id: ids[idx],
          title: copy[idx][0],
          body: copy[idx][1],
          schedule: { at: new Date(now + hrs * 3600 * 1000) }
        }))
      });
    } catch (e) {}
  }

  function showCrossPromoModal() {
    const existing = document.getElementById('elockman-promo-modal');
    if (existing) existing.remove();
    const isTr = _lang === 'tr';
    const others = _catalog.filter((g) => g.id !== _gameId);
    const native = isNative();
    const ios = isIos();

    const modal = document.createElement('div');
    modal.id = 'elockman-promo-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(4,9,18,.84);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;color:#f1f5f9;';
    modal.innerHTML = `
      <div style="width:min(480px,100%);max-height:86vh;overflow:auto;background:#101a2e;border:1px solid rgba(232,181,74,.45);border-radius:16px;padding:16px;box-shadow:0 20px 60px rgba(0,0,0,.6);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:16px;color:#e8b54a;">🏛️ ${isTr ? 'Diğer Elockman Oyunları' : 'More Elockman Games'}</strong>
          <button type="button" id="ep-close" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:5px 10px;cursor:pointer;font-weight:700;">✕</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${others.map((g) => {
            const rawUrl = ios ? (g.iosUrl || g.webUrl) : (native ? g.androidUrl : (g.liveOnPlay ? g.androidUrl : g.webUrl));
            const target = withUtm(rawUrl, _gameId, 'cross_promo');
            const cta = ios ? (isTr ? 'İncele' : 'Learn More') : (g.liveOnPlay ? (isTr ? 'Play\'de İndir' : 'Get on Play') : (isTr ? 'İncele / Oyna' : 'Explore / Play'));
            return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);">
              <div style="min-width:0;">
                <div style="font-weight:800;font-size:14px;color:#fff;">${isTr ? g.name : (g.nameEn || g.name)}</div>
                <div style="font-size:12px;color:#94a3b8;margin-top:2px;">${isTr ? g.tagline : (g.taglineEn || g.tagline)}</div>
              </div>
              <a href="${target}" target="_blank" rel="noopener noreferrer" data-promo-id="${g.id}" style="flex-shrink:0;background:linear-gradient(180deg,#ffd868,#d89f2a);color:#1a1405;text-decoration:none;font-weight:800;font-size:12px;padding:7px 11px;border-radius:8px;">${cta}</a>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.id === 'ep-close') modal.remove();
      const link = e.target.closest('a[data-promo-id]');
      if (link) {
        logEvent('cross_promo_click', { target_game: link.getAttribute('data-promo-id') });
      }
    });
    document.body.appendChild(modal);
  }

  function mountWebToAppBanner() {
    if (isNative()) return;
    try {
      if (sessionStorage.getItem(WEB_CTA_DISMISS_KEY) === '1') return;
    } catch (e) {}
    const current = _catalog.find((g) => g.id === _gameId);
    if (!current || !current.liveOnPlay) return;
    if (document.getElementById('elockman-web-cta')) return;

    const isTr = _lang === 'tr';
    const url = withUtm(current.androidUrl, 'elockmangames_web', 'web_to_app_banner');
    const bar = document.createElement('div');
    bar.id = 'elockman-web-cta';
    bar.style.cssText = 'position:fixed;bottom:10px;left:50%;transform:translateX(-50%);z-index:9990;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:999px;background:rgba(15,23,42,.94);border:1px solid rgba(232,181,74,.55);box-shadow:0 8px 24px rgba(0,0,0,.45);color:#f8fafc;font:600 12px/1.2 system-ui,-apple-system,sans-serif;max-width:92vw;';
    bar.innerHTML = `
      <span>📱 ${isTr ? 'Çevrimdışı oyna & bulut kayıt' : 'Play offline & cloud save'}</span>
      <a href="${url}" target="_blank" rel="noopener noreferrer" id="ep-web-install" style="background:linear-gradient(180deg,#ffd868,#d89f2a);color:#1a1405;text-decoration:none;font-weight:800;padding:5px 10px;border-radius:999px;white-space:nowrap;">${isTr ? 'Google Play' : 'Get App'}</a>
      <button type="button" id="ep-web-dismiss" aria-label="Close" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:14px;padding:0 2px;">✕</button>
    `;
    bar.addEventListener('click', (e) => {
      if (e.target.id === 'ep-web-dismiss') {
        try { sessionStorage.setItem(WEB_CTA_DISMISS_KEY, '1'); } catch (err) {}
        bar.remove();
      } else if (e.target.id === 'ep-web-install') {
        logEvent('store_link_click', { placement: 'web_to_app_banner' });
      }
    });
    document.body.appendChild(bar);
  }

  function init(opts) {
    if (opts && opts.gameId) _gameId = String(opts.gameId);
    if (opts && opts.lang) _lang = String(opts.lang).slice(0, 2).toLowerCase();
    if (_inited) return;
    _inited = true;

    refreshCatalog().then(() => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountWebToAppBanner, { once: true });
      } else {
        mountWebToAppBanner();
      }
    });
    scheduleRetentionNotifications();
    logEvent('app_boot', { lang: _lang });
  }

  window.ElockmanGrowth = {
    init,
    setLang: (l) => { _lang = String(l || 'tr').slice(0, 2).toLowerCase(); },
    logEvent,
    showMoreGames: showCrossPromoModal,
    scheduleRetentionNotifications
  };
})();
