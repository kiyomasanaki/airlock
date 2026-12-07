<div align="center">

<img src=".github/readme/banner.webp" alt="Airlock: ADHD focus buffer and impulse control" width="100%">

<h3>Your brain throws ideas. Airlock catches them.</h3>

A Chrome extension that puts a **2-second airlock** between an impulse and the action it triggers.<br />Built for ADHD brains. 100% local. Zero telemetry.

<a href="https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl"><img alt="Chrome Web Store" src="https://img.shields.io/chrome-web-store/v/cglobkabnahkkfhliljpipdneaijadcl?style=for-the-badge&label=Chrome%20Web%20Store&color=4497da&logo=googlechrome&logoColor=white"></a>
<img alt="languages: 20" src="https://img.shields.io/badge/languages-20-d946ef?style=for-the-badge">
<img alt="telemetry: none" src="https://img.shields.io/badge/telemetry-none-00bc7d?style=for-the-badge">
<img alt="dependencies: 0" src="https://img.shields.io/badge/dependencies-0-8b5cf6?style=for-the-badge">
<img alt="licence: MIT" src="https://img.shields.io/badge/licence-MIT-22d3ee?style=for-the-badge">

<sub><b>English</b> · <a href=".github/readme/lang/README_zh-CN.md">简体中文</a> · <a href=".github/readme/lang/README_hi.md">हिन्दी</a> · <a href=".github/readme/lang/README_es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href=".github/readme/lang/README_ar.md">العربية</a> · <a href=".github/readme/lang/README_bn.md">বাংলা</a> · <a href=".github/readme/lang/README_pt-BR.md">Português (Brasil)</a> · <a href=".github/readme/lang/README_ru.md">Русский</a> · <a href=".github/readme/lang/README_ur.md">اردو</a> · <a href=".github/readme/lang/README_id.md">Bahasa Indonesia</a> · <a href=".github/readme/lang/README_de.md">Deutsch</a> · <a href=".github/readme/lang/README_ja.md">日本語</a> · <a href=".github/readme/lang/README_sw.md">Kiswahili</a> · <a href=".github/readme/lang/README_mr.md">मराठी</a> · <a href=".github/readme/lang/README_te.md">తెలుగు</a> · <a href=".github/readme/lang/README_tr.md">Türkçe</a> · <a href=".github/readme/lang/README_ta.md">தமிழ்</a> · <a href=".github/readme/lang/README_vi.md">Tiếng Việt</a> · <a href=".github/readme/lang/README_ko.md">한국어</a></sub>

<a href="https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl"><img alt="Add to Chrome" height="40" src="https://img.shields.io/badge/Add%20to%20Chrome-free-4497da?style=for-the-badge&logo=googlechrome&logoColor=white"></a> <a href="https://kiyomasanaki.github.io/airlock/demo.html"><img alt="Try the demo" height="40" src="https://img.shields.io/badge/Try%20the%20demo-in%20your%20browser-f59e0b?style=for-the-badge&logo=googlechrome&logoColor=white"></a> <a href="https://kiyomasanaki.github.io/airlock/translate.html"><img alt="Improve the translation" height="40" src="https://img.shields.io/badge/Improve%20the%20translation-line%20by%20line-d946ef?style=for-the-badge"></a>

<br />

<img src=".github/readme/demo.webp" alt="Airlock in action: an idea is captured with Ctrl+Shift+E, Airlock asks whether it goes first, key 2 queues it, key 3 drops the next one" width="1000" />

<sub>The real popup, not a mock-up. Capture, decide, back to work.</sub>

<br />

<a href="#why">🧠 Why</a> &nbsp;·&nbsp;
<a href="#play">🎮 Play</a> &nbsp;·&nbsp;
<a href="#features">✨ Features</a> &nbsp;·&nbsp;
<a href="#install">🚀 Install</a> &nbsp;·&nbsp;
<a href="#faq">💬 FAQ</a> &nbsp;·&nbsp;
<a href="#code">🛠️ Code</a>

</div>

---

<a id="why"></a>

## 🧠 Sound familiar?

- [x] You opened a tab to check one thing. Forty minutes later you have three new projects and no idea what the first thing was.
- [x] A brilliant idea showed up mid-task. You followed it. The task did not survive.
- [x] Your to-do list lives in six apps, two notebooks and a sticky note on the fridge.
- [ ] You remember what you were doing before that last idea.

With ADHD, a new idea doesn't feel like a distraction. It feels like **the most important thing in the world, right now**.

Airlock doesn't fight that feeling. It gives the idea a door to knock on: caught in two seconds, written down, ranked against what you're doing. Then you get back to it.

> [!NOTE]
> **Why “Airlock”?** On a spaceship, the airlock is the small chamber between two doors. Nothing gets from outside to inside without passing through it first. Your focus is the inside.

---

<a id="play"></a>

## 🎮 Play it right here

> You're writing a report. It's going well. Then, out of nowhere:
>
> 💭 *"I should look up flights to Lisbon."*
>
> **Does this go first?** Pick your answer 👇

<details>
<summary><kbd>&nbsp;1&nbsp;</kbd> &nbsp;<b>switch</b>: Lisbon can't wait</summary>
<br>

✈️ Lisbon becomes your focus. The report isn't lost: it waits **at the front of the queue**, first in line the moment you're done. Bon voyage.

</details>

<details>
<summary><kbd>&nbsp;2&nbsp;</kbd> &nbsp;<b>queue</b>: later, but don't let me forget</summary>
<br>

📋 Lisbon goes into the queue, safe and sound. You're back on the report in under two seconds, and the idea will still be there tonight.

</details>

<details>
<summary><kbd>&nbsp;3&nbsp;</kbd> &nbsp;<b>drop</b>: it was just a passing thought</summary>
<br>

🫧 Poof. Gone, and that's a perfectly good answer. No guilt, no streak to break, no “you abandoned 12 ideas this week”. Changed your mind? **undo** stays on screen for a few seconds.

</details>

<sub>Didn't pick anything? After 20 seconds without an answer (or if you close the popup), the idea goes to the queue. Nothing captured is ever lost.</sub>

### The whole loop, in one picture

```mermaid
flowchart LR
    idea(["💡 An idea pops up"]):::idea
    lock{{"🚪 Does this go first?"}}:::lock
    focus["🎯 It becomes your focus<br/>the old one waits up front"]:::switch
    queue["📋 It waits its turn<br/>you keep going"]:::queue
    drop["🫧 Gone<br/>and that is fine"]:::drop
    idea -- "Ctrl+Shift+E, type, Enter" --> lock
    lock -- "1 · switch" --> focus
    lock -- "2 · queue" --> queue
    lock -- "3 · drop" --> drop
    lock -. "no answer in 20 s" .-> queue
    classDef idea fill:#2a1638,stroke:#d946ef,stroke-width:2px,color:#fafafa
    classDef lock fill:#0b2230,stroke:#22d3ee,stroke-width:2px,color:#fafafa
    classDef switch fill:#0f2536,stroke:#4497da,stroke-width:2px,color:#fafafa
    classDef queue fill:#0a2a20,stroke:#00bc7d,stroke-width:2px,color:#fafafa
    classDef drop fill:#1c1c21,stroke:#8e8e96,stroke-width:2px,color:#d4d4d8
```

---

<a id="features"></a>

## ✨ What it does

<table>
<tr>
<td width="33%" valign="top">

### ⚡ 2-second capture
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> from any tab (<kbd>Cmd</kbd> on Mac), type, <kbd>Enter</kbd>. Nothing else to fill in.

</td>
<td width="33%" valign="top">

### 🎯 One focus
Exactly one thing is “now”. It stays in sight: in the popup, in the toolbar tooltip, on the reminder card.

</td>
<td width="33%" valign="top">

### 🚦 Three answers
**switch**, **queue** or **drop**, on keys <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>. The question appears as soon as you start typing, and the whole loop works without the mouse.

</td>
</tr>
<tr>
<td valign="top">

### 🏷️ Tags, no fields
Type `#admin` anywhere in an idea. Click the tag to see only those. Drag the dots of an idea to put it where it belongs.

</td>
<td valign="top">

### 🪜 Action plan
Too big to start? Split the focus into tiny steps and tick them one at a time.

</td>
<td valign="top">

### 📌 Reminder card
A small card shows your focus on claude.ai, or on every site if you want. 30 seconds, then it rests for 2 minutes.

</td>
</tr>
<tr>
<td valign="top">

### ↩️ Undo, not “are you sure?”
Drop, delete, done, reset: all undoable for a few seconds, <kbd>Ctrl</kbd>+<kbd>Z</kbd> included. A misclick never costs an idea.

</td>
<td valign="top">

### 🖥️ Wide view
The popup shows the first 10 ideas. The wide view shows the whole queue for the big tidy-up.

</td>
<td valign="top">

### 🎨 20 languages, 4 themes
Switch language live from a flag, right-to-left included. Four themes, two light and two dark, or follow the system.

</td>
</tr>
</table>

### 📸 A closer look

<table>
<tr>
<td width="50%"><img src=".github/readme/tags.webp" alt="One click on a tag filters the queue"><p align="center"><sub>🏷️ One click on a tag filters the queue</sub></p></td>
<td width="50%"><img src=".github/readme/steps.webp" alt="The action plan, one small step at a time"><p align="center"><sub>🪜 The action plan, one small step at a time</sub></p></td>
</tr>
<tr>
<td><img src=".github/readme/wide-view.webp" alt="The wide view, for long queues"><p align="center"><sub>🖥️ The wide view, for long queues</sub></p></td>
<td><img src=".github/readme/reminder.webp" alt="The reminder card, in a corner of the page"><p align="center"><sub>📌 The reminder card, in a corner of the page</sub></p></td>
</tr>
<tr>
<td colspan="2" align="center"><img src=".github/readme/languages.webp" alt="20 languages, switched live" width="50%"><p align="center"><sub>🌍 20 languages, switched live</sub></p></td>
</tr>
</table>

### 🕹️ Controls

| You want to... | Do this |
|---|---|
| Capture an idea | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>, <kbd>Enter</kbd> |
| Answer “does this go first?” | <kbd>1</kbd> switch · <kbd>2</kbd> queue · <kbd>3</kbd> drop |
| Finish your focus | ✓ (the next idea in the queue takes over by itself) |
| Take an idea from the queue now | `→` |
| Reorder the queue | drag the dots of an idea, or use ↑ ↓ on them |
| Fix a typo (works on the focus too) | ✏️ |
| Delete an idea | `×` |
| Oops | **undo** / <kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| Break the focus into steps | 🪜 **action plan** |
| See the whole queue | 🖥️ **wide view** |
| Change the look | 🎨 **theme** |
| Report a bug, share an idea | 💬 **support** |

---

## 🔒 What Airlock knows about you: nothing

- 💾 Everything lives in `chrome.storage.local`, on your machine
- 🚫 No server, no account, no sync, no telemetry, no analytics. Not even anonymous
- 🔑 At install: storage, scripting, and access to claude.ai for the reminder card. Access to every site and the Claude bridge are only requested when you switch them on
- 📦 Export and import everything as JSON from the Options page: your backup, your control

> [!TIP]
> The one optional exception: **Generate with Claude** drafts the steps of an action plan with Claude Code, running on your own computer under your own account. It needs a small helper you install yourself, it's off by default, and only the one idea you act on is sent. Details in the [privacy policy](https://kiyomasanaki.github.io/airlock/privacy-policy.html).

---

## 🙅 What it is *not*

| ❌ Not this | ✅ Because |
|---|---|
| A task manager with projects, dates and priorities | Every extra field is a place to stall |
| Notifications, streaks, scores, time tracking | Nothing that turns into another source of pressure |
| An AI reshuffling your day | You decide. In two seconds, with three keys |
| A cloud account | Your ideas are nobody's business |

**One focus. One queue. Today's wins. That's it, and it's on purpose.**

> Airlock is not a medical device or a therapy. It's an ordinary productivity tool, designed *for* ADHD brains from day one rather than adapted afterwards. It works fine without ADHD too.

---

<a id="install"></a>

## 🚀 Install

<p align="center">
  <a href="https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl"><img alt="Add to Chrome" height="40" src="https://img.shields.io/badge/Add%20to%20Chrome-free-4497da?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
</p>

1. Add Airlock from the **[Chrome Web Store](https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl)**
2. Pin it to the toolbar: puzzle icon, then the 📌
3. Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> and type the first thing on your mind

Updates arrive on their own. Want to look first? Try the [demo in your browser](https://kiyomasanaki.github.io/airlock/demo.html).

<details>
<summary><b>Run it from source instead (developers)</b></summary>
<br>

1. Clone the repo somewhere stable, e.g. `~/extensions/airlock/`
2. Open `chrome://extensions/` and turn on **Developer mode** (top right)
3. Click **Load unpacked** and pick the **`extension/`** folder inside the clone
4. Pin it to the toolbar

> [!WARNING]
> Chrome ties an unpacked extension's data to the folder it was loaded from. Load it from another folder and it starts empty (your data isn't lost, it stays with the old folder). The Store version and an unpacked copy are two separate extensions: use JSON export and import (Options page) to move your ideas between them.

To update: `git pull` in the folder **already loaded**, then **Reload** on the extension card.

</details>

---

<a id="faq"></a>

## 💬 FAQ

<details>
<summary><b>⌨️ The shortcut does nothing</b></summary>
<br>

Chrome only binds the shortcut at install, and silently skips it if something else already uses it. Airlock tells you: the Options page opens once with a button to `chrome://extensions/shortcuts`, and a `!` badge stays on the icon until a shortcut is bound. Chrome only listens to the shortcut while it is the active app; one click on the icon does the same.

</details>

<details>
<summary><b>🛡️ Chrome says “not trusted by Enhanced Safe Browsing”</b></summary>
<br>

That message only shows if you turned on Enhanced Safe Browsing. Chrome shows it for extensions from developers who are new to the Web Store, until they have followed its policies for a few months. It isn't a report about Airlock's code, and it goes away on its own.

</details>

<details>
<summary><b>📌 When does the reminder card show up?</b></summary>
<br>

On claude.ai it shows on a new conversation or the home page, and on an existing conversation only if a focus is set. On every other site, only if you turn on “Focus reminder on every site” in Options (turning it off removes the permission). It shows for 30 seconds, rests for 2 minutes, never leaves while your mouse is on it, and you can drag it anywhere. When you type in a field it covers, it steps aside. The × hides it on every tab until your focus changes. It never reads the page.

</details>

<details>
<summary><b>💾 How do I back up or move my ideas?</b></summary>
<br>

Right-click the icon, **Options**, then **Export as JSON**. **Import a JSON file** brings everything back: focus, queue, history and steps. Old exports from version 1.0 are still accepted.

</details>

<details>
<summary><b>🤖 Do I need Claude or an AI to use it?</b></summary>
<br>

No. Airlock works fully on its own and you write your steps by hand. The **Generate with Claude** button is an optional extra for people who already use Claude Code: it stays inert until you install its small helper yourself.

</details>

<details>
<summary><b>📐 Why so few features?</b></summary>
<br>

Each rule is a constraint, not a preference: one shortcut, one field, exactly one focus, three answers, `drop` is a legitimate answer, heavy things live on the Options page. New features arrive on proof of real need from actual use, never “just in case”. The [roadmap](https://kiyomasanaki.github.io/airlock/roadmap.html) lists what is done and what is next.

</details>

---

<a id="code"></a>

## 🛠️ Under the hood

Plain HTML, CSS and JavaScript. **Zero dependencies, zero build step**: edit a file, click **Reload** on the extension card, done.

```text
airlock/
├── extension/          everything Chrome loads (manifest.json at its root)
│   ├── pages/          popup, wide view, options, action plan, themes, credits
│   ├── js/             one script per page, plus state.js, i18n.js, theme.js,
│   │   │               background.js (service worker), content.js (reminder card)
│   │   └── locales/    19 translations (English lives in i18n.js)
│   ├── css/            tokens.css (the design system and the 4 themes) + one sheet per page
│   ├── _locales/       Store name and description, per language
│   ├── icons/          toolbar icons and language flags
│   └── fonts/          Inter and JetBrains Mono, bundled (no network call)
├── docs/               the website on GitHub Pages: demo, roadmap, privacy, support, translations
├── dev/
│   ├── tools/          gen-strings.py, gen-readme.py: run them after any string change
│   ├── readme/         the README template and its strings, one file per language
│   └── notes/          Store listing copy, publishing guide, the 3.0 design draft
└── .github/readme/     the images on this page, and the translated READMEs (lang/)
```

After changing a string: `python3 dev/tools/gen-strings.py`, then `python3 docs/build.py` to refresh the website. After changing this README: edit `dev/readme/template.md` or `dev/readme/<code>.json`, then `python3 dev/tools/gen-readme.py`: it writes the 20 READMEs.

---

## 🤝 Join in

- 🌍 **Speak another language?** The [translation page](https://kiyomasanaki.github.io/airlock/translate.html) shows every string on one editable line and turns your changes into a ready-made GitHub issue. No tooling, just a GitHub account.
- 💬 **A bug, an idea, a question?** Use the [contact form](https://kiyomasanaki.github.io/airlock/support.html), or open an issue.
- ⭐ **Like it?** A star helps other ADHD brains find it.

<br>

<p align="center">
  <img src="extension/icons/icon128.png" alt="" width="56"><br>
  <b>Made for brains with 37 tabs open.</b><br>
  <sub><a href="https://kiyomasanaki.github.io/airlock/roadmap.html">Roadmap</a> · <a href="https://kiyomasanaki.github.io/airlock/privacy-policy.html">Privacy</a> · <a href="https://kiyomasanaki.github.io/airlock/legal-notice.html">Legal</a> · MIT licence, see <a href="LICENSE">LICENSE</a></sub>
</p>
