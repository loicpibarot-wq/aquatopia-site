import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'meuble-aquarium',
  rubrique: 'Aquarium et meuble',
  nom: "Meuble d'aquarium",
  titrePage: "Meuble d'aquarium : bien le choisir, neuf ou d'occasion",
  eyebrow: 'Aquarium et meuble',
  description:
    "Meuble d'aquarium : quelle charge selon le volume, mise à niveau, rangement du filtre, et ce qu'il faut vérifier pour l'acheter d'occasion. Prix constatés.",
  enBref:
    "Le meuble porte tout le poids du bac rempli, environ 1,3 kg par litre : plus de 250 kg pour un 200 litres. Choisissez un meuble conçu pour l'aquariophilie, avec un plateau plan au moins aussi grand que la cuve. D'occasion, vérifiez surtout que les panneaux n'ont pas gonflé à l'humidité et que le plateau n'est pas creusé.",
  intro:
    "Le meuble d'aquarium est l'élément le plus sous-estimé d'une installation. Il doit supporter plusieurs centaines de kilos sans plier pendant des années, rester parfaitement de niveau, résister à l'humidité et ranger le matériel technique (filtre externe, décantation, bouteille de CO2, prises). Un meuble de salon classique n'est pas prévu pour cette charge : c'est lui qui cède, pas le verre.",
  tuiles: [
    { label: 'Charge à supporter', valeur: 'Environ 1,3 kg / litre' },
    { label: 'Plateau', valeur: 'Plan, au moins la taille du bac' },
    { label: 'Mise à niveau', valeur: 'Niveau à bulle, 2 sens' },
    { label: 'Durée de vie', valeur: '10 ans et plus' },
    { label: 'Point clé occasion', valeur: 'Panneaux non gonflés' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Porter le poids du bac rempli, de l'eau, du sable et du décor, sans fléchir avec le temps.",
    "Offrir une surface parfaitement plane et de niveau, pour que la pression se répartisse également sur le fond du bac.",
    "Ranger et cacher le matériel : filtre externe, décantation, réserve d'eau, transformateurs et multiprise.",
    "Placer le bac à bonne hauteur, pour l'admirer assis comme debout et faciliter l'entretien.",
  ],
  pourQui: {
    ideal:
      "Tout aquarium de plus de 30 litres. Un meuble dédié, vendu avec le bac ou aux mêmes dimensions, est le choix le plus sûr, surtout au-delà de 100 litres.",
    aEviter:
      "Les meubles de salon en aggloméré fin, les étagères murales et les plans de travail non prévus pour la charge. Un très petit bac (moins de 30 litres) peut se poser sur un meuble ordinaire solide.",
  },
  entetesTailles: ['Volume du bac', 'Poids total à supporter'],
  tailles: [
    { volume: '60 L', debit: 'environ 80 kg' },
    { volume: '100 L', debit: 'environ 130 kg' },
    { volume: '200 L', debit: 'environ 260 kg', remarque: 'meuble dédié indispensable' },
    { volume: '300 L', debit: 'environ 390 kg', remarque: 'vérifier aussi le plancher' },
    { volume: '500 L', debit: 'environ 650 kg', remarque: 'meuble renforcé ou structure métallique' },
  ],
  remarqueTailles:
    "Le poids comprend l'eau (1 kg par litre), le verre, le sable et le décor. La charge maximale annoncée par le fabricant doit dépasser ce poids. Au-delà de 300 litres, placez le bac près d'un mur porteur et demandez conseil si votre plancher est en bois.",
  verifierOccasion: [
    {
      titre: 'Les panneaux et les chants',
      texte:
        "Regardez le bas des portes, le dessus des montants et l'intérieur du caisson : un panneau gonflé, qui s'effrite ou dont le revêtement se soulève a pris l'eau. Il a perdu une bonne partie de sa solidité.",
    },
    {
      titre: 'Le plateau',
      texte:
        "Posez une règle ou un niveau à bulle sur toute la longueur : le plateau doit être bien droit, sans creux au centre. Un plateau creusé ou fendu est à refuser, même pour un bac plus petit.",
    },
    {
      titre: 'La stabilité',
      texte:
        "Poussez fermement le meuble par un angle : il ne doit ni grincer ni se déformer en parallélogramme. Vérifiez que les pieds réglables, s'il y en a, tournent encore.",
    },
    {
      titre: 'Les dimensions exactes',
      texte:
        "Mesurez le plateau et comparez-le à la base de votre bac : la cuve ne doit jamais dépasser du meuble. Pour un bac sans cadre, le plateau doit être entièrement plan sous toute la surface.",
    },
    {
      titre: "L'intérieur et les passages",
      texte:
        "Vérifiez les ouvertures pour les tuyaux et les câbles, la place pour votre filtre ou votre décantation, et l'absence de moisissure ou d'odeur, signe d'humidité mal ventilée.",
    },
    {
      titre: 'Le démontage et le transport',
      texte:
        "Demandez si le meuble se démonte. Un meuble en aggloméré supporte mal plusieurs démontages : les vis prennent du jeu. Prévoyez de quoi le protéger et de le transporter à plat.",
    },
  ],
  piecesUsure: [
    { piece: 'Charnières et poignées', duree: '5 à 10 ans', prix: '5 à 20 €' },
    { piece: 'Plaque de mousse sous le bac', duree: 'À changer à chaque remontage', prix: '5 à 20 €' },
    { piece: 'Vérins ou pieds réglables', duree: '10 ans et plus', prix: '10 à 30 €' },
  ],
  prix: {
    neuf: '80 à 800 €',
    occasion: '20 à 300 €',
    texte:
      "Comptez environ 80 à 200 € neuf pour un meuble de 60 à 100 litres, 200 à 500 € pour un 200 à 300 litres, et davantage pour les meubles renforcés des grands bacs. D'occasion, il est souvent vendu avec la cuve, et l'ensemble se négocie autour de la moitié du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Avant de poser le bac, vérifiez le niveau à la bulle dans les deux sens et réglez les pieds si besoin.",
    "Glissez une plaque de mousse fine entre le meuble et le bac, surtout pour un bac sans cadre.",
    "Essuyez aussitôt les éclaboussures sur le plateau et les portes, pour éviter que les panneaux ne gonflent.",
    "Laissez le caisson respirer : une ouverture à l'arrière limite l'humidité et la chaleur autour du matériel.",
    "Placez la multiprise en hauteur, avec une boucle d'égouttement sur chaque câble, pour qu'une goutte ne puisse jamais l'atteindre.",
  ],
  faq: [
    {
      question: 'Peut-on mettre un aquarium sur un meuble normal ?',
      reponse:
        "Seulement pour un petit bac de moins de 30 litres, sur un meuble massif et stable. Au-delà, le poids dépasse vite ce qu'un meuble de salon en aggloméré supporte durablement.",
    },
    {
      question: 'Quel poids peut supporter un plancher ?',
      reponse:
        "Un logement standard supporte en moyenne de l'ordre de 150 kg par m², alors qu'un bac de 300 litres concentre bien plus sur sa surface. Placez les grands bacs près d'un mur porteur et demandez conseil en cas de doute.",
    },
    {
      question: 'À quelle hauteur placer un aquarium ?',
      reponse:
        "L'idéal est que vos yeux tombent au tiers supérieur du bac depuis l'endroit où vous le regardez le plus souvent. La plupart des meubles dédiés font entre 70 et 90 cm de haut.",
    },
    {
      question: 'Faut-il mettre une plaque sous l’aquarium ?',
      reponse:
        "Oui pour un bac sans cadre : une plaque de mousse fine répartit la pression et absorbe les petits défauts du plateau. Les bacs à cadre plastique reposent sur leur pourtour et n'en ont généralement pas besoin.",
    },
    {
      question: "Quel meuble pour un aquarium de 200 ou 300 litres ?",
      reponse:
        "Un meuble conçu pour l'aquariophilie, dont la charge annoncée dépasse le poids du bac rempli : environ 260 kg pour 200 litres et 390 kg pour 300 litres. Le plateau doit être plan et au moins aussi grand que la cuve.",
    },
    {
      question: "Comment fabriquer un meuble d'aquarium soi-même ?",
      reponse:
        "Prévoyez une structure avec un montant vertical sous chaque angle, et au milieu pour les grands bacs, surmontée d'un plateau épais et parfaitement plan. Vérifiez le niveau dans les deux sens et protégez le bois de l'humidité.",
    },
    {
      question: "Quel bois pour un meuble d'aquarium ?",
      reponse:
        "Du bois massif ou du contreplaqué épais, plutôt que de l'aggloméré, qui gonfle et perd sa solidité à l'humidité. Protégez-le avec un vernis ou une peinture résistant à l'eau.",
    },
  ],
  liens: [
    { href: '/guides/meuble-aquarium-bien-choisir', label: 'Bien choisir le meuble de son aquarium' },
    { href: '/materiel/aquarium', label: 'Aquarium : bien le choisir, neuf ou d’occasion' },
    { href: '/guides/aquarium-neuf-ou-occasion-comparatif', label: "Aquarium neuf ou d'occasion : que choisir ?" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/meuble-aquarium-bien-choisir.webp',
    entretien: { src: '/guides/sections/meuble-aquarium-bien-choisir/2.webp', alt: 'Un meuble bien de niveau répartit le poids ; un meuble de travers fragilise le collage des vitres' },
  },
};
