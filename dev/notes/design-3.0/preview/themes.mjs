// Airlock 3.0 preview: the four themes, and the theme picker unfolded.
import { chromium } from '/home/brian/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import fs from 'fs';
const ROOT = '/home/brian/www-wsl/_5_github_dev_open_source/airlock';
const EXT = ROOT + '/extension';
const OUT = ROOT + '/dev/notes/design-3.0';
const LOCAL = OUT + '/fonts';
const rd = f => fs.readFileSync(fs.existsSync(`${OUT}/${f}`) ? `${OUT}/${f}` : `${LOCAL}/${f}`, 'utf8');
const FONT = fs.readFileSync(LOCAL + '/inter-latin-cyr-wght.woff2').toString('base64');
const TYPO = rd('typography.css').replace('url("../fonts/inter-latin-cyr-wght.woff2")', `url(data:font/woff2;base64,${FONT})`);
const BASE = rd('neo-preview.css');
const THEMES = [
  { id: 'aurore',   mode: 'light', css: 'theme-aurore.css',  name: 'Aurore',   sub: 'clair',  bg: '#e6e6ef', card: '#e8e8f1', d: '#b5b5c8', l: '#ffffff', acc: '#1466c2', glow: 'rgba(255,160,175,.45)' },
  { id: 'ambre',    mode: 'light', css: 'theme-ambre.css',   name: 'Ambre',    sub: 'clair',  bg: '#ede7de', card: '#efe9e0', d: '#c9bfb1', l: '#fffaf3', acc: '#135fb3', glow: 'rgba(255,175,80,.45)' },
  { id: 'penombre', mode: 'dark',  css: 'warm-graphite.css', name: 'Pénombre', sub: 'sombre', bg: '#1c1a19', card: '#201e1c', d: '#0b0a09', l: '#2f2c29', acc: '#5cb3f2', glow: 'rgba(255,170,90,.16)' },
  { id: 'prune',    mode: 'dark',  css: 'warm-plum.css',     name: 'Prune',    sub: 'sombre', bg: '#1d1922', card: '#221d27', d: '#0c0a0f', l: '#312a37', acc: '#5fb4f4', glow: 'rgba(230,110,200,.22)' },
];
const PICKER_CSS = `
.theme-panel { margin-top: 18px; }
.theme-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; padding: 4px 2px 8px; }
.theme-opt { display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 8px 6px 9px;
  border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--surface); box-shadow: var(--neo-out-sm);
  color: var(--text-2); font-size: 10.5px; line-height: 1.2; text-align: center; }
.theme-opt small { display: block; font-size: 9px; letter-spacing: .12em; text-transform: uppercase; color: var(--text-3); }
.theme-opt[aria-pressed="true"] { box-shadow: var(--neo-in); border-color: var(--brand-line); color: var(--text); font-weight: 700; }
.sw { position: relative; width: 100%; height: 46px; border-radius: 9px; overflow: hidden; }
.sw i { position: absolute; left: 9px; right: 9px; top: 10px; height: 16px; border-radius: 6px; }
.sw b { position: absolute; left: 9px; bottom: 7px; width: 22px; height: 7px; border-radius: 4px; }
.sw u { position: absolute; right: 9px; bottom: 7px; width: 14px; height: 7px; border-radius: 4px; }
#btnTheme[aria-expanded="true"] { box-shadow: var(--neo-in); border-color: var(--brand-line); color: var(--brand); }
`;
const PALETTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg>';
const HERE = process.argv[2];
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(HERE + '/prof-'), {
  executablePath: process.env.CHROME, headless: true, deviceScaleFactor: 2,
  args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker');
const id = new URL(sw.url()).host;
const p = await ctx.newPage();
await p.setViewportSize({ width: 380, height: 600 });
await p.goto(`chrome-extension://${id}/pages/popup.html`);
const F = 'Terminer la maquette du dossier client';
await p.evaluate(({ F }) => new Promise(r => chrome.storage.local.set({
  airlock_lang: 'fr',
  airlock_state: { focus: F, pending: 'Regarder les vols pour Lisbonne',
    queue: ['Répondre au mail de la banque #admin', 'Trouver un kiné près du bureau', 'Relire le bail #admin', 'Commander les cartouches'],
    done: [{ text: 'Appeler le garage', at: Date.now() - 3600e3 }],
    methodologies: { [F]: { steps: [{ text: 'Ouvrir le fichier Figma du client', done: false }, { text: 'Lister les écrans manquants', done: false }] } } },
}, r)), { F });
async function shot(t, picker, file, pending = null) {
  await p.evaluate(({ m, pending }) => { localStorage.setItem('airlock_theme', m);
    return new Promise(r => chrome.storage.local.get('airlock_state', ({ airlock_state: st }) =>
      chrome.storage.local.set({ airlock_state: { ...st, pending } }, r))); }, { m: t.mode, pending });
  await p.setViewportSize({ width: 380, height: 600 });
  await p.reload(); await p.waitForTimeout(700);
  await p.addStyleTag({ content: BASE + rd(t.css) + PICKER_CSS + (process.env.NOTEX ? '' : rd('textures.css')) + TYPO + rd('reveal.css') + rd('controls.css') });
  await p.addStyleTag({ content: '.btn-d.queue.auto::after{animation:none!important;transform:scaleX(.45)!important}' });
  await p.evaluate(({ PALETTE, THEMES, cur, picker }) => {
    const b = document.getElementById('btnTheme'); b.innerHTML = PALETTE; b.title = 'thème';
    if (!picker) return;
    b.setAttribute('aria-expanded', 'true');
    const sec = document.createElement('section'); sec.className = 'theme-panel';
    sec.innerHTML = '<div class="section-title">Thème</div><div class="theme-grid">' + THEMES.map(t =>
      `<button class="theme-opt" aria-pressed="${t.id === cur}"><span class="sw" style="background:radial-gradient(120% 70% at 50% -20%, ${t.glow}, transparent 60%), ${t.bg}; box-shadow: inset 0 0 0 1px rgba(127,127,127,.18)">` +
      `<i style="background:${t.card}; box-shadow: 3px 3px 6px ${t.d}, -2px -2px 5px ${t.l}; border-left: 2px solid ${t.acc}"></i>` +
      `<b style="background:${t.acc}; box-shadow: 0 0 6px ${t.acc}"></b><u style="background:${t.card}; box-shadow: inset 1px 1px 2px ${t.d}, inset -1px -1px 2px ${t.l}"></u></span>` +
      `${t.name}<small>${t.sub}</small></button>`).join('') + '</div>';
    document.querySelector('.footer').after(sec);
  }, { PALETTE, THEMES, cur: t.id, picker });
  await p.waitForTimeout(250);
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  await p.setViewportSize({ width: 380, height: Math.min(h, 1400) });
  await p.screenshot({ path: `${OUT}/${file}`, fullPage: true });
}
if (process.env.MEASURE) {
  await shot(THEMES[3], false, 'measure.png', 'Regarder les vols pour Lisbonne');
  console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.topbar, .focus-bar, .next-step, .capture-row, #input, .btn-capture, .hint, .decision, .btn-d, .section-title, .queue-item, .done-item, .footer')].map(e => { const r = e.getBoundingClientRect(); return [e.className || e.id, Math.round(r.left), Math.round(r.right), Math.round(r.width), Math.round(r.top), Math.round(r.bottom)]; })), null, 0));
} else {
// default state: nothing typed, the decision block stays folded
for (const t of THEMES) await shot(t, false, `theme-${t.id}.png`);
// a capture waiting for its answer: the block is open
for (const t of THEMES) await shot(t, false, `decision-${t.id}.png`, 'Regarder les vols pour Lisbonne');
await shot(THEMES[3], true, 'picker-prune.png');
await shot(THEMES[0], true, 'picker-aurore.png');
}
await ctx.close();
console.log('ok');
