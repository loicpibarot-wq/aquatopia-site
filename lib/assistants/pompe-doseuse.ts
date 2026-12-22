import type { Assistant, OptionAssistant } from './types';

const CORAUX: OptionAssistant[] = [
  { id: 'mous', label: 'Coraux mous', image: '/especes/corail-mou-genre-sarcophyton.webp' },
  { id: 'lps', label: 'LPS', image: '/especes/corail-duncan.webp' },
  { id: 'sps', label: 'SPS ou bac mixte chargé', image: '/especes/acropora-millepora.webp' },
];

export const ASSISTANT: Assistant = {
  titre: 'Quelle pompe doseuse pour votre bac ?',
  questions: [
    { id: 'coraux', type: 'cartes', libelle: 'Quels coraux ?', options: CORAUX },
    { id: 'volume', type: 'volume', libelle: 'Quel volume ?', milieu: () => 'mer' },
  ],
  recommandation: (r) => {
    const volume = typeof r.volume === 'number' ? r.volume : 200;
    const coraux = r.coraux === 'mous' || r.coraux === 'sps' ? r.coraux : 'lps';
    const mesurer = "Avant de régler la dose, mesurez la baisse du KH sur 24 heures sans rien doser.";

    if (coraux === 'mous') {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de pompe doseuse pour votre bac',
        titre: "Des changements d'eau réguliers suffisent",
        conseils: [
          "Les coraux mous consomment très peu de calcium et de KH : un changement d'eau de 10 % par semaine les compense.",
          'Testez le KH toutes les deux semaines. S’il baisse malgré les changements d’eau, une pompe à 2 voies deviendra utile.',
        ],
      };
    }

    if (coraux === 'lps') {
      if (volume < 100) {
        return {
          verdict: 'possible',
          verdictTexte: 'La pompe doseuse est possible',
          titre: 'Pompe à 2 voies, ou dosage manuel',
          chiffre: { label: 'Voies à prévoir', valeur: '2 (calcium, KH)' },
          conseils: [
            "Dans un petit bac de LPS, un ajout manuel quotidien peut suffire, mais la pompe garde des paramètres bien plus stables.",
            mesurer,
          ],
        };
      }
      return {
        verdict: 'oui',
        verdictTexte: 'La pompe doseuse est un bon choix',
        titre: 'Pompe à 3 voies',
        chiffre: { label: 'Voies à prévoir', valeur: '3 (calcium, KH, magnésium)' },
        conseils: [mesurer, 'Corrigez lentement : pas plus de 1 dKH par jour.'],
      };
    }

    const conseils: string[] = [mesurer, 'Dosez calcium et KH à des heures différentes ou à des endroits éloignés : concentrés, ils précipitent.'];
    if (volume >= 400) conseils.push("Pour un grand bac de SPS très consommateur, un réacteur à calcium peut compléter ou remplacer le dosage liquide.");
    return {
      verdict: 'oui',
      verdictTexte: 'La pompe doseuse est indispensable',
      titre: 'Pompe à 4 voies',
      chiffre: { label: 'Voies à prévoir', valeur: '3 à 4 (calcium, KH, magnésium, oligo-éléments)' },
      conseils,
    };
  },
};
