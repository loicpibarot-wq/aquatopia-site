import { type Assistant, type OptionAssistant, type Recommandation } from './types';

const PROJETS: (OptionAssistant & { profondeurMin: number; profondeurTexte: string })[] = [
  { id: 'plantes', label: 'Mare ou bassin de plantes', profondeurMin: 0.6, profondeurTexte: '60 cm', image: '/especes/iris-des-marais.webp' },
  { id: 'rouges', label: 'Poissons rouges', profondeurMin: 0.8, profondeurTexte: '80 cm', image: '/especes/poisson-rouge-carassin-dore.webp' },
  { id: 'koi', label: 'Carpes koï', profondeurMin: 1.3, profondeurTexte: '1,30 m', image: '/especes/carpe-koi.webp' },
];

const TAILLES: (OptionAssistant & { l: number; L: number })[] = [
  { id: 't2', label: '2 × 1,5 m', L: 2, l: 1.5 },
  { id: 't3', label: '3 × 2 m', L: 3, l: 2 },
  { id: 't4', label: '4 × 3 m', L: 4, l: 3 },
  { id: 't5', label: '5 × 3,5 m', L: 5, l: 3.5 },
  { id: 't6', label: '6 × 4 m', L: 6, l: 4 },
  { id: 't8', label: '8 × 5 m', L: 8, l: 5 },
];

const PROFONDEURS: (OptionAssistant & { p: number })[] = [
  { id: 'p60', label: '60 cm', p: 0.6 },
  { id: 'p80', label: '80 cm', p: 0.8 },
  { id: 'p100', label: '1 m', p: 1 },
  { id: 'p130', label: '1,30 m', p: 1.3 },
  { id: 'p150', label: '1,50 m', p: 1.5 },
];

/** Arrondi au demi-mètre supérieur, écrit à la française. */
const metres = (n: number) => (Math.ceil(n * 2 - 1e-9) / 2).toLocaleString('fr-FR');

export const ASSISTANT: Assistant = {
  titre: 'Quelle bâche pour votre bassin ?',
  questions: [
    {
      id: 'projet',
      type: 'cartes',
      libelle: 'Pour quel bassin ?',
      options: PROJETS,
    },
    {
      id: 'taille',
      type: 'boutons',
      libelle: 'Quelles dimensions, au plus large ?',
      options: TAILLES,
    },
    {
      id: 'profondeur',
      type: 'boutons',
      libelle: 'Quelle profondeur maximale ?',
      options: PROFONDEURS,
    },
  ],
  recommandation: (r): Recommandation => {
    const projet = PROJETS.find((x) => x.id === r.projet) ?? PROJETS[1];
    const t = TAILLES.find((x) => x.id === r.taille) ?? TAILLES[1];
    const p = PROFONDEURS.find((x) => x.id === r.profondeur) ?? PROFONDEURS[1];
    const longueur = metres(t.L + 2 * p.p + 1);
    const largeur = metres(t.l + 2 * p.p + 1);
    const chiffre = { label: 'Bâche à prévoir', valeur: `${longueur} × ${largeur} m` };
    const calcul = `Calcul : chaque côté du bassin + 2 × ${p.label} de profondeur + 1 m de marge. Prévoyez un feutre de la même taille.`;

    if (p.p < projet.profondeurMin) {
      return {
        verdict: 'possible',
        verdictTexte: 'Votre bassin manque de profondeur',
        titre: `Creusez au moins ${projet.profondeurTexte} avant d'acheter la bâche`,
        chiffre,
        conseils: [
          projet.id === 'koi'
            ? 'Les koï ont besoin d’au moins 1,30 m pour passer l’hiver et l’été sans stress, et d’au moins 5 000 litres.'
            : 'Pour garder des poissons toute l’année, une zone de 80 cm à 1 m évite que le bassin gèle entièrement ou surchauffe.',
          'Refaites le calcul avec la nouvelle profondeur : chaque 10 cm de plus ajoute 20 cm de bâche dans chaque sens.',
        ],
      };
    }
    if (projet.id === 'koi' && t.L * t.l * p.p * 0.6 < 5) {
      return {
        verdict: 'possible',
        verdictTexte: 'Le bassin semble petit pour des koï',
        titre: 'Bâche EPDM de 1 mm ou plus',
        chiffre,
        conseils: [
          'Avec des paliers, ce bassin contiendra sans doute moins de 5 000 litres, le minimum conseillé pour des koï.',
          calcul,
        ],
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: 'La bâche est un bon choix',
      titre: projet.id === 'plantes' ? 'Bâche EPDM, ou PVC pour un petit budget' : 'Bâche EPDM de 1 mm',
      chiffre,
      conseils: [
        calcul,
        projet.id === 'plantes'
          ? 'Le PVC suffit pour une mare peu profonde ; l’EPDM dure bien plus longtemps et se pose plus facilement.'
          : 'Avec des poissons, l’EPDM est le choix le plus sûr : souple, durable et sans danger pour la faune.',
        'Protégez les bords du soleil avec des pierres ou de la terre : c’est là que la bâche vieillit en premier.',
      ],
    };
  },
};
