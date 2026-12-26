// Airlock 3.0: raw screenshot set for the Chrome Web Store and the READMEs,
// in English and French, rendered by the real extension (Prune theme, plus the
// four themes on the theme slide). Meant to be polished afterwards.
//
// Usage: CHROME=~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome \
//        node dev/notes/design-3.0/preview/screenshots.mjs <tmpdir>
// Output: dev/notes/screenshots-3.0/<lang>/{store,raw,readme}/
import { chromium } from '/home/brian/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import fs from 'fs';
import { execFileSync } from 'child_process';

const ROOT = '/home/brian/www-wsl/_5_github_dev_open_source/airlock';
const EXT = ROOT + '/extension';
const OUT = ROOT + '/dev/notes/screenshots-3.0';
const HERE = process.argv[2];
const THEME = 'prune';

const DATA = {
  en: {
    focus: 'Finish the client file mock-up', step: 'List the three missing screens',
    queue: ['Reply to the bank email #admin', 'Book the dentist #admin', 'Sketch the onboarding flow #client',
      'Renew the domain name #admin', 'Read the API changelog'],
    wideQueue: ['Reply to the bank email #admin', 'Sketch the onboarding flow #client', 'Find a physio near the office',
      'Book the dentist #admin', 'Send the quote to Martin #client', 'Compare phone plans', 'Renew the domain name #admin',
      'Fix the bike brakes', 'Write to Julia about Saturday', 'Read the API changelog', 'Cancel the unused subscription #admin',
      'Plan the team retro', 'Order printer ink', 'Update the CV'],
    done: ['Call the garage', 'Send the March invoice'],
    steps: ['Open the Figma file for the client', 'List the three missing screens', 'Sketch the first screen as a rough draft'],
    idea: 'Look up flights to Lisbon',
    pill: '100% local · no account · no telemetry',
    page: 'A page you are reading',
    slides: {
      capture: ['Catch the idea.<br><em>Don\'t dive in.</em>', '<kbd>Ctrl+Shift+E</kbd> from any tab. Start typing: the question appears at once.'],
      decision: ['Does this<br><em>go first?</em>', 'Switch, queue or drop. Keys 1, 2, 3. No answer within 20 seconds: it waits in the queue.'],
      queue: ['Your queue,<br><em>in your order.</em>', 'Drag an idea by its dots. Group with a #word, one click shows only those.'],
      themes: ['Four themes.<br><em>Light or dark.</em>', 'Aurora, Amber, Dusk, Plum, or follow the system. Only Airlock changes, never your browser.'],
      languages: ['20 languages.<br><em>Switch live.</em>', 'Follows your browser by default. Pick a flag: the popup, the reminder card and the icon change at once.'],
    },
  },
  fr: {
    focus: 'Terminer la maquette du dossier client', step: 'Lister les trois écrans manquants',
    queue: ['Répondre au mail de la banque #admin', 'Prendre rendez-vous chez le dentiste #admin', 'Esquisser le parcours d\'accueil #client',
      'Renouveler le nom de domaine #admin', 'Lire le changelog de l\'API'],
    wideQueue: ['Répondre au mail de la banque #admin', 'Esquisser le parcours d\'accueil #client', 'Trouver un kiné près du bureau',
      'Prendre rendez-vous chez le dentiste #admin', 'Envoyer le devis à Martin #client', 'Comparer les forfaits mobiles',
      'Renouveler le nom de domaine #admin', 'Régler les freins du vélo', 'Écrire à Julia pour samedi', 'Lire le changelog de l\'API',
      'Résilier l\'abonnement inutile #admin', 'Préparer la rétro d\'équipe', 'Commander de l\'encre', 'Mettre à jour le CV'],
    done: ['Appeler le garage', 'Envoyer la facture de mars'],
    steps: ['Ouvrir le fichier Figma du client', 'Lister les trois écrans manquants', 'Esquisser le premier écran au brouillon'],
    idea: 'Vols pour Lisbonne',
    pill: '100% local · sans compte · sans télémétrie',
    page: 'Une page que tu lis',
    slides: {
      capture: ['Attrape l\'idée.<br><em>Ne plonge pas.</em>', '<kbd>Ctrl+Shift+E</kbd> depuis n\'importe quel onglet. Commence à taper : la question apparaît tout de suite.'],
      decision: ['Elle passe<br><em>en premier ?</em>', 'Changer, file ou laisser tomber. Touches 1, 2, 3. Sans réponse en 20 secondes : elle attend dans la file.'],
      queue: ['Ta file,<br><em>dans ton ordre.</em>', 'Glisse une idée par ses points. Range avec un #mot, un clic n\'affiche que celles-là.'],
      themes: ['Quatre thèmes.<br><em>Clair ou sombre.</em>', 'Aurore, Ambre, Pénombre, Prune, ou suivre le système. Seul Airlock change, jamais ton navigateur.'],
      languages: ['20 langues.<br><em>En direct.</em>', 'Suit ton navigateur par défaut. Choisis un drapeau : la popup, la carte de rappel et l\'icône changent d\'un coup.'],
    },
  },
};

// claude.ai is answered locally: the reminder card shows on a stand-in page
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(HERE + '/prof-'), {
  executablePath: process.env.CHROME, headless: true, colorScheme: 'dark', deviceScaleFactor: 2,
  args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker');
const id = new URL(sw.url()).host;
const URL_ = p => `chrome-extension://${id}/pages/${p}`;

async function setState(page, lang, queue, extra = {}) {
  const d = DATA[lang];
  const now = Date.now();
  await page.evaluate(({ d, queue, lang, now, extra }) => new Promise(r => chrome.storage.local.set({
    airlock_lang: lang,
    airlock_card_closed: null,
    airlock_state: Object.assign({
      focus: d.focus, pending: null, queue,
      done: d.done.map((text, i) => ({ text, at: now - (i + 1) * 3600e3 })),
      methodologies: { [d.focus]: { steps: d.steps.map((text, i) => ({ text, done: i === 0 })) } },
    }, extra),
  }, r)), { d, queue, lang, now, extra });
}

async function open(page, url, lang, queue, extra, theme = THEME) {
  await page.goto(url);
  await page.evaluate(t => localStorage.setItem('airlock_theme', t), theme);
  await setState(page, lang, queue, extra);
  await page.reload(); await page.waitForTimeout(700);
}

function dir(lang, kind) {
  const d = `${OUT}/${lang}/${kind}`;
  fs.mkdirSync(d, { recursive: true });
  return d;
}

// a popup state, cut at its real height (the popup tops out at 600 px)
async function popupShot(lang, name, prep, queue, extra = {}) {
  const p = await ctx.newPage();
  await p.setViewportSize({ width: 380, height: 900 });
  await open(p, URL_('popup.html'), lang, queue || DATA[lang].queue, extra);
  await prep(p);
  await p.waitForTimeout(600);
  const h = await p.evaluate(() => Math.ceil(document.body.getBoundingClientRect().height));
  const file = `${dir(lang, 'raw')}/popup-${name}.png`;
  await p.screenshot({ path: file, clip: { x: 0, y: 0, width: 380, height: Math.min(h, 640) } });
  await p.close();
  return { file, h: Math.min(h, 640) };
}

// 1280x800 Store slide: text on the left, the popup (or a page) on the right
async function slide(lang, n, name, img, { wide = false } = {}) {
  const [title, sub] = DATA[lang].slides[name];
  const b64 = fs.readFileSync(img).toString('base64');
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url("data:font/woff2;base64,${fs.readFileSync(EXT + '/fonts/inter-latin-cyr-wght.woff2').toString('base64')}"); font-weight: 400 800; }
@font-face { font-family: JBM; src: url("data:font/woff2;base64,${fs.readFileSync(EXT + '/fonts/jetbrains-mono-latin-wght.woff2').toString('base64')}"); font-weight: 100 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1280px; height: 800px; overflow: hidden; position: relative; color: #f3edf3; font-family: Inter, sans-serif;
  background: radial-gradient(90% 70% at 20% -10%, rgba(230,110,200,.16), transparent 60%), radial-gradient(70% 60% at 100% 110%, rgba(95,180,244,.14), transparent 60%), #1d1922; }
.left { position: absolute; left: 100px; top: 50%; transform: translateY(-50%); width: ${wide ? 400 : 540}px; }
.brand { display: flex; align-items: center; gap: 16px; font-family: JBM; font-size: 20px; font-weight: 800; letter-spacing: .28em; margin-bottom: 44px; }
.brand img { width: 46px; height: 46px; border-radius: 50%; box-shadow: 6px 6px 14px #0c0a0f, -5px -5px 12px #312a37; }
h1 { font-size: ${wide ? 46 : 56}px; line-height: 1.06; font-weight: 800; letter-spacing: -.035em; margin-bottom: 28px; }
h1 em { font-style: normal; color: #5fb4f4; }
p { font-size: 19px; line-height: 1.6; color: #c6bacb; margin-bottom: 36px; }
kbd { font-family: JBM; font-size: 15px; padding: 2px 8px; border-radius: 7px; background: #19161d; box-shadow: inset 2px 2px 5px #0c0a0f, inset -2px -2px 5px #312a37; }
.pill { display: inline-flex; align-items: center; gap: 12px; padding: 10px 16px; border-radius: 12px; background: #221d27; font-family: JBM; font-size: 13.5px; color: #c6bacb;
  box-shadow: 5px 5px 12px #0c0a0f, -4px -4px 10px #312a37; }
.pill::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #3ee38a; box-shadow: 0 0 8px #3ee38a; }
.frame { position: absolute; right: ${wide ? 60 : 120}px; top: 50%; transform: translateY(-50%); border-radius: 18px; overflow: hidden;
  box-shadow: 18px 18px 40px #0c0a0f, -12px -12px 30px #312a37, 0 0 0 1px rgba(255,230,250,.08); }
.frame img { display: block; width: ${wide ? 640 : 380}px; }
</style><body>
<div class="left"><div class="brand"><img src="data:image/png;base64,${fs.readFileSync(EXT + '/icons/icon128.png').toString('base64')}">AIRLOCK</div><h1>${title}</h1><p>${sub}</p><div class="pill">${DATA[lang].pill}</div></div>
<div class="frame"><img src="data:image/png;base64,${b64}"></div>`;
  const p = await ctx.newPage();
  await p.setViewportSize({ width: 1280, height: 800 });
  await p.setContent(html); await p.waitForTimeout(500);
  // deviceScaleFactor 2 renders 2560x1600; the Store wants exactly 1280x800
  await p.screenshot({ path: `${dir(lang, 'store')}/${n}-${name}.png`, scale: 'css' });
  await p.close();
}

// a webp for the README gallery, from a PNG
function webp(src, dest, width) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-vf', `scale=${width}:-1:flags=lanczos`, '-quality', '88', dest]);
}

for (const lang of ['en', 'fr']) {
  const d = DATA[lang];
  const readme = dir(lang, 'readme');

  // 1. typing: the question unfolds at once
  const cap = await popupShot(lang, 'typing', async p => {
    await p.type('#input', d.idea, { delay: 20 });
    await p.waitForTimeout(700);
  }, d.queue.slice(0, 3));
  await slide(lang, 1, 'capture', cap.file);

  // 2. a capture waiting for its answer, the 20 s bar a third full
  const dec = await popupShot(lang, 'decision', async p => {
    await p.type('#input', d.idea); await p.press('#input', 'Enter');
    await p.waitForTimeout(7000);
  }, d.queue.slice(0, 2));
  await slide(lang, 2, 'decision', dec.file);

  // 3. the queue filtered on a tag
  const tags = await popupShot(lang, 'tags', async p => {
    await p.click('#queue .queue-item[data-i="0"] .tag');
    await p.mouse.move(0, 0);
  });
  await slide(lang, 3, 'queue', tags.file);
  webp(tags.file, `${readme}/tags.webp`, 380);

  // 4. the four themes, on the themes page
  const t = await ctx.newPage();
  await t.setViewportSize({ width: 900, height: 900 });
  await open(t, URL_('themes.html'), lang, d.queue);
  const tpath = `${dir(lang, 'raw')}/themes-page.png`;
  await t.screenshot({ path: tpath, fullPage: true });
  const cards = await t.$('#themeCards');
  const cpath = `${dir(lang, 'raw')}/themes-cards.png`;
  await cards.screenshot({ path: cpath });
  await t.close();
  await slide(lang, 4, 'themes', cpath, { wide: true });
  webp(cpath, `${readme}/themes.webp`, 760);

  // 5. languages: the picker unfolded
  const langs = await popupShot(lang, 'languages', async p => {
    await p.click('#btnLang');
    await p.waitForTimeout(300);
    await p.evaluate(() => window.scrollTo(0, 0));
  }, d.queue.slice(0, 2));
  await slide(lang, 5, 'languages', langs.file);
  webp(langs.file, `${readme}/languages.webp`, 380);

  // 6. wide view, the real page full window
  const w = await ctx.newPage();
  await w.setViewportSize({ width: 1280, height: 800 });
  await open(w, URL_('wide.html'), lang, d.wideQueue);
  const wpath = `${dir(lang, 'raw')}/wide-view.png`;
  await w.screenshot({ path: wpath, scale: 'css' });
  fs.copyFileSync(wpath, `${dir(lang, 'store')}/6-wide-view.png`);
  await w.screenshot({ path: `${HERE}/wide2x.png` });
  webp(`${HERE}/wide2x.png`, `${readme}/wide-view.webp`, 1280);
  await w.close();

  // 7. the action plan (steps page)
  const s = await ctx.newPage();
  await s.setViewportSize({ width: 1280, height: 800 });
  await open(s, URL_('methodology.html'), lang, d.queue);
  const spath = `${dir(lang, 'raw')}/steps.png`;
  await s.screenshot({ path: spath });
  webp(spath, `${readme}/steps.webp`, 1280);
  await s.close();

  // 8. the reminder card on a page (claude.ai answered locally)
  await ctx.route('https://claude.ai/**', r => r.fulfill({ contentType: 'text/html',
    body: `<!doctype html><title>Claude</title><body style="margin:0;background:#262624;color:#c2c0b6;font:16px system-ui;padding:80px 120px">
      <h1 style="font-weight:500;color:#e8e6dc">${d.page}</h1><p style="max-width:620px;line-height:1.7">${'Lorem ipsum dolor sit amet, consectetur adipiscing elit. '.repeat(8)}</p></body>` }));
  const c = await ctx.newPage();
  await c.setViewportSize({ width: 1000, height: 560 });
  const helper = await ctx.newPage();
  await helper.goto(URL_('options.html'));
  await setState(helper, lang, d.queue);
  await helper.close();
  await c.goto('https://claude.ai/chat/demo'); await c.waitForTimeout(1500);
  const rpath = `${dir(lang, 'raw')}/reminder.png`;
  await c.screenshot({ path: rpath });
  webp(rpath, `${readme}/reminder.webp`, 1000);
  await c.close();
  await ctx.unroute('https://claude.ai/**');

  // the popup by default (nothing typed): for the README header or the Store
  const def = await popupShot(lang, 'default', async () => {}, d.queue.slice(0, 4));
  webp(def.file, `${readme}/popup.webp`, 380);
  console.log(lang, 'done');
}
await ctx.close();

// 9. README demo: type, the question unfolds, switch (a video turned into webp)
for (const lang of ['en', 'fr']) {
  const d = DATA[lang];
  const vctx = await chromium.launchPersistentContext(fs.mkdtempSync(HERE + '/prof-'), {
    executablePath: process.env.CHROME, headless: true, viewport: { width: 380, height: 560 },
    recordVideo: { dir: HERE + '/video', size: { width: 380, height: 560 } },
    args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`] });
  const vsw = vctx.serviceWorkers()[0] || await vctx.waitForEvent('serviceworker');
  const vid = new URL(vsw.url()).host;
  const setup = await vctx.newPage();
  await setup.goto(`chrome-extension://${vid}/pages/popup.html`);
  await setup.evaluate(t => localStorage.setItem('airlock_theme', t), THEME);
  await setState(setup, lang, d.queue.slice(0, 3));
  const p = await vctx.newPage();
  await setup.close();
  await p.goto(`chrome-extension://${vid}/pages/popup.html`);
  await p.waitForTimeout(1400);
  await p.locator('#input').pressSequentially(d.idea, { delay: 75 });
  await p.waitForTimeout(1600);
  await p.hover('#btnQueue'); await p.waitForTimeout(500);
  await p.click('#btnQueue');
  await p.waitForTimeout(1800);
  const v = p.video();
  await vctx.close();
  const webm = `${HERE}/demo-${lang}.webm`;
  fs.renameSync(await v.path(), webm);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', webm, '-vf', 'fps=20', '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '80',
    `${dir(lang, 'readme')}/demo.webp`]);
  console.log(lang, 'demo done');
}
