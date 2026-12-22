import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, milieuDe, volumeDe } from './types';

const CHALEURS: OptionAssistant[] = [
  { id: 'tempere', label: 'Moins de 26 °C' },
  { id: 'chaud', label: '26 à 30 °C' },
  { id: 'tres-chaud', label: 'Plus de 30 °C' },
];

const nbVentilateurs = (volume: number): string =>
  volume <= 60 ? '1 ventilateur' : volume <= 150 ? '2 ventilateurs' : '3 à 4 ventilateurs';

const puissanceRefroidisseur = (volume: number): string =>
  volume <= 200 ? '1/10 CV' : volume <= 400 ? '1/5 CV' : volume <= 700 ? '1/4 CV' : '1/3 CV ou plus';

export const ASSISTANT: Assistant = {
  titre: 'Comment rafraîchir votre bac en été ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    QUESTION_VOLUME,
    {
      id: 'chaleur',
      type: 'boutons',
      libelle: 'Quelle température atteint la pièce en été ?',
      options: CHALEURS,
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);
    const chaleur = typeof r.chaleur === 'string' ? r.chaleur : 'chaud';

    if (chaleur === 'tempere') {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de refroidissement pour votre bac',
        titre: 'Surveillez simplement la température',
        conseils: [
          "Tant que la pièce reste sous 26 °C, l'eau ne dépasse pas les valeurs sans danger.",
          "Gardez un thermomètre bien visible : une vague de chaleur peut changer la donne en quelques jours.",
        ],
      };
    }

    const refroidisseur = puissanceRefroidisseur(volume);
    const ventilos = nbVentilateurs(volume);

    // Grand bac, récifal dans une pièce très chaude, ou pièce très chaude avec un bac moyen : refroidisseur.
    const besoinGroupeFroid =
      volume > 300 || (milieu === 'mer' && chaleur === 'tres-chaud') || (chaleur === 'tres-chaud' && volume > 150);

    if (besoinGroupeFroid) {
      return {
        verdict: 'oui',
        verdictTexte: 'Un refroidisseur est conseillé',
        titre: `Refroidisseur de ${refroidisseur}`,
        chiffre: { label: 'Puissance à viser', valeur: refroidisseur },
        conseils: [
          "Des ventilateurs ne feraient baisser l'eau que de 2 à 4 °C : pas assez ici.",
          "Installez-le dans un endroit aéré, pas dans un meuble fermé : il rejette la chaleur dans la pièce.",
          'Réglez-le 1 à 2 °C au-dessus du chauffage pour que les deux ne travaillent pas l’un contre l’autre.',
        ],
      };
    }

    const conseils: string[] = [
      "Complétez chaque jour l'eau évaporée avec de l'eau douce ou osmosée" + (milieu === 'mer' ? ', jamais avec de l’eau salée.' : '.'),
      "Fermez les volets aux heures chaudes et réduisez la durée d'éclairage.",
    ];
    if (chaleur === 'tres-chaud') {
      conseils.unshift("Au-delà de 30 °C dans la pièce, les ventilateurs peuvent ne plus suffire : surveillez le thermomètre et prévoyez un refroidisseur si l'eau dépasse 28 °C.");
    } else if (milieu === 'mer' && volume > 150) {
      conseils.unshift(`Si l'eau dépasse encore 27 °C, passez à un refroidisseur de ${refroidisseur}.`);
    }
    return {
      verdict: chaleur === 'tres-chaud' ? 'possible' : 'oui',
      verdictTexte: chaleur === 'tres-chaud' ? 'Des ventilateurs peuvent suffire, de justesse' : 'Des ventilateurs suffisent',
      titre: `${ventilos.charAt(0).toUpperCase()}${ventilos.slice(1)} au-dessus de l'eau`,
      chiffre: { label: 'À prévoir', valeur: ventilos },
      conseils: conseils.slice(0, 3),
    };
  },
};
