import { type Assistant, type OptionAssistant, QUESTION_VOLUME, volumeDe } from './types';

const SUBSTRATS: OptionAssistant[] = [
  { id: 'sable', label: 'Sable fin' },
  { id: 'sol', label: 'Sol nutritif en billes' },
  { id: 'gravier', label: 'Gravier' },
];

/** Longueur à viser selon le volume, cohérente avec le tableau de la fiche. */
const longueurSpatule = (volume: number): string => {
  if (volume <= 40) return '20 à 25 cm, petite lame';
  if (volume <= 120) return 'Environ 25 cm';
  if (volume <= 250) return 'Environ 30 cm';
  return '35 cm et plus, lame large';
};

export const ASSISTANT: Assistant = {
  titre: 'Une spatule pour votre bac ?',
  questions: [
    { id: 'substrat', type: 'boutons', libelle: 'Quel sol dans votre bac ?', options: SUBSTRATS },
    QUESTION_VOLUME,
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const chiffre = { label: 'Longueur à viser', valeur: longueurSpatule(volume) };

    if (r.substrat === 'gravier') {
      return {
        verdict: 'non',
        verdictTexte: "La spatule n'est pas très utile ici",
        titre: 'Une pince ou la main suffisent',
        conseils: [
          'Les grains de gravier roulent sous la lame : la spatule lisse mal.',
          "Pour déplacer quelques grains, une pince d'aquascaping fait mieux ; pour remodeler, faites-le pendant un changement d'eau.",
        ],
      };
    }
    if (r.substrat === 'sol') {
      return {
        verdict: 'oui',
        verdictTexte: 'La spatule est un bon choix',
        titre: 'Spatule à lame plate',
        chiffre,
        conseils: [
          'Les billes de sol nutritif sont fragiles : poussez-les doucement, sans écraser, pour ne pas troubler l’eau.',
          "Façonnez les pentes avant de remplir et retenez-les avec des roches : sans appui, le sol redescend.",
        ],
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: 'La spatule est un bon choix',
      titre: 'Spatule à lame plate',
      chiffre,
      conseils: [
        "Lissez le premier plan par petits gestes, lame presque à plat : le sable fin se tasse vite et garde la forme.",
        'Attention à ne pas coincer un grain de sable entre la lame et la vitre : il rayerait le verre.',
        volume <= 40 ? 'Dans un nano, une petite lame est plus précise entre les plantes.' : 'Elle sert aussi à décoller les algues sur la vitre, au ras du sable.',
      ],
    };
  },
};
