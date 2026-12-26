# Roadmap: Airlock

This roadmap has **no dates and no target versions**: a version only records what
already shipped. Each phase has an entry condition
and an exit condition. You move to the next one when the previous one is validated by
real usage, not by the calendar.

**Reading it:** a ticked box is done, an empty one is not. A version like `2.2.0` is
the release that shipped it. Every phase opens with a **Status** line.

| Phase | Status |
|---|---|
| 0. Foundations | done |
| 1. Personal use | validated |
| 2. Polish before publication | done, except cross-OS testing |
| 3. Initial publication | live on the Chrome Web Store; outside feedback still to collect |
| 3.5 / 3.6 / 3.7 | shipped in 2.0.0 |
| 4. First improvement wave | in progress |
| 5. Going public | not started (site and contact form already exist) |
| 6. Structural evolutions | not started |

---

## Phase 0: Foundations

**Status: done**

- [x] Minimal popup: capture, focus, queue, decision (switch / queue / drop), mark done
- [x] Passive banner on claude.ai (focus reminder on /new, nudge when no focus is set)
- [x] `Ctrl+Shift+Q` shortcut
- [x] 100% local storage (`chrome.storage.local`)
- [x] Legal documents written (privacy policy EN/FR, French legal notice)
- [x] Placeholder icons

**Exit condition:** the extension is installable and works locally.

---

## Phase 1: Personal use and concept validation

**Status: validated**

**Entry condition:** Phase 0 complete.

**Single objective:** verify that the author actually uses the extension in their own
daily workflow.

**To do:**
- [x] Install the extension unpacked
- [x] Use it daily without adding anything to it
- [x] Keep a short log of the friction encountered (a `.md` file is enough)
- [x] Note what is genuinely missing versus what would merely be "nice"

**Validation criteria to move on:**
- Sustained use (near-daily capture) over a period long enough that it isn't just a
  novelty effect
- At least one concrete case where it prevented a context switch: an impulse captured
  instead of dived into
- Not uninstalled out of weariness

**Failure criteria:**
- Use stops after a few days → back to the drawing board, the airlock concept does not
  work as it stands
- It gets used but does not reduce context switching → same conclusion

**No additional feature is added until this phase is validated.**

---

## Phase 2: Technical polish before publication

**Status: done, except cross-OS testing**

**Entry condition:** Phase 1 validated by usage.

**To do:**

- [x] **Final icons** (generated from the prepared prompt, validated at 16px)
- [x] **Minimal Options page**, reachable by right-clicking the icon:
  - JSON export of all data (focus, queue, done)
  - JSON import
  - Shortcut reconfiguration via a direct link to `chrome://extensions/shortcuts`
  - Readable list of the full "done" history, beyond the last 5
- [x] **Privacy policy and legal notice** hosted with a stable URL
- [x] **Complete the legal notice** (legal status, host, licence)
- [x] **Clear user README**
- [x] **Screenshots** (3 max, telling: problem → capture → prioritisation)
- [x] **Chrome Store description**, short and long
- [ ] **Cross-OS testing**, at minimum on Windows and one other OS
- [x] **UI localisation** `1.3.0`: English and French, switchable live from the
  Options page through a small dictionary (`js/i18n.js`), since `chrome.i18n` cannot
  change language at runtime; `chrome.i18n` only localises the manifest
- [x] **Unified visual design** `1.4.0`: one palette and one type system for the
  popup, Options, steps page, reminder card and website, based on the wqqz.dev theme
  (`css/tokens.css`, JetBrains Mono bundled in `fonts/`, no network call). Built for
  ADHD: one focal point per screen (the focus and its next step), fixed colour meanings
  (switch = blue, queue = teal, drop = neutral, never red), no looping animation,
  contrast checked AA in light and dark
- [x] **20 languages** `2.0.0`: English, Simplified Chinese, Hindi, Spanish,
  French, Arabic, Bengali, Brazilian Portuguese, Russian, Urdu, Indonesian, German,
  Japanese, Swahili, Marathi, Telugu, Turkish, Tamil, Vietnamese, Korean. Written once
  in `js/locales/<code>.js` (no translation at runtime), one file loaded per page,
  right-to-left layout for Arabic and Urdu, system fonts per script. A flag picker in
  the popup unfolds below the app. The translations are machine-made: the website has a
  page to correct them line by line (`docs/translate.html`), linked from the credits
- [x] **Credits page** `2.0.0`: version, author, the vision, third-party licences

**Exit condition:** all of the above is ready and the extension has been used
throughout Phase 1 with no blocking bug encountered.

---

## Phase 3: Initial publication

**Status: in progress** (live on the Chrome Web Store since 2.0.0)

**Entry condition:** Phase 2 complete.

**To do:**

- [x] Create a Chrome Web Store developer account (one-off 5 USD)
- [x] Submit the extension (Google review takes a few days)
- [ ] `3.0.2`: also on Microsoft Edge Add-ons, Firefox Add-ons and Opera add-ons (same
  code; a Firefox build with its own manifest, default shortcut Alt+Shift+E)
- [ ] Publish as **Unlisted** first: direct URL, not visible in search
- [ ] Share the URL with a small circle: friends, colleagues, tech community
- [ ] Collect the first feedback over a meaningful period

**Exit condition:** at least a few external users have tested it and given
qualitative feedback.

---

## Phase 3.5: Assisted methodology

**Status: shipped in 2.0.0**

Inserted out of sequence, at the author's request, while Phase 3 is still blocked on
its own non-code items. It does not replace Phase 3.

**What it does:** turns a captured impulse into a numbered methodology (4 to 8
concrete steps, the first one doable in under 10 minutes), shown in a dedicated tab
with the impulse list on the left (25%) and the methodology on the right (75%).
Step completion is tracked locally.

**How it works:** a native messaging host runs `claude -p` on the user's own machine,
under their own Anthropic account. A Chrome extension cannot spawn a process, so
native messaging is the only browser-supported bridge.

**Deliberate constraints:**
- Off by default. Without the native host installed, the feature is inert and no
  network call is ever made: the strictly-local promise holds for anyone who
  doesn't install it.
- Only the single impulse being acted on is sent. Never the queue, never the history.
- No account, no API key, no server on Airlock's side.

**Known tension with Phase 3, resolved in Phase 3.7:** `nativeMessaging` is now an
optional permission, requested only on the first "Générer avec Claude" click, and steps
can be written by hand without any host. The Store build ships the view as is; the
Claude bridge stays an opt-in extra for users who install the host.

**Also required by this phase:** both privacy policies were rewritten. "No data ever
leaves your device" was no longer true unconditionally, and they are published legal
documents.

---

## Phase 3.6: Banner redesign

**Status: shipped in 2.0.0**

The claude.ai reminder was a strip pinned to the top of the page with everything on
one line. It got in the way, it could not be moved, and once dismissed it was silent
until the next navigation.

**What changed:**
- Anchored bottom right by default, out of the reading path
- Draggable by its header, with the position kept across page loads and clamped back
  into view when the window shrinks
- One pulse per minute, starting 30 seconds after the page loads. A reminder, not an
  alarm: it never fires while dragging, never on a background tab, and is dropped
  entirely under `prefers-reduced-motion`. *Replaced in 1.4.0:* the card now shows for
  30 seconds, rests for 2 minutes, and comes back, on a loop. It never leaves while the
  pointer is on it or during a drag; the close button hides it on every tab until the
  focus changes
- While you type in a text field the card covers (input, textarea, rich editor), it
  steps aside: above the field, otherwise into a free corner (bottom left first). The
  move is temporary and never saved; the card goes back once the field loses focus
- Redesigned around a clear hierarchy. The focus text is the dominant element,
  the label sits above it in small caps, and the queue count moved to a separate
  footer chip instead of competing on the same line
- Dark neumorphism, consistent with the methodology view

The rule that kept the banner quiet is unchanged: on an existing conversation with no
focus set, nothing is shown.

---

## Phase 3.7: Audit and reliability pass

**Status: shipped in 2.0.0**

An end-to-end audit (extension loaded in Chromium and driven by script) found bugs that
hit the core loop, plus gaps between what the README promised for ADHD users and what
the code delivered.

**Bugs fixed:**
- A capture typed while a focus was running was **lost** if the popup closed before the
  switch/queue/drop answer, the most common way the popup closes. `pending` is now
  saved immediately and the question is restored on reopen.
- The popup theme never applied on open: the inline `<script>` was blocked by Manifest
  V3's content security policy. Moved to `js/theme.js`.
- "Done today" showed the last five items ever, and the "full history" on the Options
  page was silently capped at 20. Completions now carry a date; history keeps 1000.
- Export/import dropped every step breakdown; the Options page crashed on a cleared
  storage; the methodology tab could overwrite a capture made in the popup while a
  generation was running (now read-modify-write on fresh storage).
- `package.sh` pointed at an `airlock-extension/` folder that no longer exists.
- The claude.ai banner rebuilt (and replayed its entry animation) on every storage
  write, and watched every DOM mutation of the page to detect navigation.

**ADHD-driven improvements**, each answering a difficulty the README already names:
- *Out of sight, out of mind*: the reminder card can be turned on for every site
  (opt-in, optional host permission), and the toolbar tooltip shows the focus from
  any tab.
- *Task initiation*: steps can be written by hand; the next step shows under the focus
  in the popup, the tooltip and the card.
- *Friction*: keys `1` `2` `3` answer the decision.
- *Misclicks without guilt*: undo toast instead of confirmation dialogs.
- *An unanswered capture is never forgotten*: `?` badge on the icon.

No telemetry, no streak, no score, no time tracking were added; `drop` stays free.

---

## Phase 4: First improvement wave (data-driven)

**Status: in progress**

**Entry condition:** Phase 3 complete and user feedback collected.

**Principle:** only code features requested by several different users, OR that solve a
problem actually experienced during Phase 1.

**Priority candidates**, roughly by likelihood of being asked for:

- [ ] **Archive view**: items in a list or masonry layout with a toggle, distinct creation
  and completion dates, success emoji on completed items, reduced opacity and
  strikethrough. Belongs on the Options page, not in the popup.
- [x] **Tags or categories** `2.3.0` to group impulses by project: a tag is a `#word`
  typed in the text (no extra field, nothing new in storage); clicking it filters the
  queue, numbers and actions stay the real ones
- [ ] **Light stats**: number of impulses captured, switch/queue/drop ratio, oldest items
  in the queue
- [x] **Editing an existing item** `2.2.0`: pencil on the focus and on every queued idea, Enter saves, Esc cancels; the steps follow the new text
- [x] **Drag-and-drop reordering** `3.0.0` of the queue: a grip of dots on each idea, drag it where it
  belongs, or ↑ ↓ on the grip from the keyboard; replaces the "move up" button. `3.0.1`: the other
  ideas glide out of the way while you drag
- [ ] **Search** across captured items
- [x] **Themes** (light/dark, following the system, toggle in the popup). `3.0.0`: new
  neumorphic look in four themes, Aurora and Amber (light), Dusk and Plum (dark), or
  following the system; a picker unfolds at the bottom of the popup (top button or
  "theme" in the menu) and a page shows them side by side. Inter font, bundled.
  The decision block stays folded until something is typed; the capture field has a
  turning rainbow outline (a looping animation, the author's deliberate exception,
  stopped by reduced motion); switch is green, queue blue, drop stays neutral grey
- [ ] **Optional notifications**: a reminder when a focus has been idle for a long time
- [x] **Wide view** `2.0.0`: the popup shows the first ten queued ideas, the
  rest opens in a full-screen tab with the whole of Airlock, kept in sync
- [x] ~~**Focus guard**~~ `2.0.0`: switching away from an unfinished focus (switch
  answer, or → on a queued idea) first asks whether it is done; "not yet" suggests
  parking the new idea, with a quieter "switch anyway". The question is skipped only
  when the new idea is clearly the same subject, judged on the machine (Chrome's
  local model when available, else word overlap). Never on capture. Can be turned off.
  **Removed in 2.2.0**: in real use the question got in the way. A finished focus is
  marked done with ✓ before; switch now makes the new idea the focus at once
- [x] **Unanswered capture parked** `2.1.0`: with a focus running, a capture
  left 10 seconds without any sign from the user (key, pointer, scroll; a thin bar
  fills under "queue") goes to the queue, and so does one left behind when the popup
  closes (the service worker sees the last popup or wide view go). 2.2.0: 20 s, and
  the count no longer restarts on keys, pointer or scroll: only an answer stops it
- [x] **Support page** `2.2.0`: a contact form on the website
  (`docs/support.html`), sent through Web3Forms so the author's address appears
  nowhere; linked from the popup menu and the Options page

- [ ] **Suggested next step** (idea, for a 3.1): Chrome's on-device model (Gemini Nano,
  Prompt API) suggests the first concrete action for the focus, marked as a suggestion,
  three choices to pick from, opt-in in the Options. Tested in December 2026: answers in
  2 to 3 s in French, but only about one in two is really useful, hence the choices. The
  "next step" block is hidden in 3.0.0 until then

**Exit condition:** one or two features added, validated by usage, without inflating
the UI to the point of losing the simplicity of the airlock.

---

## Phase 5: Going public

**Status: not started** (the site and the contact form already exist)

**Entry condition:** Phase 4 confirmed that the new features hold up and did not
degrade the experience.

**To do:**

- [ ] Switch from "Unlisted" to "Public" on the Chrome Web Store
- [ ] Communicate on relevant channels (Product Hunt, Hacker News, r/productivity, ADHD
  communities, Twitter/X, LinkedIn)
- [x] Simple presentation page
- [x] **Demo on the site** `3.0.0`: the real popup runs in `demo.html`, a copy of the
  extension with a stand-in for the chrome.* APIs; the data stays in the visitor's browser
- [x] Set up a feedback channel (GitHub issue tracker, contact form `2.2.0`)

**Exit condition:** a steady flow of installs and user feedback.

---

## Phase 6: Structural evolutions (if the extension found its audience)

**Status: not started**

**Entry condition:** a significant, engaged user base plus recurring feedback
justifying heavier work.

**Possible directions**, to be prioritised by actual demand:

- [ ] **Optional cloud sync** (strict opt-in) via a self-hosted backend or
  Supabase / PocketBase / other. Architecture: end-to-end encryption, to preserve the
  original privacy argument.
- [ ] **Multi-device**: mobile extension (installable PWA or native app), Safari version
  (the Firefox version is in Phase 3, `3.0.2`)
- [ ] **Integrations**: Notion, Obsidian, Todoist (item import/export)
- [ ] **Team mode**: a shared queue for a pair working on the same project
- [ ] **Public API** to plug in other tools (n8n, Zapier-like)
- [ ] **Business model**: freemium if cloud sync / multi-device / team mode are requested.
  The local core stays free forever.

**None of these will be started without explicit, recurring user demand.**

---

## Guiding principles (to keep in mind at all times)

1. **The airlock must stay an airlock.** If friction of use goes up, we've left the
   concept behind.
2. **Local-first is non-negotiable**, except with clear, encrypted opt-in.
3. **No feature added in anticipation.** We add when we have proof of need, not before.
4. **If the author stops using the extension, everything stops.** No zombie product.
5. **The popup UI does not grow.** Anything heavy goes on the Options page.
6. **No telemetry, no analytics, no tracking.** Not even "anonymised". That's the
   differentiating argument.

---

## Informal project health indicators

To self-assess periodically, not to measure obsessively:

- Am I still using the extension?
- When I use it, do I gain time or clarity?
- When I open the code to change something, is it still understandable and light?
- Is user feedback more "I have something to report" (engagement) or "here's an idea"
  (distant curiosity)?

If the answers degrade, roll back, simplify, or kill the project without remorse.
Better a dead extension than a bloated one.
