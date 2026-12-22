import { type Assistant, type OptionAssistant, QUESTION_VOLUME, volumeDe } from './types';

const PLANTES: OptionAssistant[] = [
  { id: 'faciles', label: 'Anubias, mousses, cryptocorynes', image: '/especes/anubias-nana.webp' },
  { id: 'tiges', label: 'Plantes à tiges qui poussent vite', image: '/especes/rotala-rotundifolia.webp' },
  { id: 'tapis', label: 'Tapis de premier plan, plantes exigeantes', image: '/especes/hemianthus-callitrichoides-cuba.webp' },
];

const ECLAIRAGES: OptionAssistant[] = [
  { id: 'modere', label: 'Modéré (rampe livrée avec le bac)' },
  { id: 'puissant', label: 'Puissant (rampe pour bac planté)' },
];

/** Débit de départ : environ 1 bulle par seconde pour 100 litres. */
const debitDepart = (volume: number): string => {
  const bulles = volume / 100;
  if (bulles < 0.75) return `1 bulle toutes les ${Math.max(2, Math.round(1 / bulles))} s`;
  const arrondi = Math.round(bulles * 2) / 2;
  return `${arrondi.toLocaleString('fr-FR')} bulle${arrondi >= 2 ? 's' : ''} par seconde`;
};

const systeme = (volume: number): { titre: string; conseil: string } => {
  if (volume <= 40)
    return {
      titre: 'Kit à levure ou à cartouches jetables',
      conseil: "À ce volume, la levure suffit pour commencer. Bouteille en plastique de boisson gazeuse remplie aux trois quarts au plus, jamais de verre, et un clapet anti-retour.",
    };
  if (volume <= 100)
    return {
      titre: 'Bouteille de 500 g à 1 kg avec détendeur',
      conseil: "La levure reste possible pour essayer, mais une petite bouteille donne un débit stable et réglable.",
    };
  if (volume <= 200)
    return {
      titre: 'Bouteille de 2 kg avec détendeur et électrovanne',
      conseil: "Reliez l'électrovanne à une minuterie : CO2 allumé une heure avant l'éclairage, coupé une heure avant son extinction.",
    };
  return {
    titre: 'Bouteille de 2 à 5 kg avec détendeur, électrovanne et réacteur',
    conseil: 'Sur un grand bac, un réacteur sur le tuyau du filtre dissout mieux le CO2 qu’un petit diffuseur.',
  };
};

const SECURITE = 'Fixez la bouteille debout, loin du soleil et des radiateurs, et vérifiez les raccords à l’eau savonneuse.';

export const ASSISTANT: Assistant = {
  titre: 'Faut-il du CO2 dans votre bac ?',
  questions: [
    { id: 'plantes', type: 'cartes', libelle: 'Quelles plantes ?', options: PLANTES },
    QUESTION_VOLUME,
    { id: 'eclairage', type: 'boutons', libelle: 'Quel éclairage ?', options: ECLAIRAGES },
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const plantes = typeof r.plantes === 'string' ? r.plantes : 'tiges';
    const puissant = r.eclairage === 'puissant';
    const s = systeme(volume);
    const chiffre = { label: 'Débit de départ', valeur: debitDepart(volume) };

    if (plantes === 'faciles' && !puissant) {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de CO2 pour votre bac',
        titre: 'Un bac « low-tech » : plantes faciles et éclairage modéré',
        conseils: [
          'Anubias, mousses et cryptocorynes poussent très bien sans injection : croissance plus lente, mais aucun risque pour les poissons.',
          "Un engrais complet de temps en temps et 7 à 8 heures d'éclairage par jour suffisent.",
        ],
      };
    }

    if (plantes === 'faciles') {
      return {
        verdict: 'possible',
        verdictTexte: 'Le CO2 est possible, mais pas nécessaire',
        titre: "Baissez plutôt l'éclairage",
        conseils: [
          "Avec des plantes lentes, une lumière forte profite surtout aux algues. Réduire l'intensité ou la durée est plus simple qu'ajouter du CO2.",
          `Si vous voulez quand même en mettre : ${s.titre.toLowerCase()}.`,
        ],
      };
    }

    if (!puissant) {
      return {
        verdict: 'possible',
        verdictTexte: 'Le CO2 est un plus',
        titre: s.titre,
        chiffre,
        conseils: [
          plantes === 'tapis'
            ? 'Un tapis de premier plan demande aussi un éclairage puissant : sans lui, le CO2 ne suffira pas.'
            : "Sous un éclairage modéré, les plantes à tiges poussent sans CO2, plus lentement. Il les rendra plus denses.",
          s.conseil,
          'Augmentez le débit par petites touches et surveillez les poissons après chaque réglage.',
        ],
      };
    }

    return {
      verdict: 'oui',
      verdictTexte: 'Le CO2 est recommandé',
      titre: s.titre,
      chiffre,
      conseils: [
        s.conseil,
        'Augmentez le débit tous les deux ou trois jours jusqu’à ce que le drop checker soit vert en fin de journée. Poissons en surface : coupez et aérez.',
        volume <= 40 ? 'Ajoutez un engrais : avec plus de CO2, les plantes consomment davantage de nutriments.' : SECURITE,
      ],
    };
  },
};
