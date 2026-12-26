# Airlock sur Edge, Firefox et Opera

Le Chrome Web Store est décrit dans [`../publishing.md`](../publishing.md). Ce guide couvre
les trois autres boutiques. Brave, Vivaldi et Arc installent depuis le Chrome Web Store :
rien à faire pour eux. Safari demande un Mac, Xcode et le programme développeur Apple
(99 $/an) : laissé de côté.

## Les fichiers

| Quoi | Fichier |
|---|---|
| Paquet Edge et Opera | `releases/airlock-<version>.zip` (`./package.sh`, le même que Chrome) |
| Paquet Firefox | `releases/airlock-<version>-firefox.zip` (`./package.sh firefox`) |
| Description, 20 langues, sans mention de Chrome | `description/<code>.txt` |
| Captures 1280×800, anglais et français | `releases/airlock-<version>-screenshots/{en,fr}/1-capture.png` à `5-languages.png` |
| Petite vignette 440×280, bannière 1400×560 | même dossier, `promo-small-440x280.png`, `promo-marquee-1400x560.png` |
| Logo carré 300×300 (Edge) | même dossier, `logo-300x300.png` |
| Politique de confidentialité | https://kiyomasanaki.github.io/airlock/privacy-policy.html |
| Site | https://kiyomasanaki.github.io/airlock/ |
| Support | https://kiyomasanaki.github.io/airlock/support.html |

Le paquet Firefox diffère du paquet Chrome par son seul manifeste, transformé par
`package.sh` : arrière-plan en `background.scripts` (Firefox n'a pas de service worker
d'extension), identifiant `airlock@kiyomasanaki.github.io`, Firefox 128 minimum,
déclaration « aucune donnée collectée », et raccourci par défaut **Alt+Shift+E**
(Ctrl+Shift+E ouvre les outils de développement dans Firefox).

## Résumés courts

**Anglais** (moins de 250 caractères, sans « Chrome ») :
An airlock between impulse and action, designed first for ADHD. Capture an idea with a shortcut, then decide: switch, queue or drop. 100% local, no account, no tracking, open source.

**Français** :
Un sas entre l'impulsion et l'action, pensé d'abord pour le TDAH. Capture une idée d'un raccourci, puis décide : je switch, file d'attente ou laisser tomber. 100 % local, sans compte, sans pistage, open source.

## Justifications des permissions (les trois boutiques)

- **storage** : garder le focus, la file et l'historique des idées terminées, en local.
  Rien n'est transmis.
- **scripting** : enregistrer la carte de rappel sur les autres sites, seulement si
  l'utilisateur active cette option et accorde l'accès aux sites ci-dessous.
- **accès à https://claude.ai/\*** : afficher une petite carte qui rappelle le focus en
  cours quand une nouvelle conversation s'ouvre. Le contenu des pages n'est jamais lu,
  enregistré ni transmis.
- **accès optionnel https://\*/\* et http://\*/\*** : demandé seulement si l'utilisateur
  active « rappel sur tous les sites » dans les Options, retiré quand il la désactive.
  Sert uniquement à afficher la carte.
- **nativeMessaging (optionnel)** : demandé au premier clic sur « Générer avec Claude ».
  Inactif tant que l'hôte local, installé à part, n'est pas présent.

---

## 1. Microsoft Edge Add-ons

- Console : https://partner.microsoft.com/dashboard/microsoftedge/overview
- Compte : compte Microsoft, inscription au programme développeur Edge gratuite.
- Délai : quelques jours ouvrés en général.
- **Piège connu** : la certification refuse une fiche qui parle de « Chrome » (nom,
  description, captures). Les fichiers de `description/` et les captures 3.0.2 n'en
  parlent pas : ne colle pas les textes du Chrome Web Store.

Étapes :
1. **Create new extension** → téléverser `releases/airlock-<version>.zip`.
2. **Availability** : Public, tous les marchés.
3. **Properties** : catégorie Productivity ; politique de confidentialité : Oui, avec
   l'URL ci-dessus ; site web et contact de support : les URL ci-dessus.
4. **Store listings**, langue English : description `description/en.txt`, résumé court
   anglais ci-dessus, logo `logo-300x300.png`, les 5 captures `en/`, la vignette
   440×280 et la bannière 1400×560. Mots-clés de recherche : ADHD, focus, capture,
   impulse, queue, productivity, privacy.
5. Ajouter la langue **French** : `description/fr.txt`, résumé français, captures `fr/`,
   même logo. Les 18 autres langues : description `description/<code>.txt` et les
   images anglaises (Edge exige un logo par langue : toujours `logo-300x300.png`).
6. **Notes for certification** (en anglais) :
   No account, no server, no analytics. Everything is stored locally. The optional "Generate with Claude" feature needs a native messaging host installed separately; without it the extension works fully. Test: press Ctrl+Shift+E, type an idea, answer with 1, 2 or 3.
7. **Publish**.

## 2. Firefox (addons.mozilla.org)

- Console : https://addons.mozilla.org/developers/
- Compte : compte Mozilla, gratuit.
- Délai : validation automatique immédiate, relecture humaine possible ensuite.

Avant d'envoyer, **teste à la main dans Firefox** (je n'ai pas pu le faire ici) :
1. `about:debugging#/runtime/this-firefox` → **Charger un module complémentaire
   temporaire** → choisir `manifest.json` dans le zip Firefox décompressé.
2. Vérifier :
   - [ ] Alt+Shift+E ouvre le popup (sinon un clic sur l'icône) ;
   - [ ] une capture, la question, les touches 1, 2, 3 ;
   - [ ] glisser une idée de la file ;
   - [ ] l'icône montre « ? » quand une capture attend une réponse ;
   - [ ] la carte de rappel apparaît sur claude.ai ;
   - [ ] Options → bouton des raccourcis : ouvre la gestion des raccourcis de Firefox ;
   - [ ] Options → « rappel sur tous les sites » : Firefox demande l'accès, la carte
         apparaît sur un autre site ;
   - [ ] la vue large s'ouvre une seule fois.
   Si un point casse, dis-le-moi avec le message de la console
   (`about:debugging` → **Examiner**).

Étapes :
1. **Submit a New Add-on** → **On this site** (distribution sur AMO).
2. Téléverser `releases/airlock-<version>-firefox.zip`. Plateformes : Firefox pour
   ordinateur (pas Android : le popup n'y a pas été testé).
3. **Source code** : Non. Le code n'est ni minifié ni assemblé ; c'est le source tel quel.
4. Fiche : nom Airlock ; résumé anglais ci-dessus ; description `description/en.txt` ;
   catégorie la plus proche de la productivité ; licence MIT ; politique de
   confidentialité : coller le texte de la page ou l'URL selon le formulaire ; site et
   support : les URL ci-dessus.
5. Captures : les 5 de `en/`.
6. Traductions de la fiche : l'extension déclare 19 langues dans `_locales/` (Chrome et
   Firefox ne gèrent pas l'ourdou à ce niveau) ; AMO propose de traduire la fiche dans
   ces langues : description `description/<code>.txt` pour chacune, au moins le
   français.
7. **Notes to reviewer** (en anglais) :
   No minified or generated code except js/banner-strings.js and js/worker-strings.js, plain data generated from js/i18n.js and js/locales/ by dev/tools/gen-strings.py in the public repository (https://github.com/kiyomasanaki/airlock). No remote code, no analytics. nativeMessaging is optional and only used by the "Generate with Claude" button, through a host the user installs separately. Default shortcut Alt+Shift+E. Test: press it, type an idea, answer with 1, 2 or 3.
8. Envoyer.

## 3. Opera add-ons

- Console : https://addons.opera.com/developer/
- Compte : compte Opera, gratuit.
- Délai : **long**, plusieurs semaines selon leur forum. Envoie-le en premier.
- Pièges : ni « Opera » dans le titre, ni PNG entrelacés (les nôtres ne le sont pas).

Étapes :
1. **Upload new extension** → `releases/airlock-<version>.zip`.
2. Catégorie Productivity, langue par défaut English, licence MIT.
3. Résumé et description : `description/en.txt` et le résumé anglais ci-dessus ; ajouter
   le français (`description/fr.txt`).
4. Icône et captures : celles du paquet, et les 5 captures `en/`.
5. Politique de confidentialité, site, support : les URL ci-dessus.
6. Envoyer en relecture.

---

## Une fois les fiches en ligne

- Me donner les trois adresses : j'ajoute les liens Edge, Firefox et Opera au README
  (`dev/readme/template.md` puis `python3 dev/tools/gen-readme.py`), au site
  (`docs/build.py`) et aux textes de lancement (`dev/promo-3.0/`).
- Chaque nouvelle version : `./package.sh` et `./package.sh firefox`, puis envoyer aux
  quatre boutiques.
