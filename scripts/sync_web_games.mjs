import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const STUDIO_PUBLIC_GAMES = 'C:\\Projeler\\studio\\elockman-game-studio\\public\\games';
const GAMES = [
  { slug: 'hipodrom-ahiri', buildCmd: 'node build.js' },
  { slug: 'ring-tycoon', buildCmd: 'npm.cmd run build' },
  { slug: 'orbit-escape', buildCmd: null },
  { slug: 'garaj-efsanesi', buildCmd: 'node build.js' },
  { slug: 'kulup-efsanesi', buildCmd: 'node build.js' }
];

const WEB_SEO_META = {
  'hipodrom-ahiri': {
    name: 'Hipodrom Ahırı: Horse Racing & Stable Manager',
    title: 'Hipodrom Ahırı — Horse Racing & Stable Manager | Elockman Games',
    description: 'Build your racing stable, breed champion thoroughbreds, hire jockeys, and nail the final 400m sprint. Play Hipodrom Ahırı free in your browser or on Google Play — 100% offline.',
    banner: 'https://elockmangames.com/assets/games/hipodrom/banner.png',
    playUrl: 'https://play.google.com/store/apps/details?id=com.hipodrom.ahiri',
    genre: ['Simulation', 'Horse Racing', 'Sports'],
    inLanguage: ['tr', 'en', 'de', 'ja', 'fr']
  },
  'ring-tycoon': {
    name: 'Ring Tycoon (Ring Efsanesi): Boxing Gym Manager',
    title: 'Ring Tycoon (Ring Efsanesi) — Boxing Gym Manager | Elockman Games',
    description: 'Build a boxing gym, scout fighters, master sparring & ring tactics, and win the championship belt. Play Ring Tycoon free in your browser — 100% offline capable.',
    banner: 'https://elockmangames.com/assets/games/ring/banner.png',
    playUrl: 'https://play.google.com/store/apps/details?id=com.elockman.ringtycoon',
    genre: ['Sports', 'Management', 'Tycoon'],
    inLanguage: ['tr', 'en']
  },
  'orbit-escape': {
    name: 'Orbit Escape',
    title: 'Orbit Escape — One-Tap Space Arcade Runner | Elockman Games',
    description: 'Tap to slingshot between orbital gravity wells, dodge asteroid hazards, and survive deep space in this fast 60 FPS one-tap arcade game. Play Orbit Escape free in your browser.',
    banner: 'https://elockmangames.com/assets/games/orbit/banner.png',
    playUrl: 'https://play.google.com/store/apps/details?id=com.elockman.orbitescape',
    genre: ['Arcade', 'Action', 'Space'],
    inLanguage: ['tr', 'en']
  },
  'garaj-efsanesi': {
    name: 'Garaj Efsanesi (Garage Legend)',
    title: 'Garaj Efsanesi (Garage Legend) — Car Restoration & Drag Racing | Elockman Games',
    description: 'Restore classic barn-find cars, tune engines, turbos, and gear ratios, and win drag races to build your garage empire. Play Garaj Efsanesi free online or offline.',
    banner: 'https://elockmangames.com/assets/games/garaj/banner.png',
    playUrl: 'https://play.google.com/store/apps/details?id=com.elockman.garajefsanesi',
    genre: ['Simulation', 'Racing', 'Tycoon'],
    inLanguage: ['tr', 'en']
  },
  'kulup-efsanesi': {
    name: 'Kulüp Efsanesi (Club Legend)',
    title: 'Kulüp Efsanesi (Club Legend) — Football Club Manager | Elockman Games',
    description: 'Manage your football club, train youth academy stars, control match-day tactics, and upgrade your stadium toward the title. Play Kulüp Efsanesi free in your browser.',
    banner: 'https://elockmangames.com/assets/games/kulup/banner.png',
    playUrl: 'https://play.google.com/store/apps/details?id=com.elockman.kulupefsanesi',
    genre: ['Sports', 'Management', 'Football'],
    inLanguage: ['tr', 'en']
  }
};

function escAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectWebSeo(slug, indexPath) {
  const meta = WEB_SEO_META[slug];
  if (!meta || !fs.existsSync(indexPath)) return;

  let html = fs.readFileSync(indexPath, 'utf8');
  const pageUrl = `https://elockmangames.com/games/${slug}/`;

  // Remove previously injected block & duplicate description/canonical tags
  html = html.replace(/<!-- ELOCKMAN_WEB_SEO -->[\s\S]*?<!-- \/ELOCKMAN_WEB_SEO -->\s*/gi, '');
  html = html.replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, '');
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: meta.name,
    description: meta.description,
    url: pageUrl,
    image: meta.banner,
    genre: meta.genre,
    applicationCategory: 'Game',
    operatingSystem: 'Android, iOS, Web',
    inLanguage: meta.inLanguage,
    publisher: {
      '@type': 'Organization',
      name: 'Elockman Game Studio',
      url: 'https://elockmangames.com/'
    },
    sameAs: meta.playUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    }
  };

  // Replace existing <title> if present, else include in SEO block
  const hasTitle = /<title>[\s\S]*?<\/title>/i.test(html);
  if (hasTitle) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escAttr(meta.title)}</title>`);
  }

  const seoBlock = `<!-- ELOCKMAN_WEB_SEO -->
  ${hasTitle ? '' : `<title>${escAttr(meta.title)}</title>`}
  <link rel="canonical" href="${pageUrl}">
  <meta name="description" content="${escAttr(meta.description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Elockman Game Studio">
  <meta property="og:title" content="${escAttr(meta.title)}">
  <meta property="og:description" content="${escAttr(meta.description)}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="${meta.banner}">
  <meta property="og:image:width" content="1024">
  <meta property="og:image:height" content="500">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@elockmangames">
  <meta name="twitter:title" content="${escAttr(meta.title)}">
  <meta name="twitter:description" content="${escAttr(meta.description)}">
  <meta name="twitter:image" content="${meta.banner}">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <!-- /ELOCKMAN_WEB_SEO -->`;

  html = html.replace(/<\/head>/i, `${seoBlock}\n</head>`);
  fs.writeFileSync(indexPath, html, 'utf8');
}

function copyCleanDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyCleanDir(srcPath, destPath);
    } else {
      if (entry.name.toLowerCase().endsWith('.mp4')) continue; // skip heavy legacy mp4
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

for (const g of GAMES) {
  const gameDir = path.join('C:\\Projeler\\games', g.slug);
  if (g.buildCmd) {
    console.log(`[BUILD] ${g.slug}: ${g.buildCmd}`);
    execSync(g.buildCmd, { cwd: gameDir, stdio: 'inherit' });
  }
  const srcWww = path.join(gameDir, 'www');
  const destDir = path.join(STUDIO_PUBLIC_GAMES, g.slug);
  if (fs.existsSync(destDir)) {
    fs.rmSync(destDir, { recursive: true, force: true });
  }
  copyCleanDir(srcWww, destDir);
  injectWebSeo(g.slug, path.join(destDir, 'index.html'));
  console.log(`[SYNC+SEO] ✅ ${g.slug} -> ${destDir}`);
}
console.log('ALL_5_WEB_GAMES_SYNCED');
