import { type Assistant, type OptionAssistant, type Reponses, VOLUME_DEFAUT, nombre, arrondi } from './types';

const CORAUX: (OptionAssistant & { watts: [number, number]; par?: string })[] = [
  { id: 'poissons', label: 'Poissons et pierres vivantes, sans coraux', watts: [0.2, 0.3], image: '/especes/poisson-clown-ocellaris.webp' },
  { id: 'mous', label: 'Coraux mous', watts: [0.3, 0.5], par: '50 à 150', image: '/especes/corail-mou-genre-sarcophyton.webp' },
  { id: 'lps', label: 'LPS', watts: [0.5, 0.75], par: '100 à 200', image: '/especes/corail-duncan.webp' },
  { id: 'sps', label: 'SPS', watts: [0.75, 1], par: '200 à 400', image: '/especes/acropora-millepora.webp' },
];

const LONGUEURS: (OptionAssistant & { spots: string })[] = [
  { id: 'l60', label: 'Jusqu’à 60 cm', spots: '1 spot' },
  { id: 'l100', label: '60 à 100 cm', spots: '1 à 2 spots, ou une rampe de la longueur du bac' },
  { id: 'l150', label: '100 à 150 cm', spots: '2 à 3 spots, ou une rampe de la longueur du bac' },
  { id: 'l200', label: 'Plus de 150 cm', spots: '3 spots ou plus' },
];

const volumeRecifal = (r: Reponses): number => (typeof r.volume === 'number' ? r.volume : VOLUME_DEFAUT.mer);

export const ASSISTANT: Assistant = {
  titre: 'Quel éclairage pour votre récifal ?',
  questions: [
    { id: 'volume', type: 'volume', libelle: 'Quel volume ?', milieu: () => 'mer' },
    {
      id: 'coraux',
      type: 'cartes',
      libelle: 'Quels coraux ?',
      options: CORAUX,
    },
    {
      id: 'longueur',
      type: 'boutons',
      libelle: 'Quelle longueur de bac ?',
      options: LONGUEURS,
    },
  ],
  recommandation: (r) => {
    const volume = volumeRecifal(r);
    const c = CORAUX.find((x) => x.id === r.coraux) ?? CORAUX[2];
    const l = LONGUEURS.find((x) => x.id === r.longueur) ?? LONGUEURS[1];
    const bas = Math.max(10, arrondi(volume * c.watts[0]));
    const haut = Math.max(bas, arrondi(volume * c.watts[1]));
    const puissance = `${nombre(bas)} à ${nombre(haut)} W`;

    if (c.id === 'poissons') {
      return {
        verdict: 'possible',
        verdictTexte: "Une LED récifale puissante n'est pas indispensable",
        titre: 'Un éclairage marin simple, bleu et blanc',
        chiffre: { label: 'Puissance réelle', valeur: puissance },
        conseils: [
          "Sans coraux, la lumière sert surtout à l'observation : un modèle simple suffit.",
          'Si vous prévoyez des coraux plus tard, une rampe réglable vous évitera de racheter.',
        ],
      };
    }

    const conseils: string[] = [
      'Démarrez à 30 ou 40 % de la puissance, puis augmentez de 10 % par semaine environ en surveillant la couleur des coraux.',
    ];
    if (c.par) conseils.push(`Au niveau des coraux, visez un PAR de ${c.par}.`);
    if (c.id === 'sps') conseils.push('Placez les SPS en haut du décor, près de la lumière, et réservez-les à un bac stable de plusieurs mois.');
    else conseils.push('Programmez 8 à 10 heures par jour avec un lever et un coucher progressifs.');

    return {
      verdict: 'oui',
      verdictTexte: 'La LED récifale est indispensable',
      titre: `${l.spots.charAt(0).toUpperCase()}${l.spots.slice(1)}, ${puissance} au total`,
      chiffre: { label: 'Puissance réelle à viser', valeur: puissance },
      conseils,
    };
  },
};
