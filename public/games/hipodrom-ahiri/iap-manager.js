/**
 * Elockman Game Studio — RevenueCat In-App Purchase Manager (Capacitor v7 / Purchases v11)
 * Pilot: Hipodrom Ahırı (com.hipodrom.ahiri / com.elockman.hipodromahiri)
 *
 * Setup:
 * 1. Create a free project on https://app.revenuecat.com (free up to $2,500 MTR).
 * 2. Paste your public Android (`goog_...`) and iOS (`appl_...`) SDK keys below.
 * 3. Create products in Google Play Console & App Store Connect:
 *    - hipodrom_remove_ads    (Non-Consumable, $2.99) -> Entitlement: "remove_ads"
 *    - hipodrom_starter_pack  (Consumable, $1.99)     -> +25,000 budget & full horse recovery
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'elockman_hipodrom_remove_ads_v1';

  // Public RevenueCat SDK keys (paste from RevenueCat -> Project Settings -> API Keys)
  const RC_KEYS = {
    android: 'goog_RAXroqxBbsnCleYfVhExixiOYrf', // e.g. 'goog_xxxxxxxxxxxxxxxxxxxxxxxx'
    ios: ''      // e.g. 'appl_xxxxxxxxxxxxxxxxxxxxxxxx'
  };

  const PRODUCTS = {
    REMOVE_ADS: 'hipodrom_remove_ads',
    STARTER_PACK: 'hipodrom_starter_pack'
  };

  const ENTITLEMENT_REMOVE_ADS = 'remove_ads';

  let _configured = false;
  let _initializing = false;
  let _removeAds = false;
  let _packagesByProductId = {};
  let _pricesByProductId = {
    [PRODUCTS.REMOVE_ADS]: '$2.99',
    [PRODUCTS.STARTER_PACK]: '$1.99'
  };
  let _onEntitlementChange = null;

  try {
    _removeAds = localStorage.getItem(STORAGE_KEY) === '1';
  } catch (e) {}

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
    const p = getPlatform();
    if (p === 'ios') return RC_KEYS.ios;
    if (p === 'android') return RC_KEYS.android;
    return '';
  }

  function setRemoveAds(active) {
    const next = !!active;
    const changed = _removeAds !== next;
    _removeAds = next;
    try {
      if (next) localStorage.setItem(STORAGE_KEY, '1');
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    if (changed && typeof _onEntitlementChange === 'function') {
      try { _onEntitlementChange(_removeAds); } catch (e) {}
    }
  }

  function applyCustomerInfo(info) {
    const ci = info && info.customerInfo ? info.customerInfo : info;
    if (!ci || !ci.entitlements || !ci.entitlements.active) return false;
    const active = !!ci.entitlements.active[ENTITLEMENT_REMOVE_ADS];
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
    if (opts && typeof opts.onEntitlementChange === 'function') {
      _onEntitlementChange = opts.onEntitlementChange;
    }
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
    if (!Purchases) {
      return { ok: false, reason: 'web_unsupported' };
    }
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

      if (productId === PRODUCTS.REMOVE_ADS) {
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
    if (!Purchases) {
      return { ok: false, reason: 'web_unsupported' };
    }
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
    PRODUCTS,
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
