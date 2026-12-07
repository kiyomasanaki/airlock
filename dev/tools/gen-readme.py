#!/usr/bin/env python3
"""Builds the READMEs: one template, one string file per language.

  dev/readme/template.md   the page, with {{key}} placeholders
  dev/readme/<code>.json   the strings of one language (en.json is the reference)

Output (20 languages, the same as the extension):
  README.md                          English
  README.fr.md                       French, with its own images (.github/readme/fr/)
  .github/readme/lang/README_<code>.md   the 18 others, with the English images

The labels of the app (switch, queue, undo, action plan...) are not repeated in
the string files: they are read from the extension's own language files, so the
README says what the app says.

Usage:
  python3 dev/tools/gen-readme.py                 write the 20 READMEs
  python3 dev/tools/gen-readme.py --check [code]  validate the string files only
  python3 dev/tools/gen-readme.py --allow-missing build the languages that exist
"""
import json
import re
import sys
from pathlib import Path
from urllib.parse import quote

sys.path.insert(0, str(Path(__file__).resolve().parent))
import locales  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
SRC = REPO / "dev" / "readme"
LANG_DIR = REPO / ".github" / "readme" / "lang"

SITE = "https://kiyomasanaki.github.io/airlock"
URLS = {
    "store_url": "https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl",
    "demo_url": f"{SITE}/demo.html",
    "translate_url": f"{SITE}/translate.html",
    "roadmap_url": f"{SITE}/roadmap.html",
    "privacy_url": f"{SITE}/privacy-policy.html",
    "legal_url": f"{SITE}/legal-notice.html",
    "support_url": f"{SITE}/support.html",
}
OPTIONAL = {"n_code"}          # only the English page has the developer section
DASHES = ("—", "–")  # em and en dash: never, in any text of this project


def languages():
    """[(code, native name)] in the order of the extension's language table."""
    text = (REPO / "extension" / "js" / "i18n.js").read_text(encoding="utf-8")
    return re.findall(r"^\s*'([A-Za-z-]+)':\s*\{ native: '([^']+)'", text, re.M)


def load(code):
    path = SRC / f"{code}.json"
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def tokens(s):
    return sorted(t for t in re.findall(r"\{([a-z_]+)\}", s) if t in URLS or t == "en_readme")


def check(code, strings, ref):
    """Problems of one string file against the English one."""
    errors = []
    for k in sorted(set(ref) - set(strings) - OPTIONAL):
        errors.append(f"missing key: {k}")
    for k in sorted(set(strings) - set(ref)):
        errors.append(f"unknown key: {k}")
    for k, v in strings.items():
        if k not in ref:
            continue
        r = ref[k]
        if not isinstance(v, str) or not v.strip():
            errors.append(f"{k}: empty")
            continue
        if any(d in v for d in DASHES):
            errors.append(f"{k}: em or en dash (use a comma, a colon or a hyphen)")
        if tokens(v) != tokens(r):
            errors.append(f"{k}: link tokens differ {tokens(r)} -> {tokens(v)}")
        if sorted(re.findall(r"</?[a-zA-Z][a-zA-Z0-9]*", v)) != sorted(re.findall(r"</?[a-zA-Z][a-zA-Z0-9]*", r)):
            errors.append(f"{k}: HTML tags differ")
        if v.count("`") != r.count("`"):
            errors.append(f"{k}: backticks differ")
        if k.startswith("d_") and '"' in v:
            errors.append(f"{k}: no double quote in a diagram label")
        if code != "en" and v == r and len(r) > 40:
            errors.append(f"{k}: still the English text")
    return errors


def shield(text):
    """A shields.io badge path segment: '-' and '_' are separators there."""
    return quote(text.replace("-", "--").replace("_", "__"), safe="")


def build(code, strings, langs, app):
    en = code == "en"
    in_lang_dir = not (code in ("en", "fr"))
    root = "../../../" if in_lang_dir else ""
    imgbase = "../" if in_lang_dir else ".github/readme/"

    def link(c):
        if in_lang_dir:
            return "../../../README.md" if c == "en" else "../../../README.fr.md" if c == "fr" else f"README_{c}.md"
        return "README.md" if c == "en" else "README.fr.md" if c == "fr" else f".github/readme/lang/README_{c}.md"

    langline = " · ".join(
        f"<b>{name}</b>" if c == code else f'<a href="{link(c)}">{name}</a>' for c, name in langs)
    page = (SRC / "template.md").read_text(encoding="utf-8")

    # {{#en}}...{{/en}} (English page only) and {{#tr}}...{{/tr}} (translations only)
    def keep(m):
        return m.group(2) if (m.group(1) == "en") == en else ""
    page = re.sub(r"^\{\{#(en|tr)\}\}\n(.*?)^\{\{/\1\}\}\n", keep, page, flags=re.S | re.M)
    page = re.sub(r"\{\{#(en|tr)\}\}(.*?)\{\{/\1\}\}", keep, page, flags=re.S)

    def text(key):
        return strings.get(key, key)          # a literal such as "20" or "MIT" stays as it is

    def badge(m):
        label, msg, color = m.group(1), m.group(2), m.group(3)
        return (f'<img alt="{text(label)}: {text(msg)}" '
                f'src="https://img.shields.io/badge/{shield(text(label))}-{shield(text(msg))}-{color}?style=for-the-badge">')

    def cta(m):
        label, msg, color, logo = m.groups()
        extra = "&logo=googlechrome&logoColor=white" if logo else ""
        return (f'<img alt="{text(label)}" height="40" '
                f'src="https://img.shields.io/badge/{shield(text(label))}-{shield(text(msg))}-{color}?style=for-the-badge{extra}">')

    page = re.sub(r"\{\{badge:([a-z_]+)\|([A-Za-z0-9_]+)\|([0-9a-f]{6})\}\}", badge, page)
    page = re.sub(r"\{\{cta:([a-z_]+)\|([a-z_]+)\|([0-9a-f]{6})\|(logo)?\}\}", cta, page)
    page = re.sub(r"\{\{app\.([A-Za-z]+)\}\}", lambda m: app[m.group(1)], page)
    fixed = {"imgbase": imgbase, "imgsub": "fr/" if code == "fr" else "", "root": root, "langline": langline,
             "banner": "banner-fr.webp" if code == "fr" else "banner.webp"}
    page = re.sub(r"\{\{([A-Za-z0-9_]+)\}\}", lambda m: fixed[m.group(1)] if m.group(1) in fixed else strings[m.group(1)], page)
    urls = dict(URLS, en_readme=link("en"))
    page = re.sub(r"\{([a-z_]+)\}", lambda m: urls.get(m.group(1), m.group(0)), page)
    left = re.findall(r"\{\{[^}]*\}\}", page.replace('{{"', ""))
    if left:
        raise SystemExit(f"{code}: unresolved placeholders {left}")
    return page


def out_path(code):
    if code == "en":
        return REPO / "README.md"
    if code == "fr":
        return REPO / "README.fr.md"
    return LANG_DIR / f"README_{code}.md"


def main():
    args = sys.argv[1:]
    check_only = "--check" in args
    allow_missing = "--allow-missing" in args
    only = [a for a in args if not a.startswith("--")]
    langs = languages()
    ref = load("en")
    all_strings = locales.read_all()
    problems = 0
    built = []
    for code, _ in langs:
        if only and code not in only:
            continue
        strings = load(code)
        if strings is None:
            if allow_missing or check_only:
                print(f"{code}: no string file, skipped")
                continue
            raise SystemExit(f"{code}: dev/readme/{code}.json is missing (use --allow-missing)")
        errors = check(code, strings, ref) if code != "en" else []
        for e in errors:
            print(f"{code}: {e}")
        problems += len(errors)
        if errors or check_only:
            continue
        app = {k: all_strings.get(code, {}).get(k) or all_strings["en"][k]
               for k in ("btnSwitch", "btnQueue", "btnDrop", "undo", "methodBtn", "wideBtn", "supportBtn", "themeMenuBtn")}
        page = build(code, strings, langs, app)
        path = out_path(code)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(page, encoding="utf-8")
        built.append(str(path.relative_to(REPO)))
    for b in built:
        print("wrote", b)
    if problems:
        raise SystemExit(f"{problems} problem(s)")
    if check_only:
        print("string files OK")


if __name__ == "__main__":
    main()
