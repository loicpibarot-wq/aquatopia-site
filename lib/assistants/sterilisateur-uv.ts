import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, milieuDe, volumeDe, nombre } from './types';

/** Puissances de lampe courantes dans le commerce. */
const PUISSANCES = [5, 7, 9, 11, 13, 18, 24, 36, 55, 75];

/** Puissance courante juste au-dessus du besoin ; au-delà de 75 W, arrondi à la dizaine. */
const puissanceLampe = (besoin: number): string => {
  const p = PUISSANCES.find((x) => x >= besoin);
  return p !== undefined ? `${p} W` : `environ ${nombre(Math.round(besoin / 10) * 10)} W`;
};

const OBJECTIFS: OptionAssistant[] = [
  { id: 'verte', label: 'Eau verte ou trouble' },
  { id: 'maladies', label: 'Limiter maladies et parasites' },
  { id: 'rien', label: 'Rien de particulier, mon eau est claire' },
];

const POISSONS_BASSIN: (OptionAssistant & { litresParWatt: number })[] = [
  { id: 'sans', label: 'Sans poissons ou très peu', litresParWatt: 400, image: '/especes/iris-des-marais.webp' },
  { id: 'rouges', label: 'Poissons rouges', litresParWatt: 250, image: '/especes/poisson-rouge-carassin-dore.webp' },
  { id: 'koi', label: 'Carpes koï', litresParWatt: 150, image: '/especes/carpe-koi.webp' },
];

export const ASSISTANT: Assistant = {
  titre: 'Quel stérilisateur UV pour votre bac ?',
  questions: [
    QUESTION_MILIEU(),
    QUESTION_VOLUME,
    {
      id: 'objectif',
      type: 'boutons',
      libelle: 'Que voulez-vous régler ?',
      options: OBJECTIFS,
      si: (r) => milieuDe(r) !== 'bassin',
    },
    {
      id: 'poissons',
      type: 'cartes',
      libelle: 'Quels habitants ?',
      options: POISSONS_BASSIN,
      si: (r) => milieuDe(r) === 'bassin',
    },
  ],
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);

    if (milieu === 'bassin') {
      const p = POISSONS_BASSIN.find((x) => x.id === r.poissons) ?? POISSONS_BASSIN[1];
      const besoin = volume / p.litresParWatt;
      const puissance = puissanceLampe(besoin);
      const conseils: string[] = [
        "Faites passer l'eau dans l'UV avant le filtre : les algues agglomérées y seront piégées.",
        "Changez la lampe chaque printemps et rentrez l'appareil à l'abri du gel l'hiver.",
      ];
      if (besoin > 75) conseils.unshift('À cette puissance, on installe souvent deux appareils en parallèle.');
      else if (p.id === 'sans') conseils.unshift("Sans poissons, des plantes bien installées et un peu d'ombre suffisent souvent : l'UV aide surtout la première année.");
      return {
        verdict: p.id === 'sans' ? 'possible' : 'oui',
        verdictTexte: p.id === 'sans' ? 'Le stérilisateur UV est utile, sans être indispensable' : 'Le stérilisateur UV est conseillé',
        titre: `Stérilisateur UV de bassin de ${puissance}`,
        chiffre: { label: 'Puissance de lampe', valeur: puissance },
        conseils: conseils.slice(0, 3),
      };
    }

    const objectif = typeof r.objectif === 'string' ? r.objectif : 'verte';

    if (objectif === 'rien') {
      return {
        verdict: milieu === 'mer' ? 'possible' : 'non',
        verdictTexte: milieu === 'mer' ? 'Utile, mais pas indispensable' : 'Pas besoin de stérilisateur UV pour votre bac',
        titre: milieu === 'mer' ? 'Écumeur et quarantaine d’abord' : 'Une bonne filtration suffit',
        conseils:
          milieu === 'mer'
            ? [
                "En récifal, l'UV peut limiter certains parasites, mais une quarantaine des nouveaux poissons protège bien mieux le bac.",
                "Si vous en installez un plus tard, comptez environ 1 W pour 15 litres avec un débit lent.",
              ]
            : [
                "Un aquarium d'eau douce équilibré n'a pas besoin d'UV.",
                "Gardez-le en tête si l'eau verte revient malgré une lumière et une nourriture bien dosées.",
              ],
      };
    }

    if (milieu === 'mer' || objectif === 'maladies') {
      const puissance = puissanceLampe(volume / 15);
      return {
        verdict: milieu === 'mer' ? 'oui' : 'possible',
        verdictTexte: milieu === 'mer' ? 'Le stérilisateur UV est un bon complément' : 'Le stérilisateur UV peut aider',
        titre: `Stérilisateur UV de ${puissance}, avec un débit lent`,
        chiffre: { label: 'Puissance de lampe', valeur: puissance },
        conseils: [
          `Pour agir sur les parasites, l'eau doit passer lentement : environ ${nombre(volume)} à ${nombre(volume * 2)} l/h à travers l'UV, pas plus.`,
          "L'UV ne traite que ce qui flotte dans l'eau : il ne remplace ni la quarantaine des nouveaux arrivants, ni un traitement.",
          milieu === 'mer'
            ? "Placez-le après l'écumeur, dans la décantation, avec sa propre petite pompe."
            : 'Coupez-le pendant un traitement médicamenteux, car les UV dégradent certains produits.',
        ],
      };
    }

    const puissance = puissanceLampe(volume / 30);
    return {
      verdict: 'oui',
      verdictTexte: 'Le stérilisateur UV est un bon choix',
      titre: `Stérilisateur UV de ${puissance}`,
      chiffre: { label: 'Puissance de lampe', valeur: puissance },
      conseils: [
        "L'eau verte se règle en une à deux semaines, mais elle reviendra si la cause reste : trop de lumière, soleil direct ou excès de nourriture.",
        'Réduisez l’éclairage à 7 ou 8 heures par jour en parallèle.',
        "Une fois l'eau claire, l'UV peut rester en réserve et ne servir qu'en cas de rechute.",
      ],
    };
  },
};
