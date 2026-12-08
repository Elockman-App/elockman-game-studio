/**
 * Elockman Game Studio — Universal RevenueCat In-App Purchase Manager
 * Supports Capacitor v7 + @revenuecat/purchases-capacitor v11 across all 5 studio games.
 *
 * Setup per game:
 * 1. Create a free RevenueCat project (free up to $2,500 MTR).
 * 2. Fill RC_KEYS.<gameId>.android ('goog_...') and .ios ('appl_...').
 * 3. Create products in Google Play Console & App Store Connect:
 *    - <prefix>_remove_ads    (Non-Consumable, $2.99) -> Entitlement: "remove_ads"
 *    - <prefix>_starter_pack  (Consumable, $1.99)
 */
(function () {
  'use strict';

  const RC_KEYS = {
    'hipodrom-ahiri': { android: 'goog_RAXroqxBbsnCleYfVhExixiOYrf', ios: '' },
    'ring-tycoon':    { android: 'goog_GyKWAYMjnjRbhbDLwnsjFmSZyPB', ios: '' },
    'orbit-escape':   { android: 'goog_JDiNxEwgIvoXKjwYangySnnmjxN', ios: '' },
    'garaj-efsanesi': { android: 'goog_MvJyctDVnPQRmTDAksPviwMaxCz', ios: '' },
    'kulup-efsanesi': { android: 'goog_MDSJNfjtyPKnYooqAsPhnUsxagX', ios: '' }
  };

  let _gameId = 'hipodrom-ahiri';
  let _prefix = 'hipodrom';
  let _storageKey = 'elockman_hipodrom_remove_ads_v1';
  let _entitlementId = 'remove_ads';
  let _products = {
    REMOVE_ADS: 'hipodrom_remove_ads',
    STARTER_PACK: 'hipodrom_starter_pack'
  };
  let _pricesByProductId = {
    hipodrom_remove_ads: '$2.99',
    hipodrom_starter_pack: '$1.99'
  };

  let _configured = false;
  let _initializing = false;
  let _removeAds = false;
  let _packagesByProductId = {};
  let _onEntitlementChange = null;

  function loadLocalFlag() {
    try {
      _removeAds = localStorage.getItem(_storageKey) === '1';
    } catch (e) {
      _removeAds = false;
    }
  }

  function getPlugin() {
    const cap = window.Capacitor;
    if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return null;
    return (cap.Plugins && cap.Plugins.Purchases) || null;
  }

  function getPlatform() {
    try {
      return window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web';
    } catch (e) {
      return 'web';
    }
  }

  function getApiKey() {
    const entry = RC_KEYS[_gameId] || {};
    const p = getPlatform();
    if (p === 'ios') return entry.ios || '';
    if (p === 'android') return entry.android || '';
    return '';
  }

  function setRemoveAds(active) {
    const next = !!active;
    const changed = _removeAds !== next;
    _removeAds = next;
    try {
      if (next) localStorage.setItem(_storageKey, '1');
      else localStorage.removeItem(_storageKey);
    } catch (e) {}
    if (changed && typeof _onEntitlementChange === 'function') {
      try { _onEntitlementChange(_removeAds); } catch (e) {}
    }
  }

  function applyCustomerInfo(info) {
    const ci = info && info.customerInfo ? info.customerInfo : info;
    if (!ci || !ci.entitlements || !ci.entitlements.active) return false;
    const active = !!ci.entitlements.active[_entitlementId];
    setRemoveAds(active);
    return active;
  }

  async function refreshOfferings(Purchases) {
    try {
      const res = await Purchases.getOfferings();
      const offerings = res && res.offerings ? res.offerings : res;
      const current = offerings && offerings.current;
      const pkgs = (current && current.availablePackages) || [];
      for (const pkg of pkgs) {
        const prod = pkg && pkg.product;
        if (!prod || !prod.identifier) continue;
        _packagesByProductId[prod.identifier] = pkg;
        if (prod.priceString) {
          _pricesByProductId[prod.identifier] = prod.priceString;
        }
      }
    } catch (e) {}
  }

  async function init(opts) {
    if (opts) {
      if (opts.gameId) {
        _gameId = String(opts.gameId);
        _prefix = String(opts.prefix || _gameId.split('-')[0]);
        _storageKey = 'elockman_' + _prefix + '_remove_ads_v1';
      }
      if (opts.removeAdsId || opts.starterPackId) {
        _products.REMOVE_ADS = opts.removeAdsId || (_prefix + '_remove_ads');
        _products.STARTER_PACK = opts.starterPackId || (_prefix + '_starter_pack');
      } else if (opts.gameId) {
        _products.REMOVE_ADS = _prefix + '_remove_ads';
        _products.STARTER_PACK = _prefix + '_starter_pack';
      }
      _pricesByProductId[_products.REMOVE_ADS] = opts.removeAdsPrice || '$2.99';
      _pricesByProductId[_products.STARTER_PACK] = opts.starterPrice || '$1.99';
      if (opts.entitlementId) _entitlementId = opts.entitlementId;
      if (typeof opts.onEntitlementChange === 'function') {
        _onEntitlementChange = opts.onEntitlementChange;
      }
    }

    loadLocalFlag();
    if (_configured || _initializing) return _configured;
    const Purchases = getPlugin();
    const apiKey = getApiKey();
    if (!Purchases || !apiKey) return false;

    _initializing = true;
    try {
      await Purchases.configure({ apiKey });
      _configured = true;
      const info = await Purchases.getCustomerInfo();
      applyCustomerInfo(info);
      await refreshOfferings(Purchases);
      return true;
    } catch (e) {
      return false;
    } finally {
      _initializing = false;
    }
  }

  async function identify(uid) {
    if (!uid || !_configured) return;
    const Purchases = getPlugin();
    if (!Purchases || !Purchases.logIn) return;
    try {
      const res = await Purchases.logIn({ appUserID: String(uid) });
      applyCustomerInfo(res);
    } catch (e) {}
  }

  async function purchase(productId) {
    const Purchases = getPlugin();
    if (!Purchases) return { ok: false, reason: 'web_unsupported' };
    if (!_configured) {
      const ok = await init();
      if (!ok) return { ok: false, reason: 'not_configured' };
    }
    try {
      let res;
      const pkg = _packagesByProductId[productId];
      if (pkg && Purchases.purchasePackage) {
        res = await Purchases.purchasePackage({ aPackage: pkg });
      } else if (Purchases.getProducts && Purchases.purchaseStoreProduct) {
        const prodRes = await Purchases.getProducts({ productIdentifiers: [productId] });
        const list = (prodRes && prodRes.products) || [];
        if (!list.length) return { ok: false, reason: 'product_not_found' };
        res = await Purchases.purchaseStoreProduct({ product: list[0] });
      } else {
        return { ok: false, reason: 'not_configured' };
      }

      if (productId === _products.REMOVE_ADS) {
        applyCustomerInfo(res);
        setRemoveAds(true);
      }
      return { ok: true, productId };
    } catch (e) {
      if (e && (e.userCancelled || e.code === '1' || e.code === 1)) {
        return { ok: false, reason: 'cancelled' };
      }
      return { ok: false, reason: 'error', message: (e && e.message) || '' };
    }
  }

  async function restore() {
    const Purchases = getPlugin();
    if (!Purchases) return { ok: false, reason: 'web_unsupported' };
    if (!_configured) {
      const ok = await init();
      if (!ok) return { ok: false, reason: 'not_configured' };
    }
    try {
      const res = await Purchases.restorePurchases();
      const restoredRemoveAds = applyCustomerInfo(res);
      return { ok: true, removeAds: restoredRemoveAds };
    } catch (e) {
      return { ok: false, reason: 'error', message: (e && e.message) || '' };
    }
  }

  window.ElockmanIAP = {
    get PRODUCTS() { return _products; },
    init,
    identify,
    purchase,
    restore,
    hasRemoveAds: () => _removeAds,
    isNative: () => !!getPlugin(),
    isAvailable: () => !!getPlugin() && !!getApiKey(),
    isConfigured: () => _configured && !!getApiKey(),
    getPrice: (productId, fallback) => _pricesByProductId[productId] || fallback || ''
  };
})();
