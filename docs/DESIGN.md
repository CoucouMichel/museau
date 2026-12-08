# Charte graphique Museau — direction « Affiche »

## Intention

Museau est un jeu d'ambiance de culture générale, et le cochon y grogne à chaque erreur. La charte doit accueillir ce bruit sans tomber dans le cartoon ni fatiguer l'œil : **une affiche moderne, mais posée**. Papier chaud, grande typographie condensée, un seul aplat de couleur franche : le rose du cochon.

Trois principes :

1. **Le rose est la marque.** Il porte l'action principale, la carte en cours, le logo. Le reste est de l'encre sur du papier. Le bleu (vrai) et la brique (faux) restent discrets : texte, contours, un segment de progression, jamais un plein écran.
2. **Le son reste un son.** Aucune réaction écrite ni animée au bruit (pas de « OUÏNK ! » à l'écran, pas de flash au compte à rebours). Le retour visuel d'une réponse est minimal : le segment de progression se colore et le score avance.
3. **Le texte s'adapte, il ne déborde jamais.** Noms de joueur (15 lettres), thèmes (jusqu'à 51 caractères), catégories et réponses (jusqu'à 65 caractères) ont chacun une règle de taille et passent à la ligne plutôt que d'être coupés (voir « Tailles et textes longs »).

Le mode sombre est la même affiche tirée sur papier noir.

## Logo & monogramme

Le **groin en trait** (dérivé de `assets/logo-outline.png`) est le monogramme. Il hérite de la couleur du texte (`currentColor`).

- `logo()` : disque rose débordant du cadre, groin encre dedans, « MUSEAU » en grandes lettres, devise sur un bandeau encre.
- `avatar(color)` : cercle fin et groin à la couleur du joueur.
- Icône d'application (`public/icon.svg`) : groin encre sur fond rose.

## Couleurs (`src/styles/tokens.css`)

| Rôle | Token | Clair | Sombre |
|---|---|---|---|
| Fond d'écran | `--c-paper` | `#F4EFE6` | `#141312` |
| Champs, panneaux | `--c-surface` | `#FBF8F1` | `#1D1B19` |
| Fond secondaire | `--c-sunk` | `#EAE3D6` | `#262321` |
| Texte, filets forts | `--c-ink` | `#141414` | `#F4EFE6` |
| Texte secondaire | `--c-ink-soft` | `#5E584E` | `#A8A094` |
| Filets légers | `--c-rule` | `#D8D0C0` | `#35312C` |
| **Rose (marque, action)** | `--c-pink` | `#F6A5C0` | idem |
| **Brique (faux), aplat** | `--c-tomato` | `#D4583B` | `#D9624A` |
| **Bleu encre (vrai), aplat** | `--c-blue` | `#3547A8` | `#5566C8` |
| Brique / accent en texte | `--c-no`, `--c-accent` | `#B8432B` | `#F08A72` |
| Bleu en texte | `--c-yes` | `#3547A8` | `#A3ADF5` |

Règles :
- Deux familles de tokens : les **aplats** (`--c-pink`, `--c-tomato`, `--c-blue` + `--c-on-*` pour le texte posé dessus, toujours encre sur rose/orange et ivoire sur bleu) et les **couleurs de texte** (`--c-accent`, `--c-yes`, `--c-no`), plus foncées en clair, plus claires en sombre pour garder 4,5:1.
- **Aucune couleur en dur** hors `tokens.css`, sauf les couleurs de données (catégories, joueurs).
- Action principale = bouton **plein rose**. Secondaire = **contour encre**. Thème / Pas thème = contour bleu / contour brique, rempli à l'appui.

### Catégories & joueurs

Les couleurs de catégorie (`src/data/categories.js`) et de joueur (`PLAYER_COLORS`, `src/core/profiles.js`) sont des teintes sourdes, en petites touches (carré de 8–10 px, cercle fin de l'avatar). En mode sombre, elles sont éclaircies via `--data-mix`.

## Typographie

| Usage | Police | Réglage |
|---|---|---|
| Titres, mots des cartes, scores, noms, menus | **Bricolage Grotesque** (variable) | graisse 800, **largeur 75 %** (condensé), capitales, interlignage 0,8–0,95 |
| Interface, surtitres, boutons, textes courants | **Inter** | 400 / 500 / 600 / 700 |

Les deux polices sont sous licence OFL et **embarquées** (`@fontsource-variable/bricolage-grotesque`, `@fontsource/inter`). Pas d'italique : on joue sur l'échelle (du 22 px au 11 rem) plutôt que sur le style.

### Tailles et textes longs

Échelle (`--fs-*`) : 11 · 12 · 14 · 16 · 20 · 24 · 32 · 44 px. Rien au-dessus de 44 px sauf le logo (≈ 96 px), les scores et le chiffre du compte à rebours.

| Élément | Réglage |
|---|---|
| Titre d'écran (`.page-title`) | display 44 px, passe à la ligne |
| Chapeau (`.page-lede`) | display 20 px, brique |
| Surtitre (`.kicker`) | Inter 600, 11 px, capitales, interlettrage 0,18 em |
| Bouton | Inter 700, 12 px, capitales |
| Score | 60 px en jeu, 104 px au bilan, 128 px en solo |
| **Nom du joueur** (« Au tour de ») | 48 px au plus ; la taille diminue avec le nombre de lettres (`--chars`) pour qu'un nom de 15 lettres tienne sur une ligne |
| **Nom dans la barre du haut** | seul le nom s'abrège avec « … », « Manche 1/3 » reste lisible |
| **Thème annoncé** (écran Prêt) | 32 px, 26 px au-delà de 30 caractères, 22 px au-delà de 42 ; à la ligne, jamais coupé |
| **Thème sur la carte** | 22 px, 18 px au-delà de 36 caractères |
| **Catégorie** | surtitre 11 px qui peut passer à la ligne |
| **Réponse (mot de la carte)** | 52 px (≤ 8 lettres), 40, 32, puis 26 px ; les réponses longues (jusqu'à 65 caractères) passent sur plusieurs lignes à 26 px (`wordSize`) |
| Bilan | les réponses longues passent à la ligne, la rature fait 2 px |

Typographie française : espace fine insécable avant `?` `!` `:` ( ), apostrophe typographique (’).

## Formes

| Token | Valeur |
|---|---|
| `--radius` | 0 : angles droits (boutons, cartes, bandeaux) |
| `--hairline` | 1 px : filets légers |
| `--rule-strong` | 2 px : filets d'encre sous les titres de section, listes, menu |
| `--radius-pill` | réservé aux puces joueurs, interrupteurs, avatars et au disque du logo |

## Mouvement et son

Les sons (`tick`, `go`, `correct`, `wrong-1…5`) sont conservés tels quels ; ils ne déclenchent aucun texte ni flash.

| Moment | Image |
|---|---|
| Compte à rebours 3 · 2 · 1 | un disque rose au centre, le chiffre en encre, fondu de 0,3 s ; « Partez ! » en dernier |
| Réponse | la carte s'envoie dans le sens du geste ; le segment de progression devient encre (juste) ou brique (faux) ; le score bouge |
| 5 dernières secondes | le chrono passe en brique, petit battement chaque seconde, vibration |
| Glissé | un petit tampon « THÈME » / « PAS THÈME » apparaît dans le coin |

`prefers-reduced-motion` est respecté.

## Libellés des réponses

**Boutons** : ils reprennent le thème lui-même, « Alexandre le Grand » / « Pas Alexandre le Grand ». Jusqu'à 35 caractères le thème est utilisé tel quel ; au-delà (21 thèmes), `SHORT_THEMES` dans `src/ui/labels.js` donne un libellé court écrit à la main (« Plus grand que la France »). Le libellé peut passer sur 2 à 4 lignes, la police se resserre à 11 px puis 10 px. Le test `tests/labels.test.js` échoue si un nouveau thème > 35 caractères n'a pas de libellé court.

**Tampons, aide au geste, bilan, règles** : mots génériques « Thème » (glissé à droite) / « Pas thème » (à gauche), définis dans `ANSWER`. Le thème complet reste affiché en haut de la carte.

## Composants

| Composant | Classe / fonction |
|---|---|
| En-tête d'écran | `pageHead(titre, chapeau)` |
| Barre du haut | `topbar({ title, onBack, right })` |
| Bouton | `button({ label, variant: 'primary' \| 'ghost' \| 'ink' \| 'danger' })` |
| Bouton icône | `iconButton(icon, label, onClick)` |
| Section | `.panel` + `sectionTitle(texte)` |
| Sélecteur segmenté | `segmented({...})` : cases à filet, sélection pleine encre |
| Interrupteur | `toggle({...})` |
| Catégorie | `categoryChip(nom)` |
| Avatar | `avatar(couleur)` |
| Chiffres clés | `.stat-tiles` / `.stat-tile` |
| Modale | `openModal()`, `confirmDialog()` |
| Toast | `toast(message)` |

## Ton

Tutoiement, phrases courtes, humour pince-sans-rire : « Une belle érudition. », « Il y a de la marge. », « Clément l'emporte ». Les jeux de mots porcins vivent dans le nom et la devise.
