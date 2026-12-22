import { type Assistant, type OptionAssistant, QUESTION_MILIEU, milieuDe } from './types';

const SITUATIONS: OptionAssistant[] = [
  { id: 'cyclage', label: 'Bac neuf, en cours de démarrage' },
  { id: 'stable', label: 'Bac installé et stable' },
  { id: 'probleme', label: 'Un souci : poisson malade, eau trouble, algues' },
];

const CORAUX: OptionAssistant[] = [
  { id: 'mous', label: 'Poissons et coraux mous', image: '/especes/corail-mou-genre-sarcophyton.webp' },
  { id: 'lps', label: 'LPS', image: '/especes/corail-duncan.webp' },
  { id: 'sps', label: 'SPS', image: '/especes/acropora-millepora.webp' },
];

export const ASSISTANT: Assistant = {
  titre: 'Quels tests pour votre bac ?',
  questions: [
    QUESTION_MILIEU(),
    { id: 'situation', type: 'boutons', libelle: 'Où en est votre bac ?', options: SITUATIONS },
    {
      id: 'coraux',
      type: 'cartes',
      libelle: 'Que gardez-vous ?',
      options: CORAUX,
      si: (r) => milieuDe(r) === 'mer' && r.situation !== 'cyclage',
    },
  ],
  caseACocher: {
    id: 'exigeants',
    label: "J'ai des crevettes, des espèces d'eau douce exigeantes ou du CO2",
    si: (r) => milieuDe(r) === 'douce',
  },
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const situation = r.situation;

    if (situation === 'cyclage') {
      return {
        verdict: 'oui',
        verdictTexte: 'Le kit de tests est indispensable',
        titre: 'Coffret en gouttes : ammoniac, nitrites, nitrates',
        chiffre: { label: 'Fréquence', valeur: '2 à 3 fois par semaine' },
        conseils: [
          "N'ajoutez des animaux que quand l'ammoniac et les nitrites restent à zéro plusieurs jours de suite.",
          milieu === 'mer'
            ? 'Mesurez aussi la salinité au réfractomètre dès le remplissage.'
            : 'Les bandelettes ne suffisent pas pour suivre un cyclage : préférez les gouttes.',
          "Vérifiez la date de péremption des réactifs avant de vous y fier.",
        ],
      };
    }

    if (situation === 'probleme') {
      return {
        verdict: 'oui',
        verdictTexte: 'Testez avant toute autre action',
        titre: 'Ammoniac et nitrites en premier, puis nitrates et pH',
        chiffre: { label: 'À tester tout de suite', valeur: 'NH3/NH4, NO2' },
        conseils: [
          "S'ils ne sont pas à zéro, faites un changement d'eau partiel et réduisez la nourriture.",
          milieu === 'mer' ? 'Contrôlez aussi la salinité et la température.' : "Contrôlez aussi la température et le pH.",
          'Notez les résultats : ils aideront si vous demandez conseil.',
        ],
      };
    }

    if (milieu === 'mer') {
      const durs = r.coraux === 'lps' || r.coraux === 'sps';
      return {
        verdict: 'oui',
        verdictTexte: 'Le kit de tests est indispensable',
        titre: durs ? 'Tests KH, calcium, magnésium, nitrates et phosphates' : 'Tests nitrates, phosphates et KH',
        chiffre: { label: 'Fréquence', valeur: r.coraux === 'sps' ? 'KH plusieurs fois par semaine' : 'Chaque semaine' },
        conseils: [
          durs
            ? 'Les coraux durs consomment calcium et KH : testez avant chaque réglage de dosage, jamais à l’aveugle.'
            : 'Avec des coraux mous, nitrates, phosphates et KH suffisent pour suivre le bac.',
          'Mesurez la salinité au réfractomètre, pas avec un densimètre à aiguille.',
          'Choisissez des tests en gouttes de qualité récifale : les écarts à surveiller sont petits.',
        ],
      };
    }

    if (milieu === 'bassin') {
      return {
        verdict: 'oui',
        verdictTexte: 'Un petit kit de tests suffit',
        titre: 'Tests nitrites, pH et KH',
        chiffre: { label: 'Fréquence', valeur: 'Au printemps, puis chaque mois' },
        conseils: [
          'Testez surtout à la remise en route du filtre au printemps et en cas de forte chaleur.',
          'Un KH trop bas laisse le pH varier fortement entre le jour et la nuit.',
        ],
      };
    }

    const exigeants = r.exigeants === true;
    return {
      verdict: 'oui',
      verdictTexte: 'Le kit de tests est indispensable',
      titre: exigeants ? 'Coffret en gouttes avec GH et KH' : 'Coffret en gouttes : nitrates, pH, GH, KH',
      chiffre: { label: 'Fréquence', valeur: 'Toutes les 1 à 2 semaines' },
      conseils: [
        "Le taux de nitrates vous dit quand changer l'eau.",
        exigeants
          ? 'Pour les crevettes et le CO2, GH, KH et pH comptent beaucoup : testez après chaque changement d’eau.'
          : 'Gardez le test des nitrites sous la main en cas de souci.',
      ],
    };
  },
};
