/* Elockman Game Studio — Official Dynamic Scripts (i18n, Lightbox, Navigation, Feedback Form) */
document.addEventListener('DOMContentLoaded', function () {
  // Backwards compatibility for old Turkish #stüdyo hash links
  if (window.location.hash && decodeURIComponent(window.location.hash) === '#stüdyo') {
    var targetStudyo = document.getElementById('studyo');
    if (targetStudyo) targetStudyo.scrollIntoView({ behavior: 'smooth' });
  }

  // Mobile menu close on click or tap
  var mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenu) {
    mobileMenu.querySelectorAll('.mobile-menu__links a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.removeAttribute('open');
      });
    });
  }
  document.addEventListener('click', function (e) {
    if (mobileMenu && mobileMenu.hasAttribute('open') && !mobileMenu.contains(e.target)) {
      mobileMenu.removeAttribute('open');
    }
  });

  // Protect game banners, logos, and hero media from right-click context scraping
  document.querySelectorAll('.game-cover, .hero, .site-header img, .footer-brand img').forEach(function (el) {
    el.addEventListener('contextmenu', function (e) {
      e.preventDefault();
    });
  });

  // Unified TR / EN Language Switcher (persisted in localStorage)
  var langButtons = document.querySelectorAll('[data-language]');
  var copyElements = document.querySelectorAll('[data-copy-tr][data-copy-en]');

  function applyLanguage(lang) {
    if (lang !== 'tr' && lang !== 'en') lang = 'tr';
    document.documentElement.lang = lang;
    try { localStorage.setItem('elockman_site_lang', lang); } catch (e) {}

    copyElements.forEach(function (el) {
      var val = el.getAttribute('data-copy-' + lang);
      if (val !== null) el.textContent = val;
    });

    var titleEl = document.querySelector('title[data-title-tr][data-title-en]');
    if (titleEl) {
      document.title = titleEl.getAttribute('data-title-' + lang) || document.title;
    }

    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-language') === lang));
    });
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-language'));
    });
  });

  var initialLang = 'tr';
  try {
    var saved = localStorage.getItem('elockman_site_lang');
    if (saved === 'en' || saved === 'tr') initialLang = saved;
  } catch (e) {}
  applyLanguage(initialLang);

  // Screenshot Lightbox Gallery
  var lightbox = document.getElementById('shotLightbox');
  var lightboxImg = document.getElementById('shotLightboxImg');
  var lightboxCap = document.getElementById('shotLightboxCaption');
  var lightboxClose = document.getElementById('shotLightboxClose');

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('is-open');
  }

  document.querySelectorAll('.shot-thumb').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = btn.getAttribute('data-full') || (btn.querySelector('img') && btn.querySelector('img').src);
      var cap = btn.getAttribute('data-caption-' + document.documentElement.lang) || btn.getAttribute('data-caption') || '';
      if (lightbox && lightboxImg && src) {
        lightboxImg.src = src;
        lightboxImg.alt = cap;
        if (lightboxCap) lightboxCap.textContent = cap;
        lightbox.classList.add('is-open');
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  // Structured Tester Feedback Form (Test Hub)
  var fbForm = document.getElementById('testerFeedbackForm');
  if (fbForm) {
    fbForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var game = (document.getElementById('fbGame') && document.getElementById('fbGame').value) || 'Elockman';
      var device = (document.getElementById('fbDevice') && document.getElementById('fbDevice').value) || '-';
      var os = (document.getElementById('fbOs') && document.getElementById('fbOs').value) || '-';
      var details = (document.getElementById('fbDetails') && document.getElementById('fbDetails').value) || '';
      var subject = encodeURIComponent('[' + game + '] Kapalı Test Geri Bildirimi');
      var body = encodeURIComponent(
        'Oyun / Game: ' + game + '\n' +
        'Cihaz / Device: ' + device + '\n' +
        'OS / Sürüm: ' + os + '\n\n' +
        'Detaylar / Details:\n' + details
      );
      window.location.href = 'mailto:contact@elockmangames.com?subject=' + subject + '&body=' + body;
    });
  }

  // Single-Game Focus Mode for Test Hub (?game=kulup|garaj|ring|orbit|hipodrom)
  var hubTitleEl = document.getElementById('test-title');
  var hubGrid = document.querySelector('.test-grid');
  if (hubTitleEl && hubGrid) {
    var GAME_MAP = {
      kulup: {
        cardId: 'kulup-efsanesi',
        groupUrl: 'https://groups.google.com/g/elockman-kulup-testers',
        nameTr: 'Kulüp Efsanesi: Futbol Menajer',
        nameEn: 'Club Legend: Football Manager',
        fbValue: 'Kulüp Efsanesi'
      },
      garaj: {
        cardId: 'garaj-efsanesi',
        groupUrl: 'https://groups.google.com/g/elockman-garaj-testers',
        nameTr: 'Garaj Efsanesi: Sokak Yarışı',
        nameEn: 'Garage Legend: Street Racing',
        fbValue: 'Garaj Efsanesi'
      },
      ring: {
        cardId: 'ring-efsanesi',
        groupUrl: 'https://groups.google.com/g/elockman-ring-testers',
        nameTr: 'Ring Efsanesi: Boks Menajeri',
        nameEn: 'Ring Legend: Boxing Tycoon',
        fbValue: 'Ring Efsanesi'
      },
      orbit: {
        cardId: 'orbit-escape',
        groupUrl: 'https://groups.google.com/g/elockman-orbit-testers',
        nameTr: 'Elockman: Orbit Escape',
        nameEn: 'Elockman: Orbit Escape',
        fbValue: 'Orbit Escape'
      },
      hipodrom: {
        cardId: 'hipodrom-ahiri',
        groupUrl: 'https://groups.google.com/g/elockman-testers',
        nameTr: 'Hipodrom Ahırı',
        nameEn: 'Hippodrome Stable',
        fbValue: 'Hipodrom Ahırı'
      }
    };
    var params = new URLSearchParams(window.location.search);
    var slug = (params.get('game') || '').trim().toLowerCase();
    var cfg = GAME_MAP[slug];
    if (cfg) {
      var curLang = document.documentElement.lang === 'en' ? 'en' : 'tr';
      var subEl = document.getElementById('hubSubtitle');
      var groupBtn = document.getElementById('hubGroupBtn');
      var groupBtnText = document.getElementById('hubGroupBtnText');
      var availTitle = document.getElementById('available-games');

      hubTitleEl.setAttribute('data-copy-tr', cfg.nameTr + ' — Kapalı Test');
      hubTitleEl.setAttribute('data-copy-en', cfg.nameEn + ' — Closed Test');
      hubTitleEl.textContent = curLang === 'en' ? (cfg.nameEn + ' — Closed Test') : (cfg.nameTr + ' — Kapalı Test');

      if (subEl) {
        subEl.setAttribute('data-copy-tr', '1. Adım: Aşağıdaki butondan ' + cfg.nameTr + ' Google Grubuna katıl. 2. Adım: Web Opt-In ve Google Play indirme adımlarını tamamla.');
        subEl.setAttribute('data-copy-en', 'Step 1: Join the dedicated ' + cfg.nameEn + ' Google Group below. Step 2: Complete Web Opt-In and install from Google Play.');
        subEl.textContent = curLang === 'en' ? subEl.getAttribute('data-copy-en') : subEl.getAttribute('data-copy-tr');
      }
      if (groupBtn) groupBtn.href = cfg.groupUrl;
      if (groupBtnText) {
        groupBtnText.setAttribute('data-copy-tr', '1. ' + cfg.nameTr + ' Grubuna Katıl ↗');
        groupBtnText.setAttribute('data-copy-en', '1. Join ' + cfg.nameEn + ' Group ↗');
        groupBtnText.textContent = curLang === 'en' ? groupBtnText.getAttribute('data-copy-en') : groupBtnText.getAttribute('data-copy-tr');
      }
      if (availTitle) {
        availTitle.setAttribute('data-copy-tr', cfg.nameTr);
        availTitle.setAttribute('data-copy-en', cfg.nameEn);
        availTitle.textContent = curLang === 'en' ? cfg.nameEn : cfg.nameTr;
      }

      var cards = Array.prototype.slice.call(hubGrid.querySelectorAll('.test-card'));
      cards.forEach(function (card) {
        if (card.id !== cfg.cardId) {
          card.style.display = 'none';
          card.setAttribute('data-hidden-by-focus', '1');
        }
      });
      hubGrid.style.gridTemplateColumns = 'minmax(280px, 640px)';
      hubGrid.style.justifyContent = 'center';

      var toggleWrap = document.createElement('div');
      toggleWrap.style.textAlign = 'center';
      toggleWrap.style.marginTop = '18px';
      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'button button--quiet button--small';
      toggleBtn.setAttribute('data-copy-tr', 'Diğer stüdyo oyunlarını da göster');
      toggleBtn.setAttribute('data-copy-en', 'Show all studio games');
      toggleBtn.textContent = curLang === 'en' ? 'Show all studio games' : 'Diğer stüdyo oyunlarını da göster';
      toggleBtn.addEventListener('click', function () {
        cards.forEach(function (c) { c.style.display = ''; });
        hubGrid.style.gridTemplateColumns = '';
        hubGrid.style.justifyContent = '';
        toggleWrap.remove();
      });
      toggleWrap.appendChild(toggleBtn);
      hubGrid.parentNode.appendChild(toggleWrap);

      var fbGameEl = document.getElementById('fbGame');
      if (fbGameEl) fbGameEl.value = cfg.fbValue;
    }
  }

  // Cookie Consent + Conditional GA4 (G-NKHE55TNKG)
  var CONSENT_KEY = 'elockman_cookie_consent';
  var banner = document.getElementById('cookieBanner');
  var btnAccept = document.getElementById('cookieAccept');
  var btnDecline = document.getElementById('cookieDecline');

  function loadGA4() {
    if (window.__elockmanGaLoaded) return;
    window.__elockmanGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', 'G-NKHE55TNKG', { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-NKHE55TNKG';
    document.head.appendChild(s);
  }

  var savedConsent = null;
  try { savedConsent = localStorage.getItem(CONSENT_KEY); } catch (e) {}

  if (savedConsent === 'accepted') {
    loadGA4();
  } else if (savedConsent !== 'declined' && banner) {
    banner.hidden = false;
  }

  if (btnAccept) {
    btnAccept.addEventListener('click', function () {
      try { localStorage.setItem(CONSENT_KEY, 'accepted'); } catch (e) {}
      if (banner) banner.hidden = true;
      loadGA4();
    });
  }
  if (btnDecline) {
    btnDecline.addEventListener('click', function () {
      try { localStorage.setItem(CONSENT_KEY, 'declined'); } catch (e) {}
      if (banner) banner.hidden = true;
    });
  }
});
