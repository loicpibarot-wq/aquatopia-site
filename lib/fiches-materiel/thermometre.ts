import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'thermometre',
  rubrique: 'Chauffage et température',
  nom: 'Thermomètre',
  eyebrow: 'Chauffage et température',
  description:
    "Thermomètre d'aquarium ou de bassin : adhésif, en verre ou numérique, lequel choisir, où le placer, comment vérifier sa précision et l'acheter d'occasion.",
  enBref:
    "Le thermomètre permet de vérifier que le chauffage fait bien son travail et de repérer une surchauffe en été. Un modèle en verre suffit pour la plupart des bacs ; un thermomètre numérique à sonde est plus précis et plus lisible, utile en récifal. D'occasion, comparez-le toujours avec un autre thermomètre dans un verre d'eau.",
  intro:
    "C'est le plus petit et le moins cher des équipements, mais il rend un grand service : les graduations des chauffages sont souvent approximatives, avec plusieurs degrés d'écart, et seul un thermomètre séparé dit la vérité. On en trouve trois grandes familles. Les thermomètres adhésifs à cristaux liquides se collent à l'extérieur de la vitre : pratiques, mais influencés par la température de la pièce. Les thermomètres en verre, flottants ou à ventouse, plongent dans l'eau. Les thermomètres numériques affichent la température d'une sonde immergée, souvent au dixième de degré.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Tous, bassin compris' },
    { label: 'Précision visée', valeur: '± 0,5 à 1 °C' },
    { label: 'Où le placer', valeur: 'Loin du chauffage' },
    { label: 'Contrôle', valeur: 'Un coup d’œil par jour' },
    { label: 'Prix neuf', valeur: '3 à 30 €' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Vérifier que le chauffage maintient bien la température voulue, et repérer un thermostat qui dérive.",
    "Détecter une surchauffe en été avant qu'elle ne fatigue les poissons.",
    "Préparer l'eau d'un changement d'eau à une température proche de celle du bac.",
    "En bassin, savoir quand passer à une nourriture légère, arrêter ou reprendre le nourrissage selon la saison.",
  ],
  pourQui: {
    ideal:
      "Tous les aquariums, chauffés ou non, et les bassins de jardin. Indispensable dès qu'il y a un chauffage ou des espèces sensibles à la chaleur, comme les crevettes ou les coraux.",
    aEviter:
      "Le thermomètre adhésif seul pour un bac exigeant ou récifal : il est trop peu précis. Évitez aussi les anciens thermomètres au mercure, interdits à la vente : s'il se casse dans l'eau, le mercure est toxique.",
  },
  tailles: [
    { volume: 'Adhésif à cristaux liquides', debit: '± 2 °C environ', remarque: 'simple repère, collé à l’extérieur' },
    { volume: 'En verre, flottant ou à ventouse', debit: '± 1 °C', remarque: 'le plus courant' },
    { volume: 'Numérique à sonde', debit: '± 0,5 à 1 °C', remarque: 'lisible, souvent avec alarme' },
    { volume: 'Bassin : flottant ou sonde longue', debit: '± 1 °C', remarque: 'mesurer en profondeur' },
  ],
  entetesTailles: ['Type de thermomètre', 'Précision'],
  titreTailles: 'Quel type choisir ?',
  remarqueTailles:
    "Placez-le à l'opposé du chauffage, à mi-hauteur, pour mesurer la température réelle du bac et pas celle de la sortie de chaleur. Les modèles numériques avec alarme préviennent en cas de panne du chauffage ou de canicule.",
  verifierOccasion: [
    {
      titre: 'Comparer avec un autre thermomètre',
      texte:
        "Plongez-le dans un verre d'eau avec un thermomètre dont vous êtes sûr, et attendez quelques minutes. Un écart de plus de 1 °C le rend peu fiable.",
    },
    {
      titre: 'La colonne de liquide',
      texte:
        "Sur un modèle en verre, le liquide coloré doit former une colonne continue, sans bulle ni partie détachée. Le verre ne doit présenter aucune fêlure.",
    },
    {
      titre: 'La sonde et son câble',
      texte:
        "Sur un modèle numérique, le câble ne doit être ni coupé ni dénudé, et la sonde ne doit pas présenter de fissure : de l'eau à l'intérieur fausse la mesure.",
    },
    {
      titre: 'L’écran et la pile',
      texte:
        "L'affichage doit être net, sans segment manquant. Vérifiez le type de pile et que le compartiment n'est pas oxydé.",
    },
    {
      titre: 'La ventouse',
      texte: 'Elle doit être souple pour tenir sur la vitre. Une ventouse durcie se remplace pour quelques centimes, ce n’est pas un défaut grave.',
    },
  ],
  piecesUsure: [
    { piece: 'Ventouse', duree: '1 à 3 ans', prix: '1 à 3 €' },
    { piece: 'Pile (modèle numérique)', duree: '1 à 2 ans', prix: '1 à 5 €' },
    { piece: 'Sonde (modèle numérique)', duree: '3 à 5 ans', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '3 à 30 €',
    occasion: '1 à 15 €',
    texte:
      "Comptez 3 à 8 € pour un thermomètre adhésif ou en verre, et 10 à 30 € pour un modèle numérique à sonde, avec alarme pour les plus chers. D'occasion, il est surtout intéressant dans un lot avec l'aquarium : à ce prix, un modèle neuf reste souvent le plus sûr. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Jetez un coup d'œil à la température chaque jour, par exemple au moment du nourrissage.",
    'Nettoyez le thermomètre en même temps que les vitres : les algues gênent la lecture.',
    "Vérifiez sa précision une fois par an en le comparant à un autre thermomètre.",
    'Changez la pile du modèle numérique dès que l’affichage pâlit.',
  ],
  faq: [
    {
      question: 'Où placer le thermomètre dans un aquarium ?',
      reponse:
        "À l'opposé du chauffage, à mi-hauteur et bien visible. Ainsi, il mesure la température de l'ensemble du bac et révèle une éventuelle mauvaise répartition de la chaleur.",
    },
    {
      question: 'Les thermomètres adhésifs sont-ils fiables ?',
      reponse:
        "Ils donnent un ordre d'idée, mais ils sont influencés par la température de la pièce et le soleil. Pour un bac tropical exigeant ou un récifal, préférez un thermomètre plongé dans l'eau.",
    },
    {
      question: 'Quelle température pour un aquarium tropical ?',
      reponse:
        "Entre 24 et 26 °C pour la plupart des poissons tropicaux et des récifaux. Certaines espèces, comme les Discus, demandent davantage : vérifiez toujours la fiche de vos poissons.",
    },
    {
      question: 'Faut-il un thermomètre dans un bassin de jardin ?',
      reponse:
        "Oui : c'est lui qui indique quand passer à une nourriture légère, sous 14 °C environ, et quand arrêter de nourrir, sous 8 à 10 °C. Mesurez en profondeur, pas en surface.",
    },
    {
      question: "Quelle température pour un aquarium de combattant, de guppys ou de poisson rouge ?",
      reponse:
        "Autour de 24 à 27 °C pour un combattant, 24 à 26 °C pour des guppys. Le poisson rouge est un poisson d'eau froide : il vit mieux entre 15 et 22 °C, sans chauffage.",
    },
    {
      question: "Quelle température pour des crevettes en aquarium ?",
      reponse:
        "La plupart des crevettes d'eau douce courantes vivent bien entre 20 et 25 °C. Elles supportent mal les fortes chaleurs : surveillez le thermomètre en été et vérifiez la fiche de votre espèce.",
    },
    {
      question: "Quel thermomètre d'aquarium est le plus précis ?",
      reponse:
        "Le thermomètre numérique à sonde, précis à environ 0,5 à 1 °C et facile à lire. Le modèle en verre plongé dans l'eau reste fiable à 1 °C près, alors que l'adhésif collé sur la vitre ne donne qu'un ordre d'idée.",
    },
    {
      question: "Quelle température pour un aquarium de scalaires, de néons ou de corydoras ?",
      reponse:
        "Les scalaires aiment une eau assez chaude, autour de 25 à 28 °C ; les néons et la plupart des corydoras se plaisent plutôt entre 22 et 26 °C. Si vous les associez, un réglage autour de 25 °C est un compromis courant, à vérifier selon vos espèces.",
    },
  ],
  liens: [
    { href: '/guides/chauffage-aquarium-bien-choisir-puissance', label: "Chauffage d'aquarium : comment bien choisir sa puissance" },
    { href: '/guides/hivernage-poissons-bassin', label: 'Bassin de jardin : bien préparer l’hivernage de vos poissons' },
    { href: '/materiel/chauffage', label: 'Chauffage : bien le choisir' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/aquarium-eau-froide-ou-tropical.webp',
  },
};
