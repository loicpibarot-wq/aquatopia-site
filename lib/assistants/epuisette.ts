import { type Assistant, type OptionAssistant, QUESTION_MILIEU, milieuDe } from './types';

type Habitant = OptionAssistant & { filet: string; mailles: string };

const HABITANTS: Record<'douce' | 'mer' | 'bassin', Habitant[]> = {
  douce: [
    { id: 'petits', label: 'Petits poissons (néons, guppys)', image: '/especes/tetra-cardinal.webp', filet: '7 à 10 cm', mailles: 'fines' },
    { id: 'voiles', label: 'Poissons à voiles (Betta)', image: '/especes/combattant-betta.webp', filet: '10 à 12 cm', mailles: 'très fines et souples' },
    { id: 'crevettes', label: 'Crevettes ou alevins', image: '/especes/crevette-red-cherry.webp', filet: '7 à 8 cm', mailles: 'très fines' },
    { id: 'gros', label: 'Gros poissons (scalaires, cichlidés)', image: '/especes/cichlide-zebre-du-malawi.webp', filet: '15 à 25 cm', mailles: 'fines' },
  ],
  mer: [
    { id: 'petits', label: 'Poissons-clowns et petits poissons', image: '/especes/poisson-clown-ocellaris.webp', filet: '10 à 15 cm', mailles: 'fines' },
    { id: 'epines', label: 'Chirurgiens et poissons à épines', image: '/especes/chirurgien-bleu.webp', filet: '20 cm et plus', mailles: 'très fines' },
    { id: 'crevettes', label: 'Crevettes', image: '/especes/crevette-nettoyeuse.webp', filet: '8 à 10 cm', mailles: 'très fines' },
  ],
  bassin: [
    { id: 'rouges', label: 'Poissons rouges', image: '/especes/poisson-rouge-carassin-dore.webp', filet: '30 à 40 cm', mailles: 'fines' },
    { id: 'koi', label: 'Carpes koï', image: '/especes/carpe-koi.webp', filet: '50 à 60 cm', mailles: 'fines et sans nœuds' },
  ],
};

export const ASSISTANT: Assistant = {
  titre: 'Quelle épuisette pour vos poissons ?',
  questions: [
    QUESTION_MILIEU(),
    {
      id: 'habitants',
      type: 'cartes',
      libelle: (r) => (milieuDe(r) === 'bassin' ? 'Quels poissons ?' : 'Qui voulez-vous attraper ?'),
      options: (r) => HABITANTS[milieuDe(r)],
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const liste = HABITANTS[milieu];
    const h = liste.find((x) => x.id === r.habitants) ?? liste[0];
    const chiffre = { label: 'Largeur du filet', valeur: h.filet };

    if (milieu === 'mer' && h.id === 'epines') {
      return {
        verdict: 'non',
        verdictTexte: "L'épuisette n'est pas le bon choix ici",
        titre: 'Un récipient transparent ou un piège à poissons',
        chiffre: { label: 'Si épuisette malgré tout', valeur: h.filet },
        conseils: [
          'Les épines des chirurgiens et des balistes se prennent dans les mailles : le poisson se blesse en se débattant.',
          'Guidez-le doucement vers un grand récipient transparent posé dans le bac, ou utilisez un piège appâté.',
        ],
      };
    }

    if (milieu === 'bassin') {
      return {
        verdict: 'oui',
        verdictTexte: "L'épuisette est indispensable au bassin",
        titre: `Épuisette de bassin de ${h.filet}, à manche télescopique`,
        chiffre,
        conseils: [
          h.id === 'koi'
            ? 'Pour une koï adulte, une épuisette sert à la guider : soulevez-la ensuite dans une bassine flottante plutôt que dans le filet, pour ne pas abîmer ses écailles.'
            : 'Un manche télescopique permet d’atteindre le milieu du bassin sans y entrer.',
          'Elle sert aussi à retirer les feuilles mortes sans remuer le fond.',
        ],
      };
    }

    const conseils: string[] = ['Prenez-en deux : une immobile, l’autre qui guide doucement le poisson vers elle.'];
    if (h.id === 'crevettes') conseils.push('Pour les plus petites, un piège appâté ou un petit récipient sont souvent plus efficaces.');
    else if (h.id === 'voiles') conseils.push("Des mailles grossières accrochent les nageoires : choisissez un filet très souple, ou guidez le Betta vers un gobelet.");
    else conseils.push('Retirez le décor mobile et baissez la lumière avant de commencer.');

    return {
      verdict: 'oui',
      verdictTexte: "L'épuisette est un bon choix",
      titre: `Épuisette de ${h.filet}, mailles ${h.mailles}`,
      chiffre,
      conseils,
    };
  },
};
