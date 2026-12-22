import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'filtre-externe',
  rubrique: 'Filtration',
  nom: 'Filtre externe',
  eyebrow: 'Filtration',
  description:
    "Filtre externe d'aquarium : à quoi il sert, quel débit selon le volume, ce qu'il faut vérifier pour l'acheter d'occasion, pièces d'usure et prix constatés.",
  enBref:
    "Le filtre externe se range dans le meuble et convient aux bacs de 60 à 300 litres environ. Visez un débit de 4 à 6 fois le volume du bac par heure. D'occasion, c'est souvent une très bonne affaire, à condition de vérifier le joint de tête, le rotor et les robinets avant d'acheter.",
  intro:
    "Le filtre externe est une cuve posée sous l'aquarium, reliée au bac par deux tuyaux : l'eau descend, traverse plusieurs paniers de masses filtrantes, puis remonte propre. Il offre beaucoup plus de place pour les masses filtrantes qu'un filtre interne et ne prend aucune place dans le décor. C'est aussi l'un des équipements qui se revendent le mieux entre aquariophiles, car il dure de nombreuses années quand il est bien entretenu.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: '60 à 300 L' },
    { label: 'Débit à viser', valeur: '4 à 6 × le volume / h' },
    { label: 'Durée de vie', valeur: '10 ans et plus' },
    { label: 'Entretien', valeur: 'Tous les 1 à 3 mois' },
    { label: 'Bruit', valeur: 'Très faible' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Retenir les déchets visibles (restes de nourriture, débris de plantes) grâce aux mousses et à la ouate.",
    "Héberger les bactéries qui transforment l'ammoniaque et les nitrites, toxiques, en nitrates beaucoup moins dangereux : c'est la filtration biologique, la plus importante.",
    "Faire circuler l'eau dans tout le bac, ce qui répartit la chaleur et l'oxygène.",
    "Libérer de la place dans l'aquarium : seuls l'aspiration et le rejet restent visibles.",
  ],
  pourQui: {
    ideal:
      "Bacs de 60 à 300 litres, bacs plantés (le rejet sous la surface conserve le CO2), bacs bien peuplés et aquariophiles qui veulent espacer l'entretien.",
    aEviter:
      "Très petits bacs (moins de 40 litres) où un filtre interne ou un filtre à mousse suffit, bacs sans meuble fermé pour le cacher, et bacs récifaux où l'on préfère une décantation (sump).",
  },
  tailles: [
    { volume: '60 L', debit: '240 à 360 l/h' },
    { volume: '100 L', debit: '400 à 600 l/h' },
    { volume: '200 L', debit: '800 à 1 200 l/h' },
    { volume: '300 L', debit: '1 200 à 1 800 l/h', remarque: 'ou deux filtres plus petits' },
  ],
  remarqueTailles:
    "Le débit annoncé est mesuré à vide : il baisse de 30 à 50 % quand les masses filtrantes s'encrassent. Mieux vaut un filtre un peu surdimensionné qu'un filtre trop juste. Pour un Betta ou des crevettes, gardez le débit réglable au minimum ou cassez le jet.",
  verifierOccasion: [
    {
      titre: 'Le joint de tête',
      texte:
        "C'est le grand anneau qui assure l'étanchéité entre la cuve et la tête. Il doit être souple, sans fissure ni aplatissement. Un joint durci est la première cause de fuite. Il se remplace facilement s'il est encore vendu pour ce modèle.",
    },
    {
      titre: 'Le rotor et son axe',
      texte:
        "Demandez à voir le filtre tourner, ou au moins le rotor : l'aimant doit tourner librement, l'axe (souvent en céramique) ne doit être ni fendu ni rayé. Un filtre qui claque ou vibre a souvent un axe usé.",
    },
    {
      titre: 'Les robinets et les raccords',
      texte:
        "Ils doivent s'ouvrir et se fermer sans forcer et sans fuir. Des robinets bloqués par le calcaire se nettoient, mais un raccord fendu impose une pièce neuve.",
    },
    {
      titre: 'Les clips et la cuve',
      texte:
        "Vérifiez que les clips de fermeture tiennent bien et que la cuve n'a ni fêlure ni trace de choc. Une fissure sur la cuve rend le filtre inutilisable.",
    },
    {
      titre: 'Ce qui est fourni',
      texte:
        "Tuyaux, crépine d'aspiration, rampe ou buse de rejet, paniers et masses filtrantes. Une annonce complète vous évite 20 à 40 € d'achats en plus. Demandez aussi la référence exacte du modèle pour vérifier que les pièces existent encore.",
    },
    {
      titre: 'Les masses filtrantes',
      texte:
        "Des mousses qui se délitent sont à remplacer, ce n'est pas grave. En revanche, des masses biologiques (billes, céramique) encore humides et entretenues sont un vrai plus : elles aident à démarrer un nouveau bac.",
    },
  ],
  piecesUsure: [
    { piece: 'Mousses et ouate', duree: 'Ouate : à chaque entretien ; mousses : 1 à 2 ans', prix: '5 à 20 €' },
    { piece: 'Joint de tête', duree: '2 à 5 ans', prix: '5 à 15 €' },
    { piece: 'Rotor et axe', duree: '5 ans et plus', prix: '15 à 40 €' },
    { piece: 'Tuyaux', duree: 'Quand ils durcissent ou jaunissent', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '60 à 300 €',
    occasion: '30 à 150 €',
    texte:
      "Comptez environ 60 à 120 € neuf pour un filtre adapté à un bac de 100 à 150 litres, et 150 à 300 € pour les grands modèles. D'occasion, un filtre complet et en bon état se trouve souvent entre 40 et 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez le filtre et fermez les robinets avant de le déconnecter.",
    "Rincez les mousses dans un seau d'eau prélevée dans l'aquarium, jamais sous le robinet : le chlore tuerait les bactéries utiles.",
    "Remplacez la ouate fine si elle est très sale ; ne touchez pas aux masses biologiques sauf si elles sont colmatées.",
    "Nettoyez le rotor et son logement avec une petite brosse, puis graissez légèrement le joint de tête avec de la vaseline ou un lubrifiant silicone.",
    "N'entretenez jamais le filtre le même jour qu'un grand changement d'eau, pour ne pas déstabiliser le bac.",
  ],
  faq: [
    {
      question: 'Quel débit de filtre externe pour mon aquarium ?',
      reponse:
        "Visez 4 à 6 fois le volume du bac par heure : 400 à 600 l/h pour 100 litres, 800 à 1 200 l/h pour 200 litres. Prévoyez davantage pour des poissons rouges ou des cichlidés, moins pour un bac planté peu peuplé.",
    },
    {
      question: 'Un filtre externe fait-il du bruit ?',
      reponse:
        "Très peu quand il est bien purgé et que le rotor est en bon état. Un bruit de cliquetis vient souvent d'air dans la cuve ou d'un axe usé.",
    },
    {
      question: 'Peut-on acheter un filtre externe d’occasion sans risque ?',
      reponse:
        "Oui, c'est même un des meilleurs achats d'occasion en aquariophilie. Vérifiez le joint de tête, le rotor, les robinets et la cuve, et demandez la référence du modèle pour vous assurer que les pièces de rechange existent encore.",
    },
    {
      question: 'Tous les combien faut-il nettoyer un filtre externe ?',
      reponse:
        "En moyenne tous les 1 à 3 mois, selon le peuplement. Le bon signe pour intervenir : le débit au rejet a nettement baissé.",
    },
    {
      question: "Comment amorcer un filtre externe d'aquarium ?",
      reponse:
        "Remplissez la cuve avec l'eau de l'aquarium, raccordez les tuyaux et ouvrez les robinets, puis utilisez le bouton ou la pompe d'amorçage jusqu'à ce que l'eau circule. Ne branchez le filtre qu'une fois la cuve pleine : il ne doit jamais tourner à sec.",
    },
    {
      question: "Quelle masse filtrante mettre dans un filtre externe d'aquarium, et dans quel ordre ?",
      reponse:
        "Dans le sens de l'eau : d'abord une mousse grossière qui retient les gros déchets, puis les masses biologiques (céramique, billes), et enfin la ouate fine qui polit l'eau. Ainsi, les masses biologiques restent propres plus longtemps.",
    },
    {
      question: "Où placer un filtre externe d'aquarium ?",
      reponse:
        "Dans le meuble, sous l'aquarium, plus bas que le niveau de l'eau pour qu'il s'amorce et fonctionne bien. Placez l'aspiration et le rejet aux deux extrémités du bac pour faire circuler toute l'eau.",
    },
    {
      question: "Mon filtre externe d'aquarium fuit, que faire ?",
      reponse:
        "Débranchez-le et fermez les robinets. La fuite vient le plus souvent du joint de tête durci ou mal graissé, ou d'un raccord fendu : nettoyez le joint, graissez-le légèrement ou remplacez-le.",
    },
  ],
  liens: [
    { href: '/guides/quel-filtre-choisir-selon-volume', label: 'Quel filtre choisir selon le volume de son aquarium ?' },
    { href: '/guides/choisir-filtration-aquarium', label: 'Filtre interne, externe ou à décantation : lequel choisir ?' },
    { href: '/guides/role-du-filtre-dans-aquarium', label: 'Comprendre le rôle du filtre dans un aquarium' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/filtre-externe.svg',
    entretien: { src: '/guides/sections/role-du-filtre-dans-aquarium/4.webp', alt: "On rince une masse filtrante à la fois dans l'eau du bac, jamais tout au robinet" },
  },
};
