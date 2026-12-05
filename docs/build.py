#!/usr/bin/env python3
"""Build the GitHub Pages site in docs/ from the Markdown next to it (legal
pages and roadmap).

Standard library only, like the rest of the project. Handles the subset of
Markdown these documents use: headings, paragraphs, "-" lists (one nested
level, "[x]" / "[ ]" task boxes), tables, "---" rules, bold, italics,
~~strikethrough~~, inline code, [links](url), <autolinks> and bare URLs.

Everything in docs/ is served as is: working files that are not for visitors
(Store copy, publishing guide, screenshots) live in notes/ instead.

Look: the wqqz.dev Astro theme (MIT, github.com/imwqqz/wqqz.dev), the same one
the extension uses: zinc greys, JetBrains Mono for all text, one blue accent,
centred text nav, a single 48rem column, bracketed contact links. Light or dark
follows the system. The font is served from docs/fonts, no third-party request.

Also builds translate.html, where anyone can correct the interface strings line
by line: it reads the extension's own string files, copied here (i18n.js,
locales/<code>.js) plus locales.js for the manifest strings of _locales/.

And support.html, the contact form: it posts to Web3Forms, which forwards the
message to the author's inbox, so the address is in no file here (docs/support.js).
It uses the same string files, in the language passed by the extension (?lang=).

Run from anywhere: python3 docs/build.py
"""
import html
import json
import re
import shutil
from pathlib import Path

DOCS = Path(__file__).resolve().parent
ROOT = DOCS.parent / "extension"
REPO = "https://github.com/kiyomasanaki/airlock"

# source file -> (output file, lang, nav label)
PAGES = {
    "privacy-policy.md": ("privacy-policy.html", "en", "Privacy"),
    "legal-notice.md": ("legal-notice.html", "en", "Legal notice"),
    "roadmap.md": ("roadmap.html", "en", "Roadmap"),
}

CSS = """
@font-face { font-family: "JetBrains Mono"; font-style: normal; font-weight: 100 800;
  font-display: swap; src: url(fonts/jetbrains-mono-latin-wght.woff2) format("woff2"); }
:root { --background: #fbfcfd; --foreground: #18181b; --muted: #606067; --card: #ffffff;
  --border: #e4e4e7; --accent: #1d6cb3; --accent-soft: rgba(29, 108, 179, .5); color-scheme: light; }
@media (prefers-color-scheme: dark) {
  :root { --background: #0a0a0c; --foreground: #e4e4e7; --muted: #8e8e96; --card: #121215;
    --border: #262629; --accent: #4497da; --accent-soft: rgba(68, 151, 218, .5); color-scheme: dark; }
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 80px; }
body { min-height: 100vh; display: flex; flex-direction: column; background: var(--background); color: var(--foreground);
  font: 15px/1.7 "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  -webkit-font-smoothing: antialiased; }
::selection { background: var(--accent); color: var(--background); }
a { color: inherit; text-decoration: none; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 2px; }

/* sticky centred text nav, as in the theme */
nav { position: sticky; top: 0; z-index: 50; background: color-mix(in srgb, var(--background) 88%, transparent);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
nav ul { list-style: none; display: flex; justify-content: center; align-items: center; gap: 24px; height: 64px;
  padding: 0 24px; flex-wrap: wrap; }
nav a { font-size: .875rem; color: var(--muted); transition: color .15s; }
nav a:hover { color: var(--foreground); }
nav a[aria-current="page"] { color: var(--foreground); font-weight: 500; }

main { flex: 1; display: flex; flex-direction: column; width: 100%; max-width: 48rem; margin: 0 auto; padding: 48px 24px 64px; }
main.home { justify-content: center; }

h1 { font-size: 2.25rem; line-height: 1.15; font-weight: 700; letter-spacing: -.025em; text-wrap: balance; margin-bottom: 8px; }
.role { font-size: 1.125rem; color: var(--muted); margin-bottom: 16px; }
.lead { color: color-mix(in srgb, var(--foreground) 85%, transparent); text-wrap: pretty; margin-bottom: 16px; }

/* [label: link] rows */
.contacts { display: flex; flex-wrap: wrap; gap: 8px 20px; margin-top: 24px; font-size: .875rem; }
.contacts a, .prose a { color: var(--muted); text-decoration: underline; text-underline-offset: 3px;
  text-decoration-color: var(--accent-soft); overflow-wrap: anywhere; transition: color .15s, text-decoration-color .15s; }
.contacts a:hover, .prose a:hover { color: var(--accent); text-decoration-color: var(--accent); }

.list { list-style: none; margin-top: 40px; border-top: 1px solid var(--border); }
.list li { border-bottom: 1px solid var(--border); }
.list a { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; padding: 16px 0; transition: color .15s; }
.list a:hover .t { color: var(--accent); }
.list .t { font-weight: 600; }
.list .d { color: var(--muted); font-size: .875rem; }

/* document pages */
.updated { font-size: .875rem; color: var(--muted); margin-bottom: 8px; }
.prose { color: color-mix(in srgb, var(--foreground) 85%, transparent); }
.prose h2 { margin: 40px 0 12px; font-size: 1.25rem; line-height: 1.4; font-weight: 700; letter-spacing: -.01em;
  color: var(--foreground); }
.prose h2::before { content: "## "; color: var(--accent); font-weight: 500; }
.prose h4 { margin: 24px 0 8px; font-size: 1rem; font-weight: 600; color: var(--foreground); }
.prose p, .prose ul { margin-bottom: 16px; }
.prose ul { list-style: none; }
.prose li { position: relative; padding-left: 20px; margin-bottom: 6px; }
.prose li::before { content: "-"; position: absolute; left: 0; color: var(--muted); }
.prose strong { color: var(--foreground); font-weight: 600; }
.prose code { font-family: inherit; font-size: .875em; color: var(--foreground); background: var(--card);
  border: 1px solid var(--border); border-radius: 6px; padding: 1px 6px; overflow-wrap: anywhere; }

footer { border-top: 1px solid var(--border); }
footer div { max-width: 48rem; margin: 0 auto; padding: 24px; display: flex; flex-wrap: wrap; gap: 8px 24px;
  justify-content: space-between; font-size: .8125rem; color: var(--muted); }
footer a:hover { color: var(--foreground); }

@media (min-width: 768px) {
  body { font-size: 16px; }
  h1 { font-size: 3rem; }
  .role { font-size: 1.25rem; }
  main { padding-top: 64px; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }

/* roadmap: tables, task boxes, rules */
.prose hr { border: none; border-top: 1px solid var(--border); margin: 40px 0 0; }
.prose del { color: var(--muted); }
.prose .table { overflow-x: auto; margin-bottom: 16px; }
.prose table { width: 100%; border-collapse: collapse; font-size: .875rem; }
.prose th, .prose td { text-align: start; padding: 8px 12px 8px 0; border-bottom: 1px solid var(--border); vertical-align: top; }
.prose th { color: var(--foreground); font-weight: 600; }
.prose ul ul { margin: 6px 0 0; }
.prose ul.tasks > li { padding-left: 28px; }
.prose ul.tasks > li::before { content: none; }
.prose .box { position: absolute; left: 0; top: .3em; width: 16px; height: 16px; display: grid; place-items: center;
  border: 1px solid var(--border); border-radius: 4px; font-size: 11px; line-height: 1; color: var(--background); }
.prose .task.done .box { background: var(--accent); border-color: var(--accent); }
.prose .task:not(.done) { color: var(--foreground); }

/* translation fixes page */
.tr-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 24px 0 8px; }
.tr-tools select, .tr-tools button { font: inherit; font-size: .875rem; color: var(--foreground); background: var(--card);
  border: 1px solid var(--border); border-radius: .625rem; padding: 8px 12px; cursor: pointer; }
.tr-tools button.primary { background: var(--accent); border-color: var(--accent); color: var(--background); font-weight: 600; }
.tr-tools button:disabled { opacity: .45; cursor: not-allowed; }
.tr-count { font-size: .875rem; color: var(--muted); }
.tr-note { font-size: .8125rem; color: var(--muted); min-height: 1.2em; }
.tr-list { list-style: none; margin-top: 16px; border-top: 1px solid var(--border); }
.tr-row { padding: 14px 0; border-bottom: 1px solid var(--border); display: grid; gap: 6px; }
.tr-row.changed .tr-input { border-color: var(--accent); }
.tr-row.changed .tr-key::after { content: " · edited"; color: var(--accent); }
.tr-key { font-size: .75rem; color: var(--muted); overflow-wrap: anywhere; }
.tr-en { font-size: .875rem; color: color-mix(in srgb, var(--foreground) 70%, transparent); white-space: pre-wrap; overflow-wrap: anywhere; }
.tr-input { width: 100%; font: inherit; font-size: .9375rem; line-height: 1.5; color: var(--foreground); background: var(--card);
  border: 1px solid var(--border); border-radius: .5rem; padding: 8px 10px; resize: vertical; }
.tr-input:focus { outline: 2px solid var(--accent-soft); outline-offset: 0; }

/* support form */
.sp-form { display: grid; gap: 18px; margin-top: 32px; padding: 24px; background: var(--card);
  border: 1px solid var(--border); border-radius: .625rem; }
.sp-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
@media (max-width: 600px) { .sp-2 { grid-template-columns: 1fr; } .sp-form { padding: 18px; } }
.sp-fld { display: grid; gap: 6px; min-width: 0; }
.sp-fld > span { font-size: .75rem; font-weight: 600; color: var(--muted); }
.sp-fld input, .sp-fld textarea, .sp-fld select { width: 100%; font: inherit; font-size: .9375rem; line-height: 1.5;
  color: var(--foreground); background: var(--background); border: 1px solid var(--border); border-radius: .5rem;
  padding: 10px 12px; transition: border-color .15s; }
.sp-fld select { cursor: pointer; }
.sp-fld textarea { min-height: 180px; resize: vertical; }
.sp-fld input:focus, .sp-fld textarea:focus, .sp-fld select:focus { outline: 2px solid var(--accent-soft); outline-offset: 0;
  border-color: var(--accent); }
.sp-fld [aria-invalid="true"] { border-color: #c4161c; }
.sp-check { display: flex; align-items: flex-start; gap: 10px; font-size: .8125rem; color: var(--muted); cursor: pointer; }
.sp-check input { margin-top: 4px; accent-color: var(--accent); flex-shrink: 0; }
.sp-note { font-size: .8125rem; color: var(--muted); border-left: 2px solid var(--accent-soft); padding-left: 12px; }
[dir="rtl"] .sp-note { border-left: none; border-right: 2px solid var(--accent-soft); padding-left: 0; padding-right: 12px; }
.sp-send { justify-self: start; font: inherit; font-size: .9375rem; font-weight: 600; color: var(--background);
  background: var(--accent); border: 1px solid var(--accent); border-radius: .625rem; padding: 10px 22px; cursor: pointer; }
.sp-send:hover:not(:disabled) { filter: brightness(1.08); }
.sp-send:disabled { opacity: .5; cursor: not-allowed; }
.sp-trap { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; left: -9999px; }
.status { font-size: .875rem; min-height: 0; }
.status:empty { display: none; }
.status.ok { color: #15803d; }
.status.err { color: #c4161c; }
@media (prefers-color-scheme: dark) { .status.ok { color: #2ac45c; } .status.err { color: #ff6467; } .sp-fld [aria-invalid="true"] { border-color: #ff6467; } }
.sp-form, .sp-form input, .sp-form textarea, .sp-form select, h1, .updated { font-family: "JetBrains Mono", var(--script, system-ui), ui-monospace, monospace; }

/* scripts JetBrains Mono does not cover: system fonts, no web font */
:lang(ja) { --script: "Hiragino Sans", "Yu Gothic UI", "Yu Gothic", Meiryo, "Noto Sans CJK JP", "Noto Sans JP"; }
:lang(zh-CN) { --script: "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans SC"; }
:lang(ko) { --script: "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", "Noto Sans KR"; }
:lang(hi), :lang(mr) { --script: "Nirmala UI", "Kohinoor Devanagari", "Noto Sans Devanagari"; }
:lang(bn) { --script: "Nirmala UI", "Kohinoor Bangla", "Noto Sans Bengali"; }
:lang(ta) { --script: "Nirmala UI", "Tamil Sangam MN", "Noto Sans Tamil"; }
:lang(te) { --script: "Nirmala UI", "Kohinoor Telugu", "Noto Sans Telugu"; }
:lang(ar) { --script: "Segoe UI", "Geeza Pro", "Noto Naskh Arabic", "Noto Sans Arabic"; }
:lang(ur) { --script: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Segoe UI", "Noto Naskh Arabic"; }
.tr-input:lang(ja), .tr-input:lang(zh-CN), .tr-input:lang(ko), .tr-input:lang(hi), .tr-input:lang(mr), .tr-input:lang(bn),
.tr-input:lang(ta), .tr-input:lang(te), .tr-input:lang(ar), .tr-input:lang(ur), option:lang(ja), option:lang(zh-CN),
option:lang(ko), option:lang(hi), option:lang(mr), option:lang(bn), option:lang(ta), option:lang(te), option:lang(ar),
option:lang(ur) { font-family: "JetBrains Mono", var(--script), system-ui, sans-serif; }
"""


def inline(text):
    """Escape, then apply inline Markdown. Code spans are protected first."""
    codes = []

    def keep_code(m):
        codes.append(html.escape(m.group(1)))
        return f"\x00{len(codes) - 1}\x00"

    text = re.sub(r"`([^`]+)`", keep_code, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"&lt;(https?://[^\s&]+)&gt;", r'<a href="\1">\1</a>', text)
    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", r'<a href="\2">\1</a>', text)
    # bare URLs, skipping those already inside a link
    text = re.sub(r'(?<!["=>])(https?://[^\s<]*[^\s<.,;:)])', r'<a href="\1">\1</a>', text)
    text = re.sub(r"~~(.+?)~~", r"<del>\1</del>", text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)
    return re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{codes[int(m.group(1))]}</code>", text)


def to_html(md):
    """Hero from the title and lead lines, then one template section per "##"."""
    out, para, items, rows = [], [], [], []
    lead, title = [], ""
    count = 0

    def item(text):
        """One <li>; "[x] " / "[ ] " at the start becomes a read-only task box."""
        box = re.match(r"\[([ xX])\]\s+(.*)", text)
        if not box:
            return f"<li>{inline(text)}</li>"
        done = box.group(1) != " "
        mark = "&#x2713;" if done else ""
        label = "done" if done else "not done"
        return (f'<li class="task{" done" if done else ""}"><span class="box" role="img" '
                f'aria-label="{label}">{mark}</span>{inline(box.group(2))}</li>')

    def ul(entries):
        html_items = []
        for text, sub in entries:
            li = item(text)
            if sub:
                li = li[:-5] + "\n<ul>\n" + "\n".join(item(s) for s in sub) + "\n</ul></li>"
            html_items.append(li)
        tasks = " class=\"tasks\"" if any(re.match(r"\[[ xX]\]\s", e[0]) for e in entries) else ""
        return f"<ul{tasks}>\n" + "\n".join(html_items) + "\n</ul>"

    def flush():
        if para:
            text = inline(" ".join(para))
            (lead if not count else out).append(text if not count else f"<p>{text}</p>")
            para.clear()
        if items:
            out.append(ul(items))
            items.clear()
        if rows:
            cells = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows
                     if not re.fullmatch(r"\|?[\s:|-]+\|?", r.strip())]
            head, body = cells[0], cells[1:]
            out.append('<div class="table"><table>\n<thead><tr>'
                       + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead>\n<tbody>\n"
                       + "\n".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body)
                       + "\n</tbody></table></div>")
            rows.clear()

    for line in md.splitlines():
        stripped = line.strip()
        heading = re.match(r"(#{1,3})\s+(.*)", stripped)
        if not stripped:
            flush()
        elif stripped.startswith("|"):
            if para or items:
                flush()
            rows.append(stripped)
        elif re.fullmatch(r"-{3,}", stripped):
            flush()
            if count:
                out.append("<hr>")
        elif heading:
            flush()
            level = len(heading.group(1))
            if level == 1:
                title = heading.group(2)
                continue
            if level == 2:
                count += 1
                out.append(f"<h2>{inline(heading.group(2))}</h2>")
            else:
                out.append(f"<h4>{inline(heading.group(2))}</h4>")
        elif items and line.startswith((" ", "\t")) and re.match(r"[-*]\s+", stripped):
            items[-1][1].append(re.sub(r"^[-*]\s+", "", stripped))   # nested item
        elif re.match(r"[-*]\s+", stripped):
            if para or rows:
                flush()
            items.append([re.sub(r"^[-*]\s+", "", stripped), []])
        elif items and line.startswith((" ", "\t")):
            if items[-1][1]:
                items[-1][1][-1] += " " + stripped     # wrapped nested item
            else:
                items[-1][0] += " " + stripped         # wrapped list item
        else:
            if items:
                flush()
            para.append(stripped)
    flush()

    # "Privacy Policy - Airlock Extension" -> "Privacy Policy"
    short = re.sub(r"\s+-\s+.*$", "", title)
    hero = (f'<h1>{inline(short)}</h1>'
            f'<p class="updated">{"<br>".join(lead)}</p>')
    return title, f'<main>{hero}\n<div class="prose">\n' + "\n".join(out) + "\n</div></main>"


def page(title, lang, current, body, scripts=()):
    items = ([("index.html", "Home")] + [(dest, label) for dest, _, label in PAGES.values()]
             + [("translate.html", "Translations"), ("support.html", "Support")])
    links = "\n".join(
        f'<li><a href="{href}"{" aria-current=\"page\"" if href == current else ""}>{label}</a></li>'
        for href, label in items
    )
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="fonts/jetbrains-mono-latin-wght.woff2" as="font" type="font/woff2" crossorigin>
<style>{CSS}</style>
</head>
<body>
<nav><ul>
{links}
</ul></nav>
{body}
<footer><div><span>Airlock · MIT licence</span>
<a href="{REPO}">github.com/kiyomasanaki/airlock</a></div></footer>
{"".join(f'<script src="{s}"></script>' + chr(10) for s in scripts)}</body>
</html>
"""


INDEX = f"""<main class="home">
<h1>Airlock</h1>
<p class="role">Chrome extension · built for ADHD</p>
<p class="lead">A buffer zone between an impulse and the action it triggers. Capture the idea with one
shortcut instead of diving into it, then decide: switch, queue or drop.</p>
<p class="lead">100% local, zero telemetry, no account.</p>
<div class="contacts">
<div>[github: <a href="{REPO}">kiyomasanaki/airlock</a>]</div>
<div>[licence: <a href="{REPO}/blob/main/LICENSE">MIT</a>]</div>
</div>
<ul class="list">
<li><a href="privacy-policy.html"><span class="t">Privacy policy</span><span class="d">What Airlock stores, and what never leaves your machine.</span></a></li>
<li><a href="legal-notice.html"><span class="t">Legal notice</span><span class="d">Publisher, hosting, licence.</span></a></li>
<li><a href="roadmap.html"><span class="t">Roadmap</span><span class="d">What is done, what comes next, and the rules that keep Airlock small.</span></a></li>
<li><a href="translate.html"><span class="t">Translations</span><span class="d">Correct the interface in your language, line by line.</span></a></li>
<li><a href="support.html"><span class="t">Support</span><span class="d">A bug, an idea, a question: write to the author.</span></a></li>
</ul>
</main>"""


TRANSLATE = f"""<main>
<h1>Translations</h1>
<p class="updated">Airlock speaks 20 languages. The translations were generated automatically, so some
sentences may sound wrong in context. Correct any line below, then send your changes.</p>
<div class="prose">
<p>Nothing is sent while you edit: your corrections stay in this browser. When you are done, open a
pre-filled GitHub issue that holds only the lines you changed, or copy the same text and paste it
wherever you like.</p>
</div>
<div class="tr-tools">
<label for="lang" class="tr-count">Language</label>
<select id="lang"></select>
<span class="tr-count" id="count" aria-live="polite"></span>
</div>
<div class="tr-tools">
<button class="primary" id="btnIssue" type="button">Open a GitHub issue</button>
<button id="btnCopy" type="button">Copy</button>
<button id="btnReset" type="button">Discard my corrections</button>
</div>
<p class="tr-note" id="copied" aria-live="polite"></p>
<p class="tr-note" id="tooLong" hidden>Too many lines for a link: use Copy, then paste the text in a
<a href="{REPO}/issues/new">new issue</a>.</p>
<ol class="tr-list" id="rows"></ol>
</main>"""


# The English text is there for a first paint; docs/support.js translates it.
SUPPORT = """<main>
<h1 data-i18n="supportHeading">Support</h1>
<p class="updated" data-i18n="supportIntro">A bug, an idea, a question about Airlock? Write it here: the message goes
straight to the author, who answers at the email address you give.</p>
<form class="sp-form" id="form" novalidate>
<div class="sp-2">
<label class="sp-fld"><span data-i18n="supportName">Name (optional)</span>
<input type="text" id="fName" maxlength="100" autocomplete="name"></label>
<label class="sp-fld"><span data-i18n="supportEmail">Your email, for the answer</span>
<input type="email" id="fEmail" maxlength="200" autocomplete="email" required></label>
</div>
<label class="sp-fld"><span data-i18n="supportTopic">Topic</span>
<select id="fTopic">
<option value="bug" data-i18n="supportTopicBug">Something does not work</option>
<option value="idea" data-i18n="supportTopicIdea">An idea or a suggestion</option>
<option value="question" data-i18n="supportTopicQuestion">A question</option>
<option value="translation" data-i18n="supportTopicTranslation">A translation to fix</option>
<option value="other" data-i18n="supportTopicOther">Something else</option>
</select></label>
<label class="sp-fld"><span data-i18n="supportMessage">Message</span>
<textarea id="fMessage" rows="8" maxlength="5000" required data-i18n-placeholder="supportMessagePh"
placeholder="What happened, what you expected, how to see it again…"></textarea></label>
<input type="checkbox" id="fBot" class="sp-trap" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="sp-check"><input type="checkbox" id="fDiag" checked>
<span data-i18n="supportDiag">Add the Airlock version, the Chrome version and the interface language (helps to fix a bug)</span></label>
<p class="sp-note" data-i18n="supportPrivacy">Only what you write in this form is sent, through the Web3Forms service
that delivers the email. Your focus, queue and history never leave your browser.</p>
<button type="submit" class="sp-send" id="btnSend" data-i18n="supportSend">Send</button>
<p class="status" id="status" role="status" aria-live="polite"></p>
</form>
</main>"""


def copy_strings():
    """The extension's string files, served next to translate.html."""
    shutil.copyfile(ROOT / "js" / "i18n.js", DOCS / "i18n.js")
    out = DOCS / "locales"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir()
    for f in sorted((ROOT / "js" / "locales").glob("*.js")):
        shutil.copyfile(f, out / f.name)
    manifest = {}
    for d in sorted((ROOT / "_locales").iterdir()):
        data = json.loads((d / "messages.json").read_text(encoding="utf-8"))
        manifest[d.name.replace("_", "-")] = {k: v["message"] for k, v in data.items()}
    (DOCS / "locales.js").write_text(
        "// GENERATED by docs/build.py from _locales/*/messages.json: do not edit.\n"
        f"const AIRLOCK_MANIFEST_STRINGS = {json.dumps(manifest, ensure_ascii=False, indent=1)};\n",
        encoding="utf-8")
    return ["i18n.js"] + [f"locales/{f.name}" for f in sorted(out.glob("*.js"))] + ["locales.js", "translate.js"]


def main():
    for src, (dest, lang, _) in PAGES.items():
        title, body = to_html((DOCS / src).read_text(encoding="utf-8"))
        (DOCS / dest).write_text(page(title, lang, dest, body), encoding="utf-8")
        print(f"docs/{dest}")
    (DOCS / "index.html").write_text(page("Airlock", "en", "index.html", INDEX), encoding="utf-8")
    scripts = copy_strings()
    (DOCS / "translate.html").write_text(
        page("Translations - Airlock", "en", "translate.html", TRANSLATE, scripts), encoding="utf-8")
    print("docs/translate.html")
    (DOCS / "support.html").write_text(
        page("Support - Airlock", "en", "support.html", SUPPORT, ["i18n.js", "support.js"]), encoding="utf-8")
    print("docs/support.html")
    # serve the files as they are, without Jekyll processing
    (DOCS / ".nojekyll").write_text("", encoding="utf-8")
    print("docs/index.html")


if __name__ == "__main__":
    main()
