import type { Assistant, OptionAssistant } from './types';

const BACS: OptionAssistant[] = [
  { id: 'recifal', label: 'Bac récifal (avec coraux)', image: '/especes/corail-duncan.webp' },
  { id: 'poissons', label: 'Bac marin sans coraux', image: '/especes/poisson-clown-ocellaris.webp' },
  { id: 'saumatre', label: 'Bac d’eau saumâtre', image: '/especes/poisson-archer.webp' },
];

const MESURES: OptionAssistant[] = [
  { id: 'rien', label: 'Je ne mesure pas encore' },
  { id: 'densimetre', label: 'Un densimètre à aiguille' },
  { id: 'sonde', label: 'Une sonde électronique' },
];

export const ASSISTANT: Assistant = {
  titre: 'Quel instrument pour mesurer votre salinité ?',
  questions: [
    { id: 'bac', type: 'cartes', libelle: 'Quel type de bac ?', options: BACS },
    { id: 'mesure', type: 'boutons', libelle: 'Comment mesurez-vous la salinité aujourd’hui ?', options: MESURES },
  ],
  recommandation: (r) => {
    const bac = r.bac;
    const mesure = r.mesure;

    if (bac === 'saumatre') {
      return {
        verdict: 'possible',
        verdictTexte: 'Le réfractomètre est utile, sans être obligatoire',
        titre: 'Réfractomètre optique avec ATC, ou densimètre bien entretenu',
        chiffre: { label: 'Salinité à viser', valeur: 'Selon les espèces, souvent 1,005 à 1,015' },
        conseils: [
          "En eau saumâtre, la plage tolérée est plus large qu'en récifal : un densimètre suffit si vous le rincez bien.",
          "Renseignez-vous sur chaque espèce : certaines vivent en eau douce jeunes et en eau plus salée adultes.",
        ],
      };
    }

    const conseils: string[] = [];
    if (mesure === 'densimetre') {
      conseils.push("Comparez les deux une fois : les densimètres à aiguille sont souvent décalés de plusieurs points sans qu'on le sache.");
    } else if (mesure === 'sonde') {
      conseils.push("Gardez le réfractomètre pour vérifier la sonde : une sonde mal étalonnée dérive sans prévenir.");
    } else {
      conseils.push("Il servira dès le premier jour : pour préparer l'eau de mer, puis pour chaque contrôle hebdomadaire.");
    }
    conseils.push("Étalonnez-le avec une solution à 35 ‰ plutôt qu'à l'eau osmosée : c'est plus juste à la valeur qui compte.");
    if (bac === 'recifal') conseils.push('Les coraux supportent mal les variations : corrigez un écart de salinité sur plusieurs jours.');

    return {
      verdict: 'oui',
      verdictTexte: mesure === 'sonde' ? 'Le réfractomètre reste utile' : 'Le réfractomètre est indispensable',
      titre: 'Réfractomètre optique avec ATC, gradué pour l’eau de mer',
      chiffre: { label: 'Salinité à viser', valeur: '35 g/L (densité 1,025)' },
      conseils,
    };
  },
};
