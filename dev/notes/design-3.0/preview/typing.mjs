// Airlock 3.0 preview: the decision block unfolding on the first typed letter (video).
import { chromium } from '/home/brian/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import fs from 'fs';
const ROOT = '/home/brian/www-wsl/_5_github_dev_open_source/airlock';
const EXT = ROOT + '/extension', OUT = ROOT + '/dev/notes/design-3.0', HERE = process.argv[2], LOCAL = OUT + '/fonts';
const rd = f => fs.readFileSync(fs.existsSync(`${OUT}/${f}`) ? `${OUT}/${f}` : `${LOCAL}/${f}`, 'utf8');
const FONT = fs.readFileSync(LOCAL + '/inter-latin-cyr-wght.woff2').toString('base64');
const THEME = process.argv[3] || 'prune';
const T = { prune: ['dark', 'warm-plum.css'], penombre: ['dark', 'warm-graphite.css'], aurore: ['light', 'theme-aurore.css'], ambre: ['light', 'theme-ambre.css'] }[THEME];
const CSS = rd('neo-preview.css') + rd(T[1]) + rd('textures.css')
  + rd('typography.css').replace('url("../fonts/inter-latin-cyr-wght.woff2")', `url(data:font/woff2;base64,${FONT})`)
  + rd('reveal.css') + rd('controls.css') + '.btn-d.queue.auto::after{display:none}';
const W = 380, H = 760;
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(HERE + '/prof-'), {
  executablePath: process.env.CHROME, headless: true, viewport: { width: W, height: H },
  recordVideo: { dir: HERE + '/video', size: { width: W, height: H } },
  args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker');
const id = new URL(sw.url()).host;
const setup = await ctx.newPage();
await setup.goto(`chrome-extension://${id}/pages/popup.html`);
const F = 'Terminer la maquette du dossier client';
await setup.evaluate(({ F, mode }) => { localStorage.setItem('airlock_theme', mode); return new Promise(r => chrome.storage.local.set({
  airlock_lang: 'fr',
  airlock_state: { focus: F, pending: null,
    queue: ['Répondre au mail de la banque #admin', 'Trouver un kiné près du bureau', 'Relire le bail #admin'],
    done: [], methodologies: { [F]: { steps: [{ text: 'Ouvrir le fichier Figma du client', done: false }] } } },
}, r)); }, { F, mode: T[0] });
const p = await ctx.newPage();
await setup.close();
await p.goto(`chrome-extension://${id}/pages/popup.html`);
await p.waitForTimeout(600);
await p.addStyleTag({ content: CSS });
// preview-only stand-in for the popup.js change: unfold while the field holds text
await p.evaluate(() => {
  const inp = document.getElementById('input'), dec = document.getElementById('decision'), q = document.getElementById('decisionQ');
  const focus = document.getElementById('focusText').textContent;
  inp.addEventListener('input', () => {
    const v = inp.value.trim();
    if (v && !dec.classList.contains('visible')) {
      q.innerHTML = '<b></b><span class="sub"></span>';
      q.querySelector('b').textContent = `"${v}"`;
      q.querySelector('.sub').textContent = `ça passe devant "${focus}" ?`;
    }
    dec.classList.toggle('typing', !!v);
  });
});
await p.waitForTimeout(1300);
await p.locator('#input').pressSequentially('Regarder les vols pour Lisbonne', { delay: 70 });
await p.waitForTimeout(1600);
for (let i = 0; i < 31; i++) await p.keyboard.press('Backspace', { delay: 18 });
await p.waitForTimeout(1300);
const v = p.video();
await ctx.close();
fs.renameSync(await v.path(), `${HERE}/typing-${THEME}.webm`);
console.log('ok');
