import { type Assistant, QUESTION_MILIEU, QUESTION_VOLUME, milieuDe, volumeDe } from './types';

/** Épaisseur de vitre courante selon le volume (simple repère, à mesurer). */
const epaisseurDe = (volume: number): { valeur: string; modele: string } => {
  if (volume <= 80) return { valeur: '4 à 6 mm', modele: 'Petit aimant' };
  if (volume <= 250) return { valeur: '6 à 10 mm', modele: 'Aimant moyen' };
  if (volume <= 500) return { valeur: '10 à 15 mm', modele: 'Grand aimant' };
  return { valeur: '15 mm et plus', modele: 'Très grand aimant, puissant' };
};

export const ASSISTANT: Assistant = {
  titre: 'Quel aimant pour votre bac ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    QUESTION_VOLUME,
    {
      id: 'vitre',
      type: 'boutons',
      libelle: 'En quoi sont les vitres ?',
      options: [
        { id: 'verre', label: 'Verre' },
        { id: 'acrylique', label: 'Acrylique (plexiglas)' },
        { id: 'inconnu', label: 'Je ne sais pas' },
      ],
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);
    const e = epaisseurDe(volume);
    const chiffre = { label: 'Épaisseur de vitre probable', valeur: e.valeur };
    const mesurer = "Mesurez l'épaisseur sur un bord de la vitre avant d'acheter : c'est elle qui décide du modèle.";

    if (r.vitre === 'acrylique') {
      return {
        verdict: 'possible',
        verdictTexte: "L'aimant est possible, avec un modèle adapté",
        titre: `${e.modele} spécial acrylique, sans lame`,
        chiffre,
        conseils: [
          "L'acrylique se raye bien plus facilement que le verre : uniquement un patin doux, jamais de lame.",
          'Ne descendez jamais jusqu’au sable, et rincez le patin après chaque passage.',
        ],
      };
    }

    const conseils: string[] = [mesurer];
    if (r.vitre === 'inconnu') conseils.push("Le verre est froid au toucher et sonne clair quand on le tapote ; l'acrylique est plus tiède et sonne plus sourd. Dans le doute, prenez un modèle compatible avec les deux.");
    if (milieu === 'mer') conseils.push('En récifal, un modèle à lame amovible décolle les algues calcaires, mais gardez la lame loin du sable et des joints en silicone.');
    else conseils.push('Un modèle flottant remonte seul à la surface s’il se détache : bien pratique au quotidien.');

    return {
      verdict: 'oui',
      verdictTexte: "L'aimant anti-algues est un bon choix",
      titre: milieu === 'mer' ? `${e.modele}, avec lame amovible` : e.modele,
      chiffre,
      conseils,
    };
  },
};
