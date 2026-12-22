import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'epuisette',
  rubrique: 'Entretien',
  nom: 'Épuisette',
  article: 'une',
  titrePage: "Épuisette d'aquarium : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Entretien',
  description:
    "Épuisette d'aquarium : quelle taille de filet selon vos poissons, quelles mailles choisir, ce qu'il faut vérifier d'occasion, hygiène et prix constatés.",
  enBref:
    "L'épuisette sert à attraper un poisson sans le blesser ni le stresser. Choisissez un filet environ deux fois plus large que le poisson, à mailles fines et souples. D'occasion, l'hygiène prime : filet sans trou, cadre sans rouille, et désinfection avant usage.",
  intro:
    "C'est le plus petit accessoire du bac, mais on s'en sert souvent : pour déplacer un poisson, l'isoler en quarantaine, l'acclimater ou retirer des débris. Une épuisette trop petite ou à mailles grossières fait courir le poisson partout et peut abîmer ses nageoires. La bonne taille, des mailles adaptées et une bonne technique rendent l'opération rapide et sans stress.",
  tuiles: [
    { label: 'Taille du filet', valeur: '2 fois la longueur du poisson' },
    { label: 'Mailles', valeur: 'Fines et souples' },
    { label: 'Manche', valeur: 'Plus long que la hauteur du bac' },
    { label: 'Durée de vie', valeur: '2 à 5 ans' },
    { label: 'Hygiène', valeur: 'Une épuisette par bac' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Attraper un poisson pour le déplacer, le mettre en quarantaine ou le soigner, sans le toucher à mains nues.",
    "Transférer un poisson du sac de transport vers l'aquarium sans verser l'eau du sac.",
    "Retirer des feuilles mortes, des restes de nourriture ou des débris flottants.",
    "En bassin, ramasser les feuilles tombées à l'automne et au printemps.",
  ],
  pourQui: {
    ideal:
      "Tous les aquariophiles : c'est un accessoire de base, à avoir avant même l'arrivée des premiers poissons.",
    aEviter:
      "Les poissons marins à épines (chirurgiens, balistes) et les gros poissons nerveux, mieux capturés avec un récipient transparent ou un piège. Les crevettes et les alevins demandent un filet à mailles très fines.",
  },
  tailles: [
    { volume: 'Moins de 3 cm (néons, guppys, crevettes)', debit: '7 à 8 cm, mailles très fines' },
    { volume: '3 à 6 cm (platys, corydoras)', debit: '10 à 12 cm' },
    { volume: '6 à 12 cm (scalaires, cichlidés)', debit: '15 cm' },
    { volume: '12 à 20 cm (gros poissons)', debit: '20 à 25 cm' },
    { volume: 'Bassin (poissons rouges, koï)', debit: '30 à 60 cm, manche télescopique' },
  ],
  entetesTailles: ['Taille des poissons', 'Largeur du filet'],
  titreTailles: 'Quelle taille de filet choisir ?',
  remarqueTailles:
    "Le filet doit aussi passer entre le décor et la vitre, et le manche doit dépasser la hauteur du bac pour atteindre le fond sans plonger le bras. Deux épuisettes de taille moyenne sont souvent plus efficaces qu'une très grande : l'une guide le poisson, l'autre l'attrape.",
  verifierOccasion: [
    {
      titre: 'Le filet',
      texte:
        "Tendez-le à la lumière : aucun trou, aucune maille décousue. Un filet raide ou blanchi par le calcaire peut accrocher les nageoires ; il doit rester souple au toucher.",
    },
    {
      titre: 'Le cadre et le manche',
      texte:
        "Un cadre métallique qui rouille relargue de la rouille dans l'eau : il doit être en plastique ou en acier inoxydable. Vérifiez que le manche ne bouge pas dans sa fixation.",
    },
    {
      titre: "L'odeur et l'état général",
      texte:
        "Une épuisette rangée humide sent le moisi et abrite des bactéries. Si elle sent mauvais ou présente des traces noires, renoncez : à ce prix, mieux vaut en racheter une.",
    },
    {
      titre: "L'usage précédent",
      texte:
        "Demandez si elle a servi dans un bac malade. Dans tous les cas, désinfectez-la avant de l'utiliser chez vous, car c'est une voie facile de transmission des maladies d'un bac à l'autre.",
    },
  ],
  piecesUsure: [
    { piece: 'Filet', duree: '2 à 5 ans', prix: '3 à 10 € (épuisette neuve)' },
    { piece: 'Fixation du manche', duree: 'Variable', prix: 'Non remplaçable en général' },
    { piece: 'Cadre métallique', duree: 'Jusqu’aux premières traces de rouille', prix: 'À remplacer entièrement' },
  ],
  prix: {
    neuf: '3 à 50 €',
    occasion: '1 à 15 €',
    texte:
      "Une épuisette d'aquarium coûte environ 3 à 15 € neuve. Les grandes épuisettes de bassin à manche télescopique se situent plutôt entre 15 et 50 €. D'occasion, elles se trouvent surtout dans des lots de matériel : c'est un bon bonus, à désinfecter avant usage. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Rincez l'épuisette à l'eau claire après chaque usage.",
    "Laissez-la sécher à l'air libre, suspendue : un filet qui reste humide devient un nid à bactéries.",
    "Après un poisson malade, désinfectez-la avec de l'eau très diluée et un peu d'eau de Javel, rincez abondamment puis laissez sécher complètement.",
    "Gardez une épuisette dédiée au bac de quarantaine, pour ne pas transporter de maladies.",
  ],
  faq: [
    {
      question: 'Quelle taille d’épuisette pour mon aquarium ?',
      reponse:
        "Prenez un filet environ deux fois plus large que vos plus grands poissons : 8 cm pour des néons, 12 cm pour des platys, 15 cm pour des scalaires. Le manche doit dépasser la hauteur du bac.",
    },
    {
      question: 'Comment attraper un poisson dans un aquarium sans le stresser ?',
      reponse:
        "Retirez le décor mobile, baissez la lumière et utilisez deux épuisettes : l'une immobile, l'autre qui guide doucement le poisson vers elle. Évitez de courir derrière lui pendant de longues minutes.",
    },
    {
      question: 'Peut-on attraper des crevettes à l’épuisette ?',
      reponse:
        "Oui, avec un filet à mailles très fines. Pour les plus petites, un piège appâté ou un petit récipient sont souvent plus efficaces.",
    },
    {
      question: "Épuisette à maille fine pour aquarium : pour quels poissons ?",
      reponse:
        "Pour les petits poissons comme les néons et les guppys, les alevins, les crevettes, et les poissons à longues nageoires comme le Betta. Les mailles fines et souples abîment moins les nageoires.",
    },
    {
      question: "Quelle épuisette pour un bassin ?",
      reponse:
        "Un filet de 30 à 60 cm avec un manche télescopique. Pour les grosses koï, guidez-les dans le filet puis transférez-les dans une bassine plutôt que de les sortir de l'eau dans l'épuisette.",
    },
    {
      question: "Faut-il une épuisette par aquarium ?",
      reponse:
        "C'est conseillé, surtout pour le bac de quarantaine : l'épuisette transporte facilement les maladies d'un bac à l'autre. À défaut, désinfectez-la et laissez-la sécher entre deux bacs.",
    },
  ],
  liens: [
    { href: '/guides/epuisette-materiel-manipulation-poissons', label: 'Épuisette et matériel de manipulation : les indispensables' },
    { href: '/guides/acclimater-nouveau-poisson-aquarium', label: 'Bien acclimater un nouveau poisson à son arrivée' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/epuisette-materiel-manipulation-poissons.webp',
    aQuoi: { src: '/guides/acclimatation/etape-3-epuisette.webp', alt: 'Poisson transféré du sac vers l’aquarium à l’épuisette, sans verser l’eau du sac' },
  },
};
