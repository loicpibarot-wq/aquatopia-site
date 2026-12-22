import { type Assistant, type OptionAssistant, QUESTION_MILIEU, milieuDe } from './types';

const ATTENTES: OptionAssistant[] = [
  { id: 'simple', label: 'Un repère simple et bon marché' },
  { id: 'precis', label: 'Une mesure précise et lisible' },
  { id: 'alerte', label: 'Être prévenu en cas de problème' },
];

export const ASSISTANT: Assistant = {
  titre: 'Quel thermomètre pour votre bac ?',
  questions: [
    QUESTION_MILIEU(),
    {
      id: 'attente',
      type: 'boutons',
      libelle: 'Qu’attendez-vous de votre thermomètre ?',
      options: ATTENTES,
      si: (r) => milieuDe(r) !== 'bassin',
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const attente = typeof r.attente === 'string' ? r.attente : 'simple';

    if (milieu === 'bassin') {
      return {
        verdict: 'oui',
        verdictTexte: 'Le thermomètre est très utile',
        titre: 'Thermomètre flottant, ou numérique à sonde longue',
        chiffre: { label: 'Budget', valeur: '5 à 25 €' },
        conseils: [
          "Mesurez en profondeur : en surface, l'eau se réchauffe au soleil et donne une fausse idée.",
          'Sous 14 °C environ, passez à une nourriture légère ; sous 8 à 10 °C, arrêtez de nourrir.',
          'En été, au-delà de 28 °C, ombragez et aérez le bassin.',
        ],
      };
    }

    const conseils: string[] = ["Placez-le à l'opposé du chauffage, à mi-hauteur, et jetez-y un coup d'œil chaque jour."];

    if (milieu === 'mer' && attente === 'simple') {
      conseils.push("En récifal, quelques degrés d'écart comptent : un modèle numérique à sonde est bien plus sûr qu'un adhésif.");
      return {
        verdict: 'oui',
        verdictTexte: 'Le thermomètre est indispensable',
        titre: 'Thermomètre numérique à sonde',
        chiffre: { label: 'Budget', valeur: '10 à 20 €' },
        conseils,
      };
    }

    if (attente === 'alerte') {
      conseils.push("Réglez l'alarme à 1 ou 2 °C de part et d'autre de votre température : vous serez prévenu d'une panne de chauffage ou d'une canicule.");
      if (milieu === 'mer') conseils.push('Un contrôleur avec sonde peut aussi couper le chauffage en cas de surchauffe.');
      return {
        verdict: 'oui',
        verdictTexte: 'Le thermomètre est indispensable',
        titre: 'Thermomètre numérique avec alarme',
        chiffre: { label: 'Budget', valeur: '15 à 30 €' },
        conseils,
      };
    }

    if (attente === 'precis') {
      conseils.push("Vérifiez-le une fois par an en le comparant à un autre thermomètre dans un verre d'eau.");
      return {
        verdict: 'oui',
        verdictTexte: 'Le thermomètre est indispensable',
        titre: 'Thermomètre numérique à sonde',
        chiffre: { label: 'Budget', valeur: '10 à 20 €' },
        conseils,
      };
    }

    conseils.push("Évitez l'adhésif collé sur la vitre comme seul repère : il suit en partie la température de la pièce.");
    return {
      verdict: 'oui',
      verdictTexte: 'Le thermomètre est indispensable',
      titre: 'Thermomètre en verre à ventouse',
      chiffre: { label: 'Budget', valeur: '3 à 8 €' },
      conseils,
    };
  },
};
