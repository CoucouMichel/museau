/**
 * Libellés des deux réponses.
 *
 * Les boutons reprennent le thème lui-même : « Alexandre le Grand » /
 * « Pas Alexandre le Grand ». Au-delà de 35 caractères le thème ne tient pas
 * dans un demi-bouton : on utilise alors le libellé court écrit à la main
 * ci-dessous (le thème complet reste affiché en haut de la carte).
 * Le test `labels.test.js` garantit qu'aucun thème des données n'est oublié.
 *
 * Les tampons, l'indication de balayage et le récapitulatif gardent les mots
 * génériques « Thème » / « Pas thème ».
 */
export const ANSWER = { yes: 'Thème', no: 'Pas thème' };

export const MAX_BUTTON_LABEL = 35;

export const SHORT_THEMES = {
  'Ville bordée par la mer Méditerranée': 'Ville sur la Méditerranée',
  "Membre du gouvernement d'Adolf Hitler": "Gouvernement d'Hitler",
  'Élément chimique du tableau périodique': 'Élément chimique',
  'Ingrédient de la paella traditionnelle': 'Ingrédient de paella',
  'Bataille de la Première Guerre Mondiale': 'Bataille de 14-18',
  "Monument de l'Antiquité toujours debout": 'Monument antique debout',
  'Vainqueur de la Coupe du monde de rugby': 'Pays champion du monde de rugby',
  'Tableau du MoMA Museum of Art à New York': 'Tableau du MoMA',
  'Instrument à vent de la famille des bois': 'Famille des bois',
  'Pokémon de la première génération (Kanto)': 'Pokémon 1re génération',
  "Capitale à plus de 2 000 mètres d'altitude": 'Capitale à +2 000 m',
  'Pays traversé par le méridien de Greenwich': 'Méridien de Greenwich',
  'Personnalité dont il existe une vraie photo': 'A une vraie photo',
  'Personnalité ayant participé à une croisade': 'A fait une croisade',
  "État membre fondateur de l'Union européenne": "Fondateur de l'UE",
  'Pays vainqueur de la Coupe du Monde de football': 'Pays champion du monde de foot',
  'Joueur vainqueur de la Coupe du Monde de football': 'Joueur champion du monde de foot',
  'Vaccin obligatoire en France pour les nourrissons': 'Vaccin obligatoire',
  'Pays ayant organisé une Coupe du Monde de football': "Pays hôte d'un Mondial de foot",
  'Personnage jouable dans Super Smash Bros. Ultimate': 'Combattant de Smash Bros.',
  'Plus grande superficie que la France métropolitaine': 'Plus grand que la France',
};

/** Libellé du bouton « Thème » pour un thème donné (le thème, ou sa version courte). */
export function themeLabel(theme) {
  const text = String(theme ?? '').trim();
  if (text.length <= MAX_BUTTON_LABEL) return text;
  return SHORT_THEMES[text] ?? `${text.slice(0, MAX_BUTTON_LABEL - 1).trimEnd()}…`;
}

/** Libellés des deux boutons de réponse pour un thème. */
export function answerLabels(theme) {
  const yes = themeLabel(theme);
  return { yes, no: `Pas ${yes}` };
}

/** Taille de police des boutons selon la longueur du libellé le plus long. */
export function answerSize(labels) {
  const n = labels.no.length;
  return n > 28 ? 'xs' : n > 18 ? 's' : 'm';
}
