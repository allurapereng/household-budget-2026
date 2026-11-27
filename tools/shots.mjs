// shots.mjs — takes the four entry screenshots with Playwright against a
// local static server. Run with:  node tools/shots.mjs
// It starts serve.ts on port 8123, waits for the app, captures each view at
// the size the bounty asks for, and stops the server. Screenshots are real
// renders of the site's own code, never edited or composited.
import { spawn } from 'node:child_process';
import { chromium } from '/tmp/shot-pw/node_modules/playwright-core/index.mjs';

const BUILD = new URL('..', import.meta.url).pathname;
const SHOTS = [
  { file: '1-cover.jpg', url: 'http://127.0.0.1:8123/', width: 1280, height: 720 },
  { file: '2-transactions.jpg', url: 'http://127.0.0.1:8123/#/transaksi', width: 1280, height: 720 },
  { file: '3-budget.jpg', url: 'http://127.0.0.1:8123/#/anggaran', width: 1280, height: 720 },
  { file: '4-phone.jpg', url: 'http://127.0.0.1:8123/', width: 390, height: 844 },
];

const server = spawn('node', ['serve.ts', '--port', '8123'], { cwd: BUILD, stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch('http://127.0.0.1:8123/');
      if (res.ok) return;
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error('server did not come up');
}

try {
  await waitForServer();
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
    args: ['--no-sandbox'],
  });
  for (const shot of SHOTS) {
    const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(shot.url, { waitUntil: 'networkidle' });
    await sleep(700);
    await page.screenshot({ path: `${BUILD}screenshots/${shot.file}`, type: 'jpeg', quality: 82 });
    console.log(`${shot.file}: ${shot.width}x${shot.height}  console errors: ${errors.length}${errors.length ? ' -> ' + errors.join(' | ') : ''}`);
    await page.close();
  }
  await browser.close();
} finally {
  server.kill();
}
console.log('done');
