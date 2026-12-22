import { type Assistant, type Recommandation, QUESTION_VOLUME, volumeDe } from './types';

const SIPHON = (volume: number): { titre: string; tuyau: string } => {
  if (volume < 60) return { titre: 'Petit siphon à cloche avec poire', tuyau: '12 mm' };
  if (volume <= 150) return { titre: 'Siphon à cloche moyenne avec poire', tuyau: '16 mm' };
  if (volume <= 300) return { titre: 'Siphon à grande cloche', tuyau: '20 à 25 mm' };
  return { titre: 'Siphon raccordé au robinet', tuyau: '20 à 25 mm' };
};

export const ASSISTANT: Assistant = {
  titre: 'Quel aspirateur de sol pour votre bac ?',
  questions: [
    {
      id: 'sol',
      type: 'boutons',
      libelle: 'Quel est le sol de votre bac ?',
      options: [
        { id: 'gravier', label: 'Gravier' },
        { id: 'sable', label: 'Sable fin' },
        { id: 'nutritif', label: 'Sol nutritif (bac planté)' },
        { id: 'nu', label: 'Pas de sol (fond nu)' },
      ],
    },
    QUESTION_VOLUME,
  ],
  caseACocher: { id: 'sensibles', label: "J'ai des crevettes ou des alevins" },
  recommandation: (r): Recommandation => {
    const volume = volumeDe(r);
    const s = SIPHON(volume);
    const conseils: string[] = [];

    if (r.sol === 'nu') {
      conseils.push("Sur un fond nu, la cloche ne sert à rien : un simple tuyau avec un embout rigide suffit pour aspirer les déchets visibles.");
    } else if (r.sol === 'sable') {
      conseils.push("Passez la cloche juste au-dessus du sable, sans l'enfoncer : les déchets montent, les grains retombent.");
    } else if (r.sol === 'nutritif') {
      conseils.push("Ne siphonnez que la surface, autour des plantes : enfoncer la cloche libère les engrais du sol et favorise les algues.");
    } else {
      conseils.push('Enfoncez la cloche dans le gravier, puis relevez-la quand l’eau devient claire, zone par zone.');
    }
    if (volume > 300) {
      conseils.push("À ce volume, un modèle raccordé au robinet et à l'évacuation vous évite des dizaines de seaux.");
    } else if (volume < 40) {
      conseils.push("Dans un petit bac, un tuyau fin laisse le temps de nettoyer le sol avant d'avoir retiré 20 % de l'eau.");
    }
    if (r.sensibles === true) conseils.push("Couvrez l'entrée de la cloche d'une mousse ou d'un filet fin pour ne pas aspirer les petits.");

    if (r.sol === 'nu') {
      return {
        verdict: 'possible',
        verdictTexte: 'Un simple tuyau suffit',
        titre: 'Tuyau de vidange avec embout rigide',
        conseils,
      };
    }
    if (r.sol === 'nutritif') {
      return {
        verdict: 'possible',
        verdictTexte: "L'aspirateur de sol est utile, en surface seulement",
        titre: s.titre,
        chiffre: { label: 'Diamètre de tuyau', valeur: s.tuyau },
        conseils,
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: "L'aspirateur de sol est indispensable",
      titre: s.titre,
      chiffre: { label: 'Diamètre de tuyau', valeur: s.tuyau },
      conseils,
    };
  },
};
