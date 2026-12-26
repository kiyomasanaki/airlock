# Plan de lancement d'Airlock 3, à partir du mercredi 16 décembre 2026

Point de départ : la 3.0.1 est sortie sur GitHub (tag et release), le site et sa démo sont à
jour (PR #26 fusionnée). Rien n'a encore été envoyé au Chrome Web Store, et rien n'a été
posté nulle part.

**Choix de date** : le lancement public est prévu la **semaine du 4 janvier 2027**. Entre le
21 décembre et le 2 janvier, les sites comme Hacker News, Product Hunt et Reddit tournent au
ralenti : un lancement y passerait inaperçu. D'ici là, il y a juste le temps de faire valider
la 3.0.2 par les boutiques (quelques jours) et de préparer les comptes.

Légende : **[toi]** une action à faire toi-même, **[moi]** ce que je fais.

---

## Étape 1 : aujourd'hui, mercredi 16 décembre (environ 45 min)

- [ ] **[moi]** Commiter les fichiers encore en local (descriptions du Store en 20 langues,
      dossier `dev/promo-3.0/`, notes) sur une branche, pousser, ouvrir la PR.
- [ ] **[toi]** Fusionner cette PR.
- [ ] **[toi]** Envoyer la **3.0.2** aux autres boutiques le même jour (Edge, Firefox,
      Opera) : tout est dans `dev/notes/stores/README.md`. Opera relit lentement :
      envoie-le en premier.
- [ ] **[toi]** Envoyer la 3.0.2 (au lieu de la 3.0.1) au Chrome Web Store
      (https://chrome.google.com/webstore/devconsole), en suivant
      `dev/notes/publishing.md` :
  - onglet **Package** : « Upload new package », fichier `releases/airlock-3.0.2.zip` ;
  - onglet **Store listing**, en anglais : la description `dev/notes/store-description/en.txt`,
    les 5 captures `releases/airlock-3.0.2-screenshots/en/1-capture.png` à `5-languages.png`
    (supprimer les anciennes), la petite vignette `promo-small-440x280.png`, la bannière
    `promo-marquee-1400x560.png` ;
  - même onglet, langue **French** : `fr.txt` et les images du dossier `fr/` ;
  - les 18 autres langues : coller seulement la description `<code>.txt` ;
  - onglet **Privacy practices** : vérifier que rien n'a bougé ;
  - **Submit for review**.

## Étape 2 : jeudi 17 et vendredi 18 décembre (environ 1 h en tout)

Créer les comptes maintenant : plusieurs sites limitent ce que peut faire un compte tout neuf.

- [ ] **[toi]** Reddit : compte prêt, et quelques commentaires utiles dans r/chrome_extensions
      et r/SideProject d'ici janvier. Certains subs filtrent les comptes récents ou sans karma.
- [ ] **[toi]** Hacker News (https://news.ycombinator.com/login) : créer le compte.
- [ ] **[toi]** Product Hunt (https://www.producthunt.com) : créer le compte maker et
      préparer la fiche en brouillon avec `texts/product-hunt.md` (sans la publier).
- [ ] **[toi]** dev.to, LinuxFr.org, AlternativeTo, Indie Hackers : créer les comptes.
- [ ] **[toi]** Journal du hacker : vérifier si tu peux obtenir une invitation, sinon on le
      saute.
- [ ] **[toi]** Envoyer le message aux modérateurs de r/ADHD_Programmers
      (`texts/reddit.md`, post D) et lire les règles de r/TDAH.
- [ ] **[toi]** Relier tes comptes **X** et **Bluesky** (et Threads si tu veux) à vidIQ,
      pour que je puisse y programmer les posts.

## Étape 3 : du 19 décembre au 3 janvier, attendre le Store

- [ ] **[moi]** Vérifier chaque jour si la 3.0.2 est en ligne sur chaque boutique, et te prévenir.
      Si elle est refusée, je lis le motif et je prépare la correction.
- [ ] **[toi]** Rien d'autre à faire. Si tu as un moment : publier la fiche AlternativeTo
      (`texts/alternativeto.md`). Elle passe par une modération qui peut prendre des jours, et
      ce n'est pas une annonce.

## Étape 4 : lundi 4 janvier 2027, la veille du lancement (30 min)

- [ ] **[toi]** Vérifier que la fiche du Store montre bien la 3.0.2, les nouvelles captures
      et les nouvelles descriptions.
- [ ] **[toi]** Ouvrir la démo (https://kiyomasanaki.github.io/airlock/demo.html) en
      anglais et en français.
- [ ] **[moi]** Te montrer tous les posts X et Bluesky de la semaine avec leurs images. Tu
      valides en une fois, je les programme aux bonnes heures.
- [ ] **[toi]** Bloquer une heure après chaque publication de la semaine pour répondre aux
      commentaires : c'est ce qui décide du succès sur Reddit, Hacker News et Product Hunt.

## Étape 5 : la semaine de lancement

| Jour | Heure (Paris) | Quoi | Qui | Fichier |
|---|---|---|---|---|
| mar. 5 janv. | 15 h | Show HN, puis le premier commentaire | toi | `texts/hacker-news.md` |
| mar. 5 janv. | 15 h 30 | r/chrome_extensions (post A, vidéo) | toi | `texts/reddit.md` |
| mar. 5 janv. | 16 h | Fil X et post Bluesky en anglais | moi (programmé) | `texts/x-twitter.md`, `texts/bluesky-mastodon.md` |
| mar. 5 janv. | 16 h | Post Mastodon en anglais | toi | `texts/bluesky-mastodon.md` |
| mer. 6 janv. | 09 h 01 | Product Hunt, puis le premier commentaire tout de suite | toi | `texts/product-hunt.md` |
| mer. 6 janv. | 10 h | LinkedIn en anglais (lien en premier commentaire) | toi | `texts/linkedin.md` |
| jeu. 7 janv. | matin | r/SideProject (post B, image avant/après) | toi | `texts/reddit.md` |
| jeu. 7 janv. | après-midi | Article dev.to | toi | `texts/dev-to.md` |
| ven. 8 janv. | matin | Journal LinuxFr | toi | `texts/linuxfr.md` |
| ven. 8 janv. | midi | Journal du hacker (lien vers le journal LinuxFr) | toi | `texts/journal-du-hacker.md` |
| ven. 8 janv. | 10 h | LinkedIn en français, Mastodon en français | toi | `texts/linkedin.md`, `texts/bluesky-mastodon.md` |
| ven. 8 janv. | 10 h | Fil X et post Bluesky en français | moi (programmé) | idem |
| ven. 8 janv. | après-midi | r/TDAH (post E), seulement si les règles l'autorisent | toi | `texts/reddit.md` |
| lun. 11 janv. | matin | r/opensource (post C) | toi | `texts/reddit.md` |
| lun. 11 janv. | après-midi | Indie Hackers | toi | `texts/indie-hackers.md` |
| mar. 12 janv. | matin | r/ADHD_Programmers (post D), seulement si les modérateurs ont dit oui | toi | `texts/reddit.md` |

Pour chaque publication : le texte et les images sont prêts dans ce dossier, et
`texts/faq-replies.md` donne des réponses aux questions qui reviendront.

**Jamais** : r/ADHD et r/productivity (autopromotion interdite).

## Étape 6 : après le lancement (semaine du 18 janvier)

- [ ] **[toi]** Ouvrir une issue GitHub pour chaque demande revenue plusieurs fois.
- [ ] **[moi]** Faire le bilan : avis du Store, demandes revenues, ce qui mérite d'entrer
      dans la feuille de route (règle du projet : rien n'est ajouté par anticipation).

---

## Si le Store valide très vite et que tu veux lancer avant Noël

Possible seulement si la 3.0.2 est en ligne au plus tard le **vendredi 18 décembre** :
mêmes étapes 4 et 5, resserrées sur le lundi 21 (Show HN, r/chrome_extensions, X et
Bluesky) et le mardi 22 décembre (Product Hunt, LinkedIn), le reste en janvier. Moins de
monde en ligne, donc moins d'impact : janvier reste le meilleur choix.
