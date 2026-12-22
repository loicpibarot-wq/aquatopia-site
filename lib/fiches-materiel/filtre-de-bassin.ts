import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'filtre-de-bassin',
  rubrique: 'Bassin',
  nom: 'Filtre de bassin',
  titrePage: "Filtre de bassin : bien le choisir, neuf ou d'occasion",
  eyebrow: 'Bassin',
  description:
    "Filtre de bassin : sous pression ou gravitaire, quelle taille selon le volume et les poissons, stérilisateur UV, contrôles avant un achat d'occasion et prix.",
  enBref:
    "Le filtre de bassin retient les débris et héberge les bactéries qui traitent les déchets des poissons ; un stérilisateur UV, souvent intégré, évite l'eau verte. Choisissez-le pour la population de poissons à terme, avec une bonne marge, et largement surdimensionné pour des koï. D'occasion, vérifiez la cuve, le joint du couvercle et le tube de quartz de l'UV.",
  intro:
    "Le filtre de bassin reçoit l'eau envoyée par la pompe et la fait traverser plusieurs étages : des mousses ou des brosses qui retiennent les particules, puis des supports où vivent les bactéries qui transforment l'ammoniaque et les nitrites, toxiques, en nitrates. Il en existe deux grandes familles : le filtre sous pression, compact, que l'on peut enterrer et qui renvoie l'eau vers une cascade, et le filtre gravitaire, une grande cuve posée plus haut que le bassin, où l'eau retourne par simple écoulement. Les grands bassins à koï utilisent souvent une alimentation par bonde de fond, voire un filtre à tambour.",
  tuiles: [
    { label: 'Indispensable', valeur: 'Dès qu’il y a des poissons' },
    { label: 'Marge conseillée', valeur: '1,5 à 2 × le volume annoncé' },
    { label: 'Avec des koï', valeur: 'Au moins 3 × le volume' },
    { label: 'Stérilisateur UV', valeur: 'Environ 2 W pour 1 000 L' },
    { label: 'Mise en route', valeur: '4 à 8 semaines' },
    { label: 'Difficulté', valeur: 'Moyenne' },
  ],
  aQuoiCaSert: [
    "Retenir les feuilles, la vase et les particules avant qu'elles ne se décomposent dans le bassin.",
    "Héberger les bactéries qui rendent l'eau vivable pour les poissons : c'est la filtration biologique.",
    "Éliminer l'eau verte grâce au stérilisateur UV, qui agglomère les algues en suspension pour que le filtre les retienne.",
    "Renvoyer une eau claire vers le bassin, souvent par une cascade qui l'oxygène au passage.",
  ],
  pourQui: {
    ideal:
      "Tous les bassins avec poissons, dès quelques poissons rouges, et en priorité les bassins à koï, qui produisent beaucoup de déchets.",
    aEviter:
      "Les mares naturelles sans poissons et très plantées, qui trouvent leur équilibre seules. Un filtre externe d'aquarium, lui, est trop petit pour un bassin.",
  },
  tailles: [
    { volume: 'Jusqu’à 3 000 L', debit: 'Filtre sous pression ou immergé', remarque: 'UV de 5 à 9 W' },
    { volume: '3 000 à 10 000 L', debit: 'Filtre sous pression ou gravitaire', remarque: 'UV de 9 à 24 W' },
    { volume: '10 000 à 20 000 L', debit: 'Filtre gravitaire multichambres', remarque: 'UV de 24 à 55 W' },
    { volume: 'Bassin à koï, plus de 20 000 L', debit: 'Bonde de fond, préfiltre ou tambour, filtre biologique', remarque: 'UV de 55 W et plus' },
  ],
  entetesTailles: ['Volume du bassin', 'Type de filtre'],
  titreTailles: 'Quel filtre selon le volume ?',
  remarqueTailles:
    "Les volumes annoncés par les fabricants sont souvent donnés pour un bassin sans poissons et à l'ombre. Avec des poissons rouges, choisissez un filtre annoncé pour 1,5 à 2 fois votre volume ; avec des koï, au moins 3 fois. Le débit de la pompe doit correspondre à celui que le filtre accepte.",
  verifierOccasion: [
    {
      titre: 'La cuve',
      texte:
        "Inspectez-la de près, surtout les angles et les fonds : le plastique exposé au soleil devient cassant et se fend. Une fêlure sur la cuve d'un filtre sous pression le rend inutilisable.",
    },
    {
      titre: 'Le couvercle et son joint',
      texte:
        "Sur un filtre sous pression, le grand joint du couvercle doit être souple et entier, et les clips ou le serrage doivent tenir. C'est la première cause de fuite.",
    },
    {
      titre: 'Le stérilisateur UV',
      texte:
        "Vérifiez que le tube de quartz transparent n'est ni fêlé ni opaque, et demandez l'âge de l'ampoule. Pour tester l'allumage, regardez seulement le témoin ou la lueur à travers le boîtier, jamais la lampe à nu : la lumière UV abîme les yeux.",
    },
    {
      titre: 'Les masses filtrantes',
      texte:
        "Mousses, brosses et supports biologiques doivent être fournis. Des mousses écrasées ou déchirées se remplacent, mais comptez-les dans le prix.",
    },
    {
      titre: 'Les raccords et le nettoyage intégré',
      texte:
        "Les embouts cannelés doivent être complets et non fendus. Si le filtre a une manette de nettoyage, elle doit tourner sans forcer.",
    },
    {
      titre: 'La capacité réelle',
      texte:
        "Demandez la référence et cherchez la notice : vous saurez pour quel volume il est prévu avec poissons, et pas seulement sans poissons.",
    },
  ],
  piecesUsure: [
    { piece: 'Ampoule UV', duree: 'Chaque année, en début de saison', prix: '15 à 40 €' },
    { piece: 'Mousses', duree: '2 à 4 ans', prix: '10 à 40 €' },
    { piece: 'Joint de couvercle', duree: '3 à 6 ans', prix: '10 à 25 €' },
    { piece: 'Tube de quartz', duree: 'Quand il est fêlé', prix: '10 à 30 €' },
  ],
  prix: {
    neuf: '80 à 800 €',
    occasion: '40 à 400 €',
    texte:
      "Comptez 80 à 250 € pour un filtre sous pression avec UV pour un petit ou moyen bassin, 200 à 800 € pour un filtre gravitaire multichambres, et plus de 1 000 € pour un filtre à tambour. D'occasion, un filtre complet en bon état se trouve souvent à 40 à 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez la pompe et le stérilisateur UV avant d'ouvrir le filtre.",
    "Rincez les mousses dans un seau d'eau du bassin dès que le débit baisse, jamais au robinet : le chlore tuerait les bactéries.",
    "Ne nettoyez pas tous les étages en même temps ; laissez les supports biologiques tranquilles sauf s'ils sont colmatés.",
    "Remplacez l'ampoule UV chaque printemps et essuyez le tube de quartz : même allumée, une vieille ampoule n'agit plus.",
    "En hiver, rentrez le stérilisateur UV, qui craint le gel, et réduisez ou arrêtez la filtration par grand froid.",
  ],
  faq: [
    {
      question: 'Quelle taille de filtre pour mon bassin ?',
      reponse:
        "Choisissez un filtre annoncé pour 1,5 à 2 fois le volume de votre bassin si vous avez des poissons rouges, et au moins 3 fois avec des koï. Les chiffres des fabricants sont souvent donnés sans poissons.",
    },
    {
      question: 'Le stérilisateur UV est-il obligatoire ?',
      reponse:
        "Non, mais il est très efficace contre l'eau verte, surtout dans un bassin ensoleillé. Il ne remplace ni la filtration mécanique ni la filtration biologique.",
    },
    {
      question: 'Filtre sous pression ou gravitaire : que choisir ?',
      reponse:
        "Le filtre sous pression est compact, s'enterre et peut alimenter une cascade : idéal pour les petits et moyens bassins. Le filtre gravitaire filtre mieux les gros volumes, mais doit être posé plus haut que le bassin.",
    },
    {
      question: 'Pourquoi mon bassin est-il vert malgré le filtre ?',
      reponse:
        "Le plus souvent, l'ampoule UV est usée ou trop faible pour un bassin en plein soleil, ou le filtre est sous-dimensionné. Au printemps, laissez aussi le temps aux plantes de reprendre.",
    },
    {
      question: "Comment nettoyer un filtre de bassin ?",
      reponse:
        "Débranchez la pompe et l'UV, puis rincez les mousses dans un seau d'eau du bassin dès que le débit baisse, jamais au robinet. Ne nettoyez pas tous les étages le même jour, et laissez les supports biologiques tranquilles sauf s'ils sont colmatés.",
    },
    {
      question: "Pourquoi mon filtre de bassin déborde ?",
      reponse:
        "Le plus souvent, les mousses sont colmatées ou la sortie est bouchée par des feuilles. Si cela arrive même filtre propre, la pompe envoie plus d'eau que le filtre ne peut en évacuer : réduisez son débit.",
    },
    {
      question: "Peut-on fabriquer un filtre de bassin soi-même (cuve de 1 000 litres, bidon) ?",
      reponse:
        "Oui, c'est courant en filtre gravitaire : une première chambre avec brosses ou mousses, puis une chambre de supports biologiques, et une sortie assez large pour le retour au bassin. Utilisez une cuve propre ayant contenu un produit alimentaire, jamais un produit chimique.",
    },
    {
      question: "Quelle masse filtrante pour un filtre de bassin ?",
      reponse:
        "D'abord des brosses ou des mousses pour retenir les particules, puis des supports biologiques où vivent les bactéries. Rincez les premières régulièrement et laissez les seconds tranquilles.",
    },
  ],
  liens: [
    { href: '/guides/pompe-filtration-bassin-bien-choisir', label: 'Bien choisir sa pompe et sa filtration de bassin' },
    { href: '/guides/eau-verte-bassin-solutions', label: 'Eau verte dans un bassin : causes et solutions' },
    { href: '/guides/bassin-koi-volume-filtration-entretien', label: 'Bassin à koï : volume, profondeur, filtration et entretien' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/filtre-de-bassin.svg',
    entretien: { src: '/guides/sections/pompe-filtration-bassin-bien-choisir/2.webp', alt: 'Le filtre mécanique retient feuilles et particules : on le rince dès que le débit baisse' },
  },
};
