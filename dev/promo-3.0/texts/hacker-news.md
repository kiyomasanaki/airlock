# Hacker News (Show HN)

Langue : anglais. Lien : https://news.ycombinator.com/submit
Règles : https://news.ycombinator.com/showhn.html
- Le titre commence par « Show HN: ». Quelque chose que les gens peuvent essayer tout de
  suite (la démo du site s'y prête bien).
- Une nouvelle version n'est acceptée que si elle est vraiment différente : la 3.0 est une
  refonte complète, c'est défendable, mais si Airlock a déjà eu un Show HN, attends un vrai
  saut de fonctionnalités plutôt qu'un changement de look.
- Pas de superlatifs, pas de points d'exclamation. Réponds aux commentaires sans faire de
  promotion.
- Pas d'image : uniquement le titre, le lien et le premier commentaire.

## Titre (80 caractères max)

Show HN: Airlock, a Chrome extension that asks "does this go first?" (ADHD)

## URL

https://kiyomasanaki.github.io/airlock/demo.html

(la démo s'essaie sans rien installer ; le dépôt est donné dans le commentaire)

## Premier commentaire, à poster juste après

I built Airlock for the moment an idea interrupts what you're doing and feels urgent enough to follow. It's aimed first at people with ADHD.

Ctrl+Shift+E opens a small popup from any tab. You type the idea. If you already have a focus, you answer one question before the idea can take over: switch (it becomes the focus, the old one goes to the top of the queue), queue, or drop. No answer within 20 seconds, or the popup closed: it goes to the queue, so nothing is lost.

Version 3 is a redesign of the whole UI, and a few things in it may be interesting here:

- No build step and no dependencies: plain HTML, CSS and JS, Manifest V3. Each surface (popup, wide view, options, reminder card) talks to chrome.storage.local directly and they stay in sync through storage.onChanged only.
- The demo linked above is the real popup: the site copies the extension's files and swaps the chrome.* APIs for a small shim backed by localStorage. Nothing is sent anywhere.
- 20 languages, switchable live without a reload. Pages load only the active language file; the content script and the service worker get a generated subset, since they can't load more later.
- The queue reorders with plain HTML5 drag and drop; the other rows glide out of the way with a small FLIP helper (Web Animations API, about 30 lines).
- No telemetry at all. The only network call is optional: "generate steps with Claude" goes through a native messaging host that runs `claude -p` locally under your own account, and only the one item you act on is sent.

Source (MIT): https://github.com/kiyomasanaki/airlock
Chrome Web Store: https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl

Happy to hear what gets in the way. Features only get added when real use asks for them.
