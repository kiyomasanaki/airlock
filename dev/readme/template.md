<div align="center">

<img src="{{imgbase}}{{banner}}" alt="{{alt_banner}}" width="100%">

<h3>{{tagline}}</h3>

{{intro}}

<a href="{store_url}"><img alt="Chrome Web Store" src="https://img.shields.io/chrome-web-store/v/cglobkabnahkkfhliljpipdneaijadcl?style=for-the-badge&label=Chrome%20Web%20Store&color=4497da&logo=googlechrome&logoColor=white"></a>
{{badge:b_lang|20|d946ef}}
{{badge:b_tele|b_none|00bc7d}}
{{badge:b_dep|0|8b5cf6}}
{{badge:b_lic|MIT|22d3ee}}

<sub>{{langline}}</sub>

<a href="{store_url}">{{cta:cta_add|cta_free|4497da|logo}}</a> <a href="{demo_url}">{{cta:cta_demo|cta_demo_msg|f59e0b|logo}}</a> <a href="{translate_url}">{{cta:cta_translate|cta_translate_msg|d946ef|}}</a>

<br />

<img src="{{imgbase}}{{imgsub}}demo.webp" alt="{{alt_demo}}" width="1000" />

<sub>{{hero_caption}}</sub>

<br />

<a href="#why">🧠 {{n_why}}</a> &nbsp;·&nbsp;
<a href="#play">🎮 {{n_play}}</a> &nbsp;·&nbsp;
<a href="#features">✨ {{n_features}}</a> &nbsp;·&nbsp;
<a href="#install">🚀 {{n_install}}</a> &nbsp;·&nbsp;
<a href="#faq">💬 {{n_faq}}</a>{{#en}} &nbsp;·&nbsp;
<a href="#code">🛠️ {{n_code}}</a>{{/en}}

</div>

{{#tr}}
> [!NOTE]
> {{tr_note}}

{{/tr}}
---

<a id="why"></a>

## 🧠 {{why_title}}

- [x] {{why1}}
- [x] {{why2}}
- [x] {{why3}}
- [ ] {{why4}}

{{why_p1}}

{{why_p2}}

> [!NOTE]
> **{{why_name_q}}** {{why_name_a}}

---

<a id="play"></a>

## 🎮 {{play_title}}

> {{play_setup}}
>
> 💭 *"{{play_idea}}"*
>
> **{{play_q}}** {{play_pick}} 👇

<details>
<summary><kbd>&nbsp;1&nbsp;</kbd> &nbsp;{{a1_line}}</summary>
<br>

✈️ {{a1_body}}

</details>

<details>
<summary><kbd>&nbsp;2&nbsp;</kbd> &nbsp;{{a2_line}}</summary>
<br>

📋 {{a2_body}}

</details>

<details>
<summary><kbd>&nbsp;3&nbsp;</kbd> &nbsp;{{a3_line}}</summary>
<br>

🫧 {{a3_body}}

</details>

<sub>{{play_timeout}}</sub>

### {{loop_title}}

```mermaid
flowchart LR
    idea(["💡 {{d_idea}}"]):::idea
    lock{{"🚪 {{play_q}}"}}:::lock
    focus["🎯 {{d_focus}}"]:::switch
    queue["📋 {{d_queue}}"]:::queue
    drop["🫧 {{d_drop}}"]:::drop
    idea -- "{{d_keys}}" --> lock
    lock -- "1 · {{app.btnSwitch}}" --> focus
    lock -- "2 · {{app.btnQueue}}" --> queue
    lock -- "3 · {{app.btnDrop}}" --> drop
    lock -. "{{d_auto}}" .-> queue
    classDef idea fill:#2a1638,stroke:#d946ef,stroke-width:2px,color:#fafafa
    classDef lock fill:#0b2230,stroke:#22d3ee,stroke-width:2px,color:#fafafa
    classDef switch fill:#0f2536,stroke:#4497da,stroke-width:2px,color:#fafafa
    classDef queue fill:#0a2a20,stroke:#00bc7d,stroke-width:2px,color:#fafafa
    classDef drop fill:#1c1c21,stroke:#8e8e96,stroke-width:2px,color:#d4d4d8
```

---

<a id="features"></a>

## ✨ {{features_title}}

<table>
<tr>
<td width="33%" valign="top">

### ⚡ {{f1_t}}
{{f1_d}}

</td>
<td width="33%" valign="top">

### 🎯 {{f2_t}}
{{f2_d}}

</td>
<td width="33%" valign="top">

### 🚦 {{f3_t}}
{{f3_d}}

</td>
</tr>
<tr>
<td valign="top">

### 🏷️ {{f4_t}}
{{f4_d}}

</td>
<td valign="top">

### 🪜 {{f5_t}}
{{f5_d}}

</td>
<td valign="top">

### 📌 {{f6_t}}
{{f6_d}}

</td>
</tr>
<tr>
<td valign="top">

### ↩️ {{f7_t}}
{{f7_d}}

</td>
<td valign="top">

### 🖥️ {{f8_t}}
{{f8_d}}

</td>
<td valign="top">

### 🎨 {{f9_t}}
{{f9_d}}

</td>
</tr>
</table>

### 📸 {{look_title}}

<table>
<tr>
<td width="50%"><img src="{{imgbase}}{{imgsub}}tags.webp" alt="{{c_tags}}"><p align="center"><sub>🏷️ {{c_tags}}</sub></p></td>
<td width="50%"><img src="{{imgbase}}{{imgsub}}steps.webp" alt="{{c_steps}}"><p align="center"><sub>🪜 {{c_steps}}</sub></p></td>
</tr>
<tr>
<td><img src="{{imgbase}}{{imgsub}}wide-view.webp" alt="{{c_wide}}"><p align="center"><sub>🖥️ {{c_wide}}</sub></p></td>
<td><img src="{{imgbase}}{{imgsub}}reminder.webp" alt="{{c_reminder}}"><p align="center"><sub>📌 {{c_reminder}}</sub></p></td>
</tr>
<tr>
<td colspan="2" align="center"><img src="{{imgbase}}{{imgsub}}languages.webp" alt="{{c_langs}}" width="50%"><p align="center"><sub>🌍 {{c_langs}}</sub></p></td>
</tr>
</table>

### 🕹️ {{ctl_title}}

| {{ctl_h1}} | {{ctl_h2}} |
|---|---|
| {{ctl_capture}} | <kbd>Ctrl</kbd>+<kbd>{{kbd_shift}}</kbd>+<kbd>E</kbd>, <kbd>{{kbd_enter}}</kbd> |
| {{ctl_answer}} | <kbd>1</kbd> {{app.btnSwitch}} · <kbd>2</kbd> {{app.btnQueue}} · <kbd>3</kbd> {{app.btnDrop}} |
| {{ctl_finish}} | ✓ ({{ctl_finish_note}}) |
| {{ctl_take}} | `→` |
| {{ctl_reorder}} | {{ctl_reorder_do}} |
| {{ctl_typo}} | ✏️ |
| {{ctl_delete}} | `×` |
| {{ctl_oops}} | **{{app.undo}}** / <kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| {{ctl_steps}} | 🪜 **{{app.methodBtn}}** |
| {{ctl_wide}} | 🖥️ **{{app.wideBtn}}** |
| {{ctl_theme}} | 🎨 **{{app.themeMenuBtn}}** |
| {{ctl_support}} | 💬 **{{app.supportBtn}}** |

---

## 🔒 {{priv_title}}

- 💾 {{priv1}}
- 🚫 {{priv2}}
- 🔑 {{priv3}}
- 📦 {{priv4}}

> [!TIP]
> {{priv_tip}}

---

## 🙅 {{not_title}}

| {{not_h1}} | {{not_h2}} |
|---|---|
| {{not1_a}} | {{not1_b}} |
| {{not2_a}} | {{not2_b}} |
| {{not3_a}} | {{not3_b}} |
| {{not4_a}} | {{not4_b}} |

**{{not_one}}**

> {{not_med}}

---

<a id="install"></a>

## 🚀 {{inst_title}}

<p align="center">
  <a href="{store_url}">{{cta:cta_add|cta_free|4497da|logo}}</a>
</p>

1. {{inst1}}
2. {{inst2}}
3. {{inst3}}

{{inst_update}}

{{#en}}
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
{{/en}}

---

<a id="faq"></a>

## 💬 {{faq_title}}

<details>
<summary><b>⌨️ {{faq1_q}}</b></summary>
<br>

{{faq1_a}}

</details>

<details>
<summary><b>🛡️ {{faq2_q}}</b></summary>
<br>

{{faq2_a}}

</details>

<details>
<summary><b>📌 {{faq3_q}}</b></summary>
<br>

{{faq3_a}}

</details>

<details>
<summary><b>💾 {{faq4_q}}</b></summary>
<br>

{{faq4_a}}

</details>

<details>
<summary><b>🤖 {{faq5_q}}</b></summary>
<br>

{{faq5_a}}

</details>

<details>
<summary><b>📐 {{faq6_q}}</b></summary>
<br>

{{faq6_a}}

</details>

---

{{#en}}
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

{{/en}}
## 🤝 {{join_title}}

- 🌍 {{join1}}
- 💬 {{join2}}
- ⭐ {{join3}}

<br>

<p align="center">
  <img src="{{root}}extension/icons/icon128.png" alt="" width="56"><br>
  <b>{{made}}</b><br>
  <sub><a href="{roadmap_url}">{{foot_roadmap}}</a> · <a href="{privacy_url}">{{foot_privacy}}</a> · <a href="{legal_url}">{{foot_legal}}</a> · {{foot_mit}} <a href="{{root}}LICENSE">LICENSE</a></sub>
</p>
