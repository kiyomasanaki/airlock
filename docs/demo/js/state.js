// Airlock - shared state helpers.
//
// Loaded before its own script by every surface (popup, options, methodology,
// content script, service worker via importScripts). Plain globals on purpose:
// no modules, no build step.
//
// Shape of `airlock_state`:
//   focus:         string | null
//   queue:         string[]
//   done:          { text: string, at: number|null }[]   (older versions: string[])
//   pending:       string | null    captured impulse still waiting for a decision
//   methodologies: { [impulseText]: { steps: { text, done }[], generatedAt?, updatedAt? } }

const AIRLOCK_KEY = 'airlock_state';
const AIRLOCK_DONE_MAX = 1000;      // full history lives on the Options page
// "Ne plus afficher" on the unbound-shortcut warning (Options page). Kept apart
// from airlock_state: a UI preference, not user data, so never exported.
const AIRLOCK_SHORTCUT_DISMISSED_KEY = 'shortcutWarningDismissed';
// Reminder card closed with ×: { focus } it was closed for (null on the no-focus
// card). Hidden on every tab while that focus stays; the service worker drops the
// key when the focus changes. UI state as well, never exported.
const AIRLOCK_CARD_CLOSED_KEY = 'airlock_card_closed';
// Support form, on the GitHub Pages site: the author's address is never in the
// extension. The page opens in the interface language, with the version for
// the diagnostics line (nothing else is passed).
const AIRLOCK_SUPPORT_URL = 'https://kiyomasanaki.github.io/airlock/support.html';

function airlockOpenSupport() {
  const q = new URLSearchParams({ lang: typeof airlockLang === 'string' ? airlockLang : 'en',
    v: chrome.runtime.getManifest().version });
  chrome.tabs.create({ url: `${AIRLOCK_SUPPORT_URL}?${q}` });
}

// Tags are plain #words in the text: no extra field, nothing new in storage,
// export and import unchanged. A tag needs at least one letter ("#1" is not
// one); letters, digits, combining marks, "_" and "-" from any script.
const AIRLOCK_TAG_RE = /(^|\s)#([\p{L}\p{N}\p{M}_-]+)/gu;

function airlockTagKey(tag) {
  return tag.toLocaleLowerCase();
}

// [{ text } | { tag }] pieces, in order, to render a text with its tags.
function airlockTagParts(text) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(AIRLOCK_TAG_RE)) {
    if (!/\p{L}/u.test(m[2])) continue;
    const start = m.index + m[1].length;
    if (start > last) parts.push({ text: text.slice(last, start) });
    parts.push({ tag: m[2] });
    last = start + 1 + m[2].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

function airlockHasTag(text, key) {
  return airlockTagParts(text).some(p => p.tag && airlockTagKey(p.tag) === key);
}

function airlockBlank() {
  return { focus: null, queue: [], done: [], pending: null, methodologies: {} };
}

// Accepts any stored or imported shape and returns a well-formed state.
// Never throws: a corrupted field falls back to its empty value.
function airlockNormalize(raw) {
  const s = Object.assign(airlockBlank(), raw && typeof raw === 'object' ? raw : {});

  if (typeof s.focus !== 'string' || !s.focus.trim()) s.focus = null;
  if (typeof s.pending !== 'string' || !s.pending.trim()) s.pending = null;
  s.queue = Array.isArray(s.queue) ? s.queue.filter(x => typeof x === 'string' && x.trim()) : [];

  s.done = (Array.isArray(s.done) ? s.done : [])
    .map(d => typeof d === 'string' ? { text: d, at: null } : d)
    .filter(d => d && typeof d.text === 'string')
    .map(d => ({ text: d.text, at: typeof d.at === 'number' ? d.at : null }))
    .slice(-AIRLOCK_DONE_MAX);

  // Steps of an impulse that no longer exists anywhere (deleted from the queue,
  // dropped, aged out of the history) are unreachable from every page: drop them.
  const known = new Set([s.focus, s.pending, ...s.queue, ...s.done.map(d => d.text)]);
  const m = s.methodologies;
  s.methodologies = {};
  if (m && typeof m === 'object' && !Array.isArray(m)) {
    Object.keys(m).forEach(k => {
      if (!known.has(k)) return;
      const v = m[k];
      if (!v || !Array.isArray(v.steps)) return;
      const steps = v.steps
        .filter(st => st && typeof st.text === 'string' && st.text.trim())
        .map(st => ({ text: st.text, done: !!st.done }));
      if (!steps.length) return;
      const out = { steps };
      if (typeof v.generatedAt === 'number') out.generatedAt = v.generatedAt;
      if (typeof v.updatedAt === 'number') out.updatedAt = v.updatedAt;
      s.methodologies[k] = out;
    });
  }
  return s;
}

// First unticked step of an impulse's methodology, or null.
function airlockNextStep(state, text) {
  const m = text && state.methodologies && state.methodologies[text];
  if (!m || !Array.isArray(m.steps)) return null;
  const step = m.steps.find(st => !st.done);
  return step ? step.text : null;
}

// Read-modify-write on fresh storage, so two open surfaces never overwrite
// each other's changes with a stale copy.
function airlockMutate(fn, cb) {
  chrome.storage.local.get([AIRLOCK_KEY], r => {
    const s = airlockNormalize(r[AIRLOCK_KEY]);
    fn(s);
    chrome.storage.local.set({ [AIRLOCK_KEY]: s }, () => cb && cb(s));
  });
}

// Shortcut the manifest asks for on this platform (it has a Mac-specific key).
function airlockSuggestedShortcut() {
  try {
    const sk = chrome.runtime.getManifest().commands._execute_action.suggested_key;
    const mac = /Mac/i.test(navigator.platform || navigator.userAgent);
    return (mac && sk.mac) || sk.default || '';
  } catch (e) { return ''; }
}

// Opens the browser's keyboard-shortcut settings for extensions. Firefox has
// an API for it (no chrome:// page there); Chrome, Edge and Opera accept the
// chrome://extensions/shortcuts address.
function airlockOpenShortcutSettings() {
  if (chrome.commands && chrome.commands.openShortcutSettings) {
    chrome.commands.openShortcutSettings();
  } else {
    chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
  }
}

// Shortcut actually bound to the popup, or '' when Chrome left it unassigned
// (the suggested key is skipped if the browser or another extension holds it).
// Never hardcode it in UI text: the user can change it at any time.
// Content scripts have no chrome.commands, so they ask the service worker.
function airlockShortcut(cb) {
  if (chrome.commands) {
    chrome.commands.getAll(cmds => {
      const c = cmds.find(x => x.name === '_execute_action');
      cb((c && c.shortcut) || '');
    });
  } else {
    chrome.runtime.sendMessage({ type: 'airlock_shortcut' }, r => {
      void chrome.runtime.lastError;
      cb((r && r.shortcut) || '');
    });
  }
}
