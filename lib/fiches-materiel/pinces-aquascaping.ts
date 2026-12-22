import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'pinces-aquascaping',
  rubrique: 'Plantes et aquascaping',
  nom: "Pince d'aquascaping",
  article: 'une',
  titrePage: "Pince d'aquascaping : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Plantes et aquascaping',
  description:
    "Pince d'aquascaping : droite ou courbe, quelle longueur selon le bac, comment planter tiges et tapis, que vérifier d'occasion (pointes, rouille) et prix.",
  enBref:
    "La pince d'aquascaping sert à planter tiges et petites touffes profondément dans le sol sans plonger la main, puis à retirer feuilles mortes et débris. Visez environ 25 cm pour un bac de 60 à 120 litres, 30 cm et plus au-delà. D'occasion, vérifiez surtout que les pointes se rejoignent parfaitement.",
  intro:
    "Planter à la main dans un bac rempli soulève le sol, déterre les voisines et fait flotter les boutures. La pince d'aquascaping, longue et fine, pousse la plante au fond du substrat puis se retire en s'ouvrant légèrement, sans rien arracher. La pince droite convient à presque tout ; la pince courbe aide à planter un tapis de premier plan ou à atteindre un coin sous une racine. C'est aussi l'outil le plus pratique pour retirer une feuille morte, un escargot ou un reste de nourriture.",
  tuiles: [
    { label: 'Longueur courante', valeur: '25 à 38 cm' },
    { label: 'Matière', valeur: 'Acier inoxydable' },
    { label: 'Pour les tiges', valeur: 'Pince droite' },
    { label: 'Pour les tapis', valeur: 'Pince courbe' },
    { label: 'Profondeur de plantation', valeur: '2 à 3 cm' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Planter les boutures de plantes à tiges à 2 à 3 cm de profondeur, sans soulever le sol.",
    "Repiquer un tapis de premier plan par petites touffes, une à une.",
    "Glisser mousses et petites plantes épiphytes dans les fentes d'une roche ou d'une racine.",
    "Retirer feuilles mortes, débris, escargots ou restes de nourriture sans mettre la main dans l'eau.",
  ],
  pourQui: {
    ideal:
      "Tous les bacs plantés, et en particulier les aquascapes et les bacs hauts où le bras ne descend pas confortablement jusqu'au sol.",
    aEviter:
      "Les bacs sans plantes enracinées, où une épuisette et un siphon suffisent pour l'entretien.",
  },
  tailles: [
    { volume: "Jusqu'à 40 L (25 à 30 cm de haut)", debit: 'Environ 20 à 25 cm' },
    { volume: '60 à 120 L (35 à 45 cm de haut)', debit: 'Environ 25 à 30 cm' },
    { volume: '150 à 250 L (45 à 55 cm de haut)', debit: 'Environ 30 à 35 cm' },
    { volume: 'Plus de 250 L (55 cm de haut et plus)', debit: '38 cm et plus' },
  ],
  entetesTailles: ['Taille du bac', 'Longueur à viser'],
  titreTailles: 'Quelle longueur choisir ?',
  remarqueTailles:
    "Visez la hauteur d'eau plus une dizaine de centimètres. Une pince trop longue dans un nano manque de précision ; une pince trop courte vous oblige à tremper la main et la manche.",
  verifierOccasion: [
    {
      titre: 'Les pointes se rejoignent',
      texte:
        "Fermez la pince face à la lumière : les deux pointes doivent se toucher exactement, sur toute leur longueur utile. Une pointe décalée ou tordue laisse filer les tiges fines.",
    },
    {
      titre: 'Elle tient une tige fine',
      texte:
        "Essayez de saisir un brin d'herbe ou un cheveu : s'il glisse, les stries sont usées ou les pointes ne serrent plus.",
    },
    {
      titre: 'Le ressort',
      texte:
        "La pince doit se rouvrir seule, franchement, sans forcer. Une pince molle ou qui reste fermée fatigue vite la main.",
    },
    {
      titre: 'La rouille et le revêtement',
      texte:
        "Regardez aux pointes et à la soudure du talon. Un revêtement noir ou coloré qui s'écaille finira par lâcher des éclats dans le bac.",
    },
  ],
  piecesUsure: [
    { piece: 'Pointes', duree: 'Se tordent en cas de chute', prix: 'Se redressent parfois à la pince plate' },
    { piece: 'Rouille de surface', duree: 'Si elle reste humide', prix: 'Se retire à la laine d’acier inox' },
    { piece: 'Revêtement coloré', duree: 'Plusieurs années', prix: 'Non remplaçable' },
  ],
  prix: {
    neuf: '8 à 40 €',
    occasion: '4 à 20 €',
    texte:
      "Comptez 8 à 20 € neuf pour une pince correcte en acier inoxydable, jusqu'à 40 € pour les modèles haut de gamme, et 20 à 40 € pour un lot ciseaux, pince et spatule. D'occasion, elle se trouve souvent à moitié prix, fréquemment en lot avec un bac planté. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Rincez la pince à l'eau claire après chaque utilisation.",
    'Séchez-la soigneusement, surtout entre les pointes.',
    "Rangez-la avec un capuchon ou dans un étui : les pointes fines se tordent au moindre choc.",
  ],
  faq: [
    {
      question: "Comment planter avec une pince d'aquarium ?",
      reponse:
        "Saisissez la plante juste au-dessus des racines, pince inclinée, enfoncez-la de 2 à 3 cm dans le sol, puis ouvrez légèrement la pince et retirez-la en suivant le même angle.",
    },
    {
      question: "Pince droite ou courbe pour l'aquascaping ?",
      reponse:
        "La droite est la plus polyvalente et convient aux plantes à tiges. La courbe facilite le repiquage d'un tapis au premier plan, car la main reste au-dessus de l'eau. Pour débuter, une pince droite suffit.",
    },
    {
      question: "Quelle longueur de pince pour un aquarium ?",
      reponse:
        "Environ 25 à 30 cm pour un bac de 60 à 120 litres, 30 cm et plus pour un grand bac. Comptez la hauteur d'eau plus une dizaine de centimètres.",
    },
    {
      question: "Comment planter dans le sol d'un aquarium sans le soulever ?",
      reponse:
        "Utilisez une pince longue : enfoncez la plante en biais de 2 à 3 cm, puis retirez la pince en l'ouvrant légèrement, sans tirer. Lors de la mise en place d'un bac neuf, planter avec un fond d'eau seulement facilite le travail.",
    },
    {
      question: "Quels outils faut-il pour planter un aquarium ?",
      reponse:
        "Une pince droite pour planter, des ciseaux pour tailler, et éventuellement une spatule pour lisser le sol. Avec ces trois outils, on garde les mains hors de l'eau.",
    },
    {
      question: "Quelle pince pour un aquarium récifal ?",
      reponse:
        "Une longue pince en acier inoxydable, adaptée à la hauteur du bac, pour placer les boutures de coraux et retirer les débris. Rincez-la à l'eau douce et séchez-la après chaque usage, le sel favorise la rouille.",
    },
  ],
  liens: [
    { href: '/guides/aquascaping-decor-naturel', label: 'Aquascaping : composer un décor naturel pour son aquarium' },
    { href: '/guides/plantes-faciles-aquarium-debutant', label: "Les plantes d'aquarium les plus faciles pour débuter" },
    { href: '/materiel/ciseaux-aquascaping', label: "Fiche matériel : les ciseaux d'aquascaping" },
  ],
  offresNeuf: [],
  images: { couverture: '/materiel/pinces-aquascaping.svg' },
};
