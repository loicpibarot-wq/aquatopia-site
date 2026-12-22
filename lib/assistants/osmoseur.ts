import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe } from './types';

const HABITANTS: OptionAssistant[] = [
  { id: 'caridina', label: 'Crevettes Caridina (Crystal Red…)', image: '/especes/crevette-crystal-red.webp' },
  { id: 'tres-douce', label: "Discus, tétras d'Amazonie", image: '/especes/discus.webp' },
  { id: 'courants', label: 'Poissons courants (guppys, platys…)', image: '/especes/guppy.webp' },
];

export const ASSISTANT: Assistant = {
  titre: 'Avez-vous besoin d’un osmoseur ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    {
      id: 'habitants',
      type: 'cartes',
      libelle: 'Quels habitants ?',
      options: HABITANTS,
      si: (r) => milieuDe(r) === 'douce',
    },
    QUESTION_VOLUME,
  ],
  caseACocher: {
    id: 'eaudure',
    label: 'Mon eau du robinet est très calcaire ou chargée en nitrates',
    si: (r) => milieuDe(r) === 'douce',
  },
  recommandation: (r) => {
    const volume = volumeDe(r);

    if (milieuDe(r) === 'mer') {
      // Changements d'eau d'environ 10 % par semaine + évaporation.
      const besoin = fourchette(volume, 0.15, 0.2, 'L par semaine');
      if (volume < 60) {
        return {
          verdict: 'possible',
          verdictTexte: "L'osmoseur est conseillé",
          titre: 'Osmoseur de 50 GPD, ou eau osmosée achetée au litre',
          chiffre: { label: 'Eau osmosée à prévoir', valeur: besoin },
          conseils: [
            "Pour un nano, l'eau osmosée achetée en magasin dépanne, mais un osmoseur d'occasion se rentabilise en quelques mois.",
            "N'utilisez jamais l'eau du robinet en récifal : ses nitrates, phosphates et silicates nourrissent les algues.",
            "Prévoyez un réfractomètre pour régler la salinité à 35 g/L (densité 1,025).",
          ],
        };
      }
      return {
        verdict: 'oui',
        verdictTexte: "L'osmoseur est indispensable",
        titre: volume > 300 ? 'Osmoseur de 75 à 100 GPD avec résine' : 'Osmoseur de 50 à 75 GPD avec résine',
        chiffre: { label: 'Eau osmosée à prévoir', valeur: besoin },
        conseils: [
          "Une dernière cartouche de résine descend l'eau à 0 ppm : c'est ce qu'on recherche en récifal.",
          `Au démarrage, il faudra aussi remplir le bac : environ ${volume} litres d'un coup. Prévoyez des bidons de stockage.`,
          "L'osmolateur puise dans cette réserve pour compenser l'évaporation avec de l'eau sans sel.",
        ],
      };
    }

    const habitants = r.habitants;
    const eauDure = r.eaudure === true;

    if (habitants === 'caridina' || habitants === 'tres-douce') {
      return {
        verdict: 'oui',
        verdictTexte: "L'osmoseur est très utile pour votre bac",
        titre: volume > 300 ? 'Osmoseur de 75 GPD' : 'Osmoseur de 50 à 75 GPD',
        chiffre: { label: 'Eau osmosée à prévoir', valeur: fourchette(volume, 0.2, 0.3, 'L par semaine') },
        conseils: [
          habitants === 'caridina'
            ? "Pour les Caridina, on utilise souvent 100 % d'eau osmosée, reminéralisée avec des sels spécifiques aux crevettes."
            : "Coupez l'eau du robinet avec l'eau osmosée et ajustez le mélange avec un test GH et KH.",
          "Ne versez jamais d'eau osmosée pure : sans minéraux, le pH devient instable.",
          'Notez le mélange qui fonctionne et refaites-le à l’identique à chaque changement d’eau.',
        ],
      };
    }

    if (eauDure) {
      return {
        verdict: 'possible',
        verdictTexte: "L'osmoseur peut vous rendre service",
        titre: 'Petit osmoseur de 50 GPD, pour couper votre eau',
        chiffre: { label: 'Eau osmosée à prévoir', valeur: fourchette(volume, 0.1, 0.15, 'L par semaine') },
        conseils: [
          "Mesurez d'abord votre eau (test GH, KH et nitrates) : les résultats de votre commune sont aussi publics.",
          "Un mélange d'environ moitié eau osmosée, moitié eau du robinet suffit souvent.",
          "Pour un petit bac, l'eau osmosée achetée au litre permet d'essayer avant d'investir.",
        ],
      };
    }

    return {
      verdict: 'non',
      verdictTexte: "Pas besoin d'osmoseur pour votre bac",
      titre: "Eau du robinet traitée avec un conditionneur",
      conseils: [
        "Les poissons courants vivent très bien dans l'eau du robinet débarrassée de son chlore.",
        "Un kit de tests (nitrates, GH, KH) vous dira si votre eau pose vraiment problème.",
      ],
    };
  },
};
