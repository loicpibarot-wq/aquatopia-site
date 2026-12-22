import { type Assistant, QUESTION_MILIEU, QUESTION_VOLUME, milieuDe, volumeDe, nombre } from './types';

const AUTONOMIES: Record<string, { label: string; jours: number }> = {
  courte: { label: 'Quelques jours', jours: 4 },
  semaine: { label: 'Une semaine', jours: 7 },
  deux: { label: 'Deux semaines', jours: 14 },
};

/** Litres affichés avec au plus une décimale. */
const litres = (n: number) => (n < 10 ? n.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) : nombre(n));
/** Arrondi au multiple de 5 litres supérieur, 10 litres au minimum. */
const reserveDe = (n: number) => Math.max(10, Math.ceil(n / 5) * 5);

export const ASSISTANT: Assistant = {
  titre: 'Quel osmolateur pour votre bac ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    QUESTION_VOLUME,
    {
      id: 'autonomie',
      type: 'boutons',
      libelle: 'Combien de temps sans remplir la réserve ?',
      options: Object.entries(AUTONOMIES).map(([id, a]) => ({ id, label: a.label })),
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);
    const a = AUTONOMIES[typeof r.autonomie === 'string' && r.autonomie in AUTONOMIES ? r.autonomie : 'semaine'];
    const [min, max] = milieu === 'mer' ? [0.01, 0.02] : [0.005, 0.01];
    const evapo = `${litres(volume * min)} à ${litres(volume * max)} L par jour`;
    const reserve = reserveDe(volume * max * a.jours);
    const chiffre = { label: `Réserve pour ${a.label.toLowerCase()}`, valeur: `${nombre(reserve)} L` };

    if (milieu === 'douce') {
      return {
        verdict: 'possible',
        verdictTexte: "L'osmolateur est un confort en eau douce",
        titre: 'Osmolateur simple à flotteur, si votre bac est ouvert',
        chiffre,
        conseils: [
          `Évaporation probable : ${evapo}. Avec un couvercle, c'est souvent si peu qu'un appoint lors du changement d'eau suffit.`,
          "Complétez avec de l'eau osmosée ou de l'eau de pluie filtrée : l'eau du robinet ferait monter la dureté peu à peu.",
        ],
      };
    }

    const conseils: string[] = [
      `Évaporation probable : ${evapo}. Mesurez-la sur une semaine pour ajuster.`,
      'Choisissez un modèle avec un second capteur de niveau haut ou une durée maximale de pompage : un osmolateur bloqué en marche peut diluer le bac en quelques heures.',
    ];
    if (reserve > 60) conseils.push("Au-delà de 60 litres, un remplissage automatique de la réserve par l'osmoseur, avec un robinet à flotteur, évite de porter des bidons.");
    else conseils.push("Placez le capteur dans le compartiment de la pompe de remontée, ou à l'abri des vagues si vous n'avez pas de décantation.");

    return {
      verdict: 'oui',
      verdictTexte: "L'osmolateur est indispensable en récifal",
      titre: 'Osmolateur à double sécurité',
      chiffre,
      conseils,
    };
  },
};
