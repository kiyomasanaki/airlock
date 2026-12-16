// Airlock 3.0 launch: every promo image, in English and French, composed from
// the real 3.0.1 screenshots (dev/notes/screenshots-3.0/, made by
// dev/notes/design-3.0/preview/screenshots.mjs) and the old 2.x popup (src/).
//
// Usage: CHROME=~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome \
//        node dev/promo-3.0/make-images.mjs
// Output: dev/promo-3.0/images/<lang>/
import { chromium } from '/home/brian/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import fs from 'fs';

const ROOT = '/home/brian/www-wsl/_5_github_dev_open_source/airlock';
const EXT = ROOT + '/extension';
const SHOTS = ROOT + '/dev/notes/screenshots-3.0';
const HERE = ROOT + '/dev/promo-3.0';
const b64 = f => fs.readFileSync(f).toString('base64');
const img = f => `data:image/png;base64,${b64(f)}`;

const T = {
  en: {
    eyebrow: 'Version 3.0',
    title: 'Airlock 3.0.<br><em>A full redesign.</em>',
    sub: 'Four themes, a question that shows up as you type, a queue you drag into order. Still local, still free.',
    pill: '100% local · no account · no telemetry',
    before: 'before (2.x)', after: 'now (3.0)',
    baTitle: 'Same airlock.<br><em>New look.</em>',
    themesTitle: 'Four themes.<br><em>Light or dark.</em>',
    themesSub: 'Aurora, Amber, Dusk, Plum, or follow the system.',
  },
  fr: {
    eyebrow: 'Version 3.0',
    title: 'Airlock 3.0.<br><em>Une refonte complète.</em>',
    sub: 'Quatre thèmes, une question qui arrive dès que tu tapes, une file que tu ranges en glissant. Toujours local, toujours gratuit.',
    pill: '100% local · sans compte · sans télémétrie',
    before: 'avant (2.x)', after: 'maintenant (3.0)',
    baTitle: 'Le même sas.<br><em>Un nouveau look.</em>',
    themesTitle: 'Quatre thèmes.<br><em>Clair ou sombre.</em>',
    themesSub: 'Aurore, Ambre, Pénombre, Prune, ou suivre le système.',
  },
};

const BASE = `
@font-face { font-family: Inter; src: url("data:font/woff2;base64,${b64(EXT + '/fonts/inter-latin-cyr-wght.woff2')}"); font-weight: 400 800; }
@font-face { font-family: JBM; src: url("data:font/woff2;base64,${b64(EXT + '/fonts/jetbrains-mono-latin-wght.woff2')}"); font-weight: 100 800; }
* { margin: 0; box-sizing: border-box; }
body { overflow: hidden; position: relative; color: #f3edf3; font-family: Inter, sans-serif;
  background: radial-gradient(90% 70% at 20% -10%, rgba(230,110,200,.18), transparent 60%),
              radial-gradient(70% 60% at 100% 110%, rgba(95,180,244,.16), transparent 60%), #1d1922; }
.brand { display: flex; align-items: center; gap: 14px; font-family: JBM; font-weight: 800; letter-spacing: .28em; }
.brand img { border-radius: 50%; box-shadow: 6px 6px 14px #0c0a0f, -5px -5px 12px #312a37; }
.eyebrow { font-family: JBM; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: #5fb4f4; }
h1 { font-weight: 800; letter-spacing: -.035em; line-height: 1.06; }
h1 em { font-style: normal; color: #5fb4f4; }
p { color: #c6bacb; line-height: 1.55; }
.pill { display: inline-flex; align-items: center; gap: 10px; border-radius: 12px; background: #221d27; font-family: JBM; color: #c6bacb;
  box-shadow: 5px 5px 12px #0c0a0f, -4px -4px 10px #312a37; }
.pill::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #3ee38a; box-shadow: 0 0 8px #3ee38a; }
.shot { position: absolute; border-radius: 16px; overflow: hidden;
  box-shadow: 18px 18px 40px #0c0a0f, -12px -12px 30px #312a37, 0 0 0 1px rgba(255,230,250,.08); }
.shot img { display: block; }`;

const ICON = img(EXT + '/icons/icon128.png');
const ICON512 = img(EXT + '/icons/icon512.png');
const brand = size => `<div class="brand" style="font-size:${size}px"><img src="${ICON}" style="width:${size * 2.2}px;height:${size * 2.2}px">AIRLOCK</div>`;

// headline on the left, the popup with its question on the right
function hero(d, lang, W, H) {
  const s = H / 675;
  return `<style>${BASE}
body { width: ${W}px; height: ${H}px; }
.left { position: absolute; left: ${80 * s}px; top: 50%; transform: translateY(-50%); width: ${600 * s}px; }
.brand { margin-bottom: ${30 * s}px; } .eyebrow { font-size: ${15 * s}px; margin-bottom: ${12 * s}px; }
h1 { font-size: ${60 * s}px; margin-bottom: ${22 * s}px; } p { font-size: ${19 * s}px; margin-bottom: ${26 * s}px; }
.pill { font-size: ${13 * s}px; padding: ${9 * s}px ${14 * s}px; }
.shot { right: ${90 * s}px; top: ${40 * s}px; } .shot img { width: ${360 * s}px; }</style>
<div class="left">${brand(18 * s)}<div class="eyebrow">${d.eyebrow}</div><h1>${d.title}</h1><p>${d.sub}</p><div class="pill">${d.pill}</div></div>
<div class="shot"><img src="${img(`${SHOTS}/${lang}/raw/popup-decision.png`)}"></div>`;
}

// the 2.x popup next to the 3.0 one
function beforeAfter(d, lang, W, H) {
  return `<style>${BASE}
body { width: ${W}px; height: ${H}px; }
.title { position: absolute; left: 60px; top: 50%; transform: translateY(-50%); width: 350px; }
.title .pill { white-space: nowrap; }
.brand { margin-bottom: 26px; } h1 { font-size: 46px; margin-bottom: 20px; }
.col { position: absolute; top: 34px; text-align: center; }
.col .lab { font-family: JBM; font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: #9b8fa0; margin-bottom: 10px; }
.col.now .lab { color: #5fb4f4; }
.col .shot { position: relative; } .col img { width: 300px; height: auto; } .col.old img { filter: saturate(.85); }
.arrow { position: absolute; left: 768px; top: 330px; font-size: 34px; color: #5fb4f4; }</style>
<div class="title">${brand(16)}<h1>${d.baTitle}</h1><div class="pill" style="font-size:11px;padding:8px 11px">${d.pill}</div></div>
<div class="col old" style="left:440px"><div class="lab">${d.before}</div><div class="shot"><img src="${img(`${HERE}/src/old-2x-popup-${lang}.png`)}"></div></div>
<div class="arrow">→</div>
<div class="col now" style="left:820px"><div class="lab">${d.after}</div><div class="shot"><img src="${img(`${SHOTS}/${lang}/raw/popup-default.png`)}"></div></div>`;
}

// the four themes
function themes(d, lang, W, H) {
  return `<style>${BASE}
body { width: ${W}px; height: ${H}px; }
.left { position: absolute; left: 80px; top: 50%; transform: translateY(-50%); width: 420px; }
.brand { margin-bottom: 30px; } h1 { font-size: 54px; margin-bottom: 20px; } p { font-size: 19px; margin-bottom: 26px; }
.pill { font-size: 13px; padding: 9px 14px; }
.cards { position: absolute; right: 70px; top: 50%; transform: translateY(-50%); width: 600px; border-radius: 16px; }</style>
<div class="left">${brand(18)}<h1>${d.themesTitle}</h1><p>${d.themesSub}</p><div class="pill">${d.pill}</div></div>
<img class="cards" src="${img(`${SHOTS}/${lang}/raw/themes-cards.png`)}">`;
}

// a 1280x800 Store slide on a 1270x760 Product Hunt frame
function phSlide(file, W, H) {
  return `<style>${BASE} body { width: ${W}px; height: ${H}px; display: grid; place-items: center; }
img { width: ${Math.round(H * 1.6)}px; height: ${H}px; display: block; }</style><img src="${img(file)}">`;
}

const browser = await chromium.launch({ executablePath: process.env.CHROME, headless: true });
const page = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();
async function shot(html, W, H, out) {
  await page.setViewportSize({ width: W, height: H });
  await page.setContent(`<!doctype html><meta charset="utf-8">${html}`);
  await page.waitForTimeout(250);
  await page.screenshot({ path: out });
}

for (const lang of ['en', 'fr']) {
  const d = T[lang], o = `${HERE}/images/${lang}`;
  fs.mkdirSync(o, { recursive: true });
  await shot(hero(d, lang, 1200, 675), 1200, 675, `${o}/social-1200x675.png`);
  await shot(hero(d, lang, 1200, 627), 1200, 627, `${o}/linkedin-1200x627.png`);
  await shot(beforeAfter(d, lang, 1200, 675), 1200, 675, `${o}/before-after-1200x675.png`);
  await shot(themes(d, lang, 1200, 675), 1200, 675, `${o}/themes-1200x675.png`);
  // Product Hunt gallery: the hero first, then the five Store slides
  await shot(hero(d, lang, 1270, 760), 1270, 760, `${o}/ph-gallery-1-1270x760.png`);
  const slides = ['1-capture', '2-decision', '3-queue', '4-themes', '5-languages'];
  for (let i = 0; i < slides.length; i++)
    await shot(phSlide(`${SHOTS}/${lang}/store/${slides[i]}.png`, 1270, 760), 1270, 760, `${o}/ph-gallery-${i + 2}-1270x760.png`);
}
// Product Hunt thumbnail (language-neutral): the icon on the brand background
await shot(`<style>${BASE} body { width: 240px; height: 240px; display: grid; place-items: center; }
img { width: 168px; height: 168px; border-radius: 50%; box-shadow: 8px 8px 18px #0c0a0f, -6px -6px 14px #312a37; }</style>
<img src="${ICON512}">`, 240, 240, `${HERE}/images/ph-thumbnail-240.png`);
await browser.close();
console.log('images done');
