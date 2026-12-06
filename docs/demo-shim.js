// Airlock - demo on the website: a stand-in for the chrome.* APIs, so the
// extension's own pages (copied to docs/demo/ by docs/build.py) run in an
// ordinary browser tab. Loaded first, before js/theme.js.
//
// Everything stays in this browser: chrome.storage.local lives in the site's
// localStorage under one key, nothing is ever sent anywhere. What only the real
// extension can do (the shortcut, the reminder card on other sites, the
// service worker, Claude generation) is simply absent.
//
// AIRLOCK_DEMO_MANIFEST (version, shortcut) comes from docs/demo/demo-env.js,
// written by docs/build.py from extension/manifest.json.

const AIRLOCK_DEMO = true;

(() => {
  const KEY = 'airlock_demo';
  const ROOT = new URL('../', location.href);          // pages live in demo/pages/

  // first visit: a focus, a few queued ideas, one done today, in the visitor's language
  const SEED = {
    en: { focus: 'Finish the client file mock-up', queue: ['Reply to the bank email #admin', 'Book the dentist #admin',
      'Sketch the onboarding flow #client', 'Read the API changelog'], done: 'Call the garage',
      steps: ['Open the Figma file for the client', 'List the three missing screens'] },
    fr: { focus: 'Terminer la maquette du dossier client', queue: ['Répondre au mail de la banque #admin',
      'Prendre rendez-vous chez le dentiste #admin', 'Esquisser le parcours d\'accueil #client', 'Lire le changelog de l\'API'],
      done: 'Appeler le garage', steps: ['Ouvrir le fichier Figma du client', 'Lister les trois écrans manquants'] },
  };
  function seed() {
    const d = /^fr\b/i.test(navigator.language || '') ? SEED.fr : SEED.en;
    return { airlock_state: { focus: d.focus, pending: null, queue: d.queue,
      done: [{ text: d.done, at: Date.now() - 3600e3 }],
      methodologies: { [d.focus]: { steps: d.steps.map(text => ({ text, done: false })) } } } };
  }

  function read() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') return v; } catch (e) {}
    const s = seed();
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    return s;
  }
  let store = read();
  const listeners = [];
  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

  function fire(changes) {
    if (!Object.keys(changes).length) return;
    // like Chrome: asynchronous, and also in the page that wrote
    setTimeout(() => { for (const fn of listeners.slice()) fn(clone(changes), 'local'); });
  }
  function write(next) {
    const changes = {};
    for (const k of new Set([...Object.keys(store), ...Object.keys(next)])) {
      const a = JSON.stringify(store[k]), b = JSON.stringify(next[k]);
      if (a !== b) changes[k] = { oldValue: clone(store[k]), newValue: clone(next[k]) };
    }
    store = next;
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
    fire(changes);
  }
  // another demo tab or frame wrote: same event as in the extension
  addEventListener('storage', e => {
    if (e.key !== KEY) return;
    const before = store;
    store = read();
    const changes = {};
    for (const k of new Set([...Object.keys(before), ...Object.keys(store)])) {
      if (JSON.stringify(before[k]) !== JSON.stringify(store[k])) changes[k] = { oldValue: clone(before[k]), newValue: clone(store[k]) };
    }
    fire(changes);
  });

  const done = (cb, value) => { if (cb) setTimeout(() => cb(value)); return Promise.resolve(value); };
  const local = {
    get(keys, cb) {
      let out = {};
      if (keys == null) out = clone(store);
      else if (typeof keys === 'string') { if (keys in store) out[keys] = clone(store[keys]); }
      else if (Array.isArray(keys)) { for (const k of keys) if (k in store) out[k] = clone(store[k]); }
      else for (const [k, def] of Object.entries(keys)) out[k] = k in store ? clone(store[k]) : def;
      return done(cb, out);
    },
    set(items, cb) { write(Object.assign({}, store, clone(items))); return done(cb); },
    remove(keys, cb) {
      const next = Object.assign({}, store);
      for (const k of [].concat(keys)) delete next[k];
      write(next);
      return done(cb);
    },
    clear(cb) { write({}); return done(cb); },
  };

  const M = (typeof AIRLOCK_DEMO_MANIFEST !== 'undefined' && AIRLOCK_DEMO_MANIFEST) || { version: '', commands: {} };
  const mac = /Mac/i.test(navigator.platform || navigator.userAgent);
  const key = (((M.commands || {})._execute_action || {}).suggested_key) || {};
  const port = () => ({ name: 'demo', postMessage() {}, disconnect() {}, onDisconnect: { addListener() {} }, onMessage: { addListener() {} } });

  const api = {
    storage: { local, onChanged: { addListener: fn => listeners.push(fn), removeListener: fn => {
      const i = listeners.indexOf(fn); if (i !== -1) listeners.splice(i, 1); } } },
    runtime: {
      id: 'demo',
      lastError: undefined,
      getURL: p => new URL(p, ROOT).href,
      getManifest: () => clone(M),
      connect: port,
      getContexts: () => Promise.resolve([]),
      sendMessage: (msg, cb) => done(cb, undefined),
      sendNativeMessage: (host, msg, cb) => done(cb, undefined),
      onMessage: { addListener() {} },
    },
    // extension pages open in a new tab; anything else (support page) too
    tabs: { create: ({ url }) => { window.open(url, '_blank', 'noopener'); return Promise.resolve({}); },
      update: () => Promise.resolve({}) },
    windows: { update: () => Promise.resolve({}) },
    commands: { getAll: cb => done(cb, [{ name: '_execute_action', shortcut: (mac && key.mac) || key.default || '' }]) },
    permissions: { request: (p, cb) => done(cb, false), contains: (p, cb) => done(cb, false), remove: (p, cb) => done(cb, false) },
  };
  try { window.chrome = Object.assign(window.chrome || {}, api); }
  catch (e) { window.chrome = api; }

  // in the frame the page is shorter than the 600 px window: paint the rest too
  const style = document.createElement('style');
  style.textContent = 'html { background: var(--bg); }';
  document.head.appendChild(style);

  // the demo page's "start again" button
  window.airlockDemoReset = () => { try { localStorage.removeItem(KEY); } catch (e) {} store = read(); };
})();
