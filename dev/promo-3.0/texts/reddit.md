# Reddit

**Avant chaque post : lis les règles affichées dans la barre latérale du subreddit, le jour
même.** Elles changent, et les copies trouvées en ligne peuvent être anciennes. Dis toujours
que tu es l'auteur. Un post par subreddit, espacés de quelques jours, jamais le même texte
collé partout : adapte la première phrase au public.

| Subreddit | Autopromo | Ce qu'on poste |
|---|---|---|
| r/chrome_extensions | admise, c'est le but du sub | post A + vidéo |
| r/SideProject | admise | post B + image avant/après |
| r/opensource | admise si le projet est libre (MIT : oui) | post C |
| r/ADHD_Programmers | règles non confirmées : écris aux modérateurs avant | post D, seulement après leur accord |
| r/TDAH (francophone) | à vérifier sur place | post E (fr), seulement si autorisé |
| r/ADHD | **interdite** (règle « No advertising / self promotion », bannissement) | ne rien poster |
| r/productivity | **interdite** d'après les copies des règles ; un salon d'autopromo existe sur leur Discord | ne rien poster sur le sub |

---

## Post A : r/chrome_extensions

**Titre**
I redesigned my ADHD-friendly capture extension from scratch (v3): four themes, answer as you type, drag to reorder

**Média** : `images/en/demo-1280x800.mp4` (vidéo), ou `images/en/social-1200x675.png`

**Texte**
Airlock puts a buffer between an impulse and the action it triggers. Ctrl+Shift+E from any tab, type the idea, and if you already have a focus it asks one question: does this go first? Switch, queue or drop (keys 1, 2, 3).

Version 3 is a full redesign:
- four themes (two light, two dark, or follow the system)
- the question appears as soon as you start typing; one click captures and answers
- drag an idea by its dots and the others slide out of the way
- green = switch, blue = queue, grey = drop. Dropping is never shown as a failure.

Still 100% local (chrome.storage.local), no account, no telemetry, open source (MIT), 20 languages, no build step.

Try the real popup without installing: https://kiyomasanaki.github.io/airlock/demo.html
Store: https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl

I'm the developer, feedback welcome, especially on what gets in your way.

---

## Post B : r/SideProject

**Titre**
Airlock 3.0: I rebuilt the whole UI of my little anti-distraction extension

**Média** : `images/en/before-after-1200x675.png`

**Texte**
Airlock is a Chrome extension for people who lose their afternoon to "one quick idea". You capture the idea with Ctrl+Shift+E, then decide in one keystroke whether it goes first, waits in a queue, or gets dropped.

The 2.x look was flat and a bit austere (left of the picture). 3.0 is a full redesign (right): soft raised surfaces, four themes, the question showing up as you type, drag and drop with the rows gliding out of the way.

A few constraints I kept: no build step, no dependencies, no server, no telemetry, and the popup is not allowed to grow. Everything heavier goes to the Options page.

Demo in the browser: https://kiyomasanaki.github.io/airlock/demo.html
Code: https://github.com/kiyomasanaki/airlock

Happy to answer questions about the design or the code.

---

## Post C : r/opensource

**Titre**
Airlock 3.0, a local-only Chrome extension to stop impulses from hijacking your focus (MIT, no telemetry)

**Média** : `images/en/social-1200x675.png`

**Texte**
Airlock is MIT-licensed and has no server and no telemetry of any kind: everything is in chrome.storage.local, with JSON export and import.

What it does: Ctrl+Shift+E captures an idea from any tab; if you already have a focus, you choose switch, queue or drop before the idea can take over. Designed first for people with ADHD.

3.0 is a full redesign (four themes, answers as you type, drag to reorder). Plain HTML/CSS/JS, Manifest V3, 20 languages with community corrections through a small page on the site: https://kiyomasanaki.github.io/airlock/translate.html

Repo: https://github.com/kiyomasanaki/airlock
Demo: https://kiyomasanaki.github.io/airlock/demo.html

Contributions to translations are the most useful thing right now.

---

## Post D : r/ADHD_Programmers (après accord des modérateurs)

**Message aux modérateurs**
Hi, I'm the developer of Airlock, a free, open-source (MIT) Chrome extension designed for people with ADHD: it puts a "does this go first?" question between an impulse and the action. No account, no tracking, nothing to buy. Would a single post presenting version 3 be OK here? Happy to follow any format you prefer.

**Titre**
I made a free, local-only Chrome extension that asks "does this go first?" before an idea hijacks my focus

**Texte**
The pattern it targets: you're in the middle of something, an idea pops up, you follow it, and two hours later the original task is gone.

Airlock: Ctrl+Shift+E from any tab, type the idea. If you already have a focus, one question: switch, queue or drop (keys 1, 2, 3, or a click). No answer in 20 seconds and it queues itself, so nothing is lost and you're not stuck deciding. Dropping is a normal answer: no streaks, no score, no guilt.

Version 3 redesigned everything (four themes, calmer colours, drag to reorder). Free, open source, nothing leaves your browser.

Try it in the browser: https://kiyomasanaki.github.io/airlock/demo.html
Code: https://github.com/kiyomasanaki/airlock

Curious whether this matches how it goes for you, or not at all.

---

## Post E : r/TDAH (en français, si les règles l'autorisent)

**Titre**
J'ai fait une extension Chrome gratuite qui demande « ça passe en premier ? » avant qu'une idée ne t'embarque

**Média** : `images/fr/demo-1280x800.mp4`

**Texte**
Le scénario : tu es en train de faire quelque chose, une idée arrive, tu la suis, et deux heures plus tard la tâche de départ a disparu.

Airlock : Ctrl+Maj+E depuis n'importe quel onglet, tu tapes l'idée. Si tu as déjà un focus, une seule question : je switch, file d'attente ou laisser tomber (touches 1, 2, 3, ou un clic). Sans réponse au bout de 20 secondes, l'idée part dans la file : rien n'est perdu, et tu n'as pas à trancher sur le moment. Laisser tomber est une réponse normale : pas de séries, pas de score, pas de culpabilité.

La version 3 est une refonte complète (quatre thèmes, des couleurs plus calmes, la file qu'on range en glissant). Gratuit, open source, rien ne sort de ton navigateur.

À essayer sans installer : https://kiyomasanaki.github.io/airlock/demo.html
Code : https://github.com/kiyomasanaki/airlock

Je suis le développeur ; dis-moi si ça colle à ce que tu vis, ou pas du tout.
