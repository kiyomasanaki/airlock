# DEV Community (dev.to)

Lien : https://dev.to/new
Langue : anglais. Article technique : c'est ce que ce public lit, la promotion passe par le
contenu. Image de couverture : `images/en/social-1200x675.png` (dev.to recadre en
1000×420 : le titre de l'image reste lisible). Tags (4 max) : `chrome`, `javascript`,
`opensource`, `a11y`.
Optionnel : poster le même article sur Hashnode ou Medium avec l'URL canonique de dev.to.

---

**Titre**
Redesigning a Chrome extension with no build step: neumorphism, FLIP and 20 live languages

**Sous-titre / description**
Notes from Airlock 3.0: what changed, and the small vanilla JS pieces behind it.

**Article**

Airlock is a Chrome extension for one moment: you're working, an idea arrives, and it feels urgent enough to drop everything. Ctrl+Shift+E opens a small popup, you type the idea, and if you already have a focus you answer one question before the idea can take over: does this go first? Switch, queue or drop. It's designed first for people with ADHD.

Version 3 redesigned the whole interface. The project has a few rules that shaped how: no build step, no dependencies, no server, no telemetry, and "the popup does not grow". Here are the parts that might be useful to someone else.

![Before and after](before-after image)

## 1. A design system in one CSS file

Every page links `css/tokens.css` first. It holds the four themes as custom properties on `[data-theme]` attributes rather than only on `:root`, so a theme swatch can carry a theme of its own:

```css
[data-theme="penombre"] { --surface: #262624; --text: #f1ede6; /* ... */ }
.swatch[data-theme] { background: var(--surface); }
```

A tiny `theme.js` runs first in `<head>`, reads the saved choice and sets `data-theme` before the first paint, so there is no flash of the wrong theme. "Auto" follows `prefers-color-scheme` live.

The "soft raised" look is two shadows, one light and one dark, plus a faint edge. One rule I kept: each colour has one meaning across the extension. Blue is the focus, green is switch, a lighter blue is queue, and drop is neutral grey. Never red: letting an idea go is a legitimate answer, not an error.

Motion is one-shot, and `prefers-reduced-motion` turns all of it off.

## 2. Drag and drop that makes room, in about 30 lines

Reordering the queue uses plain HTML5 drag and drop. In 3.0 the dragged row moves through the list while you drag, and the others glide out of its way. That glide is the FLIP technique (First, Last, Invert, Play) with the Web Animations API:

```js
function flip(change) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { change(); return; }
  const before = new Map();
  for (const [key, row] of rowKeys()) before.set(key, row.getBoundingClientRect().top);
  change();                                   // move the DOM, or re-render
  for (const [key, row] of rowKeys()) {
    const dy = before.get(key) - row.getBoundingClientRect().top;
    if (Math.abs(dy) < 1) continue;
    row.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }],
                { duration: 200, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  }
}
```

Rows are keyed by the text they show, so the same helper works when `render()` rebuilds them from scratch, which is how the arrow keys on the grip get the same animation for free.

One testing trap: Playwright's emulated drag only fires `drop` if there is one more mouse move before `mouse.up()`. Real Chrome keeps sending `dragover` while the mouse rests, so it never shows up for users.

## 3. Twenty languages, switchable without a reload

`chrome.i18n` can't switch language at runtime, so the UI uses its own small engine. Each language is a file of plain data:

```js
airlockAddStrings('fr', {
  "btnQueue": "file d'attente",
  "queueMore": { "one": "Voir 1 de plus dans la vue large", "other": "Voir les {n} autres dans la vue large" }
});
```

Pages load only the active language, and load the new one when it changes; plurals go through `Intl.PluralRules`. Arabic and Urdu switch the page to right to left. A content script and a service worker can't load files later, so a Python script generates, for them, the engine plus only the keys they use, and it refuses any `airlockT()` call whose key isn't a string literal.

## 4. A live demo without a backend

The website runs the real popup in an iframe. A build script copies the extension's files and adds a shim in front of them that stands in for `chrome.storage`, `chrome.runtime` and friends, backed by `localStorage`. Same code, same look, and nothing is ever sent anywhere: https://kiyomasanaki.github.io/airlock/demo.html

## What I didn't add

No account, no sync, no analytics (not even anonymised), no streaks or scores, no notifications. The roadmap has a rule, "no feature added in anticipation": things get added when real use asks for them.

The code is MIT on GitHub: https://github.com/kiyomasanaki/airlock
The extension: https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl

Questions about any of these pieces are welcome in the comments.

---

Note pour la mise en ligne : remplace « ![Before and after](before-after image) » par
l'image `images/en/before-after-1200x675.png` (glisser-déposer dans l'éditeur de dev.to).
