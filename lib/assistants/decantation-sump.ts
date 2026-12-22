import { type Assistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe } from './types';

export const ASSISTANT: Assistant = {
  titre: 'Une décantation pour votre bac ?',
  questions: [QUESTION_MILIEU(['douce', 'mer']), QUESTION_VOLUME],
  caseACocher: { id: 'perce', label: 'Mon bac est percé ou a une colonne de débordement' },
  recommandation: (r) => {
    const mer = milieuDe(r) === 'mer';
    const volume = volumeDe(r);
    const sump = fourchette(volume, 0.2, 0.3, 'L');
    const pompe = fourchette(volume, 3, 5, 'l/h');
    const perce = r.perce === true;
    const conseilPerce = perce
      ? "Faites un test de coupure : débranchez la pompe et vérifiez que le sump absorbe toute l'eau qui redescend."
      : 'Il faut un bac percé avec une colonne de descente, ou une colonne de débordement à siphon bien réglée.';

    const seuilOui = mer ? 200 : 300;
    const seuilNon = mer ? 100 : 200;

    if (volume < seuilNon) {
      return {
        verdict: 'non',
        verdictTexte: "La décantation n'est pas nécessaire",
        titre: mer ? 'Bac tout-en-un avec filtre de dos' : 'Filtre externe',
        chiffre: mer
          ? { label: 'Brassage à viser', valeur: fourchette(volume, 10, 20, 'l/h') }
          : { label: 'Débit de filtre à viser', valeur: fourchette(volume, 4, 6, 'l/h') },
        conseils: mer
          ? ['À ce volume, un compartiment arrière avec un petit écumeur suffit et reste bien plus simple.', 'Ajoutez une ou deux pompes de brassage.']
          : ['Un filtre externe rangé dans le meuble filtre très bien ce volume, sans bac percé.'],
      };
    }

    const verdict = volume >= seuilOui ? 'oui' : 'possible';
    return {
      verdict,
      verdictTexte: verdict === 'oui' ? 'La décantation est un bon choix' : 'La décantation est possible',
      titre: `Sump de ${sump} environ, avec une pompe de remontée de ${pompe}`,
      chiffre: { label: 'Volume du sump', valeur: sump },
      conseils: [
        conseilPerce,
        mer
          ? "Prévoyez trois compartiments : réception, écumeur à niveau constant, puis pompe et osmolateur."
          : 'Remplissez largement le sump de masses filtrantes, et placez-y le chauffage.',
        verdict === 'possible'
          ? mer
            ? 'Un bac tout-en-un avec filtre de dos reste une alternative plus simple à ce volume.'
            : 'Un filtre externe reste plus simple à ce volume.'
          : 'Ajoutez un capteur de niveau haut et une descente de secours.',
      ],
    };
  },
};
