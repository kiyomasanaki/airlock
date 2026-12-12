// Airlock extension - popup logic
//
// Every mutation is saved immediately, including a capture still waiting for its
// switch/queue/drop answer (`pending`): the popup closes as soon as it loses
// focus, and an impulse typed then lost is exactly what Airlock exists to prevent.
// Left unanswered (20 s, or the popup closed), it goes to the queue.
// The same script drives the popup and the wide view (pages/wide.html): every
// popup-only behaviour checks this flag.
const WIDE = document.body.dataset.view === 'wide';
const POPUP_QUEUE_MAX = 10;          // past that, the rest is in the wide view

// Closing the window is only ever right for the popup: the wide view is a tab
// the user opened on purpose. Any future close goes through here.
function airlockClosePopup() {
  if (!WIDE) window.close();
}
const UNDO_MS = 8000;
// An unanswered capture goes to the queue after this long: parking it is the
// answer that loses nothing and changes nothing. Only an answer stops the count.
const AUTO_QUEUE_MS = 20000;

let state = airlockBlank();
let loaded = false;          // a capture typed before the first read is replayed after it
let captureWaiting = false;
const ownWrites = [];         // serialized states we wrote, oldest first, to recognise their echo
let lastSaved = null;         // serialized state as last read or written
let undoSnapshot = null;
let undoTimer = null;
let shortcut = '';            // the one Chrome really bound, read at startup
let autoQueueTimer = null;
let autoQueueFor = null;      // the pending capture the timer runs for
let tagFilter = null;          // tag key the queue is filtered on (this page only)
let editing = null;           // { kind: 'focus'|'queue', i, text, input } while a text is edited

const $ = id => document.getElementById(id);

// ─── theme picker ───────────────────────────────────────────────────────

// Theme is applied synchronously in <head> (js/theme.js) to avoid a flash.
// Four themes, or "follow the system"; the choice lives in the extension's own
// storage: only Airlock pages change, never Chrome itself. The panel unfolds
// at the bottom like the language one; the round button at the top and the
// footer entry both open it. A new theme grows as a circle from the clicked
// tile until it covers the whole window (once, no loop).
const THEME_IDS = Object.keys(AIRLOCK_THEMES);
const THEME_NAME_KEYS = { aurore: 'themeAurore', ambre: 'themeAmbre', penombre: 'themePenombre', prune: 'themePrune' };

function renderThemePicker() {
  const choice = airlockThemeChoice();
  const grid = $('themeGrid');
  grid.innerHTML = '';
  for (const id of THEME_IDS) {
    const b = document.createElement('button');
    b.className = 'theme-opt';
    b.dataset.theme = id;
    b.setAttribute('aria-pressed', String(id === choice));
    b.tabIndex = id === (choice === 'auto' ? airlockThemeFor('auto') : choice) ? 0 : -1;
    b.innerHTML = `<span class="sw" data-theme="${id}" data-scheme="${AIRLOCK_THEMES[id]}"><i></i><b></b><u></u></span><span></span><small></small>`;
    b.querySelector('span:not(.sw)').textContent = airlockT(THEME_NAME_KEYS[id]);
    b.querySelector('small').textContent = airlockT(AIRLOCK_THEMES[id] === 'dark' ? 'themeDark' : 'themeLight');
    grid.appendChild(b);
  }
  $('themeAuto').setAttribute('aria-pressed', String(choice === 'auto'));
}

function toggleThemePanel(open) {
  const panel = $('themePanel');
  panel.hidden = !open;
  for (const id of ['btnTheme', 'btnThemeMenu']) $(id).setAttribute('aria-expanded', String(open));
  if (!open) return;
  if (!$('langPanel').hidden) toggleLangPanel(false);
  renderThemePicker();
  if (!WIDE) {
    panel.style.maxHeight = '';
    const top = panel.getBoundingClientRect().top + window.scrollY;
    panel.style.maxHeight = Math.max(160, POPUP_MAX_H - top - 16) + 'px';
  }
  panel.scrollIntoView({ block: 'nearest' });
  const current = $('themeGrid').querySelector('[tabindex="0"]');
  if (current) current.focus();
}

// Applies a choice, the new look growing as a circle from `from`.
function pickTheme(choice, from) {
  const root = document.documentElement;
  const apply = () => { airlockSetTheme(choice); renderThemePicker(); };
  const before = root.dataset.theme;
  // no circle inside a frame (the website demo): view transitions there can
  // take the whole page down in Chrome
  if (airlockThemeFor(choice) === before || !document.startViewTransition || window.top !== window
      || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply();
    return;
  }
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' });
  }).catch(() => {});
}

$('btnTheme').onclick = () => toggleThemePanel($('themePanel').hidden);
$('btnThemeMenu').onclick = () => toggleThemePanel($('themePanel').hidden);
$('themeGrid').addEventListener('click', e => {
  const b = e.target.closest('.theme-opt');
  if (b) pickTheme(b.dataset.theme, b);
});
$('themeAuto').onclick = e => pickTheme(airlockThemeChoice() === 'auto' ? document.documentElement.dataset.theme : 'auto', e.currentTarget);
$('themePageLink').onclick = () => chrome.tabs.create({ url: chrome.runtime.getURL('pages/themes.html') });
// another page (the themes page, another popup) changed it
addEventListener('storage', e => { if (e.key === AIRLOCK_THEME_KEY && !$('themePanel').hidden) renderThemePicker(); });

$('themeGrid').addEventListener('keydown', e => {
  const items = [...$('themeGrid').querySelectorAll('.theme-opt')];
  const i = items.indexOf(document.activeElement);
  if (i === -1) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    toggleThemePanel(false);
    $('btnTheme').focus();
    return;
  }
  const back = airlockIsRtl() ? 1 : -1;
  const step = { ArrowLeft: back, ArrowRight: -back, Home: -i, End: items.length - 1 - i }[e.key];
  if (step === undefined) return;
  e.preventDefault();
  const next = items[Math.min(items.length - 1, Math.max(0, i + step))];
  items[i].tabIndex = -1;
  next.tabIndex = 0;
  next.focus();
});

// ─── language picker ────────────────────────────────────────────────────

// A grid of flags with the native name under each (four languages share the
// Indian flag), unfolding below the popup. The choice is stored like the
// Options page does: every surface follows through chrome.storage.onChanged.
const POPUP_MAX_H = 600;

function renderLangPicker() {
  const meta = AIRLOCK_LANG_META[airlockLang];
  $('langFlag').src = `../icons/flags/${meta.flag}.svg`;
  $('btnLang').setAttribute('aria-label', airlockT('langBtnAria', { name: meta.native }));
  $('btnLang').title = meta.native;

  const grid = $('langGrid');
  grid.innerHTML = '';
  for (const [code, m] of Object.entries(AIRLOCK_LANG_META)) {
    const b = document.createElement('button');
    b.className = 'lang-opt';
    b.dataset.lang = code;
    b.lang = code;
    b.setAttribute('aria-pressed', String(code === airlockLang));
    b.tabIndex = code === airlockLang ? 0 : -1;      // one tab stop, arrows inside
    b.innerHTML = `<img src="../icons/flags/${m.flag}.svg" alt=""><span></span>`;
    b.querySelector('span').textContent = m.native;
    grid.appendChild(b);
  }
}

function toggleLangPanel(open) {
  const panel = $('langPanel');
  panel.hidden = !open;
  $('btnLang').setAttribute('aria-expanded', String(open));
  if (!open) return;
  if (!$('themePanel').hidden) toggleThemePanel(false);
  if (!WIDE) {
    // whatever is left of the 600 px once the rest of the popup is laid out
    panel.style.maxHeight = '';
    const top = panel.getBoundingClientRect().top + window.scrollY;
    panel.style.maxHeight = Math.max(160, POPUP_MAX_H - top - 16) + 'px';
  }
  panel.scrollIntoView({ block: 'nearest' });
  const current = $('langGrid').querySelector('[aria-pressed="true"]');
  if (current) current.focus();
}

$('btnLang').onclick = () => toggleLangPanel($('langPanel').hidden);

$('langGrid').addEventListener('click', e => {
  const b = e.target.closest('.lang-opt');
  if (!b) return;
  chrome.storage.local.set({ [AIRLOCK_LANG_KEY]: b.dataset.lang });
  toggleLangPanel(false);
  $('btnLang').focus();
});

$('langGrid').addEventListener('keydown', e => {
  const items = [...$('langGrid').querySelectorAll('.lang-opt')];
  const i = items.indexOf(document.activeElement);
  if (i === -1) return;
  const cols = getComputedStyle($('langGrid')).gridTemplateColumns.split(' ').length;
  const back = airlockIsRtl() ? 1 : -1;            // arrows follow the reading direction
  const step = { ArrowLeft: back, ArrowRight: -back, ArrowUp: -cols, ArrowDown: cols,
    Home: -i, End: items.length - 1 - i }[e.key];
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    toggleLangPanel(false);
    $('btnLang').focus();
    return;
  }
  if (step === undefined) return;
  e.preventDefault();
  const next = items[Math.min(items.length - 1, Math.max(0, i + step))];
  items[i].tabIndex = -1;
  next.tabIndex = 0;
  next.focus();
});

function load() {
  chrome.storage.local.get([AIRLOCK_KEY], r => {
    state = airlockNormalize(r[AIRLOCK_KEY]);
    lastSaved = JSON.stringify(state);
    loaded = true;
    render();
    if (captureWaiting) { captureWaiting = false; capture(); }
  });
}

// Content scripts and the service worker pick the change up through
// chrome.storage.onChanged: no message passing needed.
function save() {
  state = airlockNormalize(state);
  const json = JSON.stringify(state);
  // Chrome fires no onChanged for an unchanged value: that echo would never
  // come and its entry would wait forever.
  if (json === lastSaved) return;
  lastSaved = json;
  ownWrites.push(json);
  chrome.storage.local.set({ [AIRLOCK_KEY]: state });
}

// Another surface (methodology tab, options import) changed the data while the
// popup was open: adopt it so the next save doesn't write a stale copy back.
// The echo of our own writes is ignored: it can arrive after a newer local
// change (Enter then "2" in quick succession) and would roll it back.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes[AIRLOCK_KEY]) return;
  const incoming = airlockNormalize(changes[AIRLOCK_KEY].newValue);
  const json = JSON.stringify(incoming);
  // echoes arrive in write order: older entries still listed were superseded
  const i = ownWrites.indexOf(json);
  if (i !== -1) { ownWrites.splice(0, i + 1); return; }
  state = incoming;
  lastSaved = json;
  render();
});

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function render() {
  flushEdit();
  // Focus bar
  const dot = $('dot'), ft = $('focusText'), ns = $('nextStep');
  if (state.focus) {
    dot.className = 'dot';
    ft.className = 'focus-text';
    renderTagged(ft, state.focus);
  } else {
    dot.className = 'dot idle';
    ft.className = 'focus-text empty';
    ft.textContent = airlockT('focusEmpty');
  }
  $('btnDone').disabled = !state.focus;
  $('btnEditFocus').hidden = !state.focus;

  const next = airlockNextStep(state, state.focus);
  if (next) {
    ns.innerHTML = '<b></b> <span></span>';
    ns.querySelector('b').textContent = airlockT('nextStepLabel');
    ns.querySelector('span').textContent = next;
    ns.hidden = false;
  } else {
    ns.hidden = true;
  }

  // Decision (restored while another popup or wide view still holds it)
  if (state.pending) {
    // the focus can be gone meanwhile (marked done, changed from another page)
    $('decisionQ').innerHTML = '<b></b><br><span class="sub"></span>';
    $('decisionQ').querySelector('b').textContent = `"${state.pending}"`;
    $('decisionQ').querySelector('.sub').textContent = state.focus
      ? airlockT('decisionAhead', { focus: state.focus })
      : airlockT('decisionNoFocus');
    $('decision').classList.add('visible');
    $('hint').textContent = airlockT('hintDecision');
  } else {
    $('decision').classList.remove('visible');
    $('hint').textContent = shortcut
      ? airlockT('hintEnterShortcut', { shortcut })
      : airlockT('hintEnter');
  }
  syncTyping();

  // Queue
  const q = $('queue');
  // a filter on a tag no queued idea carries any more is dropped
  if (tagFilter && !state.queue.some(t => airlockHasTag(t, tagFilter))) tagFilter = null;
  const entries = visibleQueue();
  renderTagFilter(entries.length);
  if (state.queue.length === 0) {
    q.innerHTML = '<div class="empty"></div>';
    q.firstChild.textContent = airlockT('queueEmptyPopup');
  } else {
    q.innerHTML = '';
    const shown = WIDE ? entries : entries.slice(0, POPUP_QUEUE_MAX);
    shown.forEach(({ text: item, i }) => {
      const div = document.createElement('div');
      div.className = 'queue-item' + (i === 0 ? ' top' : '');
      div.dataset.i = i;
      div.innerHTML = `
        <button class="qgrip" data-i="${i}" title="${airlockT('dragHandle')}" aria-label="${airlockT('dragHandle')}"></button>
        <span class="qnum">${i+1}</span>
        <span class="qtext"></span>
        <div class="qbtns">
          <button class="btn-x go" data-act="focus" data-i="${i}" title="${airlockT('toFocus')}" aria-label="${airlockT('toFocus')}">→</button>
          <button class="btn-x" data-act="edit" data-i="${i}" title="${airlockT('edit')}" aria-label="${airlockT('edit')}">${PEN_SVG}</button>
          <button class="btn-x danger" data-act="del" data-i="${i}" title="${airlockT('remove')}" aria-label="${airlockT('remove')}">×</button>
        </div>`;
      renderTagged(div.querySelector('.qtext'), item);
      q.appendChild(div);
    });
  }

  const hiddenCount = entries.length - POPUP_QUEUE_MAX;
  $('queueMore').hidden = WIDE || hiddenCount <= 0;
  if (hiddenCount > 0) $('queueMore').textContent = airlockT('queueMore', hiddenCount);

  // Done today (the full history is on the Options page)
  const ds = $('doneSection'), dl = $('done');
  const since = startOfToday();
  const today = state.done.filter(d => d.at && d.at >= since);
  if (today.length === 0) {
    ds.style.display = 'none';
  } else {
    ds.style.display = 'block';
    dl.innerHTML = '';
    (WIDE ? today : today.slice(-5)).reverse().forEach(d => {
      const div = document.createElement('div');
      div.className = 'done-item';
      div.innerHTML = '<span class="check">✓</span><span></span>';
      div.querySelector('span:last-child').textContent = d.text;
      dl.appendChild(div);
    });
  }

  syncAutoQueue();
}

// ─── undo ───────────────────────────────────────────────────────────────

// A misclick must never cost an idea: every removal can be reverted for a few
// seconds, without a confirmation dialog in the way.
function withUndo(message, mutate) {
  undoSnapshot = JSON.stringify(state);
  mutate();
  save(); render();

  $('toastText').textContent = message;
  $('toast').className = 'toast visible';
  clearTimeout(undoTimer);
  undoTimer = setTimeout(hideToast, UNDO_MS);
}

function hideToast() {
  $('toast').className = 'toast';
  undoSnapshot = null;
}

function undo() {
  if (!undoSnapshot) return;
  state = airlockNormalize(JSON.parse(undoSnapshot));
  hideToast();
  save(); render();
}

// ─── actions ────────────────────────────────────────────────────────────

function capture() {
  if (!loaded) { captureWaiting = true; return; }
  const val = $('input').value.trim();
  if (!val) return;
  $('input').value = '';

  if (!state.focus) {
    state.focus = val;
    save(); render();
    return;
  }

  // A previous capture still unanswered: park it in the queue rather than lose it.
  if (state.pending) state.queue.push(state.pending);

  state.pending = val;
  save(); render();
  // Focus stays in the (now empty) field: 1/2/3 answer from there. Moving it to
  // a decision button would let the Enter that just captured "click" it.
}

// Switch makes the new idea the focus at once, no question asked: a finished
// focus is marked done (✓) before, an unfinished one goes back to the front.
function decide(kind) {
  // answered while still typing (the block unfolds on the first letter):
  // the typed text is captured first, then answered
  if (!state.pending && isTyping()) {
    state.pending = $('input').value.trim();
    $('input').value = '';
  }
  if (!state.pending) return;
  const val = state.pending;
  state.pending = null;
  if (kind === 'switch') {
    if (state.focus) state.queue.unshift(state.focus);
    state.focus = val;
  } else if (kind === 'queue') {
    state.queue.push(val);
  } else if (kind === 'drop') {
    // drop is a legitimate answer: no counter, no trace, only a safety net for misclicks
    state.pending = val;
    withUndo(airlockT('toastDropped'), () => { state.pending = null; });
    $('input').focus();
    return;
  }
  save(); render();
  $('input').focus();
}

function markDone() {
  if (!state.focus) return;
  const finished = state.focus;
  withUndo(airlockT('toastDone', { text: finished }), () => {
    state.done.push({ text: finished, at: Date.now() });
    if (state.done.length > AIRLOCK_DONE_MAX) state.done = state.done.slice(-AIRLOCK_DONE_MAX);
    state.focus = state.queue.shift() || null;
  });
}

// A queued idea becomes the focus, the old focus goes back to the front.
function promote(item) {
  const i = state.queue.indexOf(item);
  if (i === -1) return;
  state.queue.splice(i, 1);
  if (state.focus) state.queue.unshift(state.focus);
  state.focus = item;
  save(); render();
}

// ─── decision while typing ──────────────────────────────────────────────

// With a focus running and nothing waiting, the decision block unfolds on the
// first typed letter and asks about the text being typed; emptying the field
// folds it back. Enter then 1 / 2 / 3 work as before; a click answers at once.
function isTyping() {
  return loaded && !!state.focus && !state.pending && $('input').value.trim() !== '';
}

function syncTyping() {
  const typing = isTyping();
  $('decision').classList.toggle('typing', typing);
  if (!typing) return;
  const q = $('decisionQ');
  if (!q.querySelector('b')) q.innerHTML = '<b></b><br><span class="sub"></span>';
  q.querySelector('b').textContent = `"${$('input').value.trim()}"`;
  q.querySelector('.sub').textContent = airlockT('decisionAhead', { focus: state.focus });
}

$('input').addEventListener('input', syncTyping);

// ─── auto-queue ─────────────────────────────────────────────────────────

// Only with a focus running: without one, the capture is the first idea and
// becomes the focus.
function autoQueueWanted() {
  return !!state.pending && !!state.focus;
}

function stopAutoQueue() {
  clearTimeout(autoQueueTimer);
  autoQueueTimer = null;
  autoQueueFor = null;
  $('btnQueue').classList.remove('auto');
}

// Restarts the countdown and the fill on the queue button from zero.
function startAutoQueue() {
  stopAutoQueue();
  autoQueueFor = state.pending;
  const btn = $('btnQueue');
  void btn.offsetWidth;                        // restart the one-shot animation
  btn.style.setProperty('--auto-queue-ms', AUTO_QUEUE_MS + 'ms');
  btn.classList.add('auto');
  autoQueueTimer = setTimeout(() => {
    autoQueueTimer = null;
    if (autoQueueWanted() && state.pending === autoQueueFor) {
      decide('queue');
    } else {
      stopAutoQueue();
    }
  }, AUTO_QUEUE_MS);
}

function syncAutoQueue() {
  if (!autoQueueWanted()) stopAutoQueue();
  else if (state.pending !== autoQueueFor) startAutoQueue();
}

// Closing the popup without answering parks the capture too, but a closed page
// runs no timer: the service worker does it when the last port goes. It drops
// the ports when it restarts, hence the reconnect.
function connectDecider() {
  chrome.runtime.connect({ name: 'airlock_decider' }).onDisconnect.addListener(connectDecider);
}
connectDecider();

// ─── tags ───────────────────────────────────────────────────────────────

// The queue as shown: every idea, or only those carrying the filtered tag.
// `i` stays the index in state.queue, so the numbers and actions are the real ones.
function visibleQueue() {
  const all = state.queue.map((text, i) => ({ text, i }));
  return tagFilter ? all.filter(e => airlockHasTag(e.text, tagFilter)) : all;
}

// Text with each #tag as a small button that filters the queue on it.
function renderTagged(el, text) {
  el.replaceChildren();
  for (const part of airlockTagParts(text)) {
    if (part.text) { el.append(part.text); continue; }
    const b = document.createElement('button');
    const key = airlockTagKey(part.tag);
    b.className = 'tag' + (key === tagFilter ? ' on' : '');
    b.dataset.tag = key;
    b.textContent = '#' + part.tag;
    b.title = airlockT('tagFilterAria', { tag: '#' + part.tag });
    b.setAttribute('aria-pressed', String(key === tagFilter));
    el.append(b);
  }
}

function renderTagFilter(count) {
  $('tagFilter').hidden = !tagFilter;
  if (tagFilter) $('tagFilterText').textContent = airlockT('tagFilter', { tag: '#' + tagFilter, n: count });
}

function setTagFilter(key) {
  tagFilter = key === tagFilter ? null : key;
  render();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button.tag');
  if (!b || editing) return;
  e.preventDefault();
  setTagFilter(b.dataset.tag);
});
$('tagFilterClear').onclick = () => setTagFilter(null);

// ─── edit ───────────────────────────────────────────────────────────────

const PEN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"/></svg>';

// The focus or a queued idea turns into a field in place: Enter or leaving the
// field saves, Esc cancels. An emptied field changes nothing (delete is ×).
function startEdit(kind, i) {
  flushEdit();
  const text = kind === 'focus' ? state.focus : state.queue[i];
  const host = kind === 'focus' ? $('focusText') : $('queue').querySelector(`.queue-item[data-i="${i}"] .qtext`);
  if (text == null || !host) return;
  const input = document.createElement('input');
  input.className = 'edit-input';
  input.value = text;
  input.maxLength = 500;
  input.setAttribute('aria-label', airlockT('edit'));
  host.replaceChildren(input);
  editing = { kind, i, text, input };
  input.focus();
  input.select();
  input.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Enter') { e.preventDefault(); endEdit(true); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); endEdit(false); }
  });
  input.addEventListener('blur', () => { if (editing && editing.input === input) endEdit(true); });
}

function endEdit(keep) {
  const ed = editing;
  if (!ed) return;
  editing = null;
  if (keep && applyEdit(ed)) save();
  render();
  if (ed.kind === 'focus') $('input').focus();
}

// Called by render(): a re-render (change from another page, auto-queue) must
// not throw away what is being typed.
function flushEdit() {
  const ed = editing;
  if (!ed) return;
  editing = null;
  if (applyEdit(ed)) save();
}

// The steps follow the renamed idea, unless the old text is still in use.
function applyEdit(ed) {
  const v = ed.input.value.trim();
  const current = ed.kind === 'focus' ? state.focus : state.queue[ed.i];
  if (!v || v === ed.text || current !== ed.text) return false;
  if (ed.kind === 'focus') state.focus = v; else state.queue[ed.i] = v;
  const m = state.methodologies;
  const stillUsed = state.focus === ed.text || state.pending === ed.text || state.queue.includes(ed.text);
  if (m[ed.text] && !m[v]) {
    m[v] = m[ed.text];
    if (!stillUsed) delete m[ed.text];
  }
  return true;
}

$('btnEditFocus').onclick = () => startEdit('focus');
$('btnEditFocus').addEventListener('mousedown', e => { if (editing) e.preventDefault(); });

// ─── event handlers ─────────────────────────────────────────────────────

$('btnAdd').onclick = capture;
$('input').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); capture(); }
});

$('btnGo').onclick = () => decide('switch');
$('btnQueue').onclick = () => decide('queue');
$('btnDrop').onclick = () => decide('drop');
$('btnDone').onclick = markDone;
$('btnUndo').onclick = undo;

// Keyboard-first: the whole capture → decide loop works without the mouse.
document.addEventListener('keydown', e => {
  // in the wide view, a key typed in any other field is just text
  if (WIDE && e.target !== $('input') && e.target.matches('input, textarea, select, [contenteditable]')) return;
  if (e.target.classList && e.target.classList.contains('edit-input')) return;
  const typing = e.target === $('input') && $('input').value !== '';
  if (state.pending && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const kind = { '1': 'switch', '2': 'queue', '3': 'drop' }[e.key];
    if (kind) { e.preventDefault(); decide(kind); return; }
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && undoSnapshot && !typing) {
    e.preventDefault();
    undo();
  }
});

$('queue').addEventListener('click', e => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const i = parseInt(btn.dataset.i, 10);
  const act = btn.dataset.act;
  if (!(i >= 0 && i < state.queue.length)) return;
  if (act === 'del') {
    const item = state.queue[i];
    withUndo(airlockT('toastRemoved', { text: item }), () => { state.queue.splice(i, 1); });
    return;
  }
  if (act === 'focus') {
    promote(state.queue[i]);
    return;
  } else if (act === 'edit') {
    startEdit('queue', i);
    return;
  }
  save(); render();
});

// ─── reorder: drag the grip, or arrows on it ────────────────────────────

// Moves queue[from] to just before queue[to] (or after, when `after`). The
// indexes are the real ones in state.queue, also when a tag filter hides some.
function moveIdea(from, to, after) {
  if (from === to) return false;
  const [moved] = state.queue.splice(from, 1);
  let j = to > from ? to - 1 : to;
  if (after) j += 1;
  state.queue.splice(j, 0, moved);
  return true;
}

// Rows glide to their new place (FLIP): note where each row is, change the
// DOM, then play each row from its old spot to the new one. Rows are matched
// by the text they show (and rank among equal texts), so it also works across
// render(), which rebuilds them.
const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)');
function rowKeys() {
  const seen = {};
  return [...$('queue').querySelectorAll('.queue-item')].map(r => {
    // the text shown, not state.queue: the state may already hold the new order
    const t = (r.querySelector('.qtext') || r).textContent;
    const k = t + '\u0000' + (seen[t] = (seen[t] || 0) + 1);
    return [k, r];
  });
}
function flip(change) {
  if (REDUCED_MOTION.matches) { change(); return; }
  const before = new Map();
  for (const [k, r] of rowKeys()) before.set(k, r.getBoundingClientRect().top);
  change();
  for (const [k, r] of rowKeys()) {
    if (!before.has(k)) continue;
    const dy = before.get(k) - r.getBoundingClientRect().top;
    if (Math.abs(dy) < 1) continue;
    r.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }],
      { duration: 200, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  }
}

// The row is draggable only while its grip is held: text stays selectable.
// While it is dragged, the row itself moves through the list (the others make
// room for it); the drop then saves the order shown.
let dragFrom = null, dragRow = null, dropped = false;
$('queue').addEventListener('pointerdown', e => {
  const g = e.target.closest('.qgrip');
  if (g && !editing) g.closest('.queue-item').draggable = true;
});
$('queue').addEventListener('dragstart', e => {
  const row = e.target.closest('.queue-item');
  if (!row || !row.draggable) return;
  dragFrom = parseInt(row.dataset.i, 10);
  dragRow = row;
  dropped = false;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', state.queue[dragFrom] || '');
  // after the browser took its drag image of the full row
  requestAnimationFrame(() => row.classList.add('dragging'));
});
$('queue').addEventListener('dragover', e => {
  if (dragFrom === null) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const row = e.target.closest('.queue-item');
  if (!row || row === dragRow || row.getAnimations().length) return;
  // (a row still gliding is skipped above, so its box is its resting place)
  const r = row.getBoundingClientRect();
  const ref = e.clientY > r.top + r.height / 2 ? row.nextElementSibling : row;
  if (ref === dragRow || ref === dragRow.nextElementSibling && ref !== null) return;
  if (ref === null && dragRow === row.parentNode.lastElementChild) return;
  flip(() => row.parentNode.insertBefore(dragRow, ref));
});
$('queue').addEventListener('drop', e => {
  if (dragFrom === null) return;
  e.preventDefault();
  dropped = true;
  // the order shown: dragRow sits before its next row, or after the last one
  const next = dragRow.nextElementSibling, prev = dragRow.previousElementSibling;
  const moved = next ? moveIdea(dragFrom, parseInt(next.dataset.i, 10), false)
    : prev ? moveIdea(dragFrom, parseInt(prev.dataset.i, 10), true) : false;
  dragFrom = null; dragRow = null;
  if (moved) save();
  render();
});
$('queue').addEventListener('dragend', () => {
  const row = dragRow;
  dragFrom = null; dragRow = null;
  if (row) row.classList.remove('dragging');
  // cancelled (Esc, dropped outside): the rows glide back
  if (!dropped) flip(render);
  for (const r of $('queue').querySelectorAll('.queue-item')) r.draggable = false;
});

// Keyboard: ↑ / ↓ on a grip move the idea one place among the ones shown,
// and the keyboard focus follows it.
$('queue').addEventListener('keydown', e => {
  const g = e.target.closest('.qgrip');
  if (!g || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
  e.preventDefault();
  const i = parseInt(g.dataset.i, 10);
  const shown = visibleQueue().map(x => x.i);
  const p = shown.indexOf(i);
  const j = shown[p + (e.key === 'ArrowUp' ? -1 : 1)];
  if (j === undefined) return;
  const moved = state.queue[i];
  if (!moveIdea(i, j, e.key === 'ArrowDown')) return;
  save(); flip(render);
  const k = state.queue.indexOf(moved);
  const next = $('queue').querySelector(`.qgrip[data-i="${k}"]`);
  if (next) next.focus();
});

// Opens the step-breakdown view in a tab, on the current focus if there is one
$('btnMethod').onclick = () => {
  const url = state.focus
    ? `pages/methodology.html?impulse=${encodeURIComponent(state.focus)}`
    : 'pages/methodology.html';
  chrome.tabs.create({ url: chrome.runtime.getURL(url) });
};

// One wide view at most: an open one is brought to the front. getContexts
// needs no "tabs" permission, unlike tabs.query on a URL.
async function openWide() {
  const url = chrome.runtime.getURL('pages/wide.html');
  const [ctx] = await chrome.runtime.getContexts({ contextTypes: ['TAB'], documentUrls: [url] });
  if (ctx && ctx.tabId >= 0) {
    await chrome.tabs.update(ctx.tabId, { active: true });
    if (ctx.windowId >= 0) await chrome.windows.update(ctx.windowId, { focused: true });
    return;
  }
  chrome.tabs.create({ url });
}
$('btnAbout').onclick = () => chrome.tabs.create({ url: chrome.runtime.getURL('pages/about.html') });
$('btnSupport').onclick = airlockOpenSupport;
$('queueMore').onclick = openWide;
$('btnWide').onclick = openWide;

$('btnReset').onclick = () => {
  if (confirm(airlockT('resetConfirm'))) {
    withUndo(airlockT('toastReset'), () => { state = airlockBlank(); });
  }
};

load();
airlockShortcut(s => { shortcut = s; if (loaded) render(); });
// static labels are translated by i18n.js; the dynamic ones need a re-render
airlockI18nInit(() => { renderLangPicker(); if (!$('themePanel').hidden) renderThemePicker(); if (loaded) render(); });
renderLangPicker();
