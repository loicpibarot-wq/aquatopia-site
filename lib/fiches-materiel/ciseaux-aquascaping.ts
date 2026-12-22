import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'ciseaux-aquascaping',
  rubrique: 'Plantes et aquascaping',
  nom: "Ciseaux d'aquascaping",
  article: 'des',
  titrePage: "Ciseaux pour plantes d'aquarium : bien les choisir, neufs ou d'occasion",
  eyebrow: 'Plantes et aquascaping',
  description:
    "Ciseaux pour plantes d'aquarium : droits ou courbes, quelle longueur, comment tailler sans abîmer, que vérifier d'occasion (lames, rouille) et prix.",
  enBref:
    "Les ciseaux d'aquascaping, longs et fins, taillent les plantes sans tout arracher et sans plonger le bras jusqu'à l'épaule. Choisissez une longueur d'environ 25 cm pour un bac de 60 à 120 litres, 30 cm et plus au-delà. D'occasion, vérifiez qu'ils coupent net jusqu'à la pointe et qu'il n'y a pas de rouille autour de l'axe.",
  intro:
    "Des ciseaux de cuisine écrasent les tiges et obligent à mettre la main dans le bac. Les ciseaux d'aquascaping sont longs, fins et en acier inoxydable : ils atteignent le fond sans déranger le décor et coupent net, ce qui aide la plante à repartir. Il en existe plusieurs formes : droits pour les tiges, courbes pour raser un tapis à plat, à lames ondulées pour que les brins ne glissent pas, et à ressort pour les petites coupes précises. Ils se revendent souvent en lot avec une pince et une spatule.",
  tuiles: [
    { label: 'Longueur courante', valeur: '15 à 35 cm' },
    { label: 'Matière', valeur: 'Acier inoxydable' },
    { label: 'Pour les tiges', valeur: 'Ciseaux droits' },
    { label: 'Pour les tapis', valeur: 'Courbes ou ondulés' },
    { label: 'Durée de vie', valeur: 'Des années si rincés' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Tailler les plantes à tiges à la hauteur voulue, juste au-dessus d'un nœud, pour récupérer des boutures.",
    "Raser un tapis de premier plan à plat, sans arracher les racines.",
    'Égaliser les mousses et les plantes fixées sur le bois.',
    "Couper à leur base les feuilles abîmées des plantes à rosette, sans déraciner la plante.",
  ],
  pourQui: {
    ideal:
      "Tous les bacs plantés, et surtout les aquascapes avec tapis, plantes à tiges ou mousses à entretenir toutes les deux semaines.",
    aEviter:
      "Les bacs avec seulement quelques anubias ou une décoration artificielle : une simple paire de ciseaux propres, utilisée de temps en temps, suffit.",
  },
  tailles: [
    { volume: "Jusqu'à 40 L (25 à 30 cm de haut)", debit: '15 à 20 cm' },
    { volume: '60 à 120 L (35 à 45 cm de haut)', debit: 'Environ 25 cm' },
    { volume: '150 à 250 L (45 à 55 cm de haut)', debit: 'Environ 30 cm' },
    { volume: 'Plus de 250 L (55 cm de haut et plus)', debit: '35 cm et plus' },
  ],
  entetesTailles: ['Taille du bac', 'Longueur à viser'],
  titreTailles: 'Quelle longueur choisir ?',
  remarqueTailles:
    "La bonne longueur se règle sur la hauteur d'eau plus une dizaine de centimètres, pour garder les doigts hors de l'eau. Des ciseaux trop longs manquent de précision dans un petit bac : pour un nano, préférez une paire courte, à ressort ou courbe.",
  verifierOccasion: [
    {
      titre: "Ils coupent jusqu'à la pointe",
      texte:
        "Faites un essai sur une feuille de papier humide ou un brin d'herbe : la coupe doit être nette de la base des lames jusqu'au bout. S'ils plient ou mâchent la feuille, les lames sont émoussées ou désalignées.",
    },
    {
      titre: "L'axe et la vis",
      texte:
        "Les lames doivent s'ouvrir et se fermer sans jeu ni point dur. Une vis desserrée se resserre ; un axe rouillé ou grippé est mauvais signe.",
    },
    {
      titre: 'La rouille',
      texte:
        "Regardez autour de l'axe, entre les lames et sur les pointes. Quelques taches s'enlèvent, mais une rouille profonde libère du fer dans l'eau et rend la coupe irrégulière.",
    },
    {
      titre: 'Les pointes',
      texte:
        "Elles doivent se rejoindre exactement, sans être tordues ni ébréchées. Des pointes faussées accrochent les tiges au lieu de les couper.",
    },
    {
      titre: 'Le revêtement',
      texte:
        "Sur les ciseaux noirs ou colorés, vérifiez que la couche ne s'écaille pas : les éclats finissent dans le bac et l'acier dessous peut rouiller.",
    },
  ],
  piecesUsure: [
    { piece: 'Tranchant des lames', duree: 'Plusieurs années ; affûtage possible', prix: '5 à 10 € chez un affûteur' },
    { piece: "Vis d'axe", duree: 'À resserrer au besoin', prix: 'Gratuit' },
    { piece: 'Ressort (ciseaux à ressort)', duree: 'Plusieurs années', prix: 'Rarement vendu seul' },
  ],
  prix: {
    neuf: '10 à 50 €',
    occasion: '5 à 25 €',
    texte:
      "Comptez 10 à 25 € neuf pour une paire correcte en acier inoxydable, 30 à 50 € pour des ciseaux haut de gamme, et 20 à 40 € pour un lot ciseaux, pince et spatule. D'occasion, une paire en bon état se trouve souvent à moitié prix, et les lots sont fréquents dans les annonces de bacs complets. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Rincez les ciseaux à l'eau claire après chaque taille, surtout s'ils ont servi en eau de mer.",
    'Séchez-les bien, lames ouvertes, avant de les ranger.',
    "Retirez les débris de plantes coincés près de l'axe.",
    "Rangez-les dans un étui ou une trousse pour protéger les pointes.",
  ],
  faq: [
    {
      question: 'Ciseaux droits ou courbes pour un aquarium ?',
      reponse:
        "Les droits sont les plus polyvalents, parfaits pour les plantes à tiges. Les courbes servent à tailler un tapis à plat sans abîmer les racines. Si vous n'en prenez qu'une paire, choisissez des droits.",
    },
    {
      question: 'Quelle longueur de ciseaux pour mon aquarium ?',
      reponse:
        "Prenez la hauteur d'eau plus une dizaine de centimètres : environ 25 cm pour un bac de 60 à 120 litres, 30 cm et plus pour un grand bac.",
    },
    {
      question: 'Peut-on utiliser des ciseaux classiques dans un aquarium ?',
      reponse:
        "Oui, s'ils sont propres, sans rouille ni graisse, pour une taille occasionnelle. Mais ils écrasent souvent les tiges et obligent à plonger la main dans l'eau.",
    },
    {
      question: "Comment éviter que les ciseaux d'aquarium rouillent ?",
      reponse:
        "Rincez-les à l'eau claire et séchez-les à chaque utilisation. Même l'acier inoxydable finit par marquer s'il reste humide, surtout après un passage en eau de mer.",
    },
    {
      question: "Comment tailler les plantes d'aquarium ?",
      reponse:
        "Coupez les plantes à tiges juste au-dessus d'un nœud, et replantez la partie haute comme bouture. Pour les plantes à rosette, retirez les vieilles feuilles à leur base ; pour un tapis, rasez à plat avec des ciseaux courbes.",
    },
    {
      question: "Quels outils pour débuter l'aquascaping ou un aquarium planté ?",
      reponse:
        "Une paire de ciseaux droits et une pince droite suffisent pour commencer ; une spatule aide à mettre le sol en forme. Un lot des trois coûte environ 20 à 40 € neuf.",
    },
    {
      question: "Quand tailler les plantes de son aquarium ?",
      reponse:
        "Dès que les plantes à tiges approchent de la surface ou font de l'ombre aux autres, souvent toutes les deux semaines dans un bac planté. Retirez ensuite les débris de coupe pour qu'ils ne pourrissent pas.",
    },
  ],
  liens: [
    { href: '/guides/tailler-entretenir-plantes-aquarium', label: "Bien tailler et entretenir les plantes d'aquarium" },
    { href: '/guides/aquascaping-decor-naturel', label: 'Aquascaping : composer un décor naturel pour son aquarium' },
    { href: '/materiel/pinces-aquascaping', label: "Fiche matériel : la pince d'aquascaping" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/tailler-entretenir-plantes-aquarium.webp',
    aQuoi: { src: '/guides/sections/tailler-entretenir-plantes-aquarium/2.webp', alt: 'Une tige coupée à la hauteur souhaitée peut être replantée ailleurs dans le bac' },
  },
};
