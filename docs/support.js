// Airlock - support page of the site (docs/support.html, built by docs/build.py):
// a contact form that reaches the author by email.
//
// The author's address is never in this site nor in the extension. The form posts to Web3Forms
// with an access key, and Web3Forms forwards the message to the inbox the key
// was created for. Only what the user types here is sent (plus, if the box is
// ticked, the versions and interface language): never the focus, the queue or
// the history. Nothing is sent before the click on "Send".
//
// Strings: the extension's own files, copied here by docs/build.py (i18n.js for
// the engine and English, locales/<code>.js). The extension opens this page with
// ?lang=<code>&v=<version>; without them, the browser language is used.
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
// Access key from web3forms.com, created for the author's inbox. Public by
// design (it can only send to that inbox), safe to ship.
const WEB3FORMS_KEY = '08a4b2c7-ae52-4b28-8b53-2b8f546b407e';
const SEND_TIMEOUT_MS = 15000;

// The subject is for the author's inbox, so it stays in English.
const TOPIC_SUBJECT = {
  bug: 'Bug', idea: 'Idea', question: 'Question', translation: 'Translation', other: 'Other',
};

const $ = id => document.getElementById(id);
let sending = false;

function showStatus(text, ok) {
  $('status').textContent = text;
  $('status').className = 'status ' + (ok ? 'ok' : 'err');
}

function invalid(field, key) {
  field.setAttribute('aria-invalid', 'true');
  field.focus();
  showStatus(airlockT(key), false);
}

const params = new URLSearchParams(location.search);
const version = /^[\d.]{1,20}$/.test(params.get('v') || '') ? params.get('v') : '?';

function diagnostics() {
  const chromeVersion = (navigator.userAgent.match(/Chrome\/([\d.]+)/) || [])[1] || '?';
  return `Airlock ${version} · Chrome ${chromeVersion} · UI ${airlockLang} · ${navigator.language}`;
}

async function send(e) {
  e.preventDefault();
  if (sending) return;
  ['fEmail', 'fMessage'].forEach(id => $(id).removeAttribute('aria-invalid'));

  const name = $('fName').value.trim();
  const email = $('fEmail').value.trim();
  const message = $('fMessage').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return invalid($('fEmail'), 'supportErrEmail');
  if (!message) return invalid($('fMessage'), 'supportErrMessage');

  const topic = $('fTopic').value;
  const body = {
    access_key: WEB3FORMS_KEY,
    subject: `Airlock support: ${TOPIC_SUBJECT[topic] || 'Other'}`,
    from_name: 'Airlock support',
    name: name || '(no name)',
    email,
    topic: TOPIC_SUBJECT[topic] || 'Other',
    message: $('fDiag').checked ? `${message}\n\n--\n${diagnostics()}` : message,
    botcheck: $('fBot').checked,
  };

  sending = true;
  $('btnSend').disabled = true;
  $('btnSend').textContent = airlockT('supportSending');
  $('status').textContent = '';
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), SEND_TIMEOUT_MS);
  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) throw new Error(data.message || res.status);
    $('fMessage').value = '';
    showStatus(airlockT('supportSent', { email }), true);
  } catch (err) {
    showStatus(airlockT('supportErrSend'), false);
  } finally {
    clearTimeout(timer);
    sending = false;
    $('btnSend').disabled = false;
    $('btnSend').textContent = airlockT('supportSend');
  }
}

$('form').addEventListener('submit', send);
['fEmail', 'fMessage'].forEach(id =>
  $(id).addEventListener('input', () => $(id).removeAttribute('aria-invalid')));

// ?topic=translation preselects the subject
const wanted = params.get('topic');
if (wanted && TOPIC_SUBJECT[wanted]) $('fTopic').value = wanted;

// English is in i18n.js; any other language is one more file, loaded once.
function loadLang(code) {
  if (code === 'en') return Promise.resolve();
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = `locales/${code}.js`;
    s.onload = s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

const code = airlockResolveLang(params.get('lang'));
loadLang(code).then(() => {
  airlockSetLang(AIRLOCK_STRINGS[code] ? code : 'en');
  airlockApplyI18n(document);
  document.title = airlockT('supportTitle');
});
