// Airlock - theme for every extension page, applied synchronously from <head>
// before first paint so there is no flash on open. Must be an external file:
// Manifest V3's content security policy blocks inline <script> in extension
// pages. Only Airlock pages change, never Chrome itself.
//
// Four themes: aurore, ambre (light), penombre, prune (dark). The choice lives
// in the extension's own localStorage under `airlock_theme`: 'auto' (the
// default) follows the system, aurore when light, penombre when dark. Values
// from before 3.0 ('light', 'dark') are read as aurore / penombre.
// <html> gets data-theme (the theme id) and data-scheme (light or dark: the
// rules that only care about that read it). Pages already open follow a change
// live through the `storage` event (fired in the other documents only).
const AIRLOCK_THEME_KEY = 'airlock_theme';
const AIRLOCK_THEMES = { aurore: 'light', ambre: 'light', penombre: 'dark', prune: 'dark' };
const AIRLOCK_THEME_LEGACY = { light: 'aurore', dark: 'penombre' };
const airlockDarkQuery = matchMedia('(prefers-color-scheme: dark)');

// The stored choice: 'auto' or a theme id.
function airlockThemeChoice() {
  let t = 'auto';
  try { t = localStorage.getItem(AIRLOCK_THEME_KEY) || 'auto'; } catch (e) {}
  t = AIRLOCK_THEME_LEGACY[t] || t;
  return AIRLOCK_THEMES[t] ? t : 'auto';
}

// The theme actually shown for a choice.
function airlockThemeFor(choice) {
  if (AIRLOCK_THEMES[choice]) return choice;
  return airlockDarkQuery.matches ? 'penombre' : 'aurore';
}

function airlockApplyTheme() {
  const id = airlockThemeFor(airlockThemeChoice());
  const root = document.documentElement;
  root.dataset.theme = id;
  root.dataset.scheme = AIRLOCK_THEMES[id];
}

// Saves a choice ('auto' or a theme id) and applies it to this page.
function airlockSetTheme(choice) {
  try { localStorage.setItem(AIRLOCK_THEME_KEY, AIRLOCK_THEMES[choice] ? choice : 'auto'); } catch (e) {}
  airlockApplyTheme();
}

airlockApplyTheme();
addEventListener('storage', e => { if (e.key === AIRLOCK_THEME_KEY) airlockApplyTheme(); });
airlockDarkQuery.addEventListener('change', () => { if (airlockThemeChoice() === 'auto') airlockApplyTheme(); });
