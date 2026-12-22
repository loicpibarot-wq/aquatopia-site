import { type Assistant, type OptionAssistant, QUESTION_VOLUME, volumeDe } from './types';

const USAGES: OptionAssistant[] = [
  { id: 'tiges', label: 'Tailler des plantes à tiges', image: '/especes/rotala-rotundifolia.webp' },
  { id: 'tapis', label: 'Raser un tapis de premier plan', image: '/especes/micranthemum-monte-carlo.webp' },
  { id: 'mousses', label: 'Égaliser des mousses', image: '/especes/mousse-de-java.webp' },
  { id: 'rosettes', label: 'Couper des feuilles à la base', image: '/especes/cryptocoryne-wendtii.webp' },
];

/** Longueur à viser selon le volume, cohérente avec le tableau de la fiche. */
const longueurOutil = (volume: number): string => {
  if (volume <= 40) return '15 à 20 cm';
  if (volume <= 120) return 'Environ 25 cm';
  if (volume <= 250) return 'Environ 30 cm';
  return '35 cm et plus';
};

export const ASSISTANT: Assistant = {
  titre: 'Quels ciseaux pour votre bac ?',
  questions: [
    { id: 'usage', type: 'cartes', libelle: 'Que voulez-vous tailler ?', options: USAGES },
    QUESTION_VOLUME,
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const chiffre = { label: 'Longueur à viser', valeur: longueurOutil(volume) };
    const rincage = "Rincez-les à l'eau claire et séchez-les après chaque taille pour éviter la rouille.";

    if (r.usage === 'tapis') {
      return {
        verdict: 'oui',
        verdictTexte: "Les ciseaux d'aquascaping sont indispensables",
        titre: 'Ciseaux courbes, ou à lames ondulées',
        chiffre,
        conseils: [
          "La courbure permet de tailler à plat, au ras du tapis, sans pointer vers le sol ni arracher les racines.",
          'Les lames ondulées retiennent les brins fins qui glissent entre des lames lisses.',
          "Ramassez les brins coupés à l'épuisette ou au siphon : ils pourriraient au fond.",
        ],
      };
    }
    if (r.usage === 'mousses') {
      return {
        verdict: 'oui',
        verdictTexte: "Les ciseaux d'aquascaping sont un bon choix",
        titre: volume <= 60 ? 'Ciseaux à ressort ou courbes, courts' : 'Ciseaux courbes',
        chiffre,
        conseils: [
          "Les mousses s'égalisent à petits coups ; un ciseau à ressort fatigue moins la main.",
          "Récupérez les fragments à l'épuisette : chaque brin qui dérive repousse ailleurs.",
        ],
      };
    }
    if (r.usage === 'rosettes') {
      return {
        verdict: 'possible',
        verdictTexte: 'Pratiques, sans être indispensables',
        titre: 'Ciseaux droits, assez longs',
        chiffre,
        conseils: [
          'Pour quelques feuilles de temps en temps, des ciseaux droits suffisent ; inutile de multiplier les modèles.',
          "Coupez la feuille au plus près de la base, sans tirer : la plante reste bien en place.",
          rincage,
        ],
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: "Les ciseaux d'aquascaping sont un bon choix",
      titre: 'Ciseaux droits',
      chiffre,
      conseils: [
        "Coupez juste au-dessus d'un nœud : la tige repart en deux pousses et le massif devient plus dense.",
        'Ne taillez pas plus d’un tiers des plantes en une fois.',
        rincage,
      ],
    };
  },
};
