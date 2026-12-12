// README header video: the real popup (website demo build) inside a 1280x800
// slide, playing capture -> question -> key 2 (queue) -> key 3 (drop).
// Usage: python3 -m http.server 8765 --bind 127.0.0.1 (repo root), then
//        CHROME=<chromium> node readme-video.mjs <outdir>
// Output: <outdir>/frames-<lang>/*.jpg at 12 fps. Turn them into the animated
// .github/readme/[fr/]demo.webp with Pillow (merge identical frames, 83 ms each,
// quality 82): ffmpeg's libwebp_anim leaves blocky ghosts on this dark background.
import { chromium } from '/home/brian/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import fs from 'fs';
import { execFileSync } from 'child_process';

const ROOT = '/home/brian/www-wsl/_5_github_dev_open_source/airlock';
const EXT = ROOT + '/extension';
const BASE = 'http://127.0.0.1:8765/docs/demo/pages/popup.html';
const OUT = process.argv[2];
const b64 = f => fs.readFileSync(f).toString('base64');

const T = {
  en: { locale: 'en-US', pill: '100% local · no account · no telemetry',
    s1: ['Catch the idea.<br><em>Don\'t dive in.</em>', 'One shortcut from any tab, then type.'],
    s2: ['Does this<br><em>go first?</em>', 'Switch, queue or drop. Key 2: it waits in the queue.'],
    s3: ['Not every idea<br><em>deserves a spot.</em>', 'Key 3: let it go. No penalty, no counter.'],
    idea1: 'Look up flights to Lisbon', idea2: 'Reorganise the bookmarks', shift: 'Shift', enter: 'Enter' },
  fr: { locale: 'fr-FR', pill: '100% local · sans compte · sans télémétrie',
    s1: ['Attrape l\'idée.<br><em>Ne plonge pas.</em>', 'Un raccourci depuis n\'importe quel onglet, puis tu tapes.'],
    s2: ['Elle passe<br><em>en premier ?</em>', 'Changer, file ou laisser tomber. Touche 2 : elle attend dans la file.'],
    s3: ['Chaque idée<br><em>n\'a pas sa place.</em>', 'Touche 3 : on la laisse tomber. Sans pénalité, sans compteur.'],
    idea1: 'Vols pour Lisbonne', idea2: 'Réorganiser les favoris', shift: 'Maj', enter: 'Entrée' },
};

const html = d => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url("data:font/woff2;base64,${b64(EXT + '/fonts/inter-latin-cyr-wght.woff2')}"); font-weight: 400 800; }
@font-face { font-family: JBM; src: url("data:font/woff2;base64,${b64(EXT + '/fonts/jetbrains-mono-latin-wght.woff2')}"); font-weight: 100 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1280px; height: 800px; overflow: hidden; position: relative; color: #f3edf3; font-family: Inter, sans-serif;
  background: radial-gradient(90% 70% at 20% -10%, rgba(230,110,200,.16), transparent 60%), radial-gradient(70% 60% at 100% 110%, rgba(95,180,244,.14), transparent 60%), #1d1922; }
.left { position: absolute; left: 100px; top: 50%; transform: translateY(-50%); width: 560px; }
.brand { display: flex; align-items: center; gap: 16px; font-family: JBM; font-size: 20px; font-weight: 800; letter-spacing: .28em; margin-bottom: 44px; }
.brand img { width: 46px; height: 46px; border-radius: 50%; box-shadow: 6px 6px 14px #0c0a0f, -5px -5px 12px #312a37; }
.cap { min-height: 260px; transition: opacity .35s; }
h1 { font-size: 56px; line-height: 1.06; font-weight: 800; letter-spacing: -.035em; margin-bottom: 28px; }
h1 em { font-style: normal; color: #5fb4f4; }
p { font-size: 19px; line-height: 1.6; color: #c6bacb; }
.keys { height: 64px; margin: 12px 0 30px; display: flex; gap: 10px; align-items: center; }
kbd { font-family: JBM; font-size: 22px; font-weight: 600; padding: 10px 18px; border-radius: 12px; background: #221d27; color: #f3edf3;
  box-shadow: 5px 5px 12px #0c0a0f, -4px -4px 10px #312a37; transition: transform .12s, box-shadow .12s, opacity .3s; }
kbd.down { transform: translateY(2px); box-shadow: inset 3px 3px 7px #0c0a0f, inset -3px -3px 7px #312a37; color: #5fb4f4; }
.pill { display: inline-flex; align-items: center; gap: 12px; padding: 10px 16px; border-radius: 12px; background: #221d27; font-family: JBM; font-size: 13.5px; color: #c6bacb;
  box-shadow: 5px 5px 12px #0c0a0f, -4px -4px 10px #312a37; }
.pill::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #3ee38a; box-shadow: 0 0 8px #3ee38a; }
.frame { position: absolute; right: 120px; top: 50%; transform: translateY(-50%) scale(.96); opacity: 0; border-radius: 18px; overflow: hidden;
  box-shadow: 18px 18px 40px #0c0a0f, -12px -12px 30px #312a37, 0 0 0 1px rgba(255,230,250,.08); transition: opacity .35s, transform .35s; }
.frame.on { opacity: 1; transform: translateY(-50%) scale(1); }
.frame iframe { display: block; width: 380px; height: 640px; border: 0; }
</style><body>
<div class="left"><div class="brand"><img src="data:image/png;base64,${b64(EXT + '/icons/icon128.png')}">AIRLOCK</div>
<div class="cap"><h1 id="h"></h1><p id="p"></p><div class="keys" id="k"></div></div><div class="pill">${d.pill}</div></div>
<div class="frame" id="f"><iframe id="pop"></iframe></div>
<script>
window.cap = (h, p) => { const c = document.querySelector('.cap'); c.style.opacity = 0;
  setTimeout(() => { document.getElementById('h').innerHTML = h; document.getElementById('p').innerHTML = p;
    document.getElementById('k').innerHTML = ''; c.style.opacity = 1; }, 350); };
window.keys = list => { document.getElementById('k').innerHTML = list.map(k => '<kbd>' + k + '</kbd>').join(''); };
window.press = () => { const ks = document.querySelectorAll('#k kbd'); ks.forEach(k => k.classList.add('down'));
  setTimeout(() => ks.forEach(k => k.classList.remove('down')), 260); };
</script>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME, headless: true });
for (const lang of ['en', 'fr']) {
  const d = T[lang];
  const ctx = await browser.newContext({ locale: d.locale, colorScheme: 'dark', viewport: { width: 1280, height: 800 },
  });
  // fresh demo data in the visitor's language, Plum theme, popup warmed up
  const setup = await ctx.newPage();
  await setup.goto(BASE);
  await setup.evaluate(() => { localStorage.removeItem('airlock_demo'); localStorage.setItem('airlock_theme', 'prune'); });
  await setup.reload(); await setup.waitForTimeout(800);
  const p = await ctx.newPage();
  await setup.close();
  await p.setContent(html(d));
  await p.evaluate(u => { document.getElementById('pop').src = u; }, BASE);
  // frames straight from the compositor (sharp, unlike the recorded video)
  const frames = [];
  const cdp = await ctx.newCDPSession(p);
  cdp.on('Page.screencastFrame', ev => { frames.push({ t: ev.metadata.timestamp, data: ev.data });
    cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }).catch(() => {}); });
  const f = p.frameLocator('#pop');
  await f.locator('#input').waitFor();
  const w = ms => p.waitForTimeout(ms);
  const input = f.locator('#input');

  // 1. the shortcut opens the airlock, an idea is typed
  await w(400);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: 1280, maxHeight: 800 });
  await p.evaluate(c => cap(...c), d.s1); await w(900);
  await p.evaluate(s => keys(['Ctrl', s, 'E']), d.shift); await w(700);
  await p.evaluate(() => press()); await w(250);
  await p.evaluate(() => document.getElementById('f').classList.add('on')); await w(900);
  await input.focus();
  await input.pressSequentially(d.idea1, { delay: 70 }); await w(900);
  // 2. the question: Enter, then 2 = queue
  await p.evaluate(c => cap(...c), d.s2); await w(700);
  await p.evaluate(e => keys([e]), d.enter); await w(500);
  await p.evaluate(() => press()); await input.press('Enter'); await w(1200);
  await p.evaluate(() => keys(['2'])); await w(600);
  await p.evaluate(() => press()); await p.keyboard.press('2'); await w(2200);
  // 3. another idea, 3 = drop
  await p.evaluate(c => cap(...c), d.s3); await w(700);
  await input.focus();
  await input.pressSequentially(d.idea2, { delay: 70 }); await w(500);
  await p.evaluate(e => keys([e]), d.enter); await w(400);
  await p.evaluate(() => press()); await input.press('Enter'); await w(1100);
  await p.evaluate(() => keys(['3'])); await w(600);
  await p.evaluate(() => press()); await p.keyboard.press('3'); await w(2600);

  await cdp.send('Page.stopScreencast');
  await ctx.close();
  // constant 12 fps: at each tick, the latest frame received
  const dir = `${OUT}/frames-${lang}`;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  const t0 = frames[0].t, t1 = frames[frames.length - 1].t;
  let i = 0, n = 0;
  for (let t = t0; t <= t1; t += 1 / 12) {
    while (i + 1 < frames.length && frames[i + 1].t <= t) i++;
    fs.writeFileSync(`${dir}/${String(n++).padStart(4, '0')}.jpg`, Buffer.from(frames[i].data, 'base64'));
  }
  console.log(lang, frames.length, 'frames ->', n);
}
await browser.close();
