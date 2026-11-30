import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';

const STUDIO_PUBLIC = 'c:/Projeler/studio/elockman-game-studio/public';
const OUT_ROOT = 'c:/Projeler/studio/elockman-game-studio/AI-GELEN/CIKTI';
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const TEMP_PROFILE = 'C:/Users/erdem/AppData/Local/Temp/aso-chrome-profile';

const POSTER_SPECS = [
  {
    slug: 'orbit',
    accent: '#38bdf8',
    bgImage: '/assets/games/orbit/banner.png',
    icon: '/assets/games/orbit/icon.png',
    slides: [
      {
        shot: '/assets/games/orbit/shot-1.webp',
        tr: { badge: 'ORBIT ESCAPE', title: 'UZAY HANGARINI\nKEŞFET & YÜKSELT', sub: 'Yeni gemiler aç, kalkanları güçlendir ve derin uzaya hazırlan.' },
        en: { badge: 'ORBIT ESCAPE', title: 'UNLOCK & UPGRADE\nYOUR STARFIGHTER', sub: 'Customize sleek space cruisers and prepare for deep-space runs.' }
      },
      {
        shot: '/assets/games/orbit/shot-2.webp',
        tr: { badge: '3 ŞERİTLİ AKSİYON', title: 'ASTEROİT KUŞAĞINDAN\nSON HIZLA KAÇ', sub: 'Tek parmak refleks kontrolüyle engelleri aş ve enerji topla.' },
        en: { badge: '3-LANE ACTION', title: 'DODGE ASTEROIDS\nAT LIGHT SPEED', sub: 'Master one-thumb reflex controls through tight cosmic corridors.' }
      },
      {
        shot: '/assets/games/orbit/shot-3.webp',
        tr: { badge: 'HAYATTA KAL', title: 'ANA GEMİNİN\nTAKİBİNDEN KURTUL', sub: 'Neon enerji koridorlarında en yüksek mesafe rekorunu kır.' },
        en: { badge: 'SURVIVE THE CHASE', title: 'OUTRUN THE\nALIEN MOTHERSHIP', sub: 'Push your reflexes to the limit and set new distance records.' }
      }
    ]
  },
  {
    slug: 'ring',
    accent: '#ef4444',
    bgImage: '/assets/games/ring/banner.png',
    icon: '/assets/games/ring/icon.png',
    slides: [
      {
        shot: '/assets/games/ring/shot-1.webp',
        tr: { badge: 'RİNG EFSANESİ', title: 'BOKS SALONUNU\nZİRVEYE TAŞI', sub: 'Ekipmanları geliştir, sponsorlukları kap ve şampiyonlar yetiştir.' },
        en: { badge: 'RING LEGEND', title: 'BUILD YOUR OWN\nBOXING EMPIRE', sub: 'Upgrade gym equipment, sign sponsors, and scout rising contenders.' }
      },
      {
        shot: '/assets/games/ring/shot-2.webp',
        tr: { badge: 'KAMP & TAKTİK', title: 'ŞAMPİYONLARINI\nRİNGE HAZIRLA', sub: 'Güç, hız ve dayanıklılık antrenmanlarıyla rakipsiz ol.' },
        en: { badge: 'TRAINING CAMP', title: 'TRAIN FIGHTERS\nFOR TITLE BOUTS', sub: 'Balance power, speed, and stamina to dominate every weight class.' }
      },
      {
        shot: '/assets/games/ring/shot-3.webp',
        tr: { badge: 'CANLI RAUNT', title: 'DÜNYA KEMERİ İÇİN\nRİNGE ÇIK', sub: 'Köşe taktiklerini yönet ve nakavt anını yakala.' },
        en: { badge: 'LIVE BOUTS', title: 'STEP INTO THE\nCHAMPIONSHIP RING', sub: 'Call live corner tactics round by round to claim the gold belt.' }
      }
    ]
  },
  {
    slug: 'garaj',
    accent: '#f59e0b',
    bgImage: '/assets/games/garaj/banner.png',
    icon: '/assets/games/garaj/icon.jpg',
    slides: [
      {
        shot: '/assets/games/garaj/shot-1.webp',
        tr: { badge: 'GARAJ EFSANESİ', title: '3B SANAYİDE\nARACINI MODİFİYE ET', sub: 'Body kit, turbo, jant ve boya seçenekleriyle kendi efsaneni kur.' },
        en: { badge: 'GARAGE LEGEND', title: 'CUSTOMIZE IN\n3D STREET GARAGE', sub: 'Swap body kits, turbos, wheels, and paint finishes in real time.' }
      },
      {
        shot: '/assets/games/garaj/shot-2.webp',
        tr: { badge: '400M DRAG', title: 'SAHİL PİSTİNDE\nLASTİK YAK', sub: 'Mükemmel kalkış devrini yakala, doğru anda vites at ve NOS bas.' },
        en: { badge: '400M DRAG', title: 'DOMINATE NIGHT\nSTREET DRAG RACES', sub: 'Nail the launch RPM, hit crisp shifts, and fire nitro to win.' }
      },
      {
        shot: '/assets/games/garaj/shot-3.webp',
        tr: { badge: 'OTOBAN ROLLING', title: '80-200 KM/S\nROLLİNG DÜELLOSU', sub: 'Ankara Çevreyolu ve Ostim Sanayi pistlerinde rakiplerini geç.' },
        en: { badge: 'HIGHWAY ROLLING', title: '80-200 KM/H\nROLLING SHOWDOWN', sub: 'Challenge street rivals across photorealistic night highway tracks.' }
      }
    ]
  },
  {
    slug: 'kulup',
    accent: '#10b981',
    bgImage: '/assets/games/kulup/banner.png',
    icon: '/assets/games/kulup/icon.png',
    slides: [
      {
        shot: '/assets/games/kulup/shot-1.webp',
        tr: { badge: 'KULÜP EFSANESİ', title: 'KULÜBÜNÜ DEVRAL\nTARİH YAZ', sub: 'Yönetim kurulunu ikna et, bütçeni yönet ve kupalara yürü.' },
        en: { badge: 'CLUB LEGEND', title: 'TAKE CHARGE &\nREBUILD THE CLUB', sub: 'Manage club finances, youth academy, and board expectations.' }
      },
      {
        shot: '/assets/games/kulup/shot-2.webp',
        tr: { badge: 'KADRO & İDMAN', title: 'TAKTIĞINI KUR\nYILDIZLARI YETİŞTİR', sub: 'Dizilişini seç, transferleri bitir ve ilk 11\'i sahaya sür.' },
        en: { badge: 'SQUAD & TACTICS', title: 'CRAFT TACTICS &\nSIGN TOP TALENTS', sub: 'Pick your formation, run training drills, and build a winning XI.' }
      },
      {
        shot: '/assets/games/kulup/shot-3.webp',
        tr: { badge: 'MAÇ GÜNÜ', title: 'CANLI MAÇ MOTORUYLA\nZAFERE KOŞ', sub: 'Maç içi taktik hamlelerle skoru lehine çevir.' },
        en: { badge: 'MATCH DAY', title: 'OUTSMART RIVALS\nON MATCH DAY', sub: 'Make decisive tactical calls in the live match simulation.' }
      }
    ]
  },
  {
    slug: 'hipodrom',
    accent: '#e6bd66',
    bgImage: '/assets/games/hipodrom/banner.png',
    icon: '/assets/games/hipodrom/icon.png',
    slides: [
      {
        shot: '/assets/games/hipodrom/shot-1.webp',
        tr: { badge: 'HİPODROM AHIRI', title: 'SAFKAN YETİŞTİR\nAHIRINI BÜYÜT', sub: 'Şampiyon tayları eğit ve büyük derbi koşularına hazırla.' },
        en: { badge: 'HIPPODROME STABLE', title: 'BREED & TRAIN\nTHOROUGHBREDS', sub: 'Grow your stable and prepare champion horses for major derbies.' }
      },
      {
        shot: '/assets/games/hipodrom/shot-2.webp',
        tr: { badge: 'İDMAN & JOKEY', title: 'JOKEY TAKTİĞİNİ\nPİSTE GÖRE SEÇ', sub: 'Çim ve kum pist koşullarına göre en doğru stratejiyi kur.' },
        en: { badge: 'TRACK STRATEGY', title: 'MATCH JOCKEYS\nTO TURF & DIRT', sub: 'Optimize pacing and stamina for every track condition.' }
      },
      {
        shot: '/assets/games/hipodrom/shot-3.webp',
        tr: { badge: 'DERBİ GÜNÜ', title: 'BÜYÜK KUPAYI\nFİNİŞTE KAZAN', sub: 'Son düzlükte atağa kalk ve hipodrom efsanesi ol.' },
        en: { badge: 'DERBY DAY', title: 'SPRINT TO THE\nFINISH LINE', sub: 'Time the final stretch surge and claim the championship trophy.' }
      }
    ]
  }
];

function buildPosterHtml({ port, width, height, accent, bgImage, icon, badge, title, sub, shot }) {
  const isTall = height / width > 1.9;
  const titleSize = isTall ? 78 : 66;
  const subSize = isTall ? 32 : 28;
  const padTop = isTall ? 150 : 90;
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: 'Plus Jakarta Sans';
    font-weight: 400 800;
    src: url("http://127.0.0.1:${port}/assets/fonts/plus-jakarta-3.woff2") format("woff2");
  }
  @font-face {
    font-family: 'Plus Jakarta Sans';
    font-weight: 400 800;
    src: url("http://127.0.0.1:${port}/assets/fonts/plus-jakarta-4.woff2") format("woff2");
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${width}px;
    height: ${height}px;
    overflow: hidden;
    background: #080b12;
    font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
    color: #f8fafc;
  }
  .canvas {
    position: relative;
    width: ${width}px;
    height: ${height}px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: ${padTop}px 64px 72px;
    background:
      radial-gradient(circle at 50% 18%, ${accent}33 0%, transparent 56%),
      linear-gradient(180deg, #0b101b 0%, #070a11 100%);
  }
  .bg-art {
    position: absolute;
    inset: 0;
    background: url("http://127.0.0.1:${port}${bgImage}") center top / cover no-repeat;
    opacity: 0.24;
    filter: blur(8px) saturate(1.2);
    transform: scale(1.06);
  }
  .bg-vignette {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(8,11,18,0.88) 0%, rgba(8,11,18,0.72) 48%, rgba(8,11,18,0.96) 100%);
  }
  .header {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 960px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 12px 26px;
    border-radius: 999px;
    border: 2px solid ${accent}88;
    background: rgba(15, 23, 42, 0.84);
    font-size: 24px;
    font-weight: 800;
    letter-spacing: 0.14em;
    color: #f8fafc;
    margin-bottom: 36px;
  }
  .pill img {
    width: 38px;
    height: 38px;
    border-radius: 9px;
    object-fit: cover;
  }
  h1 {
    font-size: ${titleSize}px;
    line-height: 1.08;
    font-weight: 800;
    letter-spacing: -0.03em;
    white-space: pre-line;
    text-shadow: 0 10px 30px rgba(0, 0, 0, 0.65);
    margin-bottom: 24px;
  }
  .sub {
    font-size: ${subSize}px;
    line-height: 1.42;
    color: #cbd5e1;
    font-weight: 500;
    max-width: 860px;
    margin: 0 auto;
  }
  .frame-wrap {
    position: relative;
    z-index: 2;
    margin-top: auto;
    margin-bottom: auto;
    width: 100%;
    padding: 20px;
    border-radius: 38px;
    background: linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.04));
    box-shadow: 0 40px 90px rgba(0, 0, 0, 0.78), 0 0 60px ${accent}2a;
  }
  .frame-inner {
    overflow: hidden;
    border-radius: 26px;
    background: #05080f;
    border: 2px solid rgba(255,255,255,0.14);
  }
  .frame-inner img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }
  .footer-brand {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #94a3b8;
    text-transform: uppercase;
  }
  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${accent};
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="bg-art"></div>
    <div class="bg-vignette"></div>
    <div class="header">
      <div class="pill"><img src="http://127.0.0.1:${port}${icon}" alt=""><span>${badge}</span></div>
      <h1>${title}</h1>
      <p class="sub">${sub}</p>
    </div>
    <div class="frame-wrap">
      <div class="frame-inner">
        <img src="http://127.0.0.1:${port}${shot}" alt="">
      </div>
    </div>
    <div class="footer-brand"><span class="dot"></span><span>ELOCKMAN GAME STUDIO</span></div>
  </div>
</body>
</html>`;
}

function startStaticServer() {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.css': 'text/css',
    '.js': 'application/javascript'
  };
  let lastHtml = '';
  const server = http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    if (urlPath === '/__poster.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(lastHtml);
      return;
    }
    const diskPath = path.join(STUDIO_PUBLIC, urlPath);
    if (!fs.existsSync(diskPath) || fs.statSync(diskPath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(diskPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(diskPath).pipe(res);
  });
  return {
    server,
    setHtml(h) { lastHtml = h; }
  };
}

class SimpleCdp {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
  }
  async ready() {
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });
  }
  send(method, params = {}, sessionId = undefined) {
    return new Promise((res, rej) => {
      const id = this.nextId++;
      this.pending.set(id, { res, rej });
      const payload = { id, method, params };
      if (sessionId) payload.sessionId = sessionId;
      this.ws.send(JSON.stringify(payload));
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

async function main() {
  fs.mkdirSync(TEMP_PROFILE, { recursive: true });
  const srv = startStaticServer();
  await new Promise(r => srv.server.listen(0, '127.0.0.1', r));
  const port = srv.server.address().port;

  const debugPort = 9344;
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${TEMP_PROFILE}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    'about:blank'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
      if (r.ok) {
        const j = await r.json();
        if (j.webSocketDebuggerUrl) { wsUrl = j.webSocketDebuggerUrl; break; }
      }
    } catch {}
    await new Promise(r => setTimeout(r, 250));
  }
  if (!wsUrl) throw new Error('Headless Chrome CDP failed to start');

  const cdp = new SimpleCdp(wsUrl);
  await cdp.ready();

  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  await cdp.send('Page.enable', {}, sessionId);

  const sizes = [
    { label: 'play_1080x1920', w: 1080, h: 1920 },
    { label: 'ios67_1290x2796', w: 1290, h: 2796 }
  ];

  let count = 0;
  try {
    for (const game of POSTER_SPECS) {
      for (const lang of ['tr', 'en']) {
        for (const sz of sizes) {
          const outDir = path.join(OUT_ROOT, game.slug, 'posters', lang, sz.label);
          fs.mkdirSync(outDir, { recursive: true });

          await cdp.send('Emulation.setDeviceMetricsOverride', {
            width: sz.w,
            height: sz.h,
            deviceScaleFactor: 1,
            mobile: false
          }, sessionId);

          for (let idx = 0; idx < game.slides.length; idx++) {
            const slide = game.slides[idx];
            const copy = slide[lang];
            srv.setHtml(buildPosterHtml({
              port,
              width: sz.w,
              height: sz.h,
              accent: game.accent,
              bgImage: game.bgImage,
              icon: game.icon,
              badge: copy.badge,
              title: copy.title,
              sub: copy.sub,
              shot: slide.shot
            }));
            await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/__poster.html?t=${Date.now()}` }, sessionId);
            await new Promise(r => setTimeout(r, 320));
            const shotRes = await cdp.send('Page.captureScreenshot', { format: 'png' }, sessionId);
            const outFile = path.join(outDir, `${game.slug}_${lang}_0${idx + 1}.png`);
            fs.writeFileSync(outFile, Buffer.from(shotRes.data, 'base64'));
            count++;
          }
        }
      }
      console.log(`[ASO-POSTERS] Generated 12 posters (TR+EN, Play+iOS6.7) for ${game.slug}`);
    }
  } finally {
    cdp.close();
    chrome.kill('SIGTERM');
    srv.server.close();
  }

  console.log(`ASO_POSTERS_COMPLETE: ${count} posters created.`);
}

main().catch(err => {
  console.error('[ASO-POSTERS ERROR]', err);
  process.exit(1);
});
