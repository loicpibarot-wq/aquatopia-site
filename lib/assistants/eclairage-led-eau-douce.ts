import { type Assistant, type OptionAssistant, QUESTION_VOLUME, fourchette, volumeDe } from './types';

const PLANTES: (OptionAssistant & { lumens: [number, number] })[] = [
  { id: 'aucune', label: 'Peu ou pas de plantes', lumens: [10, 20], image: '/especes/tetra-neon.webp' },
  { id: 'faciles', label: 'Anubias, fougères, mousses', lumens: [10, 20], image: '/especes/anubias-nana.webp' },
  { id: 'courantes', label: 'Plantes de fond et à tiges courantes', lumens: [20, 40], image: '/especes/cryptocoryne-wendtii.webp' },
  { id: 'exigeantes', label: 'Gazon, plantes rouges exigeantes', lumens: [40, 60], image: '/especes/hemianthus-callitrichoides-cuba.webp' },
];

const HAUTEURS: (OptionAssistant & { facteur: number })[] = [
  { id: 'basse', label: 'Moins de 40 cm', facteur: 1 },
  { id: 'moyenne', label: '40 à 50 cm', facteur: 1 },
  { id: 'haute', label: 'Plus de 50 cm', facteur: 1.25 },
];

export const ASSISTANT: Assistant = {
  titre: 'Quel éclairage pour votre bac ?',
  questions: [
    QUESTION_VOLUME,
    {
      id: 'plantes',
      type: 'cartes',
      libelle: 'Quelles plantes ?',
      options: PLANTES,
    },
    {
      id: 'hauteur',
      type: 'boutons',
      libelle: 'Quelle hauteur d’eau ?',
      options: HAUTEURS,
    },
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const p = PLANTES.find((x) => x.id === r.plantes) ?? PLANTES[2];
    const h = HAUTEURS.find((x) => x.id === r.hauteur) ?? HAUTEURS[0];
    const flux = fourchette(volume, p.lumens[0] * h.facteur, p.lumens[1] * h.facteur, 'lumens');

    const conseils: string[] = ['Choisissez une rampe de la longueur du bac, et programmez 7 à 8 heures par jour avec une minuterie.'];
    if (p.id === 'exigeantes') {
      conseils.push("Une lumière forte ne sert qu'avec du CO2 et des engrais : sans eux, ce sont les algues qui en profitent.");
    } else if (p.id === 'aucune' || p.id === 'faciles') {
      conseils.push("Inutile d'acheter une rampe puissante : un modèle simple suffit et limite les algues.");
    } else {
      conseils.push('Une rampe réglable permet de démarrer à 50 % et de monter progressivement à mesure que les plantes s’installent.');
    }
    if (h.id === 'haute') conseils.push("Avec plus de 50 cm d'eau, placez les plantes exigeantes en hauteur, sur une roche ou un relief.");
    if (volume > 250) conseils.push('À ce volume, deux rampes côte à côte répartissent mieux la lumière.');

    const titre =
      p.id === 'aucune' || p.id === 'faciles'
        ? 'Une rampe LED simple'
        : p.id === 'exigeantes'
          ? 'Une rampe LED puissante et réglable pour bac planté'
          : 'Une rampe LED réglable pour bac planté';

    return {
      verdict: 'oui',
      verdictTexte: p.id === 'aucune' || p.id === 'faciles' ? 'Une LED simple suffit' : 'La LED est le bon choix',
      titre,
      chiffre: { label: 'Flux lumineux à viser', valeur: flux },
      conseils: conseils.slice(0, 3),
    };
  },
};
