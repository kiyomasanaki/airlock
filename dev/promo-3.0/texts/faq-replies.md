# Réponses toutes prêtes aux questions qui reviendront

À adapter, pas à coller mécaniquement : sur Reddit et Hacker News, une réponse copiée se
repère. Anglais puis français.

---

**Firefox / Safari ?**
EN: Chrome and Chromium browsers only for now. A Firefox port is possible (Manifest V3 is close), but the roadmap only adds things when real use asks for them, so a +1 on a GitHub issue genuinely helps decide.
FR : Chrome et les navigateurs Chromium seulement pour l'instant. Un portage Firefox est possible, mais la feuille de route n'ajoute que ce que l'usage réel demande : un +1 sur une issue GitHub aide vraiment à décider.

**Why not just use a to-do app?**
EN: A to-do app asks you to open it, pick a list, fill fields. Airlock asks for one thing, the text, and one decision, right where the impulse happens. It's not a task manager; it's the step before one.
FR : Une appli de tâches demande de l'ouvrir, choisir une liste, remplir des champs. Airlock demande une seule chose, le texte, et une seule décision, là où l'impulsion arrive. Ce n'est pas un gestionnaire de tâches, c'est l'étape d'avant.

**Is my data sent anywhere?**
EN: No. Everything is in chrome.storage.local. No server, no account, no analytics. The one optional exception is "generate steps with Claude", which runs Claude Code on your own machine through native messaging and only sends the single item you act on. The code is open if you want to check.
FR : Non. Tout est dans chrome.storage.local. Pas de serveur, pas de compte, pas de statistiques. Seule exception, optionnelle : « générer les étapes avec Claude », qui lance Claude Code sur ta machine via la messagerie native et n'envoie que l'idée concernée. Le code est ouvert si tu veux vérifier.

**Why does it need access to claude.ai?**
EN: Only to show the small reminder card with your current focus when you open a new conversation, the moment context-switching usually happens. It doesn't read the page. Access to other sites is optional and only asked for if you turn the reminder on everywhere.
FR : Seulement pour afficher la petite carte qui rappelle ton focus quand tu ouvres une nouvelle conversation, le moment où l'on change de contexte. Elle ne lit pas la page. L'accès aux autres sites est optionnel et n'est demandé que si tu actives le rappel partout.

**Chrome says "not trusted by Enhanced Safe Browsing".**
EN: That message is about the developer account being new, not the extension; it goes away on its own after a few months. The extension went through Chrome Web Store review, and the source is public.
FR : Ce message concerne la nouveauté du compte développeur, pas l'extension ; il disparaît de lui-même au bout de quelques mois. L'extension est passée par l'examen du Chrome Web Store, et le code est public.

**The shortcut doesn't work.**
EN: Another extension or app probably already uses Ctrl+Shift+E. Airlock shows a "!" badge in that case; you can pick another shortcut at chrome://extensions/shortcuts. One click on the icon does the same meanwhile.
FR : Une autre extension ou appli utilise sans doute déjà Ctrl+Shift+E. Airlock affiche alors un badge « ! » ; tu peux choisir un autre raccourci dans chrome://extensions/shortcuts. En attendant, un clic sur l'icône fait la même chose.

**Will it stay free? Is there a paid plan?**
EN: It's free and MIT-licensed. There's no paid plan and no account to create.
FR : C'est gratuit et sous licence MIT. Pas d'offre payante, pas de compte à créer.

**Can you add X (sync, mobile, reminders, stats)?**
EN: Maybe, if enough people actually need it. Sync and stats go against the local-only, no-tracking promise, so those are unlikely. Notifications and streaks are left out on purpose: they work against the people this is for.
FR : Peut-être, si assez de gens en ont vraiment besoin. La synchro et les statistiques vont contre la promesse « tout en local, aucun pistage », donc c'est peu probable. Les notifications et les séries sont exclues exprès : elles jouent contre les personnes à qui l'outil s'adresse.

**The translation in my language is off.**
EN: Thanks for telling me. You can fix any line here and it opens a pre-filled GitHub issue: https://kiyomasanaki.github.io/airlock/translate.html
FR : Merci de le signaler. Tu peux corriger n'importe quelle ligne ici, ça ouvre une issue GitHub pré-remplie : https://kiyomasanaki.github.io/airlock/translate.html
