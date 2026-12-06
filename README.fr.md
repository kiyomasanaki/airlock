<p align="center"><sub><a href="README.md">🇬🇧 English</a> &nbsp;·&nbsp; <b>🇫🇷 Français</b></sub></p>

<p align="center">
  <img src=".github/readme/banner-fr.webp" alt="Airlock : sas de concentration et contrôle des impulsions pour le TDAH" width="100%">
</p>

<h3 align="center">Ton cerveau lance des idées. Airlock les attrape.</h3>

<p align="center">
  Une extension Chrome qui place un <b>sas de 2 secondes</b> entre une impulsion et l'action qu'elle déclenche.<br>
  Pensée pour les cerveaux TDAH. 100 % local. Zéro télémétrie.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl"><img alt="Chrome Web Store" src="https://img.shields.io/chrome-web-store/v/cglobkabnahkkfhliljpipdneaijadcl?style=for-the-badge&label=Chrome%20Web%20Store&color=4497da&logo=googlechrome&logoColor=white"></a>
  <a href="https://kiyomasanaki.github.io/airlock/demo.html"><img alt="Essayer la démo" src="https://img.shields.io/badge/Essayer%20la%20d%C3%A9mo-dans%20ton%20navigateur-f59e0b?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
  <img alt="20 langues" src="https://img.shields.io/badge/langues-20-d946ef?style=for-the-badge">
  <img alt="Aucune télémétrie" src="https://img.shields.io/badge/t%C3%A9l%C3%A9m%C3%A9trie-aucune-00bc7d?style=for-the-badge">
  <img alt="Zéro dépendance" src="https://img.shields.io/badge/d%C3%A9pendances-0-8b5cf6?style=for-the-badge">
  <img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-22d3ee?style=for-the-badge">
</p>

<p align="center">
  <a href="#-ça-te-parle">🧠 Pourquoi</a> &nbsp;·&nbsp;
  <a href="#-joue-ici">🎮 Jouer</a> &nbsp;·&nbsp;
  <a href="#-ce-que-ça-fait">✨ Fonctions</a> &nbsp;·&nbsp;
  <a href="#-installer">🚀 Installer</a> &nbsp;·&nbsp;
  <a href="#-faq">💬 FAQ</a> &nbsp;·&nbsp;
  <a href="#-sous-le-capot">🛠️ Code</a>
</p>

<br>

<p align="center">
  <img src=".github/readme/fr/demo.webp" alt="Airlock en action : une idée est capturée avec Ctrl+Maj+E, Airlock demande si elle passe en premier, la touche 2 la met en file, la touche 3 laisse tomber la suivante" width="100%">
  <br><sub>Le vrai popup, pas une maquette. Capturer, décider, se remettre au travail.</sub>
</p>

---

## 🧠 Ça te parle

- [x] Tu as ouvert un onglet pour vérifier un truc. Quarante minutes plus tard, tu as trois nouveaux projets et plus aucune idée du truc en question.
- [x] Une idée géniale a surgi en pleine tâche. Tu l'as suivie. La tâche n'a pas survécu.
- [x] Ta liste de choses à faire vit dans six applis, deux carnets et un post-it sur le frigo.
- [ ] Tu te souviens de ce que tu faisais avant cette dernière idée.

Avec un TDAH, une nouvelle idée ne ressemble pas à une distraction. Elle ressemble à **la chose la plus importante au monde, tout de suite**.

Airlock ne combat pas ce ressenti. Il donne à l'idée une porte où frapper : attrapée en deux secondes, notée, mise en balance avec ce que tu es en train de faire. Puis tu y retournes.

> [!NOTE]
> **Pourquoi « Airlock » ?** Sur un vaisseau spatial, l'airlock (le sas) est la petite chambre entre deux portes. Rien ne passe de l'extérieur à l'intérieur sans la traverser d'abord. Ton focus, c'est l'intérieur.

---

## 🎮 Joue ici

> Tu rédiges un rapport. Ça avance bien. Et puis, sorti de nulle part :
>
> 💭 *« Il faudrait que je cherche des vols pour Lisbonne. »*
>
> **Elle passe en premier ?** Choisis ta réponse 👇

<details>
<summary><kbd>&nbsp;1&nbsp;</kbd> &nbsp;<b>je switch</b> : Lisbonne ne peut pas attendre</summary>
<br>

✈️ Lisbonne devient ton focus. Le rapport n'est pas perdu : il attend **en tête de la file**, premier servi dès que tu as fini. Bon voyage.

</details>

<details>
<summary><kbd>&nbsp;2&nbsp;</kbd> &nbsp;<b>file d'attente</b> : plus tard, mais je ne veux pas l'oublier</summary>
<br>

📋 Lisbonne part dans la file, bien au chaud. Tu es de retour sur le rapport en moins de deux secondes, et l'idée sera encore là ce soir.

</details>

<details>
<summary><kbd>&nbsp;3&nbsp;</kbd> &nbsp;<b>laisser tomber</b> : c'était juste une pensée qui passait</summary>
<br>

🫧 Pouf. Disparue, et c'est une très bonne réponse. Pas de culpabilité, pas de série à ne pas briser, pas de « tu as abandonné 12 idées cette semaine ». Changé d'avis ? **annuler** reste à l'écran quelques secondes.

</details>

<sub>Tu n'as rien choisi ? Dans Airlock, après 20 secondes sans réponse (ou si tu fermes le popup), l'idée part dans la file. Rien de ce que tu captures n'est jamais perdu.</sub>

### Toute la boucle, en une image

```mermaid
flowchart LR
    idea(["💡 Une idée surgit"]):::idea
    lock{{"🚪 Elle passe en premier ?"}}:::lock
    focus["🎯 Elle devient ton focus<br/>l'ancien attend en tête de file"]:::switch
    queue["📋 Elle attend son tour<br/>tu continues"]:::queue
    drop["🫧 Disparue<br/>et c'est très bien"]:::drop
    idea -- "Ctrl+Maj+E, taper, Entrée" --> lock
    lock -- "1 · je switch" --> focus
    lock -- "2 · file d'attente" --> queue
    lock -- "3 · laisser tomber" --> drop
    lock -. "pas de réponse en 20 s" .-> queue
    classDef idea fill:#2a1638,stroke:#d946ef,stroke-width:2px,color:#fafafa
    classDef lock fill:#0b2230,stroke:#22d3ee,stroke-width:2px,color:#fafafa
    classDef switch fill:#0f2536,stroke:#4497da,stroke-width:2px,color:#fafafa
    classDef queue fill:#0a2a20,stroke:#00bc7d,stroke-width:2px,color:#fafafa
    classDef drop fill:#1c1c21,stroke:#8e8e96,stroke-width:2px,color:#d4d4d8
```

---

## ✨ Ce que ça fait

<table>
<tr>
<td width="33%" valign="top">

### ⚡ Capture en 2 secondes
<kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd> depuis n'importe quel onglet (<kbd>Cmd</kbd> sur Mac), tu tapes, <kbd>Entrée</kbd>. Rien d'autre à remplir.

</td>
<td width="33%" valign="top">

### 🎯 Un seul focus
Une seule chose est « maintenant ». Elle reste sous tes yeux : dans le popup, dans l'info-bulle de l'icône, sur la carte de rappel.

</td>
<td width="33%" valign="top">

### 🚦 Trois réponses
**je switch**, **file d'attente** ou **laisser tomber**, sur les touches <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>. Toute la boucle marche sans souris.

</td>
</tr>
<tr>
<td valign="top">

### 🏷️ Des tags, pas de champs
Tape `#admin` n'importe où dans une idée. Clique sur le tag pour ne voir que celles-là. C'est tout le système.

</td>
<td valign="top">

### 🪜 Plan d'action
Trop gros pour démarrer ? Découpe le focus en toutes petites étapes. La prochaine te suit partout où le focus s'affiche.

</td>
<td valign="top">

### 📌 Carte de rappel
Une petite carte rappelle ton focus sur claude.ai, ou sur tous les sites si tu veux. 30 secondes, puis elle se repose 2 minutes.

</td>
</tr>
<tr>
<td valign="top">

### ↩️ Annuler plutôt que « tu es sûr ? »
Laisser tomber, supprimer, terminer, tout effacer : tout s'annule pendant quelques secondes, <kbd>Ctrl</kbd>+<kbd>Z</kbd> compris. Un clic raté ne coûte jamais une idée.

</td>
<td valign="top">

### 🖥️ Vue large
Le popup montre les 10 premières idées. La vue large montre toute la file, pour le grand rangement.

</td>
<td valign="top">

### 🌍 20 langues
Change de langue en direct d'un clic sur un drapeau, écriture de droite à gauche comprise. Clair ou sombre, à toi de voir.

</td>
</tr>
</table>

### 📸 De plus près

<table>
<tr>
<td width="50%"><img src=".github/readme/fr/tags.webp" alt="Tags : un clic sur #admin n'affiche que ces idées"><p align="center"><sub>🏷️ Un clic sur un tag filtre la file</sub></p></td>
<td width="50%"><img src=".github/readme/fr/steps.webp" alt="Plan d'action : le focus découpé en petites étapes"><p align="center"><sub>🪜 Le plan d'action, une petite étape à la fois</sub></p></td>
</tr>
<tr>
<td><img src=".github/readme/fr/wide-view.webp" alt="Vue large : toute la file d'un coup"><p align="center"><sub>🖥️ La vue large, pour les longues files</sub></p></td>
<td><img src=".github/readme/fr/reminder.webp" alt="Carte de rappel dans un coin d'une page web"><p align="center"><sub>📌 La carte de rappel, dans un coin de la page</sub></p></td>
</tr>
<tr>
<td colspan="2" align="center"><img src=".github/readme/fr/languages.webp" alt="Menu des langues avec 20 drapeaux" width="50%"><p align="center"><sub>🌍 20 langues, changées en direct</sub></p></td>
</tr>
</table>

### 🕹️ Commandes

| Tu veux... | Fais ça |
|---|---|
| Capturer une idée | <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd>, tape, <kbd>Entrée</kbd> |
| Répondre à « elle passe en premier ? » | <kbd>1</kbd> je switch · <kbd>2</kbd> file d'attente · <kbd>3</kbd> laisser tomber |
| Terminer ton focus | ✓ (l'idée suivante de la file prend le relais toute seule) |
| Prendre une idée de la file tout de suite | `→` |
| Remonter une idée | `↑` |
| Corriger une faute de frappe | ✏️ (marche aussi sur le focus) |
| Supprimer une idée | `×` |
| Oups | **annuler**, ou <kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| Découper le focus en étapes | 🪜 **plan d'action** |
| Voir toute la file | 🖥️ **vue large** |
| Signaler un bug, proposer une idée | 💬 **assistance** |

---

## 🔒 Ce qu'Airlock sait de toi : rien

- 💾 Tout vit dans `chrome.storage.local`, sur ta machine
- 🚫 Pas de serveur, pas de compte, pas de synchro, pas de télémétrie, pas de statistiques. Même pas anonymes
- 🔑 À l'installation : stockage, scripting et accès à claude.ai pour la carte de rappel. L'accès à tous les sites et le pont vers Claude ne sont demandés que quand tu les actives
- 📦 Exporte et importe tout en JSON depuis la page Options : ta sauvegarde, sous ton contrôle

> [!TIP]
> La seule exception, optionnelle : **Générer avec Claude** rédige les étapes d'un plan d'action avec Claude Code, sur ton propre ordinateur et sous ton propre compte. Il faut un petit programme que tu installes toi-même, c'est désactivé par défaut, et seule l'idée sur laquelle tu agis est envoyée. Détails dans la [politique de confidentialité](https://kiyomasanaki.github.io/airlock/privacy-policy.html) (en anglais).

---

## 🙅 Ce que ce n'est *pas*

| ❌ Pas ça | ✅ Parce que |
|---|---|
| Un gestionnaire de tâches avec projets, dates et priorités | Chaque champ en plus est un endroit où caler |
| Des notifications, des séries, des scores, un chrono | Rien qui devienne une source de pression de plus |
| Une IA qui réorganise ta journée | C'est toi qui décides. En deux secondes, avec trois touches |
| Un compte dans le cloud | Tes idées ne regardent personne |

**Un focus. Une file. Les victoires du jour.** C'est tout, et c'est voulu.

> Airlock n'est ni un dispositif médical ni une thérapie. C'est un outil de productivité ordinaire, conçu *pour* les cerveaux TDAH dès le premier jour plutôt qu'adapté après coup. Il marche très bien sans TDAH aussi.

---

## 🚀 Installer

<p align="center">
  <a href="https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl"><img alt="Ajouter à Chrome, gratuit" src="https://img.shields.io/badge/Ajouter%20%C3%A0%20Chrome-gratuit-4497da?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=0a0a0c"></a>
</p>

1. Ajoute Airlock depuis le **[Chrome Web Store](https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl)**
2. Épingle-le dans la barre d'outils : icône puzzle, puis 📌
3. Appuie sur <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd> et tape la première chose qui te passe par la tête

Les mises à jour arrivent toutes seules.

<details>
<summary><b>Le lancer depuis les sources (développeurs)</b></summary>
<br>

1. Clone le repo dans un endroit stable, par exemple `~/extensions/airlock/`
2. Ouvre `chrome://extensions/` et active le **Mode développeur** (en haut à droite)
3. Clique sur **Charger l'extension non empaquetée** et choisis le dossier **`extension/`** du clone
4. Épingle-la dans la barre d'outils

> [!WARNING]
> Chrome rattache les données d'une extension non empaquetée au dossier depuis lequel elle a été chargée. Charge-la depuis un autre dossier et elle démarre vide (tes données ne sont pas perdues, elles restent avec l'ancien dossier). La version du Store et une copie non empaquetée sont deux extensions distinctes : passe par l'export et l'import JSON (page Options) pour déplacer tes idées.

Pour mettre à jour : `git pull` dans le dossier **déjà chargé**, puis **Actualiser** sur la carte de l'extension.

</details>

---

## 💬 FAQ

<details>
<summary><b>⌨️ Le raccourci ne fait rien</b></summary>
<br>

Chrome n'attribue le raccourci qu'à l'installation, et l'ignore sans rien dire si quelque chose d'autre l'utilise déjà. Airlock te prévient, sans aucune permission en plus :

- **À l'installation :** la page Options s'ouvre une fois, avec un bouton vers `chrome://extensions/shortcuts`
- **Sur l'icône :** un badge `!` reste tant qu'aucun raccourci n'est attribué
- **Sur claude.ai :** appuyer sur le raccourci non attribué affiche un petit avertissement, ce qui prouve au passage que l'extension elle-même fonctionne

Chrome n'écoute le raccourci que quand Chrome est l'application active. En attendant, un clic sur l'icône fait la même chose.

</details>

<details>
<summary><b>🛡️ Chrome affiche « Extension non approuvée par la navigation sécurisée avec protection renforcée »</b></summary>
<br>

Ce message n'apparaît que si tu as activé la protection renforcée. Chrome l'affiche pour les extensions des développeurs récents sur le Web Store, jusqu'à ce qu'ils aient respecté ses règles pendant quelques mois. Ce n'est pas un signalement sur le code d'Airlock, et il disparaît tout seul.

</details>

<details>
<summary><b>📌 Quand la carte de rappel apparaît-elle ?</b></summary>
<br>

- **claude.ai, nouvelle conversation ou accueil :** toujours, pour te rappeler ton focus avant de lancer autre chose
- **Une conversation claude.ai déjà ouverte :** seulement si un focus est défini
- **Tous les autres sites :** seulement si tu actives « Rappel du focus sur tous les sites » dans les Options (le désactiver retire la permission)

Elle s'affiche 30 secondes, se repose 2 minutes, et ne part jamais tant que ta souris est dessus. Déplace-la où tu veux. Quand tu tapes dans un champ qu'elle recouvre, elle s'écarte. La croix la masque sur tous les onglets jusqu'au prochain changement de focus. Elle ne lit jamais la page.

</details>

<details>
<summary><b>💾 Comment sauvegarder ou déplacer mes idées ?</b></summary>
<br>

Clic droit sur l'icône, **Options**, puis **Exporter en JSON**. **Importer un JSON** ramène tout : focus, file, historique et étapes. Les anciens exports de la version 1.0 sont toujours acceptés.

</details>

<details>
<summary><b>🤖 Faut-il Claude ou une IA pour s'en servir ?</b></summary>
<br>

Non. Airlock fonctionne entièrement seul, et tu écris tes étapes à la main. Le bouton **Générer avec Claude** est un bonus optionnel pour qui utilise déjà Claude Code : il reste inerte tant que tu n'installes pas toi-même son petit programme.

</details>

<details>
<summary><b>📐 Pourquoi si peu de fonctions ?</b></summary>
<br>

Chaque règle ci-dessous est une contrainte, pas une préférence : c'est ce qui garde l'outil utilisable un mauvais jour.

| Règle | Pourquoi |
|---|---|
| Un raccourci, un champ, Entrée | Capturer doit coûter moins cher que céder à l'impulsion |
| Un seul focus actif | La décision est toujours « celle-ci, ou celle-là » |
| Trois réponses : je switch, file d'attente, laisser tomber | Un choix borné, pas une séance de planification |
| Laisser tomber est légitime | Lâcher prise est une issue valable, pas un échec |
| Les tags ne sont que des `#mots` dans le texte | Chaque champ en plus est un endroit où caler |
| Le lourd vit sur la page Options | Le popup reste utilisable sans réfléchir |
| L'idée suivante prend le relais au ✓ | Finir ne devrait pas obliger à décider de la suite |
| Annuler plutôt que des fenêtres de confirmation | Un clic raté ne coûte jamais une idée |
| Rien de capturé n'est jamais perdu | Une capture sans réponse part dans la file au bout de 20 s ou à la fermeture du popup |

Les nouvelles fonctions arrivent sur preuve d'un vrai besoin à l'usage, jamais « au cas où ». La [feuille de route](https://kiyomasanaki.github.io/airlock/roadmap.html) (en anglais) liste ce qui est fait et ce qui vient.

</details>

---

## 🛠️ Sous le capot

HTML, CSS et JavaScript tout simples. **Zéro dépendance, zéro étape de build** : modifie un fichier, clique sur **Actualiser** sur la carte de l'extension, c'est fait.

```text
airlock/
├── extension/          tout ce que Chrome charge (manifest.json à sa racine)
│   ├── pages/          popup, vue large, options, plan d'action, crédits
│   ├── js/             un script par page, plus state.js, i18n.js,
│   │   │               background.js (service worker), content.js (carte de rappel)
│   │   └── locales/    19 traductions (l'anglais vit dans i18n.js)
│   ├── css/            tokens.css (le design system) + une feuille par page
│   ├── _locales/       nom et description du Store, par langue
│   ├── icons/          icônes de la barre d'outils et drapeaux des langues
│   └── fonts/          JetBrains Mono, embarquée (aucun appel réseau)
├── docs/               le site sur GitHub Pages : feuille de route, confidentialité, assistance, traductions
├── dev/
│   ├── tools/          gen-strings.py : à lancer après tout changement de texte
│   └── notes/          textes de la fiche Store et guide de publication
└── .github/readme/     les images de cette page
```

Après avoir modifié un texte : `python3 dev/tools/gen-strings.py`, puis `python3 docs/build.py` pour rafraîchir le site.

---

## 🤝 Participer

- 🌍 **Tu parles une autre langue ?** La [page de traduction](https://kiyomasanaki.github.io/airlock/translate.html#fr) montre chaque texte sur une ligne modifiable et transforme tes changements en issue GitHub toute prête. Aucun outil, juste un compte GitHub.
- 💬 **Un bug, une idée, une question ?** Passe par le [formulaire de contact](https://kiyomasanaki.github.io/airlock/support.html?lang=fr), ou ouvre une issue.
- ⭐ **Ça te plaît ?** Une étoile aide d'autres cerveaux TDAH à le trouver.

<br>

<p align="center">
  <img src="extension/icons/icon128.png" alt="" width="56"><br>
  <b>Fait pour les cerveaux qui ont 37 onglets ouverts.</b><br>
  <sub><a href="https://kiyomasanaki.github.io/airlock/roadmap.html">Feuille de route</a> · <a href="https://kiyomasanaki.github.io/airlock/privacy-policy.html">Confidentialité</a> · <a href="https://kiyomasanaki.github.io/airlock/legal-notice.html">Mentions légales</a> · Licence MIT, voir <a href="LICENSE">LICENSE</a></sub>
</p>
