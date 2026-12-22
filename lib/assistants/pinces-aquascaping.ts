import { type Assistant, type OptionAssistant, QUESTION_VOLUME, volumeDe } from './types';

const USAGES: OptionAssistant[] = [
  { id: 'tiges', label: 'Planter des plantes à tiges', image: '/especes/rotala-indica.webp' },
  { id: 'tapis', label: 'Planter un tapis par petites touffes', image: '/especes/eleocharis-parvula.webp' },
  { id: 'epiphytes', label: 'Glisser mousses et épiphytes dans le décor', image: '/especes/bucephalandra.webp' },
];

/** Longueur à viser selon le volume, cohérente avec le tableau de la fiche. */
const longueurPince = (volume: number): string => {
  if (volume <= 40) return '20 à 25 cm';
  if (volume <= 120) return '25 à 30 cm';
  if (volume <= 250) return '30 à 35 cm';
  return '38 cm et plus';
};

export const ASSISTANT: Assistant = {
  titre: 'Quelle pince pour votre bac ?',
  questions: [
    { id: 'usage', type: 'cartes', libelle: 'Que voulez-vous planter ?', options: USAGES },
    QUESTION_VOLUME,
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const chiffre = { label: 'Longueur à viser', valeur: longueurPince(volume) };

    if (r.usage === 'tapis') {
      return {
        verdict: 'oui',
        verdictTexte: 'La pince est indispensable',
        titre: 'Pince courbe',
        chiffre,
        conseils: [
          "Divisez le pot en petites touffes de quelques brins et plantez-les tous les 2 à 3 cm : le tapis se refermera en quelques semaines.",
          "La courbure garde la main hors de l'eau et la plantation bien verticale au premier plan.",
          'Plantez sol humide, avant de remplir, si le bac est neuf : les touffes ne remontent pas.',
        ],
      };
    }
    if (r.usage === 'epiphytes') {
      return {
        verdict: 'possible',
        verdictTexte: 'Pratique, sans être indispensable',
        titre: 'Pince courbe et fine',
        chiffre,
        conseils: [
          "Ne plantez pas les épiphytes dans le sol : leur rhizome pourrirait. Coincez-les dans une fente ou fixez-les avec un fil ou une colle prévue pour l'aquarium.",
          "Pour attacher une plante sur une racine, il est souvent plus simple de le faire hors de l'eau, à la main.",
        ],
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: "La pince d'aquascaping est un bon choix",
      titre: 'Pince droite',
      chiffre,
      conseils: [
        'Retirez les feuilles du bas de la bouture, puis enfoncez-la de 2 à 3 cm dans le sol, pince inclinée.',
        "Ouvrez légèrement la pince avant de la retirer, dans le même angle : la tige reste en place.",
        volume > 250 ? "Dans un bac profond, une pince d'au moins 38 cm évite de tremper le bras." : 'Plantez les tiges par groupes de plusieurs pour obtenir un massif dense.',
      ],
    };
  },
};
