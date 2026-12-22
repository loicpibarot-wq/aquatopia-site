import { type Assistant, QUESTION_VOLUME, volumeDe } from './types';

export const ASSISTANT: Assistant = {
  titre: 'Un filtre à éponge pour votre bac ?',
  questions: [
    {
      id: 'usage',
      type: 'boutons',
      libelle: 'Pour quel bac ?',
      options: [
        { id: 'crevettes', label: 'Crevettes ou alevins' },
        { id: 'betta', label: 'Un Betta' },
        { id: 'quarantaine', label: 'Quarantaine ou bac hôpital' },
        { id: 'communautaire', label: 'Bac communautaire classique' },
        { id: 'charge', label: 'Poissons rouges ou cichlidés' },
      ],
    },
    { ...QUESTION_VOLUME, libelle: 'Quel est le volume du bac ?' },
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const usage = typeof r.usage === 'string' ? r.usage : 'communautaire';
    const filtre =
      volume <= 30 ? '1 petite éponge' : volume <= 60 ? '1 éponge moyenne' : volume <= 100 ? '1 grande éponge double' : '2 grandes éponges';
    const chiffre = { label: 'Filtre à prévoir', valeur: filtre };

    if (usage === 'charge') {
      return {
        verdict: 'non',
        verdictTexte: "Le filtre à éponge ne suffira pas",
        titre: volume <= 80 ? 'Filtre interne puissant, ou filtre externe' : 'Filtre externe',
        chiffre: { label: 'Débit de filtre à viser', valeur: '8 à 10 × le volume / h' },
        conseils: [
          'Ces poissons salissent beaucoup : il leur faut une filtration bien plus puissante.',
          'Une éponge peut servir en complément, comme réserve de bactéries.',
        ],
      };
    }

    if (volume > 100 && usage !== 'crevettes') {
      return {
        verdict: 'possible',
        verdictTexte: 'Possible en complément',
        titre: 'Filtre externe, complété par une éponge',
        chiffre,
        conseils: [
          'À ce volume, des éponges seules demandent beaucoup de place et d’entretien.',
          'Une éponge en plus du filtre principal garde une réserve de bactéries prête pour un bac de quarantaine.',
        ],
      };
    }

    const conseils: string[] = [];
    if (usage === 'crevettes') conseils.push('Choisissez une mousse à pores fins : même les plus petites crevettes ne passent pas.');
    if (usage === 'betta') conseils.push("Réglez l'air au minimum avec un robinet : le Betta doit pouvoir nager sans lutter contre le courant.");
    if (usage === 'quarantaine')
      conseils.push("Laissez l'éponge tourner en permanence dans votre bac principal : elle sera prête à démarrer la quarantaine le jour venu.");
    if (usage === 'communautaire') conseils.push('Pour un bac de plus de 60 litres bien peuplé, un filtre externe sera plus confortable.');
    conseils.push("Une petite pompe à air suffit ; ajoutez un clapet anti-retour sur le tuyau.");
    conseils.push("Rincez l'éponge dans l'eau du bac toutes les 2 à 6 semaines, jamais sous le robinet.");

    const parfait = usage === 'crevettes' || usage === 'betta' || usage === 'quarantaine';
    return {
      verdict: parfait ? 'oui' : 'possible',
      verdictTexte: parfait ? 'Le filtre à éponge est idéal ici' : 'Le filtre à éponge est possible',
      titre: `${filtre.charAt(0).toUpperCase()}${filtre.slice(1)}, avec une pompe à air`,
      chiffre,
      conseils: conseils.slice(0, 3),
    };
  },
};
