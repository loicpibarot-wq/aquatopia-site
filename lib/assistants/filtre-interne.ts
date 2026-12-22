import { type Assistant, type OptionAssistant, QUESTION_VOLUME, fourchette, volumeDe } from './types';

const HABITANTS: (OptionAssistant & { facteur: [number, number] })[] = [
  { id: 'crevettes', label: 'Crevettes ou alevins', facteur: [3, 5], image: '/especes/crevette-red-cherry.webp' },
  { id: 'betta', label: 'Un Betta ou des poissons à voiles', facteur: [3, 4], image: '/especes/combattant-betta.webp' },
  { id: 'classique', label: 'Petits poissons, peuplement classique', facteur: [4, 6], image: '/especes/guppy.webp' },
  { id: 'charge', label: 'Poissons rouges ou bac très peuplé', facteur: [8, 10], image: '/especes/poisson-rouge-carassin-dore.webp' },
];

export const ASSISTANT: Assistant = {
  titre: 'Un filtre interne pour votre bac ?',
  questions: [
    { ...QUESTION_VOLUME, libelle: 'Quel est le volume de votre aquarium ?' },
    { id: 'habitants', type: 'cartes', libelle: 'Quels habitants ?', options: HABITANTS },
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const h = HABITANTS.find((x) => x.id === r.habitants) ?? HABITANTS[2];
    const debit = fourchette(volume, h.facteur[0], h.facteur[1], 'l/h');
    const chiffre = { label: 'Débit à viser', valeur: debit };

    if (volume > 120 || (volume > 80 && h.id === 'charge')) {
      return {
        verdict: 'non',
        verdictTexte: "Le filtre interne n'est pas le bon choix ici",
        titre: 'Filtre externe',
        chiffre,
        conseils: [
          'À ce volume, un filtre interne s’encrasse trop vite et manque de place pour les bactéries.',
          'Un filtre externe rangé dans le meuble offre bien plus de masses filtrantes et s’entretient tous les 1 à 3 mois.',
        ],
      };
    }

    const conseils: string[] = [];
    let verdict: 'oui' | 'possible' = 'oui';
    let titre = 'Filtre interne réglable';
    if (volume > 80) {
      verdict = 'possible';
      titre = 'Filtre interne puissant, ou filtre externe';
      conseils.push('Au-delà de 80 litres, un filtre externe sera plus confortable : moins d’entretien et rien de visible dans le bac.');
    } else if (h.id === 'charge') {
      verdict = 'possible';
      titre = 'Filtre interne largement surdimensionné';
      conseils.push('Les poissons rouges salissent beaucoup et dépassent 25 cm : à terme, ils ont besoin d’un très grand bac ou d’un bassin.');
    }
    if (h.id === 'crevettes') {
      conseils.push("Enfilez une mousse fine sur l'aspiration, ou choisissez un filtre à éponge : c'est la solution la plus sûre pour les petits.");
    } else if (h.id === 'betta') {
      conseils.push('Réglez le débit au minimum et orientez le rejet contre une vitre pour casser le courant.');
    } else {
      conseils.push('Prenez un modèle annoncé pour un volume un peu supérieur au vôtre : le débit baisse quand la mousse se colmate.');
    }
    conseils.push("Rincez la mousse toutes les 2 à 4 semaines dans l'eau du bac, jamais sous le robinet.");

    return {
      verdict,
      verdictTexte: verdict === 'oui' ? 'Le filtre interne est un bon choix' : 'Le filtre interne est possible',
      titre,
      chiffre,
      conseils: conseils.slice(0, 3),
    };
  },
};
