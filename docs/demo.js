// Airlock - demo page: "start again" clears the demo's data (kept in this
// browser's localStorage by docs/demo-shim.js) and reloads the popup.
document.getElementById('demoReset').addEventListener('click', () => {
  try { localStorage.removeItem('airlock_demo'); } catch (e) {}
  document.getElementById('demoFrame').contentWindow.location.reload();
});

// The explanations follow the language of the popup. The popup (same origin,
// js/i18n.js) keeps the language it shows in localStorage under
// airlock_lang_resolved; a change made in the frame reaches this page as a
// `storage` event. DEMO_STRINGS comes from docs/demo-strings.js (generated).
(() => {
  const KEY = 'airlock_lang_resolved';
  const RTL = ['ar', 'ur'];
  const main = document.querySelector('main');
  let shown = 'en';
  function apply(lang) {
    if (!lang || !DEMO_STRINGS[lang] || lang === shown) return;
    shown = lang;
    const s = DEMO_STRINGS[lang];
    for (const el of main.querySelectorAll('[data-d]')) {
      const v = s[el.dataset.d];
      if (v !== undefined) el.innerHTML = v;
    }
    main.lang = lang;
    main.dir = RTL.includes(lang) ? 'rtl' : 'ltr';
  }
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  apply(read());
  window.addEventListener('storage', e => { if (e.key === KEY) apply(e.newValue); });
  // first visit: the frame sets the language once it has loaded
  document.getElementById('demoFrame').addEventListener('load', () => apply(read()));
})();
