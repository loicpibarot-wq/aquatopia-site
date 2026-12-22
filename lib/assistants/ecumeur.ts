import { type Assistant, type OptionAssistant, fourchette, volumeDe } from './types';

const INSTALLATIONS: OptionAssistant[] = [
  { id: 'sump', label: 'Avec une décantation (sump) sous le bac' },
  { id: 'sans', label: 'Sans décantation' },
  { id: 'toutenun', label: 'Bac tout-en-un avec compartiment arrière' },
];

const PEUPLEMENTS: (OptionAssistant & { facteur: [number, number] })[] = [
  { id: 'leger', label: 'Peu de poissons, coraux mous', facteur: [1.2, 1.5], image: '/especes/zoanthaire.webp' },
  { id: 'normal', label: 'Bac mixte, peuplement classique', facteur: [1.5, 2], image: '/especes/poisson-clown-ocellaris.webp' },
  { id: 'charge', label: 'Beaucoup de poissons ou SPS', facteur: [2, 2.5], image: '/especes/acropora-millepora.webp' },
];

export const ASSISTANT: Assistant = {
  titre: 'Quel écumeur pour votre bac récifal ?',
  questions: [
    { id: 'volume', type: 'volume', libelle: 'Quel volume d’eau de mer ?', milieu: () => 'mer' },
    { id: 'installation', type: 'boutons', libelle: 'Comment est installé votre bac ?', options: INSTALLATIONS },
    { id: 'peuplement', type: 'cartes', libelle: 'Quel peuplement ?', options: PEUPLEMENTS },
  ],
  recommandation: (r) => {
    const volume = volumeDe({ ...r, milieu: 'mer' });
    const p = PEUPLEMENTS.find((x) => x.id === r.peuplement) ?? PEUPLEMENTS[1];
    const taille = fourchette(volume, p.facteur[0], p.facteur[1], 'L');

    if (volume < 60) {
      return {
        verdict: 'possible',
        verdictTexte: "L'écumeur n'est pas obligatoire pour un nano",
        titre: 'Changements d’eau réguliers, ou petit écumeur suspendu',
        chiffre: { label: 'Si vous en prenez un, prévu pour', valeur: taille },
        conseils: [
          "Pour un nano peu peuplé, 10 à 15 % d'eau changée chaque semaine suffisent souvent à garder une eau propre.",
          'Un petit écumeur devient utile si vous ajoutez des poissons ou nourrissez beaucoup.',
        ],
      };
    }

    const conseils: string[] = [];
    let titre = 'Écumeur de décantation';
    if (r.installation === 'sans') {
      titre = 'Écumeur suspendu à l’arrière du bac';
      conseils.push("Sans décantation, prenez un modèle suspendu (dit « HOB ») ou interne : vérifiez l'épaisseur de la vitre qu'il peut accrocher.");
      if (volume > 300) conseils.push("Au-delà de 300 litres, une décantation sera plus confortable : elle cache le matériel et accepte un écumeur plus grand.");
    } else if (r.installation === 'toutenun') {
      titre = 'Écumeur compact pour compartiment arrière';
      conseils.push("Mesurez la largeur et la hauteur d'eau du compartiment avant d'acheter : c'est souvent là que ça coince.");
    } else {
      conseils.push("Vérifiez la hauteur d'eau demandée par l'écumeur et qu'il tient dans le compartiment, couvercle compris.");
    }
    conseils.push("Les volumes annoncés sont optimistes : mieux vaut un écumeur un peu trop grand que trop juste.");

    return {
      verdict: 'oui',
      verdictTexte: "L'écumeur est vivement conseillé",
      titre,
      chiffre: { label: 'Écumeur annoncé pour', valeur: taille },
      conseils,
    };
  },
};
