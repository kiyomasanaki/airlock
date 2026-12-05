# Airlock 3.0 design draft

Implemented in 3.0.0 (`extension/css/tokens.css`, `extension/css/popup.css`,
`extension/js/theme.js`, `extension/pages/themes.html`). This folder keeps the draft and
the preview tooling for reference; `implementation/` holds renders of the real
extension.

Everything needed to rebuild the 3.0 preview lives in this folder.

- `theme-3.0.css`: the whole draft in one sheet (generated, do not edit).
- Sources: `neo-preview.css` (base), `theme-aurore.css`, `theme-ambre.css`,
  `warm-graphite.css` (Pénombre), `warm-plum.css` (Prune), `textures.css`,
  `typography.css`, `reveal.css`, `controls.css`.
- `fonts/inter-latin-cyr-wght.woff2`: Inter cut to Latin + Cyrillic, 75 KB
  (made by `preview/font.py` from `fonts/Inter/` at the repo root).
- `preview/`: scripts that render the real popup with the draft injected.
  They need Playwright (path to the npx copy at the top of each script) and
  its Chromium (`CHROME=~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome`).
  - `python3 preview/build-theme.py`: rebuilds `theme-3.0.css`.
  - `node preview/themes.mjs <tmpdir>`: `theme-*.png`, `picker-*.png`.
  - `node preview/typing.mjs <tmpdir> prune|aurore|...`: records the typing
    animation to `<tmpdir>/typing-<theme>.webm` (encode with ffmpeg).
  - `OUTF=... COLS='file:label|...' node preview/compare.mjs`: side-by-side images.
- Images: `themes-4.png`, `theme-*.png`, `picker-*.png`, `textures-zoom.png`,
  `controles-zoom.png`, `saisie-*.webp`, `contour-capture.webp`.
