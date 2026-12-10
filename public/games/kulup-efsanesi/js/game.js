// =========================================================================
// KULÜP EFSANESİ: FUTBOL BAŞKAN & TAKTİK MENAJERİ — CORE ENGINE v2.0
// Elockman Game Studio (com.elockman.kulupefsanesi)
// Developer ID: 6034929488947548242 | Zero-cost HTML5 + Web Audio + Capacitor
// =========================================================================
(function () {
  'use strict';

  const SAVE_KEY = 'elockman_kulup_efsanesi_v2';
  const SEASON_WEEKS = 8;
  const DRILLS_PER_WEEK = 2;
  const PRIVACY_URL = 'https://elockmangames.com/privacy/kulup-efsanesi/';
  const SUPPORT_URL = 'https://elockmangames.com/support.html';
  const SPOTLIGHT_KEY = 'kulup_spotlight_v1';

  // ---------- Platform (Capacitor) ----------
  const CAP = window.Capacitor;
  const IS_APP = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
  const IS_IOS = !!(CAP && CAP.getPlatform && CAP.getPlatform() === 'ios');
  const plugin = (name) => (IS_APP && CAP.Plugins ? CAP.Plugins[name] : null);

  // ---------- Bilingual I18N (TR / EN) ----------
  const LANG_KEY = 'elockman_kulup_lang';
  let LANG = 'tr';
  try {
    const savedL = localStorage.getItem(LANG_KEY);
    if (savedL === 'en' || savedL === 'tr') LANG = savedL;
    else if (IS_APP) {
      const navL = (navigator.language || navigator.userLanguage || '').toLowerCase();
      if (navL && !navL.startsWith('tr')) LANG = 'en';
    }
  } catch (e) { }
  const isEn = () => LANG === 'en';
  const t = (trText, enText) => (isEn() ? enText : trText);

  const KE_UI_I18N = {
    tr: {
      guidePill: '📖 Rehber',
      standingsPill: '📊 Puan',
      guideModalTitle: '📖 MENAJER & TAKTİK REHBERİ',
      gTabGenel: '🎯 Genel Bakış',
      gTabTaktik: '📋 Taktik & Antitez',
      gTabMac: '⚽ Canlı Maç',
      gTabFrikik: '🎯 Frikik & Penaltı',
      gTabFinans: '🏟️ Tesis & Finans',
      gTabAltin: '💡 Altın Kurallar',
      guideCloseCta: 'ANLADIM, SAHAYA DÖN',
      standingsTitle: '📊 SÜPER LİG PUAN CETVELİ',
      colClub: 'Kulüp', colP: 'O', colW: 'G', colD: 'B', colL: 'M', colGD: 'AV', colPts: 'P',
      closeUpper: 'KAPAT',
      htTitle: "⏸️ 45' DEVRE ARASI: SOYUNMA ODASI",
      coachName: 'Kemal Hoca',
      htPrompt: 'Takıma ikinci yarı için ne talimat verelim?',
      htAttack: '🔥 "Hücum Edin, Korkak Oynamayın!"<br><small>Hücum şansı artar, tempoyu yükseltiriz</small>',
      htDefense: '🛡️ "Savunmayı Sıkı Tutun, Skoru Koruyun!"<br><small>Savunma blokları sıklaşır, rakibe boşluk yok</small>',
      htCalm: '🧘 "Sakin Kalın, Pas Oyununu Bırakmayın!"<br><small>Topa sahip olma oranımız artar, kondisyon tasarrufu</small>',
      htSub: '🔄 "Taze Kan Al: Oyuncu Değişikliği Yap!"<br><small>Yorulan oyuncuyu çıkar, tüm takıma +%12 kondisyon tazele</small>',
      crisisTitle: '🚨 KULÜP FİNANSAL KRİZDE!',
      crisisBadge: 'İflas Uyarısı',
      crisisBoard: 'Kemal Hoca & Mali Kurul',
      crisisDesc: 'Kulüp bütçesi borç batağında. Hemen aşağıdaki kriz önlemlerinden birini devreye sokmalıyız.',
      scoutTitle: '🌟 ALTYAPI KEŞİF RAPORU',
      scoutDesc: 'Kemal Hoca ve scout ekibimiz altyapı akademisinden parlayan genç yetenekleri A takıma kazandırmaya hazır.',
      clutchCorner: '🎯 90\'a Plase<br><small>Hassas vuruş</small>',
      clutchPower: '💥 Sert Füze<br><small>Güçlü şut</small>',
      clutchTactic: '🧠 Panenka/Pas<br><small>Akıl oyunu</small>',
      pressTitle: '🎙️ MAÇ ÖNCESİ BASIN TOPLANTISI',
      pressDesc: 'Spor basını ve muhabirler Kemal Hoca ve sizden kritik derbi öncesi açıklama bekliyor.',
      pressEndBtn: 'TOPLANTIYI BİTİR',
      negotiateTitle: '🤝 TRANSFER PAZARLIK MASASI',
      playerProfileTitle: '📋 DETAYLI OYUNCU PROFİLİ',
      onboardQuote: '"Hoş geldiniz Başkanım! Kulübü sıfırdan zirveye birlikte taşıyacağız."',
      onboardList: '<li>👕 <b>Kadro & İdman:</b> Haftada 2 idman hakkın var. Şut idmanı OVR artırır, kamp moral verir, dinlenme kondisyon sağlar.</li><li>📋 <b>Taktik & Antitez:</b> Rakibin oyun tarzına ters gelen diziliş maçta anında <b>+3 güç</b> kazandırır.</li><li>⚽ <b>Maç Günü:</b> Kritik dakikalarda frikik ve penaltıları sen yönlendir, devre arasında taktik fırçası çek!</li><li>🏟️ <b>Tesis & Akademi:</b> Stadyumu büyüt, altyapı akademisinden bedelsiz Türk yıldızları keşfet!</li>',
      onboardLabel: 'Kulübünün Adı',
      onboardStartBtn: '⚽ KULÜBÜ DEVRAL & BAŞLA',
      renameTitle: '✏️ KULÜP ADINI DEĞİŞTİR',
      renameLabel: 'Yeni Kulüp Adı (2-24 karakter)',
      cancelUpper: 'İPTAL',
      saveUpper: '✅ KAYDET',
      resetTitle: '🗑️ KARİYERİ SIFIRLA',
      resetWarn: 'Tüm kariyer ilerlemeniz, kupalarınız, tesisleriniz ve kadronuz kalıcı olarak sıfırlanacaktır. Emin misiniz?',
      giveUpUpper: 'VAZGEÇ',
      confirmResetUpper: '🗑️ EVET, SIFIRLA',
      navKadro: 'Kadro',
      navTaktik: 'Taktik',
      navMac: 'Maç Günü',
      navTesis: 'Kulüp & Tesis',
      navKupa: 'Müzemiz'
    },
    en: {
      guidePill: '📖 Guide',
      standingsPill: '📊 Table',
      guideModalTitle: '📖 MANAGER & TACTICAL GUIDE',
      gTabGenel: '🎯 Overview',
      gTabTaktik: '📋 Tactics & Counter',
      gTabMac: '⚽ Matchday',
      gTabFrikik: '🎯 Set Pieces',
      gTabFinans: '🏟️ Club & Finance',
      gTabAltin: '💡 Golden Rules',
      guideCloseCta: 'GOT IT, BACK TO PITCH',
      standingsTitle: '📊 SUPER LEAGUE STANDINGS',
      colClub: 'Club', colP: 'P', colW: 'W', colD: 'D', colL: 'L', colGD: 'GD', colPts: 'PTS',
      closeUpper: 'CLOSE',
      htTitle: "⏸️ 45' HALF-TIME: DRESSING ROOM",
      coachName: 'Coach Kemal',
      htPrompt: 'What instructions should we give the squad for the second half?',
      htAttack: '🔥 "Push Forward, Play Fearless!"<br><small>Raises scoring chances and match tempo</small>',
      htDefense: '🛡️ "Tighten the Backline, Protect the Lead!"<br><small>Packs defensive blocks and shuts down gaps</small>',
      htCalm: '🧘 "Stay Composed, Keep Passing!"<br><small>Boosts possession control and saves stamina</small>',
      htSub: '🔄 "Fresh Legs: Make Tactical Sub!"<br><small>Restores +12% stamina across the whole squad</small>',
      crisisTitle: '🚨 CLUB FINANCIAL CRISIS!',
      crisisBadge: 'Bankruptcy Warning',
      crisisBoard: 'Coach Kemal & Finance Board',
      crisisDesc: 'Club coffers are deep in the red! Activate an emergency rescue package immediately.',
      scoutTitle: '🌟 ACADEMY SCOUT REPORT',
      scoutDesc: 'Coach Kemal and the scouting network have surfaced promising homegrown prospects ready to promote.',
      clutchCorner: '🎯 Top-Bin Finesse<br><small>Curled precision</small>',
      clutchPower: '💥 Power Blast<br><small>Driven rocket</small>',
      clutchTactic: '🧠 Panenka / Chip<br><small>Mind games</small>',
      pressTitle: '🎙️ PRE-MATCH PRESS CONFERENCE',
      pressDesc: 'Sports journalists await a statement from you and Coach Kemal before kickoff.',
      pressEndBtn: 'END PRESS BRIEFING',
      negotiateTitle: '🤝 TRANSFER NEGOTIATION TABLE',
      playerProfileTitle: '📋 DETAILED PLAYER PROFILE',
      onboardQuote: '"Welcome President! Together we will lift this club from scratch to championship glory."',
      onboardList: '<li>👕 <b>Squad & Drills:</b> Spend 2 weekly training sessions on shooting OVR, tactics boost, or recovery.</li><li>📋 <b>Counter Tactics:</b> Picking the right formation against your rival grants an instant <b>+3 OVR</b> edge.</li><li>⚽ <b>Matchday:</b> Control clutch free kicks and penalties, plus half-time dressing room talks!</li><li>🏟️ <b>Facilities & Youth:</b> Upgrade your arena and scout free homegrown stars from the academy!</li>',
      onboardLabel: 'Your Club Name',
      onboardStartBtn: '⚽ TAKE CHARGE & KICK OFF',
      renameTitle: '✏️ RENAME CLUB',
      renameLabel: 'New Club Name (2-24 chars)',
      cancelUpper: 'CANCEL',
      saveUpper: '✅ SAVE',
      resetTitle: '🗑️ RESET CAREER',
      resetWarn: 'All career progress, trophies, upgrades, and squad data will be permanently erased. Are you sure?',
      giveUpUpper: 'CANCEL',
      confirmResetUpper: '🗑️ YES, RESET',
      navKadro: 'Squad',
      navTaktik: 'Tactics',
      navMac: 'Matchday',
      navTesis: 'Facilities',
      navKupa: 'Trophies'
    }
  };

  function applyLang() {
    document.documentElement.lang = LANG;
    document.title = isEn()
      ? 'Club Legend: Football Chairman & Tactical Manager'
      : 'Kulüp Efsanesi: Futbol Başkan & Taktik Menajeri';
    const langBtn = $('langToggleBtn');
    if (langBtn) langBtn.textContent = isEn() ? '🌐 EN' : '🌐 TR';
    const dict = KE_UI_I18N[LANG] || KE_UI_I18N.tr;
    document.querySelectorAll('[data-ke-i18n]').forEach(el => {
      const k = el.getAttribute('data-ke-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-ke-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-ke-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    const gm = $('guideModal');
    if (gm && gm.classList.contains('show')) {
      const activeG = gm.querySelector('.guide-tab-btn.active')?.getAttribute('data-guide') || 'genel';
      renderGuideSection(activeG);
    }
  }

  function toggleLang() {
    LANG = isEn() ? 'tr' : 'en';
    try { localStorage.setItem(LANG_KEY, LANG); } catch (e) { }
    applyLang();
    renderCurrentTab();
  }

  // ---------- Reklamlar (AdMob + UMP) ----------
  const ADS = {
    test: false,
    rewarded: IS_IOS ? 'ca-app-pub-2933582249051161/8439847236' : 'ca-app-pub-2933582249051161/7649509746',
    inter: IS_IOS ? 'ca-app-pub-2933582249051161/9694265330' : 'ca-app-pub-2933582249051161/1700672357',
    banner: '',
    tRewarded: IS_IOS ? 'ca-app-pub-3940256099942544/1712485313' : 'ca-app-pub-3940256099942544/5224354917',
    tInter: IS_IOS ? 'ca-app-pub-3940256099942544/4411468910' : 'ca-app-pub-3940256099942544/1033173712',
    dailyMax: 5,
    cash: 150000,
    interEvery: 3,
    interGapMs: 180000,
    interMinMatches: 3
  };
  let ADS_OK = false, ADS_BUSY = false, RW_READY = false, IN_READY = false, RW_GOT = false, AD_CLOSED = null, LAST_INTER = 0;
  let PRIVACY_REQUIRED = false;

  async function adsInit() {
    const A = plugin('AdMob');
    if (!A) return;
    try {
      let c = null;
      try {
        c = await A.requestConsentInfo({ tagForUnderAgeOfConsent: false });
        if (c && c.isConsentFormAvailable && c.status === 'REQUIRED') c = await A.showConsentForm();
      } catch (e) { c = null; }
      PRIVACY_REQUIRED = !!(c && c.privacyOptionsRequirementStatus === 'REQUIRED');
      ADS_OK = Boolean(c && (c.canRequestAds === true || (c.canRequestAds !== false && (c.status === 'OBTAINED' || c.status === 'NOT_REQUIRED'))));
      if (!ADS_OK) return;
      await A.initialize({ initializeForTesting: ADS.test, maxAdContentRating: 'General' });
      A.addListener('onRewardedVideoAdReward', () => { RW_GOT = true; });
      for (const ev of ['onRewardedVideoAdDismissed', 'onRewardedVideoAdFailedToShow', 'onInterstitialAdDismissed', 'onInterstitialAdFailedToShow']) {
        A.addListener(ev, () => { if (AD_CLOSED) { const f = AD_CLOSED; AD_CLOSED = null; f(); } });
      }
      adsLoad();
    } catch (e) { ADS_OK = false; }
  }

  function adsLoad() {
    const A = plugin('AdMob');
    if (!A || !ADS_OK) return;
    if (!RW_READY) {
      A.prepareRewardVideoAd({ adId: ADS.test ? ADS.tRewarded : ADS.rewarded, isTesting: ADS.test })
        .then(() => { RW_READY = true; if (S.activeTab === 'tesis' && !matchState.running) renderCurrentTab(); })
        .catch(() => setTimeout(adsLoad, 30000));
    }
    if (!IN_READY) {
      A.prepareInterstitial({ adId: ADS.test ? ADS.tInter : ADS.inter, isTesting: ADS.test })
        .then(() => { IN_READY = true; }).catch(() => { });
    }
  }

  function adsLeftToday() {
    const d = new Date().toDateString();
    if (S.adDate !== d) { S.adDate = d; S.adCount = 0; }
    return ADS.dailyMax - (S.adCount || 0);
  }
  function muteKulupAudioForAd(muted) {
    try {
      if (muted) {
        if (typeof audioBuses !== 'undefined' && audioBuses && audioBuses.master) {
          audioBuses.master.gain.value = 0;
        }
        if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'running') {
          audioCtx.suspend();
        }
      } else {
        if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'suspended' && typeof S !== 'undefined' && S && S.sound && (!S.audio || !S.audio.muted)) {
          audioCtx.resume();
        }
        if (typeof applyBusVolumes === 'function') applyBusVolumes();
      }
    } catch (e) { }
  }

  const KULUP_ADMOB = (typeof window !== 'undefined' && window.ElockmanAdMob)
    ? window.ElockmanAdMob.create({
      gameKey: 'kulup-efsanesi',
      test: ADS.test,
      dailyMax: ADS.dailyMax,
      interEvery: ADS.interEvery,
      interMinRuns: ADS.interMinMatches,
      interGapMs: ADS.interGapMs,
      rewarded: {
        android: 'ca-app-pub-2933582249051161/7649509746',
        ios: 'ca-app-pub-2933582249051161/8439847236'
      },
      interstitial: {
        android: 'ca-app-pub-2933582249051161/1700672357',
        ios: 'ca-app-pub-2933582249051161/9694265330'
      },
      banner: {
        android: ADS.banner,
        ios: ADS.banner
      },
      getDailyRecord: () => {
        const today = new Date().toISOString().slice(0, 10);
        if (typeof S !== 'undefined' && S) {
          if (S.adDate !== today) { S.adDate = today; S.adCount = 0; }
          return { date: S.adDate, count: S.adCount || 0 };
        }
        return { date: today, count: 0 };
      },
      setDailyRecord: (rec) => {
        if (typeof S !== 'undefined' && S && rec) {
          S.adDate = rec.date;
          S.adCount = rec.count;
          if (typeof saveState === 'function') saveState();
        }
      },
      onAudioMute: muteKulupAudioForAd
    })
    : null;

  if (KULUP_ADMOB && !IS_APP) KULUP_ADMOB.init();

  const canReward = () => IS_APP
    ? (ADS_OK && RW_READY && !ADS_BUSY && adsLeftToday() > 0)
    : (KULUP_ADMOB ? KULUP_ADMOB.canReward() : (!ADS_BUSY && adsLeftToday() > 0));
  function adWait() {
    return new Promise(res => {
      AD_CLOSED = res;
      setTimeout(() => { if (AD_CLOSED === res) { AD_CLOSED = null; res(); } }, 120000);
    });
  }

  async function showRewarded(onReward) {
    const A = plugin('AdMob');
    if (!canReward()) {
      adsLoad();
      showToast(adsLeftToday() <= 0 ? 'Bugünkü sponsor hakkın doldu, yarın yine gel Başkanım.' : 'Sponsor yayını şu an hazır değil, biraz sonra dene.');
      return;
    }
    ADS_BUSY = true; RW_GOT = false; RW_READY = false;
    const closed = adWait();
    try { await A.showRewardVideoAd(); } catch (e) { }
    await closed;
    ADS_BUSY = false;
    if (RW_GOT) { S.adCount = (S.adCount || 0) + 1; if (window.ElockmanCloud && typeof window.ElockmanCloud.logEvent === 'function') window.ElockmanCloud.logEvent('ad_rv_complete', { ad_network: 'admob', mode: 'native' }); onReward(); saveState(); }
    else showToast('Yayın tamamlanmadı, sponsor ödemesi yapılmadı.');
    adsLoad();
    if (!matchState.running) renderCurrentTab();
  }

  async function maybeInterstitial() {
    if (S.removeAds || (window.ElockmanIAP && window.ElockmanIAP.hasRemoveAds())) return;
    const A = plugin('AdMob');
    S.matchCount = (S.matchCount || 0) + 1;
    if (!A || !ADS_OK || !IN_READY || ADS_BUSY) return;
    if (S.matchCount < ADS.interMinMatches || S.matchCount % ADS.interEvery) return;
    if (Date.now() - LAST_INTER < ADS.interGapMs) return;
    ADS_BUSY = true; IN_READY = false; LAST_INTER = Date.now();
    const closed = adWait();
    try { await A.showInterstitial(); await closed; if (window.ElockmanCloud && typeof window.ElockmanCloud.logEvent === 'function') window.ElockmanCloud.logEvent('ad_int_show', { ad_network: 'admob', match_count: S.matchCount }); } catch (e) { AD_CLOSED = null; }
    ADS_BUSY = false;
    adsLoad();
  }

  // ---------- Veritabanı (16 Kişilik Tam Kadro: 11 İlk 11 + 5 Yedek - CM 01/02 Özellikleri) ----------
  const DEFAULT_PLAYERS = [
    {
      id: 'p4', name: 'Mert Çelik', pos: 'KL - Çizgi Kalecisi (#1)', slotPos: 'KL', starter: true, ovr: 75, stamina: 98, morale: 88, goals: 0, assists: 0,
      img: 'img/player_4.webp', wage: 10000, trait: '🧤 Çizgi Refleksi', yellowCards: 0, suspended: false,
      finishing: 4, passing: 14, pace: 12, staminaAttr: 16, decisions: 15, tackling: 7,
      reflexes: 18, handling: 16
    },
    {
      id: 'p7', name: 'Gökhan Bindirme', pos: 'SĞB - Hücumcu Bek (#2)', slotPos: 'BEK', starter: true, ovr: 74, stamina: 96, morale: 87, goals: 0, assists: 0,
      img: 'img/player_7.webp', wage: 9000, trait: '🏃 Koridor Motoru', yellowCards: 0, suspended: false,
      finishing: 10, passing: 15, pace: 17, staminaAttr: 18, decisions: 15, tackling: 15
    },
    {
      id: 'p3', name: 'Serdar Demir', pos: 'STP - Hava Hakimi (#4)', slotPos: 'STP', starter: true, ovr: 75, stamina: 96, morale: 86, goals: 0, assists: 0,
      img: 'img/player_3.webp', wage: 10000, trait: '🛡️ Çelik Duvar', yellowCards: 0, suspended: false,
      finishing: 7, passing: 13, pace: 13, staminaAttr: 17, decisions: 16, tackling: 18
    },
    {
      id: 'p11', name: 'Alperen Kaya', pos: 'STP - Sol Stoper (#5)', slotPos: 'STP', starter: true, ovr: 74, stamina: 95, morale: 87, goals: 0, assists: 0,
      img: 'img/player_10.webp', wage: 9000, trait: '🧱 Kademe Ustası', yellowCards: 0, suspended: false,
      finishing: 6, passing: 13, pace: 14, staminaAttr: 16, decisions: 16, tackling: 17
    },
    {
      id: 'p12', name: 'Umut Solkanat', pos: 'SLB - Modern Sol Bek (#3)', slotPos: 'BEK', starter: true, ovr: 74, stamina: 95, morale: 88, goals: 0, assists: 0,
      img: 'img/player_7.webp', wage: 9000, trait: '⚡ Çizgi Bindirmesi', yellowCards: 0, suspended: false,
      finishing: 9, passing: 15, pace: 17, staminaAttr: 17, decisions: 15, tackling: 15
    },
    {
      id: 'p6', name: 'Taylan Önlibero', pos: 'DOS - Orta Saha Kalkanı (#6)', slotPos: 'DOS', starter: true, ovr: 75, stamina: 95, morale: 88, goals: 0, assists: 0,
      img: 'img/player_6.webp', wage: 9500, trait: '⚓ Top Kapma Ustası', yellowCards: 0, suspended: false,
      finishing: 9, passing: 15, pace: 13, staminaAttr: 18, decisions: 16, tackling: 17
    },
    {
      id: 'p13', name: 'Cemil Merkez', pos: 'OS - İki Yönlü Dinamo (#8)', slotPos: 'OS', starter: true, ovr: 74, stamina: 94, morale: 89, goals: 0, assists: 0,
      img: 'img/player_9.webp', wage: 9000, trait: '🔋 Bitmeyen Ciğer', yellowCards: 0, suspended: false,
      finishing: 12, passing: 16, pace: 15, staminaAttr: 19, decisions: 16, tackling: 14
    },
    {
      id: 'p1', name: 'Emre Kaya (K)', pos: 'OOS - Oyun Kurucu (#10)', slotPos: 'OOS', starter: true, ovr: 76, stamina: 95, morale: 90, goals: 0, assists: 0,
      img: 'img/player_1.webp', wage: 12000, trait: '🎯 Duran Top Ustası', yellowCards: 0, suspended: false,
      finishing: 15, passing: 18, pace: 14, staminaAttr: 15, decisions: 17, tackling: 11
    },
    {
      id: 'p5', name: 'Hakan Fırtına', pos: 'SLK - Çevik Kanat (#7)', slotPos: 'SLK', starter: true, ovr: 75, stamina: 94, morale: 89, goals: 0, assists: 0,
      img: 'img/player_5.webp', wage: 10000, trait: '🌪️ Çizgi Delici', yellowCards: 0, suspended: false,
      finishing: 14, passing: 15, pace: 18, staminaAttr: 15, decisions: 14, tackling: 10
    },
    {
      id: 'p14', name: 'Yunus Sağkanat', pos: 'SĞK - İçe Kateden Kanat (#11)', slotPos: 'SGK', starter: true, ovr: 75, stamina: 94, morale: 89, goals: 0, assists: 0,
      img: 'img/player_5.webp', wage: 10000, trait: '✨ Sol Ayak Plase', yellowCards: 0, suspended: false,
      finishing: 15, passing: 16, pace: 18, staminaAttr: 15, decisions: 15, tackling: 9
    },
    {
      id: 'p2', name: 'Victor Okoro', pos: 'SNT - Komple Forvet (#9)', slotPos: 'SNT', starter: true, ovr: 77, stamina: 92, morale: 92, goals: 0, assists: 0,
      img: 'img/player_2.webp', wage: 14000, trait: '⚡ Hızlı Bitirici', yellowCards: 0, suspended: false,
      finishing: 18, passing: 12, pace: 19, staminaAttr: 16, decisions: 15, tackling: 8
    },
    {
      id: 'p15', name: 'Onur Eldiven', pos: 'KL - Yedek Kaleci (#12)', slotPos: 'KL', starter: false, ovr: 71, stamina: 99, morale: 86, goals: 0, assists: 0,
      img: 'img/player_4.webp', wage: 5000, trait: '🧤 Soğukkanlı Yedek', yellowCards: 0, suspended: false,
      finishing: 3, passing: 12, pace: 11, staminaAttr: 15, decisions: 14, tackling: 6,
      reflexes: 16, handling: 15
    },
    {
      id: 'p10', name: 'Kaya Savunmacı', pos: 'STP - Yedek Stoper (#15)', slotPos: 'STP', starter: false, ovr: 72, stamina: 99, morale: 85, goals: 0, assists: 0,
      img: 'img/player_10.webp', wage: 5500, trait: '🧱 Hava Kalkanı', yellowCards: 0, suspended: false,
      finishing: 6, passing: 11, pace: 12, staminaAttr: 16, decisions: 14, tackling: 16
    },
    {
      id: 'p16', name: 'Bora Çiftbek', pos: 'SĞB/SLB - Yedek Bek (#13)', slotPos: 'BEK', starter: false, ovr: 71, stamina: 99, morale: 86, goals: 0, assists: 0,
      img: 'img/player_7.webp', wage: 5000, trait: '🔄 İki Kanat Joker', yellowCards: 0, suspended: false,
      finishing: 8, passing: 13, pace: 16, staminaAttr: 17, decisions: 14, tackling: 14
    },
    {
      id: 'p9', name: 'Kaan Dinamik', pos: 'OS - Yedek Joker (#18)', slotPos: 'OOS', starter: false, ovr: 72, stamina: 99, morale: 87, goals: 0, assists: 0,
      img: 'img/player_9.webp', wage: 6000, trait: '🔄 Taze Kan', yellowCards: 0, suspended: false,
      finishing: 12, passing: 15, pace: 15, staminaAttr: 17, decisions: 15, tackling: 13
    },
    {
      id: 'p8', name: 'Burak Nöbetçi', pos: 'SNT - Yedek Golcü (#19)', slotPos: 'SNT', starter: false, ovr: 73, stamina: 99, morale: 86, goals: 0, assists: 0,
      img: 'img/player_8.webp', wage: 7000, trait: '🔥 Sonradan Girer Atar', yellowCards: 0, suspended: false,
      finishing: 16, passing: 11, pace: 16, staminaAttr: 15, decisions: 14, tackling: 7
    }
  ];

  const SHIRT_SPONSORS = {
    bank: {
      id: 'bank',
      nameTr: '🏦 Anadolu Finans',
      nameEn: '🏦 Anatolian Finance',
      tagTr: 'Garanti Sabit Gelir',
      tagEn: 'Guaranteed Fixed Pay',
      descTr: 'Sonuç ne olursa olsun her maç sonu kasaya +₺45B garanti ödeme yapar.',
      descEn: 'Pays a guaranteed +₺45K fixed fee after every match regardless of result.',
      baseBonus: 45000,
      winBonus: 0,
      goalBonus: 0,
      cupBonus: 0,
      fanBonus: 0
    },
    telecom: {
      id: 'telecom',
      nameTr: '📡 SüperTel 5G',
      nameEn: '📡 SuperTel 5G',
      tagTr: 'Galibiyet & Gol Primi',
      tagEn: 'Win & Goal Multiplier',
      descTr: 'Galibiyette +₺65B ve attığımız her gol başına +₺15B ekstra performans primi öder.',
      descEn: 'Pays +₺65K per victory plus +₺15K for every goal scored by your team.',
      baseBonus: 12000,
      winBonus: 65000,
      goalBonus: 15000,
      cupBonus: 0,
      fanBonus: 150
    },
    airline: {
      id: 'airline',
      nameTr: '✈️ Global Air',
      nameEn: '✈️ Global Airlines',
      tagTr: 'Avrupa & Taraftar Çarpanı',
      tagEn: 'Cup & Fan Prestige',
      descTr: 'Her maç +₺25B taban, Kupa/Avrupa haftalarında +₺95B dev bonus ve +450 yeni taraftar kazandırır.',
      descEn: 'Pays +₺25K base, +₺95K on Cup/European weeks, and attracts +450 fans every match.',
      baseBonus: 25000,
      winBonus: 25000,
      goalBonus: 0,
      cupBonus: 95000,
      fanBonus: 450
    }
  };

  const TICKET_POLICIES = {
    cheap: {
      id: 'cheap',
      nameTr: '🎟️ Halk Günü (₺)',
      nameEn: '🎟️ Fan Day (₺)',
      attendancePct: 98,
      revMult: 0.82,
      ovrBoost: 1.5,
      fanDeltaWin: 450,
      fanDeltaLoss: -150,
      descTr: '%98 Doluluk • Cehennem Taraftar Baskısı (+1.5 Maç Gücü) • +450 Taraftar',
      descEn: '98% Attendance • Intense Home Crowd (+1.5 Match OVR) • +450 Fans'
    },
    normal: {
      id: 'normal',
      nameTr: '⚖️ Standart (₺₺)',
      nameEn: '⚖️ Standard (₺₺)',
      attendancePct: 86,
      revMult: 1.0,
      ovrBoost: 0.5,
      fanDeltaWin: 200,
      fanDeltaLoss: -300,
      descTr: '%86 Doluluk • Dengeli Gişe Geliri (1.0x) ve İç Saha Desteği (+0.5 Güç)',
      descEn: '86% Attendance • Balanced Gate Revenue (1.0x) & Home Support (+0.5 OVR)'
    },
    vip: {
      id: 'vip',
      nameTr: '👑 VIP Tribün (₺₺₺)',
      nameEn: '👑 VIP Pricing (₺₺₺)',
      attendancePct: 72,
      revMult: 1.35,
      ovrBoost: 0,
      fanDeltaWin: 50,
      fanDeltaLoss: -550,
      descTr: '%72 Doluluk • Maksimum Gişe Hasılatı (1.35x Gelir) • Yenilgide taraftar tepkisi',
      descEn: '72% Attendance • Max Gate Revenue (1.35x Cash) • Higher fan backlash on loss'
    }
  };

  const RIVAL_STAR_SCORERS = [
    { id: 'rs1', name: 'Marco Baggio', clubId: 'r1', club: 'Boğaziçi United', goals: 0, assists: 0 },
    { id: 'rs2', name: 'Tarkan Karadeniz', clubId: 'r2', club: 'Kuzey Fırtınası SK', goals: 0, assists: 0 },
    { id: 'rs3', name: 'Lukas Müller', clubId: 'r3', club: 'Körfez Yıldızı FK', goals: 0, assists: 0 },
    { id: 'rs4', name: 'Bozkurt Yılmaz', clubId: 'r4', club: 'Toros Kaplanları', goals: 0, assists: 0 },
    { id: 'rs5', name: 'Melih Başkent', clubId: 'r5', club: 'Başkent Gücü FK', goals: 0, assists: 0 },
    { id: 'rs6', name: 'Efe Zeybek', clubId: 'r6', club: 'Ege Efeleri SK', goals: 0, assists: 0 },
    { id: 'rs7', name: 'Dragan Petrov', clubId: 'r7', club: 'Marmara Dinamo', goals: 0, assists: 0 },
    { id: 'rs8', name: 'Jude Sterling', clubId: 'r8', club: 'Avrupa Elit SK', goals: 0, assists: 0 }
  ];

  const TRANSFER_POOL = [
    {
      id: 't1', name: 'Arda Yıldız', pos: 'OOS - Genç Yetenek (#14)', ovr: 80, price: 600000, wage: 42000,
      img: 'img/player_1.webp', trait: '🎯 90 Köşe Ustası', desc: 'Frikik ve kilit pas sihirbazı. Kritik duran toplarda isabeti zirveye çıkarır.',
      finishing: 16, passing: 19, pace: 16, staminaAttr: 14, decisions: 18, tackling: 10,
      scoutStars: 5, scoutRec: '💎 MUTLAKA ALINMALI • Geleceğin 10 Numarası'
    },
    {
      id: 't2', name: 'Mateo Valverde', pos: 'DOS - Dinamo (#6)', ovr: 82, price: 850000, wage: 50000,
      img: 'img/player_3.webp', trait: '⚡ Pres Canavarı', desc: 'Orta sahada bitmek bilmeyen ciğer gücüyle rakip atakları daha doğmadan keser.',
      finishing: 11, passing: 16, pace: 15, staminaAttr: 20, decisions: 17, tackling: 19,
      scoutStars: 5, scoutRec: '🛡️ TAKIMA SAĞLAMLIK KATAR • Orta Saha Kalkanı'
    },
    {
      id: 't3', name: 'Leandro Silva', pos: 'SNT - Ceza Sahası Tilkisi (#99)', ovr: 85, price: 1350000, wage: 65000,
      img: 'img/player_2.webp', trait: '👑 Elit Bitirici', desc: 'Büyük maçların kaderini tek dokunuşla belirleyen soğukkanlı gol makinesi.',
      finishing: 20, passing: 14, pace: 17, staminaAttr: 15, decisions: 19, tackling: 6,
      scoutStars: 5, scoutRec: '👑 ŞAMPİYONLUK KAZANDIRIR • Süper Ligin En İyisi'
    },
    {
      id: 't4', name: 'Yusuf Kale', pos: 'KL - Penaltı Avcısı (#23)', ovr: 84, price: 1100000, wage: 52000,
      img: 'img/player_4.webp', trait: '🧤 Penaltı Avcısı', desc: 'Köşelere giden en sert topları dahi uzanıp çıkaran panter refleksler.',
      finishing: 3, passing: 15, pace: 12, staminaAttr: 17, decisions: 18, tackling: 8,
      reflexes: 20, handling: 19,
      scoutStars: 5, scoutRec: '🧤 GEÇİT VERMEZ • Milli Takım Kalecisi'
    },
    {
      id: 't5', name: 'Kerem Fırtına', pos: 'SLK - Rüzgar Kanat (#7)', ovr: 81, price: 720000, wage: 45000,
      img: 'img/player_1.webp', trait: '🌪️ Çizgi Delici', desc: 'Dar alandan roket gibi fırlayan dripling kabiliyetiyle rakip bekleri çaresiz bırakır.',
      finishing: 15, passing: 16, pace: 20, staminaAttr: 16, decisions: 15, tackling: 11,
      scoutStars: 4, scoutRec: '⚡ KANATLARI UÇURUR • Yüksek Hız'
    },
    {
      id: 't6', name: 'Barış Demirbilek', pos: 'STP - Lider Stoper (#5)', ovr: 83, price: 950000, wage: 55000,
      img: 'img/player_3.webp', trait: '🦅 Hava Hakimi', desc: 'Hava toplarında geçit vermeyen, kornerlerde ileri çıkıp gol arayan savunma kulesi.',
      finishing: 10, passing: 14, pace: 14, staminaAttr: 18, decisions: 18, tackling: 20,
      scoutStars: 5, scoutRec: '🦅 ÇELİK DUVAR • Kornerlerde Gol Tehdidi'
    },
    {
      id: 't7', name: 'Ferdi Dinamik', pos: 'SLB/SĞB - Modern Bek (#2)', ovr: 83, price: 980000, wage: 54000,
      img: 'img/player_1.webp', trait: '🏃 Bitmeyen Enerji', desc: 'Tüm koridoru tek başına kullanan, hücum ve savunmayı kusursuz bağlayan joker bek.',
      finishing: 12, passing: 17, pace: 18, staminaAttr: 20, decisions: 17, tackling: 16,
      scoutStars: 5, scoutRec: '🏃 İKİ YÖNLÜ JOKER • İki Kanatta da Oynar'
    },
    {
      id: 't8', name: 'Semih Avcı', pos: 'SNT - Yerli Forvet (#19)', ovr: 79, price: 540000, wage: 38000,
      img: 'img/player_2.webp', trait: '💥 Ceza Sahası Füzesi', desc: 'Genç, aç ve mücadeleci. Ceza sahası dışından sert şutlarla kalecileri avlar.',
      finishing: 17, passing: 13, pace: 17, staminaAttr: 16, decisions: 15, tackling: 9,
      scoutStars: 4, scoutRec: '💥 YERLİ GOLCÜ • Gelişime Çok Açık'
    }
  ];

  // 8 Takımlı Süper Lig Rakipleri
  const RIVALS = [
    { id: 'r1', club: 'Boğaziçi United', manager: 'Marco Rossi', style: 'İtalyan Katenaçyo & Kontra', ovr: 72, reward: 220000, img: 'img/rival_1.webp', badge: '🛡️ Savunma Duvarı', best: '4-3-3', tip: 'Kemal Hoca: "Rossi katı kapanır Başkan! 4-3-3 ile kanatlardan yüklenip kilidi açarız."' },
    { id: 'r2', club: 'Kuzey Fırtınası SK', manager: 'Dursun Karadeniz', style: 'Sert Ön Alan Presi', ovr: 75, reward: 280000, img: 'img/rival_2.webp', badge: '🔥 Yüksek Tempo', best: '4-2-3-1', tip: 'Kemal Hoca: "Dursun Hoca boğucu pres yapar. 4-2-3-1 ile orta sahada pas yaparak presi kırarız!"' },
    { id: 'r3', club: 'Körfez Yıldızı FK', manager: 'Hans Richter', style: 'Alman Disiplini & Kanat Akını', ovr: 78, reward: 350000, img: 'img/rival_3.webp', badge: '⚡ Kanat Bindirmesi', best: '3-5-2', tip: 'Kemal Hoca: "Richter kanatları otoban gibi kullanır. 3-5-2 ile orta sahayı kalabalık tutup göbeği kitleyelim!"' },
    { id: 'r4', club: 'Toros Kaplanları', manager: 'Cemil Bozkurt', style: 'Sert İkili Mücadele & Fizik', ovr: 74, reward: 260000, img: 'img/rival_2.webp', badge: '💪 Fizik Gücü', best: '4-4-2', tip: 'Kemal Hoca: "Toroslar fiziksel yıpratma peşinde. 4-4-2 çift forvetle merkezlerine doğrudan baskı kuralım!"' },
    { id: 'r5', club: 'Başkent Gücü FK', manager: 'Selim Usta', style: 'Kısa Pas & Alan Paylaşımı', ovr: 76, reward: 300000, img: 'img/rival_1.webp', badge: '🎯 Taktik Pas', best: '4-2-3-1', tip: 'Kemal Hoca: "Başkent pasla sabrımızı dener. 4-2-3-1 ile 10 numaramız araya kaçacak topları beklesin."' },
    { id: 'r6', club: 'Ege Efeleri SK', manager: 'Levent Zeybek', style: 'Hızlı Hücum & Açık Futbol', ovr: 77, reward: 340000, img: 'img/rival_3.webp', badge: '⚡ Açık Futbol', best: '5-3-2', tip: 'Kemal Hoca: "Ege takımı çok açık oynar. 5-3-2 katenaçyo ile arkalarına sarkıp kontrayla bitiririz!"' },
    { id: 'r7', club: 'Marmara Dinamo', manager: 'Todor Petrov', style: 'Balkan Ekolü & Sert Şutlar', ovr: 79, reward: 400000, img: 'img/rival_2.webp', badge: '☄️ Uzaktan Şut', best: '4-3-3', tip: 'Kemal Hoca: "Petrov uzaktan füze dener. 4-3-3 ile kalecilerini hataya zorlayıp erken gol bulmalıyız."' },
    { id: 'r8', club: 'Avrupa Elit SK', manager: 'Sir Alistair Sterling', style: 'Avrupa Devi • Sezon Finali', ovr: 83, reward: 650000, img: 'img/rival_4.webp', badge: '👑 Avrupa Devi', best: '5-3-2', tip: 'Kemal Hoca: "Sezonun en büyük sınavı! 5-3-2 ile çelik zırh kuşanıp kritik duran toplarda 90\'a vuracağız!"' }
  ];

  const FACILITIES = [
    { id: 'stadium', name: 'Efsane Arena Stadyumu', img: 'img/fac_stadium.webp', baseCost: 250000, bonusDesc: 'Her seviye maç günü bilet gelirini +₺70B artırır.' },
    { id: 'training', name: 'Taktik & İdman Merkezi', img: 'img/fac_training.webp', baseCost: 220000, bonusDesc: 'Şut idmanında OVR artış şansını yükseltir ve takım gücünü destekler.' },
    { id: 'youth', name: 'Anadolu Altyapı Akademisi', img: 'img/fac_youth.webp', baseCost: 180000, bonusDesc: 'Haftalık gelir sağlar (+₺25B/seviye) ve bedelsiz yıldız keşfi şansı sunar.' },
    { id: 'medical', name: 'Spor Hekimliği & Rejenerasyon', img: 'img/fac_medical.webp', baseCost: 160000, bonusDesc: 'Maç sonrası kondisyon kaybını azaltır, dinlenmede ekstra kondisyon kazandırır.' }
  ];
  const FAC_MAX = 5;

  const FORMATIONS = {
    '4-3-3': {
      desc: 'Kanat forvetlerle rakip ceza sahasını abluka altına alır. Katı savunmalara ve katenaçyoya karşı ideal.',
      nodes: [
        { x: 160, y: 200, label: 'KL' },
        { x: 52, y: 156, label: 'SLB' }, { x: 120, y: 164, label: 'STP' }, { x: 200, y: 164, label: 'STP' }, { x: 268, y: 156, label: 'SĞB' },
        { x: 95, y: 110, label: 'OS' }, { x: 160, y: 118, label: 'DOS' }, { x: 225, y: 110, label: 'OOS' },
        { x: 64, y: 54, label: 'SLK' }, { x: 160, y: 42, label: 'SNT' }, { x: 256, y: 54, label: 'SĞK' }
      ]
    },
    '4-2-3-1': {
      desc: 'Çift ön libero ve 10 numara ile dengeli pas oyunu. Ön alanda boğucu pres yapan takımları yıpratır.',
      nodes: [
        { x: 160, y: 200, label: 'KL' },
        { x: 52, y: 158, label: 'SLB' }, { x: 120, y: 165, label: 'STP' }, { x: 200, y: 165, label: 'STP' }, { x: 268, y: 158, label: 'SĞB' },
        { x: 122, y: 128, label: 'DOS' }, { x: 198, y: 128, label: 'DOS' },
        { x: 68, y: 84, label: 'SLK' }, { x: 160, y: 82, label: '10' }, { x: 252, y: 84, label: 'SĞK' },
        { x: 160, y: 40, label: 'SNT' }
      ]
    },
    '3-5-2': {
      desc: 'Kalabalık orta saha ve çift santrfor. Kanat bindirmesi yapan ve orta alanı boş bırakan takımlara üstünlük sağlar.',
      nodes: [
        { x: 160, y: 200, label: 'KL' },
        { x: 92, y: 164, label: 'STP' }, { x: 160, y: 168, label: 'STP' }, { x: 228, y: 164, label: 'STP' },
        { x: 46, y: 110, label: 'KNT' }, { x: 112, y: 118, label: 'OS' }, { x: 160, y: 100, label: 'OOS' }, { x: 208, y: 118, label: 'OS' }, { x: 274, y: 110, label: 'KNT' },
        { x: 122, y: 44, label: 'SNT' }, { x: 198, y: 44, label: 'SNT' }
      ]
    },
    '4-4-2': {
      desc: 'Klasik futbol dengesi ve çift forvet ceza sahası baskısı. Orta sahada sağlam duruş ve direkt forvete geçiş.',
      nodes: [
        { x: 160, y: 200, label: 'KL' },
        { x: 52, y: 158, label: 'SLB' }, { x: 120, y: 165, label: 'STP' }, { x: 200, y: 165, label: 'STP' }, { x: 268, y: 158, label: 'SĞB' },
        { x: 52, y: 110, label: 'SLO' }, { x: 122, y: 115, label: 'OS' }, { x: 198, y: 115, label: 'OS' }, { x: 268, y: 110, label: 'SĞO' },
        { x: 122, y: 46, label: 'SNT' }, { x: 198, y: 46, label: 'SNT' }
      ]
    },
    '5-3-2': {
      desc: 'Çelikten savunma zırhı (Katenaçyo) ve yıldırım hızında kontra. Zorlu deplasmanlarda ve Avrupa devlerine karşı kilit.',
      nodes: [
        { x: 160, y: 200, label: 'KL' },
        { x: 44, y: 152, label: 'WB' }, { x: 102, y: 166, label: 'STP' }, { x: 160, y: 170, label: 'LİB' }, { x: 218, y: 166, label: 'STP' }, { x: 276, y: 152, label: 'WB' },
        { x: 105, y: 114, label: 'OS' }, { x: 160, y: 106, label: 'DOS' }, { x: 215, y: 114, label: 'OS' },
        { x: 124, y: 46, label: 'SNT' }, { x: 196, y: 46, label: 'SNT' }
      ]
    }
  };

  // 8 Takımlı Süper Lig Resmi Fikstürü (Daire Çember Algoritması, 28 Benzersiz Maç)
  const LEAGUE_SCHEDULE = [
    // 1. Hafta (Kullanıcı vs Boğaziçi United)
    [['user', 'r1'], ['r2', 'r7'], ['r3', 'r6'], ['r4', 'r5']],
    // 2. Hafta (Kullanıcı vs Kuzey Fırtınası SK)
    [['user', 'r2'], ['r3', 'r1'], ['r4', 'r7'], ['r5', 'r6']],
    // 3. Hafta (Kullanıcı vs Körfez Yıldızı FK)
    [['user', 'r3'], ['r4', 'r2'], ['r5', 'r1'], ['r6', 'r7']],
    // 4. Hafta (Kullanıcı vs Toros Kaplanları)
    [['user', 'r4'], ['r5', 'r3'], ['r6', 'r2'], ['r7', 'r1']],
    // 5. Hafta (Kullanıcı vs Başkent Gücü FK)
    [['user', 'r5'], ['r6', 'r4'], ['r7', 'r3'], ['r1', 'r2']],
    // 6. Hafta (Kullanıcı vs Ege Efeleri SK)
    [['user', 'r6'], ['r7', 'r5'], ['r1', 'r4'], ['r2', 'r3']],
    // 7. Hafta (Kullanıcı vs Marmara Dinamo)
    [['user', 'r7'], ['r1', 'r6'], ['r2', 'r5'], ['r3', 'r4']]
  ];

  const DEFAULT_TEAMS_DATA = {
    user: { name: 'ANADOLU EFSANE FK', primary: '#10b981', secondary: '#ffffff', stadium: 'Efsane Arena' },
    r1: { name: 'Boğaziçi United', primary: '#1e3a8a', secondary: '#60a5fa', stadium: 'Boğaziçi Park' },
    r2: { name: 'Kuzey Fırtınası SK', primary: '#b91c1c', secondary: '#38bdf8', stadium: 'Fırtına Arena' },
    r3: { name: 'Körfez Yıldızı FK', primary: '#047857', secondary: '#facc15', stadium: 'Körfez Stadyumu' },
    r4: { name: 'Toros Kaplanları', primary: '#c2410c', secondary: '#ffffff', stadium: 'Toros Arena' },
    r5: { name: 'Başkent Gücü FK', primary: '#4338ca', secondary: '#fbbf24', stadium: 'Başkent Stadyumu' },
    r6: { name: 'Ege Efeleri SK', primary: '#059669', secondary: '#f43f5e', stadium: 'Zeybek Park' },
    r7: { name: 'Marmara Dinamo', primary: '#0f172a', secondary: '#e2e8f0', stadium: 'Dinamo Stadyumu' },
    r8: { name: 'Avrupa Elit SK', primary: '#7c3aed', secondary: '#fbbf24', stadium: 'Elit Olimpik Park' }
  };

  function getTeamCustomData(teamId) {
    const def = DEFAULT_TEAMS_DATA[teamId] || { name: teamId, primary: '#10b981', secondary: '#ffffff', stadium: 'Şehir Stadyumu' };
    if (teamId === 'user' && typeof S !== 'undefined' && S && S.clubName) {
      def.name = S.clubName;
    }
    const c = typeof S !== 'undefined' && S && S.customTeams && S.customTeams[teamId];
    return Object.assign({}, def, c || {});
  }

  function initialLeagueTable() {
    return [
      { id: 'user', name: S ? S.clubName : 'ANADOLU EFSANE FK', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, ovr: 76, isUser: true },
      ...RIVALS.slice(0, 7).map(r => {
        const c = getTeamCustomData(r.id);
        return { id: r.id, name: c.name || r.club, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, ovr: r.ovr, isUser: false };
      })
    ];
  }

  function defaultAudioPrefs() {
    return { muted: false, master: 0.85, sfx: 0.9, ambience: 0.75, ui: 0.8, music: 0.75, voice: 0.9, spiker: true };
  }

  function systemPrefersReducedMotion() {
    try {
      return !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      return false;
    }
  }

  function defaultAccessibilityPrefs() {
    const prefersReduced = systemPrefersReducedMotion();
    return {
      shakeStrength: prefersReduced ? 0.0 : 1.0,
      reduceFlash: false,
      reduceMotion: prefersReduced
    };
  }

  function freshState() {
    return {
      v: 2,
      clubName: 'ANADOLU EFSANE FK',
      onboarded: false,
      season: 1,
      week: 1,
      budget: 650000,
      fans: 8500,
      points: 0, wins: 0, draws: 0, losses: 0, streak: 0,
      seasonGF: 0, seasonGA: 0,
      turkiyeThisSeason: false,
      turkiyeCup: { round: 'qf', qfScore: null, sfScore: null, finalScore: null, won: false, active: true },
      championsArena: { qualified: false, sfScore: null, finalScore: null, won: false },
      ticketPolicy: 'normal',
      shirtSponsor: 'bank',
      claimedMissions: [],
      squadFilter: 'ALL',
      rivalScorers: JSON.parse(JSON.stringify(RIVAL_STAR_SCORERS)),
      customTeams: {},
      formation: '4-3-3',
      mentality: 'balanced',
      speech: 'fire',
      tacticPrep: false,
      drillsLeft: DRILLS_PER_WEEK,
      players: JSON.parse(JSON.stringify(DEFAULT_PLAYERS)),
      recruitedIds: [],
      facilities: { stadium: 1, training: 1, youth: 1, medical: 1 },
      trophies: { league: 0, turkiye: 0, europe: 0 },
      history: [],
      activeTab: 'kadro',
      sound: true,
      audio: defaultAudioPrefs(),
      accessibility: defaultAccessibilityPrefs(),
      adDate: '', adCount: 0, matchCount: 0,
      leagueTable: null,
      lastRoundResults: null,
      scoutTalents: [],
      pressDoneThisWeek: false,
      negotiations: {}
    };
  }

  let S = freshState();

  function applyAccessibilityClasses() {
    if (!document.body) return;
    const acc = S.accessibility || defaultAccessibilityPrefs();
    document.body.classList.toggle('reduce-motion', !!acc.reduceMotion);
    document.body.classList.toggle('reduce-flash', !!acc.reduceFlash);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.players) && typeof parsed.budget === 'number') {
          S = Object.assign(freshState(), parsed);
          S.facilities = Object.assign(freshState().facilities, parsed.facilities || {});
          S.trophies = Object.assign(freshState().trophies, parsed.trophies || {});
          S.customTeams = (parsed.customTeams && typeof parsed.customTeams === 'object') ? parsed.customTeams : {};
          S.turkiyeCup = Object.assign({ round: 'qf', won: false, active: true }, parsed.turkiyeCup || {});
          S.championsArena = Object.assign({ qualified: false, won: false }, parsed.championsArena || {});
          S.audio = Object.assign(defaultAudioPrefs(), parsed.audio || {});
          if (parsed.sound === false && (!parsed.audio || parsed.audio.muted === undefined)) {
            S.audio.muted = true;
          }
          S.sound = !S.audio.muted;
          S.accessibility = Object.assign(defaultAccessibilityPrefs(), parsed.accessibility || {});
        }
      }
    } catch (e) { S = freshState(); }
    if (!S.leagueTable || !Array.isArray(S.leagueTable) || S.leagueTable.length < 8) {
      S.leagueTable = initialLeagueTable();
    }
    S.customTeams = S.customTeams || {};
    S.turkiyeCup = Object.assign({ round: 'qf', qfScore: null, sfScore: null, finalScore: null, won: false, active: true }, S.turkiyeCup || {});
    S.championsArena = Object.assign({ qualified: false, sfScore: null, finalScore: null, won: false }, S.championsArena || {});
    S.ticketPolicy = TICKET_POLICIES[S.ticketPolicy] ? S.ticketPolicy : 'normal';
    S.shirtSponsor = SHIRT_SPONSORS[S.shirtSponsor] ? S.shirtSponsor : 'bank';
    S.claimedMissions = Array.isArray(S.claimedMissions) ? S.claimedMissions : [];
    S.squadFilter = S.squadFilter || 'ALL';
    if (!Array.isArray(S.rivalScorers) || S.rivalScorers.length < 8) {
      S.rivalScorers = JSON.parse(JSON.stringify(RIVAL_STAR_SCORERS));
    }
    if (Array.isArray(S.players)) {
      if (S.players.length < 11) {
        const existingIds = new Set(S.players.map(p => p.id));
        DEFAULT_PLAYERS.forEach(dp => {
          if (!existingIds.has(dp.id)) S.players.push(JSON.parse(JSON.stringify(dp)));
        });
      }
      let starterCount = S.players.filter(p => p.starter !== false && !p.suspended).length;
      if (starterCount < 11) {
        S.players.forEach((p, idx) => { p.starter = idx < 11; });
      }
      S.players.forEach((p, idx) => {
        if (p.starter === undefined) p.starter = idx < 11;
        if (p.yellowCards === undefined) p.yellowCards = 0;
        if (p.suspended === undefined) p.suspended = false;
      });
    }
    S.audio = Object.assign(defaultAudioPrefs(), S.audio || {});
    S.sound = !S.audio.muted;
    S.accessibility = Object.assign(defaultAccessibilityPrefs(), S.accessibility || {});
    S.pressDoneThisWeek = Boolean(S.pressDoneThisWeek);
    S.negotiations = (S.negotiations && typeof S.negotiations === 'object') ? S.negotiations : {};
    S.activeTab = S.activeTab || 'kadro';
    applyAccessibilityClasses();
  }

  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { }
    if (window.ElockmanCloud) window.ElockmanCloud.scheduleSync();
    updateHUD();
  }

  // ---------- Yardımcılar ----------
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const avg = (arr, k) => arr.reduce((a, p) => a + (p[k] || 0), 0) / Math.max(1, arr.length);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function formatMoney(n) {
    const sign = n < 0 ? '-' : '';
    const a = Math.abs(n);
    if (a >= 1000000) return sign + '₺' + (a / 1000000).toFixed(2) + 'M';
    if (a >= 1000) return sign + '₺' + Math.round(a / 1000) + (isEn() ? 'K' : 'B');
    return sign + '₺' + Math.round(a);
  }

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ---------- Zengin Web Audio Mixing Graph, Bus Yapısı, Ducking & ZzFX Sentez ----------
  let audioCtx = null;
  let audioBuses = null; // { master, limiter, musicDuck, music, ambienceDuck, ambience, sfx, ui }
  let crowdSource = null;
  let crowdGain = null;
  let crowdFilter = null;
  let crowdBufferCache = null;

  // 0..1 ayar kaydırıcısını karesel (logaritmik/dB uyumlu) kazanca çevirir; 0 => tam sessizlik
  function sliderToGain(slider01) {
    const g = clamp(Number(slider01) || 0, 0, 1);
    return g <= 0 ? 0 : g * g;
  }

  function ensureAudioGraph() {
    if (!audioCtx) {
      const AudioClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioClass) return null;
      audioCtx = new AudioClass();
    }
    if (!audioBuses && audioCtx) {
      const master = audioCtx.createGain();
      const limiter = typeof audioCtx.createDynamicsCompressor === 'function' ? audioCtx.createDynamicsCompressor() : null;
      if (limiter) {
        limiter.threshold.setValueAtTime(-1.5, audioCtx.currentTime);
        limiter.knee.setValueAtTime(3.0, audioCtx.currentTime);
        limiter.ratio.setValueAtTime(12.0, audioCtx.currentTime);
        limiter.attack.setValueAtTime(0.002, audioCtx.currentTime);
        limiter.release.setValueAtTime(0.1, audioCtx.currentTime);
        master.connect(limiter);
        limiter.connect(audioCtx.destination);
      } else {
        master.connect(audioCtx.destination);
      }

      const musicDuck = audioCtx.createGain();
      const music = audioCtx.createGain();
      const ambienceDuck = audioCtx.createGain();
      const ambience = audioCtx.createGain();
      const sfx = audioCtx.createGain();
      const ui = audioCtx.createGain();
      const voice = audioCtx.createGain();

      musicDuck.gain.setValueAtTime(1.0, audioCtx.currentTime);
      ambienceDuck.gain.setValueAtTime(1.0, audioCtx.currentTime);

      music.connect(musicDuck);
      musicDuck.connect(master);
      ambience.connect(ambienceDuck);
      ambienceDuck.connect(master);
      sfx.connect(master);
      ui.connect(master);
      voice.connect(master);

      audioBuses = { master, limiter, musicDuck, music, ambienceDuck, ambience, sfx, ui, voice };
      applyBusVolumes();
      if (window.ZZFX) {
        window.ZZFX.setContext(audioCtx, sfx);
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function getAudioContext() {
    return ensureAudioGraph();
  }

  function applyBusVolumes() {
    if (!audioBuses || !audioCtx) return;
    const prefs = S.audio || defaultAudioPrefs();
    const muted = !S.sound || !!prefs.muted;
    const now = audioCtx.currentTime;
    const mGain = muted ? 0 : sliderToGain(prefs.master);
    const sGain = sliderToGain(prefs.sfx);
    const aGain = sliderToGain(prefs.ambience);
    const uGain = sliderToGain(prefs.ui);
    const muGain = sliderToGain(prefs.music);
    const vGain = (prefs.spiker === false) ? 0 : sliderToGain(prefs.voice !== undefined ? prefs.voice : 0.9);
    try {
      audioBuses.master.gain.cancelScheduledValues(now);
      audioBuses.sfx.gain.cancelScheduledValues(now);
      audioBuses.ambience.gain.cancelScheduledValues(now);
      audioBuses.ui.gain.cancelScheduledValues(now);
      audioBuses.music.gain.cancelScheduledValues(now);
      if (audioBuses.voice) audioBuses.voice.gain.cancelScheduledValues(now);
      if (audioCtx.state !== 'running') {
        audioBuses.master.gain.value = mGain;
        audioBuses.sfx.gain.value = sGain;
        audioBuses.ambience.gain.value = aGain;
        audioBuses.ui.gain.value = uGain;
        audioBuses.music.gain.value = muGain;
        if (audioBuses.voice) audioBuses.voice.gain.value = vGain;
      }
      audioBuses.master.gain.setTargetAtTime(mGain, now, 0.015);
      audioBuses.sfx.gain.setTargetAtTime(sGain, now, 0.015);
      audioBuses.ambience.gain.setTargetAtTime(aGain, now, 0.015);
      audioBuses.ui.gain.setTargetAtTime(uGain, now, 0.015);
      audioBuses.music.gain.setTargetAtTime(muGain, now, 0.015);
      if (audioBuses.voice) audioBuses.voice.gain.setTargetAtTime(vGain, now, 0.015);
    } catch (e) { }
  }

  function duckBus(which, targetGain = 0.35, holdMs = 750, attackSec = 0.025, releaseSec = 0.38) {
    if (!audioBuses || !audioCtx) return;
    const node = which === 'music' ? audioBuses.musicDuck : audioBuses.ambienceDuck;
    try {
      const now = audioCtx.currentTime;
      const atkTau = Math.max(0.008, attackSec * 0.45);
      const relTau = Math.max(0.05, releaseSec * 0.32);
      const holdSec = Math.max(0.05, holdMs / 1000);
      node.gain.cancelScheduledValues(now);
      node.gain.setTargetAtTime(clamp(targetGain, 0.1, 1.0), now, atkTau);
      node.gain.setTargetAtTime(1.0, now + attackSec + holdSec, relTau);
    } catch (e) { }
  }

  function unlockAudio() {
    try {
      const ctx = ensureAudioGraph();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => { });
      }
    } catch (e) { }
  }
  ['click', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => {
    window.addEventListener(ev, unlockAudio, { passive: true });
  });

  // Kesintisiz (click-free) stadyum kalabalığı WAV tamponu:
  // Tam sayı döngü kuantizasyonu + kuyruktan başa kosinüs çapraz geçiş (cosine crossfade)
  function createSeamlessCrowdBuffer(ctx) {
    if (crowdBufferCache && crowdBufferCache.sampleRate === ctx.sampleRate) {
      return crowdBufferCache;
    }
    const sr = ctx.sampleRate;
    const duration = 4.0;
    const totalSamples = Math.round(sr * duration);
    const windowLen = Math.round(sr * 0.25);
    const rawLen = totalSamples + windowLen;
    const raw = new Float32Array(rawLen);

    // 4.0s * 55Hz = 220 tam döngü, 4.0s * 110Hz = 440 tam döngü, 4.0s * 1.5Hz = 6 tam tezahürat dalgası
    const f1 = 55;
    const f2 = 110;
    const chantHz = 1.5;
    let lastBrown = 0;
    let peak = 0.0001;

    for (let i = 0; i < rawLen; i++) {
      const t = i / sr;
      const white = Math.random() * 2 - 1;
      lastBrown = (lastBrown + 0.024 * white) / 1.024;
      const chantEnv = 0.78 + 0.22 * Math.sin(2 * Math.PI * chantHz * t);
      const subWarmth = 0.045 * Math.sin(2 * Math.PI * f1 * t) + 0.025 * Math.sin(2 * Math.PI * f2 * t);
      const sample = (lastBrown * 3.4 * chantEnv) + subWarmth;
      raw[i] = sample;
      const a = Math.abs(sample);
      if (a > peak) peak = a;
    }

    const outBuf = ctx.createBuffer(1, totalSamples, sr);
    const out = outBuf.getChannelData(0);
    const norm = 0.7 / peak;

    for (let i = 0; i < totalSamples; i++) {
      let s = raw[i];
      if (i < windowLen) {
        const p = i / windowLen;
        const fadeIn = Math.sin(0.5 * Math.PI * p);
        const fadeOut = Math.cos(0.5 * Math.PI * p);
        s = s * fadeIn + raw[totalSamples + i] * fadeOut;
      }
      out[i] = s * norm;
    }
    crowdBufferCache = outBuf;
    return outBuf;
  }

  function startCrowdAtmosphere() {
    if (!S.sound || (S.audio && S.audio.muted)) return;
    try {
      const ctx = ensureAudioGraph();
      if (!ctx || !audioBuses) return;
      stopCrowdAtmosphere();

      const buffer = createSeamlessCrowdBuffer(ctx);
      crowdSource = ctx.createBufferSource();
      crowdSource.buffer = buffer;
      crowdSource.loop = true;

      crowdFilter = ctx.createBiquadFilter();
      crowdFilter.type = 'bandpass';
      crowdFilter.frequency.setValueAtTime(420, ctx.currentTime);
      crowdFilter.Q.setValueAtTime(1.5, ctx.currentTime);

      crowdGain = ctx.createGain();
      crowdGain.gain.setValueAtTime(0.001, ctx.currentTime);
      crowdGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.35);

      crowdSource.connect(crowdFilter);
      crowdFilter.connect(crowdGain);
      crowdGain.connect(audioBuses.ambience);
      crowdSource.start();
    } catch (e) { }
  }

  function setCrowdExcitement(level) {
    if (!crowdGain || !crowdFilter || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const exc = clamp(level, 0, 1);
      const targetGain = clamp(0.14 + exc * 0.42, 0.1, 0.6);
      const targetFreq = clamp(380 + exc * 520, 320, 1020);
      crowdGain.gain.cancelScheduledValues(now);
      crowdGain.gain.linearRampToValueAtTime(targetGain, now + 0.25);
      crowdFilter.frequency.cancelScheduledValues(now);
      crowdFilter.frequency.linearRampToValueAtTime(targetFreq, now + 0.25);
    } catch (e) { }
  }

  function stopCrowdAtmosphere() {
    if (crowdSource) {
      try {
        crowdSource.stop();
        crowdSource.disconnect();
      } catch (e) { }
      crowdSource = null;
    }
    if (crowdFilter) {
      try { crowdFilter.disconnect(); } catch (e) { }
      crowdFilter = null;
    }
    if (crowdGain) {
      try { crowdGain.disconnect(); } catch (e) { }
      crowdGain = null;
    }
  }

  // Tekrarlanan SFX'lerde "machine gun" etkisini kıran +/- 1 yarım ton ve +/- 2 dB varyasyon
  function jitterPitch() {
    return 2 ** ((Math.random() * 2 - 1) / 12);
  }
  function jitterGain() {
    return 10 ** (((Math.random() * 2 - 1) * 2) / 20);
  }

  function playZzfxOnBus(busKey, params, opts) {
    if (!window.ZZFX || !audioBuses) return null;
    const bus = audioBuses[busKey] || audioBuses.sfx;
    const o = Object.assign({ volumeScale: 1, rate: 1, pan: 0, loop: false }, opts || {});
    return window.ZZFX.playTo(bus, o, ...params);
  }

  const SPIKER_REPLIES = {
    topCornerGoal: {
      tr: "Doksana astı! İnanılmaz bir füze!",
      en: "Right into the top corner! What a rocket!",
      pitch: 1.18, rate: 1.25, sfx: 'goal'
    },
    miracleSave: {
      tr: "İnanılmaz bir kurtarış! İğne deliğinden çıkardı!",
      en: "Incredible save! Unbelievable goalkeeping!",
      pitch: 1.15, rate: 1.2, sfx: 'save'
    },
    postHit: {
      tr: "Direkler gole izin vermiyor!",
      en: "Rattles the crossbar! Denied by the woodwork!",
      pitch: 1.1, rate: 1.2, sfx: 'post'
    },
    penaltyCall: {
      tr: "Hakem tereddütsüz penaltı noktasını gösterdi!",
      en: "Penalty awarded! The referee points straight to the spot!",
      pitch: 1.12, rate: 1.15, sfx: 'whistle'
    },
    greatHeader: {
      tr: "Muhteşem bir kafa vuruşu!",
      en: "Magnificent header into the danger zone!",
      pitch: 1.14, rate: 1.2, sfx: 'kick'
    },
    lastSecondGoal: {
      tr: "Son saniye golü! Stadyum yıkılıyor!",
      en: "Last second winner! The stadium is erupting!",
      pitch: 1.22, rate: 1.3, sfx: 'goal'
    },
    throughBall: {
      tr: "Harika bir ara pası! Savunma arkasına sarktı!",
      en: "Splendid through ball splitting the defense!",
      pitch: 1.08, rate: 1.18, sfx: 'pass'
    },
    tackleInterception: {
      tr: "Savunma son anda araya girdi!",
      en: "Crucial last-ditch challenge by the defense!",
      pitch: 1.05, rate: 1.15, sfx: 'whistle'
    },
    finalWhistle: {
      tr: "Hakem maçı bitiren son düdüğü çalıyor!",
      en: "Full time! The referee blows the final whistle!",
      pitch: 1.05, rate: 1.1, sfx: 'whistle'
    }
  };

  function triggerSpikerReplik(key, customText) {
    if (!S.sound || (S.audio && S.audio.muted) || (S.audio && S.audio.spiker === false)) return;
    const entry = SPIKER_REPLIES[key];
    const text = customText || (entry ? (isEn() ? entry.en : entry.tr) : key);
    if (!text) return;

    // 1. Procedural Megaphone / Radio Chime via Web Audio on audioBuses.voice
    try {
      const ctx = ensureAudioGraph();
      if (ctx && audioBuses && audioBuses.voice) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1400, now);
        filter.Q.setValueAtTime(3.5, now);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(filter);
        filter.connect(g);
        g.connect(audioBuses.voice);
        osc.start(now);
        osc.stop(now + 0.23);
      }
    } catch (e) { }

    // 2. SpeechSynthesis (Native TTS)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = isEn() ? 'en-US' : 'tr-TR';
        u.pitch = entry ? entry.pitch : 1.1;
        u.rate = entry ? entry.rate : 1.25;
        const vGain = S.audio && S.audio.voice !== undefined ? S.audio.voice : 0.9;
        u.volume = clamp(vGain, 0, 1);
        window.speechSynthesis.speak(u);
      } catch (e) { }
    }

    // 3. Ticker text & Live Announcement
    const tickerEl = $('tickerText');
    if (tickerEl) {
      tickerEl.innerHTML = `🎙️ <b>Spiker:</b> "${esc(text)}"`;
    }
  }

  const UI_SFX_TYPES = new Set(['click', 'tab', 'modalOpen', 'modalClose', 'error', 'haggle']);
  const _uiSfxLastTime = {};
  const _voiceCache = new Map();
  let _activeVoiceSrc = null;

  async function playVoice(name, gainVal = 0.86) {
    if (!S.sound || (S.audio && S.audio.muted) || (S.audio && S.audio.spiker === false)) return;
    try {
      const ctx = ensureAudioGraph();
      if (!ctx || !audioBuses) return;
      if (_activeVoiceSrc) {
        try { _activeVoiceSrc.stop(); } catch (e) { }
        _activeVoiceSrc = null;
      }
      let buf = _voiceCache.get(name);
      if (!buf) {
        const res = await fetch('sfx/' + name);
        if (!res.ok) return;
        const arr = await res.arrayBuffer();
        buf = await ctx.decodeAudioData(arr);
        _voiceCache.set(name, buf);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.setValueAtTime(gainVal, ctx.currentTime);
      src.connect(g);
      g.connect(audioBuses.voice || audioBuses.sfx || ctx.destination);
      src.onended = () => { if (_activeVoiceSrc === src) _activeVoiceSrc = null; };
      _activeVoiceSrc = src;
      src.start();
    } catch (e) { }
  }

  function playSfx(type, opts) {
    if (!S.sound || (S.audio && S.audio.muted)) return false;
    if (UI_SFX_TYPES.has(type)) {
      const tNow = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      if (_uiSfxLastTime[type] !== undefined && (tNow - _uiSfxLastTime[type]) < 45) return false;
      _uiSfxLastTime[type] = tNow;
    }
    try {
      const ctx = ensureAudioGraph();
      if (!ctx || !audioBuses) return false;
      const now = ctx.currentTime;
      const pitchVar = jitterPitch();
      const gainVar = jitterGain();
      const pan = opts && typeof opts.pan === 'number' ? clamp(opts.pan, -0.8, 0.8) : 0;

      if (type === 'whistle') {
        duckBus('ambience', 0.35, 650, 0.02, 0.35);
        const osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator();
        const trill = ctx.createOscillator();
        const trillGain = ctx.createGain();
        const gain = ctx.createGain();

        osc1.type = 'triangle'; osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(2760 * pitchVar, now);
        osc1.frequency.linearRampToValueAtTime(2980 * pitchVar, now + 0.18);
        osc2.frequency.setValueAtTime(3110 * pitchVar, now);
        osc2.frequency.linearRampToValueAtTime(3340 * pitchVar, now + 0.18);

        trill.type = 'sine';
        trill.frequency.setValueAtTime(32, now);
        trillGain.gain.setValueAtTime(45, now);
        trill.connect(trillGain);
        trillGain.connect(osc1.frequency);
        trillGain.connect(osc2.frequency);

        gain.gain.setValueAtTime(0.16 * gainVar, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

        osc1.connect(gain); osc2.connect(gain);
        gain.connect(audioBuses.sfx);

        trill.start(now); osc1.start(now); osc2.start(now);
        trill.stop(now + 0.43); osc1.stop(now + 0.43); osc2.stop(now + 0.43);
      } else if (type === 'goal') {
        duckBus('ambience', 0.28, 1200, 0.025, 0.45);
        // 1. Sub-bass Patlama
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(88, now);
        subOsc.frequency.exponentialRampToValueAtTime(28, now + 0.42);
        subGain.gain.setValueAtTime(0.32, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
        subOsc.connect(subGain); subGain.connect(audioBuses.sfx);
        subOsc.start(now); subOsc.stop(now + 0.47);

        // 2. Patlayan Stadyum Tezahüratı
        const bufferSize = Math.round(ctx.sampleRate * 1.45);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(820, now);
        filter.Q.setValueAtTime(1.3, now);
        const cheerGain = ctx.createGain();
        cheerGain.gain.setValueAtTime(0.28, now);
        cheerGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
        noise.connect(filter); filter.connect(cheerGain); cheerGain.connect(audioBuses.sfx);
        noise.start(now); noise.stop(now + 1.46);

        // 3. Stadyum Korna Fanfarı -> Music Bus
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          g.gain.setValueAtTime(0.11, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.65);
          osc.connect(g); g.connect(audioBuses.music);
          osc.start(now + i * 0.08); osc.stop(now + i * 0.08 + 0.66);
        });

        // 4. ZzFX Gol Kıvılcımı
        playZzfxOnBus('sfx', [0.7, 0.04, 520, 0.01, 0.08, 0.25, 1, 1.5, 6, 0, 260, 0.08, 0.05, 0.1, 0, 0, 0.08, 0.8], { volumeScale: 0.75, pan });
      } else if (type === 'miss') {
        const bufferSize = Math.round(ctx.sampleRate * 0.85);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(680 * pitchVar, now);
        filter.frequency.exponentialRampToValueAtTime(185, now + 0.75);
        filter.Q.setValueAtTime(2.1, now);
        const sighGain = ctx.createGain();
        sighGain.gain.setValueAtTime(0.18 * gainVar, now);
        sighGain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
        noise.connect(filter); filter.connect(sighGain); sighGain.connect(audioBuses.sfx);
        noise.start(now); noise.stop(now + 0.8);
      } else if (type === 'kick') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(178 * pitchVar, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        gain.gain.setValueAtTime(0.26 * gainVar, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain); gain.connect(audioBuses.sfx);
        osc.start(now); osc.stop(now + 0.15);
        playZzfxOnBus('sfx', [0.55, 0.06, 130, 0, 0.01, 0.06, 4, 1.2, -18, 0, 0, 0, 0, 0.3, 0, 0, 0, 0.7, 0.02], { volumeScale: 0.5 * gainVar, rate: pitchVar, pan });
      } else if (type === 'pass') {
        playZzfxOnBus('sfx', [0.38, 0.07, 195, 0, 0.008, 0.045, 0, 1.1, -12, 0, 0, 0, 0, 0.15], { volumeScale: 0.55 * gainVar, rate: pitchVar, pan });
      } else if (type === 'save') {
        duckBus('ambience', 0.48, 420, 0.02, 0.3);
        playZzfxOnBus('sfx', [0.75, 0.05, 240, 0.005, 0.03, 0.14, 4, 1.4, -14, 0, 90, 0.04, 0, 0.4, 0, 0.1, 0, 0.85, 0.03], { volumeScale: 0.85 * gainVar, rate: pitchVar, pan });
      } else if (type === 'post') {
        duckBus('ambience', 0.45, 550, 0.02, 0.35);
        const osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'sine'; osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(1480 * pitchVar, now);
        osc2.frequency.setValueAtTime(2960 * pitchVar, now);
        gain.gain.setValueAtTime(0.2 * gainVar, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc1.connect(gain); osc2.connect(gain); gain.connect(audioBuses.sfx);
        osc1.start(now); osc2.start(now);
        osc1.stop(now + 0.66); osc2.stop(now + 0.66);
      } else if (type === 'cheer') {
        const bufferSize = Math.round(ctx.sampleRate * 0.8);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(540 * pitchVar, now);
        filter.Q.setValueAtTime(1.7, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.linearRampToValueAtTime(0.22 * gainVar, now + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        noise.connect(filter); filter.connect(gain); gain.connect(audioBuses.sfx);
        noise.start(now); noise.stop(now + 0.81);
      } else if (type === 'foul') {
        duckBus('ambience', 0.42, 480, 0.02, 0.3);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(3200 * pitchVar, now);
        osc.frequency.linearRampToValueAtTime(2880 * pitchVar, now + 0.15);
        gain.gain.setValueAtTime(0.15 * gainVar, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain); gain.connect(audioBuses.sfx);
        osc.start(now); osc.stop(now + 0.19);
      } else if (type === 'cash') {
        playZzfxOnBus('sfx', [0.65, 0.04, 1046, 0, 0.03, 0.14, 0, 1.0, 0, 0, 272, 0.05, 0, 0, 0, 0, 0.05, 0.85, 0.02], { volumeScale: 0.75 * gainVar, rate: pitchVar });
      } else if (type === 'trophy' || type === 'cup') {
        duckBus('ambience', type === 'trophy' ? 0.25 : 0.45, type === 'trophy' ? 1300 : 700, 0.02, 0.4);
        const notes = type === 'trophy' ? [523.25, 659.25, 783.99, 1046.50, 1318.51] : [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.085);
          gain.gain.setValueAtTime(0.14, now + idx * 0.085);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.58);
          osc.connect(gain); gain.connect(audioBuses.music);
          osc.start(now + idx * 0.085); osc.stop(now + idx * 0.085 + 0.6);
        });
      } else if (type === 'error') {
        playZzfxOnBus('ui', [0.48, 0.03, 210, 0, 0.02, 0.11, 2, 1.2, -6, 0, -45, 0.04], { volumeScale: 0.6 });
      } else if (type === 'injury' || type === 'crisis') {
        duckBus('ambience', 0.4, 600, 0.02, 0.35);
        playZzfxOnBus('sfx', [0.7, 0.04, 340, 0.01, 0.08, 0.22, 2, 1.3, -4, 0, -110, 0.09, 0.08, 0.05], { volumeScale: 0.8 });
      } else if (type === 'drill') {
        playZzfxOnBus('sfx', [0.6, 0.05, 440, 0.01, 0.04, 0.12, 1, 1.1, 4, 0, 180, 0.06], { volumeScale: 0.75 * gainVar, rate: pitchVar });
      } else if (type === 'tab') {
        playZzfxOnBus('ui', [0.42, 0.06, 520, 0, 0.01, 0.04, 1, 1.2, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0.8], { volumeScale: 0.55 * gainVar, rate: pitchVar });
      } else if (type === 'modalOpen') {
        playZzfxOnBus('ui', [0.45, 0.04, 420, 0, 0.015, 0.07, 0, 1.0, 9, 0, 140, 0.03], { volumeScale: 0.6 });
      } else if (type === 'modalClose') {
        playZzfxOnBus('ui', [0.38, 0.04, 480, 0, 0.01, 0.06, 0, 1.0, -9], { volumeScale: 0.55 });
      } else if (type === 'haggle') {
        playZzfxOnBus('ui', [0.5, 0.05, 640, 0, 0.02, 0.09, 1, 1.1, 0, 0, 120, 0.04], { volumeScale: 0.65 * gainVar, rate: pitchVar });
      } else {
        // Retro CM 01/02 UI Klik (ZzFX, pitch + gain jitter)
        playZzfxOnBus('ui', [0.45, 0.05, 680, 0, 0.008, 0.032, 1, 1.2, -14], { volumeScale: 0.55 * gainVar, rate: pitchVar });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  // ---------- Game Feel (Juice): Trauma Shake, Hit-Stop, Flash Guard, Feedback Bundles ----------
  const cameraState = {
    trauma: 0,
    t: 0,
    decay: 1.6,        // real-time trauma decay / s (trauma 1.0 -> 0 in ~0.625s)
    maxOffsetX: 11,
    maxOffsetY: 8,
    maxRoll: 0.045,    // radians
    offsetX: 0,
    offsetY: 0,
    roll: 0,
    zoom: 1.0,
    targetZoom: 1.0
  };

  let matchTimeScale = 1.0;
  let _hitStopId = 0;
  let _simTickAccum = 0;
  let _postMatchModalTimer = null;
  let _flashTimestamps = [];
  let _lastHudSnapshot = { budget: null, ovr: null, fans: null };

  function getShakeStrength() {
    const acc = S.accessibility || defaultAccessibilityPrefs();
    if (acc.reduceMotion) return 0;
    return clamp(Number(acc.shakeStrength !== undefined ? acc.shakeStrength : 1.0), 0, 1);
  }

  function addTrauma(amount) {
    cameraState.trauma = clamp(cameraState.trauma + (Number(amount) || 0), 0, 1);
  }

  function updateCameraTrauma(realDt) {
    const dt = Math.max(0, Number(realDt) || 0);
    if (cameraState.trauma > 0) {
      cameraState.trauma = Math.max(0, cameraState.trauma - cameraState.decay * dt);
      const strength = getShakeStrength();
      const shake = cameraState.trauma * cameraState.trauma * strength;
      cameraState.t += dt * 32.0;
      if (cameraState.trauma === 0 || shake === 0) {
        cameraState.offsetX = 0;
        cameraState.offsetY = 0;
        cameraState.roll = 0;
      } else {
        cameraState.offsetX = cameraState.maxOffsetX * shake * Math.sin(cameraState.t * 1.7);
        cameraState.offsetY = cameraState.maxOffsetY * shake * Math.sin(cameraState.t * 2.3);
        cameraState.roll = cameraState.maxRoll * shake * Math.sin(cameraState.t * 1.1);
      }
    } else {
      cameraState.offsetX = 0;
      cameraState.offsetY = 0;
      cameraState.roll = 0;
    }
    const zoomRate = 1 - Math.exp(-8.5 * dt);
    cameraState.zoom += (cameraState.targetZoom - cameraState.zoom) * zoomRate;
    cameraState.targetZoom += (1.0 - cameraState.targetZoom) * (1 - Math.exp(-5.0 * dt));
    if (Math.abs(cameraState.zoom - 1.0) < 0.0005 && Math.abs(cameraState.targetZoom - 1.0) < 0.0005) {
      cameraState.zoom = 1.0;
      cameraState.targetZoom = 1.0;
    }
  }

  function triggerHitStop(durationSec = 0.08, slowFactor = 0.05) {
    if (matchState.instantMode) return;
    _hitStopId++;
    const myId = _hitStopId;
    _simTickAccum = 0;
    matchTimeScale = clamp(slowFactor, 0.01, 1.0);
    setTimeout(() => {
      if (myId === _hitStopId) {
        matchTimeScale = 1.0;
        _simTickAccum = 0;
      }
    }, Math.max(10, Math.round(durationSec * 1000)));
  }

  function triggerArenaFlash(tier) {
    const arena = document.querySelector('.match-arena');
    if (!arena) return;
    const now = Date.now();
    _flashTimestamps = _flashTimestamps.filter(ts => now - ts < 1000);
    if (_flashTimestamps.length >= 3) return; // WCAG 2.3.1: max 3 flashes/sec
    _flashTimestamps.push(now);

    const acc = S.accessibility || defaultAccessibilityPrefs();
    const cls = acc.reduceFlash ? 'goal-glow' : 'goal-flash';
    arena.classList.remove('goal-flash', 'goal-glow');
    void arena.offsetWidth;
    arena.classList.add(cls);
    clearTimeout(triggerArenaFlash._t);
    triggerArenaFlash._t = setTimeout(() => {
      arena.classList.remove('goal-flash', 'goal-glow');
    }, tier === 'large' ? 320 : 180);
  }

  function popElement(el) {
    if (!el) return;
    if (S.accessibility && S.accessibility.reduceMotion) return;
    el.classList.remove('ke-pop');
    void el.offsetWidth;
    el.classList.add('ke-pop');
  }

  function spawnFloatPop(text, color) {
    if (S.accessibility && S.accessibility.reduceMotion) return;
    if (!document.body) return;
    const div = document.createElement('div');
    div.className = 'ke-float-pop';
    div.textContent = text;
    if (color) div.style.color = color;
    document.body.appendChild(div);
    setTimeout(() => { if (div.parentNode) div.parentNode.removeChild(div); }, 980);
  }

  function emitFeedback(tier, opts) {
    const o = opts || {};
    const t = tier === 'large' ? 'large' : tier === 'medium' ? 'medium' : 'small';
    const allowMatchFx = !!(matchState.running || o.camera);
    const suppressInstantFx = !!matchState.instantMode;

    if (t === 'small') {
      if (allowMatchFx && !suppressInstantFx) {
        addTrauma(o.trauma !== undefined ? o.trauma : 0.14);
        if (o.particles !== false && matchState.running) spawnPitchParticles(o.x, o.y, 4, o.particleColors || ['#ffffff', '#34d399']);
      }
      if (o.toast) showToast(o.toast);
      if (o.popText) spawnFloatPop(o.popText, o.popColor);
      if (o.haptic && !suppressInstantFx) haptic(false);
      if (o.sfx && !suppressInstantFx) playSfx(o.sfx, o.sfxOpts);
    } else if (t === 'medium') {
      if (allowMatchFx && !suppressInstantFx) {
        addTrauma(o.trauma !== undefined ? o.trauma : 0.38);
        if (!o.noHitStop) triggerHitStop(0.048, 0.08);
        if (!(S.accessibility && S.accessibility.reduceMotion)) cameraState.targetZoom = Math.max(cameraState.targetZoom, 1.028);
        if (o.particles !== false && matchState.running) spawnPitchParticles(o.x, o.y, 10, o.particleColors || ['#fbbf24', '#ffffff', '#38bdf8']);
        if (o.flash) triggerArenaFlash('medium');
        if (o.popup && matchState.running) addCanvasPopup(o.popup, o.x, o.y, o.popupColor || '#fde68a');
      }
      if (o.toast) showToast(o.toast);
      if (o.popText) spawnFloatPop(o.popText, o.popColor);
      if (o.haptic && !suppressInstantFx) haptic(false);
      if (o.sfx && !suppressInstantFx) playSfx(o.sfx, o.sfxOpts);
    } else {
      if (allowMatchFx && !suppressInstantFx) {
        addTrauma(o.trauma !== undefined ? o.trauma : 0.85);
        if (!o.noHitStop) triggerHitStop(0.115, 0.05);
        if (!(S.accessibility && S.accessibility.reduceMotion)) cameraState.targetZoom = Math.max(cameraState.targetZoom, 1.065);
        if (o.particles !== false && matchState.running) spawnPitchParticles(o.x, o.y, 32, o.particleColors || ['#fbbf24', '#34d399', '#38bdf8', '#ffffff', '#f59e0b']);
        if (o.flash !== false) triggerArenaFlash('large');
        if (o.popup && matchState.running) addCanvasPopup(o.popup, o.x, o.y, o.popupColor || '#fbbf24');
      }
      if (o.toast) showToast(o.toast);
      if (o.popText) spawnFloatPop(o.popText, o.popColor);
      if (o.haptic !== false && !suppressInstantFx) haptic(true);
      if (o.sfx && !suppressInstantFx) playSfx(o.sfx, o.sfxOpts);
    }
  }

  // ---------- CM 01/02 Oyuncu Özellikleri Hesaplama & Çizim Yardımcıları ----------
  function getPlayerAttrs(p) {
    const isGk = p.pos && (p.pos.startsWith('KL') || p.pos.includes('Kaleci'));
    const isFwd = p.pos && (p.pos.startsWith('SNT') || p.pos.includes('Forvet'));
    const isMid = p.pos && (p.pos.includes('OS') || p.pos.includes('Kanat'));
    const isDef = p.pos && (p.pos.includes('STP') || p.pos.includes('Bek') || p.pos.includes('Defans'));
    const base = Math.round(clamp((p.ovr - 50) / 2.2, 8, 19));

    return {
      finishing: p.finishing || (isFwd ? clamp(base + 2, 13, 20) : isMid ? clamp(base - 1, 9, 16) : clamp(base - 5, 4, 11)),
      passing: p.passing || (isMid ? clamp(base + 2, 13, 20) : isDef ? clamp(base - 1, 9, 15) : clamp(base, 10, 17)),
      pace: p.pace || (p.trait && p.trait.includes('Hızlı') ? clamp(base + 3, 14, 20) : clamp(base, 10, 18)),
      staminaAttr: p.staminaAttr || clamp(base + 1, 11, 20),
      decisions: p.decisions || clamp(base, 10, 19),
      tackling: p.tackling || (isDef ? clamp(base + 3, 14, 20) : isMid ? clamp(base, 10, 16) : clamp(base - 6, 3, 11)),
      reflexes: p.reflexes || (isGk ? clamp(base + 3, 14, 20) : 5),
      handling: p.handling || (isGk ? clamp(base + 2, 13, 19) : 4)
    };
  }

  function renderAttrsHTML(p) {
    const a = getPlayerAttrs(p);
    const isGk = p.pos && (p.pos.startsWith('KL') || p.pos.includes('Kaleci'));
    const tag = (val) => {
      const cls = val >= 16 ? 'elite' : val >= 12 ? 'good' : 'avg';
      return `<span class="attr-val ${cls}">${val}</span>`;
    };

    if (isGk) {
      return `
        <div class="attr-grid">
          <div class="attr-row"><span>Refleksler:</span> ${tag(a.reflexes)}</div>
          <div class="attr-row"><span>Top Tutma & Birebir:</span> ${tag(a.handling)}</div>
          <div class="attr-row"><span>Karar Alma:</span> ${tag(a.decisions)}</div>
          <div class="attr-row"><span>Pas & Degaj:</span> ${tag(a.passing)}</div>
          <div class="attr-row"><span>Çeviklik & Sürat:</span> ${tag(a.pace)}</div>
          <div class="attr-row"><span>Dayanıklılık:</span> ${tag(a.staminaAttr)}</div>
        </div>`;
    }

    return `
      <div class="attr-grid">
        <div class="attr-row"><span>Bitiricilik:</span> ${tag(a.finishing)}</div>
        <div class="attr-row"><span>Pas Dağıtımı:</span> ${tag(a.passing)}</div>
        <div class="attr-row"><span>Sürat & Hız:</span> ${tag(a.pace)}</div>
        <div class="attr-row"><span>Top Çalma / Müdahale:</span> ${tag(a.tackling)}</div>
        <div class="attr-row"><span>Karar Alma:</span> ${tag(a.decisions)}</div>
        <div class="attr-row"><span>Dayanıklılık:</span> ${tag(a.staminaAttr)}</div>
      </div>`;
  }

  function haptic(strong) {
    const H = plugin('Haptics');
    if (H) { try { H.impact({ style: strong ? 'HEAVY' : 'LIGHT' }); } catch (e) { } }
  }

  // ---------- Güç ve Finans Hesaplamaları ----------
  function weeklyWages() { return S.players.reduce((a, p) => a + (p.wage || 0), 0); }

  function getActiveStarters() {
    const active = S.players.filter(p => p.starter !== false && !p.suspended);
    return active.length >= 11 ? active.slice(0, 11) : S.players.slice(0, 11);
  }

  function getBenchPlayers() {
    const starters = new Set(getActiveStarters().map(p => p.id));
    return S.players.filter(p => !starters.has(p.id));
  }

  function getTeamOvr() {
    const pool = getActiveStarters();
    return Math.round(avg(pool, 'ovr') + (S.facilities.training - 1) * 1.0);
  }

  function getCurrentRival() {
    const idx = (S.week - 1) % RIVALS.length;
    const base = RIVALS[idx];
    const seasonBoost = (S.season - 1) * 3;
    const custom = getTeamCustomData(base.id);
    return Object.assign({}, base, {
      club: custom.name || base.club,
      stadium: custom.stadium || 'Şehir Stadyumu',
      kitPrimary: custom.primary || '#ef4444',
      kitSecondary: custom.secondary || '#fde68a',
      ovr: base.ovr + seasonBoost,
      reward: Math.round(base.reward * (1 + (S.season - 1) * 0.25))
    });
  }

  function matchStrength(rival) {
    const pool = getActiveStarters();
    let str = getTeamOvr();
    str *= 0.86 + 0.14 * (avg(pool, 'stamina') / 100);
    str += (avg(pool, 'morale') - 85) * 0.12;
    if (rival.best === 'any' || rival.best === S.formation) str += 3;
    if (S.tacticPrep) str += 2;
    if (S.speech === 'fire' && rival.id === 'r8') str += 2.0;
    const tp = TICKET_POLICIES[S.ticketPolicy] || TICKET_POLICIES.normal;
    str += (tp.ovrBoost || 0);
    return str;
  }

  // ---------- Modal Stack & Focus Yönetimi (game-ui-ux) ----------
  const modalStack = [];
  const NON_DISMISSIBLE_MODALS = new Set(['onboardModal', 'financeCrisisModal', 'halftimeModal', 'clutchModal']);
  const NO_BACKDROP_DISMISS_MODALS = new Set(['onboardModal', 'financeCrisisModal', 'halftimeModal', 'clutchModal', 'confirmResetModal', 'renameModal']);

  function setNodeInert(node, isInert) {
    if (!node) return;
    if (isInert) {
      node.setAttribute('aria-hidden', 'true');
      try { node.inert = true; } catch (e) { }
    } else {
      node.removeAttribute('aria-hidden');
      try { node.inert = false; } catch (e) { }
    }
  }

  function setAppBackgroundInert(isInert) {
    ['.topbar', '#appView', '.bottom-nav'].forEach(sel => {
      setNodeInert(document.querySelector(sel), isInert);
    });
  }

  function syncModalStackState() {
    const topIdx = modalStack.length - 1;
    modalStack.forEach((item, idx) => {
      const node = $(item.id);
      if (!node) return;
      node.style.zIndex = String(100 + idx);
      setNodeInert(node, idx !== topIdx);
    });
    setAppBackgroundInert(modalStack.length > 0);
  }

  function focusTopOrRestore(prevFocus) {
    if (modalStack.length === 0) {
      if (prevFocus && document.contains(prevFocus) && typeof prevFocus.focus === 'function') {
        try { prevFocus.focus({ preventScroll: true }); } catch (e) { }
      }
      return;
    }
    const top = $(modalStack[modalStack.length - 1].id);
    if (!top) return;
    if (prevFocus && top.contains(prevFocus) && typeof prevFocus.focus === 'function') {
      try { prevFocus.focus({ preventScroll: true }); return; } catch (e) { }
    }
    if (!top.contains(document.activeElement)) {
      const nextFocus = top.querySelector('input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (nextFocus && typeof nextFocus.focus === 'function') {
        try { nextFocus.focus({ preventScroll: true }); } catch (e) { }
      }
    }
  }

  function syncModalDom() {
    let removedPrevFocus = null;
    let changed = false;
    for (let i = modalStack.length - 1; i >= 0; i--) {
      const node = $(modalStack[i].id);
      if (!node || !node.classList.contains('show')) {
        if (node) {
          node.style.zIndex = '';
          setNodeInert(node, false);
        }
        if (i === modalStack.length - 1) removedPrevFocus = modalStack[i].prevFocus;
        modalStack.splice(i, 1);
        changed = true;
      }
    }
    let addedModal = false;
    document.querySelectorAll('.modal-backdrop.show').forEach((m) => {
      if (m.id && !modalStack.some(item => item.id === m.id)) {
        modalStack.push({ id: m.id, prevFocus: document.activeElement });
        addedModal = true;
        changed = true;
      }
    });
    syncModalStackState();
    if (addedModal) {
      focusTopOrRestore(null);
    } else if (changed && removedPrevFocus) {
      focusTopOrRestore(removedPrevFocus);
    }
  }

  function pruneModalStack() {
    syncModalDom();
  }

  function setupModalObserver() {
    if (typeof MutationObserver !== 'function') return;
    const obs = new MutationObserver((mutations) => {
      for (const mut of mutations) {
        if (mut.type === 'attributes' && mut.attributeName === 'class') {
          syncModalDom();
          break;
        }
      }
    });
    document.querySelectorAll('.modal-backdrop').forEach((m) => {
      obs.observe(m, { attributes: true, attributeFilter: ['class'] });
    });
  }

  function openModal(id, focusSel) {
    pruneModalStack();
    const m = $(id);
    if (!m) return;
    const existingIdx = modalStack.findIndex(item => item.id === id);
    if (!m.classList.contains('show')) {
      modalStack.push({ id, prevFocus: document.activeElement });
      m.classList.add('show');
      playSfx('modalOpen');
    } else if (existingIdx !== -1 && existingIdx !== modalStack.length - 1) {
      const [item] = modalStack.splice(existingIdx, 1);
      modalStack.push(item);
    }
    syncModalStackState();
    requestAnimationFrame(() => {
      const target = (focusSel && m.querySelector(focusSel)) ||
        m.querySelector('input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (target && typeof target.focus === 'function') {
        try { target.focus({ preventScroll: true }); } catch (e) { }
      }
    });
  }

  function closeModal(id, silent) {
    const m = $(id);
    if (!m) return;
    if (m.classList.contains('show')) {
      m.classList.remove('show');
      if (!silent) playSfx('modalClose');
    }
    m.style.zIndex = '';
    setNodeInert(m, false);
    const idx = modalStack.findIndex(item => item.id === id);
    let prevFocus = null;
    if (idx !== -1) {
      prevFocus = modalStack[idx].prevFocus;
      modalStack.splice(idx, 1);
    }
    pruneModalStack();
    focusTopOrRestore(prevFocus);
  }

  function updateHUD() {
    $('hudClubName').textContent = S.clubName;
    $('hudSeasonInfo').textContent = isEn()
      ? `Season ${S.season} • Week ${Math.min(S.week, SEASON_WEEKS)}/${SEASON_WEEKS} • Super League (${S.points} pts)`
      : `Sezon ${S.season} • Hafta ${Math.min(S.week, SEASON_WEEKS)}/${SEASON_WEEKS} • Süper Lig (${S.points} P)`;

    const budgetEl = $('hudBudget');
    const ovrEl = $('hudTeamOvr');
    const fansEl = $('hudFans');
    const curOvr = getTeamOvr();

    budgetEl.textContent = formatMoney(S.budget);
    budgetEl.parentElement.style.color = S.budget < 0 ? '#fca5a5' : '';
    ovrEl.textContent = curOvr;
    fansEl.textContent = (S.fans / 1000).toFixed(1) + (isEn() ? 'K' : 'B');

    if (_lastHudSnapshot.budget !== null && _lastHudSnapshot.budget !== S.budget) {
      popElement(budgetEl);
    }
    if (_lastHudSnapshot.ovr !== null && _lastHudSnapshot.ovr !== curOvr) {
      popElement(ovrEl);
    }
    if (_lastHudSnapshot.fans !== null && _lastHudSnapshot.fans !== S.fans) {
      popElement(fansEl);
    }
    _lastHudSnapshot = { budget: S.budget, ovr: curOvr, fans: S.fans };

    const pressBtn = document.querySelector('[data-act="openPress"]');
    if (pressBtn) {
      if (S.pressDoneThisWeek) {
        pressBtn.style.opacity = '0.55';
        pressBtn.title = t('Bu haftaki basın toplantısı yapıldı', "This week's press conference completed");
        pressBtn.textContent = isEn() ? '🎙️ Press ✓' : '🎙️ Basın ✓';
      } else {
        pressBtn.style.opacity = '1';
        pressBtn.title = t('Medya & Basın Toplantısı', 'Media & Press Conference');
        pressBtn.textContent = isEn() ? '🎙️ Press' : '🎙️ Basın';
      }
    }
  }

  function mentorBox(title, quote) {
    return `
      <div class="mentor-box">
        <img src="img/kemal_hoca.webp" alt="Kemal Hoca" class="mentor-avatar" />
        <div>
          <div class="mentor-name">${title}</div>
          <div class="mentor-quote">${quote}</div>
        </div>
      </div>`;
  }

  // ---------- Sekmeler ----------
  function switchTab(tab) {
    if (matchState.running) { showToast(t('⚠️ Maç devam ederken sekme değiştirilemez!', '⚠️ Cannot switch tabs while a match is live!')); return; }
    playSfx('tab');
    S.activeTab = tab;
    if (tab !== 'mac') stopMatchRenderer();
    renderCurrentTab();
    window.scrollTo(0, 0);
  }

  function renderCurrentTab() {
    updateHUD();
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === S.activeTab));
    const root = $('appView');
    if (S.activeTab === 'kadro') renderKadro(root);
    else if (S.activeTab === 'taktik') renderTaktik(root);
    else if (S.activeTab === 'mac') renderMacGunu(root);
    else if (S.activeTab === 'tesis') renderTesis(root);
    else renderKupa(root);
  }

  // ---------- 1. KADRO & İDMAN ----------
  function toggleStarter(id) {
    const p = S.players.find(x => x.id === id);
    if (!p) return;
    if (p.suspended) {
      showToast(t('🟥 Cezalı oyuncu bu hafta İlk 11\'e alınamaz!', '🟥 Suspended player cannot enter the Starting XI this week!'));
      return;
    }
    const starters = S.players.filter(x => x.starter !== false && !x.suspended);
    const benchAvail = S.players.filter(x => x.starter === false && !x.suspended);
    if (p.starter !== false) {
      if (starters.length <= 11) {
        if (benchAvail.length > 0) {
          const freshSub = benchAvail.slice().sort((a, b) => (b.ovr + b.stamina) - (a.ovr + a.stamina))[0];
          p.starter = false;
          freshSub.starter = true;
          playSfx('click');
          showToast(t(`🔄 ${p.name} yedeğe çekildi, ${freshSub.name} İlk 11'e alındı!`, `🔄 ${p.name} benched, ${freshSub.name} promoted to Starting XI!`));
          saveState();
          renderCurrentTab();
          return;
        }
        showToast(t('⚠️ Sahaya çıkmak için İlk 11 tam (11 oyuncu) olmalıdır!', '⚠️ Starting XI must stay at 11 players!'));
        return;
      }
      p.starter = false;
      playSfx('click');
      showToast(t(`🪑 ${p.name} yedek kulübesine çekildi.`, `🪑 ${p.name} moved to the bench.`));
    } else {
      if (starters.length >= 11) {
        const sameRole = starters.filter(x => !x.pos.startsWith('KL') && x.slotPos === p.slotPos);
        const pool = sameRole.length ? sameRole : starters.filter(x => !x.pos.startsWith('KL'));
        const weakest = (pool.length ? pool : starters).slice().sort((a, b) => (a.stamina + a.ovr) - (b.stamina + b.ovr))[0];
        if (weakest) weakest.starter = false;
      }
      p.starter = true;
      playSfx('click');
      showToast(t(`👕 ${p.name} İlk 11 kadrosuna alındı!`, `👕 ${p.name} promoted to Starting XI!`));
    }
    saveState();
    renderCurrentTab();
  }

  function getCardTier(ovr) {
    if (ovr >= 83) return { cls: 'tier-icon', pill: 'icon', lblTr: '👑 EFSANE', lblEn: '👑 ICON' };
    if (ovr >= 78) return { cls: 'tier-gold', pill: 'gold', lblTr: '⭐ ALTIN', lblEn: '⭐ GOLD' };
    if (ovr >= 74) return { cls: 'tier-emerald', pill: 'emerald', lblTr: '🥈 AS', lblEn: '🥈 PRO' };
    return { cls: 'tier-bronze', pill: 'bronze', lblTr: '🥉 ROTASYON', lblEn: '🥉 SQUAD' };
  }

  function renderKitSvg(primary, secondary, pattern = 'solid', size = 28, num = '10') {
    const uid = 'k' + Math.floor(Math.random() * 1e6);
    let fillMarkup = `<rect x="4" y="4" width="32" height="32" fill="${primary}" />`;
    if (pattern === 'stripes') {
      fillMarkup = `<rect x="4" y="4" width="32" height="32" fill="${primary}" />
        <rect x="10" y="4" width="5" height="32" fill="${secondary}" opacity="0.92" />
        <rect x="20" y="4" width="5" height="32" fill="${secondary}" opacity="0.92" />
        <rect x="30" y="4" width="5" height="32" fill="${secondary}" opacity="0.92" />`;
    } else if (pattern === 'halves') {
      fillMarkup = `<rect x="4" y="4" width="16" height="32" fill="${primary}" />
        <rect x="20" y="4" width="16" height="32" fill="${secondary}" />`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" style="flex-shrink:0;filter:drop-shadow(0 2px 5px rgba(0,0,0,0.65));">
      <defs>
        <clipPath id="${uid}">
          <path d="M13 5 L27 5 L36 13 L32 20 L28 17 L28 36 L12 36 L12 17 L8 20 L4 13 Z" />
        </clipPath>
      </defs>
      <g clip-path="url(#${uid})">${fillMarkup}</g>
      <path d="M13 5 L27 5 L36 13 L32 20 L28 17 L28 36 L12 36 L12 17 L8 20 L4 13 Z" fill="none" stroke="#ffffff" stroke-width="1.8" />
      <text x="20" y="25" text-anchor="middle" fill="#ffffff" stroke="#04130c" stroke-width="2.2" paint-order="stroke" font-size="10.5" font-weight="900">${esc(num)}</text>
    </svg>`;
  }

  function renderKadro(root) {
    const en = isEn();
    const canSell = S.players.length > 11;
    const activeIds = new Set(getActiveStarters().map(x => x.id));
    const renderPlayerCard = (p) => {
      const sellPrice = Math.round(p.ovr * 6500);
      const isStarter = activeIds.has(p.id);
      const tier = getCardTier(p.ovr);
      return `
      <div class="player-card ${tier.cls}">
        <img src="${p.img}" alt="" class="player-portrait" style="border-color:${p.ovr >= 78 ? 'var(--gold)' : (isStarter ? 'var(--emerald)' : '#64748b')};" />
        <div class="player-info">
          <div class="player-top">
            <span class="player-name">${esc(p.name)}</span>
            <div style="display:flex;gap:4px;align-items:center;">
              <span class="tier-pill ${tier.pill}">${en ? tier.lblEn : tier.lblTr}</span>
              <span class="badge ${isStarter ? 'gold' : 'cyan'}" style="font-size:9px;padding:1.5px 5.5px;">${isStarter ? (en ? 'XI' : 'İLK 11') : (en ? 'SUB' : 'YEDEK')}</span>
              <span class="player-ovr">OVR ${p.ovr}</span>
            </div>
          </div>
          <div class="player-role">${esc(p.pos)} • ${en ? 'Wage' : 'Maaş'} ${formatMoney(p.wage)}/${en ? 'wk' : 'hf'} • ⚽ ${p.goals}G 🎯 ${p.assists}A</div>
          <div class="stat-row">
            <span>🔋 ${en ? 'Fitness' : 'Kondisyon'} %${Math.round(p.stamina)}</span>
            <span>🔥 ${en ? 'Morale' : 'Moral'} %${Math.round(p.morale)}</span>
          </div>
          <div class="bar-wrap">
            <div class="bar-fill" style="width:${p.stamina}%;background:${p.stamina < 50 ? '#ef4444' : 'linear-gradient(90deg,#10b981,#fbbf24)'};"></div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap;">
            ${p.trait ? `<span class="trait-badge">${esc(p.trait)}</span>` : ''}
            ${p.yellowCards === 1 ? `<span class="badge gold">🟨 ${en ? '1 Yellow (Card Risk)' : '1 Sarı (Sınırda)'}</span>` : ''}
            ${p.suspended ? `<span class="badge red">🟥 ${en ? 'Suspended (1 Wk)' : 'Cezalı (1 Maç)'}</span>` : ''}
            ${p.injured ? `<span class="badge red">🏥 ${en ? 'Injured (-2 OVR)' : 'Sakat (-2 OVR)'}</span>` : ''}
          </div>
          <div class="player-actions">
            <button class="btn btn-outline btn-sm" data-act="toggleStarter" data-id="${p.id}" ${p.suspended ? 'disabled' : ''}>
              ${isStarter ? (en ? '🪑 Bench' : '🪑 Yedek') : (en ? '👕 Start XI' : '👕 11\'e Al')}
            </button>
            <button class="btn btn-outline btn-sm" data-act="openPlayerModal" data-id="${p.id}" title="${en ? 'Detailed Player Attributes' : 'Ayrıntılı Oyuncu Nitelikleri'}">📋 ${en ? 'Profile' : 'Profil'}</button>
            ${p.injured ? `<button class="btn btn-outline btn-sm" data-act="healPlayer" data-id="${p.id}">🏥 ${en ? 'Heal' : 'Tedavi'}</button>` : ''}
            <button class="btn btn-outline btn-sm danger" data-act="sellPlayer" data-id="${p.id}" ${canSell ? '' : 'disabled'} title="${canSell ? (en ? 'Sell player to cut wages' : 'Bonservisle sat ve maaş yükünü hafiflet') : (en ? 'At least 11 players required in squad' : 'Kadroda minimum 11 oyuncu bulunmalıdır')}">
              💰 ${formatMoney(sellPrice)}
            </button>
          </div>
        </div>
      </div>`;
    };
    const startersList = S.players.filter(p => activeIds.has(p.id));
    const benchList = S.players.filter(p => !activeIds.has(p.id));
    const curFilter = S.squadFilter || 'ALL';
    const matchFilter = (p) => {
      if (curFilter === 'ALL') return true;
      const up = (p.pos || '').toUpperCase();
      if (curFilter === 'KL') return up.startsWith('KL');
      if (curFilter === 'DEF') return up.startsWith('STP') || up.startsWith('SLB') || up.startsWith('SĞB') || up.startsWith('BEK');
      if (curFilter === 'OS') return up.startsWith('OS') || up.startsWith('DOS') || up.startsWith('OOS');
      if (curFilter === 'HUC') return up.startsWith('SNT') || up.startsWith('SLK') || up.startsWith('SĞK');
      return true;
    };
    const fStarters = startersList.filter(matchFilter);
    const fBench = benchList.filter(matchFilter);
    const fBtn = (val, lbl) => `<button class="btn btn-outline btn-sm ${curFilter === val ? 'active' : ''}" data-act="setSquadFilter" data-val="${val}" style="flex:1;padding:4px 0;font-size:10.5px;">${lbl}</button>`;
    const playersHtml = `
      <div style="display:flex;gap:4px;margin-bottom:8px;">
        ${fBtn('ALL', en ? 'All' : 'Tümü')}
        ${fBtn('KL', en ? 'GK' : 'KL')}
        ${fBtn('DEF', 'DEF')}
        ${fBtn('OS', en ? 'MID' : 'OS')}
        ${fBtn('HUC', en ? 'FWD' : 'HÜC')}
      </div>
      <div style="font-size:11.5px;font-weight:900;color:var(--gold-light);margin-bottom:4px;">👕 ${en ? `STARTING XI (${startersList.length}/11)` : `İLK 11 (${startersList.length}/11)`}</div>
      ${fStarters.length ? fStarters.map(renderPlayerCard).join('') : `<p class="note">${en ? 'No starters in this position filter.' : 'Bu mevkide İlk 11 oyuncusu yok.'}</p>`}
      ${fBench.length ? `<div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin:10px 0 4px;">🪑 ${en ? `SUBSTITUTE BENCH & ROTATION (${benchList.length})` : `YEDEK KULÜBESİ & ROTASYON (${benchList.length})`}</div>${fBench.map(renderPlayerCard).join('')}` : ''}
    `;

    const transfersHtml = TRANSFER_POOL.map(t => {
      const bought = S.recruitedIds.includes(t.id);
      return `
        <div class="player-card" style="margin-bottom:8px;">
          <img src="${t.img}" alt="" class="player-portrait" style="border-color:var(--gold);" />
          <div class="player-info">
            <div class="player-top">
              <span class="player-name">${esc(t.name)}</span>
              <span class="player-ovr">OVR ${t.ovr}</span>
            </div>
            <div class="player-role">${esc(t.pos)} • ${en ? 'Wage' : 'Maaş'} ${formatMoney(t.wage)}/${en ? 'wk' : 'hf'}</div>
            <div class="muted-desc">${esc(t.desc)}</div>
            ${t.scoutRec ? `<div style="font-size:11px;color:#fbbf24;font-weight:700;margin-bottom:4px;">🔍 ${esc(t.scoutRec)}</div>` : ''}
            ${t.trait ? `<span class="trait-badge">${esc(t.trait)}</span>` : ''}
            <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;">
              ${bought ? `<span class="badge">✅ ${en ? 'Signed' : 'Kulübümüzde'}</span>` : `
                <button class="btn btn-outline btn-sm" data-act="openPlayerModal" data-id="${t.id}">📋 ${en ? 'CM Report' : 'CM Raporu'}</button>
                <button class="btn btn-cyan btn-sm" data-act="openNegotiate" data-id="${t.id}" ${S.budget < Math.round(t.price * 0.85) ? 'disabled' : ''}>🤝 ${en ? 'Negotiate' : 'Pazarlık Yap'}</button>
                <button class="btn btn-gold btn-sm" data-act="buy" data-id="${t.id}" ${S.budget < t.price ? 'disabled' : ''}>✍️ ${en ? 'Buy Now' : 'Peşin Al'} (${formatMoney(t.price)})</button>
              `}
            </div>
          </div>
        </div>`;
    }).join('');

    const stamAvg = Math.round(avg(S.players, 'stamina'));
    const quote = stamAvg < 60
      ? (en ? `"President, the squad looks fatigued (avg ${stamAvg}% fitness). We must schedule a recovery session before kickoff!"` : `"Başkanım oyuncular oldukça yorgun (ort. %${stamAvg} kondisyon). Maç öncesi mutlaka rejenerasyon yapmalıyız!"`)
      : (en ? `"Our squad stands at <b>${getTeamOvr()} OVR</b>. We have <b>${S.drillsLeft}</b> training slots this week—plan wisely!"` : `"Takım gücümüz <b>${getTeamOvr()} OVR</b> seviyesinde. Bu hafta <b>${S.drillsLeft}</b> idman hakkımız var, akıllıca planlayalım."`);

    root.innerHTML = `
      ${mentorBox(en ? 'Coach Kemal • Head Manager' : 'Kemal Hoca • Baş Antrenör', quote)}
      <div class="card">
        <div class="card-header">
          <div class="card-title">⚡ ${en ? 'Weekly Training Schedule' : 'Haftalık İdman Programı'}</div>
          <span class="badge">${S.drillsLeft}/${DRILLS_PER_WEEK} ${en ? 'slots' : 'hak'} • ${en ? 'Fac. Lv.' : 'Tesis Sv.'}${S.facilities.training}</span>
        </div>
        <div class="grid-3">
          <button class="btn btn-primary" data-act="drill" data-type="attack" ${S.drillsLeft ? '' : 'disabled'}>🎯 ${en ? 'Shooting Drill' : 'Şut İdmanı'}<br><small>${en ? 'OVR chance • -12 fit.' : 'OVR şansı • -12 kond.'}</small></button>
          <button class="btn btn-outline" data-act="drill" data-type="tactic" ${S.drillsLeft ? '' : 'disabled'}>🧠 ${en ? 'Tactics Camp' : 'Taktik Kampı'}<br><small>${en ? '₺35K • +Morale +OVR' : '₺35B • +Moral +Güç'}</small></button>
          <button class="btn btn-gold" data-act="drill" data-type="rest" ${S.drillsLeft ? '' : 'disabled'}>🛁 ${en ? 'Recovery' : 'Rejenerasyon'}<br><small>${en ? '+Restore fitness' : '+Kondisyon toparla'}</small></button>
        </div>
        ${S.tacticPrep ? (en ? '<p class="note" style="margin-top:8px;">✅ Tactics camp complete: <b>+2 strength boost</b> active for this match.</p>' : '<p class="note" style="margin-top:8px;">✅ Taktik kampı tamamlandı: bu haftaki maçta <b>+2 güç bonusu</b> aktif.</p>') : ''}
        ${(ADS_OK || !IS_APP) ? `<div class="row" style="margin-top:8px;"><button class="btn btn-gold btn-sm" data-act="adMoraleBoost" ${canReward() ? '' : 'disabled'}>📺 ${en ? 'Refill Morale & Fitness' : 'Moral & Kondisyon Doldur'} (${adsLeftToday()}/${ADS.dailyMax})</button></div>` : ''}
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">👕 ${en ? `First-Team Squad (${S.players.length} Players)` : `Takım Kadrosu (${S.players.length} Oyuncu)`}</div>
          <span class="badge gold">${en ? 'Weekly Wages' : 'Haftalık Maaş'}: ${formatMoney(weeklyWages())}</span>
        </div>
        <div class="stack">${playersHtml}</div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">🌍 ${en ? 'Transfer Market & Stars' : 'Transfer Pazarı & Yıldızlar'}</div>
          <div class="row" style="gap:6px;align-items:center;">
            ${(ADS_OK || !IS_APP) ? `<button class="btn btn-gold btn-sm" data-act="sponsor" ${canReward() ? '' : 'disabled'}>📺 +150${en ? 'K' : 'B'} ₺ ${en ? 'Sponsor Fund' : 'Acil Fon'}</button>` : ''}
            <span class="badge">${en ? 'Budget' : 'Bütçe'}: ${formatMoney(S.budget)}</span>
          </div>
        </div>
        <div class="stack">${transfersHtml}</div>
      </div>`;
  }

  function sellPlayer(id) {
    if (S.players.length <= 11) { showToast('⚠️ Tam takım kadrosunda en az 11 oyuncu bulunmalıdır!'); return; }
    const p = S.players.find(x => x.id === id);
    if (!p) return;
    const price = Math.round(p.ovr * 6500);
    playSfx('cash');
    haptic(false);
    S.budget += price;
    S.players = S.players.filter(x => x.id !== id);
    showToast(`👋 ${p.name} transfer edildi! Kasaya +${formatMoney(price)} girdi.`);
    saveState();
    renderCurrentTab();
  }

  function healPlayer(id) {
    const p = S.players.find(x => x.id === id);
    if (!p || !p.injured) return;
    if (S.budget < 25000) { showToast('⚠️ Tedavi masrafı için ₺25B gereklidir!'); return; }
    playSfx('cash');
    S.budget -= 25000;
    p.injured = false;
    p.ovr += 2;
    p.stamina = Math.min(100, p.stamina + 25);
    showToast(`🏥 ${p.name} tedavi edildi ve sağlığına kavuştu (+2 OVR)!`);
    saveState();
    renderCurrentTab();
  }

  function runDrill(type) {
    if (S.drillsLeft <= 0) { showToast('Bu haftaki idman hakları bitti. Sahaya çıkma zamanı!'); return; }
    if (type === 'attack') {
      if (avg(S.players, 'stamina') < 35) { showToast('⚠️ Oyuncular aşırı yorgun! Önce rejenerasyon yaptırın.'); return; }
      const chance = 0.42 + (S.facilities.training - 1) * 0.09;
      let ups = 0;
      S.players.forEach(p => {
        p.stamina = Math.max(10, p.stamina - 12);
        const cap = 88 + S.facilities.training * 2;
        if (p.ovr < cap && Math.random() < chance) { p.ovr++; ups++; }
      });
      playSfx('kick');
      if (ups > 0) {
        playSfx('drill');
        spawnFloatPop(`⚡ +${ups} Oyuncu OVR!`, '#34d399');
      }
      showToast(ups ? `🎯 Şut idmanı tamam! ${ups} oyuncunun OVR gücü arttı.` : '🎯 Şut idmanı tamam, kondisyon harcandı.');
    } else if (type === 'tactic') {
      if (S.budget < 35000) { showToast('⚠️ Taktik kampı masrafı için ₺35B gerekli!'); return; }
      S.budget -= 35000;
      S.tacticPrep = true;
      S.players.forEach(p => { p.morale = Math.min(100, p.morale + 10); });
      playSfx('drill');
      spawnFloatPop('🧠 +2 Maç Gücü • +%10 Moral', '#38bdf8');
      showToast('🧠 Taktik kampı yapıldı! Bu haftaki maçta +2 maç gücü sağlandı.');
    } else {
      const gain = 24 + (S.facilities.medical - 1) * 6;
      S.players.forEach(p => { p.stamina = Math.min(100, p.stamina + gain); p.morale = Math.min(100, p.morale + 4); });
      playSfx('whistle');
      spawnFloatPop(`🔋 +%${gain} Kondisyon`, '#fbbf24');
      showToast(`🛁 Kadro dinlendi ve yenilendi! +%${gain} kondisyon.`);
    }
    S.drillsLeft--;
    saveState();
    renderCurrentTab();
  }

  function buyTransfer(id) {
    const t = TRANSFER_POOL.find(x => x.id === id);
    if (!t || S.recruitedIds.includes(id)) return;
    if (S.budget < t.price) { showToast('⚠️ Bütçe bu bonservis bedeli için yetersiz!'); return; }
    playSfx('goal'); haptic(true);
    S.budget -= t.price;
    S.recruitedIds.push(id);
    if (S.negotiations) delete S.negotiations[id];
    S.players.push({
      id: t.id, name: t.name, pos: t.pos, ovr: t.ovr,
      stamina: 96, morale: 98, goals: 0, assists: 0,
      img: t.img, wage: t.wage, trait: t.trait,
      finishing: t.finishing, passing: t.passing, pace: t.pace,
      staminaAttr: t.staminaAttr, decisions: t.decisions, tackling: t.tackling,
      reflexes: t.reflexes, handling: t.handling
    });
    S.fans += 3500;
    spawnFloatPop(`✍️ ${t.name} (+3.5B Taraftar)`, '#fbbf24');
    showToast(`🎉 ${t.name} resmen kulübümüzde! Taraftar sokaklara döküldü!`);
    saveState();
    renderCurrentTab();
  }

  // ---------- CM 01/02 Transfer Pazarlığı & Oyuncu Profili ----------
  let activeNegotiation = null;

  function openNegotiationModal(id) {
    const t = TRANSFER_POOL.find(x => x.id === id);
    if (!t) return;
    const existing = S.negotiations && S.negotiations[id];
    if (existing) {
      activeNegotiation = {
        player: t,
        discountProposed: existing.discountProposed,
        currentPrice: existing.currentPrice,
        status: existing.status
      };
    } else {
      activeNegotiation = {
        player: t,
        discountProposed: false,
        currentPrice: t.price,
        status: 'pending'
      };
    }
    renderNegotiationUI();
    openModal('negotiateModal');
  }

  function renderNegotiationUI() {
    const neg = activeNegotiation;
    if (!neg) return;
    const p = neg.player;
    const box = $('negotiateDetails');
    if (!box) return;

    box.innerHTML = `
      <div class="player-card" style="margin-bottom:12px;">
        <img src="${p.img}" alt="" class="player-portrait" style="border-color:var(--gold);" />
        <div class="player-info">
          <div class="player-top">
            <span class="player-name">${esc(p.name)}</span>
            <span class="player-ovr">OVR ${p.ovr}</span>
          </div>
          <div class="player-role">${esc(p.pos)} • Maaş ${formatMoney(p.wage)}/hf</div>
          <div class="muted-desc">${esc(p.desc)}</div>
          ${p.scoutRec ? `<div style="font-size:11px;color:#fbbf24;font-weight:700;margin-top:2px;">🔍 ${esc(p.scoutRec)}</div>` : ''}
          ${p.trait ? `<span class="trait-badge">${esc(p.trait)}</span>` : ''}
        </div>
      </div>

      <div style="font-size:11.5px;font-weight:800;color:var(--gold-light);margin-bottom:3px;">📋 OYUNCU NİTELİKLERİ:</div>
      ${renderAttrsHTML(p)}

      <div class="negotiate-card">
        <div style="font-size:12px;color:var(--gold-light);font-weight:800;margin-bottom:6px;">💼 MASADAKİ ŞARTLAR:</div>
        <div class="stat-row"><span>Kulübün Bonservis Talebi:</span> <b>${formatMoney(neg.currentPrice)}</b></div>
        <div class="stat-row"><span>Oyuncunun Haftalık Maaş Talebi:</span> <b>${formatMoney(p.wage)}</b></div>
        <div class="stat-row"><span>Mevcut Kulüp Bütçemiz:</span> <b>${formatMoney(S.budget)}</b></div>
      </div>

      <div class="stack" style="margin-top:10px;">
        ${!neg.discountProposed ? `
          <button class="btn btn-cyan btn-block" data-act="negHaggle">
            🤝 Pazarlık Yap (%15 İndirim Teklif Et)
          </button>
        ` : `
          <div class="tip-box" style="margin-bottom:8px;">
            ${neg.status === 'agreed'
        ? '✅ Karşı kulüp yöneticileri teklifimizi kabul etti! Bonservis bedeli indirimli olarak güncellendi.'
        : '🤝 Kulüp son teklif olarak %8 indirim önerdi, anlaşma masada.'}
          </div>
        `}
        <button class="btn btn-gold btn-block" data-act="negSign" ${S.budget < neg.currentPrice ? 'disabled' : ''}>
          ✍️ Sözleşmeyi İmzala (${formatMoney(neg.currentPrice)})
        </button>
        <button class="btn btn-outline btn-block" data-act="closeNegotiate">
          ❌ Masadan Kalk
        </button>
      </div>
    `;
  }

  function handleNegotiationHaggle() {
    if (!activeNegotiation || activeNegotiation.discountProposed) return;
    activeNegotiation.discountProposed = true;
    playSfx('haggle');
    const roll = Math.random();
    if (roll < 0.75) {
      activeNegotiation.currentPrice = Math.round(activeNegotiation.player.price * 0.85);
      activeNegotiation.status = 'agreed';
      showToast('🎉 Karşı kulüp %15 indirimi onayladı!');
    } else {
      activeNegotiation.currentPrice = Math.round(activeNegotiation.player.price * 0.92);
      activeNegotiation.status = 'counter';
      showToast('🤝 Kulüp son teklif olarak %8 indirim sundu.');
    }
    S.negotiations = S.negotiations || {};
    S.negotiations[activeNegotiation.player.id] = {
      discountProposed: true,
      currentPrice: activeNegotiation.currentPrice,
      status: activeNegotiation.status
    };
    saveState();
    renderNegotiationUI();
  }

  function handleNegotiationSign() {
    if (!activeNegotiation) return;
    const p = activeNegotiation.player;
    const price = activeNegotiation.currentPrice;
    if (S.budget < price) { showToast('⚠️ Transfer için bütçe yetersiz!'); return; }
    playSfx('goal');
    playSfx('cash');
    haptic(true);
    S.budget -= price;
    S.recruitedIds.push(p.id);
    if (S.negotiations) delete S.negotiations[p.id];
    const newPlayer = {
      id: p.id,
      name: p.name,
      pos: p.pos,
      ovr: p.ovr,
      stamina: 96,
      morale: 98,
      goals: 0,
      assists: 0,
      img: p.img,
      wage: p.wage,
      trait: p.trait,
      finishing: p.finishing,
      passing: p.passing,
      pace: p.pace,
      staminaAttr: p.staminaAttr,
      decisions: p.decisions,
      tackling: p.tackling,
      reflexes: p.reflexes,
      handling: p.handling
    };
    S.players.push(newPlayer);
    S.fans += 3500;
    spawnFloatPop(`✍️ ${p.name} İmza Attı!`, '#fbbf24');
    showToast(`🌟 ${p.name} pazarlık sonucu kulübümüze imza attı!`);
    closeModal('negotiateModal', true);
    activeNegotiation = null;
    saveState();
    renderCurrentTab();
  }

  function openPlayerModal(id) {
    const p = S.players.find(x => x.id === id) || TRANSFER_POOL.find(x => x.id === id) || (S.scoutTalents && S.scoutTalents.find(x => x.id === id));
    if (!p) return;
    const modal = $('playerModal');
    const body = $('playerModalBody');
    if (!modal || !body) return;

    body.innerHTML = `
      <div class="player-card" style="margin-bottom:12px;">
        <img src="${p.img}" alt="" class="player-portrait" style="border-color:var(--emerald);" />
        <div class="player-info">
          <div class="player-top">
            <span class="player-name">${esc(p.name)}</span>
            <span class="player-ovr">OVR ${p.ovr}</span>
          </div>
          <div class="player-role">${esc(p.pos)} • Maaş ${formatMoney(p.wage)}/hf</div>
          <div style="font-size:11.5px;color:#a7f3d0;margin-top:2px;">⚽ ${p.goals || 0} Gol • 🎯 ${p.assists || 0} Asist</div>
          ${p.scoutRec ? `<div style="font-size:11px;color:#fbbf24;font-weight:700;margin-top:3px;">🔍 ${esc(p.scoutRec)}</div>` : ''}
          ${p.trait ? `<span class="trait-badge" style="margin-top:4px;">${esc(p.trait)}</span>` : ''}
        </div>
      </div>
      <div style="font-size:12px;font-weight:900;color:var(--gold-light);margin-bottom:4px;letter-spacing:0.5px;">📋 TEKNİK & FİZİKSEL NİTELİKLER:</div>
      ${renderAttrsHTML(p)}
      <div class="tip-box" style="margin-top:10px;">
        Kemal Hoca Taktik Notu: "Oyuncunun Karar Alma ve Kondisyon niteliği maçın kırılma anlarında takıma doğrudan etki eder."
      </div>
    `;
    openModal('playerModal');
  }

  // ---------- Basın Toplantısı Sistemi ----------
  const PRESS_QUESTIONS = [
    {
      journal: '📰 FANATİK SPOR MUHABİRİ',
      q: 'Hocam, bu hafta kritik bir 90 dakikaya çıkıyorsunuz. Takımın taktik ve zihinsel hazırlığı ne durumda?',
      choices: [
        {
          label: '🔥 "Biz sahada konuşuruz! Kazanıp taraftarımıza bayram yaşatacağız."',
          effect: 'Kadroya yüksek motivasyon sağlar: +%15 Moral, +400 Taraftar',
          apply: () => {
            S.players.forEach(p => { p.morale = Math.min(100, p.morale + 15); });
            S.fans += 400;
            showToast('🔥 Takım maça büyük hırsla çıkıyor! (+%15 Moral, +400 Taraftar)');
          }
        },
        {
          label: '🧠 "Rakibin oyun tarzını analiz ettik. Antitez taktiğimizle sahada olacağız."',
          effect: 'Taktik disiplin artar: Bu maç için ekstra +3 Antitez Gücü',
          apply: () => {
            S.tacticPrep = true;
            matchState.str = (matchState.str || getTeamOvr()) + 3;
            showToast('🧠 Taktik plan hazır! Maçta +3 ekstra antitez gücü sağlandı.');
          }
        },
        {
          label: '🧘 "Oyuncularımın arkasındayım, sahaya çıkıp futbolun keyfini çıkaracağız."',
          effect: 'Baskı azalır, kondisyon korunur: +%10 Kondisyon toparlanması',
          apply: () => {
            S.players.forEach(p => { p.stamina = Math.min(100, p.stamina + 10); });
            showToast('🧘 Takımdaki stres dağıldı! (+%10 Kondisyon)');
          }
        }
      ]
    },
    {
      journal: '📺 SABAH SPOR EDİTÖRÜ',
      q: 'Sayın Başkan, rakip teknik direktör takımınızın form durumunu eleştirdi. Bu açıklamalara cevabınız nedir?',
      choices: [
        {
          label: '⚡ "Cevabımızı sahada forvetlerimizin golleriyle vereceğiz!"',
          effect: 'Hücum oyuncularına ekstra bitiricilik hırsı: +%15 Moral',
          apply: () => {
            S.players.forEach(p => { p.morale = Math.min(100, p.morale + 15); });
            showToast('⚡ Forvetlerimiz gaza geldi! (+%15 Moral)');
          }
        },
        {
          label: '🛡️ "Futbol sahada 11\'e 11 oynanır. Söz düellosu yerine savunmamızı sağlam tutacağız."',
          effect: 'Savunma direnci artar: +%8 Kondisyon',
          apply: () => {
            S.players.forEach(p => { p.stamina = Math.min(100, p.stamina + 8); });
            showToast('🛡️ Savunma hattı kenetlendi! (+%8 Kondisyon)');
          }
        },
        {
          label: '👑 "Biz hedeflerimize odaklandık. Süper Lig kupasını müzemize götüreceğiz."',
          effect: 'Camianın inancı tazelenir: +600 Taraftar Desteği',
          apply: () => {
            S.fans += 600;
            showToast('👑 Taraftarlar stadyumu bayraklarla donattı! (+600 Taraftar)');
          }
        }
      ]
    }
  ];

  let activePressQuestion = null;

  function openPressConference() {
    if (S.pressDoneThisWeek) {
      showToast('🎙️ Bu haftaki basın toplantısı tamamlandı Başkanım.');
      return;
    }
    const rival = getCurrentRival();
    const qIndex = Math.floor(Math.random() * PRESS_QUESTIONS.length);
    activePressQuestion = PRESS_QUESTIONS[qIndex];

    $('pressJournalName').textContent = activePressQuestion.journal;
    $('pressQuestionText').textContent = activePressQuestion.q.replace(/Marco Rossi/g, rival.manager);

    const box = $('pressChoicesBox');
    box.innerHTML = activePressQuestion.choices.map((c, idx) => `
      <button class="btn btn-outline btn-block" data-act="pressChoice" data-idx="${idx}" style="text-align:left;padding:10px 12px;margin-bottom:6px;">
        <div style="font-weight:900;color:var(--gold-light);">${c.label}</div>
        <small style="color:#a7f3d0;">${c.effect}</small>
      </button>
    `).join('');

    openModal('pressModal');
  }

  function selectPressChoice(idx) {
    if (!activePressQuestion || !activePressQuestion.choices[idx]) return;
    const choice = activePressQuestion.choices[idx];
    playSfx('cheer');
    choice.apply();
    S.pressDoneThisWeek = true;
    closeModal('pressModal', true);
    activePressQuestion = null;
    saveState();
    renderCurrentTab();
  }

  // ---------- 2. TAKTİK & DİZİLİŞ ----------
  function renderTaktik(root) {
    const en = isEn();
    const f = FORMATIONS[S.formation] || FORMATIONS['4-3-3'];
    const formDescEn = {
      '4-3-3': 'Wide wingers stretch tight backlines and unlock Catenaccio blocks.',
      '4-2-3-1': 'Double pivot + free #10 bypasses aggressive high pressing cleanly.',
      '3-5-2': 'Five-man midfield + dual strikers lock down wing-back overlaps.',
      '4-4-2': 'Balanced twin strikers apply direct box pressure against gritty sides.',
      '5-3-2': 'Iron back-five armor paired with lethal counter-attacks against giants.'
    };
    const rival = getCurrentRival();
    const starters = getActiveStarters();
    const bench = getBenchPlayers();
    const gkStarter = starters.find(p => p.pos.startsWith('KL')) || starters[0];
    const outfieldStarters = starters.filter(p => p !== gkStarter);
    const nodesSvg = f.nodes.map((n, idx) => {
      const assigned = idx === 0
        ? gkStarter
        : (outfieldStarters[idx - 1] || starters[idx % Math.max(1, starters.length)]);
      const shortName = assigned ? assigned.name.replace(/\s*\(K\)/, '').split(' ').slice(-1)[0].slice(0, 8) : n.label;
      return `
      <g transform="translate(${n.x}, ${n.y})" style="cursor:pointer;" data-act="toggleStarter" data-id="${assigned ? assigned.id : ''}">
        <ellipse cx="0" cy="11" rx="11" ry="4" fill="rgba(0,0,0,0.45)" />
        <circle r="13" fill="${idx === 0 ? '#f59e0b' : '#10b981'}" stroke="#ffffff" stroke-width="2.2" />
        <text y="3" text-anchor="middle" fill="#04130c" font-size="8" font-weight="900">${n.label}</text>
        <rect x="-24" y="13" width="48" height="11" rx="3" fill="rgba(4,19,12,0.88)" stroke="rgba(52,211,153,0.4)" stroke-width="0.8" />
        <text y="21" text-anchor="middle" fill="#fde68a" font-size="7" font-weight="800">${esc(shortName)}</text>
      </g>`;
    }).join('');

    const fit = rival.best === 'any'
      ? t('Bu dev rakibe karşı her diziliş eşit mücadele gerektirir. Kondisyon ve moral belirleyici olacak!',
        'Every setup faces an even tactical fight here—stamina and morale decide the night!')
      : rival.best === S.formation
        ? (en ? `✅ Ideal match! ${S.formation} directly counters ${rival.club} (+3 OVR tactical bonus).` : `✅ Harika! ${S.formation}, ${rival.club} karşısında ideal panzehir diziliş (+3 güç bonusu).`)
        : (en ? `⚠️ ${S.formation} isn't the ideal counter to ${rival.club}. Check Guide or Matchday tips.` : `⚠️ ${rival.club} karşısında ${S.formation} en ideal diziliş değil. İpuçları için Rehber veya Maç Gününe bakın.`);

    const opt = (key, val, label, sub) => `<button class="btn btn-outline ${S[key] === val ? 'active' : ''}" data-act="set" data-key="${key}" data-val="${val}">${label}<br><small>${sub}</small></button>`;

    root.innerHTML = `
      ${mentorBox(en ? 'Coach Kemal • Tactics Board' : 'Kemal Hoca • Taktik Tahtası', `"${fit}"`)}
      <div class="card">
        <div class="card-header">
          <div class="card-title">📋 ${en ? 'Team Formation' : 'Saha Dizilişi'}</div>
          <span class="badge gold">${S.formation}</span>
        </div>
        <div class="grid-3" style="margin-bottom:6px;">
          ${opt('formation', '4-3-3', '4-3-3', en ? 'Wings & Attack' : 'Hücum & Kanat')}
          ${opt('formation', '4-2-3-1', '4-2-3-1', en ? 'Pass & #10 Play' : 'Pas & 10 Numara')}
          ${opt('formation', '3-5-2', '3-5-2', en ? 'Midfield Overload' : 'Kalabalık Orta Saha')}
        </div>
        <div class="grid-2" style="margin-bottom:10px;">
          ${opt('formation', '4-4-2', '4-4-2', en ? 'Classic Dual-Striker' : 'Klasik Çift Forvet')}
          ${opt('formation', '5-3-2', '5-3-2', en ? 'Iron Catenaccio' : 'Çelik Katenaçyo')}
        </div>
        <p class="note">${en ? (formDescEn[S.formation] || f.desc) : f.desc}</p>
        <div class="pitch-wrap">
          <svg class="pitch-svg" viewBox="0 0 320 225">
            <rect x="10" y="10" width="300" height="205" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
            <line x1="10" y1="112.5" x2="310" y2="112.5" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
            <circle cx="160" cy="112.5" r="28" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
            <rect x="85" y="10" width="150" height="36" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
            <rect x="85" y="179" width="150" height="36" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
            <circle cx="160" cy="112.5" r="3" fill="#fff"/>
            ${nodesSvg}
          </svg>
        </div>
        ${bench.length ? `
          <div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,0.38);border:1px solid rgba(56,189,248,0.3);">
            <div style="font-size:11px;font-weight:900;color:#38bdf8;margin-bottom:6px;">🪑 ${en ? 'BENCH ROTATION (Tap to Promote to Starting XI)' : 'YEDEK KULÜBESİ (İlk 11\'e Almak İçin Dokun)'}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${bench.map(bp => `
                <button class="btn btn-outline btn-sm" data-act="toggleStarter" data-id="${bp.id}" ${bp.suspended ? 'disabled' : ''} style="font-size:10.5px;padding:4px 8px;">
                  ${bp.suspended ? '🟥' : '🔄'} ${esc(bp.name)} <small>(OVR ${bp.ovr} • %${Math.round(bp.stamina)})</small>
                </button>`).join('')}
            </div>
          </div>` : ''}
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">⚡ ${en ? 'Team Mentality' : 'Takım Oyun Anlayışı'}</div></div>
        <div class="grid-3">
          ${opt('mentality', 'attack', en ? '🔥 Full Attack' : '🔥 Tam Hücum', en ? 'High-scoring, open' : 'Gollü, açık oyun')}
          ${opt('mentality', 'balanced', en ? '⚖️ Balanced' : '⚖️ Dengeli', en ? 'Controlled passing' : 'Kontrollü pas')}
          ${opt('mentality', 'counter', en ? '🛡️ Counter' : '🛡️ Kontratak', en ? 'Solid defensive shape' : 'Skoru koru, az gol ye')}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">🎙️ ${en ? 'Pre-Match Dressing Room Talk' : 'Soyunma Odası Konuşması'}</div></div>
        <div class="grid-3">
          ${opt('speech', 'fire', en ? '🦁 "For the Crest!"' : '🦁 "Arma İçin!"', en ? '+Morale vs giants' : '+Moral, devlere karşı +güç')}
          ${opt('speech', 'calm', en ? '🧘 "Stay Calm"' : '🧘 "Sakin Kalın"', en ? 'Tighter defense' : 'Daha az gol yeme')}
          ${opt('speech', 'bonus', en ? '💰 "Double Bonus!"' : '💰 "Çift Prim!"', en ? '+Set piece • ₺40K' : '+Duran top • ₺40B prim')}
        </div>
      </div>`;
  }

  function setOption(key, val) {
    if (!['formation', 'mentality', 'speech'].includes(key)) return;
    playSfx('click');
    S[key] = val;
    saveState();
    renderCurrentTab();
  }

  // ---------- 3. MAÇ GÜNÜ & SİMÜLASYON ----------
  let matchSpeed = 1;

  function setMatchSpeed(spd) {
    matchSpeed = Number(spd) || 1;
    playSfx('click');
    document.querySelectorAll('.speed-btn').forEach(b => {
      b.classList.toggle('active', Number(b.getAttribute('data-spd')) === matchSpeed);
    });
    if (matchState.running && !matchState.pausedForClutch && !matchState.pausedForHalftime) {
      clearInterval(matchState.timer);
      matchState.timer = setInterval(stepMatch, Math.max(25, Math.round(110 / matchSpeed)));
    }
  }

  function simulateRestOfMatch() {
    if (matchState.finished || S.week > SEASON_WEEKS) {
      if (matchState.finished) showToast('⚠️ Maç zaten tamamlandı! Sonraki haftaya geçin.');
      return;
    }
    _hitStopId++;
    matchTimeScale = 1.0;
    _simTickAccum = 0;
    if (!matchState.running) startLiveMatch();
    if (!matchState.running) return;
    matchState.instantMode = true;
    playSfx('whistle');
    let safety = 0;
    while (matchState.running && !matchState.finished && safety < 120) {
      safety++;
      if (matchState.pausedForHalftime) {
        resolveHalftimeSpeech('attack');
      } else if (matchState.pausedForClutch) {
        resolveClutchShot('corner');
      } else {
        stepMatch();
      }
    }
    matchState.instantMode = false;
  }

  const PITCH_SCHEMES = {
    '4-3-3': [
      [24, 105],
      [75, 38], [68, 76], [68, 134], [75, 172],
      [135, 60], [125, 105], [135, 150],
      [210, 44], [225, 105], [210, 166]
    ],
    '4-2-3-1': [
      [24, 105],
      [75, 38], [68, 76], [68, 134], [75, 172],
      [120, 78], [120, 132],
      [165, 48], [170, 105], [165, 162],
      [225, 105]
    ],
    '3-5-2': [
      [24, 105],
      [70, 55], [66, 105], [70, 155],
      [130, 32], [140, 72], [130, 105], [140, 138], [130, 178],
      [218, 78], [218, 132]
    ],
    '4-4-2': [
      [24, 105],
      [75, 38], [68, 76], [68, 134], [75, 172],
      [135, 38], [130, 78], [130, 132], [135, 172],
      [218, 80], [218, 130]
    ],
    '5-3-2': [
      [24, 105],
      [70, 32], [66, 68], [62, 105], [66, 142], [70, 178],
      [135, 62], [125, 105], [135, 148],
      [218, 80], [218, 130]
    ]
  };

  const matchState = {
    running: false, pausedForClutch: false, pausedForHalftime: false,
    minute: 0, home: 0, away: 0,
    ballX: 180, ballY: 105, ballZ: 0, vx: 3.2, vy: 2.1,
    renderBallX: 180, renderBallY: 105, renderBallZ: 0,
    ballTrail: [],
    rival: null, str: 0,
    clutchAt: 75, clutchDone: false,
    htDone: false, timer: null, finished: false,
    instantMode: false,
    rafId: null, lastRafTime: 0,
    stats: { homeShots: 0, homeTarget: 0, awayShots: 0, awayTarget: 0, homeCorners: 0, awayCorners: 0, homePoss: 50 },
    confetti: [],
    popups: [],
    players: { home: [], away: [] },
    possession: 'home',
    ballCarrier: null,
    pendingShot: null,
    pendingPass: null,
    netShakeHome: 0,
    netShakeAway: 0
  };

  function initDynamicMatchPlayers() {
    const W = 360;
    const homeScheme = PITCH_SCHEMES[S.formation] || PITCH_SCHEMES['4-3-3'];
    const rivalFormation = (matchState.rival && matchState.rival.badge) ? '4-4-2' : '4-3-3';
    const awayScheme = PITCH_SCHEMES[rivalFormation] || PITCH_SCHEMES['4-4-2'];
    const mentalityShift = S.mentality === 'attack' ? 14 : S.mentality === 'counter' ? -12 : 0;

    matchState.players.home = homeScheme.map((p, idx) => {
      const isGK = idx === 0;
      const bx = isGK ? p[0] : clamp(p[0] + mentalityShift, 42, W - 48);
      const by = p[1];
      const role = isGK ? 'GK' : (idx <= 4 ? 'DEF' : (idx <= 7 ? 'MID' : 'FWD'));
      return {
        idx, team: 'home', isGK, role,
        num: isGK ? '1' : String(idx + 1),
        baseX: bx, baseY: by,
        x: bx, y: by,
        targetX: bx, targetY: by,
        state: 'idle'
      };
    });

    matchState.players.away = awayScheme.map((p, idx) => {
      const isGK = idx === 0;
      const bx = isGK ? (W - p[0]) : clamp(W - p[0] - mentalityShift * 0.5, 48, W - 42);
      const by = p[1];
      const role = isGK ? 'GK' : (idx <= 4 ? 'DEF' : (idx <= 7 ? 'MID' : 'FWD'));
      return {
        idx, team: 'away', isGK, role,
        num: isGK ? '1' : String(idx + 1),
        baseX: bx, baseY: by,
        x: bx, y: by,
        targetX: bx, targetY: by,
        state: 'idle'
      };
    });

    matchState.possession = 'home';
    matchState.ballCarrier = { team: 'home', idx: 6 };
    matchState.ballX = 180; matchState.ballY = 105; matchState.ballZ = 0;
    matchState.renderBallX = 180; matchState.renderBallY = 105; matchState.renderBallZ = 0;
    matchState.pendingShot = null;
    matchState.pendingPass = null;
    matchState.pendingAttack = null;
    matchState.kickoffPause = 0;
    matchState.kickoffTeam = 'away';
    matchState.netShakeHome = 0;
    matchState.netShakeAway = 0;
  }

  function resetForKickoff(concedingTeam) {
    const team = concedingTeam === 'home' ? 'home' : 'away';
    if (matchState.players) {
      ['home', 'away'].forEach(side => {
        (matchState.players[side] || []).forEach(p => {
          p.x = p.baseX;
          p.y = p.baseY;
          p.targetX = p.baseX;
          p.targetY = p.baseY;
          p.state = 'idle';
        });
      });
    }
    matchState.possession = team;
    matchState.ballCarrier = { team, idx: 6 };
    matchState.ballX = 180;
    matchState.ballY = 105;
    matchState.ballZ = 0;
    matchState.renderBallX = 180;
    matchState.renderBallY = 105;
    matchState.renderBallZ = 0;
    matchState.ballTrail = [];
    matchState.pendingPass = null;
    matchState.pendingShot = null;
    matchState.pendingAttack = null;
  }

  function spawnPitchParticles(px, py, count, colors) {
    const cx = px !== undefined ? px : matchState.ballX;
    const cy = py !== undefined ? py : matchState.ballY;
    const palette = colors || ['#fbbf24', '#34d399', '#38bdf8', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.5 + Math.random() * 4.5;
      matchState.confetti.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        size: Math.random() * 4 + 2.5,
        color: pick(palette),
        alpha: 1.0
      });
    }
    if (matchState.confetti.length > 90) {
      matchState.confetti.splice(0, matchState.confetti.length - 90);
    }
  }

  function addCanvasPopup(text, px, py, color) {
    if (S.accessibility && S.accessibility.reduceMotion) return;
    matchState.popups.push({
      text: text,
      x: clamp(px !== undefined ? px : matchState.ballX, 46, 314),
      y: clamp(py !== undefined ? py : matchState.ballY, 34, 178),
      color: color || '#fde68a',
      age: 0,
      life: 1.05
    });
  }

  function startMatchRenderer() {
    if (matchState.rafId) return;
    matchState.lastRafTime = performance.now();
    const tick = (now) => {
      if (!$('matchCanvas') || S.activeTab !== 'mac') {
        matchState.rafId = null;
        return;
      }
      const realDt = clamp((now - matchState.lastRafTime) / 1000, 0, 0.05);
      matchState.lastRafTime = now;
      updateMatchVisuals(realDt);
      drawPitchCanvas(realDt);
      if (matchState.running || cameraState.trauma > 0 || matchState.confetti.length > 0 || matchState.popups.length > 0 || matchState.pendingShot) {
        matchState.rafId = requestAnimationFrame(tick);
      } else {
        matchState.rafId = null;
      }
    };
    matchState.rafId = requestAnimationFrame(tick);
  }

  function stopMatchRenderer() {
    if (matchState.rafId) {
      cancelAnimationFrame(matchState.rafId);
      matchState.rafId = null;
    }
  }

  function updateMatchVisuals(realDt) {
    updateCameraTrauma(realDt);
    if (matchTimeScale < 0.2) return;
    const simDt = realDt * matchTimeScale;

    // Kale ağları sarsıntı sönümlenmesi
    if (matchState.netShakeAway > 0) {
      matchState.netShakeAway = Math.max(0, matchState.netShakeAway - realDt * 2.5);
    }
    if (matchState.netShakeHome > 0) {
      matchState.netShakeHome = Math.max(0, matchState.netShakeHome - realDt * 2.5);
    }

    if (matchState.kickoffPause > 0) {
      matchState.kickoffPause = Math.max(0, matchState.kickoffPause - realDt);
      if (matchState.kickoffPause === 0) {
        resetForKickoff(matchState.kickoffTeam || 'away');
      }
    }

    // 1. Şut ve Kaleci Uçuş Animasyonu
    if (matchState.pendingShot) {
      const shot = matchState.pendingShot;
      shot.progress = Math.min(1.0, shot.progress + realDt * shot.speed);
      const p = shot.progress;
      matchState.ballX = shot.startX + (shot.targetX - shot.startX) * p;
      matchState.ballY = shot.startY + (shot.targetY - shot.startY) * p;
      matchState.ballZ = Math.sin(p * Math.PI) * 11;

      // Savunan Kaleci Uçuşu (Diving Goalkeeper)
      const defTeam = shot.team === 'home' ? (matchState.players && matchState.players.away) : (matchState.players && matchState.players.home);
      const gk = defTeam && defTeam[0];
      if (gk) {
        const diveRate = shot.isSave ? 8.5 : 4.2;
        gk.x += (shot.targetX - gk.x) * Math.min(1.0, realDt * diveRate);
        gk.y += (shot.targetY - gk.y) * Math.min(1.0, realDt * diveRate);
      }

      // SPİKER & FİZİKSEL TEMAS: Top kaleye / eldivene DEĞDİĞİ ANDA tetikle!
      if (shot.progress >= 1.0) {
        if (shot.isGoal) {
          if (shot.team === 'home') {
            matchState.netShakeAway = 1.0;
            if (matchState.minute >= 88) triggerSpikerReplik('lastSecondGoal');
            else triggerSpikerReplik('topCornerGoal');
            homeGoal(shot.label);
            matchState.kickoffTeam = 'away';
          } else {
            matchState.netShakeHome = 1.0;
            awayGoal();
            matchState.kickoffTeam = 'home';
          }
          matchState.kickoffPause = 0.72;
          matchState.ballCarrier = null;
        } else if (shot.isSave) {
          triggerSpikerReplik('miracleSave');
          const pan = (matchState.ballX / 360) * 2 - 1;
          emitFeedback('medium', { sfx: 'save', sfxOpts: { pan }, x: shot.targetX, y: shot.targetY, popup: 'KURTARIŞ! 🧤', popupColor: '#38bdf8' });
          if (shot.team === 'home') {
            matchState.stats.homeCorners++;
            addComm(`🧤 <b>${matchState.minute}'</b> Harika şutumuz kalecide kaldı! Korner!`);
          } else {
            matchState.stats.awayCorners++;
            addComm(`🧤 <b>${matchState.minute}'</b> Kalecimiz köşeye uzandı ve topu kornere çeldi!`);
          }
          const defSide = shot.team === 'home' ? 'away' : 'home';
          matchState.possession = defSide;
          matchState.ballCarrier = { team: defSide, idx: 0 };
          matchState.ballX = defSide === 'home' ? 28 : 332;
          matchState.ballY = 105;
        } else if (shot.isPost) {
          triggerSpikerReplik('postHit');
          const pan = (matchState.ballX / 360) * 2 - 1;
          emitFeedback('medium', { sfx: 'post', sfxOpts: { pan }, x: shot.targetX, y: shot.targetY, popup: 'DİREK! 💥', popupColor: '#fca5a5', flash: true, haptic: true });
          addComm(`💥 <b>${matchState.minute}'</b> ${shot.team === 'home' ? 'Top direkten döndü!' : 'Rakip şut direkten döndü!'}`);
          const defSide = shot.team === 'home' ? 'away' : 'home';
          matchState.ballX = shot.targetX + (shot.team === 'home' ? -35 : 35);
          matchState.ballY = clamp(shot.targetY + (Math.random() - 0.5) * 40, 40, 170);
          matchState.possession = defSide;
          matchState.ballCarrier = { team: defSide, idx: 2 };
        } else if (shot.isMiss) {
          const pan = (matchState.ballX / 360) * 2 - 1;
          emitFeedback('small', { sfx: 'miss', sfxOpts: { pan }, x: shot.targetX, y: shot.targetY });
          addComm(`💨 <b>${matchState.minute}'</b> ${shot.team === 'home' ? 'Şutumuz az farkla auta çıktı!' : 'Rakip şut çerçeveyi bulamadı, aut.'}`);
          const defSide = shot.team === 'home' ? 'away' : 'home';
          matchState.possession = defSide;
          matchState.ballCarrier = { team: defSide, idx: 0 };
          matchState.ballX = defSide === 'home' ? 28 : 332;
          matchState.ballY = 105;
        }
        updateLiveStatsUI();
        matchState.pendingShot = null;
      }
    } else if (matchState.pendingPass) {
      // 2. Pas Süzülmesi
      const pass = matchState.pendingPass;
      pass.progress = Math.min(1.0, pass.progress + realDt * pass.speed);
      const p = pass.progress;
      matchState.ballX = pass.startX + (pass.targetX - pass.startX) * p;
      matchState.ballY = pass.startY + (pass.targetY - pass.startY) * p;
      matchState.ballZ = Math.sin(p * Math.PI) * 4.5;

      if (pass.progress >= 1.0) {
        matchState.possession = pass.team;
        matchState.ballCarrier = { team: pass.team, idx: pass.toIdx };
        matchState.pendingPass = null;
        if (Math.random() < 0.22) triggerSpikerReplik('throughBall');

        // Zincirleme hücum organizasyonu tamamlandıysa gerçek oyuncunun konumundan şut fırlat
        if (matchState.pendingAttack && matchState.pendingAttack.team === pass.team) {
          const atk = matchState.pendingAttack;
          const teamList = atk.team === 'home' ? matchState.players.home : matchState.players.away;
          const receiver = teamList && teamList[pass.toIdx];
          if (atk.stage === 'pass_to_striker' && receiver) {
            atk.stage = 'ready_to_shoot';
            const shooter = teamList[atk.shooterIdx] || receiver;
            const dir = atk.team === 'home' ? 1 : -1;
            shooter.targetX = atk.team === 'home' ? 286 : 74;
            shooter.targetY = clamp(shooter.y, 78, 132);
            if (pass.toIdx !== atk.shooterIdx) {
              matchState.pendingPass = {
                team: atk.team,
                fromIdx: pass.toIdx,
                toIdx: atk.shooterIdx,
                startX: receiver.x,
                startY: receiver.y,
                targetX: shooter.targetX,
                targetY: shooter.targetY,
                progress: 0,
                speed: 3.6
              };
              playSfx('pass', { pan: dir * 0.4 });
            } else {
              launchQueuedAttackShot(atk, shooter);
            }
          } else {
            const shooter = (teamList && teamList[atk.shooterIdx]) || receiver || { x: matchState.ballX, y: matchState.ballY, idx: atk.shooterIdx };
            launchQueuedAttackShot(atk, shooter);
          }
        }
      }
    } else if (matchState.ballCarrier && matchState.players && matchState.kickoffPause <= 0) {
      // 3. Top Sürücünün Ayağında Top
      const teamList = matchState.ballCarrier.team === 'home' ? matchState.players.home : matchState.players.away;
      const carrier = teamList && teamList[matchState.ballCarrier.idx];
      if (carrier) {
        const offset = matchState.ballCarrier.team === 'home' ? 5 : -5;
        matchState.ballX = carrier.x + offset;
        matchState.ballY = carrier.y;
        matchState.ballZ = 0;
        matchState.renderBallX = carrier.x + offset;
        matchState.renderBallY = carrier.y;
        matchState.renderBallZ = 0;
      }
    }

    // Oyuncu Pozisyonlarının Yumuşak Geçişi (Locomotion)
    const updateTeamPositions = (teamArr, isHome) => {
      if (!teamArr || !teamArr.length) return;
      teamArr.forEach(p => {
        if (p.isGK && !matchState.pendingShot) {
          const gkGoalX = isHome ? 24 : 336;
          p.targetX = gkGoalX;
          p.targetY = clamp(105 + (matchState.ballY - 105) * 0.35, 86, 124);
        }
        const speedK = p.isGK ? 6.0 : (p.state === 'press' ? 5.2 : 3.8);
        p.x += (p.targetX - p.x) * Math.min(1.0, simDt * speedK);
        p.y += (p.targetY - p.y) * Math.min(1.0, simDt * speedK);
        p.x = clamp(p.x, 14, 346);
        p.y = clamp(p.y, 14, 196);
      });
    };

    if (matchState.players) {
      updateTeamPositions(matchState.players.home, true);
      updateTeamPositions(matchState.players.away, false);
    }

    // Kamera takibi ve yumuşak top render pozisyonu
    const followT = 1 - Math.exp(-18 * simDt);
    matchState.renderBallX += (matchState.ballX - matchState.renderBallX) * followT;
    matchState.renderBallY += (matchState.ballY - matchState.renderBallY) * followT;
    matchState.renderBallZ = matchState.renderBallZ !== undefined ? (matchState.renderBallZ + ((matchState.ballZ || 0) - matchState.renderBallZ) * followT) : (matchState.ballZ || 0);

    // Top izi
    if (matchState.running && !(S.accessibility && S.accessibility.reduceMotion)) {
      matchState.ballTrail.push({ x: matchState.renderBallX, y: matchState.renderBallY });
      if (matchState.ballTrail.length > 7) matchState.ballTrail.shift();
    } else {
      matchState.ballTrail.length = 0;
    }

    const stepFactor = simDt * 60;
    if (matchState.confetti && matchState.confetti.length) {
      matchState.confetti.forEach((c) => {
        c.x += c.vx * stepFactor;
        c.y += c.vy * stepFactor;
        c.vy += 0.14 * stepFactor;
        c.alpha -= 0.022 * stepFactor;
      });
      matchState.confetti = matchState.confetti.filter(c => c.alpha > 0);
    }

    if (matchState.popups && matchState.popups.length) {
      matchState.popups.forEach((p) => {
        p.age += realDt;
        p.y -= 18 * realDt;
      });
      matchState.popups = matchState.popups.filter(p => p.age < p.life);
    }
  }

  function renderMacGunu(root) {
    if (S.week > SEASON_WEEKS) { renderSeasonEnd(root); return; }
    if (!matchState.running) matchState.finished = false;
    const en = isEn();
    const rival = getCurrentRival();
    matchState.rival = rival;
    const str = Math.round(matchStrength(rival));

    root.innerHTML = `
      <div class="card hero-card">
        <div class="card-header">
          <div class="card-title">🔥 ${en ? `Week ${S.week} Match` : `Hafta ${S.week} Maçı`}</div>
          <span class="badge gold">${en ? 'Win Bonus' : 'Galibiyet Primi'}: ${formatMoney(rival.reward)}</span>
        </div>
        <div class="rival-row">
          <img src="${rival.img}" alt="" class="rival-img" />
          <div>
            <div class="rival-club">${esc(rival.club)} <span class="rival-ovr">(${en ? 'OVR' : 'Güç'} ${rival.ovr})</span></div>
            <div class="rival-mgr">${en ? 'Manager' : 'Teknik Direktör'}: ${esc(rival.manager)}</div>
            <div class="rival-style">${esc(rival.style)} • <span class="badge">${rival.badge}</span></div>
          </div>
        </div>
        <div class="tip-box">${esc(rival.tip)}</div>
        <div class="vs-row">
          <span>${en ? 'Our Match Rating' : 'Bizim Maç Gücümüz'}: <b>${str} OVR</b></span>
          <span>${en ? 'Rival' : 'Rakip'}: <b>${rival.ovr} OVR</b></span>
        </div>
        <div style="display:flex; gap:6px; margin-top:8px; overflow-x:auto; padding-top:6px; border-top:1px solid rgba(255,255,255,0.1);">
          <span class="badge gold">🇹🇷 ${en ? `Super League Wk ${S.week}/8` : `Süper Lig Hafta ${S.week}/8`}</span>
          <span class="badge ${S.turkiyeCup && S.turkiyeCup.won ? 'gold' : 'cyan'}">🏆 ${en ? 'Turkiye Cup' : 'Türkiye Kupası'}: ${S.turkiyeCup && S.turkiyeCup.won ? (en ? '🏆 WON!' : '🏆 MÜZEDE!') : (S.week >= 7 ? 'Final' : (S.week >= 5 ? (en ? 'Semi-Final' : 'Yarı Final') : (en ? 'Quarter-Final' : 'Çeyrek Final')))}</span>
          <span class="badge ${S.championsArena && S.championsArena.won ? 'gold' : ''}">🌟 ${en ? 'Champions Arena' : 'Şampiyonlar Arenası'}: ${S.championsArena && S.championsArena.won ? (en ? '🏆 Champions!' : '🏆 Şampiyon!') : (S.points >= 12 ? (en ? 'Ticket Secured' : 'Bilet Cepte') : (en ? 'Aim Top 3' : 'Hedef İlk 3'))}</span>
        </div>
      </div>

      <div class="match-arena">
        <div class="speed-controls" style="display:flex;gap:4px;margin-bottom:8px;">
          <button class="btn btn-outline btn-sm speed-btn ${matchSpeed === 1 ? 'active' : ''}" data-act="matchSpeed" data-spd="1" style="flex:1;padding:4px 0;font-size:11px;">1x</button>
          <button class="btn btn-outline btn-sm speed-btn ${matchSpeed === 2 ? 'active' : ''}" data-act="matchSpeed" data-spd="2" style="flex:1;padding:4px 0;font-size:11px;">2x</button>
          <button class="btn btn-outline btn-sm speed-btn ${matchSpeed === 4 ? 'active' : ''}" data-act="matchSpeed" data-spd="4" style="flex:1;padding:4px 0;font-size:11px;">4x Turbo</button>
          <button class="btn btn-cyan btn-sm" data-act="instantMatch" style="flex:1.4;padding:4px 0;font-size:11px;">⚡ ${en ? 'Instant Sim' : 'Anlık Özet'}</button>
        </div>

        <div class="retro-ticker" id="retroTicker" style="margin-bottom:8px;">
          <span class="ticker-badge">CANLI</span>
          <span class="ticker-text" id="tickerText">${en ? 'Awaiting the referee whistle. Stadium packed to capacity...' : 'Hakem düdüğü bekleniyor. Tribünler tıklım tıklım dolu...'}</span>
        </div>

        <div class="scoreboard">
          <div class="score-team" style="text-align:left;color:var(--emerald-bright);display:flex;align-items:center;gap:6px;">
            ${renderKitSvg(getTeamCustomData('user').primary, getTeamCustomData('user').secondary, getTeamCustomData('user').pattern || 'solid', 22, '10')}
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(S.clubName)}</span>
          </div>
          <div class="score-center"><span id="liveHome">0</span> - <span id="liveAway">0</span></div>
          <div class="score-team" style="text-align:right;color:#fca5a5;display:flex;align-items:center;justify-content:flex-end;gap:6px;">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(rival.club)}</span>
            ${renderKitSvg(rival.kitPrimary || '#ef4444', rival.kitSecondary || '#fde68a', getTeamCustomData(rival.id).pattern || 'solid', 22, '9')}
          </div>
        </div>
        <div class="minute-row">
          <span id="liveMinuteBadge">⏱️ ${en ? "Ready (00')" : "Hazır (00')"}</span>
          <span id="liveWeatherBadge" style="font-size:10.5px;color:#bae6fd;">${S.week === 8 ? (en ? '✨ Champions Night' : '✨ Avrupa Gecesi') : (S.week % 2 === 0 ? (en ? '🌧️ Rainy Derby' : '🌧️ Yağmurlu Derbi') : (en ? '🌙 Floodlit Night' : '🌙 Projektörlü Gece'))}</span>
          <span id="liveMentality">${mentalityLabel()}</span>
        </div>
        
        <div style="position:relative;">
          <canvas id="matchCanvas" width="360" height="210"></canvas>
          <div id="goalBroadcastBanner" class="goal-broadcast-banner" aria-live="polite">
            <div class="goal-broadcast-title" id="goalBroadcastTitle">⚽ GOOOL!</div>
            <div class="goal-broadcast-sub" id="goalBroadcastSub"></div>
          </div>
        </div>
        
        <div class="live-stats-bar" id="liveStatsBar">
          <div class="stat-pill"><span class="stat-pill-lbl">📊 ${en ? 'POSS' : 'TOPLA'}</span><span class="stat-pill-val" id="statPoss">50% - 50%</span></div>
          <div class="stat-pill"><span class="stat-pill-lbl">🎯 ${en ? 'SHOTS' : 'ŞUT'}</span><span class="stat-pill-val" id="statShots">0 (0) - 0 (0)</span></div>
          <div class="stat-pill"><span class="stat-pill-lbl">⚡ xG</span><span class="stat-pill-val" id="statXg">0.0 - 0.0</span></div>
          <div class="stat-pill"><span class="stat-pill-lbl">🚩 ${en ? 'CORNER' : 'KORNER'}</span><span class="stat-pill-val" id="statCorners">0 - 0</span></div>
        </div>
        <div id="liveGoalScorersBar" style="font-size:10.5px;color:#fde68a;text-align:center;margin-top:4px;min-height:14px;"></div>

        <div class="grid-3" style="margin-top:8px;">
          <button class="btn btn-outline" data-act="order" data-val="attack">🔥 ${en ? 'Push Up!' : 'Yüklen!'}</button>
          <button class="btn btn-outline" data-act="order" data-val="balanced">⚖️ ${en ? 'Balanced' : 'Dengeli'}</button>
          <button class="btn btn-outline" data-act="order" data-val="counter">🛡️ ${en ? 'Hold Lead' : 'Skoru Koru'}</button>
        </div>

        <div id="liveSubBar" style="margin-top:8px;padding:7px 9px;border-radius:10px;background:rgba(0,0,0,0.38);border:1px solid rgba(56,189,248,0.28);">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:900;color:#38bdf8;margin-bottom:5px;">
            <span>🔄 ${en ? 'LIVE BENCH SUBSTITUTIONS' : 'CANLI OYUNCU DEĞİŞİKLİĞİ'}</span>
            <span id="liveSubsLeftBadge" class="badge cyan" style="font-size:9.5px;">3/3</span>
          </div>
          <div id="liveSubButtons" style="display:flex;gap:5px;flex-wrap:wrap;">
            ${getBenchPlayers().filter(p => !p.suspended).slice(0, 4).map(bp => `
              <button class="btn btn-outline btn-sm" data-act="makeLiveSub" data-id="${bp.id}" style="flex:1;min-width:92px;padding:4px 6px;font-size:10px;">
                🔺 ${esc(bp.name.split(' ')[0])} <small>(${bp.ovr})</small>
              </button>`).join('')}
          </div>
        </div>
        <div id="postMatchSummaryCard" style="margin-top:8px;"></div>

        <div class="commentary-feed" id="commFeed">
          <div class="comm-line">🎙️ ${en ? 'Kickoff imminent under stadium floodlights—awaiting the whistle!' : 'Stadyum tıklım tıklım dolu! Hakem düdüğü için son kontroller yapılıyor...'}</div>
        </div>
      </div>

      <div style="display:flex;gap:6px;margin-top:10px;">
        <button class="btn btn-outline btn-sm" style="flex:1.1;" data-act="openPress">🎙️ ${en ? 'Press Briefing' : 'Basın Toplantısı'}</button>
        <button class="btn btn-cyan btn-sm" style="flex:1;" data-act="openStandings">📊 ${en ? 'League Table' : 'Puan Cetveli'}</button>
        <button class="btn btn-outline btn-sm" style="flex:0.9;" data-act="openGuide">📖 ${en ? 'Tactics' : 'Taktik'}</button>
      </div>

      <button class="btn btn-gold btn-block" style="margin-top:10px;" id="btnStartMatch" data-act="startMatch">⚽ ${en ? 'KICK OFF LIVE MATCH!' : 'SAHAYA ÇIK & MAÇI BAŞLAT!'}</button>`;

    drawPitchCanvas(0);
  }

  function mentalityLabel() {
    const en = isEn();
    return `${S.formation} • ${S.mentality === 'attack' ? (en ? '🔥 Attack' : '🔥 Hücum') : S.mentality === 'balanced' ? (en ? '⚖️ Balanced' : '⚖️ Dengeli') : (en ? '🛡️ Counter' : '🛡️ Kontra')}`;
  }

  function drawPitchCanvas() {
    const cvs = $('matchCanvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const W = cvs.width, H = cvs.height;

    ctx.save();
    ctx.fillStyle = '#072e18';
    ctx.fillRect(0, 0, W, H);

    // Kamera sarsıntısı ve zoom punch YALNIZCA görsel tuvale uygulanır (fizik state bozulmaz)
    ctx.translate(W / 2 + cameraState.offsetX, H / 2 + cameraState.offsetY);
    if (cameraState.roll) ctx.rotate(cameraState.roll);
    if (cameraState.zoom !== 1.0) ctx.scale(cameraState.zoom, cameraState.zoom);
    ctx.translate(-W / 2, -H / 2);

    // Çim Deseni (2.5D TV Yayını Perspektifli Biçilmiş Saha Şeritleri + Üst Tribün & LED Reklam Panosu)
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#0e5b31' : '#0b4b28';
      ctx.fillRect(i * (W / 8), 0, W / 8, H);
    }
    ctx.fillStyle = 'rgba(16, 185, 129, 0.05)';
    for (let j = 0; j < 6; j += 2) {
      ctx.fillRect(0, j * (H / 6), W, H / 6);
    }

    // 2.5D TV Yayını Üst Tribün & Canlı LED Sponsor Panosu
    ctx.fillStyle = 'rgba(3, 12, 8, 0.92)';
    ctx.fillRect(0, 0, W, 11);
    const spObj = SHIRT_SPONSORS[S.shirtSponsor] || SHIRT_SPONSORS.bank;
    const ledColors = ['#10b981', '#f59e0b', '#38bdf8', '#10b981'];
    for (let b = 0; b < 4; b++) {
      ctx.fillStyle = ledColors[b % ledColors.length];
      ctx.fillRect(14 + b * 84, 7.5, 78, 2.2);
    }
    // Hareketli taraftar noktaları
    const crowdPulse = performance.now() * 0.004;
    for (let cx = 18; cx < W - 18; cx += 11) {
      const cy = 3.5 + Math.sin(crowdPulse + cx * 0.4) * 1.1;
      ctx.fillStyle = (cx % 22 === 0) ? '#fde68a' : '#34d399';
      ctx.fillRect(cx, cy, 2.2, 2.2);
    }
    ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
    ctx.font = 'bold 5.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${S.clubName} ARENA • ${(isEn() ? spObj.nameEn : spObj.nameTr).replace(/^[^\s]+\s/, '')} • ELOCKMAN TV 2.5D`, W / 2, 5.5);

    // 2.5D Perspektif Derinlik Gölgelendirmesi (Üst ve Alt Kenar Vignette)
    const pitchGrad = ctx.createLinearGradient(0, 10, 0, H);
    pitchGrad.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
    pitchGrad.addColorStop(0.2, 'rgba(0, 0, 0, 0)');
    pitchGrad.addColorStop(0.85, 'rgba(0, 0, 0, 0)');
    pitchGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
    ctx.fillStyle = pitchGrad;
    ctx.fillRect(0, 10, W, H - 10);

    // Stadyum Projektör Işıkları (4 Köşe Floodlight Glow)
    const drawFlood = (fx, fy) => {
      const g = ctx.createRadialGradient(fx, fy, 4, fx, fy, 115);
      g.addColorStop(0, 'rgba(255, 252, 230, 0.16)');
      g.addColorStop(0.5, 'rgba(167, 243, 208, 0.05)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };
    drawFlood(14, 10); drawFlood(W - 14, 10);
    drawFlood(14, H - 10); drawFlood(W - 14, H - 10);

    // Saha Çizgileri, Köşe Yayları ve Ceza Sahası Yayları
    ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 1.8;
    ctx.strokeRect(12, 10, W - 24, H - 20);
    ctx.beginPath(); ctx.moveTo(W / 2, 10); ctx.lineTo(W / 2, H - 10); ctx.stroke();
    ctx.beginPath(); ctx.arc(W / 2, H / 2, 28, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.beginPath(); ctx.arc(W / 2, H / 2, 2.5, 0, Math.PI * 2); ctx.fill();

    // 4 Köşe Bayrağı Yayları
    [[12, 10, 0, Math.PI / 2], [W - 12, 10, Math.PI / 2, Math.PI], [W - 12, H - 10, Math.PI, Math.PI * 1.5], [12, H - 10, Math.PI * 1.5, Math.PI * 2]].forEach(([cx, cy, a0, a1]) => {
      ctx.beginPath(); ctx.arc(cx, cy, 7, a0, a1); ctx.stroke();
    });

    // Ceza Sahaları, Yayları ve 3B Kale Ağları
    ctx.strokeRect(12, H / 2 - 44, 46, 88);
    ctx.strokeRect(W - 58, H / 2 - 44, 46, 88);
    ctx.strokeRect(12, H / 2 - 22, 18, 44);
    ctx.strokeRect(W - 30, H / 2 - 22, 18, 44);
    ctx.beginPath(); ctx.arc(38, H / 2, 22, -0.68, 0.68); ctx.stroke();
    ctx.beginPath(); ctx.arc(W - 38, H / 2, 22, Math.PI - 0.68, Math.PI + 0.68); ctx.stroke();
    ctx.beginPath(); ctx.arc(38, H / 2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(W - 38, H / 2, 2, 0, Math.PI * 2); ctx.fill();

    // Kale Direkleri ve Titreşimli File Dokusu
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.5;

    // Sol Kale (Ev Sahibi Kalesi)
    const shakeH = matchState.netShakeHome > 0 ? Math.sin(performance.now() * 0.05) * 5 * matchState.netShakeHome : 0;
    ctx.fillRect(4 + shakeH, H / 2 - 16, 8, 32);
    ctx.strokeRect(4 + shakeH, H / 2 - 16, 8, 32);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 0.8;
    for (let gy = H / 2 - 16; gy <= H / 2 + 16; gy += 6) {
      ctx.beginPath(); ctx.moveTo(4 + shakeH, gy); ctx.lineTo(12, gy); ctx.stroke();
    }

    // Sağ Kale (Rakip Kale)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.5;
    const shakeA = matchState.netShakeAway > 0 ? Math.sin(performance.now() * 0.05) * 5 * matchState.netShakeAway : 0;
    ctx.fillRect(W - 12 + shakeA, H / 2 - 16, 8, 32);
    ctx.strokeRect(W - 12 + shakeA, H / 2 - 16, 8, 32);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 0.8;
    for (let gy = H / 2 - 16; gy <= H / 2 + 16; gy += 6) {
      ctx.beginPath(); ctx.moveTo(W - 12 + shakeA, gy); ctx.lineTo(W - 4, gy); ctx.stroke();
    }
    ctx.restore();

    const t = matchState.minute * 0.25;
    const bx = matchState.renderBallX !== undefined ? matchState.renderBallX : matchState.ballX;
    const by = matchState.renderBallY !== undefined ? matchState.renderBallY : matchState.ballY;

    const scheme = PITCH_SCHEMES[S.formation] || PITCH_SCHEMES['4-3-3'];
    const mentalityShift = S.mentality === 'attack' ? 14 : S.mentality === 'counter' ? -12 : 0;

    const homePlayers = scheme.map((p, idx) => {
      if (idx === 0) return [p[0], clamp(H / 2 + (by - H / 2) * 0.22, H / 2 - 18, H / 2 + 18)];
      return [clamp(p[0] + mentalityShift, 42, W - 48), p[1]];
    });

    const awayPlayers = scheme.map((p, idx) => {
      if (idx === 0) return [W - p[0], clamp(H / 2 + (by - H / 2) * 0.22, H / 2 - 18, H / 2 + 18)];
      return [clamp(W - p[0] - mentalityShift * 0.5, 48, W - 42), p[1]];
    });

    if (bx > 280) {
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W - 20, H / 2, 22 + Math.sin(t * 3) * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (bx < 80) {
      ctx.save();
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(20, H / 2, 22 + Math.sin(t * 3) * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    let nearestHome = null;
    let nearestDist = 9999;
    const hList = (matchState.players && matchState.players.home && matchState.players.home.length === 11)
      ? matchState.players.home
      : homePlayers.map(p => ({ x: p[0], y: p[1] }));
    hList.forEach((p, i) => {
      const d = Math.hypot(p.x - bx, p.y - by);
      if (d < nearestDist) { nearestDist = d; nearestHome = [p.x, p.y]; }
    });
    if (nearestHome && nearestDist < 85) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(nearestHome[0], nearestHome[1]);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.restore();
    }

    const homeCustom = getTeamCustomData('user');
    const awayCustom = matchState.rival ? getTeamCustomData(matchState.rival.id) : getTeamCustomData('r1');
    const homeFill = homeCustom.primary || '#10b981';
    const homeStroke = homeCustom.secondary || '#fff';
    const awayFill = awayCustom.primary || '#ef4444';
    const awayStroke = awayCustom.secondary || '#fde68a';

    const dot = (x, y, fill, stroke, num, hasBall, isCaptain, idx) => {
      // 1. Çim üzerinde oyuncu gölgesi
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(x + 1, y + 5.5, 6.4, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. Top sürücünün altında taktiksel ışık halkası
      if (hasBall) {
        ctx.fillStyle = fill === homeFill ? 'rgba(52, 211, 153, 0.45)' : 'rgba(239, 68, 68, 0.45)';
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 3. Forma gövdesi + radyal parlama
      const grad = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 7.5);
      grad.addColorStop(0, '#ffffff55');
      grad.addColorStop(0.45, fill);
      grad.addColorStop(1, fill);
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // 4. Oyuncu Kafası, Saç & Ten Tonu (Üst Kenarda Yüz Detayı)
      const skinTones = ['#f8d5b8', '#e0ac69', '#d29a67', '#8d5524'];
      const hairTones = ['#1a1a1a', '#3e2723', '#2c1810', '#d4a373'];
      const skin = skinTones[(idx || 0) % skinTones.length];
      const hair = hairTones[(idx || 0) % hairTones.length];

      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(x, y - 4.2, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hair;
      ctx.beginPath();
      ctx.arc(x, y - 5.0, 1.8, Math.PI, Math.PI * 2);
      ctx.fill();

      // 5. Kaptan Pazubandı (Captain Armband - Sarı C Bandı)
      if (isCaptain) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x - 7.6, y - 2.2, 2.6, 4.4);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(x - 7.6, y - 2.2, 2.6, 4.4);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 3.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('C', x - 6.3, y);
      }

      // 6. Forma Numarası (1-99) Yüksek Kontrast
      if (num) {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.font = 'bold 7.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(num, x + 0.5, y + 1.2);
        ctx.fillStyle = stroke === '#ffffff' || stroke === '#fff' ? '#ffffff' : '#f8fafc';
        ctx.fillText(num, x, y + 0.8);
      }

      // 7. 2.5D TV Yayını: Top Sürücünün Üstünde Soyadı Etiketi
      if (hasBall && fill === homeFill) {
        const starters = getActiveStarters();
        const pl = starters[(idx || 0) % Math.max(1, starters.length)];
        if (pl && pl.name) {
          const surname = pl.name.replace(/\s*\(K\)/, '').split(' ').slice(-1)[0].toUpperCase();
          ctx.fillStyle = 'rgba(4, 19, 12, 0.85)';
          ctx.fillRect(x - 18, y - 16, 36, 8);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 0.7;
          ctx.strokeRect(x - 18, y - 16, 36, 8);
          ctx.fillStyle = '#fde68a';
          ctx.font = 'bold 5.8px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(surname.slice(0, 8), x, y - 12);
        }
      }
    };

    if (matchState.players && matchState.players.home && matchState.players.home.length === 11) {
      matchState.players.home.forEach((p, i) => {
        const hasBall = matchState.ballCarrier && matchState.ballCarrier.team === 'home' && matchState.ballCarrier.idx === i;
        dot(p.x, p.y, i === 0 ? '#f59e0b' : homeFill, homeStroke, p.num || String(i + 1), hasBall, i === 4, i);
      });
      matchState.players.away.forEach((p, i) => {
        const hasBall = matchState.ballCarrier && matchState.ballCarrier.team === 'away' && matchState.ballCarrier.idx === i;
        dot(p.x, p.y, i === 0 ? '#38bdf8' : awayFill, awayStroke, p.num || String(i + 1), hasBall, false, i);
      });
    } else {
      homePlayers.forEach((p, i) => {
        dot(p[0], p[1], i === 0 ? '#f59e0b' : homeFill, homeStroke, i === 0 ? '1' : String(i + 1), false, i === 4, i);
      });
      awayPlayers.forEach((p, i) => {
        dot(p[0], p[1], i === 0 ? '#38bdf8' : awayFill, awayStroke, i === 0 ? '1' : String(i + 1), false, false, i);
      });
    }

    // Top Hareket İzi
    if (matchState.ballTrail && matchState.ballTrail.length > 1) {
      for (let i = 0; i < matchState.ballTrail.length; i++) {
        const pt = matchState.ballTrail[i];
        const ratio = (i + 1) / matchState.ballTrail.length;
        ctx.fillStyle = `rgba(255, 255, 255, ${ratio * 0.25})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2 + ratio * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Top Gölgesi ve 2.5D Top
    const bz = matchState.renderBallZ !== undefined ? matchState.renderBallZ : (matchState.ballZ || 0);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(bx + 1.5, by + 4.5 + bz * 0.45, Math.max(3, 5 - bz * 0.12), Math.max(1.5, 2.5 - bz * 0.06), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(bx, by - bz, 5.5 + bz * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#05140b';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Kademeli Parçacıklar & Gol Konfetisi
    if (matchState.confetti && matchState.confetti.length) {
      matchState.confetti.forEach((c) => {
        ctx.fillStyle = c.color;
        ctx.globalAlpha = Math.max(0, c.alpha);
        ctx.fillRect(c.x, c.y, c.size, c.size);
      });
      ctx.globalAlpha = 1.0;
    }

    // Sahada Uçan Dünya-Uzayı Bildirimleri (GOOOL!, DİREK!, KURTARIŞ!)
    if (matchState.popups && matchState.popups.length) {
      matchState.popups.forEach((p) => {
        const k = clamp(p.age / p.life, 0, 1);
        const scale = k < 0.2 ? 0.7 + (k / 0.2) * 0.45 : 1.15 - (k - 0.2) * 0.15;
        const alpha = k > 0.65 ? 1 - (k - 0.65) / 0.35 : 1;
        ctx.save();
        ctx.globalAlpha = clamp(alpha, 0, 1);
        const safePopupX = clamp(p.x, 68, W - 68);
        const safePopupY = clamp(p.y, 22, H - 22);
        ctx.translate(safePopupX, safePopupY);
        ctx.scale(scale, scale);
        ctx.font = '900 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(4, 19, 12, 0.9)';
        ctx.strokeText(p.text, 0, 0);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, 0, 0);
        ctx.restore();
      });
    }

    // Dinamik Maç Hava Durumu (Yağmurlu Derbi Damlaları / Avrupa Yıldız Işıkları)
    if (matchState.weather === 'rain' && !(S.accessibility && S.accessibility.reduceMotion)) {
      ctx.save();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.28)';
      ctx.lineWidth = 1;
      const rainT = performance.now() * 0.16;
      for (let r = 0; r < 26; r++) {
        const rx = ((r * 43 + rainT * 1.3) % (W + 40)) - 20;
        const ry = ((r * 29 + rainT * 2.4) % (H + 20)) - 10;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 4, ry + 11);
        ctx.stroke();
      }
      ctx.restore();
    } else if (matchState.weather === 'europe') {
      const flare = 0.08 + Math.sin(performance.now() * 0.003) * 0.04;
      const eg = ctx.createRadialGradient(W / 2, 12, 8, W / 2, 12, 150);
      eg.addColorStop(0, `rgba(251, 191, 36, ${flare})`);
      eg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = eg;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();
  }

  let _goalBannerTimer = null;
  function showGoalBroadcast(scorerName, minute, isAway) {
    const b = $('goalBroadcastBanner');
    if (!b || matchState.instantMode) return;
    b.classList.toggle('away', !!isAway);
    const titleEl = $('goalBroadcastTitle');
    const subEl = $('goalBroadcastSub');
    if (titleEl) titleEl.textContent = isAway ? (isEn() ? '⚠️ OPPONENT GOAL' : '⚠️ RAKİP GOL') : (isEn() ? '⚽ GOOOAL!' : '⚽ GOOOOL!');
    if (subEl) subEl.textContent = `${scorerName} • ${minute}' • ${matchState.home} - ${matchState.away}`;
    b.classList.add('show');
    if (_goalBannerTimer) clearTimeout(_goalBannerTimer);
    _goalBannerTimer = setTimeout(() => { b.classList.remove('show'); }, 1450);
  }

  function spawnGoalConfetti() {
    playSfx('cheer');
    spawnPitchParticles(matchState.ballX, matchState.ballY, 36, ['#fbbf24', '#34d399', '#38bdf8', '#ffffff', '#f59e0b']);
  }

  function addComm(text, isGoal) {
    const feed = $('commFeed');
    if (!feed) return;
    const div = document.createElement('div');
    div.className = 'comm-line' + (isGoal ? ' goal' : '');
    div.innerHTML = text;
    feed.prepend(div);
  }

  function inMatchOrder(val) {
    if (!matchState.running) { showToast('Önce maçı başlatın Başkanım!'); return; }
    playSfx('click');
    S.mentality = val;
    const lbl = $('liveMentality');
    if (lbl) lbl.textContent = mentalityLabel();
    const msg = val === 'attack'
      ? 'Kemal Hoca kenardan "Hücum! Herkes ileri!" diye bağırıyor!'
      : val === 'balanced'
        ? 'Takım topu ayağında tutmaya ve oyunu sakinleştirmeye başladı.'
        : 'Savunma hatları birbirine yaklaştırıldı, çelik kontra aranıyor.';
    addComm(`📣 <b>${matchState.minute}'</b> ${msg}`);
  }

  function startLiveMatch() {
    if (matchState.running || S.week > SEASON_WEEKS) return;
    destroyKemalSpotlight();
    if (_postMatchModalTimer) {
      clearTimeout(_postMatchModalTimer);
      _postMatchModalTimer = null;
    }
    if (avg(S.players, 'stamina') < 25) { showToast('⚠️ Takım bitkin! Kadro sekmesinden dinlenme yaptırın.'); }
    const btn = $('btnStartMatch');
    if (btn) btn.disabled = true;
    _hitStopId++;
    matchTimeScale = 1.0;
    _simTickAccum = 0;
    cameraState.trauma = 0;
    cameraState.zoom = 1.0;
    cameraState.targetZoom = 1.0;
    playSfx('whistle');
    startCrowdAtmosphere();
    Object.assign(matchState, {
      running: true, pausedForClutch: false, pausedForHalftime: false,
      minute: 0, home: 0, away: 0,
      subsLeft: 3,
      goalLog: [],
      ballX: 180, ballY: 105, ballZ: 0,
      renderBallX: 180, renderBallY: 105, renderBallZ: 0,
      ballTrail: [],
      rival: getCurrentRival(),
      weather: S.week === 8 ? 'europe' : (S.week % 2 === 0 ? 'rain' : 'clear'),
      clutchAt: 72 + Math.floor(Math.random() * 14),
      clutchDone: false, htDone: false, finished: false,
      stats: { homeShots: 0, homeTarget: 0, awayShots: 0, awayTarget: 0, homeCorners: 0, awayCorners: 0, homePoss: 52 },
      confetti: [],
      popups: [],
      players: { home: [], away: [] },
      possession: 'home',
      ballCarrier: null,
      pendingShot: null,
      pendingPass: null,
      netShakeHome: 0,
      netShakeAway: 0
    });
    initDynamicMatchPlayers();
    matchState.str = matchStrength(matchState.rival);
    addComm(`🔔 <b>1'</b> Hakem düdüğü çaldı! ${esc(S.clubName)} - ${esc(matchState.rival.club)} mücadelesi başladı!`);
    setTimeout(() => playVoice('voice_kickoff.wav'), 200);
    startMatchRenderer();
    const interval = Math.max(25, Math.round(110 / matchSpeed));
    matchState.timer = setInterval(stepMatch, interval);
  }

  function updateLiveStatsUI() {
    const s = matchState.stats;
    if ($('statPoss')) $('statPoss').textContent = `%${Math.round(s.homePoss)} - %${100 - Math.round(s.homePoss)}`;
    if ($('statShots')) $('statShots').textContent = `${s.homeShots} (${s.homeTarget}) - ${s.awayShots} (${s.awayTarget})`;
    if ($('statCorners')) $('statCorners').textContent = `${s.homeCorners} - ${s.awayCorners}`;
    if ($('statXg')) {
      const hXg = (s.homeShots * 0.11 + s.homeTarget * 0.22 + matchState.home * 0.35).toFixed(1);
      const aXg = (s.awayShots * 0.11 + s.awayTarget * 0.22 + matchState.away * 0.35).toFixed(1);
      $('statXg').textContent = `${hXg} - ${aXg}`;
    }
    if ($('liveGoalScorersBar') && Array.isArray(matchState.goalLog) && matchState.goalLog.length) {
      $('liveGoalScorersBar').innerHTML = matchState.goalLog.map(g =>
        `<span style="margin:0 4px;color:${g.team === 'home' ? '#6ee7b7' : '#fca5a5'};">${g.min}' ${esc(g.scorer)} ⚽</span>`
      ).join('•');
    }
  }

  function simulateDynamicTacticsStep() {
    if (matchState.pendingShot || matchState.pendingPass || matchState.pendingAttack || matchState.kickoffPause > 0) return;

    const isHome = matchState.possession === 'home';
    const teamArr = isHome ? (matchState.players && matchState.players.home) : (matchState.players && matchState.players.away);
    const oppArr = isHome ? (matchState.players && matchState.players.away) : (matchState.players && matchState.players.home);
    if (!teamArr || teamArr.length < 11 || !oppArr || oppArr.length < 11) return;

    if (!matchState.ballCarrier || matchState.ballCarrier.team !== matchState.possession) {
      matchState.ballCarrier = { team: matchState.possession, idx: 6 };
    }
    const carrier = teamArr[matchState.ballCarrier.idx] || teamArr[6];
    const dir = isHome ? 1 : -1;

    // 1. Dribbling: Top taşıyıcı rakip ceza sahasına doğru yönelir (top ışınlanmaz!)
    carrier.targetX = clamp(carrier.x + dir * (16 + Math.random() * 18), 36, 324);
    carrier.targetY = clamp(carrier.baseY + Math.sin(matchState.minute * 0.7) * 38, 30, 180);
    matchState.ballX = carrier.x + dir * 5;
    matchState.ballY = carrier.y;
    matchState.ballZ = 0;

    // 2. Pres / Savunma: En yakın rakip savunmacı topa doğru sprint atar
    let nearestOpp = null;
    let nearestDist = 9999;
    oppArr.forEach((op, idx) => {
      if (idx === 0) return;
      const d = Math.hypot(op.x - carrier.x, op.y - carrier.y);
      if (d < nearestDist) { nearestDist = d; nearestOpp = op; }
    });
    if (nearestOpp) {
      nearestOpp.state = 'press';
      nearestOpp.targetX = carrier.x;
      nearestOpp.targetY = carrier.y;
    }

    // 3. Forvet Koşuları (Forward runs into space & penalty box)
    teamArr.forEach((p, idx) => {
      if (idx === 0 || idx === carrier.idx) return;
      if (p.role === 'FWD') {
        p.targetX = clamp(carrier.x + dir * (26 + Math.random() * 20), 40, 325);
        p.targetY = clamp(p.baseY + Math.sin(matchState.minute * 0.9 + idx) * 22, 25, 185);
      } else if (p.role === 'MID') {
        p.targetX = clamp(carrier.x - dir * 16 + (idx % 2 === 0 ? 10 : -10), 40, 320);
        p.targetY = clamp(p.baseY + Math.cos(matchState.minute * 0.6 + idx) * 18, 25, 185);
      }
    });

    // 4. Savunma Kademesi (Defensive shape)
    oppArr.forEach((p, idx) => {
      if (idx === 0 || p === nearestOpp) return;
      const defAnchorX = isHome ? Math.max(160, carrier.x - 24) : Math.min(200, carrier.x + 24);
      p.targetX = clamp(defAnchorX + (p.baseX - (isHome ? 280 : 80)) * 0.4, 40, 320);
      p.targetY = clamp(p.baseY + (carrier.y - 105) * 0.3, 25, 185);
      p.state = 'mark';
    });

    // 5. Pas süzülmesi (Smooth passing)
    const shouldPass = matchState.minute % 3 === 0 || (nearestDist < 24 && Math.random() < 0.6);
    if (shouldPass && !matchState.pendingPass) {
      const candidates = teamArr.filter(p => !p.isGK && p.idx !== carrier.idx);
      if (candidates.length) {
        const receiver = candidates.sort((a, b) => {
          const scoreA = (a.targetX - carrier.x) * dir + Math.random() * 20;
          const scoreB = (b.targetX - carrier.x) * dir + Math.random() * 20;
          return scoreB - scoreA;
        })[0] || pick(candidates);

        matchState.pendingPass = {
          team: matchState.possession,
          fromIdx: carrier.idx,
          toIdx: receiver.idx,
          startX: carrier.x,
          startY: carrier.y,
          targetX: receiver.targetX,
          targetY: receiver.targetY,
          progress: 0,
          speed: 2.8
        };
        const pan = (carrier.x / 360) * 2 - 1;
        playSfx('pass', { pan });
      }
    }
  }

  function resolveMatchChance(isInstant) {
    const diff = matchState.str - matchState.rival.ovr;
    let homeP = 0.22 + diff * 0.022;
    let awayP = 0.17 - diff * 0.018;

    if (S.mentality === 'attack') { homeP += 0.07; awayP += 0.05; matchState.stats.homePoss = clamp(matchState.stats.homePoss + 2, 40, 68); }
    if (S.mentality === 'counter') { homeP -= 0.03; awayP -= 0.06; matchState.stats.homePoss = clamp(matchState.stats.homePoss - 2, 35, 60); }
    if (S.speech === 'fire' && matchState.minute < 30) homeP += 0.04;
    if (S.speech === 'calm') awayP -= 0.03;

    homeP = clamp(homeP, 0.06, 0.52);
    awayP = clamp(awayP, 0.04, 0.46);

    const r = Math.random();
    if (isInstant) {
      if (r < homeP) {
        matchState.stats.homeShots++;
        matchState.stats.homeTarget++;
        matchState.ballX = 342;
        matchState.ballY = 105;
        homeGoal();
      } else if (r > 1 - awayP) {
        matchState.stats.awayShots++;
        matchState.stats.awayTarget++;
        matchState.ballX = 18;
        matchState.ballY = 105;
        awayGoal();
      } else {
        if (Math.random() < 0.5) {
          matchState.stats.homeShots++;
          if (Math.random() < 0.4) {
            matchState.stats.homeTarget++;
            matchState.stats.homeCorners++;
          }
        } else {
          matchState.stats.awayShots++;
          if (Math.random() < 0.4) {
            matchState.stats.awayTarget++;
            matchState.stats.awayCorners++;
          }
        }
      }
      updateLiveStatsUI();
      return;
    }

    // CANLI MOD: Hücum organizasyonu (pas zinciri) ile forveti pozisyona sokar, ardından şut fırlatır!
    if (matchState.pendingShot || matchState.pendingAttack || matchState.kickoffPause > 0) return;

    const queueLiveAttack = (team, outcome) => {
      const isHomeTeam = team === 'home';
      const teamArr = isHomeTeam ? matchState.players.home : matchState.players.away;
      const shooter = (teamArr && (teamArr[9] || teamArr[8] || teamArr[6])) || { x: isHomeTeam ? 280 : 80, y: 105, idx: 9 };
      const atk = {
        team,
        shooterIdx: shooter.idx || 9,
        outcome, // 'goal' | 'save' | 'post' | 'miss'
        stage: 'ready_to_shoot'
      };
      if (isHomeTeam) {
        matchState.stats.homeShots++;
        if (outcome === 'goal' || outcome === 'save') matchState.stats.homeTarget++;
      } else {
        matchState.stats.awayShots++;
        if (outcome === 'goal' || outcome === 'save') matchState.stats.awayTarget++;
      }

      const inAttackThird = isHomeTeam ? (matchState.ballX >= 235) : (matchState.ballX <= 125);
      if (inAttackThird && Math.hypot(shooter.x - matchState.ballX, shooter.y - matchState.ballY) < 65) {
        matchState.possession = team;
        matchState.ballCarrier = null;
        launchQueuedAttackShot(atk, shooter);
      } else {
        // Önce orta saha (#6 / #8) veya forvet (#9) pas zinciriyle ceza sahasına gir
        matchState.possession = team;
        const fromIdx = (matchState.ballCarrier && matchState.ballCarrier.team === team) ? matchState.ballCarrier.idx : 6;
        const passer = (teamArr && teamArr[fromIdx]) || { x: matchState.ballX, y: matchState.ballY, idx: 6 };
        const midIdx = fromIdx === 8 ? (atk.shooterIdx) : 8;
        const midPlayer = (teamArr && teamArr[midIdx]) || shooter;
        midPlayer.targetX = isHomeTeam ? 248 : 112;
        midPlayer.targetY = clamp(midPlayer.baseY || 105, 65, 145);
        shooter.targetX = isHomeTeam ? 286 : 74;
        shooter.targetY = clamp(105 + (Math.random() - 0.5) * 34, 72, 138);
        atk.stage = midIdx === atk.shooterIdx ? 'ready_to_shoot' : 'pass_to_striker';
        matchState.pendingAttack = atk;
        matchState.pendingPass = {
          team,
          fromIdx: passer.idx,
          toIdx: midIdx,
          startX: matchState.ballX,
          startY: matchState.ballY,
          targetX: midPlayer.targetX,
          targetY: midPlayer.targetY,
          progress: 0,
          speed: 3.4
        };
        playSfx('pass', { pan: isHomeTeam ? 0.3 : -0.3 });
      }
    };

    if (r < homeP) {
      queueLiveAttack('home', 'goal');
    } else if (r > 1 - awayP) {
      queueLiveAttack('away', 'goal');
    } else {
      const team = Math.random() < 0.5 ? 'home' : 'away';
      const subR = Math.random();
      const outcome = subR < 0.42 ? 'save' : subR < 0.65 ? 'post' : 'miss';
      queueLiveAttack(team, outcome);
    }
  }

  function launchQueuedAttackShot(atk, shooter) {
    const isHomeTeam = atk.team === 'home';
    const sx = shooter ? shooter.x : (isHomeTeam ? 280 : 80);
    const sy = shooter ? shooter.y : 105;
    const goalX = isHomeTeam ? 346 : 14;
    let targetX = goalX;
    let targetY = 96 + Math.random() * 18;
    const shotObj = {
      team: atk.team,
      shooterIdx: atk.shooterIdx,
      startX: sx,
      startY: sy,
      targetX,
      targetY,
      progress: 0,
      speed: atk.outcome === 'goal' ? 4.4 : 4.1,
      label: null
    };
    if (atk.outcome === 'goal') {
      shotObj.isGoal = true;
    } else if (atk.outcome === 'save') {
      shotObj.isSave = true;
      shotObj.targetX = isHomeTeam ? 340 : 20;
      shotObj.targetY = 98 + Math.random() * 14;
    } else if (atk.outcome === 'post') {
      shotObj.isPost = true;
      shotObj.targetX = isHomeTeam ? 344 : 16;
      shotObj.targetY = Math.random() < 0.5 ? 89 : 121;
    } else {
      shotObj.isMiss = true;
      shotObj.targetX = isHomeTeam ? 350 : 10;
      shotObj.targetY = Math.random() < 0.5 ? 65 : 145;
    }
    matchState.possession = atk.team;
    matchState.ballCarrier = null;
    matchState.pendingAttack = null;
    matchState.pendingShot = shotObj;
    playSfx('kick', { pan: isHomeTeam ? 0.6 : -0.6 });
    const tickerEl = $('tickerText');
    if (tickerEl) {
      tickerEl.textContent = isHomeTeam
        ? `${matchState.minute}' ${esc(S.clubName)} oyuncusu sert şutunu çekti! Kaleci köşeye uzanıyor...`
        : `${matchState.minute}' ${esc(matchState.rival.club)} forveti tehlikeli vurdu!`;
    }
  }

  function stepMatch() {
    if (!matchState.running || matchState.pausedForClutch || matchState.pausedForHalftime) return;
    if (!matchState.instantMode && matchTimeScale < 1.0) {
      _simTickAccum += Math.max(0, matchTimeScale);
      if (_simTickAccum < 1.0) return;
      _simTickAccum -= 1.0;
    } else {
      _simTickAccum = 0;
    }
    matchState.minute++;

    if (!matchState.players || !matchState.players.home || matchState.players.home.length !== 11) {
      initDynamicMatchPlayers();
    }

    if (matchState.instantMode) {
      if (matchState.minute % 10 === 0 && matchState.minute < 90) {
        resolveMatchChance(true);
      } else {
        matchState.ballX = clamp(180 + (matchState.home - matchState.away) * 35 + (Math.sin(matchState.minute) * 60), 40, 320);
        matchState.ballY = clamp(105 + Math.cos(matchState.minute * 1.3) * 50, 30, 180);
      }
      matchState.renderBallX = matchState.ballX;
      matchState.renderBallY = matchState.ballY;
      drawPitchCanvas();
      if (matchState.minute >= 90) finishLiveMatch();
      return;
    }

    // CANLI 2D MOTOR: Dinamik taktiksel hareket ve paslar
    simulateDynamicTacticsStep();

    // Dinamik Seyirci Uğultusu & Heyecan Seviyesi
    const goalDist = Math.min(matchState.ballX - 18, 342 - matchState.ballX);
    const exc = clamp(1.0 - (goalDist / 125), 0, 1);
    setCrowdExcitement(exc);

    // Retro FM Ticker Anlatımı
    const tickerEl = $('tickerText');
    if (tickerEl && matchState.minute % 3 === 0 && !matchState.pendingShot) {
      if (matchState.ballX > 250) {
        tickerEl.textContent = `${matchState.minute}' ${esc(S.clubName)} rakip ceza sahasına yüklendi! Şut açısı aranıyor...`;
      } else if (matchState.ballX < 110) {
        tickerEl.textContent = `${matchState.minute}' ${esc(matchState.rival.club)} tehlikeli geliyor! Savunmamız yerleşti.`;
      } else {
        const randPlayer = S.players[matchState.minute % S.players.length];
        tickerEl.textContent = `${matchState.minute}' ${randPlayer ? esc(randPlayer.name) : 'Takım'} orta alanda oyunu kontrol ediyor.`;
      }
    }

    const minEl = $('liveMinuteBadge');
    if (minEl) minEl.textContent = `⏱️ Canlı: ${matchState.minute}'`;

    // 45. Dakika: Devre Arası Soyunma Odası
    if (!matchState.htDone && matchState.minute === 45) {
      matchState.htDone = true;
      openHalftime();
      return;
    }

    // Kritik Dakika: Frikik / Penaltı (70-85 arası)
    if (!matchState.clutchDone && matchState.minute >= matchState.clutchAt) {
      matchState.clutchDone = true;
      openClutch();
      return;
    }

    // Her 10 dakikada pozisyon ve canlı istatistik simülasyonu
    if (matchState.minute % 10 === 0 && matchState.minute < 90) {
      resolveMatchChance(false);
    }

    if (matchState.minute >= 90) finishLiveMatch();
  }

  function homeGoal(label) {
    matchState.home++;
    const pan = (matchState.ballX / 360) * 2 - 1;
    emitFeedback('large', {
      sfx: 'goal',
      sfxOpts: { pan },
      x: 338,
      y: 105,
      popup: 'GOOOL! ⚽',
      popupColor: '#fbbf24',
      flash: true,
      haptic: true
    });
    spawnGoalConfetti();
    const shooters = S.players.filter(p => !p.pos.startsWith('KL'));
    const scorer = label ? (shooters[0] || S.players[0]) : pick(shooters.length ? shooters : S.players);
    scorer.goals++;
    const others = S.players.filter(p => p !== scorer && !p.pos.startsWith('KL'));
    if (others.length) pick(others).assists++;
    const homeEl = $('liveHome');
    if (homeEl) {
      homeEl.textContent = matchState.home;
      popElement(homeEl);
    }
    addComm(`⚽ <b>GOOOL! (${matchState.minute}')</b> ${esc(scorer.name)} ${label || 'topu ağlara gönderdi!'} (${matchState.home}-${matchState.away})`, true);
    if (!Array.isArray(matchState.goalLog)) matchState.goalLog = [];
    matchState.goalLog.push({ min: matchState.minute, scorer: scorer.name.replace(/\s*\(K\)/, '').split(' ').slice(-1)[0], team: 'home' });
    updateLiveStatsUI();
    showGoalBroadcast(scorer.name, matchState.minute, false);
    setTimeout(() => playVoice('voice_goal.wav'), 60);
  }

  function awayGoal() {
    matchState.away++;
    emitFeedback('medium', {
      sfx: 'kick',
      sfxOpts: { pan: -0.7 },
      x: 22,
      y: 105,
      popup: 'RAKİP GOL ⚠️',
      popupColor: '#fca5a5',
      haptic: true
    });
    const awayEl = $('liveAway');
    if (awayEl) {
      awayEl.textContent = matchState.away;
      popElement(awayEl);
    }
    addComm(`⚠️ <b>Gol (${matchState.minute}')</b> ${esc(matchState.rival.club)} skoru buldu. (${matchState.home}-${matchState.away})`);
    if (!Array.isArray(matchState.goalLog)) matchState.goalLog = [];
    matchState.goalLog.push({ min: matchState.minute, scorer: (matchState.rival ? matchState.rival.club.split(' ')[0] : 'Rakip'), team: 'away' });
    updateLiveStatsUI();
    showGoalBroadcast(matchState.rival ? matchState.rival.club : 'Rakip', matchState.minute, true);
    setTimeout(() => playVoice('voice_away_goal.wav'), 60);
  }

  // ---------- Devre Arası Soyunma Odası Paneli & Canlı Oyuncu Değişikliği ----------
  function makeLiveSub(benchId) {
    if (matchState.running && matchState.subsLeft !== undefined && matchState.subsLeft <= 0) {
      showToast(t('⚠️ Bu maçtaki 3/3 oyuncu değişikliği hakkı doldu!', '⚠️ All 3/3 substitutions used in this match!'));
      return;
    }
    const benchP = S.players.find(x => x.id === benchId);
    const starters = getActiveStarters();
    if (!benchP || !starters.length) return;
    const tiredStarter = starters.slice().sort((a, b) => (a.stamina - (a.yellowCards || 0) * 18) - (b.stamina - (b.yellowCards || 0) * 18))[0];
    if (!tiredStarter) return;
    tiredStarter.starter = false;
    benchP.starter = true;
    benchP.stamina = Math.min(100, (benchP.stamina || 90) + 10);
    S.players.forEach(p => { p.stamina = Math.min(100, p.stamina + 6); });
    matchState.str = (matchState.str || getTeamOvr()) + 2.2;
    if (matchState.subsLeft === undefined) matchState.subsLeft = 3;
    matchState.subsLeft = Math.max(0, matchState.subsLeft - 1);
    playSfx('whistle');
    addComm(`🔄 <b>Oyuncu Değişikliği (${matchState.minute}'):</b> 🔻 ${esc(tiredStarter.name)} çıktı • 🔺 <b>${esc(benchP.name)}</b> (OVR ${benchP.ovr}) taze kan olarak sahada!`);
    showToast(`🔄 ${benchP.name} oyuna girdi! (+2.2 Maç Gücü • Kalan ${matchState.subsLeft}/3)`);
    if ($('liveSubsLeftBadge')) $('liveSubsLeftBadge').textContent = `${matchState.subsLeft}/3`;
    const subBtnBox = $('liveSubButtons');
    if (subBtnBox) {
      subBtnBox.innerHTML = getBenchPlayers().filter(p => !p.suspended).slice(0, 4).map(bp => `
        <button class="btn btn-outline btn-sm" data-act="makeLiveSub" data-id="${bp.id}" ${matchState.subsLeft <= 0 ? 'disabled' : ''} style="flex:1;min-width:92px;padding:4px 6px;font-size:10px;">
          🔺 ${esc(bp.name.split(' ')[0])} <small>(${bp.ovr})</small>
        </button>`).join('');
    }
    saveState();
    if ($('halftimeModal') && $('halftimeModal').classList.contains('show')) {
      closeModal('halftimeModal', true);
      matchState.pausedForHalftime = false;
      addComm(`🔔 <b>46'</b> İkinci yarı başladı!`);
    }
  }

  function openHalftime() {
    matchState.pausedForHalftime = true;
    playSfx('whistle');
    setTimeout(() => playVoice('voice_halftime.wav'), 260);
    $('htScoreBadge').textContent = `${matchState.home} - ${matchState.away}`;
    let quote = '';
    if (matchState.home > matchState.away) {
      quote = `"Öndeyiz Başkanım! Ancak rehavete kapılmamalıyız. İkinci yarıda skoru garantiye alacak hamle yapalım."`;
    } else if (matchState.home === matchState.away) {
      quote = `"Kora kor bir ilk yarı oldu. İkinci yarıda taraftarı arkamıza alıp tempoyu biz belirlemeliyiz!"`;
    } else {
      quote = `"Geriye düştük Başkanım! Soyunma odasında takımı ateşlememiz şart. Korkak oynamayı bırakmalıyız!"`;
    }
    $('htCoachAdvice').innerHTML = quote;

    const subBox = $('htSubPickerBox');
    if (subBox) {
      const bench = getBenchPlayers().filter(p => !p.suspended);
      const starters = getActiveStarters();
      const tired = starters.slice().sort((a, b) => (a.stamina - (a.yellowCards || 0) * 18) - (b.stamina - (b.yellowCards || 0) * 18))[0];
      if (bench.length && tired) {
        const en = isEn();
        subBox.innerHTML = `
          <div style="background:rgba(0,0,0,0.42);border:1px solid rgba(56,189,248,0.38);border-radius:10px;padding:8px 10px;">
            <div style="font-size:11px;font-weight:900;color:#38bdf8;margin-bottom:4px;">🔄 ${en ? `TACTICAL SUB (Sub Out: ${esc(tired.name)} • %${Math.round(tired.stamina)})` : `TAKTİK DEĞİŞİKLİK (Çıkacak: ${esc(tired.name)} • %${Math.round(tired.stamina)})`}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${bench.slice(0, 3).map(bp => `
                <button class="btn btn-cyan btn-sm" data-act="makeLiveSub" data-id="${bp.id}" style="flex:1;font-size:10.5px;padding:5px 7px;">
                  🔺 ${esc(bp.name)}<br><small>OVR ${bp.ovr} • %${Math.round(bp.stamina)}</small>
                </button>`).join('')}
            </div>
          </div>`;
      } else {
        subBox.innerHTML = '';
      }
    }
    openModal('halftimeModal');
  }

  function resolveHalftimeSpeech(choice) {
    closeModal('halftimeModal', true);
    playSfx('click');
    if (choice === 'attack') {
      matchState.str += 2.5;
      S.players.forEach(p => p.morale = Math.min(100, p.morale + 6));
      addComm(`📣 <b>45' Devre Arası:</b> Başkan Kemal Hoca ile birlikte takıma hücum emri verdi! Moraller yükseldi.`);
    } else if (choice === 'defense') {
      matchState.str += 1.5;
      addComm(`🛡️ <b>45' Devre Arası:</b> Savunma blokları sıklaştırıldı. İkinci yarıda skoru koruma taktiği.`);
    } else if (choice === 'calm') {
      matchState.stats.homePoss = clamp(matchState.stats.homePoss + 6, 40, 70);
      addComm(`🧘 <b>45' Devre Arası:</b> Sakin ve pas odaklı oyun planına geçildi.`);
    } else if (choice === 'sub') {
      S.players.forEach(p => { p.stamina = Math.min(100, p.stamina + 14); });
      matchState.str += 2.0;
      playSfx('whistle');
      addComm(`🔄 <b>45' Devre Arası:</b> Taktiksel oyuncu değişikliği yapıldı! Taze kan oyuna girdi, kadro kondisyon kazandı.`);
      showToast('🔄 Taze kan oyuna girdi! Kondisyon tazelendi.');
    }
    matchState.pausedForHalftime = false;
    addComm(`🔔 <b>46'</b> İkinci yarı başladı!`);
  }

  // ---------- Kritik An: Frikik / Penaltı & 2.5D Animasyonlu Şut Kamerası ----------
  let _clutchTimingTimer = null;
  let _clutchTimingVal = 50;
  let _clutchTimingDir = 1;

  function drawClutchCanvas() {
    const cvs = $('clutchCanvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const W = cvs.width, H = cvs.height;
    const now = performance.now() * 0.004;
    const isPen = !!matchState.clutchPen;

    ctx.save();
    // 1. Gece Stadyumu & Tribün Arka Planı
    const sky = ctx.createLinearGradient(0, 0, 0, 48);
    sky.addColorStop(0, '#020b06');
    sky.addColorStop(1, '#072415');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 48);

    // Projektör Işık Hüzmeleri
    [45, W - 45].forEach(fx => {
      const fg = ctx.createRadialGradient(fx, 6, 2, fx, 20, 75);
      fg.addColorStop(0, 'rgba(255,250,210,0.28)');
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, W, 80);
    });

    // Tribün Taraftarları & LED Reklam Bandı
    for (let x = 12; x < W - 12; x += 9) {
      const y = 18 + (x % 3) * 5 + Math.sin(now + x) * 1.2;
      ctx.fillStyle = (x % 18 === 0) ? '#fbbf24' : '#34d399';
      ctx.fillRect(x, y, 2.5, 2.5);
    }
    ctx.fillStyle = '#04140c';
    ctx.fillRect(0, 40, W, 7);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(20, 42, W - 40, 2.5);

    // 2. 2.5D Perspektifli Ceza Sahası Çimi
    for (let s = 0; s < 7; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#0d572f' : '#0a4626';
      ctx.fillRect(0, 47 + s * 14, W, 14);
    }
    // Perspektif Ceza Sahası Çizgileri
    ctx.strokeStyle = 'rgba(255,255,255,0.48)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(45, 47); ctx.lineTo(14, H);
    ctx.moveTo(W - 45, 47); ctx.lineTo(W - 14, H);
    ctx.moveTo(28, 92); ctx.lineTo(W - 28, 92);
    ctx.stroke();

    // 3. 3B Kale Çerçevesi ve Ağ Dokusu
    const gx = 72, gy = 14, gw = W - 144, gh = 54;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(gx + 5, gy + 5, gw - 10, gh - 5);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 0.8;
    for (let nx = gx + 8; nx < gx + gw - 6; nx += 10) {
      ctx.beginPath(); ctx.moveTo(nx, gy + 4); ctx.lineTo(nx, gy + gh); ctx.stroke();
    }
    for (let ny = gy + 8; ny < gy + gh; ny += 9) {
      ctx.beginPath(); ctx.moveTo(gx + 4, ny); ctx.lineTo(gx + gw - 4, ny); ctx.stroke();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(gx, gy + gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // 4. Hedef Halkaları (90 Köşe, Sert Füze, Panenka)
    const targets = [
      { x: gx + 20, y: gy + 15, c: '#fbbf24', lbl: '90 KÖŞE' },
      { x: gx + gw / 2, y: gy + 22, c: '#38bdf8', lbl: 'PANENKA' },
      { x: gx + gw - 20, y: gy + 15, c: '#34d399', lbl: 'SERT FÜZE' }
    ];
    targets.forEach(tg => {
      ctx.fillStyle = tg.c + '33';
      ctx.strokeStyle = tg.c;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(tg.x, tg.y, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 6.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tg.lbl, tg.x, tg.y + 2);
    });

    // 5. Hareketli Rakip Kaleci (Çizgide Sağ-Sol Salınım & Eldivenler)
    const gkX = (W / 2) + Math.sin(now * 1.45) * 44;
    const gkY = gy + gh - 12;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(gkX, gkY + 12, 12, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    // Gövde & Kollar
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(gkX - 8, gkY - 6, 16, 15, 4) : ctx.rect(gkX - 8, gkY - 6, 16, 15);
    ctx.fill(); ctx.stroke();
    // Kafa & Eldivenler
    ctx.fillStyle = '#f8d5b8';
    ctx.beginPath(); ctx.arc(gkX, gkY - 11, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(gkX - 13, gkY - 3 + Math.sin(now * 3) * 2, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(gkX + 13, gkY - 3 + Math.cos(now * 3) * 2, 3.5, 0, Math.PI * 2); ctx.fill();

    // 6. Frikik Barajı (Penaltı Değilse 3 Kişilik Zıplayan Baraj)
    if (!isPen) {
      const wallBaseX = W / 2 - 28;
      const wallY = 95;
      const jump = Math.max(0, Math.sin(now * 2.2)) * 4.5;
      for (let w = 0; w < 3; w++) {
        const wx = wallBaseX + w * 17;
        const wy = wallY - jump;
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath(); ctx.ellipse(wx, wallY + 9, 6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#991b1b';
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 1;
        ctx.fillRect(wx - 5, wy - 7, 10, 14);
        ctx.strokeRect(wx - 5, wy - 7, 10, 14);
        ctx.fillStyle = '#e0ac69';
        ctx.beginPath(); ctx.arc(wx, wy - 11, 3.3, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 7. Falsolu Top Yörüngesi (Zamanlama İbresine Bağlı Canlı Nişangah)
    const ballX = W / 2, ballY = H - 14;
    const aimX = gx + 12 + ((_clutchTimingVal - 6) / 88) * (gw - 24);
    const isSweet = Math.abs(_clutchTimingVal - 50) <= 8;
    const aimY = isSweet ? (gy + 14) : (gy + 26);

    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = isSweet ? '#34d399' : '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ballX, ballY);
    ctx.quadraticCurveTo(W / 2 + (aimX - W / 2) * 1.35, 72, aimX, aimY);
    ctx.stroke();
    ctx.restore();

    // Nişangah İmleci
    ctx.strokeStyle = isSweet ? '#34d399' : '#fde68a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(aimX, aimY, 7, 0, Math.PI * 2); ctx.stroke();

    // Duran Top & Vurucu Etiketi
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(ballX + 2, ballY + 4, 7, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#05140b';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(ballX, ballY, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.restore();
  }

  function startClutchTiming() {
    stopClutchTiming();
    _clutchTimingVal = 15;
    _clutchTimingDir = 1;
    const needle = $('clutchTimingNeedle');
    const txt = $('clutchTimingZoneText');
    drawClutchCanvas();
    _clutchTimingTimer = setInterval(() => {
      _clutchTimingVal += _clutchTimingDir * 3.2;
      if (_clutchTimingVal >= 94) {
        _clutchTimingVal = 94;
        _clutchTimingDir = -1;
      } else if (_clutchTimingVal <= 6) {
        _clutchTimingVal = 6;
        _clutchTimingDir = 1;
      }
      if (needle) needle.style.left = _clutchTimingVal.toFixed(1) + '%';
      if (txt) {
        if (Math.abs(_clutchTimingVal - 50) <= 8) {
          txt.textContent = '🔥 DOKSAN KÖŞESİ! (MÜKEMMEL)';
          txt.style.color = '#34d399';
        } else if (Math.abs(_clutchTimingVal - 50) <= 24) {
          txt.textContent = '⚡ İYİ AÇI (SERT ŞUT)';
          txt.style.color = '#facc15';
        } else {
          txt.textContent = '❌ RİSKLİ BÖLGE (AUT/BARAJ)';
          txt.style.color = '#f87171';
        }
      }
      drawClutchCanvas();
    }, 20);
  }

  function stopClutchTiming() {
    if (_clutchTimingTimer) {
      clearInterval(_clutchTimingTimer);
      _clutchTimingTimer = null;
    }
  }

  function openClutch() {
    matchState.pausedForClutch = true;
    playSfx('whistle');
    const isPen = Math.random() < 0.42;
    if (isPen) triggerSpikerReplik('penaltyCall');
    else triggerSpikerReplik('throughBall');
    const shooter = S.players.filter(p => !p.pos.startsWith('KL')).sort((a, b) => b.ovr - a.ovr)[0] || S.players[0];
    $('clutchTitle').textContent = isPen ? '🎯 KRİTİK DAKİKA: PENALTI!' : '🎯 KRİTİK DAKİKA: SERBEST VURUŞ!';
    $('clutchMinBadge').textContent = `${matchState.minute}'`;
    $('clutchDesc').innerHTML = isPen
      ? `Ceza sahasında oyuncumuz düşürüldü, hakem beyaz noktayı işaret etti! Topun başında usta ayak <b>${esc(shooter.name)}</b>. Zamanlama barında yeşili yakala veya vuruş açını seç!`
      : `Ceza sahası yayından harika bir frikik kazandık! Topun başında <b>${esc(shooter.name)}</b>. Zamanlama barında yeşili yakala veya köşeyi seç!`;
    matchState.clutchPen = isPen;
    matchState.clutchShooter = shooter;
    startClutchTiming();
    openModal('clutchModal');
  }

  function resolveClutchShot(choice) {
    if (!matchState.pausedForClutch) return;
    const timingAccuracy = Math.abs(_clutchTimingVal - 50);
    const isTimingSweetSpot = timingAccuracy <= 8;
    stopClutchTiming();
    closeModal('clutchModal', true);
    const shooter = matchState.clutchShooter;
    const isPen = matchState.clutchPen;
    const keeperRead = pick(['corner', 'power', 'tactic']);

    let p = isPen ? 0.74 : 0.35;
    if (isTimingSweetSpot) p += 0.35;
    p += (shooter.ovr - 75) * 0.012;
    if (shooter.trait && shooter.trait.includes('Duran Top')) p += 0.08;
    if (shooter.trait && shooter.trait.includes('90 Köşe')) p += 0.10;
    if (S.speech === 'bonus') p += 0.06;
    if (S.recruitedIds.includes('t1')) p += 0.05;

    if (choice === keeperRead && !isTimingSweetSpot) p -= isPen ? 0.35 : 0.20;
    else p += 0.10;

    p = clamp(p, 0.08, 0.98);
    const labels = {
      corner: isTimingSweetSpot ? '90 köşesine füze gibi giden kusursuz bir plase' : '90 köşesine teknik plase',
      power: isTimingSweetSpot ? 'ağları yırtacak güçte akıl almaz bir füze' : 'ağları delecek sertlikte bir füze',
      tactic: isPen ? 'soğukkanlı bir Panenka vuruşu' : 'akıl dolu bir duran top organizasyonu'
    };

    if (Math.random() < p) {
      matchState.home++;
      matchState.stats.homeShots++;
      matchState.stats.homeTarget++;
      shooter.goals++;
      matchState.ballX = 342;
      matchState.ballY = 105;
      triggerSpikerReplik('topCornerGoal');
      emitFeedback('large', {
        sfx: 'goal',
        sfxOpts: { pan: 0.7 },
        x: 338,
        y: 105,
        popup: isTimingSweetSpot ? '⚡ DOKSANA FÜZE!' : 'EFSANE GOL! ⚽',
        popupColor: '#fbbf24',
        flash: true,
        haptic: true
      });
      const homeEl = $('liveHome');
      if (homeEl) {
        homeEl.textContent = matchState.home;
        popElement(homeEl);
      }
      addComm(`🎯⚽ <b>EFSANE GOL! (${matchState.minute}')</b> ${esc(shooter.name)} ${labels[choice || 'corner']} ile ağları sarstı! (${matchState.home}-${matchState.away})`, true);
      showToast(isTimingSweetSpot ? '⚡ DOKSANA FÜZE! Takım özgüveni zirveye çıktı!' : '⚽ GOOOL! Kritik an bizim zaferimiz oldu!');
      if (isTimingSweetSpot) {
        S.players.forEach(pl => { pl.morale = 100; });
        spawnFloatPop('⚡ +Özgüven & Moral!', '#34d399');
      }
    } else {
      matchState.stats.homeShots++;
      triggerSpikerReplik(choice === keeperRead ? 'miracleSave' : 'postHit');
      emitFeedback('medium', {
        sfx: 'post',
        sfxOpts: { pan: 0.7 },
        x: 338,
        y: 92,
        popup: 'DİREKTEN DÖNDÜ! 💥',
        popupColor: '#fde68a',
        flash: true,
        haptic: true
      });
      const miss = choice === keeperRead
        ? 'Kaleci köşeyi doğru sezdi ve son anda parmaklarıyla çeldi!'
        : (isPen ? 'Top yan direkten sahaya geri döndü!' : 'Barajı aşan top üst direği yalayarak auta çıktı.');
      addComm(`😮 <b>${matchState.minute}'</b> ${miss}`);
      showToast('😮 Direkten döndü! Maç devam ediyor.');
    }
    matchState.pausedForClutch = false;
  }

  // ---------- Maç Sonu & Lig Tablosu Simülasyonu ----------
  function simulateLeagueRound(week, userHs, userAs) {
    if (!S.leagueTable || S.leagueTable.length < 8) S.leagueTable = initialLeagueTable();
    const roundIdx = week - 1;
    const fixtures = LEAGUE_SCHEDULE[roundIdx];
    if (!fixtures) return;

    const roundResults = [];

    // 1. Kullanıcı ve O Haftaki Resmi Rakibinin Sonucunu Kaydet
    const [userId, rivalId] = fixtures[0];
    const userEntry = S.leagueTable.find(t => t.id === 'user') || S.leagueTable[0];
    const rivalEntry = S.leagueTable.find(t => t.id === rivalId);

    userEntry.name = S.clubName;
    userEntry.p++;
    userEntry.gf += userHs;
    userEntry.ga += userAs;
    if (userHs > userAs) { userEntry.w++; userEntry.pts += 3; }
    else if (userHs === userAs) { userEntry.d++; userEntry.pts += 1; }
    else { userEntry.l++; }

    if (rivalEntry) {
      rivalEntry.p++;
      rivalEntry.gf += userAs;
      rivalEntry.ga += userHs;
      if (userAs > userHs) { rivalEntry.w++; rivalEntry.pts += 3; }
      else if (userAs === userHs) { rivalEntry.d++; rivalEntry.pts += 1; }
      else { rivalEntry.l++; }
    }

    roundResults.push({
      homeName: S.clubName,
      awayName: rivalEntry ? rivalEntry.name : 'Rakip Kulüp',
      gh: userHs,
      ga: userAs,
      isUser: true
    });

    // 2. Kalan 3 Karşılaşmayı Gerçekçi OVR Ağırlıklarıyla Simüle Et
    for (let i = 1; i < fixtures.length; i++) {
      const [idA, idB] = fixtures[i];
      const tA = S.leagueTable.find(t => t.id === idA);
      const tB = S.leagueTable.find(t => t.id === idB);
      if (!tA || !tB) continue;

      const diff = (tA.ovr - tB.ovr) * 0.08;
      const gh = Math.max(0, Math.round(Math.random() * 2.2 + diff));
      const ga = Math.max(0, Math.round(Math.random() * 2.2 - diff));

      tA.p++; tA.gf += gh; tA.ga += ga;
      tB.p++; tB.gf += ga; tB.ga += gh;

      if (Array.isArray(S.rivalScorers)) {
        const scA = S.rivalScorers.find(r => r.clubId === idA);
        const scB = S.rivalScorers.find(r => r.clubId === idB);
        if (scA && gh > 0) {
          scA.goals += Math.max(1, Math.round(gh * 0.65));
          scA.assists += gh > 1 ? 1 : 0;
        }
        if (scB && ga > 0) {
          scB.goals += Math.max(1, Math.round(ga * 0.65));
          scB.assists += ga > 1 ? 1 : 0;
        }
      }

      if (gh > ga) { tA.w++; tA.pts += 3; tB.l++; }
      else if (gh === ga) { tA.d++; tA.pts += 1; tB.d++; tB.pts += 1; }
      else { tB.w++; tB.pts += 3; tA.l++; }

      roundResults.push({
        homeName: tA.name,
        awayName: tB.name,
        gh, ga,
        isUser: false
      });
    }

    S.lastRoundResults = { week, fixtures: roundResults };
    sortLeagueTable();
  }

  function sortLeagueTable() {
    S.leagueTable.sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      const gdA = a.gf - a.ga, gdB = b.gf - b.ga;
      if (gdB !== gdA) return gdB - gdA;
      return b.gf - a.gf;
    });
  }

  function finishLiveMatch() {
    if (matchState.finished) return;
    if (matchState.pendingShot) {
      const shot = matchState.pendingShot;
      matchState.pendingShot = null;
      if (shot.isGoal) {
        if (shot.team === 'home') {
          matchState.home++;
          const shooters = S.players.filter(p => !p.pos.startsWith('KL'));
          const scorer = shot.shooter || shooters[0] || S.players[0];
          scorer.goals = (scorer.goals || 0) + 1;
        } else {
          matchState.away++;
        }
      }
    }
    matchState.finished = true;
    clearInterval(matchState.timer);
    matchState.running = false;
    _hitStopId++;
    matchTimeScale = 1.0;
    _simTickAccum = 0;
    const instBtn = document.querySelector('[data-act="instantMatch"]');
    if (instBtn) instBtn.disabled = true;
    stopCrowdAtmosphere();
    playSfx('whistle');
    triggerSpikerReplik('finalWhistle');

    const hs = matchState.home, as = matchState.away, rival = matchState.rival;
    const tp = TICKET_POLICIES[S.ticketPolicy] || TICKET_POLICIES.normal;
    const sp = SHIRT_SPONSORS[S.shirtSponsor] || SHIRT_SPONSORS.bank;
    const isCupNight = (S.week === 5 || S.week === 7 || S.week === 8 || rival.id === 'r8');
    const baseGate = 75000 + (S.facilities.stadium - 1) * 70000;
    const gate = Math.round(baseGate * (tp.revMult || 1.0));
    const youth = S.facilities.youth * 25000;
    const wages = weeklyWages();
    let sponsorPay = (sp.baseBonus || 0) + (hs * (sp.goalBonus || 0)) + (isCupNight ? (sp.cupBonus || 0) : 0);
    let income = gate + youth;
    let res;
    let penNote = '';

    if (Array.isArray(S.rivalScorers) && as > 0) {
      const rSc = S.rivalScorers.find(r => r.clubId === rival.id);
      if (rSc) {
        rSc.goals += Math.max(1, Math.round(as * 0.7));
        if (as > 1) rSc.assists += 1;
      }
    }

    // Kupa & Avrupa Eleme Ağacı Kaydı (Beraberlikte Seri Penaltı Atışları)
    const cupWinByPen = (hs === as && isCupNight && (matchState.str >= rival.ovr || Math.random() < 0.65));
    if (S.week === 3 && S.turkiyeCup) {
      S.turkiyeCup.qfScore = `${hs}-${as}`;
      if (hs >= as) S.turkiyeCup.round = 'sf';
    } else if (S.week === 5 && S.turkiyeCup) {
      S.turkiyeCup.sfScore = hs === as ? `${hs}-${as} (P 5-4)` : `${hs}-${as}`;
      if (hs > as || cupWinByPen) S.turkiyeCup.round = 'final';
    } else if (S.week === 7 && S.turkiyeCup) {
      S.turkiyeCup.finalScore = hs === as ? `${hs}-${as} (P 5-4)` : `${hs}-${as}`;
      if (hs > as || cupWinByPen) {
        S.turkiyeThisSeason = true;
        if (!S.turkiyeCup.won) S.trophies.turkiye++;
        S.turkiyeCup.won = true;
      }
    } else if (rival.id === 'r8' && S.championsArena) {
      S.championsArena.qualified = true;
      S.championsArena.finalScore = hs === as ? `${hs}-${as} (P 5-3)` : `${hs}-${as}`;
    }

    if (hs > as || cupWinByPen) {
      if (hs > as) {
        S.wins++; S.points += 3; S.streak = (S.streak || 0) + 1;
      } else {
        S.draws++; S.points += 1;
        penNote = ' (Penaltılarla 5-4 Tur!)';
      }
      sponsorPay += (sp.winBonus || 0);
      income += rival.reward + sponsorPay;
      if (S.speech === 'bonus') income -= 40000;
      S.fans += 1400 + (tp.fanDeltaWin || 0) + (sp.fanBonus || 0);
      S.players.forEach(p => p.morale = Math.min(100, p.morale + 7));
      res = 'G';
      let trophySoundPlayed = false;
      if (rival.id === 'r8') {
        S.trophies.europe++;
        if (S.championsArena) S.championsArena.won = true;
        playSfx('trophy');
        trophySoundPlayed = true;
        spawnFloatPop('🏆 AVRUPA KUPASI MÜZEDE!', '#fbbf24');
      }
      if ((S.streak >= 3 || (S.turkiyeCup && S.turkiyeCup.won)) && !S.turkiyeThisSeason) {
        S.turkiyeThisSeason = true;
        S.trophies.turkiye++;
        if (S.turkiyeCup) S.turkiyeCup.won = true;
        if (!trophySoundPlayed) playSfx('trophy');
        trophySoundPlayed = true;
        spawnFloatPop('🏆 TÜRKİYE KUPASI!', '#fbbf24');
        showToast('🏆 TÜRKİYE KUPASI müzemize geldi!');
      }
      setTimeout(() => playVoice(trophySoundPlayed ? 'voice_trophy.wav' : 'voice_win.wav'), 420);
    } else if (hs === as) {
      S.draws++; S.points += 1; S.streak = 0;
      income += Math.round(rival.reward * 0.35) + sponsorPay;
      S.fans += (sp.fanBonus || 0);
      res = 'B';
    } else {
      S.losses++; S.streak = 0;
      income += sponsorPay;
      S.fans = Math.max(1000, S.fans - 600 + (tp.fanDeltaLoss || 0) + (sp.fanBonus || 0));
      S.players.forEach(p => p.morale = Math.max(40, p.morale - 7));
      res = 'M';
      setTimeout(() => playVoice('voice_lose.wav'), 420);
    }

    S.seasonGF += hs; S.seasonGA += as;
    const net = income - wages;
    S.budget += net;

    // Cezası biten oyuncuları serbest bırak, aktif İlk 11'de kart ve yorgunluk kontrolü yap
    const prevSuspended = new Set(S.players.filter(p => p.suspended).map(p => p.id));
    prevSuspended.forEach(id => {
      const spPl = S.players.find(x => x.id === id);
      if (spPl) spPl.suspended = false;
    });
    const stamLoss = Math.max(8, 18 - (S.facilities.medical - 1) * 3);
    const activeIds = new Set(getActiveStarters().map(p => p.id));
    S.players.forEach(p => {
      const played = activeIds.has(p.id);
      const loss = played ? stamLoss : Math.max(3, Math.round(stamLoss * 0.35));
      p.stamina = Math.max(10, p.stamina - loss);
      if (played && p.stamina < 35 && !p.injured && Math.random() < 0.22) {
        p.injured = true;
        p.ovr = Math.max(55, p.ovr - 2);
        playSfx('injury');
        showToast(`⚠️ ${p.name} yorgunluktan sakatlandı (-2 OVR)! Rejenerasyon veya tedavi uygulayın.`);
      }
    });
    // Maç başı sarı kart / cezalı duruma düşme mekaniği
    const fieldStarters = getActiveStarters().filter(p => !p.pos.startsWith('KL') && !prevSuspended.has(p.id));
    if (fieldStarters.length && Math.random() < 0.32) {
      const carded = pick(fieldStarters);
      carded.yellowCards = (carded.yellowCards || 0) + 1;
      if (carded.yellowCards >= 2) {
        carded.yellowCards = 0;
        carded.suspended = true;
        carded.starter = false;
        const replacement = S.players.find(x => !x.starter && !x.suspended && x.id !== carded.id);
        if (replacement) replacement.starter = true;
        addComm(`🟥 <b>Kart Cezası:</b> ${esc(carded.name)} çift sarı kart sınırına ulaştı (Gelecek hafta 1 maç cezalı).`);
      } else {
        addComm(`🟨 <b>Sarı Kart:</b> ${esc(carded.name)} sert müdahale sonrası sarı kart gördü.`);
      }
    }

    // Süper Lig maçlarını simüle et (Hafta 1-7)
    if (S.week <= 7) {
      simulateLeagueRound(S.week, hs, as);
    }

    S.week++;
    S.drillsLeft = DRILLS_PER_WEEK;
    S.tacticPrep = false;
    S.pressDoneThisWeek = false;

    const resultTxt = res === 'G' ? `🏆 ZAFER! ${hs}-${as}` : res === 'B' ? `🤝 BERABERLİK ${hs}-${as}` : `😤 MAĞLUBİYET ${hs}-${as}`;
    addComm(`🏁 <b>MAÇ SONU:</b> ${resultTxt} • Gelir ${formatMoney(income)} − Maaş ${formatMoney(wages)} = <b>${formatMoney(net)}</b>`, res === 'G');
    showToast(`${resultTxt} • Net Kasa ${formatMoney(net)}`);

    // ⭐ MAÇIN ADAMI (MOTM) & UEFA MAÇ SONU ÖZET KARTI
    const motmBox = $('postMatchSummaryCard');
    if (motmBox) {
      const en = isEn();
      const starters = getActiveStarters();
      const motm = starters.slice().sort((a, b) => ((b.goals || 0) * 3 + (b.assists || 0) * 2 + b.ovr * 0.1) - ((a.goals || 0) * 3 + (a.assists || 0) * 2 + a.ovr * 0.1))[0] || S.players[0];
      const rating = clamp((res === 'G' ? 8.1 : (res === 'B' ? 7.3 : 6.7)) + (hs * 0.35), 6.5, 9.8).toFixed(1);
      if (motm && res === 'G') {
        motm.morale = Math.min(100, (motm.morale || 90) + 5);
      }
      motmBox.innerHTML = `
        <div style="background:linear-gradient(135deg,rgba(245,158,11,0.18),rgba(6,20,13,0.92));border:1.5px solid var(--gold);border-radius:12px;padding:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:11.5px;font-weight:900;color:var(--gold-light);">⭐ ${en ? 'MAN OF THE MATCH (MOTM)' : 'MAÇIN ADAMI (MOTM)'}</span>
            <span class="badge gold">${en ? 'Rating' : 'Puan'}: ${rating} / 10</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
            <img src="${motm ? motm.img : 'img/player_1.webp'}" alt="" style="width:44px;height:44px;border-radius:10px;border:1.5px solid var(--gold);object-fit:cover;" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:900;color:#fff;">${motm ? esc(motm.name) : ''}</div>
              <div style="font-size:11px;color:#a7f3d0;">${resultTxt}${penNote} • ${en ? 'Net Cash' : 'Net Kasa'}: <b>${formatMoney(net)}</b></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:10.5px;text-align:center;background:rgba(0,0,0,0.38);padding:6px;border-radius:8px;">
            <div><span style="color:#94a3b8;">${en ? 'Gate' : 'Gişe'}</span><br><b style="color:#34d399;">+${formatMoney(gate)}</b></div>
            <div><span style="color:#94a3b8;">${en ? 'Sponsor' : 'Sponsor'}</span><br><b style="color:#fbbf24;">+${formatMoney(sponsorPay)}</b></div>
            <div><span style="color:#94a3b8;">${en ? 'Wages' : 'Maaş'}</span><br><b style="color:#fca5a5;">-${formatMoney(wages)}</b></div>
          </div>
        </div>`;
    }

    saveState();

    const btn = $('btnStartMatch');
    if (btn) {
      btn.disabled = false;
      btn.textContent = S.week > SEASON_WEEKS ? '🏁 SEZON SONU ŞAMPİYONLUK TÖRENİ' : `➡️ HAFTA ${S.week} HAZIRLIĞINA GEÇ`;
      btn.setAttribute('data-act', 'nextWeek');
    }

    if (_postMatchModalTimer) {
      clearTimeout(_postMatchModalTimer);
      _postMatchModalTimer = null;
    }
    if (S.budget < -80000) {
      _postMatchModalTimer = setTimeout(() => {
        _postMatchModalTimer = null;
        if (matchState.running || !S.onboarded) return;
        openFinanceCrisisModal();
      }, 1200);
    } else {
      maybeCheckWeeklyDilemma();
    }
    if (window.ElockmanCloud && typeof window.ElockmanCloud.logEvent === 'function') {
      window.ElockmanCloud.logEvent('core_loop_complete', { result: res, week: S.week });
    }
    maybeInterstitial();
  }

  // ---------- Finansal Kriz Yönetimi ----------
  function openFinanceCrisisModal() {
    const m = $('financeCrisisModal');
    if (!m) return;
    playSfx('crisis');
    $('crisisCoachQuote').innerHTML = `"Başkanım kulüp kasası <b>${formatMoney(S.budget)}</b> ile tehlikeli seviyede ekside! Personel ve oyuncu maaşları aksarsa puan silme kapıda."`;
    $('crisisDesc').innerHTML = `Şu anki borç: <b>${formatMoney(Math.abs(S.budget))}</b>. Kulübü bu darboğazdan çıkarmak için acil bir yönetim kararı almalıyız:`;

    const box = $('crisisOptionsBox');
    box.innerHTML = '';

    const opts = [
      {
        text: '📺 Acil Reklam & Sponsorluk Anlaşması (+₺150B Kasa Girişi)',
        act: () => {
          S.budget += 150000;
          playSfx('cash');
          showToast('💰 Acil sponsorluk can suyu kasaya girdi!');
        }
      },
      {
        text: '🤝 Feda Sezonu İlan Et (%15 Maaş İndirimi, -8 Takım Morali)',
        act: () => {
          S.players.forEach(p => {
            p.wage = Math.round(p.wage * 0.85);
            p.morale = Math.max(40, p.morale - 8);
          });
          S.budget += 60000;
          playSfx('whistle');
          showToast('🤝 Kadro fedakarlık yaptı, maaş yükü hafifletildi.');
        }
      },
      {
        text: '🏛️ Başkan Şahsi Katkısı & Hibe (+₺120B Kasa, +1000 Taraftar)',
        act: () => {
          S.budget += 120000;
          S.fans += 1000;
          playSfx('cash');
          showToast('🏛️ Başkan kulübe el uzattı, taraftar ayakta alkışladı!');
        }
      }
    ];

    opts.forEach(o => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline btn-block';
      btn.style.textAlign = 'left';
      btn.innerHTML = o.text;
      btn.onclick = () => {
        o.act();
        closeModal('financeCrisisModal', true);
        saveState();
        renderCurrentTab();
      };
      box.appendChild(btn);
    });

    openModal('financeCrisisModal');
  }

  // ---------- Haftalık Karar & Dilemma Olayı ----------
  function maybeCheckWeeklyDilemma() {
    if (S.week > SEASON_WEEKS || S.week % 2 !== 0) return;
    if (_postMatchModalTimer) clearTimeout(_postMatchModalTimer);
    _postMatchModalTimer = setTimeout(() => {
      _postMatchModalTimer = null;
      if (matchState.running || !S.onboarded || S.week > SEASON_WEEKS) return;
      triggerWeeklyDilemma();
    }, 1200);
  }

  function triggerWeeklyDilemma() {
    const events = [
      {
        title: '📰 YILDIZ OYUNCU KRİZİ',
        badge: 'Soyunma Odası',
        desc: 'Takımın as santrforu son maçlardaki performansı gerekçe göstererek acil ₺45B ekstra prim talep ediyor. Vermezsen morali düşebilir.',
        opts: [
          { text: '💰 Primi Onayla (-₺45B, +12 Moral)', act: () => { S.budget -= 45000; S.players.forEach(p => p.morale = Math.min(100, p.morale + 12)); showToast('Prim ödendi, soyunma odası huzurlu.'); } },
          { text: '😤 Forma Aşkı Yeterlidir! (+0 Bütçe, -8 Moral)', act: () => { S.players.forEach(p => p.morale = Math.max(40, p.morale - 8)); showToast('Talebi reddettiniz, oyuncular biraz kırgın.'); } },
          { text: '🤝 Kemal Hoca ile Arabuluculuk Yap (-₺15B, +5 Moral)', act: () => { S.budget -= 15000; S.players.forEach(p => p.morale = Math.min(100, p.morale + 5)); showToast('Orta yol bulundu.'); } }
        ]
      },
      {
        title: '📺 BÜYÜK SPONSOR ÇEKİMİ',
        badge: 'Finans Fırsatı',
        desc: 'Yerel bir holding maç öncesi oyuncuların reklam filminde oynamasını teklif etti. Kasaya ciddi sıcak para girecek ancak takım yorulacak.',
        opts: [
          { text: '💵 Teklifi Kabul Et (+₺90B Bütçe, -10 Kondisyon)', act: () => { S.budget += 90000; S.players.forEach(p => p.stamina = Math.max(10, p.stamina - 10)); showToast('Sponsor ödemesi kasaya girdi!'); } },
          { text: '⚽ Öncelik Sadece Saha! (+0 Bütçe, +5 Moral)', act: () => { S.players.forEach(p => p.morale = Math.min(100, p.morale + 5)); showToast('Teklifi reddedip maça odaklandınız.'); } }
        ]
      },
      {
        title: '🌟 ALTYAPIDA AVRUPA SCOUT ALARMI',
        badge: 'Akademi',
        desc: 'Avrupalı bir kulüp altyapımızdaki genç yıldız adayını transfer etmek için ₺180B peşin para teklif etti.',
        opts: [
          { text: '✍️ Genci Sat (+₺180B Kasa, -1000 Taraftar)', act: () => { S.budget += 180000; S.fans = Math.max(1000, S.fans - 1000); showToast('Genç oyuncu Avrupa\'ya uğurlandı.'); } },
          { text: '💎 Geleceğimiz Satılık Değil! (+2500 Taraftar, +8 Moral)', act: () => { S.fans += 2500; S.players.forEach(p => p.morale = Math.min(100, p.morale + 8)); showToast('Taraftar kulübün duruşunu alkışladı!'); } }
        ]
      }
    ];

    const ev = pick(events);
    $('eventTitle').textContent = ev.title;
    $('eventBadge').textContent = ev.badge;
    $('eventDesc').textContent = ev.desc;
    const box = $('eventOptionsBox');
    box.innerHTML = '';
    ev.opts.forEach((o) => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline btn-block';
      btn.textContent = o.text;
      btn.onclick = () => {
        o.act();
        closeModal('eventModal', true);
        saveState();
        renderCurrentTab();
      };
      box.appendChild(btn);
    });
    openModal('eventModal');
  }

  // ---------- Sezon Sonu ve Kupa Töreni ----------
  function renderSeasonEnd(root) {
    const en = isEn();
    const isFirst = S.leagueTable && S.leagueTable[0] && (S.leagueTable[0].isUser || S.leagueTable[0].id === 'user');
    const champion = isFirst || S.points >= 15;
    root.innerHTML = `
      ${mentorBox(en ? 'Coach Kemal • End of Season Report' : 'Kemal Hoca • Sezon Sonu Raporu', champion
      ? (en ? `"President, we wrote history! <b>CHAMPIONS with ${S.points} pts!</b> Let's lock this trophy in our museum!"` : `"Başkanım tarih yazdık! <b>${S.points} puanla ŞAMPİYONUZ!</b> Bu kupayı müzemize asıyoruz!"`)
      : (en ? `"Finished on ${S.points} pts. Next season we come back stronger for the title!"` : `"${S.points} puanla sezonu tamamladık. Şampiyonluk için ligi zirvede bitirmek gerekiyordu, yeni sezonda çok daha güçlü döneceğiz!"`))}
      <div class="card" style="text-align:center;">
        <img src="${champion ? 'img/cup_league.webp' : 'img/fac_training.webp'}" alt="" style="width:${champion ? '170px' : '100%'};border-radius:14px;margin-bottom:12px;box-shadow:0 0 20px rgba(245,158,11,0.4);" />
        <div class="card-title" style="justify-content:center;font-size:16px;">${en ? `Season ${S.season} Championship Review` : `Sezon ${S.season} Şampiyonluk Değerlendirmesi`}</div>
        <p class="note" style="font-size:14px;margin:8px 0;">${en ? `${S.wins}W ${S.draws}D ${S.losses}L • GD ${S.seasonGF}-${S.seasonGA} • <b>${S.points} Pts</b> ${champion ? '👑 CHAMPIONS' : ''}` : `${S.wins}G ${S.draws}B ${S.losses}M • Averaj ${S.seasonGF}-${S.seasonGA} • <b>${S.points} Puan</b> ${champion ? '👑 ŞAMPİYON' : ''}`}</p>
        <p class="note">${en ? 'In the new season all rivals gain +3 OVR and match rewards increase +25%. Your budget, squad, and facilities stay.' : 'Yeni sezonda ligdeki tüm rakipler +3 güçlenir, galibiyet ödülleri %25 artar. Bütçe, kadro ve tesis seviyeleriniz korunur.'}</p>
        <button class="btn btn-gold btn-block" style="margin-top:10px;" data-act="newSeason">🚀 ${en ? `OFFICIALLY START SEASON ${S.season + 1}` : `SEZON ${S.season + 1}'İ RESMEN BAŞLAT`}</button>
      </div>`;
  }

  function startNewSeason() {
    const isFirst = S.leagueTable && S.leagueTable[0] && (S.leagueTable[0].isUser || S.leagueTable[0].id === 'user');
    const champion = isFirst || S.points >= 15;
    if (champion) S.trophies.league++;
    S.history.unshift({ season: S.season, points: S.points, w: S.wins, d: S.draws, l: S.losses, gf: S.seasonGF, ga: S.seasonGA, champion });
    S.history = S.history.slice(0, 10);
    S.season++;
    S.week = 1; S.points = 0; S.wins = 0; S.draws = 0; S.losses = 0; S.streak = 0;
    S.seasonGF = 0; S.seasonGA = 0; S.turkiyeThisSeason = false;
    S.drillsLeft = DRILLS_PER_WEEK; S.tacticPrep = false;
    S.pressDoneThisWeek = false;
    S.negotiations = {};
    S.budget += champion ? 550000 : 200000;
    const topOur = S.players.slice().sort((a, b) => (b.goals || 0) - (a.goals || 0))[0];
    const topRivalGoals = Array.isArray(S.rivalScorers) ? Math.max(0, ...S.rivalScorers.map(r => r.goals || 0)) : 0;
    if (topOur && (topOur.goals || 0) > 0 && (topOur.goals || 0) >= topRivalGoals) {
      S.budget += 120000;
      topOur.ovr = Math.min(96, topOur.ovr + 1);
      spawnFloatPop(`👟 Altın Krampon: ${topOur.name} (+₺120B)`, '#fbbf24');
    }
    S.players.forEach(p => {
      p.stamina = 100;
      p.morale = Math.max(p.morale, 88);
      p.yellowCards = 0;
      p.suspended = false;
      if (p.injured) { p.injured = false; p.ovr += 2; }
    });
    S.turkiyeCup = { round: 'qf', qfScore: null, sfScore: null, finalScore: null, won: false, active: true };
    S.championsArena = { qualified: false, sfScore: null, finalScore: null, won: false };
    S.rivalScorers = JSON.parse(JSON.stringify(RIVAL_STAR_SCORERS));
    S.leagueTable = initialLeagueTable();
    S.lastRoundResults = null;
    playSfx('trophy');
    showToast(champion
      ? t('🏆 Şampiyonluk primi +₺550B kasaya girdi! Yeni sezon başladı.', '🏆 Title bonus +₺550K banked! New season kicked off.')
      : t('🚀 Yeni sezon başladı! Federasyon yayın geliri +₺200B.', '🚀 New season kicked off! TV broadcast grant +₺200K.'));
    saveState();
    renderCurrentTab();
  }

  // ---------- 4. KULÜP & TESİS & ALTYAPI KEŞFİ ----------
  const FAC_EN = {
    stadium: { name: 'Legend Arena Stadium', bonusDesc: 'Adds +₺70K matchday gate revenue per level.' },
    training: { name: 'Tactical & Training Complex', bonusDesc: 'Boosts Shooting drill OVR gain odds and squad rating.' },
    youth: { name: 'Anatolian Youth Academy', bonusDesc: 'Pays +₺25K/level weekly and scouts free homegrown talents.' },
    medical: { name: 'Sports Medicine & Recovery', bonusDesc: 'Reduces post-match fatigue and boosts rest recovery.' }
  };

  const CLUB_MISSIONS = [
    { id: 'm_first_win', titleTr: 'İlk Galibiyetini Al', titleEn: 'Win Your First Match', reward: 75000, check: () => S.wins >= 1 },
    { id: 'm_streak3', titleTr: '3 Maçlık Galibiyet Serisi Yakala', titleEn: 'Reach a 3-Match Win Streak', reward: 110000, check: () => (S.streak || 0) >= 3 || S.wins >= 3 },
    { id: 'm_stad2', titleTr: 'Stadyumu Seviye 2\'ye Yükselt', titleEn: 'Upgrade Stadium to Level 2', reward: 100000, check: () => (S.facilities.stadium || 1) >= 2 },
    { id: 'm_top5', titleTr: 'Bir Oyuncu 5+ Gol Atsın', titleEn: 'Have a Player Score 5+ Goals', reward: 125000, check: () => S.players.some(p => (p.goals || 0) >= 5) }
  ];

  function claimMission(mId) {
    const m = CLUB_MISSIONS.find(x => x.id === mId);
    if (!m) return;
    S.claimedMissions = Array.isArray(S.claimedMissions) ? S.claimedMissions : [];
    if (S.claimedMissions.includes(mId) || !m.check()) return;
    S.claimedMissions.push(mId);
    S.budget += m.reward;
    S.fans += 500;
    playSfx('trophy');
    spawnFloatPop(`🎁 +${formatMoney(m.reward)} Görev Ödülü!`, '#fbbf24');
    showToast(`🎯 Başkanlık görevi tamamlandı! +${formatMoney(m.reward)} kasaya girdi!`);
    saveState();
    renderCurrentTab();
  }

  function renderMissionsCard() {
    const en = isEn();
    const claimed = Array.isArray(S.claimedMissions) ? S.claimedMissions : [];
    return `
      <div class="card" id="clubMissionsCard">
        <div class="card-header">
          <div class="card-title">🎯 ${en ? 'Board & Season Objectives' : 'Başkanlık & Sezon Görevleri'}</div>
          <span class="badge gold">${claimed.length}/${CLUB_MISSIONS.length}</span>
        </div>
        <div class="stack">
          ${CLUB_MISSIONS.map(m => {
            const isClaimed = claimed.includes(m.id);
            const isReady = !isClaimed && m.check();
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:rgba(0,0,0,0.38);border:1px solid ${isReady ? 'var(--gold)' : 'rgba(255,255,255,0.08)'};">
                <div style="font-size:11.5px;font-weight:800;color:${isClaimed ? '#6ee7b7' : '#fff'};">
                  ${isClaimed ? '✅' : (isReady ? '🎁' : '⏳')} ${en ? m.titleEn : m.titleTr}
                  <div style="font-size:10px;color:#fde68a;">+${formatMoney(m.reward)} • +500 ${en ? 'Fans' : 'Taraftar'}</div>
                </div>
                ${isClaimed
                  ? `<span class="badge">${en ? 'Claimed' : 'Alındı'}</span>`
                  : `<button class="btn ${isReady ? 'btn-gold' : 'btn-outline'} btn-sm" data-act="claimMission" data-id="${m.id}" ${isReady ? '' : 'disabled'}>${isReady ? (en ? '🎁 Claim' : '🎁 Al') : (en ? 'Locked' : 'Devam')}</button>`}
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function setSquadFilter(val) {
    S.squadFilter = val || 'ALL';
    playSfx('click');
    renderCurrentTab();
  }

  function setTicketPolicy(pol) {
    if (!TICKET_POLICIES[pol]) return;
    S.ticketPolicy = pol;
    playSfx('click');
    const tp = TICKET_POLICIES[pol];
    showToast(isEn() ? `🎟️ Ticket Policy: ${tp.nameEn}` : `🎟️ Bilet Politikası: ${tp.nameTr}`);
    saveState();
    renderCurrentTab();
  }

  function setShirtSponsor(spId) {
    if (!SHIRT_SPONSORS[spId]) return;
    S.shirtSponsor = spId;
    playSfx('cash');
    const sp = SHIRT_SPONSORS[spId];
    showToast(isEn() ? `🤝 Shirt Sponsor Signed: ${sp.nameEn}` : `🤝 Göğüs Sponsoru İmzalandı: ${sp.nameTr}`);
    saveState();
    renderCurrentTab();
  }

  function renderStadiumComplexSVG() {
    const stLvl = S.facilities.stadium || 1;
    const trLvl = S.facilities.training || 1;
    const ytLvl = S.facilities.youth || 1;
    const mdLvl = S.facilities.medical || 1;
    const tp = TICKET_POLICIES[S.ticketPolicy] || TICKET_POLICIES.normal;
    const sp = SHIRT_SPONSORS[S.shirtSponsor] || SHIRT_SPONSORS.bank;
    const custom = getTeamCustomData('user');
    const cap = 12000 + (stLvl - 1) * 11000;
    const en = isEn();
    const stadiumImg = stLvl >= 5 ? 'img/stadium_lv5.webp' : (stLvl >= 3 ? 'img/stadium_lv3.webp' : 'img/stadium_lv1.webp');
    const tierLbl = stLvl >= 5 ? (en ? 'UEFA ELITE ARENA' : 'UEFA ELİT ARENA') : (stLvl >= 3 ? (en ? 'SUPER LEAGUE ARENA' : 'SÜPER LİG ARENASI') : (en ? 'CITY STADIUM' : 'ŞEHİR STADYUMU'));

    return `
      <div class="card gold-border" id="stadiumComplexCard">
        <div class="card-header" style="margin-bottom:8px;">
          <div class="card-title" style="gap:7px;">
            ${renderKitSvg(custom.primary, custom.secondary, custom.pattern || 'solid', 24, '10')}
            <span>${esc(custom.stadium || 'Efsane Arena')}</span>
          </div>
          <span class="badge gold">${en ? 'Cap' : 'Kap'}: ${(cap / 1000).toFixed(0)}${en ? 'K' : 'B'} • %${tp.attendancePct}</span>
        </div>
        <div class="stadium-hero-wrap">
          <img src="${stadiumImg}" alt="${esc(custom.stadium || 'Efsane Arena')}" class="stadium-hero-img" />
          <div class="stadium-hero-overlay">
            <div class="stadium-led-bar">✨ ${tierLbl} • ${(en ? sp.nameEn : sp.nameTr).replace(/^[^\s]+\s/, '')}</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center;">
              <span class="badge gold" style="font-size:9px;padding:3px 2px;white-space:nowrap;">🏟️ Lv.${stLvl}/5</span>
              <span class="badge" style="font-size:9px;padding:3px 2px;white-space:nowrap;">⚡ ${en ? 'Trn' : 'İdman'} ${trLvl}</span>
              <span class="badge cyan" style="font-size:9px;padding:3px 2px;white-space:nowrap;">🌟 ${en ? 'Acd' : 'Akd'} ${ytLvl}</span>
              <span class="badge" style="font-size:9px;padding:3px 2px;white-space:nowrap;">🏥 ${en ? 'Med' : 'Sğl'} ${mdLvl}</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderTesis(root) {
    const en = isEn();
    const curTp = TICKET_POLICIES[S.ticketPolicy] || TICKET_POLICIES.normal;
    const curSp = SHIRT_SPONSORS[S.shirtSponsor] || SHIRT_SPONSORS.bank;
    const baseGate = 75000 + (S.facilities.stadium - 1) * 70000;
    const estGate = Math.round(baseGate * curTp.revMult);

    const ticketCardHtml = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">🎟️ ${en ? 'Matchday Ticket Pricing Policy' : 'İç Saha Bilet Fiyatı Politikası'}</div>
          <span class="badge gold">${en ? 'Est. Gate' : 'Tahmini Gişe'}: ${formatMoney(estGate)}</span>
        </div>
        <div class="grid-3" style="margin-bottom:6px;">
          ${Object.values(TICKET_POLICIES).map(tp => `
            <button class="btn btn-outline ${S.ticketPolicy === tp.id ? 'active' : ''}" data-act="setTicketPolicy" data-val="${tp.id}">
              ${en ? tp.nameEn : tp.nameTr}<br><small>%${tp.attendancePct} • ${(tp.revMult * 100).toFixed(0)}%</small>
            </button>`).join('')}
        </div>
        <p class="note">${en ? curTp.descEn : curTp.descTr}</p>
      </div>`;

    const sponsorCardHtml = `
      <div class="card gold-border">
        <div class="card-header">
          <div class="card-title">👕 ${en ? 'Official Shirt Sponsor Contract' : 'Resmi Göğüs Sponsoru Sözleşmesi'}</div>
          <span class="badge gold">${en ? curSp.tagEn : curSp.tagTr}</span>
        </div>
        <div class="stack">
          ${Object.values(SHIRT_SPONSORS).map(sp => {
            const active = S.shirtSponsor === sp.id;
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,0.4);border:1px solid ${active ? 'var(--gold)' : 'rgba(255,255,255,0.1)'};">
                <div style="flex:1;min-width:0;">
                  <div style="font-size:12.5px;font-weight:900;color:${active ? 'var(--gold-light)' : '#fff'};">${en ? sp.nameEn : sp.nameTr} ${active ? '✅' : ''}</div>
                  <div style="font-size:11px;color:#cbd5e1;line-height:1.35;">${en ? sp.descEn : sp.descTr}</div>
                </div>
                <button class="btn ${active ? 'btn-gold' : 'btn-outline'} btn-sm" data-act="setShirtSponsor" data-val="${sp.id}">
                  ${active ? (en ? 'Active' : 'Aktif') : (en ? 'Sign' : 'İmzala')}
                </button>
              </div>`;
          }).join('')}
        </div>
      </div>`;

    const facHtml = FACILITIES.map(f => {
      const lvl = S.facilities[f.id] || 1;
      const nextCost = f.baseCost * lvl;
      const maxed = lvl >= FAC_MAX;
      const fName = en ? (FAC_EN[f.id]?.name || f.name) : f.name;
      const fDesc = en ? (FAC_EN[f.id]?.bonusDesc || f.bonusDesc) : f.bonusDesc;
      return `
        <div class="card" style="padding:12px;">
          <img src="${f.img}" alt="" class="fac-img" />
          <div class="card-header" style="margin-bottom:4px;">
            <div class="card-title" style="font-size:13px;">${fName}</div>
            <span class="badge gold">${en ? 'Level' : 'Seviye'} ${lvl}/${FAC_MAX}</span>
          </div>
          <p class="muted-desc">${fDesc}</p>
          ${maxed ? `<span class="badge">⭐ ${en ? 'Max Level' : 'Maksimum Seviye'}</span>`
          : `<button class="btn btn-primary btn-block" data-act="upgrade" data-id="${f.id}" ${S.budget < nextCost ? 'disabled' : ''}>🏗️ ${en ? `Upgrade to Lv.${lvl + 1}` : `Seviye ${lvl + 1}'e Yükselt`} (${formatMoney(nextCost)})</button>`}
        </div>`;
    }).join('');

    let adBox = '';
    if (ADS_OK || !IS_APP) {
      const left = adsLeftToday();
      adBox = `
        <div class="card gold-border">
          <div class="card-header">
            <div class="card-title">📺 ${en ? 'Sponsorship Deal & Boost' : 'Sponsorluk Anlaşması & Destek'}</div>
            <span class="badge">${en ? 'Left Today' : 'Bugün Kalan'}: ${left}</span>
          </div>
          <p class="note">${en
          ? `Watch a short sponsor broadcast to immediately add <b>${formatMoney(ADS.cash)}</b> to club funds and <b>+10% fitness</b> across the squad.`
          : `Kısa bir sponsor yayını izleyerek kulüp kasasına anında <b>${formatMoney(ADS.cash)}</b> ve tüm oyunculara <b>+%10 kondisyon</b> kazandırın.`}</p>
          <button class="btn btn-gold btn-block" data-act="sponsor" ${canReward() ? '' : 'disabled'}>📺 ${en ? 'Watch Sponsor Broadcast' : 'Sponsor Yayınını İzle'} (+${formatMoney(ADS.cash)})</button>
        </div>`;
    }

    root.innerHTML = `
      ${mentorBox(en ? 'Club Finance & Facility Report' : 'Kulüp Finans & Tesis Raporu', en
      ? `"Coffees hold <b>${formatMoney(S.budget)}</b>. Weekly payroll is <b>${formatMoney(weeklyWages())}</b>, academy grant yields <b>${formatMoney(S.facilities.youth * 25000)}</b>."`
      : `"Kasada <b>${formatMoney(S.budget)}</b> mevcut. Haftalık maaş yükümüz <b>${formatMoney(weeklyWages())}</b>, altyapı fonu geliri <b>${formatMoney(S.facilities.youth * 25000)}</b>."`)}
      ${renderStadiumComplexSVG()}
      ${renderMissionsCard()}
      ${ticketCardHtml}
      ${sponsorCardHtml}
      
      <div class="card gold-border">
        <div class="card-header">
          <div class="card-title">🌟 ${en ? 'Youth Academy & Scouting' : 'Altyapı Akademisi & Scout Keşfi'}</div>
          <span class="badge gold">${en ? 'Academy Lv.' : 'Akademi Sv.'}${S.facilities.youth}</span>
        </div>
        <p class="note">${en ? 'Discover and sign free homegrown youth prospects from your academy. Higher academy level lifts OVR potential.' : 'Akademiden yetişen yetenekli genç Türk futbolcuları A takıma kazandırın. Yüksek akademi seviyesi, daha yüksek OVR potansiyeli sağlar.'}</p>
        <button class="btn btn-cyan btn-block" data-act="scoutTalents">🔍 ${en ? 'Run Youth Scout Search (Cost: ₺40K)' : 'Altyapı Taraması Yap (Maliyet: ₺40B)'}</button>
      </div>

      <div class="card" style="border-color:var(--gold);">
        <div class="card-header">
          <div class="card-title">🏆 ${en ? 'League & Kit Editor' : 'Lig Editörü & Forma Tasarımı'}</div>
          <span class="badge gold">${en ? 'Customizer' : 'Özelleştirme'}</span>
        </div>
        <p class="note">${en ? 'Customize club names, stadium names, and home/away kit colors for all 8 teams in the league.' : 'Süper Lig\'deki 8 takımın adlarını, stadyumlarını ve ev sahibi/deplasman forma renklerini dilediğiniz gibi düzenleyin.'}</p>
        <button class="btn btn-gold btn-block" data-act="openLeagueEditor">🎨 ${en ? 'Open League & Kit Editor' : '🏆 Lig Editörünü Aç (Takım & Forma Düzenle)'}</button>
      </div>

      ${adBox}
      ${facHtml}`;
  }

  function upgradeFacility(id) {
    const f = FACILITIES.find(x => x.id === id);
    if (!f) return;
    const lvl = S.facilities[id] || 1;
    if (lvl >= FAC_MAX) return;
    const cost = f.baseCost * lvl;
    if (S.budget < cost) { showToast('⚠️ Tesis yatırımı için bütçe yetersiz!'); return; }
    playSfx('cash');
    haptic(false);
    S.budget -= cost;
    S.facilities[id] = lvl + 1;
    S.fans += 1600;
    showToast(`🏗️ ${f.name} Seviye ${lvl + 1} oldu!`);
    saveState();
    renderCurrentTab();
  }

  function scoutYouthTalents() {
    if (S.budget < 40000) { showToast('⚠️ Altyapı taraması masrafı için ₺40B gerekli!'); return; }
    playSfx('cash');
    S.budget -= 40000;
    const youthLvl = S.facilities.youth || 1;

    const names = ['Kerem Bozdağ', 'Caner Şimşek', 'Semih Kılıç', 'Barış Alper-Genç', 'Emirhan Kartal', 'Burak Demir', 'Oğuzhan Kaya', 'Yusuf Kaplan'];
    const positions = ['OS - İki Yönlü Dinamo', 'SNT - Genç Golcü', 'STP - Çevik Stoper', 'KL - Genç Panter', 'SLK - Hızlı Kanat', 'OOS - 10 Numara'];
    const traits = ['⚡ Yüksek Potansiyel', '🎯 Duran Top Yeteneği', '🏃 Hızlı Dripling', '🧤 Soğukkanlı Refleks', '🦅 Hava Topu'];

    const talents = [];
    const count = 2;
    for (let i = 0; i < count; i++) {
      const minOvr = 72 + youthLvl * 1;
      const maxOvr = 76 + youthLvl * 1.5;
      const ovr = Math.round(minOvr + Math.random() * (maxOvr - minOvr));
      talents.push({
        id: 'acad_' + Date.now() + '_' + i,
        name: pick(names),
        pos: pick(positions),
        ovr: ovr,
        wage: 18000 + ovr * 200,
        trait: pick(traits),
        scoutRec: '⭐⭐⭐⭐ Genç Türk Yetenek (Süper Lig Potansiyeli)',
        finishing: clamp(Math.round(ovr * 0.22 + Math.random() * 4), 9, 20),
        passing: clamp(Math.round(ovr * 0.22 + Math.random() * 4), 9, 20),
        pace: clamp(Math.round(ovr * 0.23 + Math.random() * 4), 10, 20),
        staminaAttr: clamp(Math.round(ovr * 0.23 + Math.random() * 4), 10, 20),
        decisions: clamp(Math.round(ovr * 0.21 + Math.random() * 4), 9, 19),
        tackling: clamp(Math.round(ovr * 0.21 + Math.random() * 4), 8, 19),
        reflexes: clamp(Math.round(ovr * 0.23 + Math.random() * 4), 9, 20),
        handling: clamp(Math.round(ovr * 0.22 + Math.random() * 4), 9, 19),
        img: pick(['img/player_1.webp', 'img/player_2.webp', 'img/player_3.webp', 'img/player_4.webp'])
      });
    }

    S.scoutTalents = talents;
    saveState();
    openScoutModal();
  }

  function openScoutModal() {
    const box = $('scoutTalentsBox');
    if (!box) return;
    if (!S.scoutTalents || !S.scoutTalents.length) {
      box.innerHTML = '<p class="note">Henüz taranmış yetenek yok. Tesisler sekmesinden tarama yapın.</p>';
    } else {
      box.innerHTML = S.scoutTalents.map(t => `
        <div class="player-card" style="margin-bottom:8px;">
          <img src="${t.img}" alt="" class="player-portrait" style="border-color:var(--cyan);" />
          <div class="player-info">
            <div class="player-top">
              <span class="player-name">${esc(t.name)}</span>
              <span class="player-ovr" style="background:linear-gradient(135deg,#38bdf8,#0284c7);color:#fff;">OVR ${t.ovr}</span>
            </div>
            <div class="player-role">${esc(t.pos)} • Maaş ${formatMoney(t.wage)}/hf</div>
            <div style="font-size:11px;color:#fbbf24;font-weight:700;margin-top:2px;">🔍 ${esc(t.scoutRec)}</div>
            <span class="trait-badge">${esc(t.trait)}</span>
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button class="btn btn-outline btn-sm" data-act="openPlayerModal" data-id="${t.id}" style="flex:1;">📋 CM Profili</button>
              <button class="btn btn-cyan btn-sm" data-act="signYouth" data-id="${t.id}" style="flex:1.2;">✍️ A Takıma Al</button>
            </div>
          </div>
        </div>`).join('');
    }
    openModal('scoutModal');
  }

  function signYouthPlayer(id) {
    const p = S.scoutTalents.find(x => x.id === id);
    if (!p) return;
    emitFeedback('medium', { sfx: 'goal', toast: `🌟 ${p.name} A takıma katıldı!`, popColor: '#38bdf8', popText: `+${p.ovr} OVR` });
    S.players.push({
      id: p.id, name: p.name, pos: p.pos, ovr: p.ovr,
      stamina: 100, morale: 100, goals: 0, assists: 0,
      img: p.img, wage: p.wage, trait: p.trait,
      finishing: p.finishing, passing: p.passing, pace: p.pace, staminaAttr: p.staminaAttr,
      decisions: p.decisions, tackling: p.tackling, reflexes: p.reflexes, handling: p.handling
    });
    S.scoutTalents = S.scoutTalents.filter(x => x.id !== id);
    saveState();
    openScoutModal();
    if (S.activeTab === 'kadro') renderCurrentTab();
  }

  async function runKulupRewarded(onReward) {
    if (!IS_APP) {
      if (KULUP_ADMOB) return KULUP_ADMOB.showRewarded(onReward);
      return false;
    }
    muteKulupAudioForAd(true);
    try {
      return await showRewarded(onReward);
    } finally {
      muteKulupAudioForAd(false);
    }
  }

  function claimMoraleBoost() {
    runKulupRewarded(() => {
      if (typeof S !== 'undefined' && S && Array.isArray(S.players)) {
        S.players.forEach((p) => {
          p.stamina = Math.min(100, (p.stamina || 0) + 35);
          p.morale = Math.min(100, (p.morale || 0) + 20);
        });
      }
      if (typeof saveState === 'function') saveState();
      if (typeof emitFeedback === 'function') {
        emitFeedback('small', { sfx: 'whistle', toast: '📺 Takım moral ve kondisyonu yenilendi!' });
      }
      if (typeof renderCurrentTab === 'function') renderCurrentTab();
    });
  }

  function claimSponsor() {
    runKulupRewarded(() => {
      S.budget += ADS.cash;
      S.players.forEach(p => p.stamina = Math.min(100, p.stamina + 10));
      emitFeedback('small', { sfx: 'cash', toast: `💰 Sponsor ödemesi ${formatMoney(ADS.cash)} kasaya girdi!` });
    });
  }

  // ---------- 5. MÜZE & AYARLAR ----------
  function renderKupa(root) {
    const en = isEn();
    const audio = S.audio || defaultAudioPrefs();
    const acc = S.accessibility || defaultAccessibilityPrefs();
    const cups = [
      {
        name: en ? 'Turkish Cup' : 'Türkiye Kupası',
        img: 'img/cup_turkiye.webp',
        req: en ? 'Win 3 consecutive matches in a season' : 'Bir sezonda 3 maç üst üste kazan',
        n: S.trophies.turkiye
      },
      {
        name: en ? 'Super League Title' : 'Süper Lig Şampiyonluğu',
        img: 'img/cup_league.webp',
        req: en ? `Finish ${SEASON_WEEKS}-week season with 15+ points` : `Sezonu (${SEASON_WEEKS} hafta) 15+ puanla bitir`,
        n: S.trophies.league
      },
      {
        name: en ? 'European Champions Cup' : 'Avrupa Şampiyonlar Kupası',
        img: 'img/cup_europe.webp',
        req: en ? 'Defeat Avrupa Elit SK in the season finale' : `Sezon finalinde Avrupa Elit SK'yı dize getir`,
        n: S.trophies.europe
      }
    ];
    const hist = S.history.length
      ? S.history.map(h => `<div class="hist-row"><span>${en ? 'Season' : 'Sezon'} ${h.season}</span><span>${en ? `${h.w}W ${h.d}D ${h.l}L` : `${h.w}G ${h.d}B ${h.l}M`} • ${h.gf}-${h.ga}</span><span>${h.points} ${en ? 'pts' : 'P'} ${h.champion ? '🏆' : ''}</span></div>`).join('')
      : `<p class="note">${en ? 'No completed seasons yet.' : 'Henüz tamamlanan sezon bulunmuyor.'}</p>`;

    const pct = (v) => Math.round(clamp(Number(v) || 0, 0, 1) * 100);

    root.innerHTML = `
      <div class="card">
        <img src="img/hero_banner.webp" alt="" class="banner-img" />
        <div class="card-header">
          <div class="card-title">🏆 ${en ? 'Trophy Museum' : 'Kupa Müzesi'}</div>
          <span class="badge gold">${en ? 'Season' : 'Sezon'} ${S.season}</span>
        </div>
        <div class="stack">
          ${cups.map(c => `
            <div class="player-card" style="opacity:${c.n ? 1 : 0.6};border-color:${c.n ? 'var(--gold)' : 'var(--border)'};">
              <img src="${c.img}" alt="" class="player-portrait" style="width:68px;height:68px;border-color:${c.n ? 'var(--gold)' : '#475569'};" />
              <div class="player-info">
                <div class="player-top">
                  <span class="player-name">${c.name}</span>
                  <span class="badge ${c.n ? 'gold' : ''}">${c.n ? `🏆 x${c.n}` : '🔒'}</span>
                </div>
                <div class="player-role" style="margin-top:4px;">${en ? 'Goal' : 'Hedef'}: ${c.req}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">📜 ${en ? 'Club History' : 'Kulüp Tarihçesi'}</div></div>
        ${hist}
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">🎚️ ${en ? 'Audio & Accessibility' : 'Ses & Erişilebilirlik'}</div></div>
        <div class="stack">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
            <button class="btn btn-sm ${S.sound && (audio.ambience ?? 0.7) > 0.01 ? 'btn-cyan' : 'btn-outline'}" data-act="audMusic" style="flex-direction:column;padding:8px 4px"><b>🎵</b><span>${en ? 'Music' : 'Müzik'}</span></button>
            <button class="btn btn-sm ${S.sound && (audio.sfx ?? 0.9) > 0.01 ? 'btn-cyan' : 'btn-outline'}" data-act="audSfx" style="flex-direction:column;padding:8px 4px"><b>🔊</b><span>${en ? 'SFX' : 'Efekt'}</span></button>
            <button class="btn btn-sm ${S.sound && audio.spiker !== false ? 'btn-cyan' : 'btn-outline'}" data-act="audSpk" style="flex-direction:column;padding:8px 4px"><b>🎙️</b><span>${en ? 'Voice' : 'Spiker'}</span></button>
          </div>

          <div class="settings-row">
            <div class="settings-row-top">
              <label for="rngMaster">${en ? 'Master Volume' : 'Ses Seviyesi'}</label>
              <span class="settings-val" id="valMaster">${pct(S.sound ? audio.master : 0)}%</span>
            </div>
            <input id="rngMaster" class="ke-range" type="range" min="0" max="100" value="${pct(S.sound ? audio.master : 0)}" data-audio-bus="master" />
          </div>

          <div class="grid-2">
            <button class="btn btn-outline btn-sm" data-act="toggleReduceFlash" aria-pressed="${acc.reduceFlash ? 'true' : 'false'}">${acc.reduceFlash ? (en ? '✨ Flash: Reduced' : '✨ Parlama: Azaltıldı') : (en ? '✨ Flash: Normal' : '✨ Parlama: Normal')}</button>
            <button class="btn btn-outline btn-sm" data-act="toggleReduceMotion" aria-pressed="${acc.reduceMotion ? 'true' : 'false'}">${acc.reduceMotion ? (en ? '🎞️ Motion: Reduced' : '🎞️ Hareket: Azaltıldı') : (en ? '🎞️ Motion: Normal' : '🎞️ Hareket: Normal')}</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">☁️ ${en ? 'Cloud Account & Save' : 'Bulut Hesap & Kayıt'}</div></div>
        <div class="stack">
          ${(() => {
            const cs = window.ElockmanCloud ? window.ElockmanCloud.getStatus() : { isAnonymous: true, email: '', provider: 'guest' };
            const title = cs.isAnonymous ? (en ? 'Guest Account (Local)' : 'Misafir Hesabı') : (cs.email || (en ? 'Connected' : 'Bağlı'));
            return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);font-size:12px;">
              <strong>${esc(title)}</strong><span>${cs.isAnonymous ? '☁️' : '✅'}</span>
            </div>` + (cs.isAnonymous
              ? `<div class="grid-2"><button class="btn btn-cyan btn-sm" data-act="cloudGoogle">${en ? 'Sign in with Google' : 'Google ile Bağlan'}</button><button class="btn btn-outline btn-sm" data-act="cloudApple">${en ? 'Sign in with Apple' : 'Apple ile Bağlan'}</button></div>`
              : `<div class="grid-2"><button class="btn btn-cyan btn-sm" data-act="cloudSync">${en ? 'Sync Now' : 'Şimdi Eşitle'}</button><button class="btn btn-outline btn-sm" data-act="cloudOut">${en ? 'Sign Out' : 'Çıkış Yap'}</button></div>`
            ) + `<button class="btn btn-outline btn-sm danger" data-act="cloudDel" style="margin-top:4px">${en ? 'Delete Account & Cloud Data' : 'Hesabı ve Bulut Verisini Sil'}</button>`;
          })()}
        </div>
      </div>
      ${(window.ElockmanIAP && window.ElockmanIAP.isAvailable && window.ElockmanIAP.isAvailable()) ? `<div class="card">
        <div class="card-header"><div class="card-title">🛒 ${en ? 'Shop & Support' : 'Mağaza & Destek'}</div></div>
        <div class="stack">
          ${(() => {
            const iap = window.ElockmanIAP;
            const noAds = !!(S.removeAds || (iap && iap.hasRemoveAds()));
            const pNoAds = (iap && iap.getPrice(iap.PRODUCTS.REMOVE_ADS, '$2.99')) || '$2.99';
            const pStart = (iap && iap.getPrice(iap.PRODUCTS.STARTER_PACK, '$1.99')) || '$1.99';
            return (noAds
              ? `<div style="padding:8px 10px;border-radius:10px;background:rgba(74,222,128,.12);border:1px solid rgba(74,222,128,.35);font-size:12px;font-weight:700">✓ ${en ? 'Remove Ads Active' : 'Reklamsız Sürüm Aktif'}</div>`
              : `<button class="btn btn-gold btn-block" data-act="iapRemoveAds">🚫 ${en ? 'Remove Interstitial Ads' : 'Geçiş Reklamlarını Kaldır'} · ${pNoAds}</button>`
            ) + `
              <button class="btn btn-cyan btn-block" data-act="iapStarter">⚽ ${en ? 'Club Starter Pack (+250K Budget)' : 'Kulüp Başlangıç Paketi (+250B Bütçe)'} · ${pStart}</button>
              <button class="btn btn-outline btn-block" data-act="iapRestore">↺ ${en ? 'Restore Purchases' : 'Satın Alımları Geri Yükle'}</button>
            `;
          })()}
        </div>
      </div>` : ''}
      <div class="card">
        <div class="card-header"><div class="card-title">⚙️ ${en ? 'Club Settings' : 'Kulüp Ayarları'}</div></div>
        <div class="stack">
          <button class="btn btn-outline btn-block" data-act="rename">✏️ ${en ? 'Rename Club' : 'Kulüp Adını Değiştir'}</button>
          <button class="btn btn-cyan btn-block" data-act="openGuide">📖 ${en ? 'Open Manager & Tactical Guide' : 'Menajer & Taktik Rehberini Oku'}</button>
          <button class="btn btn-outline btn-block" data-act="startSpotlight">🔦 ${en ? 'Start Coach Kemal Tour' : 'Kemal Hoca Turunu Başlat'}</button>
          ${IS_APP && PRIVACY_REQUIRED ? `<button class="btn btn-outline btn-block" data-act="privacyOptions">🛡️ ${en ? 'Ad Privacy Settings' : 'Reklam İzin Ayarları'}</button>` : ''}
          <div class="grid-2">
            <button class="btn btn-outline btn-sm" data-act="support">🛟 ${en ? 'Support / Contact' : 'Destek / İletişim'}</button>
            <button class="btn btn-outline btn-sm" data-act="privacy">📄 ${en ? 'Privacy Policy' : 'Gizlilik Politikası'}</button>
          </div>
          <button class="btn btn-gold btn-block" data-act="moreGames">🏛️ ${en ? 'More Elockman Games' : 'Diğer Elockman Oyunları'}</button>
          <button class="btn btn-outline btn-block danger" data-act="reset">🗑️ ${en ? 'Reset Career' : 'Kariyeri Sıfırla'}</button>
        </div>
        <p class="note" style="text-align:center;margin-top:10px;">${en ? 'Club Legend v2.0 • Elockman Game Studio' : 'Kulüp Efsanesi v2.0 • Elockman Game Studio'}</p>
      </div>`;
  }

  function renameClub() {
    const inp = $('renameInput');
    const err = $('renameError');
    if (inp) {
      inp.value = S.clubName;
      inp.removeAttribute('aria-invalid');
    }
    if (err) {
      err.textContent = '';
      err.hidden = true;
    }
    openModal('renameModal', '#renameInput');
  }

  function confirmRename() {
    const inp = $('renameInput');
    const err = $('renameError');
    const clean = (inp ? inp.value : '').trim().toLocaleUpperCase('tr-TR').slice(0, 24);
    if (clean.length < 2) {
      playSfx('error');
      if (err) {
        err.textContent = '⚠️ Kulüp adı en az 2 karakter olmalıdır.';
        err.hidden = false;
      }
      if (inp) {
        inp.setAttribute('aria-invalid', 'true');
        try { inp.focus({ preventScroll: true }); } catch (e) { }
      }
      showToast('Kulüp adı en az 2 karakter olmalıdır.');
      return;
    }
    if (err) {
      err.textContent = '';
      err.hidden = true;
    }
    if (inp) inp.removeAttribute('aria-invalid');
    S.clubName = clean;
    if (S.leagueTable) {
      const u = S.leagueTable.find(t => t.id === 'user');
      if (u) u.name = clean;
    }
    closeModal('renameModal', true);
    playSfx('click');
    saveState();
    renderCurrentTab();
    showToast(`✏️ Kulüp adı "${clean}" olarak güncellendi.`);
  }

  function resetCareer() {
    openModal('confirmResetModal');
  }

  function confirmReset() {
    closeModal('confirmResetModal', true);
    destroyKemalSpotlight();
    if (_postMatchModalTimer) {
      clearTimeout(_postMatchModalTimer);
      _postMatchModalTimer = null;
    }
    clearInterval(matchState.timer);
    matchState.timer = null;
    matchState.running = false;
    matchState.finished = false;
    matchState.pausedForClutch = false;
    matchState.pausedForHalftime = false;
    matchState.instantMode = false;
    matchState.confetti = [];
    matchState.popups = [];
    matchState.ballTrail = [];
    stopCrowdAtmosphere();
    stopMatchRenderer();
    _hitStopId++;
    matchTimeScale = 1.0;
    _simTickAccum = 0;
    cameraState.trauma = 0;
    cameraState.offsetX = 0;
    cameraState.offsetY = 0;
    cameraState.roll = 0;
    cameraState.zoom = 1.0;
    cameraState.targetZoom = 1.0;
    const keepAudio = Object.assign(defaultAudioPrefs(), S.audio || {});
    const keepAcc = Object.assign(defaultAccessibilityPrefs(), S.accessibility || {});
    S = freshState();
    S.audio = keepAudio;
    S.sound = !keepAudio.muted;
    S.accessibility = keepAcc;
    applyAccessibilityClasses();
    applyBusVolumes();
    saveState();
    showOnboarding();
    renderCurrentTab();
  }

  function openPrivacy() {
    const Br = plugin('Browser');
    if (Br) Br.open({ url: PRIVACY_URL }); else window.open(PRIVACY_URL, '_blank', 'noopener');
  }

  function openSupport() {
    const Br = plugin('Browser');
    if (Br) Br.open({ url: SUPPORT_URL }); else window.open(SUPPORT_URL, '_blank', 'noopener');
  }

  async function privacyOptions() {
    const A = plugin('AdMob');
    if (!A) return;
    try { await A.showPrivacyOptionsForm(); } catch (e) { showToast('İzin formu şu anda açılamadı.'); }
  }

  // ---------- Karşılama (Onboarding) ----------
  function showOnboarding() {
    openModal('onboardModal', '#onboardName');
    if ($('onboardName')) $('onboardName').value = S.clubName;
  }

  function finishOnboarding() {
    const v = ($('onboardName').value || '').trim().toLocaleUpperCase('tr-TR').slice(0, 24);
    if (v.length >= 2) {
      S.clubName = v;
      if (S.leagueTable) {
        const u = S.leagueTable.find(t => t.id === 'user');
        if (u) u.name = v;
      }
    }
    S.onboarded = true;
    closeModal('onboardModal', true);
    playSfx('whistle');
    saveState();
    renderCurrentTab();
    scheduleKemalSpotlight(480);
  }

  // ---------- 📊 SÜPER LİG PUAN DURUMU MODALI ----------
  function openStandingsModal() {
    if (!S.leagueTable || S.leagueTable.length < 8) S.leagueTable = initialLeagueTable();
    const userEntry = S.leagueTable.find(t => t.id === 'user') || S.leagueTable[0];
    userEntry.name = S.clubName;
    sortLeagueTable();

    const en = isEn();
    const playedWeek = S.week > 1 ? Math.min(S.week - 1, 7) : 0;
    $('standingsSubtitle').textContent = en
      ? `Season ${S.season} • ${playedWeek}/7 Weeks Played • 8-Team Super League`
      : `Sezon ${S.season} • ${playedWeek}/7 Hafta Tamamlandı • 8 Takımlı Süper Lig`;

    const tbody = $('standingsBody');
    tbody.innerHTML = S.leagueTable.map((t, idx) => {
      const gd = t.gf - t.ga;
      const isUser = t.isUser || t.id === 'user';
      return `
        <tr class="${isUser ? 'user-row' : ''} ${idx === 0 ? 'top-row' : ''}">
          <td style="font-weight:800;">${idx === 0 ? '👑 1' : idx + 1}</td>
          <td class="team-cell">
            <span>${isUser ? '⭐' : '🛡️'}</span>
            <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:130px;">${esc(t.name)}</span>
          </td>
          <td>${t.p}</td>
          <td>${t.w}</td>
          <td>${t.d}</td>
          <td>${t.l}</td>
          <td>${gd > 0 ? '+' + gd : gd}</td>
          <td style="font-weight:900;color:var(--gold-light);">${t.pts}</td>
        </tr>`;
    }).join('');

    const resBox = $('weeklyResultsBox');
    if (resBox) {
      if (S.lastRoundResults && S.lastRoundResults.fixtures && S.lastRoundResults.fixtures.length) {
        const matchesHtml = S.lastRoundResults.fixtures.map(m => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:3.5px 0;border-bottom:1px dashed rgba(255,255,255,0.06);font-size:11px;${m.isUser ? 'color:var(--emerald-bright);font-weight:800;' : 'color:#cbd5e1;'}">
            <span style="max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(m.homeName)}</span>
            <span class="badge ${m.isUser ? 'gold' : ''}" style="padding:1.5px 6px;">${m.gh} - ${m.ga}</span>
            <span style="max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;">${esc(m.awayName)}</span>
          </div>`).join('');

        resBox.innerHTML = `
          <div style="background:rgba(0,0,0,0.45);border-radius:10px;padding:9px;border:1px solid rgba(255,255,255,0.08);">
            <div style="font-size:11.5px;font-weight:800;color:var(--gold-light);margin-bottom:6px;">⚽ ${en ? `Week ${S.lastRoundResults.week} Super League Results:` : `${S.lastRoundResults.week}. Hafta Süper Lig Maç Sonuçları:`}</div>
            ${matchesHtml}
          </div>`;
      } else {
        resBox.innerHTML = `
          <div style="background:rgba(0,0,0,0.4);border-radius:10px;padding:8px 10px;font-size:11.5px;border:1px solid rgba(255,255,255,0.06);">
            <div style="font-weight:800;color:var(--gold-light);margin-bottom:4px;">📌 ${en ? 'Title Criteria:' : 'Şampiyonluk Kriteri:'}</div>
            <div>${en ? 'Finish 1st (or 15+ pts) across the 7-week league marathon to lift the Super League Cup. Week 8 hosts the European Champions Final.' : 'Süper Lig Kupası için 7 haftalık lig maratonunda zirvede bitirmek (veya 15+ puan) gereklidir. 8. hafta ise Avrupa Şampiyonlar Finalidir.'}</div>
          </div>`;
      }
    }

    // ⚽ GOL & ASİST KRALLIĞI (ALTIN KRAMPON YARIŞI)
    const scorersBox = $('topScorersBox');
    if (scorersBox) {
      const ourScorers = S.players.filter(p => !p.pos.startsWith('KL')).map(p => ({
        name: p.name,
        club: S.clubName,
        goals: p.goals || 0,
        assists: p.assists || 0,
        isUser: true
      }));
      const rivScorers = (S.rivalScorers || RIVAL_STAR_SCORERS).map(r => ({
        name: r.name,
        club: getTeamCustomData(r.clubId).name || r.club,
        goals: r.goals || 0,
        assists: r.assists || 0,
        isUser: false
      }));
      const allScorers = [...ourScorers, ...rivScorers]
        .sort((a, b) => (b.goals - a.goals) || (b.assists - a.assists))
        .slice(0, 6);

      scorersBox.innerHTML = `
        <div style="background:rgba(0,0,0,0.45);border-radius:10px;padding:9px;border:1px solid rgba(245,158,11,0.3);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:11.5px;font-weight:900;color:var(--gold-light);">👟 ${en ? 'GOLDEN BOOT & ASSIST LEADERS' : 'GOL & ASİST KRALLIĞI (ALTIN KRAMPON)'}</span>
            <span class="badge gold" style="font-size:9.5px;">+₺120${en ? 'K' : 'B'} & +1 OVR</span>
          </div>
          ${allScorers.map((sc, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:3.5px 0;border-bottom:1px dashed rgba(255,255,255,0.06);font-size:11px;${sc.isUser ? 'color:var(--emerald-bright);font-weight:800;' : 'color:#cbd5e1;'}">
              <span>${i === 0 ? '👟 1.' : (i + 1) + '.'} ${esc(sc.name)} <small style="opacity:0.75;">(${esc(sc.club)})</small></span>
              <span class="badge ${i === 0 ? 'gold' : ''}" style="padding:1.5px 7px;">⚽ ${sc.goals}G • 🎯 ${sc.assists}A</span>
            </div>`).join('')}
        </div>`;
    }

    // 🏆 TÜRKİYE KUPASI & AVRUPA ŞAMPİYONLAR KUPASI ELEME AĞACI
    const bracketBox = $('cupBracketBox');
    if (bracketBox) {
      const tc = S.turkiyeCup || {};
      const ca = S.championsArena || {};
      bracketBox.innerHTML = `
        <div style="background:rgba(0,0,0,0.45);border-radius:10px;padding:9px;border:1px solid rgba(56,189,248,0.35);">
          <div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin-bottom:6px;">🏆 ${en ? 'CUP & EUROPEAN KNOCKOUT BRACKET' : 'TÜRKİYE & AVRUPA KUPASI ELEME AĞACI'}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:10.5px;">
            <div style="background:rgba(6,20,13,0.8);padding:7px;border-radius:8px;border:1px solid rgba(52,211,153,0.28);">
              <div style="font-weight:900;color:var(--gold-light);margin-bottom:4px;">🇹🇷 ${en ? 'Türkiye Cup' : 'Türkiye Kupası'}</div>
              <div>• ${en ? 'QF (Wk 3)' : 'Çeyrek F. (Hf 3)'}: <b>${tc.qfScore || (en ? 'Pending' : 'Bekliyor')}</b></div>
              <div>• ${en ? 'SF (Wk 5)' : 'Yarı F. (Hf 5)'}: <b>${tc.sfScore || (en ? 'Pending' : 'Bekliyor')}</b></div>
              <div>• ${en ? 'Final (Wk 7)' : 'Final (Hf 7)'}: <b style="color:#34d399;">${tc.won ? '🏆 ŞAMPİYON' : (tc.finalScore || (en ? 'Pending' : 'Bekliyor'))}</b></div>
            </div>
            <div style="background:rgba(6,20,13,0.8);padding:7px;border-radius:8px;border:1px solid rgba(245,158,11,0.35);">
              <div style="font-weight:900;color:#fde68a;margin-bottom:4px;">🌟 ${en ? 'Champions Cup' : 'Avrupa Şampiyonlar'}</div>
              <div>• ${en ? 'SF1' : 'YF1'}: Madrid Kraliyet 2-1 Münih</div>
              <div>• ${en ? 'SF2' : 'YF2'}: ${esc(S.clubName)} vs Milano</div>
              <div>• ${en ? 'Final (Wk 8)' : 'Final (Hf 8)'}: <b style="color:#fbbf24;">${ca.won ? '🏆 AVRUPA FATİHİ' : (ca.finalScore || 'vs Avrupa Elit SK')}</b></div>
            </div>
          </div>
        </div>`;
    }

    openModal('standingsModal');
  }

  function closeStandingsModal() {
    closeModal('standingsModal');
  }

  // ---------- 📖 MENAJER & TAKTİK REHBERİ MODALI ----------
  const GUIDE_SECTIONS = {
    genel: `
      <div class="guide-card">
        <h4>⚽ Temel Menajerlik Döngüsü</h4>
        <p>Kulüp Efsanesi, 8 haftalık yoğun bir lig maratonu ve kupa heyecanını birleştiren derin taktiksel futbol simülasyonudur.</p>
        <ul>
          <li><b>Haftalık İdman (2 Hak):</b> Şut idmanıyla kadro OVR gücünü artırabilir, taktik kampıyla ekstra moral ve +2 güç kazanabilir, rejenerasyon ile yorgun oyuncuları dinlendirebilirsiniz.</li>
          <li><b>Maaş Dengesi:</b> Kadronuzun haftalık maaş toplamı her maç sonu hasılattan kesilir. Stadyum seviyesini artırarak bilet gelirlerinizi maaş yükünün katbekat üzerine çıkarın!</li>
          <li><b>Lig Maratonu:</b> 8 maçın sonunda 15 ve üzeri puan toplayan kulüp Süper Lig Şampiyonu olur ve müzeye kupa ekler.</li>
        </ul>
      </div>`,
    taktik: `
      <div class="guide-card">
        <h4>📋 Taktik & Diziliş Antitez Matrisi</h4>
        <p>Futbolda doğru antitez diziliş, rakibe karşı doğrudan <b>+3 Maç Gücü</b> kazandırır!</p>
        <ul>
          <li><b>4-3-3 (Hücum Kanat):</b> Kanat forvetleriyle rakip ceza sahasını abluka altına alır. Katı savunma ve Katenaçyo (Boğaziçi United) karşısında kilit açıcıdır.</li>
          <li><b>4-2-3-1 (Pas & 10 Numara):</b> Çift ön libero desteği ve serbest 10 numara ile pres kıran oyun. Boğucu ön alan presi yapan ekiplere (Kuzey Fırtınası SK) karşı panzehirdir.</li>
          <li><b>3-5-2 (Kalabalık Orta Saha):</b> Çift santrfor ve 5 orta saha ile kanat bindirmesi yapan ekipleri (Körfez Yıldızı FK) göbekte kilitler.</li>
          <li><b>4-4-2 (Klasik Çift Forvet):</b> Sert ikili mücadeleye dayanan ve dengeli takımlara (Toros Kaplanları) doğrudan ceza sahası baskısı uygular.</li>
          <li><b>5-3-2 (Çelik Katenaçyo):</b> 3 stoper ve kanat bekleriyle aşılmaz kale kurar. Avrupa Devi (Avrupa Elit SK) karşısında kontrayla sonuca gider.</li>
        </ul>
      </div>`,
    mac: `
      <div class="guide-card">
        <h4>⚽ Canlı Maç Kontrolleri & Devre Arası</h4>
        <p>Maç sırasında kenardan Kemal Hoca'nın emirleriyle oyunun kaderini değiştirebilirsiniz:</p>
        <ul>
          <li><b>🔥 Yüklen / Tam Hücum:</b> Gol atma şansını yükseltir ancak savunma arkasında boşluk bırakabilir.</li>
          <li><b>⚖️ Dengeli Oyun:</b> Topa sahip olma oranını korur, risk almadan pozisyon arar.</li>
          <li><b>🛡️ Skoru Koru:</b> Savunma bloklarını kenetler, rakibin tehlikeli ataklarını söndürür.</li>
          <li><b>⏸️ 45' Devre Arası Müdahalesi:</b> Soyunma odasında yapacağınız konuşma veya 'Taze Kan' oyuncu değişikliği takıma anında kondisyon ve direnç pompalar.</li>
        </ul>
      </div>`,
    frikik: `
      <div class="guide-card">
        <h4>🎯 Frikik & Penaltı Çözümleme Algoritması</h4>
        <p>Kritik dakikalarda (70'-85') kazanılan duran toplarda 3 vuruş tercihi vardır:</p>
        <ul>
          <li><b>🎯 90'a Plase:</b> Yüksek teknik ister. Kaleci ters köşeye giderse %100 goldür. Duran top ustası oyuncularda şans tavan yapar.</li>
          <li><b>💥 Sert Füze:</b> Güçlü şuttur. Kalecinin eline çarpsa bile ağlara gitme potansiyeli taşır.</li>
          <li><b>🧠 Panenka / Akıl Oyunu:</b> Kaleci erken yatarsa muazzam şık bir gol olur. Özellikle derbi ve finallerde maçın psikolojisini tersine çevirir.</li>
        </ul>
      </div>`,
    finans: `
      <div class="guide-card">
        <h4>🏟️ Tesis Yatırımları & Altyapı Keşfi</h4>
        <p>Başkan olarak kulübün geleceğini tesislerle inşa edersiniz:</p>
        <ul>
          <li><b>Efsane Arena (Stadyum):</b> Her seviye maç günü hasılatına +₺70B bilet geliri ekler.</li>
          <li><b>İdman Merkezi:</b> Şut idmanındaki OVR gelişim şansını katlar ve tavan OVR sınırını açar.</li>
          <li><b>Altyapı Akademisi:</b> Haftalık gelir sağlar ve 'Altyapı Taraması' butonuyla bedelsiz genç Türk yetenekleri keşfedip A takıma imzalatmanızı sağlar!</li>
          <li><b>Spor Hekimliği:</b> Maç sonu yorgunluk kaybını düşürür ve dinlenme idmanından %30 daha fazla kondisyon kazandırır.</li>
        </ul>
      </div>`,
    altin: `
      <div class="guide-card">
        <h4>💡 Kemal Hoca'dan 5 Altın Kural</h4>
        <ul>
          <li>1. <b>Kondisyon %50'nin altındayken maça çıkmayın!</b> Yorgun takım maç gücünü kaybeder ve kolay sakatlanır.</li>
          <li>2. <b>Rakibin taktiğini okuyun:</b> Maç günü sekmesindeki rakip analizine göre doğru dizilişi seçmek bedava +3 güç demektir.</li>
          <li>3. <b>Maaş bütçesini aşmayın:</b> Kadroya yeni transfer alırken haftalık maaş yükünün bilet gelirlerini geçmediğinden emin olun.</li>
          <li>4. <b>Altyapıyı boş geçmeyin:</b> Bonservis ödemeden genç yıldızları A takıma çıkarıp OVR'larını idmanla parlatın.</li>
          <li>5. <b>Devre arası konuşmasını iyi seçin:</b> Geriye düştüğünüzde 'Hücum', öndeyken 'Skoru Koru' veya 'Taze Kan' hamlesi maçı çözer.</li>
        </ul>
      </div>`
  };

  const GUIDE_SECTIONS_EN = {
    genel: `
      <div class="guide-card">
        <h4>⚽ Core Manager Loop</h4>
        <p>Club Legend blends an intense 8-week league marathon with European trophy nights and tactical set-piece management.</p>
        <ul>
          <li><b>Weekly Training (2 Slots):</b> Shooting drills raise OVR, Tactics camps boost morale & grant +2 OVR, and Recovery restores squad stamina.</li>
          <li><b>Wage Balance:</b> Weekly payroll is deducted after each match—expand Stadium levels so ticket revenue outpaces salaries!</li>
          <li><b>Championship Race:</b> Finish 1st (or 15+ pts) to lift the Super League trophy, then challenge Europe in Week 8.</li>
        </ul>
      </div>`,
    taktik: `
      <div class="guide-card">
        <h4>📋 Tactical Counter Matrix</h4>
        <p>Picking the ideal counter formation grants an instant <b>+3 Match OVR</b> boost against your opponent!</p>
        <ul>
          <li><b>4-3-3 (Wings & Attack):</b> Stretches compact defenses—ideal counter to Catenaccio blocks (Boğaziçi United, Marmara Dinamo).</li>
          <li><b>4-2-3-1 (Pass & #10):</b> Beats high-pressing sides (Kuzey Fırtınası SK, Başkent Gücü FK) with calm midfield control.</li>
          <li><b>3-5-2 (Midfield Overload):</b> Shuts down wing-back teams (Körfez Yıldızı FK) by dominating the center circle.</li>
          <li><b>4-4-2 (Dual Striker):</b> Overwhelms physical balanced sides (Toros Kaplanları) directly inside the box.</li>
          <li><b>5-3-2 (Iron Catenaccio):</b> Defends deep and strikes on lightning counters against wide attackers and European giants (Avrupa Elit SK).</li>
        </ul>
      </div>`,
    mac: `
      <div class="guide-card">
        <h4>⚽ Live Match Touchline & Half-Time</h4>
        <p>Adjust Coach Kemal's touchline mentality anytime during the match:</p>
        <ul>
          <li><b>🔥 Full Attack:</b> Increases goal creation rate at the risk of leaving space behind.</li>
          <li><b>⚖️ Balanced:</b> Protects possession without overcommitting.</li>
          <li><b>🛡️ Hold Lead:</b> Packs defensive shape to lock out late equalizers.</li>
          <li><b>⏸️ 45' Half-Time Talk:</b> Pick a fiery team talk or make a Fresh Legs substitution to restore +12% stamina!</li>
        </ul>
      </div>`,
    frikik: `
      <div class="guide-card">
        <h4>🎯 Clutch Set-Piece System</h4>
        <p>At critical late-game minutes (70'-85'), choose your strike strategy:</p>
        <ul>
          <li><b>🎯 Top-Bin Finesse:</b> High skill check; clinical finish for set-piece specialists.</li>
          <li><b>💥 Power Blast:</b> Blistering shot that challenges even positioned keepers.</li>
          <li><b>🧠 Panenka / Chip:</b> High-nerve cheekiness that swings big-match momentum!</li>
        </ul>
      </div>`,
    finans: `
      <div class="guide-card">
        <h4>🏟️ Stadium & Youth Academy</h4>
        <p>Build sustainable club finances off the pitch:</p>
        <ul>
          <li><b>Legend Arena:</b> Adds +₺70K matchday gate receipts per upgrade level.</li>
          <li><b>Training Complex:</b> Boosts shooting OVR gains and squad rating ceiling.</li>
          <li><b>Youth Academy:</b> Generates +₺25K/level weekly and unlocks free Youth Scout discoveries.</li>
          <li><b>Sports Medicine:</b> Reduces post-match exhaustion and raises rest recovery by +30%.</li>
        </ul>
      </div>`,
    altin: `
      <div class="guide-card">
        <h4>💡 Coach Kemal's 5 Golden Rules</h4>
        <ul>
          <li>1. <b>Never kick off below 50% fitness!</b> Exhausted squads drop OVR and pick up injuries.</li>
          <li>2. <b>Scout your opponent's style:</b> Matching the counter formation gives a free +3 OVR edge.</li>
          <li>3. <b>Watch your wage bill:</b> Don't outspend matchday stadium income on high-wage stars.</li>
          <li>4. <b>Invest in the Academy:</b> Zero-fee homegrown prospects fuel long-term profit and strength.</li>
          <li>5. <b>Time your half-time talk:</b> Switch to Hold Lead or Fresh Legs when defending a narrow lead.</li>
        </ul>
      </div>`
  };

  function openGuideModal(section = 'genel') {
    renderGuideSection(section);
    openModal('guideModal');
  }

  function renderGuideSection(secKey) {
    document.querySelectorAll('.guide-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-guide') === secKey);
    });
    const c = $('guideContent');
    const src = isEn() ? GUIDE_SECTIONS_EN : GUIDE_SECTIONS;
    if (c) c.innerHTML = src[secKey] || src.genel;
  }

  function closeGuideModal() {
    closeModal('guideModal');
  }

  function openSettingsModal() {
    renderSettingsModalContent();
    openModal('settingsModal');
  }

  function closeSettingsModal() {
    closeModal('settingsModal');
  }

  function renderSettingsModalContent() {
    const body = $('settingsModalBody');
    if (!body) return;
    const en = isEn();
    const audio = S.audio || defaultAudioPrefs();
    const acc = S.accessibility || defaultAccessibilityPrefs();
    const pct = v => Math.round(clamp(v, 0, 1) * 100);

    body.innerHTML = `
      <div class="stack">
        <button class="btn btn-outline btn-block" data-act="sound">${S.sound ? (en ? '🔊 Master Audio: ON' : '🔊 Genel Ses: Açık') : (en ? '🔇 Master Audio: Muted' : '🔇 Genel Ses: Kapalı')}</button>
        
        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngMaster">${en ? '1. Master Volume' : '1. Genel Ses (Master)'}</label>
            <span class="settings-val" id="valModalMaster">${pct(audio.master)}%</span>
          </div>
          <input id="modalRngMaster" class="ke-range" type="range" min="0" max="100" value="${pct(audio.master)}" data-audio-bus="master" />
        </div>

        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngAmbience">${en ? '2. Crowd Ambience' : '2. Müzik & Tribün Ambiyansı'}</label>
            <span class="settings-val" id="valModalAmbience">${pct(audio.ambience)}%</span>
          </div>
          <input id="modalRngAmbience" class="ke-range" type="range" min="0" max="100" value="${pct(audio.ambience)}" data-audio-bus="ambience" />
        </div>

        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngMusic">${en ? 'Fanfare Music' : 'Fanfar & Kupa Müziği'}</label>
            <span class="settings-val" id="valModalMusic">${pct(audio.music)}%</span>
          </div>
          <input id="modalRngMusic" class="ke-range" type="range" min="0" max="100" value="${pct(audio.music)}" data-audio-bus="music" />
        </div>

        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngSfx">${en ? '3. Match SFX (Whistle, Kick, Net)' : '3. Maç SFX (Düdük, Vuruş, Direk, Ağ)'}</label>
            <span class="settings-val" id="valModalSfx">${pct(audio.sfx)}%</span>
          </div>
          <input id="modalRngSfx" class="ke-range" type="range" min="0" max="100" value="${pct(audio.sfx)}" data-audio-bus="sfx" />
        </div>

        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngUi">${en ? 'Interface (UI)' : 'Arayüz (UI)'}</label>
            <span class="settings-val" id="valModalUi">${pct(audio.ui)}%</span>
          </div>
          <input id="modalRngUi" class="ke-range" type="range" min="0" max="100" value="${pct(audio.ui)}" data-audio-bus="ui" />
        </div>

        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngVoice">${en ? '4. Live Commentary & Coach Kemal (Voice)' : '4. Kemal Hoca & Canlı Spiker'}</label>
            <span class="settings-val" id="valModalVoice">${pct(audio.voice !== undefined ? audio.voice : 0.9)}%</span>
          </div>
          <input id="modalRngVoice" class="ke-range" type="range" min="0" max="100" value="${pct(audio.voice !== undefined ? audio.voice : 0.9)}" data-audio-bus="voice" />
        </div>
        <button class="btn btn-outline btn-block btn-sm" data-act="toggleSpiker">${audio.spiker !== false ? (en ? '🎙️ Spiker & Commentary: ON' : '🎙️ Kemal Hoca & Canlı Spiker: Açık') : (en ? '🎙️ Spiker & Commentary: MUTED' : '🎙️ Kemal Hoca & Canlı Spiker: Kapalı')}</button>

        <div class="settings-row">
          <div class="settings-row-top">
            <label for="modalRngShake">${en ? 'Camera Shake' : 'Sarsıntı'}</label>
            <span class="settings-val" id="valModalShake">${pct(acc.shakeStrength)}%</span>
          </div>
          <input id="modalRngShake" class="ke-range" type="range" min="0" max="100" value="${pct(acc.shakeStrength)}" data-acc="shakeStrength" />
        </div>

        <div class="grid-2">
          <button class="btn btn-outline btn-sm" data-act="toggleReduceFlash" aria-pressed="${acc.reduceFlash ? 'true' : 'false'}">${acc.reduceFlash ? (en ? '✨ Flash: Reduced' : '✨ Parlama: Azaltıldı') : (en ? '✨ Flash: Normal' : '✨ Parlama: Normal')}</button>
          <button class="btn btn-outline btn-sm" data-act="toggleReduceMotion" aria-pressed="${acc.reduceMotion ? 'true' : 'false'}">${acc.reduceMotion ? (en ? '🎞️ Motion: Reduced' : '🎞️ Hareket: Azaltıldı') : (en ? '🎞️ Motion: Normal' : '🎞️ Hareket: Normal')}</button>
        </div>

        <button class="btn btn-cyan btn-block btn-sm" data-act="startSpotlight">🔦 ${en ? 'Start Coach Kemal Tour' : 'Kemal Hoca Turunu Başlat'}</button>
        ${IS_APP && PRIVACY_REQUIRED ? `<button class="btn btn-outline btn-block btn-sm" data-act="privacyOptions">🛡️ ${en ? 'Ad Privacy Settings' : 'Reklam İzin Ayarları'}</button>` : ''}
        <div class="grid-2">
          <button class="btn btn-outline btn-sm" data-act="support">🛟 ${en ? 'Support / Contact' : 'Destek / İletişim'}</button>
          <button class="btn btn-outline btn-sm" data-act="privacy">📄 ${en ? 'Privacy Policy' : 'Gizlilik Politikası'}</button>
        </div>
      </div>
    `;
  }

  // ---------- 🏆 LİG EDİTÖRÜ (TAKIM & FORMA ÖZELLEŞTİRME) ----------
  function openLeagueEditorModal() {
    const sel = $('leTeamSelect');
    if (!sel) return;
    sel.innerHTML = `
      <option value="user">👕 ${esc(S.clubName)} (Kulübümüz)</option>
      ${RIVALS.map(r => {
      const c = getTeamCustomData(r.id);
      return `<option value="${r.id}">${r.id === 'r8' ? '👑' : '⚽'} ${esc(c.name)} (${esc(r.id.toUpperCase())})</option>`;
    }).join('')}
    `;
    sel.onchange = () => loadLeagueEditorTeam(sel.value);
    loadLeagueEditorTeam('user');
    openModal('leagueEditorModal');
  }

  function closeLeagueEditorModal() {
    closeModal('leagueEditorModal');
  }

  function loadLeagueEditorTeam(teamId) {
    const data = getTeamCustomData(teamId);
    if ($('leTeamName')) $('leTeamName').value = data.name;
    if ($('leStadiumName')) $('leStadiumName').value = data.stadium;
    if ($('leColorPrimary')) $('leColorPrimary').value = data.primary;
    if ($('leColorPrimaryText')) $('leColorPrimaryText').textContent = data.primary;
    if ($('leColorSecondary')) $('leColorSecondary').value = data.secondary;
    if ($('leColorSecondaryText')) $('leColorSecondaryText').textContent = data.secondary;
    if ($('leKitPattern')) {
      $('leKitPattern').value = data.pattern || 'solid';
      $('leKitPattern').onchange = updateLeagueEditorPreview;
    }
    updateLeagueEditorPreview();
  }

  function updateLeagueEditorPreview() {
    const p = $('leColorPrimary') ? $('leColorPrimary').value : '#10b981';
    const s = $('leColorSecondary') ? $('leColorSecondary').value : '#ffffff';
    const pat = $('leKitPattern') ? $('leKitPattern').value : 'solid';
    if ($('leColorPrimaryText')) $('leColorPrimaryText').textContent = p;
    if ($('leColorSecondaryText')) $('leColorSecondaryText').textContent = s;
    const prev = $('lePreviewKit');
    if (prev) {
      prev.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px;">
          ${renderKitSvg(p, s, pat, 46, '10')}
          <div>
            <div style="font-size:12.5px; font-weight:900; color:#fff;">Forma Önizleme (${pat === 'stripes' ? 'Çubuklu' : pat === 'halves' ? 'Parçalı' : 'Düz'})</div>
            <div style="font-size:10.5px; color:var(--muted);">${p} / ${s}</div>
          </div>
        </div>
      `;
    }
  }

  function saveLeagueEditor() {
    const sel = $('leTeamSelect');
    if (!sel) return;
    const teamId = sel.value;
    const name = ($('leTeamName') ? $('leTeamName').value.trim() : '') || 'Kulüp';
    const stadium = ($('leStadiumName') ? $('leStadiumName').value.trim() : '') || 'Stadyum';
    const primary = $('leColorPrimary') ? $('leColorPrimary').value : '#10b981';
    const secondary = $('leColorSecondary') ? $('leColorSecondary').value : '#ffffff';
    const pattern = $('leKitPattern') ? $('leKitPattern').value : 'solid';

    if (!S.customTeams) S.customTeams = {};
    S.customTeams[teamId] = { name, stadium, primary, secondary, pattern };

    if (teamId === 'user') {
      S.clubName = name;
      const hudClubName = $('hudClubName');
      if (hudClubName) hudClubName.textContent = name;
    }

    if (S.leagueTable && Array.isArray(S.leagueTable)) {
      const row = S.leagueTable.find(t => t.id === teamId);
      if (row) row.name = name;
    }

    saveState();
    closeModal('leagueEditorModal');
    renderCurrentTab();
    showToast(`✅ ${name} forması ve bilgileri başarıyla güncellendi!`);
  }

  function resetLeagueEditor() {
    S.customTeams = {};
    if (S.leagueTable) {
      S.leagueTable = initialLeagueTable();
    }
    saveState();
    loadLeagueEditorTeam($('leTeamSelect') ? $('leTeamSelect').value : 'user');
    renderCurrentTab();
    showToast('🔄 Tüm takımlar varsayılan orijinal haline sıfırlandı.');
  }

  // ---------- Olay Dinleyicileri (Event Delegation & Etkileşim) ----------
  document.addEventListener('click', (e) => {
    // Modal Karartma Alanına Tıklayarak Kapatma
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
      const mid = e.target.id;
      if (mid && !NO_BACKDROP_DISMISS_MODALS.has(mid)) {
        if (mid === 'negotiateModal') activeNegotiation = null;
        closeModal(mid);
        return;
      }
    }

    const el = e.target.closest('[data-act], [data-guide]');
    if (!el || el.disabled) return;

    if (el.hasAttribute('data-guide')) {
      renderGuideSection(el.getAttribute('data-guide'));
      playSfx('click');
      return;
    }

    const act = el.getAttribute('data-act');
    const id = el.getAttribute('data-id');

    switch (act) {
      case 'tab': switchTab(el.getAttribute('data-tab')); break;
      case 'drill': runDrill(el.getAttribute('data-type')); break;
      case 'buy': buyTransfer(id); break;
      case 'sellPlayer': sellPlayer(id); break;
      case 'healPlayer': healPlayer(id); break;
      case 'set': setOption(el.getAttribute('data-key'), el.getAttribute('data-val')); break;
      case 'order': inMatchOrder(el.getAttribute('data-val')); break;
      case 'startMatch': startLiveMatch(); break;
      case 'nextWeek': renderCurrentTab(); window.scrollTo(0, 0); break;
      case 'newSeason': startNewSeason(); break;
      case 'clutch': resolveClutchShot(el.getAttribute('data-val')); break;
      case 'clutchTap': resolveClutchShot('corner'); break;
      case 'openLeagueEditor': openLeagueEditorModal(); break;
      case 'closeLeagueEditor': closeLeagueEditorModal(); break;
      case 'saveLeagueEditor': saveLeagueEditor(); break;
      case 'resetLeagueEditor': resetLeagueEditor(); break;
      case 'htSpeech': resolveHalftimeSpeech(el.getAttribute('data-val')); break;
      case 'upgrade': upgradeFacility(id); break;
      case 'sponsor': claimSponsor(); break;
      case 'adMoraleBoost': claimMoraleBoost(); break;
      case 'scoutTalents': scoutYouthTalents(); break;
      case 'signYouth': signYouthPlayer(id); break;
      case 'closeScout': closeModal('scoutModal'); break;
      case 'rename': renameClub(); break;
      case 'closeRename': closeModal('renameModal'); break;
      case 'confirmRename': confirmRename(); break;
      case 'openSettings': openSettingsModal(); break;
      case 'closeSettings': closeSettingsModal(); break;
      case 'toggleSpiker':
        if (!S.audio) S.audio = defaultAudioPrefs();
        S.audio.spiker = S.audio.spiker === false ? true : false;
        applyBusVolumes();
        playSfx('click');
        saveState();
        renderCurrentTab();
        renderSettingsModalContent();
        break;
      case 'sound':
        if (!S.audio) S.audio = defaultAudioPrefs();
        S.sound = !S.sound;
        S.audio.muted = !S.sound;
        applyBusVolumes();
        if (!S.sound) {
          stopCrowdAtmosphere();
        } else {
          playSfx('click');
          if (matchState.running) startCrowdAtmosphere();
        }
        saveState();
        renderCurrentTab();
        renderSettingsModalContent();
        break;
      case 'toggleReduceFlash':
        if (!S.accessibility) S.accessibility = defaultAccessibilityPrefs();
        S.accessibility.reduceFlash = !S.accessibility.reduceFlash;
        applyAccessibilityClasses();
        playSfx('click');
        saveState();
        renderCurrentTab();
        renderSettingsModalContent();
        break;
      case 'toggleReduceMotion':
        if (!S.accessibility) S.accessibility = defaultAccessibilityPrefs();
        S.accessibility.reduceMotion = !S.accessibility.reduceMotion;
        applyAccessibilityClasses();
        playSfx('click');
        saveState();
        renderCurrentTab();
        renderSettingsModalContent();
        break;
      case 'privacy': openPrivacy(); break;
      case 'support': openSupport(); break;
      case 'privacyOptions': privacyOptions(); break;
      case 'startSpotlight': closeSettingsModal(); startKemalSpotlight(true); break;
      case 'reset': resetCareer(); break;
      case 'audMusic': {
        const a = S.audio || (S.audio = {});
        S.sound = true;
        const on = !((a.ambience ?? 0.7) > 0.01);
        a.ambience = on ? 0.7 : 0; a.music = on ? 0.8 : 0;
        applyAudioVolumes(); saveState(); renderSettingsModalContent(); break;
      }
      case 'audSfx': {
        const a = S.audio || (S.audio = {});
        S.sound = true;
        const on = !((a.sfx ?? 0.9) > 0.01);
        a.sfx = on ? 0.9 : 0; a.ui = on ? 0.8 : 0;
        applyAudioVolumes(); if (on) playSfx('click'); saveState(); renderSettingsModalContent(); break;
      }
      case 'audSpk': {
        const a = S.audio || (S.audio = {});
        S.sound = true;
        a.spiker = !(a.spiker !== false);
        saveState(); renderSettingsModalContent(); break;
      }
      case 'cloudGoogle':
        window.ElockmanCloud?.signInGoogle().then(() => { showToast(isEn() ? 'Connected!' : 'Hesap bağlandı!'); renderSettingsModalContent(); }).catch((e) => showToast(e?.message || 'Hata'));
        break;
      case 'cloudApple':
        window.ElockmanCloud?.signInApple().then(() => { showToast(isEn() ? 'Connected!' : 'Hesap bağlandı!'); renderSettingsModalContent(); }).catch((e) => showToast(e?.message || 'Hata'));
        break;
      case 'cloudSync':
        window.ElockmanCloud?.syncUp().then(() => { showToast(isEn() ? 'Synced!' : 'Bulut kaydı güncellendi.'); renderSettingsModalContent(); });
        break;
      case 'cloudOut':
        window.ElockmanCloud?.signOut().then(() => renderSettingsModalContent());
        break;
      case 'cloudDel':
        if (confirm(isEn() ? 'Permanently delete account and cloud save?' : 'Hesabınız ve bulut kaydınız kalıcı silinsin mi?')) {
          window.ElockmanCloud?.deleteAccount().then(() => { confirmReset(); showToast(isEn() ? 'Deleted' : 'Silindi'); });
        }
        break;
      case 'iapRemoveAds': {
        const iap = window.ElockmanIAP;
        if (!iap) break;
        iap.purchase(iap.PRODUCTS.REMOVE_ADS).then((res) => {
          if (res.ok) { S.removeAds = true; saveState(); renderSettingsModalContent(); showToast(isEn() ? 'Remove Ads activated!' : 'Reklamsız sürüm aktif edildi!'); }
          else if (res.reason === 'web_unsupported' || res.reason === 'not_configured') showToast(isEn() ? 'In-app purchases coming soon on mobile store.' : 'Satın alma mobil mağazada yakında aktif olacak.');
          else if (res.reason !== 'cancelled') showToast(res.message || (isEn() ? 'Purchase failed.' : 'Satın alma tamamlanamadı.'));
        });
        break;
      }
      case 'iapStarter': {
        const iap = window.ElockmanIAP;
        if (!iap) break;
        iap.purchase(iap.PRODUCTS.STARTER_PACK).then((res) => {
          if (res.ok) {
            S.budget = (S.budget || 0) + 250000;
            for (const p of S.players || []) { p.stamina = 100; p.morale = 100; }
            saveState(); renderCurrentTab(); renderSettingsModalContent();
            showToast(isEn() ? 'Club Starter Pack applied (+250K)!' : 'Kulüp Başlangıç Paketi eklendi (+250B)!');
          } else if (res.reason === 'web_unsupported' || res.reason === 'not_configured') showToast(isEn() ? 'In-app purchases coming soon on mobile store.' : 'Satın alma mobil mağazada yakında aktif olacak.');
          else if (res.reason !== 'cancelled') showToast(res.message || (isEn() ? 'Purchase failed.' : 'Satın alma tamamlanamadı.'));
        });
        break;
      }
      case 'iapRestore': {
        const iap = window.ElockmanIAP;
        if (!iap) break;
        iap.restore().then((res) => {
          if (res.ok) {
            if (res.removeAds) { S.removeAds = true; saveState(); renderSettingsModalContent(); showToast(isEn() ? 'Purchases restored!' : 'Satın alımlar geri yüklendi!'); }
            else showToast(isEn() ? 'No previous purchases found.' : 'Geri yüklenecek satın alım bulunamadı.');
          } else if (res.reason === 'web_unsupported' || res.reason === 'not_configured') showToast(isEn() ? 'Restore is available in the mobile app.' : 'Geri yükleme mobil uygulamada kullanılabilir.');
          else showToast(res.message || (isEn() ? 'Restore failed.' : 'Geri yükleme başarısız.'));
        });
        break;
      }
      case 'moreGames':
        if (window.ElockmanGrowth) window.ElockmanGrowth.showMoreGames();
        break;
      case 'closeReset': closeModal('confirmResetModal'); break;
      case 'confirmReset': confirmReset(); break;
      case 'onboardDone': finishOnboarding(); break;
      case 'openGuide': openGuideModal('genel'); break;
      case 'closeGuide': closeGuideModal(); break;
      case 'openStandings': openStandingsModal(); break;
      case 'closeStandings': closeStandingsModal(); break;
      case 'openPress': openPressConference(); break;
      case 'closePress': closeModal('pressModal'); break;
      case 'pressChoice': selectPressChoice(parseInt(el.getAttribute('data-idx'))); break;
      case 'openNegotiate': openNegotiationModal(id); break;
      case 'closeNegotiate': closeModal('negotiateModal'); activeNegotiation = null; break;
      case 'negHaggle': handleNegotiationHaggle(); break;
      case 'negSign': handleNegotiationSign(); break;
      case 'openPlayerModal': openPlayerModal(id); break;
      case 'closePlayerModal': closeModal('playerModal'); break;
      case 'matchSpeed': setMatchSpeed(el.getAttribute('data-spd')); break;
      case 'instantMatch': simulateRestOfMatch(); break;
      case 'toggleLang': toggleLang(); break;
      case 'toggleStarter': toggleStarter(id); break;
      case 'makeLiveSub': makeLiveSub(id); break;
      case 'setTicketPolicy': setTicketPolicy(el.getAttribute('data-val')); break;
      case 'setShirtSponsor': setShirtSponsor(el.getAttribute('data-val')); break;
      case 'setSquadFilter': setSquadFilter(el.getAttribute('data-val')); break;
      case 'claimMission': claimMission(id); break;
    }
  });

  // Ses Miksajı, Erişilebilirlik Kaydırıcıları & Kulüp Adı Anlık Doğrulama
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!t) return;
    if (t.id === 'leColorPrimary' || t.id === 'leColorSecondary') {
      updateLeagueEditorPreview();
      return;
    }
    if (t.id === 'renameInput') {
      const err = $('renameError');
      if (t.value.trim().length >= 2) {
        if (err) { err.textContent = ''; err.hidden = true; }
        t.removeAttribute('aria-invalid');
      }
      return;
    }
    if (!t.classList || !t.classList.contains('ke-range')) return;
    const bus = t.getAttribute('data-audio-bus');
    const acc = t.getAttribute('data-acc');
    const pct = clamp(parseInt(t.value, 10) || 0, 0, 100);
    const val01 = pct / 100;

    if (bus) {
      if (!S.audio) S.audio = defaultAudioPrefs();
      S.audio[bus] = val01;
      applyBusVolumes();
      const capBus = bus.charAt(0).toUpperCase() + bus.slice(1);
      const valNode = $('val' + capBus);
      if (valNode) valNode.textContent = pct + '%';
      const modalValNode = $('valModal' + capBus);
      if (modalValNode) modalValNode.textContent = pct + '%';
    } else if (acc === 'shakeStrength') {
      if (!S.accessibility) S.accessibility = defaultAccessibilityPrefs();
      S.accessibility.shakeStrength = val01;
      const valNode = $('valShake');
      if (valNode) valNode.textContent = pct + '%';
      const modalValNode = $('valModalShake');
      if (modalValNode) modalValNode.textContent = pct + '%';
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!t || !t.classList || !t.classList.contains('ke-range')) return;
    const bus = t.getAttribute('data-audio-bus');
    if (bus && bus !== 'ambience') {
      playSfx(bus === 'ui' ? 'click' : bus === 'music' ? 'cup' : bus === 'voice' ? 'whistle' : 'pass');
    }
    saveState();
  });

  // Klavye Escape ile Üstteki Modalı Kapatma, Tab Odak Tuzağı & Form Enter Onayı
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      pruneModalStack();
      if (modalStack.length > 0) {
        const topId = modalStack[modalStack.length - 1].id;
        if (!NON_DISMISSIBLE_MODALS.has(topId)) {
          e.preventDefault();
          if (topId === 'negotiateModal') activeNegotiation = null;
          closeModal(topId);
        }
      }
    } else if (e.key === 'Tab') {
      pruneModalStack();
      if (modalStack.length > 0) {
        const topModal = $(modalStack[modalStack.length - 1].id);
        if (topModal) {
          const focusables = Array.from(topModal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'))
            .filter(el => el.offsetParent !== null);
          if (focusables.length > 0) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && (document.activeElement === first || !topModal.contains(document.activeElement))) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && (document.activeElement === last || !topModal.contains(document.activeElement))) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      }
    } else if (e.key === 'Enter' && $('renameModal') && $('renameModal').classList.contains('show')) {
      if (document.activeElement && document.activeElement.id === 'renameInput') {
        e.preventDefault();
        confirmRename();
      }
    } else if (e.key === 'Enter' && $('onboardModal') && $('onboardModal').classList.contains('show')) {
      if (document.activeElement && document.activeElement.id === 'onboardName') {
        e.preventDefault();
        finishOnboarding();
      }
    }
  });

  function setupNative() {
    const App = plugin('App');
    if (App) {
      App.addListener('backButton', () => {
        pruneModalStack();
        if (modalStack.length > 0) {
          const topId = modalStack[modalStack.length - 1].id;
          if (NON_DISMISSIBLE_MODALS.has(topId)) return;
          if (topId === 'negotiateModal') activeNegotiation = null;
          closeModal(topId);
          return;
        }
        if (matchState.running || ADS_BUSY) return;
        if (S.activeTab !== 'kadro') switchTab('kadro');
        else App.minimizeApp();
      });
      App.addListener('pause', () => {
        stopCrowdAtmosphere();
        _hitStopId++;
        matchTimeScale = 1.0;
        _simTickAccum = 0;
        if (audioCtx && audioCtx.state === 'running') {
          try { audioCtx.suspend().catch(() => { }); } catch (e) { }
        }
        saveState();
      });
      App.addListener('resume', () => {
        if (audioCtx && audioCtx.state === 'suspended' && S.sound && (!S.audio || !S.audio.muted)) {
          try { audioCtx.resume().catch(() => { }); } catch (e) { }
        }
        if (matchState.running && S.sound && (!S.audio || !S.audio.muted)) {
          startCrowdAtmosphere();
        }
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopCrowdAtmosphere();
        _hitStopId++;
        matchTimeScale = 1.0;
        _simTickAccum = 0;
        if (audioCtx && audioCtx.state === 'running') {
          try { audioCtx.suspend().catch(() => { }); } catch (e) { }
        }
        saveState();
      } else {
        if (audioCtx && audioCtx.state === 'suspended' && S.sound && (!S.audio || !S.audio.muted)) {
          try { audioCtx.resume().catch(() => { }); } catch (e) { }
        }
        if (matchState.running && S.sound && (!S.audio || !S.audio.muted)) {
          startCrowdAtmosphere();
        }
      }
    });

    window.addEventListener('pagehide', () => {
      stopCrowdAtmosphere();
      stopMatchRenderer();
      _hitStopId++;
      matchTimeScale = 1.0;
      _simTickAccum = 0;
      saveState();
    });

    const portalLink = $('studioPortalLink');
    if (portalLink && IS_APP) {
      portalLink.style.display = 'none';
      portalLink.setAttribute('aria-hidden', 'true');
    }

    const SB = plugin('StatusBar');
    if (SB) {
      try { SB.setBackgroundColor({ color: '#06110b' }); SB.setStyle({ style: 'DARK' }); } catch (e) { }
    }
  }

  // ---------- 🔦 Kemal Hoca Driver.js Spotlight Turu ----------
  let activeKemalDriver = null;
  let _spotlightTimer = null;

  function clearSpotlightTimer() {
    if (_spotlightTimer) {
      clearTimeout(_spotlightTimer);
      _spotlightTimer = null;
    }
  }

  function destroyKemalSpotlight() {
    clearSpotlightTimer();
    if (activeKemalDriver && typeof activeKemalDriver.destroy === 'function') {
      try { activeKemalDriver.destroy(); } catch (e) { }
    }
    activeKemalDriver = null;
  }

  function scheduleKemalSpotlight(delay = 500) {
    clearSpotlightTimer();
    if (matchState.running) return;
    let seen = false;
    try { seen = localStorage.getItem(SPOTLIGHT_KEY) === '1'; } catch (e) { }
    if (seen || /[?&](notour|audit)=1/.test(location.search) || navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent)) return;
    _spotlightTimer = setTimeout(() => {
      _spotlightTimer = null;
      startKemalSpotlight(false);
    }, delay);
  }

  function startKemalSpotlight(force = false) {
    if (matchState.running) return false;
    if (!window.driver || !window.driver.js || typeof window.driver.js.driver !== 'function') return false;
    let seen = false;
    try { seen = localStorage.getItem(SPOTLIGHT_KEY) === '1'; } catch (e) { }
    if (!force && (seen || /[?&](notour|audit)=1/.test(location.search) || navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent))) return false;
    if (!force) {
      if (!S.onboarded) return false;
      pruneModalStack();
      if (modalStack.length > 0 || document.querySelector('.modal-backdrop.show')) return false;
      const st = $('studio');
      if (st && !st.classList.contains('gone') && !st.classList.contains('out')) return false;
    }

    destroyKemalSpotlight();

    const en = isEn();
    const matchTarget = document.getElementById('btnStartMatch') ? '#btnStartMatch' : '.nav-btn[data-tab="mac"]';
    const rawSteps = [
      {
        element: '.nav-btn[data-tab="kadro"]',
        popover: {
          title: en ? '🎙️ Coach Kemal: Squad & Drills' : '🎙️ Kemal Hoca: Kadro & İdman',
          description: en
            ? 'President, you get 2 weekly drills! Raise player OVR, morale, and fitness here or scout transfers.'
            : 'Başkanım, haftada 2 idman hakkımız var! Kadronun gücünü, moralini ve kondisyonunu buradan yükselt.',
          side: 'top',
          align: 'start'
        }
      },
      {
        element: '.nav-btn[data-tab="taktik"]',
        popover: {
          title: en ? '📋 Coach Kemal: Counter-Tactics' : '📋 Kemal Hoca: Taktik & Antitez',
          description: en
            ? 'Outsmart your opponent! Picking the right counter-formation grants an instant +3 OVR match edge.'
            : 'Rakibin dizilişini çözecek antitez taktiği seç! Doğru eşleşme maç başında anında +3 Güç kazandırır.',
          side: 'top',
          align: 'center'
        }
      },
      {
        element: matchTarget,
        popover: {
          title: en ? '⚽ Coach Kemal: Matchday Live' : '⚽ Kemal Hoca: Maç Günü & Saha',
          description: en
            ? 'Lead your club on matchday: adjust live tempo, give half-time speeches, and nail clutch set pieces!'
            : 'Maç gününde sahaya çık! Canlı tempoyu yönet, devre arası konuşması yap ve kritik frikikleri ağlara yolla.',
          side: 'top',
          align: 'center'
        }
      },
      {
        element: '.nav-btn[data-tab="tesis"]',
        popover: {
          title: en ? '🏟️ Coach Kemal: Club & Youth' : '🏟️ Kemal Hoca: Tesis & Altyapı',
          description: en
            ? 'Expand your stadium for higher ticket revenue and scout free homegrown stars from the Youth Academy.'
            : 'Stadyum ve tesisleri büyütüp gelirini katla, Altyapı Akademisinden bedelsiz Türk yıldızlar keşfet!',
          side: 'top',
          align: 'end'
        }
      },
      {
        element: 'header.topbar [data-act="openGuide"]',
        popover: {
          title: en ? '📖 Coach Kemal: Tactical Playbook' : '📖 Kemal Hoca: Taktik Rehberi',
          description: en
            ? 'Need tactics, economy, or set-piece tips anytime? Open my Playbook here—or replay this tour in Settings.'
            : 'Ne zaman taktik veya ekonomi ipucu gerekirse buradayım Başkanım! İstediğin an rehberi açabilirsin.',
          side: 'bottom',
          align: 'end'
        }
      }
    ];

    const steps = rawSteps.filter(step => !!document.querySelector(step.element));
    if (steps.length === 0) return false;

    const reduceMotion = !!(S.accessibility && S.accessibility.reduceMotion) ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const drv = window.driver.js.driver({
      animate: !reduceMotion,
      allowPageInteraction: true,
      overlayOpacity: 0.48,
      popoverClass: 'elockman-driver-pop',
      showProgress: true,
      progressText: '{{current}} / {{total}}',
      stagePadding: 6,
      stageRadius: 10,
      nextBtnText: en ? 'Next →' : 'İleri →',
      prevBtnText: en ? '← Back' : '← Geri',
      doneBtnText: en ? 'Kick Off! ⚽' : 'Sahaya Çık! ⚽',
      steps,
      onDestroyed: () => {
        activeKemalDriver = null;
        try { localStorage.setItem(SPOTLIGHT_KEY, '1'); } catch (e) { }
      }
    });

    activeKemalDriver = drv;
    drv.drive();
    return true;
  }

  function studioIntro() {
    const el = document.getElementById('studio');
    if (!el) {
      if (S.onboarded) scheduleKemalSpotlight(550);
      return;
    }
    if (/[?&](nostudio|arena)/.test(location.search)) {
      el.remove();
      if (S.onboarded) scheduleKemalSpotlight(550);
      return;
    }
    let seen = false;
    try {
      seen = sessionStorage.getItem('elockman_intro_seen') === '1';
      sessionStorage.setItem('elockman_intro_seen', '1');
    } catch (e) { }
    if (seen) {
      el.remove();
      if (S.onboarded) scheduleKemalSpotlight(550);
      return;
    }

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      el.classList.add('out');
      if (S.onboarded) scheduleKemalSpotlight(600);
      setTimeout(() => {
        el.classList.add('gone');
        setTimeout(() => { if (el && el.parentNode) el.parentNode.removeChild(el); }, 350);
      }, 450);
    };

    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    setTimeout(dismiss, 2000);
    el.addEventListener('click', dismiss);
    el.addEventListener('touchstart', dismiss, { passive: true });
  }

  // ---------- Başlat ----------
  loadState();
  setupModalObserver();
  applyLang();
  renderCurrentTab();
  if (!S.onboarded) showOnboarding();
  setupNative();
  adsInit();
  studioIntro();

  // Test Kancası (Geliştirme ve Test Doğrulaması)
  if (!IS_APP) {
    window.__KE = {
      get S() { return S; },
      toggleLang,
      matchState,
      startLiveMatch,
      startNewSeason,
      defaultAccessibilityPrefs,
      syncModalDom,
      finishLiveMatch,
      resolveClutchShot,
      resolveHalftimeSpeech,
      openGuideModal,
      openStandingsModal,
      openFinanceCrisisModal,
      scoutYouthTalents,
      runDrill,
      sellPlayer,
      healPlayer,
      simulateLeagueRound,
      openNegotiationModal,
      handleNegotiationHaggle,
      handleNegotiationSign,
      openPressConference,
      selectPressChoice,
      openPlayerModal,
      setMatchSpeed,
      simulateRestOfMatch,
      playSfx,
      startCrowdAtmosphere,
      stopCrowdAtmosphere,
      sliderToGain,
      applyBusVolumes,
      duckBus,
      addTrauma,
      updateCameraTrauma,
      triggerHitStop,
      emitFeedback,
      cameraState,
      getMatchTimeScale: () => matchTimeScale,
      openModal,
      closeModal,
      openSettingsModal,
      closeSettingsModal,
      startKemalSpotlight,
      destroyKemalSpotlight,
      openLeagueEditorModal,
      saveLeagueEditor,
      resetLeagueEditor,
      triggerSpikerReplik,
      initDynamicMatchPlayers,
      toggleStarter,
      makeLiveSub,
      setTicketPolicy,
      setShirtSponsor,
      setSquadFilter,
      claimMission,
      drawClutchCanvas,
      getActiveStarters,
      getBenchPlayers,
      getModalStack: () => modalStack.map(x => x.id),
      getAudioState: () => ({
        hasCtx: !!audioCtx,
        ctxState: audioCtx ? audioCtx.state : null,
        currentTime: audioCtx ? audioCtx.currentTime : 0,
        buses: audioBuses ? Object.keys(audioBuses) : [],
        crowdActive: !!crowdSource,
        masterGain: audioBuses ? audioBuses.master.gain.value : null,
        sfxGain: audioBuses ? audioBuses.sfx.gain.value : null,
        ambienceGain: audioBuses ? audioBuses.ambience.gain.value : null,
        ambienceDuckGain: audioBuses ? audioBuses.ambienceDuck.gain.value : null,
        uiGain: audioBuses ? audioBuses.ui.gain.value : null,
        musicGain: audioBuses ? audioBuses.music.gain.value : null,
        voiceGain: audioBuses && audioBuses.voice ? audioBuses.voice.gain.value : null
      }),
      setAudioPref: (key, val) => {
        if (!S.audio) S.audio = defaultAudioPrefs();
        if (key === 'muted') {
          S.audio.muted = !!val;
          S.sound = !S.audio.muted;
          if (S.audio.muted) stopCrowdAtmosphere();
        } else if (key === 'spiker') {
          S.audio.spiker = !!val;
        } else if (key in S.audio) {
          S.audio[key] = clamp(Number(val) || 0, 0, 1);
        }
        applyBusVolumes();
        saveState();
      },
      setAccessibilityPref: (key, val) => {
        if (!S.accessibility) S.accessibility = defaultAccessibilityPrefs();
        if (key === 'shakeStrength') S.accessibility.shakeStrength = clamp(Number(val) || 0, 0, 1);
        else if (key === 'reduceFlash' || key === 'reduceMotion') S.accessibility[key] = !!val;
        applyAccessibilityClasses();
        saveState();
      },
      ZZFX: window.ZZFX
    };
  }

  if (window.ElockmanCloud) {
    window.ElockmanCloud.init({
      gameId: 'kulup-efsanesi',
      version: '2.0',
      getState: () => ({ ...S, day: S.week || 1 }),
      applyState: (d) => {
        if (d && Array.isArray(d.players)) {
          Object.assign(S, d);
          saveState();
          if (typeof renderCurrentTab === 'function') renderCurrentTab();
        }
      },
      onStatus: (st) => {
        if (st && st.uid && window.ElockmanIAP) window.ElockmanIAP.identify(st.uid);
        const m = document.getElementById('settingsModal');
        if (m && !m.classList.contains('hidden') && typeof renderSettingsModalContent === 'function') {
          renderSettingsModalContent();
        }
      }
    });
  }
  if (window.ElockmanIAP) {
    window.ElockmanIAP.init({
      gameId: 'kulup-efsanesi',
      prefix: 'kulup',
      onEntitlementChange: (active) => {
        if (active && !S.removeAds) { S.removeAds = true; saveState(); }
      }
    });
  }
  if (window.ElockmanGrowth) {
    window.ElockmanGrowth.init({ gameId: 'kulup-efsanesi', lang: (S && S.lang) || 'tr' });
  }
})();
