import { chromium } from '/home/brian/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
const D = '/home/brian/www-wsl/_5_github_dev_open_source/airlock/dev/notes/design-3.0';
import fs from "fs";
const b = await chromium.launch({ executablePath: process.env.CHROME });
const p = await b.newPage({ viewport: { width: 1730, height: 600 } });
const col = (f, t) => `<figure><figcaption>${t}</figcaption><img src="data:image/png;base64,${fs.readFileSync(D + "/" + f).toString("base64")}"></figure>`;
await p.setContent(`<style>body{margin:0;padding:28px;background:#0e1014;display:flex;gap:28px;font:600 15px ui-monospace,monospace;color:#b0bac8}
figure{margin:0}figcaption{margin:0 0 12px 4px;letter-spacing:.12em;text-transform:uppercase}img{width:380px;border-radius:14px;display:block}</style>
${(process.env.COLS||'before-dark.png:2.3 actuel (sombre)|popup-dark.png:3.0 néo (sombre)|popup-light.png:3.0 néo (clair)').split('|').map(x=>{const [f,t]=x.split(':');return col(f,t)}).join('')}`);
await p.waitForTimeout(400);
await p.screenshot({ path: D + '/' + (process.env.OUTF || 'compare.png'), fullPage: true });
await b.close(); console.log('ok');
