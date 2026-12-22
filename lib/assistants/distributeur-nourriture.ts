import { type Assistant, type Recommandation, QUESTION_MILIEU, milieuDe } from './types';

export const ASSISTANT: Assistant = {
  titre: 'Avez-vous besoin d’un distributeur ?',
  questions: [
    QUESTION_MILIEU(),
    {
      id: 'absence',
      type: 'boutons',
      libelle: 'Pour quel usage ?',
      options: [
        { id: 'weekend', label: 'Un week-end (2 à 3 jours)' },
        { id: 'semaine', label: 'Jusqu’à une semaine' },
        { id: 'deux', label: 'Une à deux semaines' },
        { id: 'long', label: 'Plus de deux semaines' },
        { id: 'quotidien', label: 'Au quotidien, à heure fixe' },
      ],
    },
    {
      id: 'temperature',
      type: 'boutons',
      libelle: "Quelle est la température de l'eau en ce moment ?",
      si: (r) => r.milieu === 'bassin',
      options: [
        { id: 'froid', label: 'Moins de 10 °C' },
        { id: 'frais', label: '10 à 14 °C' },
        { id: 'chaud', label: 'Plus de 14 °C' },
      ],
    },
  ],
  caseACocher: { id: 'jeunes', label: "J'ai des alevins ou de jeunes poissons", si: (r) => milieuDe(r) !== 'bassin' },
  recommandation: (r): Recommandation => {
    const milieu = milieuDe(r);
    const jeunes = r.jeunes === true;

    if (milieu === 'bassin') {
      if (r.temperature === 'froid') {
        return {
          verdict: 'non',
          verdictTexte: 'Pas de distributeur en ce moment',
          titre: 'Ne nourrissez pas sous 10 °C',
          conseils: [
            "Sous 8 à 10 °C, la digestion des poissons de bassin est trop lente : la nourriture non digérée les rend malades et pollue l'eau.",
            "Ils trouvent assez de nourriture naturelle dans le bassin pendant la saison froide.",
          ],
        };
      }
      const conseils = [
        r.temperature === 'frais'
          ? 'Entre 10 et 14 °C, réglez de petites doses et une nourriture pauvre en protéines (au germe de blé).'
          : 'Choisissez un modèle de bassin, étanche à la pluie, posé à l’abri du soleil direct.',
        "Réglez une dose que les poissons mangent en quelques minutes : les restes font verdir l'eau.",
      ];
      if (r.absence === 'weekend') {
        return {
          verdict: 'non',
          verdictTexte: "Pas besoin de distributeur pour un week-end",
          titre: 'Les poissons de bassin trouvent de quoi manger quelques jours',
          conseils,
        };
      }
      return {
        verdict: 'possible',
        verdictTexte: 'Un distributeur de bassin peut rendre service',
        titre: 'Distributeur de bassin étanche',
        chiffre: { label: 'Repas à programmer', valeur: r.temperature === 'frais' ? '1 petit repas par jour' : '1 à 2 petits repas par jour' },
        conseils,
      };
    }

    const conseilMer =
      milieu === 'mer'
        ? 'En récifal, le distributeur ne donne que du sec : prévoyez une ration de granulés que vos poissons acceptent déjà bien.'
        : 'Testez-le une semaine avant le départ en regardant la quantité réellement distribuée.';

    if (r.absence === 'weekend' && !jeunes) {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de distributeur pour un week-end',
        titre: 'Ne nourrissez pas, tout simplement',
        conseils: [
          'Un poisson adulte en bonne santé supporte sans problème deux à trois jours sans manger.',
          "Surtout, pas de double ration avant de partir : elle dégraderait l'eau.",
        ],
      };
    }
    if (r.absence === 'semaine' && !jeunes) {
      return {
        verdict: 'possible',
        verdictTexte: 'Le distributeur est facultatif',
        titre: 'Distributeur simple, ou pas de nourriture',
        chiffre: { label: 'Repas à programmer', valeur: '1 petit repas par jour' },
        conseils: [
          "Jusqu'à une semaine, la plupart des poissons adultes s'en sortent sans nourriture, surtout dans un bac planté.",
          conseilMer,
        ],
      };
    }
    if (r.absence === 'long') {
      return {
        verdict: 'possible',
        verdictTexte: 'Le distributeur ne suffit pas seul',
        titre: 'Distributeur et visite d’une personne de confiance',
        chiffre: { label: 'Repas à programmer', valeur: '1 petit repas par jour' },
        conseils: [
          "Au-delà de deux semaines, prévoyez une vraie visite : changement d'eau partiel, contrôle du filtre et du chauffage.",
          conseilMer,
        ],
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: 'Le distributeur est un bon choix',
      titre: r.absence === 'quotidien' || jeunes ? 'Distributeur programmable plusieurs repas' : 'Distributeur avec ventilation anti-humidité',
      chiffre: { label: 'Repas à programmer', valeur: jeunes ? '2 à 3 petits repas par jour' : '1 petit repas par jour' },
      conseils: [
        jeunes ? 'Les jeunes poissons ont besoin de repas réguliers : réglez de toutes petites doses, plusieurs fois par jour.' : 'Réglez une dose plus petite que ce que vous donnez à la main.',
        conseilMer,
        "Placez-le loin des projections d'eau : l'humidité fait coller la nourriture et bloque le mécanisme.",
      ],
    };
  },
};
