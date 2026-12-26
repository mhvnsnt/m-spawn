// Capture ~60s in-engine gameplay per Spawn game via local spawn preview + Playwright video.
// Owner plain yes Dec 26 12:32 CST. No burned labels. Muse Fringe.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/hatch/.cache/spawnco-client/browser/playwright-1.64.1/node_modules/playwright/index.mjs';

const ROOT = '/home/hatch/workspace/spawn-gameplay-capture-dec26';
const token = JSON.parse(fs.readFileSync(process.env.HOME + '/.config/spawn-agent/token.json', 'utf8')).token;
const EXE = process.env.HOME + '/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';

const GAMES = [
  { slug: 'breakbones', clone: 'clones/breakbones-hall-of-meat', secs: 62,
    acts: [ ['wait',6], ['key','Space'], ['wait',8], ['key','Space'], ['wait',10], ['key','KeyA'], ['wait',6], ['key','KeyD'], ['wait',10], ['key','Space'], ['wait',12] ] },
  { slug: 'top-rope', clone: 'clones/top-rope-broken-architect', secs: 62,
    acts: [ ['wait',6], ['click',640,500], ['wait',4], ['key','Enter'], ['wait',5], ['hold','KeyW',3], ['key','KeyJ'], ['wait',3], ['key','KeyK'], ['wait',3], ['hold','KeyD',3], ['key','KeyJ'], ['wait',4], ['key','Space'], ['wait',6], ['hold','KeyW',3], ['key','KeyL'], ['wait',8] ] },
  { slug: 'cape-jones', clone: 'clones/cape-jones', secs: 62,
    acts: [ ['wait',6], ['key','KeyP'], ['wait',4], ['key','KeyP'], ['hold','KeyD',4], ['key','Space'], ['wait',6], ['key','KeyC'], ['wait',3], ['key','Space'], ['wait',8], ['hold','KeyD',4], ['key','Space'], ['wait',8], ['key','KeyH'], ['wait',8] ] },
  { slug: 'dream-girl', clone: 'clones/game-4', secs: 62,
    acts: [ ['wait',6], ['key','KeyV'], ['wait',20], ['key','Escape'], ['wait',3], ['key','KeyM'], ['wait',3], ['key','KeyN'], ['wait',3], ['type','dear diary'], ['wait',4], ['key','Enter'], ['wait',6], ['key','KeyM'], ['wait',8] ] },
  { slug: 'game-2', clone: 'clones/game-2', secs: 32,
    acts: [ ['wait',6], ['hold','KeyW',5], ['hold','KeyD',4], ['hold','KeyW',5], ['key','Space'], ['wait',6] ] },
  { slug: 'den', clone: 'clones/bannon', secs: 42,
    acts: [ ['wait',6], ['hold','KeyW',5], ['hold','KeyD',4], ['hold','KeyW',5], ['hold','KeyA',4], ['hold','KeyW',5], ['wait',6] ] },
];

function previewUrl(cloneDir) {
  return new Promise((resolve, reject) => {
    const p = spawn('bun', [path.join(ROOT, 'node_modules/spawnco-client/loader/spawn.mjs'), 'preview'],
      { cwd: path.join(ROOT, cloneDir), env: { ...process.env, SPAWN_TOKEN: token } });
    let buf = '';
    const to = setTimeout(() => reject(new Error('preview timeout: ' + buf.slice(-400))), 120000);
    p.stdout.on('data', d => { buf += d; const m = buf.match(/http:\/\/127\.0\.0\.1:\d+\/[0-9a-f-]+/); if (m) { clearTimeout(to); resolve({ url: m[0], proc: p }); } });
    p.stderr.on('data', d => { buf += d; });
    p.on('exit', c => { clearTimeout(to); reject(new Error('preview exit ' + c + ': ' + buf.slice(-400))); });
  });
}

async function capture(game) {
  const outDir = path.join(ROOT, game.slug, 'video');
  fs.mkdirSync(outDir, { recursive: true });
  const { url, proc } = await previewUrl(game.clone);
  console.log(game.slug, 'preview', url);
  const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--enable-unsafe-webgpu','--use-angle=vulkan','--enable-features=Vulkan','--disable-vulkan-surface','--use-vulkan=swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 640, height: 360 },
    recordVideo: { dir: outDir, size: { width: 640, height: 360 } } });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') console.log(game.slug, 'console-error', m.text().slice(0, 200)); });
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  const drew = await page.waitForFunction(() => window.__core && window.__core.edges && window.__core.edges.drew, null, { timeout: 120000 }).then(()=>true).catch(()=>false);
  console.log(game.slug, 'drew', drew);
  await page.screenshot({ path: path.join(ROOT, game.slug, 'screenshots', 'capture-start.png') }).catch(()=>{});
  const t0 = Date.now();
  for (const a of game.acts) {
    try {
      if (a[0] === 'wait') await page.waitForTimeout(a[1] * 1000);
      else if (a[0] === 'key') await page.keyboard.press(a[1]);
      else if (a[0] === 'hold') { await page.keyboard.down(a[1]); await page.waitForTimeout(a[2] * 1000); await page.keyboard.up(a[1]); }
      else if (a[0] === 'click') await page.mouse.click(a[1], a[2]);
      else if (a[0] === 'type') await page.keyboard.type(a[1], { delay: 120 });
    } catch (e) { console.log(game.slug, 'act fail', a[0], String(e).slice(0, 120)); }
  }
  const remain = game.secs * 1000 - (Date.now() - t0);
  if (remain > 0) await page.waitForTimeout(remain);
  await page.screenshot({ path: path.join(ROOT, game.slug, 'screenshots', 'capture-end.png') }).catch(() => {});
  const vid = page.video();
  await ctx.close();
  const vp = vid ? await vid.path() : null;
  await browser.close();
  proc.kill('SIGTERM');
  console.log(game.slug, 'video', vp);
  return vp;
}

const only = process.argv[2];
for (const g of GAMES) {
  if (only && g.slug !== only) continue;
  try { await capture(g); } catch (e) { console.log(g.slug, 'FAILED', String(e).slice(0, 500)); }
}
console.log('done');
