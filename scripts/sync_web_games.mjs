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
  console.log(`[SYNC] ✅ ${g.slug} -> ${destDir}`);
}
console.log('ALL_5_WEB_GAMES_SYNCED');
