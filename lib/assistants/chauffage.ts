import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, milieuDe, volumeDe, nombre, arrondi } from './types';

const PIECES: (OptionAssistant & { facteur: [number, number] })[] = [
  { id: 'chauffee', label: 'Pièce chauffée l’hiver', facteur: [1, 1.2] },
  { id: 'fraiche', label: 'Pièce fraîche (16 à 18 °C l’hiver)', facteur: [1.3, 1.5] },
  { id: 'garage', label: 'Garage, véranda ou pièce non chauffée', facteur: [1.5, 2] },
];

export const ASSISTANT: Assistant = {
  titre: 'Quel chauffage pour votre bac ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    QUESTION_VOLUME,
    {
      id: 'piece',
      type: 'boutons',
      libelle: 'Où se trouve le bac ?',
      options: PIECES,
    },
  ],
  caseACocher: {
    id: 'eaufroide',
    label: "Mon bac accueille des poissons rouges ou des espèces d'eau froide",
    si: (r) => milieuDe(r) === 'douce',
  },
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);
    const piece = PIECES.find((x) => x.id === r.piece) ?? PIECES[0];

    if (milieu === 'douce' && r.eaufroide === true) {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de chauffage pour votre bac',
        titre: 'Laissez l’eau à température ambiante',
        conseils: [
          "Les poissons rouges et les espèces d'eau froide vivent mieux entre 15 et 22 °C : un chauffage raccourcit leur vie.",
          'Un thermomètre reste utile pour surveiller les fortes chaleurs en été.',
        ],
      };
    }

    const bas = Math.max(25, arrondi(volume * piece.facteur[0]));
    const haut = Math.max(bas, arrondi(volume * piece.facteur[1]));
    const puissance = bas === haut ? `${nombre(bas)} W` : `${nombre(bas)} à ${nombre(haut)} W`;
    const deux = volume > 150;

    const conseils: string[] = [];
    if (deux) {
      conseils.push(
        `Répartissez cette puissance sur deux chauffages d'environ ${nombre(arrondi(bas / 2))} W, un à chaque extrémité : la chaleur est plus homogène et la panne d'un appareil ne met pas le bac en danger.`,
      );
    } else {
      conseils.push("Placez-le près de la sortie du filtre, là où l'eau circule, et le thermomètre à l'autre bout du bac.");
    }
    if (piece.id === 'garage') {
      conseils.push(
        "Dans une pièce non chauffée, l'écart de température est grand : un couvercle et un panneau isolant sous le bac et à l'arrière réduisent beaucoup la consommation.",
      );
    } else {
      conseils.push('Vérifiez le réglage avec un thermomètre séparé : les graduations des chauffages sont souvent approximatives.');
    }
    if (milieu === 'mer') conseils.push('En récifal, choisissez un modèle en titane ou piloté par un contrôleur avec sonde, plus sûr.');

    return {
      verdict: piece.id === 'garage' ? 'possible' : 'oui',
      verdictTexte: piece.id === 'garage' ? 'Possible, mais le chauffage va beaucoup travailler' : 'Le chauffage est indispensable',
      titre: deux ? `Deux chauffages, ${puissance} au total` : `Chauffage de ${puissance}`,
      chiffre: { label: 'Puissance à viser', valeur: puissance },
      conseils: conseils.slice(0, 3),
    };
  },
};
