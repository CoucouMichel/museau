# Charte graphique Museau — direction « Affiche »

## Intention

Museau est un jeu d'ambiance de culture générale, et le cochon y grogne à chaque erreur. La charte doit accueillir ce bruit sans tomber dans le cartoon : **de l'affiche moderne**, pas de la bande dessinée. Aplats francs, grosse typographie condensée, une couleur par sens, et un cri écrit en lettres géantes chaque fois que le cochon ouvre la bouche.

Trois principes :

1. **Le son a toujours son image.** Chaque bruit a un équivalent visuel : le tic du compte à rebours change l'écran de couleur, une bonne réponse tombe en « BIEN VU. », un raté en « OUÏNK ! », la carte est barrée. Les cris écrits sont indexés sur les variantes sonores (`CRIES` dans `src/ui/screens/play.js`, même ordre que `wrong-1…5.mp3`).
2. **Des aplats, pas de contours ni d'ombres.** Aucune ombre portée, aucun dégradé, aucun contour épais. La forme vient de la couleur et de l'échelle.
3. **Une couleur par sens.** Rose = la marque et l'action. Bleu = dans le thème. Orange = intrus. Bleu/orange (et non vert/rouge) : distincts aussi pour les daltoniens.

Le mode sombre est la même affiche tirée sur papier noir : fond encre chaude, texte ivoire, bleu et orange éclaircis pour le texte.

## Logo & monogramme

Le **groin en trait** (dérivé de `assets/logo-outline.png`) est le monogramme. Il hérite de la couleur du texte (`currentColor`).

- `logo()` : grand disque rose débordant du cadre, groin encre dedans, « MUSEAU » en lettres géantes, devise sur un bandeau encre.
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
| **Orange (intrus), aplat** | `--c-tomato` | `#EF4B2F` | idem |
| **Bleu (thème), aplat** | `--c-blue` | `#2B3FD6` | `#4A5FF0` |
| Orange/accent en texte | `--c-no`, `--c-accent` | `#C4311B` | `#FF7A5E` |
| Bleu en texte | `--c-yes` | `#2B3FD6` | `#9AA6FF` |

Règles :
- Deux familles de tokens : les **aplats** (`--c-pink`, `--c-tomato`, `--c-blue` + `--c-on-*` pour le texte posé dessus, toujours encre sur rose/orange et ivoire sur bleu) et les **couleurs de texte** (`--c-accent`, `--c-yes`, `--c-no`), plus foncées en clair, plus claires en sombre pour garder 4,5:1.
- **Aucune couleur en dur** hors `tokens.css`, sauf les couleurs de données (catégories, joueurs) et le fond « GROIN ! » du compte à rebours.
- Action principale = bouton **plein rose**. Secondaire = **contour encre**. Intrus/Thème = plein orange / plein bleu.

### Catégories & joueurs

Les couleurs de catégorie (`src/data/categories.js`) et de joueur (`PLAYER_COLORS`, `src/core/profiles.js`) sont des teintes sourdes, en petites touches (carré de 8–10 px, cercle fin de l'avatar). En mode sombre, elles sont éclaircies via `--data-mix`.

## Typographie

| Usage | Police | Réglage |
|---|---|---|
| Titres, mots des cartes, scores, noms, menus | **Bricolage Grotesque** (variable) | graisse 800, **largeur 75 %** (condensé), capitales, interlignage 0,8–0,95 |
| Interface, surtitres, boutons, textes courants | **Inter** | 400 / 500 / 600 / 700 |

Les deux polices sont sous licence OFL et **embarquées** (`@fontsource-variable/bricolage-grotesque`, `@fontsource/inter`). Pas d'italique : on joue sur l'échelle (du 22 px au 11 rem) plutôt que sur le style.

| Élément | Réglage |
|---|---|
| Titre d'écran (`.page-title`) | display 56 px, interlignage 0,88 |
| Chapeau (`.page-lede`) | display 22 px, orange |
| Surtitre (`.kicker`) | Inter 600, 11 px, capitales, interlettrage 0,18 em |
| Bouton | Inter 700, 12 px, capitales, interlettrage 0,16 em |
| Mot de la carte | display 35 → 76 px selon la longueur (`wordSize`) |
| Score | display 84 px (jeu), 144 px (bilan), 176 px (solo) |
| Nom du joueur (« Au tour de ») | display, taille calculée pour remplir la largeur |

Typographie française : espace fine insécable avant `?` `!` `:` ( ), apostrophe typographique (’).

## Formes

| Token | Valeur |
|---|---|
| `--radius` | 0 : angles droits (boutons, cartes, bandeaux) |
| `--hairline` | 1 px : filets légers |
| `--rule-strong` | 2 px : filets d'encre sous les titres de section, listes, menu |
| `--radius-pill` | réservé aux puces joueurs, interrupteurs, avatars et au disque du logo |

## Mouvement et son

| Moment | Image | Son |
|---|---|---|
| Compte à rebours 3 · 2 · 1 | plein écran rose → orange → bleu, chiffre géant, légende (« Ça renifle », « Ça s'agite »…) | `tick` à chaque chiffre |
| Départ | fond encre, « GROIN ! » rose | `go` |
| Bonne réponse | bandeau « BIEN VU. » dans la couleur de la vérité (bleu ou orange), score qui rebondit | `correct` |
| Mauvaise réponse | bandeau encre « OUÏNK ! », barre sur le mot | `wrong-1…5` |
| 5 dernières secondes | pastille du chrono orange qui bat à chaque seconde | haptique |

La carte qui s'envole prend la couleur de la **vérité** (bleu : c'était dans le thème, orange : c'était un intrus) ; le cri ou le « bravo » dit si on avait raison. Pendant le glissé, elle se teinte du **choix** en cours.

Les cris ne bloquent jamais le jeu : ils flottent par-dessus la pile (`pointer-events: none`, 0,9 s) pendant que la carte suivante est déjà jouable. `prefers-reduced-motion` est respecté.

## Composants

| Composant | Classe / fonction |
|---|---|
| En-tête d'écran | `pageHead(titre, chapeau)` |
| Barre du haut | `topbar({ title, onBack, right })` |
| Bouton | `button({ label, variant: 'primary' \| 'ghost' \| 'ink' \| 'yes' \| 'no' \| 'danger' })` |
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

Tutoiement, phrases courtes, humour pince-sans-rire : « Une belle érudition. », « Il y a de la marge. », « Clément l'emporte ». Les jeux de mots porcins vivent dans le nom, la devise et les cris.
