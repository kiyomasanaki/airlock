# LinuxFr.org (journal)

Lien : https://linuxfr.org (compte requis, puis « Écrire un journal » depuis ton espace).
Langue : français. Format : un **journal** plutôt qu'une dépêche (une dépêche est relue par
l'équipe et réservée à l'actualité du libre ; un auteur qui présente son outil, c'est un
journal). Contenu publié sous licence libre (CC BY-SA par défaut) : rien à changer.
Images : LinuxFr n'héberge pas d'image, il faut un lien vers une image en ligne. Utilise
celles du dépôt GitHub une fois la PR fusionnée, par exemple
`https://raw.githubusercontent.com/kiyomasanaki/airlock/main/.github/readme/fr/demo.webp`.
Ce public est sensible au libre et à la vie privée : insiste là-dessus, et reste factuel
(Chrome uniquement, ça sera relevé).

---

**Titre**
Airlock 3.0 : un sas libre entre l'impulsion et l'action, refait de fond en comble

**Texte** (syntaxe Markdown de LinuxFr)

Bonjour Nal,

Je te présente Airlock, une extension pour Chrome et les navigateurs Chromium, sous licence MIT, dont la version 3 vient de sortir avec une interface entièrement refaite.

## Le problème

Tu travailles. Une idée arrive, elle a l'air urgente, tu plonges dedans. Deux heures plus tard, ce que tu faisais a disparu. Airlock est pensé d'abord pour les personnes avec un TDAH, chez qui cet écart entre « une idée » et « deux heures plus tard » est très court.

## Le principe

`Ctrl+Maj+E` depuis n'importe quel onglet, tu tapes l'idée. Si tu as déjà un focus, une seule question avant qu'elle ne prenne la place : est-ce que ça passe en premier ?

- **je switch** : elle devient le focus, l'ancien attend en tête de file ;
- **file d'attente** : elle attend son tour ;
- **laisser tomber** : on la laisse partir, sans pénalité ni compteur.

Les touches 1, 2 et 3 répondent sans souris. Sans réponse au bout de 20 secondes, l'idée part dans la file : rien n'est perdu.

## Ce qui change en 3.0

- quatre thèmes (deux clairs, deux sombres, ou suivre le système) ;
- la question arrive dès que tu commences à taper, et un clic capture et répond d'un coup ;
- la file se range en glissant une idée par ses points, les autres s'écartent ;
- une couleur pour un sens : vert pour switcher, bleu pour la file, gris pour laisser tomber (jamais rouge).

## Côté libre et vie privée

- licence MIT, code sur GitHub : https://github.com/kiyomasanaki/airlock
- aucune télémétrie, aucune statistique, même « anonymisée » ; pas de serveur, pas de compte ;
- tout est dans `chrome.storage.local`, avec export et import JSON depuis la page Options ;
- HTML, CSS et JavaScript simples, sans étape de construction ni dépendance ;
- les polices (Inter, JetBrains Mono, SIL OFL) sont embarquées : aucun appel réseau ;
- une seule exception, optionnelle : « générer les étapes avec Claude » passe par un hôte de messagerie native qui lance `claude -p` en local, sous ton propre compte, et n'envoie que l'idée concernée.

## Les limites

- Chrome et dérivés Chromium seulement pour l'instant, pas de Firefox ;
- les 20 traductions ont été générées automatiquement ; une page du site permet de les corriger ligne par ligne : https://kiyomasanaki.github.io/airlock/translate.html

## Essayer

La vraie popup tourne sur le site, sans rien installer et sans rien envoyer : https://kiyomasanaki.github.io/airlock/demo.html

Chrome Web Store : https://chromewebstore.google.com/detail/airlock-capture-prioritis/cglobkabnahkkfhliljpipdneaijadcl

Les retours m'intéressent, surtout sur ce qui gêne : la feuille de route a une règle, aucune fonctionnalité ajoutée par anticipation.
