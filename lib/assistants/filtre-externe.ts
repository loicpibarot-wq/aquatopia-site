import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe, nombre, arrondi } from './types';

const PEUPLEMENTS: Record<string, (OptionAssistant & { facteur: [number, number] })[]> = {
  douce: [
    { id: 'plante', label: 'Bac planté, peu peuplé', facteur: [3, 5], image: '/especes/vallisneria-americana.webp' },
    { id: 'classique', label: 'Peuplement classique', facteur: [4, 6], image: '/especes/guppy.webp' },
    { id: 'charge', label: 'Poissons rouges, cichlidés ou bac très peuplé', facteur: [8, 10], image: '/especes/cichlide-zebre-du-malawi.webp' },
  ],
  mer: [
    { id: 'mous', label: 'Coraux mous', facteur: [10, 20], image: '/especes/corail-mou-genre-sarcophyton.webp' },
    { id: 'lps', label: 'LPS', facteur: [20, 30], image: '/especes/corail-duncan.webp' },
    { id: 'sps', label: 'SPS', facteur: [30, 50], image: '/especes/acropora-millepora.webp' },
  ],
  bassin: [
    { id: 'sans', label: 'Sans poissons ou très peu', facteur: [0.3, 0.5], image: '/especes/iris-des-marais.webp' },
    { id: 'rouges', label: 'Poissons rouges', facteur: [0.5, 1], image: '/especes/poisson-rouge-carassin-dore.webp' },
    { id: 'koi', label: 'Carpes koï', facteur: [1, 1.5], image: '/especes/carpe-koi.webp' },
  ],
};

export const ASSISTANT_FILTRE_EXTERNE: Assistant = {
  titre: 'Quel filtre pour votre bac ?',
  questions: [
    QUESTION_MILIEU(),
    QUESTION_VOLUME,
    {
      id: 'peuplement',
      type: 'cartes',
      libelle: (r) => (r.milieu === 'mer' ? 'Quels coraux ?' : 'Quels habitants ?'),
      options: (r) => PEUPLEMENTS[milieuDe(r)],
    },
  ],
  caseACocher: { id: 'sensibles', label: "J'ai des crevettes, des alevins ou un Betta", si: (r) => milieuDe(r) === 'douce' },
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);
    const p = PEUPLEMENTS[milieu].find((x) => x.id === r.peuplement) ?? PEUPLEMENTS[milieu][1];
    const debit = fourchette(volume, p.facteur[0], p.facteur[1], 'l/h');

    if (milieu === 'mer') {
      return {
        verdict: 'non',
        verdictTexte: "Le filtre externe n'est pas le bon choix ici",
        titre: volume < 100 ? 'Pierres vivantes, écumeur et pompe de brassage' : 'Décantation (sump) avec écumeur',
        chiffre: { label: 'Brassage à viser', valeur: debit },
        conseils: [
          "En récifal, ce sont les pierres vivantes et l'écumeur qui filtrent. Un filtre externe accumule les déchets et fait monter les nitrates : on le réserve au charbon actif ou à un réacteur.",
          volume < 100
            ? 'Pour un nano, un écumeur interne ou un filtre de dos suffit, sans décantation.'
            : `Pompe de remontée de la décantation : environ ${nombre(arrondi(volume * 3))} à ${nombre(arrondi(volume * 5))} l/h.`,
          'Répartissez le brassage sur deux pompes pour éviter les zones mortes.',
        ],
      };
    }

    if (milieu === 'bassin') {
      return {
        verdict: 'non',
        verdictTexte: "Le filtre externe n'est pas le bon choix ici",
        titre: 'Filtre de bassin (sous pression ou gravitaire) avec stérilisateur UV',
        chiffre: { label: 'Débit de pompe à viser', valeur: debit },
        conseils: [
          "Un filtre externe d'aquarium est trop petit pour un bassin : il faut un filtre conçu pour l'extérieur.",
          "Le stérilisateur UV évite l'eau verte au printemps et en été.",
          r.peuplement === 'koi'
            ? 'Pour des koï, comptez au moins 1 000 litres par poisson adulte et une filtration très largement dimensionnée.'
            : 'La hauteur entre la pompe et le filtre réduit le débit : prenez une pompe un peu plus puissante.',
        ],
      };
    }

    const conseils: string[] = [];
    let verdict: 'oui' | 'possible' | 'non' = 'oui';
    let titre = 'Filtre externe';
    if (volume < 40) {
      verdict = 'non';
      titre = 'Filtre interne ou filtre à mousse';
      conseils.push('À ce volume, un filtre externe est surdimensionné et prend trop de courant. Un petit filtre interne réglable suffit.');
    } else if (volume < 60) {
      verdict = 'possible';
      titre = 'Filtre interne, ou petit filtre externe';
      conseils.push("Les deux conviennent. Le filtre externe libère de la place dans le bac et s'entretient moins souvent.");
    } else if (volume > 300) {
      titre = 'Deux filtres externes, ou une décantation (sump)';
      conseils.push("Deux filtres plus petits valent mieux qu'un seul énorme : si l'un tombe en panne, l'autre prend le relais.");
    } else {
      conseils.push('Choisissez un modèle annoncé un peu au-dessus de votre volume : le débit réel baisse de 30 à 50 % quand les mousses s’encrassent.');
    }
    if (r.peuplement === 'plante') conseils.push('Placez le rejet sous la surface pour ne pas chasser le CO2 utile aux plantes.');
    if (r.sensibles === true) conseils.push("Protégez l'aspiration avec une mousse et cassez le jet avec une rampe ou un diffuseur.");
    const verdictTexte =
      verdict === 'oui' ? 'Le filtre externe est un bon choix' : verdict === 'possible' ? 'Le filtre externe est possible' : "Le filtre externe n'est pas le bon choix ici";
    return { verdict, verdictTexte, titre, chiffre: { label: 'Débit à viser', valeur: debit }, conseils };
  },
};
