# Indie Hackers

Lien : https://www.indiehackers.com (bouton « New post », groupe « Building in public »
ou « Show IH »).
Langue : anglais. Image : `images/en/before-after-1200x675.png`.
Ce public aime les chiffres et les décisions : si tu as des chiffres d'installations
du Chrome Web Store, ajoute-les au début (le tableau de bord développeur les donne).

---

**Titre**
I rebuilt the UI of my free ADHD Chrome extension. Here's what I kept and what I refused to add

**Texte**
Airlock is a free, open-source Chrome extension for one moment: an idea interrupts what you're doing and feels urgent enough to follow. Ctrl+Shift+E captures it, and if you already have a focus you answer one question: does this go first? Switch, queue or drop.

Version 3 is a full redesign. A few decisions behind it:

**What changed**
- Four themes instead of light/dark, and a softer, raised look.
- The question appears as soon as you start typing. One click captures and answers.
- Drag to reorder, with the rest of the queue gliding out of the way.
- One meaning per colour. Drop is grey, never red: dropping is a legitimate answer.

**What I refused**
- An account, sync, or any analytics. Not even anonymised. It's the main promise, so it doesn't move.
- Streaks, scores, reminders that nag. They work against the people this is for.
- Features "just in case". The popup isn't allowed to grow; heavier things go to the Options page, and only when real use asks for them.

**Stack**
Plain HTML/CSS/JS, no build step, no dependencies, Manifest V3, 20 languages switchable live. The website runs the real popup with a small shim for the chrome.* APIs, so people can try it before installing: https://kiyomasanaki.github.io/airlock/demo.html

Code (MIT): https://github.com/kiyomasanaki/airlock

The open question for me: with no analytics at all, feedback has to come from people. If you try it, I'd like to know where it gets in your way.
