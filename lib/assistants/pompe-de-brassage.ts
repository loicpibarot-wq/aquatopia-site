import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe, nombre, arrondi } from './types';

type OptionDebit = OptionAssistant & { facteur: [number, number] };

const HABITANTS: Record<'douce' | 'mer', OptionDebit[]> = {
  douce: [
    { id: 'riviere', label: 'Poissons de rivière (loches, garras…)', facteur: [10, 20], image: '/especes/garra-rufa.webp' },
    { id: 'grand', label: 'Grand bac communautaire', facteur: [2, 4], image: '/especes/cichlide-frontosa-tanganyika.webp' },
    { id: 'calme', label: 'Poissons calmes (Betta, scalaires…)', facteur: [0, 0], image: '/especes/combattant-betta.webp' },
  ],
  mer: [
    { id: 'mous', label: 'Coraux mous', facteur: [10, 20], image: '/especes/corail-mou-genre-sarcophyton.webp' },
    { id: 'lps', label: 'LPS', facteur: [20, 30], image: '/especes/corail-duncan.webp' },
    { id: 'sps', label: 'SPS', facteur: [30, 50], image: '/especes/acropora-millepora.webp' },
  ],
};

export const ASSISTANT: Assistant = {
  titre: 'Quel brassage pour votre bac ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    QUESTION_VOLUME,
    {
      id: 'habitants',
      type: 'cartes',
      libelle: (r) => (milieuDe(r) === 'mer' ? 'Quels coraux ?' : 'Quels habitants ?'),
      options: (r) => HABITANTS[milieuDe(r) === 'mer' ? 'mer' : 'douce'],
    },
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);

    if (milieuDe(r) === 'mer') {
      const h = HABITANTS.mer.find((x) => x.id === r.habitants) ?? HABITANTS.mer[1];
      const debit = fourchette(volume, h.facteur[0], h.facteur[1], 'l/h');
      const nbPompes = volume < 100 ? 1 : volume <= 300 ? 2 : 3;
      return {
        verdict: 'oui',
        verdictTexte: 'La pompe de brassage est indispensable',
        titre:
          nbPompes === 1
            ? 'Une pompe de brassage réglable'
            : `${nbPompes} pompes de brassage, idéalement pilotables`,
        chiffre: { label: 'Brassage total à viser', valeur: debit },
        conseils: [
          nbPompes === 1
            ? "Dans un nano, choisissez une pompe réglable : trop de courant arrache les polypes et soulève le sable."
            : `Soit environ ${nombre(arrondi((volume * h.facteur[0]) / nbPompes))} à ${nombre(arrondi((volume * h.facteur[1]) / nbPompes))} l/h par pompe.`,
          'Placez les pompes de part et d’autre pour croiser les courants, sans viser directement les coraux.',
          r.habitants === 'sps'
            ? 'Les SPS aiment un courant fort et alterné : un contrôleur qui fait varier le débit est un vrai plus.'
            : 'Un courant alterné ou aléatoire évite les zones mortes mieux qu’un flux constant.',
        ],
      };
    }

    const h = HABITANTS.douce.find((x) => x.id === r.habitants) ?? HABITANTS.douce[1];

    if (h.id === 'calme') {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de pompe de brassage pour votre bac',
        titre: 'Le rejet du filtre suffit',
        conseils: [
          'Betta, scalaires et poissons à longues nageoires préfèrent une eau calme : un courant fort les épuise.',
          'Si la surface ne bouge pas du tout, orientez légèrement le rejet du filtre vers elle pour l’oxygénation.',
        ],
      };
    }

    if (h.id === 'grand' && volume < 300) {
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de pompe de brassage pour votre bac',
        titre: 'Un filtre bien dimensionné suffit',
        chiffre: { label: 'Débit du filtre à viser', valeur: fourchette(volume, 4, 6, 'l/h') },
        conseils: [
          "En dessous de 300 litres, un filtre de 4 à 6 fois le volume par heure brasse assez l'eau.",
          'Si un coin reste sale, essayez d’abord de réorienter le rejet du filtre.',
        ],
      };
    }

    if (h.id === 'grand') {
      return {
        verdict: 'possible',
        verdictTexte: 'Une pompe de brassage peut être utile',
        titre: 'Une petite pompe de brassage en complément du filtre',
        chiffre: { label: 'Brassage à ajouter', valeur: fourchette(volume, h.facteur[0], h.facteur[1], 'l/h') },
        conseils: [
          'Placez-la à l’opposé du rejet du filtre, là où les déchets s’accumulent.',
          'Gardez des zones calmes avec des plantes ou du décor pour que les poissons puissent se reposer.',
        ],
      };
    }

    return {
      verdict: 'oui',
      verdictTexte: 'La pompe de brassage est un bon choix',
      titre: 'Une ou deux pompes de brassage, en plus du filtre',
      chiffre: { label: 'Brassage total à viser, filtre compris', valeur: fourchette(volume, h.facteur[0], h.facteur[1], 'l/h') },
      conseils: [
        'Créez un courant dans un seul sens, sur la longueur du bac, comme une rivière.',
        'Les poissons de courant ont besoin de beaucoup d’oxygène : gardez la surface bien agitée et l’eau pas trop chaude.',
        'Laissez quelques zones abritées derrière des pierres pour qu’ils puissent se reposer.',
      ],
    };
  },
};
