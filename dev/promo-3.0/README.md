# Promotion d'Airlock 3.0 (refonte majeure)

Tout ce qu'il faut pour annoncer la version 3, une fois la 3.0.1 en ligne sur le Chrome Web
Store : où poster, quoi poster, avec quelle image, dans quel ordre.

```
dev/promo-3.0/
├── README.md            ce plan
├── texts/               un fichier par site, textes prêts à coller (anglais et/ou français)
├── images/
│   ├── en/  fr/         visuels et vidéo par langue
│   └── ph-thumbnail-240.png
├── src/                 l'ancien popup 2.x (pour l'image avant/après)
└── make-images.mjs      refait toutes les images à partir des captures 3.0.1
```

## Avant de lancer quoi que ce soit

- [ ] La 3.0.1 est **acceptée et publiée** sur le Chrome Web Store (pas seulement envoyée).
- [ ] La fiche du Store est à jour : nouvelles descriptions (`dev/notes/store-description/`),
      nouvelles captures et images promo (`releases/airlock-3.0.1-screenshots/`).
- [ ] La PR #26 est fusionnée : la démo du site parle la langue du visiteur, et les images
      du README sont celles de la 3.0.1.
- [ ] La démo marche : https://kiyomasanaki.github.io/airlock/demo.html
- [ ] Tu as une heure devant toi après chaque publication pour répondre aux commentaires
      (les premières réponses comptent beaucoup sur Reddit, Hacker News et Product Hunt).

## Les sites

| # | Site | Langue | Texte | Image(s) | Règle à respecter |
|---|---|---|---|---|---|
| 1 | Hacker News (Show HN) | en | `texts/hacker-news.md` | aucune | titre « Show HN: », pas de superlatifs, nouvelle version admise seulement si vraiment différente |
| 2 | Reddit r/chrome_extensions | en | `texts/reddit.md` (post A) | `en/demo-1280x800.mp4` | dire qu'on est l'auteur |
| 3 | Product Hunt | en | `texts/product-hunt.md` | `ph-thumbnail-240.png`, `en/ph-gallery-1..6` | lancement à 09:01 heure de Paris, premier commentaire tout de suite |
| 4 | Reddit r/SideProject | en | `texts/reddit.md` (post B) | `en/before-after-1200x675.png` | dire qu'on est l'auteur |
| 5 | Reddit r/opensource | en | `texts/reddit.md` (post C) | `en/social-1200x675.png` | projet libre seulement (MIT : oui) |
| 6 | DEV Community (dev.to) | en | `texts/dev-to.md` | couverture `en/social-1200x675.png`, `en/before-after-1200x675.png` | article technique, pas une pub |
| 7 | Indie Hackers | en | `texts/indie-hackers.md` | `en/before-after-1200x675.png` | |
| 8 | X (Twitter) | en, fr | `texts/x-twitter.md` | `demo-1280x800.mp4`, `before-after`, `themes` | 280 caractères par post |
| 9 | Bluesky | en, fr | `texts/bluesky-mastodon.md` | `demo-1280x800.mp4` | 300 caractères, texte alternatif sur les images |
| 10 | Mastodon | en, fr | `texts/bluesky-mastodon.md` | `before-after`, `themes` | 500 caractères, texte alternatif, hashtags |
| 11 | LinkedIn | en, fr | `texts/linkedin.md` | `linkedin-1200x627.png` ou la vidéo | lien dans le premier commentaire |
| 12 | LinuxFr.org (journal) | fr | `texts/linuxfr.md` | lien vers une image en ligne (GitHub) | un journal, pas une dépêche |
| 13 | Journal du hacker | fr | `texts/journal-du-hacker.md` | aucune | compte sur invitation ; pointer vers le journal LinuxFr |
| 14 | Reddit r/TDAH | fr | `texts/reddit.md` (post E) | `fr/demo-1280x800.mp4` | règles à vérifier sur place avant |
| 15 | Reddit r/ADHD_Programmers | en | `texts/reddit.md` (post D) | aucune | **écrire aux modérateurs d'abord** (message prêt) |
| 16 | AlternativeTo | en | `texts/alternativeto.md` | `en/ph-gallery-2..6` | fiche factuelle, modération |

**À ne pas faire** : r/ADHD et r/productivity interdisent l'autopromotion (bannissement sur
r/ADHD). Ne poste pas non plus le même texte partout le même jour : Reddit le repère comme
du spam.

Pour les réponses aux questions qui reviendront (Firefox, vie privée, avertissement Safe
Browsing, raccourci, gratuité) : `texts/faq-replies.md`.

## Calendrier proposé

Un mardi, un mercredi ou un jeudi de préférence ; jamais tout le même jour.

| Jour | Quoi |
|---|---|
| J0 | Fiche du Store vérifiée, démo vérifiée. Message aux modérateurs de r/ADHD_Programmers. |
| J1, 15 h à Paris (matin à New York) | Show HN, puis r/chrome_extensions. Fil X, Bluesky et Mastodon en anglais. |
| J2, 09:01 à Paris | Product Hunt + premier commentaire. LinkedIn (anglais). |
| J3 | r/SideProject. Article dev.to. |
| J4 | LinuxFr (journal), puis Journal du hacker avec le lien du journal. LinkedIn, X, Bluesky et Mastodon en français. r/TDAH si autorisé. |
| J5 à J7 | r/opensource, Indie Hackers, AlternativeTo. r/ADHD_Programmers si les modérateurs ont dit oui. |

L'heure de Show HN est un conseil courant (matinée américaine), pas une règle officielle.

## Les images

Toutes en anglais (`images/en/`) et en français (`images/fr/`) :

| Fichier | Taille | Usage |
|---|---|---|
| `social-1200x675.png` | 1200×675 | X, Bluesky, Mastodon, Reddit, couverture dev.to |
| `linkedin-1200x627.png` | 1200×627 | LinkedIn |
| `before-after-1200x675.png` | 1200×675 | popup 2.x à côté du popup 3.0 : l'image de la « refonte » |
| `themes-1200x675.png` | 1200×675 | les quatre thèmes |
| `ph-gallery-1..6-1270x760.png` | 1270×760 | galerie Product Hunt, captures pour AlternativeTo |
| `demo-1280x800.mp4` | 1280×800, 20 s | la vidéo d'utilisation (capture, touche 2, touche 3) |
| `../ph-thumbnail-240.png` | 240×240 | vignette Product Hunt |

Pour les refaire après un changement d'interface :
1. `node dev/notes/design-3.0/preview/screenshots.mjs <dossier temporaire>` (captures de l'extension)
2. `node dev/promo-3.0/make-images.mjs`
(les deux avec `CHROME=` pointant vers le Chromium de Playwright). La vidéo vient des
images de `dev/notes/design-3.0/preview/readme-video.mjs`, encodées en MP4 avec ffmpeg.

## Sources consultées (décembre 2026)

- Règles Show HN : https://news.ycombinator.com/showhn.html et https://news.ycombinator.com/newsguidelines.html
- Product Hunt, vignette 240×240 : https://www.producthunt.com/launch/preparing-for-launch ; galerie 1270×760 : https://screenhance.com/blog/product-hunt-gallery-size
- r/ADHD, règle « No advertising / self promotion » (copie du wiki, à revérifier) : https://reddit.birdcat.cafe/r/ADHD/wiki/rules
- Où promouvoir une extension Chrome : https://dupple.com/learn/how-to-promote-your-chrome-extension et https://saascity.io/blog/best-directories-chrome-extensions-2026
- LinuxFr, journal ou dépêche : https://linuxfr.org/proposer-un-contenu
- AlternativeTo, proposer une application : https://alternativeto.net/faq
