import { type Assistant, type OptionAssistant, type Recommandation, QUESTION_VOLUME, arrondi, fourchette, nombre, volumeDe } from './types';

/** marge : capacité annoncée à viser, en multiple du volume ; uv : watts d'UV pour 1 000 litres. */
const PEUPLEMENTS: (OptionAssistant & { marge: [number, number]; uv: number })[] = [
  { id: 'sans', label: 'Sans poissons ou très peu', marge: [1, 1.5], uv: 1, image: '/especes/iris-des-marais.webp' },
  { id: 'rouges', label: 'Poissons rouges', marge: [1.5, 2], uv: 2, image: '/especes/poisson-rouge-carassin-dore.webp' },
  { id: 'koi', label: 'Carpes koï', marge: [3, 4], uv: 3, image: '/especes/carpe-koi.webp' },
];

const SOLEIL: (OptionAssistant & { facteur: number })[] = [
  { id: 'ombre', label: "Moins de 4 h de soleil par jour", facteur: 0.75 },
  { id: 'moyen', label: '4 à 6 h de soleil', facteur: 1 },
  { id: 'plein', label: 'En plein soleil', facteur: 1.5 },
];

const typeDeFiltre = (volume: number, koi: boolean): string => {
  if (koi && volume > 20000) return 'Bonde de fond, préfiltre ou tambour, et filtre biologique';
  if (volume > 10000) return 'Filtre gravitaire multichambres';
  if (volume > 3000) return koi ? 'Filtre gravitaire' : 'Filtre sous pression ou gravitaire';
  return 'Filtre sous pression avec UV intégré';
};

export const ASSISTANT: Assistant = {
  titre: 'Quel filtre pour votre bassin ?',
  questions: [
    {
      id: 'peuplement',
      type: 'cartes',
      libelle: 'Quels habitants ?',
      options: PEUPLEMENTS,
    },
    { id: QUESTION_VOLUME.id, type: 'volume', libelle: QUESTION_VOLUME.libelle, milieu: () => 'bassin' },
    {
      id: 'soleil',
      type: 'boutons',
      libelle: 'Le bassin est-il au soleil ?',
      options: SOLEIL,
    },
  ],
  recommandation: (r): Recommandation => {
    const volume = typeof r.volume === 'number' ? r.volume : volumeDe({ milieu: 'bassin' });
    const p = PEUPLEMENTS.find((x) => x.id === r.peuplement) ?? PEUPLEMENTS[1];
    const s = SOLEIL.find((x) => x.id === r.soleil) ?? SOLEIL[1];
    const capacite = fourchette(volume, p.marge[0], p.marge[1], 'L');
    const watts = Math.max(5, Math.round(((volume / 1000) * p.uv * s.facteur) / 5) * 5);
    const koi = p.id === 'koi';

    const conseils: string[] = [
      `Stérilisateur UV : environ ${nombre(watts)} W${s.id === 'plein' ? ', le soleil favorisant l’eau verte' : ''}. Changez l'ampoule chaque printemps.`,
      `Pompe : environ ${nombre(arrondi(volume * (koi ? 1 : 0.5)))} à ${nombre(arrondi(volume * (koi ? 1.5 : 1)))} l/h de débit réel, dans la limite de ce que le filtre accepte.`,
    ];

    if (p.id === 'sans') {
      return {
        verdict: 'possible',
        verdictTexte: 'Un petit filtre est facultatif',
        titre: 'Petit filtre avec UV, ou des plantes en abondance',
        chiffre: { label: 'Filtre annoncé pour', valeur: capacite },
        conseils: [
          "Sans poissons, les plantes épurent l'eau : couvrez un tiers à la moitié de la surface. Un petit filtre avec UV aide surtout contre l'eau verte.",
          conseils[0],
        ],
      };
    }
    if (koi && volume < 5000) {
      return {
        verdict: 'non',
        verdictTexte: 'Le bassin est trop petit pour des koï',
        titre: 'Prévoir au moins 5 000 litres',
        chiffre: { label: 'Filtre annoncé pour', valeur: capacite },
        conseils: [
          'Comptez au moins 5 000 litres, puis environ 1 000 litres de plus par koï adulte, et 1,30 m de profondeur.',
          'Aucun filtre ne compense un bassin trop petit : la température et la qualité de l’eau y varient trop vite.',
        ],
      };
    }
    if (koi) conseils.push('Pour des koï, la filtration se prévoit à la construction : une bonde de fond ne s’ajoute pas après coup.');
    return {
      verdict: 'oui',
      verdictTexte: 'Le filtre est indispensable',
      titre: typeDeFiltre(volume, koi),
      chiffre: { label: 'Filtre annoncé pour', valeur: capacite },
      conseils,
    };
  },
};
