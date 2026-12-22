import { type Assistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe } from './types';

/** Hauteur entre la pompe et la sortie dans le bac : facteur à appliquer au débit réel pour obtenir le débit annoncé. */
const HAUTEURS: Record<string, { label: string; facteur: number }> = {
  basse: { label: 'Moins de 1 m', facteur: 1.3 },
  moyenne: { label: '1 à 1,5 m', facteur: 1.6 },
  haute: { label: 'Plus de 1,5 m', facteur: 2 },
};

export const ASSISTANT: Assistant = {
  titre: 'Quelle pompe de remontée pour votre bac ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    QUESTION_VOLUME,
    {
      id: 'hauteur',
      type: 'boutons',
      libelle: 'Quelle hauteur entre la pompe et la sortie dans le bac ?',
      options: Object.entries(HAUTEURS).map(([id, h]) => ({ id, label: h.label })),
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);
    const h = HAUTEURS[typeof r.hauteur === 'string' && r.hauteur in HAUTEURS ? r.hauteur : 'moyenne'];
    const [a, b] = milieu === 'mer' ? [3, 5] : [4, 6];
    const reel = fourchette(volume, a, b, 'l/h');
    const annonce = fourchette(volume, a * h.facteur, b * h.facteur, 'l/h');

    if (milieu === 'mer' && volume < 100) {
      return {
        verdict: 'non',
        verdictTexte: "Pas besoin de pompe de remontée pour votre bac",
        titre: 'Un nano avec filtre de dos intégré',
        conseils: [
          "En dessous de 100 litres, une décantation complique l'installation pour peu de gain : un bac avec filtre de dos, un petit écumeur et une pompe de brassage suffisent.",
          "Si vous tenez à une décantation, une petite pompe réglable fera l'affaire, au débit indiqué ci-dessous.",
        ],
        chiffre: { label: 'Débit réel, si décantation', valeur: reel },
      };
    }

    if (milieu === 'douce' && volume < 200) {
      return {
        verdict: 'non',
        verdictTexte: "La pompe de remontée n'est pas le bon choix ici",
        titre: 'Un filtre externe',
        chiffre: { label: 'Débit de filtre à viser', valeur: reel },
        conseils: [
          "En eau douce, une décantation ne se justifie que pour les grands bacs. Pour ce volume, un filtre externe est plus simple et aussi efficace.",
        ],
      };
    }

    const conseils: string[] = [
      `Avec cette hauteur, choisissez une pompe annoncée autour de ${annonce} : la boîte indique le débit à zéro mètre.`,
      "Un modèle réglable permet d'ajuster le débit à ce que votre trop-plein peut évacuer, sans bruit ni débordement.",
    ];
    if (volume >= 500) conseils.push('Vérifiez que votre trop-plein et ses tuyaux acceptent ce débit : sur les grands bacs, c’est souvent lui qui limite.');
    else conseils.push("Faites un test de coupure après l'installation : la décantation doit absorber l'eau qui redescend sans déborder.");

    return {
      verdict: 'oui',
      verdictTexte: 'La pompe de remontée est indispensable avec une décantation',
      titre: `Pompe réglable de ${annonce} annoncés`,
      chiffre: { label: 'Débit réel à viser', valeur: reel },
      conseils,
    };
  },
};
