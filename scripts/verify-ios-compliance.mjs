import fs from 'fs';
import path from 'path';

const GAMES_ROOT = 'c:\\Projeler\\games';

const GAMES = {
  'hipodrom-ahiri': {
    bundleId: 'com.elockman.hipodromahiri',
    hasCommittedIos: true,
    srcFiles: ['index.html', 'build.js', 'AdMobManager.js'],
    checkBetting: true,
    expectPortalHideInNative: true
  },
  'ring-tycoon': {
    bundleId: 'com.elockman.ringtycoon',
    hasCommittedIos: false,
    srcFiles: ['index.html', 'src/ui/components/topBar.js', 'src/ui/views/settingsModal.js'],
    checkBetting: false,
    expectPortalHideInNative: true
  },
  'orbit-escape': {
    bundleId: 'com.elockman.orbitescape',
    hasCommittedIos: false,
    srcFiles: ['www/index.html', 'www/game.js'],
    checkBetting: false,
    expectPortalHideInNative: true
  },
  'garaj-efsanesi': {
    bundleId: 'com.elockman.garajefsanesi',
    hasCommittedIos: false,
    srcFiles: ['src_build/html_body.js', 'src_build/script_game.js', 'build.js'],
    checkBetting: false,
    expectPortalHideInNative: true
  },
  'kulup-efsanesi': {
    bundleId: 'com.elockman.kulupefsanesi',
    hasCommittedIos: false,
    srcFiles: ['index.html', 'js/game.js', 'build.js'],
    checkBetting: false,
    expectPortalHideInNative: false
  }
};

const FORBIDDEN_IOS_PLUGINS = [
  '@revenuecat/purchases-capacitor',
  '@capacitor/local-notifications'
];

const FORBIDDEN_WWW_PATTERNS = [
  { label: 'iap-manager.js', re: /iap-manager\.js/i },
  { label: 'elockman-growth.js', re: /elockman-growth\.js/i },
  { label: 'vendor/firebase', re: /vendor\/firebase/i },
  { label: 'RC_KEYS', re: /\bRC_KEYS\b/ },
  { label: 'promo.json', re: /promo\.json/i },
  { label: 'signInWithPopup', re: /\bsignInWithPopup\b/ },
  { label: 'coming soon', re: /coming\s+soon|mağaza sürümünde gelecek|gelecek sürümde/i }
];

function readIfExists(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

function readJsonIfExists(p) {
  const raw = readIfExists(p);
  if (raw === null) return { exists: false, data: null, error: null };
  try {
    return { exists: true, data: JSON.parse(raw), error: null };
  } catch (err) {
    return { exists: true, data: null, error: err.message };
  }
}

function walkJsHtml(dir, ignoreDirs = new Set(['node_modules', 'android', 'ios', 'www', 'dist', 'eski-surumler', 'reklam-malzemeleri', 'prototype-web', 'tests', 'test', '.build', '.git', '.godot'])) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (!ignoreDirs.has(ent.name)) {
        out.push(...walkJsHtml(path.join(dir, ent.name), ignoreDirs));
      }
    } else if (/\.(js|mjs|html)$/i.test(ent.name)) {
      out.push(path.join(dir, ent.name));
    }
  }
  return out;
}

function walkAllEntries(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    out.push({ full, isDir: ent.isDirectory(), name: ent.name });
    if (ent.isDirectory()) {
      out.push(...walkAllEntries(full));
    }
  }
  return out;
}

function inspectPng(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 26 || !buf.subarray(0, 8).equals(sig)) {
    return { valid: false, reason: 'not a valid PNG file' };
  }
  const ihdrType = buf.subarray(12, 16).toString('ascii');
  if (ihdrType !== 'IHDR') {
    return { valid: false, reason: 'missing PNG IHDR chunk' };
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  const colorType = buf[25];
  const hasAlphaChannel = colorType === 4 || colorType === 6;
  const hasTrns = colorType === 3 && buf.includes(Buffer.from('tRNS', 'ascii'));
  return {
    valid: true,
    width,
    height,
    colorType,
    hasAlpha: hasAlphaChannel || hasTrns
  };
}

function auditAppIcon(gameDir, errors, passes) {
  const iconDirRel = 'ios/App/App/Assets.xcassets/AppIcon.appiconset';
  const contentsRel = `${iconDirRel}/Contents.json`;
  const contents = readJsonIfExists(path.join(gameDir, contentsRel));
  if (!contents.exists) {
    errors.push(`Missing ${contentsRel}`);
    return;
  }
  if (contents.error || !Array.isArray(contents.data?.images)) {
    errors.push(`Invalid ${contentsRel}${contents.error ? `: ${contents.error}` : ''}`);
    return;
  }

  const icon1024 = contents.data.images.find(img => img?.size === '1024x1024' && img?.filename);
  if (!icon1024) {
    errors.push(`${contentsRel} missing 1024x1024 AppIcon entry`);
    return;
  }

  const iconPath = path.join(gameDir, iconDirRel, icon1024.filename);
  if (!fs.existsSync(iconPath)) {
    errors.push(`Missing AppIcon file ${iconDirRel}/${icon1024.filename}`);
    return;
  }

  const info = inspectPng(iconPath);
  if (!info.valid) {
    errors.push(`${iconDirRel}/${icon1024.filename}: ${info.reason}`);
    return;
  }
  if (info.width !== 1024 || info.height !== 1024) {
    errors.push(`${iconDirRel}/${icon1024.filename} must be 1024x1024 (found ${info.width}x${info.height})`);
    return;
  }
  if (info.hasAlpha) {
    errors.push(`${iconDirRel}/${icon1024.filename} must not have an alpha channel (colorType=${info.colorType})`);
    return;
  }

  passes.push(`AppIcon valid (${icon1024.filename}: 1024x1024 RGB, no alpha)`);
}

function auditCleanroomWww(gameDir, targetIosFlag, errors, warnings, passes) {
  const wwwDir = path.join(gameDir, 'www');
  if (!fs.existsSync(wwwDir)) {
    if (targetIosFlag) {
      errors.push('Missing www/ directory after --target=ios build');
    } else {
      warnings.push('www/ directory not found; skipping --target=ios bundle scan');
    }
    return;
  }

  const wwwErrorsBefore = errors.length;
  const entries = walkAllEntries(wwwDir);
  for (const ent of entries) {
    const rel = path.relative(wwwDir, ent.full).replace(/\\/g, '/');
    if (
      rel === 'iap-manager.js' ||
      rel.endsWith('/iap-manager.js') ||
      rel === 'elockman-growth.js' ||
      rel.endsWith('/elockman-growth.js') ||
      rel === 'promo.json' ||
      rel.endsWith('/promo.json') ||
      rel === 'vendor/firebase' ||
      rel.startsWith('vendor/firebase/')
    ) {
      if (!ent.isDir || rel === 'vendor/firebase') {
        errors.push(`www/${rel} must not be present in cleanroom iOS build`);
      }
    }

    if (!ent.isDir && /\.(html|htm|js|mjs|json|css|txt)$/i.test(ent.name)) {
      const content = fs.readFileSync(ent.full, 'utf8');
      for (const pat of FORBIDDEN_WWW_PATTERNS) {
        if (pat.re.test(content)) {
          errors.push(`www/${rel} contains forbidden iOS string: "${pat.label}"`);
        }
      }
    }
  }

  if (errors.length === wwwErrorsBefore) {
    passes.push('www/ cleanroom iOS bundle verified (zero IAP/cloaking/dynamic-injection artifacts)');
  }
}

function auditGame(slug, options = {}) {
  const cfg = GAMES[slug];
  if (!cfg) {
    console.error(`Unknown game slug: ${slug}`);
    return { slug, errors: [`Unknown game: ${slug}`], warnings: [], passes: [] };
  }
  const gameDir = path.join(GAMES_ROOT, slug);
  const targetIosFlag = Boolean(options.targetIosFlag);
  const errors = [];
  const warnings = [];
  const passes = [];

  // 1. PrivacyInfo.xcprivacy
  const privRel = cfg.hasCommittedIos ? 'ios/App/App/PrivacyInfo.xcprivacy' : 'ios-compliance/PrivacyInfo.xcprivacy';
  const privPath = path.join(gameDir, privRel);
  const privXml = readIfExists(privPath);
  if (!privXml) {
    errors.push(`Missing ${privRel}`);
  } else {
    const reqKeys = [
      'NSPrivacyTracking',
      'NSPrivacyCollectedDataTypeDeviceID',
      'NSPrivacyCollectedDataTypeAdvertisingData',
      'NSPrivacyAccessedAPICategoryUserDefaults',
      'CA92.1'
    ];
    for (const k of reqKeys) {
      if (!privXml.includes(k)) errors.push(`${privRel} missing ${k}`);
    }
    if (!errors.some(e => e.includes(privRel))) passes.push(`${privRel} valid`);
  }

  // 2. GitHub Workflow (.github/workflows/ios-build.yml)
  const wfRel = '.github/workflows/ios-build.yml';
  const wf = readIfExists(path.join(gameDir, wfRel));
  if (!wf) {
    errors.push(`Missing ${wfRel}`);
  } else {
    if (!wf.includes('macos-26')) errors.push(`${wfRel} does not use runs-on: macos-26`);
    if (!wf.includes('Xcode*.app')) errors.push(`${wfRel} missing dynamic Xcode 26+ selection step`);
    if (!wf.includes('15.0')) errors.push(`${wfRel} does not enforce iOS 15.0 deployment target`);
    if (!wf.includes('TARGETED_DEVICE_FAMILY') && !cfg.hasCommittedIos) {
      errors.push(`${wfRel} missing TARGETED_DEVICE_FAMILY = 1 enforcement`);
    }
    if (!wf.includes('ITSAppUsesNonExemptEncryption') && !cfg.hasCommittedIos) {
      errors.push(`${wfRel} missing ITSAppUsesNonExemptEncryption = false enforcement`);
    }
    if (!wf.includes('NSUserTrackingUsageDescription')) errors.push(`${wfRel} missing NSUserTrackingUsageDescription`);
    if (!wf.includes('SKAdNetwork') && !cfg.hasCommittedIos) errors.push(`${wfRel} missing SKAdNetworkItems`);
    if (!wf.includes('PrivacyInfo.xcprivacy')) errors.push(`${wfRel} does not verify/embed PrivacyInfo.xcprivacy`);
    if (!/len\(certs\)\s*>=\s*[23]/.test(wf)) errors.push(`${wfRel} missing safe certificate pruning (len(certs) >= 2 or >= 3)`);
    if (!wf.includes('IOS_APP_STORE')) errors.push(`${wfRel} missing automated IOS_APP_STORE provisioning via ASC API`);
    if (!wf.includes(cfg.bundleId)) errors.push(`${wfRel} does not reference expected bundleId ${cfg.bundleId}`);
  }

  // Read package.json, capacitor.config.json, build.js for cleanroom iOS gating
  const pkgRes = readJsonIfExists(path.join(gameDir, 'package.json'));
  const capRes = readJsonIfExists(path.join(gameDir, 'capacitor.config.json'));
  const buildJs = readIfExists(path.join(gameDir, 'build.js'));
  const hasIncludePlugins = Array.isArray(capRes.data?.ios?.includePlugins);
  const usesTargetIos = targetIosFlag || Boolean(wf && wf.includes('--target=ios')) || Boolean(buildJs && buildJs.includes('--target=ios'));
  const checkCleanroomIos = slug === 'hipodrom-ahiri' || cfg.hasCommittedIos || hasIncludePlugins || usesTargetIos;

  // 2b. Cleanroom iOS plugin whitelist & --target=ios checks
  if (checkCleanroomIos) {
    if (!pkgRes.exists || pkgRes.error) {
      errors.push(`Missing or invalid package.json${pkgRes.error ? `: ${pkgRes.error}` : ''}`);
    } else {
      const allDeps = {
        ...(pkgRes.data?.dependencies || {}),
        ...(pkgRes.data?.devDependencies || {})
      };
      const presentForbidden = FORBIDDEN_IOS_PLUGINS.filter(dep => Boolean(allDeps[dep]));
      if (presentForbidden.length > 0) {
        if (!capRes.exists || capRes.error) {
          errors.push(`Missing or invalid capacitor.config.json while package.json includes ${presentForbidden.join(', ')}`);
        } else if (!Array.isArray(capRes.data?.ios?.includePlugins)) {
          errors.push(`package.json includes ${presentForbidden.join(', ')} without capacitor.config.json ios.includePlugins excluding them`);
        } else {
          const leaked = presentForbidden.filter(dep => capRes.data.ios.includePlugins.includes(dep));
          for (const dep of leaked) {
            errors.push(`capacitor.config.json ios.includePlugins must exclude ${dep}`);
          }
          if (leaked.length === 0) {
            passes.push(`capacitor.config.json ios.includePlugins excludes ${presentForbidden.join(', ')}`);
          }
        }
      } else if (hasIncludePlugins) {
        const leaked = FORBIDDEN_IOS_PLUGINS.filter(dep => capRes.data.ios.includePlugins.includes(dep));
        for (const dep of leaked) {
          errors.push(`capacitor.config.json ios.includePlugins must exclude ${dep}`);
        }
        if (leaked.length === 0) {
          passes.push('capacitor.config.json ios.includePlugins clean');
        }
      }
    }

    if (buildJs && wf && !wf.includes('--target=ios')) {
      errors.push(`${wfRel} does not run build.js with --target=ios`);
    }

    auditCleanroomWww(gameDir, targetIosFlag, errors, warnings, passes);
  }

  // 3. Committed iOS Xcode project checks (Hipodrom / committed ios/)
  const iosCapPath = path.join(gameDir, 'ios/App/App/capacitor.config.json');
  if (cfg.hasCommittedIos || fs.existsSync(iosCapPath)) {
    const iosCapRes = readJsonIfExists(iosCapPath);
    if (!iosCapRes.exists || iosCapRes.error) {
      errors.push(`Missing or invalid ios/App/App/capacitor.config.json${iosCapRes.error ? `: ${iosCapRes.error}` : ''}`);
    } else {
      const pkgList = Array.isArray(iosCapRes.data?.packageClassList) ? iosCapRes.data.packageClassList : [];
      const badNativePlugins = ['PurchasesPlugin', 'LocalNotificationsPlugin'].filter(p => pkgList.includes(p));
      for (const p of badNativePlugins) {
        errors.push(`ios/App/App/capacitor.config.json packageClassList contains forbidden plugin ${p}`);
      }
      if (badNativePlugins.length === 0) {
        passes.push('ios/App/App/capacitor.config.json excludes PurchasesPlugin and LocalNotificationsPlugin');
      }
      if (iosCapRes.data?.appId && iosCapRes.data.appId !== cfg.bundleId) {
        warnings.push(`ios/App/App/capacitor.config.json appId (${iosCapRes.data.appId}) != ${cfg.bundleId} (ensure CI patches it after cap copy ios)`);
      }
    }
  }

  if (cfg.hasCommittedIos) {
    const pbx = readIfExists(path.join(gameDir, 'ios/App/App.xcodeproj/project.pbxproj'));
    const podfile = readIfExists(path.join(gameDir, 'ios/App/Podfile'));
    const plist = readIfExists(path.join(gameDir, 'ios/App/App/Info.plist'));
    const gsPlist = readIfExists(path.join(gameDir, 'ios/App/App/GoogleService-Info.plist'));

    if (!pbx) errors.push('Missing ios/App/App.xcodeproj/project.pbxproj');
    else {
      if (pbx.includes('IPHONEOS_DEPLOYMENT_TARGET = 14.0')) errors.push('project.pbxproj still has IPHONEOS_DEPLOYMENT_TARGET = 14.0 (must be 15.0)');
      if (!pbx.includes('IPHONEOS_DEPLOYMENT_TARGET = 15.0')) errors.push('project.pbxproj missing IPHONEOS_DEPLOYMENT_TARGET = 15.0');
      if (!pbx.includes('TARGETED_DEVICE_FAMILY = 1')) errors.push('project.pbxproj missing TARGETED_DEVICE_FAMILY = 1');
      if (!pbx.includes(`PRODUCT_BUNDLE_IDENTIFIER = ${cfg.bundleId}`)) errors.push(`project.pbxproj PRODUCT_BUNDLE_IDENTIFIER != ${cfg.bundleId}`);
      if (!pbx.includes('PrivacyInfo.xcprivacy')) errors.push('project.pbxproj missing PrivacyInfo.xcprivacy resource reference');
    }

    if (!podfile) errors.push('Missing ios/App/Podfile');
    else {
      if (!podfile.includes("platform :ios, '15.0'")) errors.push("ios/App/Podfile missing platform :ios, '15.0'");
      if (/Revenuecat/i.test(podfile)) errors.push('ios/App/Podfile contains forbidden Revenuecat pod');
      if (/LocalNotifications/i.test(podfile)) errors.push('ios/App/Podfile contains forbidden LocalNotifications pod');

      const hasFirebaseAnalyticsPod = /pod\s+['"]FirebaseAnalytics['"]/i.test(podfile);
      const hasFirebaseCrashlyticsPod = /pod\s+['"]FirebaseCrashlytics['"]/i.test(podfile);
      const hasAnyFirebasePod = /pod\s+['"]Firebase/i.test(podfile);
      if (hasAnyFirebasePod) {
        if (!gsPlist) {
          errors.push('ios/App/Podfile declares Firebase pod(s) without ios/App/App/GoogleService-Info.plist');
        } else if (hasFirebaseAnalyticsPod && /<key>IS_ANALYTICS_ENABLED<\/key>\s*<false\s*\/>/i.test(gsPlist)) {
          errors.push('ios/App/Podfile includes FirebaseAnalytics while GoogleService-Info.plist has IS_ANALYTICS_ENABLED=false (unconfigured Firebase)');
        }
        if (hasFirebaseCrashlyticsPod && (!pbx || !/Crashlytics|upload-symbols/i.test(pbx))) {
          errors.push('ios/App/Podfile includes FirebaseCrashlytics without a Crashlytics dSYM upload Run Script phase in project.pbxproj (unconfigured Firebase)');
        }
      }
    }

    if (!plist) errors.push('Missing ios/App/App/Info.plist');
    else {
      if (!/<key>ITSAppUsesNonExemptEncryption<\/key>\s*<false\/>/m.test(plist)) errors.push('Info.plist missing ITSAppUsesNonExemptEncryption=false');
      if (!plist.includes('NSUserTrackingUsageDescription')) errors.push('Info.plist missing NSUserTrackingUsageDescription');
      if (!plist.includes('SKAdNetworkIdentifier')) errors.push('Info.plist missing SKAdNetworkItems');
      if (!plist.includes('GADApplicationIdentifier')) errors.push('Info.plist missing GADApplicationIdentifier');
      if (plist.includes('<string>armv7</string>')) {
        warnings.push('Info.plist still lists armv7 under UIRequiredDeviceCapabilities despite iOS 15.0+ (arm64-only)');
      }
    }

    auditAppIcon(gameDir, errors, passes);
  }

  // 4. Source code content scans
  const filesToScan = slug === 'orbit-escape'
    ? [path.join(gameDir, 'www/index.html'), path.join(gameDir, 'www/game.js')]
    : walkJsHtml(gameDir);

  let combinedSrc = '';
  for (const f of filesToScan) {
    const c = readIfExists(f);
    if (!c) continue;
    combinedSrc += '\n' + c;

    // Broken onrender.com URL check
    if (c.includes('onrender.com')) {
      errors.push(`${path.relative(gameDir, f)} contains legacy onrender.com URL`);
    }

    // Hipodrom betting check
    if (cfg.checkBetting && /\bsetbet\b|Ganyan Kazanc[ıi]|bahis\s*miktar/i.test(c)) {
      errors.push(`${path.relative(gameDir, f)} contains removed betting/ganyan reference`);
    }

    // "coming soon" / "mağaza sürümünde gelecek" / placeholder copy
    if (/mağaza sürümünde gelecek|coming soon in store|gelecek sürümde/i.test(c)) {
      errors.push(`${path.relative(gameDir, f)} contains placeholder "coming soon" store text`);
    }

    // Exposed cheat/debug panels (exclude benign variables/tests)
    if (/(?:\bid=|data-act=)["'][^"']*(?:debugPanel|devPanel|cheatBtn|addGoldBtn|addCashBtn)/i.test(c)) {
      errors.push(`${path.relative(gameDir, f)} exposes debug/cheat UI element`);
    }
  }

  const expectedPrivacyUrl = `https://elockmangames.com/privacy/${slug}/`;
  const expectedSupportUrl = `https://elockmangames.com/support.html`;
  if (!combinedSrc.includes(expectedPrivacyUrl)) {
    errors.push(`Game source missing in-game privacy link: ${expectedPrivacyUrl}`);
  } else {
    passes.push(`In-game privacy link present (${expectedPrivacyUrl})`);
  }
  if (!combinedSrc.includes(expectedSupportUrl)) {
    errors.push(`Game source missing in-game support link: ${expectedSupportUrl}`);
  } else {
    passes.push(`In-game support link present (${expectedSupportUrl})`);
  }

  // Native portal trap check
  if (cfg.expectPortalHideInNative) {
    const portalFiles = cfg.srcFiles.map(rel => ({ rel, content: readIfExists(path.join(gameDir, rel)) })).filter(x => x.content);
    const hasPortalLink = portalFiles.some(x => x.content.includes('https://elockmangames.com"') || x.content.includes("https://elockmangames.com'"));
    const hasNativeGuard = portalFiles.some(x => x.content.includes('isNativePlatform'));
    if (hasPortalLink && !hasNativeGuard) {
      errors.push('External elockmangames.com portal link is not guarded for Capacitor native iOS (risk of Guideline 4.2/browser trap)');
    }
  }

  return { slug, errors, warnings, passes };
}

const args = process.argv.slice(2);
const targetIosFlag = args.includes('--target=ios');
let targets = [];
if (args.includes('--all') || args.filter(a => !a.startsWith('-')).length === 0) {
  targets = Object.keys(GAMES);
} else {
  const idx = args.indexOf('--game');
  if (idx !== -1 && args[idx + 1]) targets = [args[idx + 1]];
  else targets = args.filter(a => !a.startsWith('-'));
}

let totalErrors = 0;
console.log('=== Elockman Game Studio — App Store iOS Compliance Audit ===\n');
for (const slug of targets) {
  const res = auditGame(slug, { targetIosFlag });
  console.log(`[${res.slug}] ${res.errors.length === 0 ? '✅ PASS' : `❌ FAIL (${res.errors.length} errors)`}`);
  for (const p of res.passes) console.log(`  ✓ ${p}`);
  for (const w of res.warnings) console.log(`  ⚠ ${w}`);
  for (const e of res.errors) console.log(`  ✗ ${e}`);
  console.log('');
  totalErrors += res.errors.length;
}

if (totalErrors > 0) {
  console.error(`Audit completed with ${totalErrors} total compliance error(s).`);
  process.exit(1);
}
console.log('ALL AUDITED GAMES PASSED APP STORE COMPLIANCE CHECKS!');
