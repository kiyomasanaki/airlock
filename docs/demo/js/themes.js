// Airlock - theme page: the four themes side by side, each painted with its
// own tokens (a small popup drawn in CSS), plus "follow the system". The choice
// goes through js/theme.js (airlockSetTheme): every open Airlock page follows.
const $ = id => document.getElementById(id);
const NAMES = { aurore: 'themeAurore', ambre: 'themeAmbre', penombre: 'themePenombre', prune: 'themePrune' };
const DESCS = { aurore: 'themeAuroreDesc', ambre: 'themeAmbreDesc', penombre: 'themePenombreDesc', prune: 'themePruneDesc' };

// A miniature of the popup: top bar, focus card, capture field, the three
// answers, two queued ideas. Decorative: the card's text says what it is.
const MOCK = `
  <span class="m-top"><i></i><b></b><i></i></span>
  <span class="m-focus"><b></b><i></i><i class="short"></i></span>
  <span class="m-capture"><i></i><b></b></span>
  <span class="m-btn m-switch"></span>
  <span class="m-btn m-queue"></span>
  <span class="m-btn m-drop"></span>
  <span class="m-row"><i></i></span>
  <span class="m-row"><i class="short"></i></span>`;

function render() {
  const choice = airlockThemeChoice();
  const shown = airlockThemeFor(choice);
  const wrap = $('themeCards');
  wrap.innerHTML = '';
  for (const [id, scheme] of Object.entries(AIRLOCK_THEMES)) {
    const b = document.createElement('button');
    b.className = 'theme-card card';
    b.dataset.theme = id;
    b.setAttribute('aria-pressed', String(choice === id));
    b.innerHTML = `<span class="mock" data-theme="${id}" data-scheme="${scheme}" aria-hidden="true">${MOCK}</span>
      <span class="tc-head"><span class="tc-name"></span><span class="tc-kind"></span><span class="tc-on"></span></span>
      <span class="tc-desc"></span>`;
    b.querySelector('.tc-name').textContent = airlockT(NAMES[id]);
    b.querySelector('.tc-kind').textContent = airlockT(scheme === 'dark' ? 'themeDark' : 'themeLight');
    b.querySelector('.tc-on').textContent = id === shown ? airlockT('themesCurrent') : '';
    b.querySelector('.tc-desc').textContent = airlockT(DESCS[id]);
    wrap.appendChild(b);
  }
  $('themeAuto').setAttribute('aria-pressed', String(choice === 'auto'));
}

$('themeCards').addEventListener('click', e => {
  const b = e.target.closest('.theme-card');
  if (!b) return;
  airlockSetTheme(b.dataset.theme);
  render();
});
$('themeAuto').onclick = () => {
  airlockSetTheme(airlockThemeChoice() === 'auto' ? document.documentElement.dataset.theme : 'auto');
  render();
};
// changed from the popup, or the system switched while on "follow the system"
addEventListener('storage', e => { if (e.key === AIRLOCK_THEME_KEY) render(); });
airlockDarkQuery.addEventListener('change', render);

render();
airlockI18nInit(render);
