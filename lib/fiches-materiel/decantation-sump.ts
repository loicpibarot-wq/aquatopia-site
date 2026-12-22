import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'decantation-sump',
  rubrique: 'Filtration',
  nom: 'Sump (décantation)',
  eyebrow: 'Filtration',
  description:
    "Décantation (sump) d'aquarium : à quoi elle sert, quelle taille et quelle pompe selon le volume, sécurités anti-débordement, achat d'occasion et prix.",
  enBref:
    "La décantation, ou sump, est un second bac placé dans le meuble, qui reçoit l'eau par un trop-plein et la renvoie avec une pompe de remontée. Elle accueille écumeur, chauffage et sondes, surtout en récifal à partir de 200 litres. La règle d'or : elle doit pouvoir absorber toute l'eau qui redescend lors d'une coupure ; d'occasion, vérifiez les cloisons collées et le volume libre.",
  intro:
    "Le sump est une cuve technique rangée sous l'aquarium. L'eau du bac y descend par gravité grâce à une colonne ou une gorge de débordement, traverse plusieurs compartiments (réception, écumeur, niveau variable), puis une pompe de remontée la renvoie dans le bac. Il augmente le volume d'eau total, ce qui stabilise les paramètres, et cache tout le matériel. C'est la référence en récifal et pour les très grands bacs d'eau douce, à condition d'avoir un bac percé ou équipé d'une colonne.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Récifal, 200 L et plus' },
    { label: 'Volume du sump', valeur: 'Environ 20 à 30 % du bac' },
    { label: 'Pompe de remontée', valeur: '3 à 5 × le volume / h' },
    { label: 'Compartiments', valeur: '3 en général' },
    { label: 'Point clé', valeur: 'Test de coupure' },
    { label: 'Difficulté', valeur: 'Intermédiaire' },
  ],
  aQuoiCaSert: [
    "Regrouper et cacher le matériel : écumeur, chauffage, sondes, osmolateur, réacteurs, chaussettes filtrantes.",
    "Augmenter le volume d'eau du système, ce qui rend la température et la salinité plus stables.",
    "Prélever l'eau en surface en continu, ce qui évacue le film gras et les protéines en eau de mer.",
    "Offrir un niveau d'eau constant à l'écumeur, et un compartiment où l'évaporation est facile à compenser.",
    "Accueillir un refuge éclairé à macroalgues, qui consomment nitrates et phosphates.",
  ],
  pourQui: {
    ideal:
      "Bacs récifaux à partir de 200 litres environ, grands bacs d'eau douce, et aquariophiles qui veulent un bac d'exposition entièrement dégagé avec un meuble assez grand.",
    aEviter:
      "Premier bac récifal de petite taille, où un bac « tout-en-un » avec filtre de dos est plus simple, bacs non percés sans colonne de débordement, et meubles trop petits pour loger une cuve et y travailler.",
  },
  entetesTailles: ['Volume du bac', 'Sump · pompe de remontée'],
  tailles: [
    { volume: '150 L', debit: '30 à 45 L · 450 à 750 l/h' },
    { volume: '200 L', debit: '40 à 60 L · 600 à 1 000 l/h' },
    { volume: '300 L', debit: '60 à 90 L · 900 à 1 500 l/h' },
    { volume: '500 L', debit: '100 à 150 L · 1 500 à 2 500 l/h', remarque: 'plus grand si le meuble le permet' },
  ],
  remarqueTailles:
    "Le volume du sump doit surtout laisser de la place libre : à l'arrêt de la pompe, l'eau au-dessus du déversoir et celle des tuyaux redescendent. Comptez environ 1 litre par 1 000 cm² de surface du bac pour chaque centimètre de lame d'eau, plus l'eau des tuyaux, avec une marge de deux à trois fois ce volume.",
  verifierOccasion: [
    {
      titre: 'Les cloisons et les joints',
      texte:
        "Inspectez chaque cloison collée : silicone continu, aucune cloison qui bouge à la main. Une cloison décollée court-circuite les compartiments et peut faire varier le niveau de l'écumeur.",
    },
    {
      titre: 'Les dimensions et le meuble',
      texte:
        "Mesurez longueur, largeur et surtout hauteur : le sump doit entrer dans votre meuble en laissant 15 à 20 cm au-dessus pour sortir l'écumeur et intervenir.",
    },
    {
      titre: 'Le volume libre en cas de coupure',
      texte:
        "Calculez l'eau qui redescendra de votre bac à l'arrêt de la pompe et vérifiez que le sump peut l'accueillir sans déborder, une fois le niveau de travail atteint.",
    },
    {
      titre: 'Les compartiments et les accessoires',
      texte:
        "Repérez la réception, le compartiment de l'écumeur et celui de la pompe. Demandez si les chaussettes, les supports, la colonne de descente et les tuyaux sont fournis.",
    },
    {
      titre: 'Le verre ou le plastique',
      texte:
        "Un sump en verre ne doit avoir ni éclat ni fissure, surtout sur le fond. Un sump en acrylique ou en PVC ne doit pas être bombé ni fendu aux collages.",
    },
    {
      titre: 'La pompe de remontée, si elle est vendue avec',
      texte:
        "Faites-la tourner dans un seau d'eau, écoutez le bruit et regardez le rotor. Une pompe réglable est un vrai plus pour adapter le débit à votre descente.",
    },
  ],
  piecesUsure: [
    { piece: 'Chaussettes ou poches filtrantes', duree: 'À laver chaque semaine, à changer chaque année', prix: '5 à 15 € pièce' },
    { piece: 'Pompe de remontée', duree: '4 à 8 ans', prix: '60 à 250 €' },
    { piece: 'Tuyaux, raccords et vannes', duree: '5 ans et plus', prix: '10 à 50 €' },
    { piece: 'Joints de silicone des cloisons', duree: '10 ans et plus', prix: '15 à 30 €' },
  ],
  prix: {
    neuf: '100 à 600 €',
    occasion: '40 à 250 €',
    texte:
      "Comptez environ 100 à 250 € neuf pour un sump en verre de 40 à 60 litres, et 300 à 600 € pour un grand modèle avec refuge et accessoires, sans l'écumeur ni la pompe. D'occasion, un sump nu se trouve souvent autour de la moitié du prix neuf, parfois vendu avec le bac et le meuble. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Lavez ou changez les chaussettes filtrantes une à deux fois par semaine : sales, elles débordent et relarguent des déchets.",
    "Retirez les dépôts du compartiment de réception tous les mois avec un tuyau ou un aspirateur à sédiments.",
    "Nettoyez la pompe de remontée deux à trois fois par an, et l'écumeur selon son mode d'emploi.",
    "Refaites un test de coupure après chaque modification : débranchez la pompe et vérifiez le niveau maximal du sump.",
    "Placez prises et multiprises en hauteur, loin du sump, avec une boucle d'égouttement sur chaque câble.",
  ],
  faq: [
    {
      question: 'Quelle taille de sump pour mon aquarium ?',
      reponse:
        "En repère, environ 20 à 30 % du volume du bac, et surtout assez de place libre pour recevoir l'eau qui redescend à l'arrêt de la pompe. Le plus grand sump qui entre dans le meuble est souvent le meilleur choix.",
    },
    {
      question: 'Quel débit pour la pompe de remontée ?',
      reponse:
        "Environ 3 à 5 fois le volume du bac par heure, en tenant compte de la hauteur de remontée qui réduit le débit réel. Le brassage du bac est assuré à part par des pompes de brassage.",
    },
    {
      question: 'Faut-il un aquarium percé pour installer un sump ?',
      reponse:
        "Il faut un bac percé avec une colonne de descente, ou une colonne de débordement à siphon posée sur la vitre. La version percée est la plus sûre ; le siphon demande d'être bien réglé et surveillé.",
    },
    {
      question: 'Un sump est-il utile en eau douce ?',
      reponse:
        "Oui pour les grands bacs ou très peuplés : il offre un énorme volume de masses filtrantes et cache le chauffage. Pour un bac de moins de 300 litres, un filtre externe reste plus simple.",
    },
    {
      question: "Comment éviter les débordements d'une décantation d'aquarium ?",
      reponse:
        "Faites un test de coupure : débranchez la pompe de remontée et vérifiez que la décantation absorbe toute l'eau qui redescend. Percez aussi un petit trou sous la surface sur la sortie de remontée, pour que le bac ne se vide pas par la pompe.",
    },
    {
      question: "Quelle décantation pour un aquarium récifal ou d'eau de mer ?",
      reponse:
        "Un sump d'environ 20 à 30 % du volume du bac, avec trois compartiments : la réception avec les chaussettes, l'écumeur, puis la pompe de remontée. Le plus grand modèle qui entre dans le meuble est souvent le meilleur choix.",
    },
    {
      question: "Peut-on fabriquer soi-même une décantation d'aquarium ?",
      reponse:
        "Oui, avec un bac en verre et des cloisons collées au silicone spécial aquarium. Laissez sécher le silicone, faites un test d'étanchéité de quelques jours, puis un test de coupure avant de raccorder le bac.",
    },
  ],
  liens: [
    { href: '/guides/sump-aquarium-recifal-installation', label: 'Le sump (cuve technique) en aquarium récifal : à quoi ça sert et comment l’installer' },
    { href: '/guides/materiel-recifal-ecumeur-osmolateur-brassage', label: 'Écumeur, osmolateur, brassage : le matériel récifal expliqué' },
    { href: '/materiel/pompe-de-remontee', label: "Pompe de remontée : bien la choisir, neuf ou d'occasion" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/sump-aquarium-recifal-installation.webp',
  },
};
