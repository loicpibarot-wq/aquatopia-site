import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'eclairage-led-recifal',
  rubrique: 'Éclairage',
  nom: 'Éclairage LED récifal',
  titrePage: "Éclairage LED pour aquarium récifal : bien le choisir, neuf ou d'occasion",
  eyebrow: 'Éclairage',
  description:
    "Éclairage LED pour aquarium récifal : quelle puissance selon les coraux et le volume, combien de spots, ce qu'il faut vérifier d'occasion et les prix constatés.",
  enBref:
    "En récifal, la lumière nourrit les coraux : il faut une LED puissante, à dominante bleue complétée de blanc. Comptez environ 0,3 à 0,5 W réel par litre pour des coraux mous, 0,5 à 0,75 W pour des LPS et 0,75 à 1 W pour des SPS. D'occasion, testez chaque canal de couleur séparément et vérifiez que l'application ou le contrôleur fonctionne encore.",
  intro:
    "Les coraux abritent dans leurs tissus des algues microscopiques, les zooxanthelles, qui produisent une grande partie de leur énergie grâce à la lumière. L'éclairage d'un récifal est donc bien plus puissant que celui d'un bac d'eau douce. Les LED récifales combinent plusieurs couleurs (bleu royal, bleu, blanc, violet, parfois rouge ou vert), réglables séparément, et se programment pour simuler un lever et un coucher de soleil. C'est l'un des achats les plus chers d'un récifal, et l'un de ceux qui se revendent le mieux d'occasion.",
  tuiles: [
    { label: 'Coraux mous', valeur: '0,3 à 0,5 W / L' },
    { label: 'LPS', valeur: '0,5 à 0,75 W / L' },
    { label: 'SPS', valeur: '0,75 à 1 W / L' },
    { label: 'Durée par jour', valeur: '8 à 10 heures' },
    { label: 'Démarrage', valeur: '30 à 40 % de la puissance' },
    { label: 'Difficulté', valeur: 'Moyenne' },
  ],
  aQuoiCaSert: [
    'Nourrir les coraux grâce à la photosynthèse de leurs zooxanthelles.',
    'Faire ressortir la fluorescence et les couleurs des coraux grâce aux bleus et aux violets.',
    'Simuler un cycle jour et nuit progressif, moins stressant pour les poissons et les coraux.',
    'Adapter la lumière à chaque étape : intensité réduite au démarrage, puis montée par paliers.',
  ],
  pourQui: {
    ideal:
      "Tous les bacs récifaux avec coraux. Une rampe ou des spots à canaux séparés et programmables sont conseillés dès que vous visez des LPS ou des SPS.",
    aEviter:
      "Un bac marin avec seulement des poissons et des pierres vivantes : un éclairage marin simple suffit. Et une rampe d'eau douce sur un récifal : son spectre et sa puissance ne conviennent pas aux coraux.",
  },
  tailles: [
    { volume: '60 L', debit: '20 à 45 W' },
    { volume: '100 L', debit: '30 à 75 W' },
    { volume: '200 L', debit: '60 à 150 W' },
    { volume: '300 L', debit: '90 à 225 W', remarque: 'souvent 2 spots' },
    { volume: '500 L', debit: '150 à 375 W', remarque: '3 spots ou plus' },
  ],
  entetesTailles: ['Volume du bac', 'Puissance réelle (mous à LPS)'],
  titreTailles: 'Quelle puissance choisir ?',
  remarqueTailles:
    "Ce sont des watts réellement consommés, pas des « équivalents ». Pour des SPS, visez le haut de la fourchette, voire 1 W par litre. La mesure la plus juste reste le PAR au niveau des coraux : environ 50 à 150 pour les coraux mous, 100 à 200 pour les LPS et 200 à 400 pour les SPS. Comptez un spot pour 50 à 60 cm de longueur de bac.",
  verifierOccasion: [
    {
      titre: 'Chaque canal de couleur',
      texte:
        "Demandez à allumer les canaux un par un (bleu, blanc, violet…) : chaque groupe de LED doit s'allumer entièrement, sans LED éteinte ni scintillement. Ne regardez pas la lumière de face à pleine puissance.",
    },
    {
      titre: 'L’application ou le contrôleur',
      texte:
        "Vérifiez que l'application existe toujours, qu'elle reconnaît la rampe et que le vendeur peut la réinitialiser pour vous la céder. Une rampe qu'on ne peut plus programmer perd beaucoup de son intérêt.",
    },
    {
      titre: 'Sel et corrosion',
      texte:
        "Regardez le radiateur, les lentilles et les connecteurs : des cristaux de sel ou des traces vertes signalent des projections d'eau de mer. Un peu de sel se nettoie, la corrosion des connecteurs est plus grave.",
    },
    {
      titre: 'Le ventilateur et la chaleur',
      texte:
        "Après quelques minutes allumée, le ventilateur doit tourner sans bruit et le radiateur rester tiède. Une LED qui chauffe trop vieillit vite.",
    },
    {
      titre: 'Les lentilles et la vitre de protection',
      texte: 'Elles doivent être claires, sans jaunissement ni fissure, qui réduisent et déforment la lumière.',
    },
    {
      titre: 'L’âge et ce qui est fourni',
      texte:
        "Demandez l'année d'achat : les LED perdent un peu d'intensité au fil des années. Vérifiez que l'alimentation d'origine et le système de fixation (bras, suspension) sont fournis : ils coûtent cher séparément.",
    },
  ],
  piecesUsure: [
    { piece: 'Ventilateur', duree: '3 à 5 ans', prix: '5 à 20 €' },
    { piece: 'Alimentation', duree: '5 ans et plus', prix: '30 à 80 €' },
    { piece: 'Lentilles ou vitre de protection', duree: 'Si elles jaunissent ou cassent', prix: '10 à 30 €' },
    { piece: 'Bras ou kit de suspension', duree: 'Si absent ou cassé', prix: '20 à 80 €' },
  ],
  prix: {
    neuf: '80 à 800 €',
    occasion: '40 à 450 €',
    texte:
      "Comptez 80 à 200 € neuf pour un spot de nano-récifal, 200 à 500 € pour un spot puissant ou une rampe de 100 à 120 cm, et davantage pour équiper un grand bac. D'occasion, les rampes récifales se revendent souvent à 50 à 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    'Au démarrage ou avec une nouvelle rampe, commencez à 30 ou 40 % de la puissance, puis augmentez de 10 % par semaine environ en surveillant la couleur des coraux.',
    'Programmez 8 à 10 heures de lumière par jour, avec un lever et un coucher progressifs, et une vraie nuit noire.',
    "Nettoyez chaque mois les lentilles et la vitre de protection, débranchées, avec un chiffon doux légèrement humide : le sel et le calcaire bloquent la lumière.",
    'Dépoussiérez le radiateur et le ventilateur tous les quelques mois.',
    'Notez vos réglages avant toute modification, pour pouvoir revenir en arrière si un corail pâlit.',
  ],
  faq: [
    {
      question: 'Quelle puissance de LED pour un aquarium récifal ?',
      reponse:
        "En repère, 0,3 à 0,5 W réel par litre pour des coraux mous, 0,5 à 0,75 W pour des LPS et 0,75 à 1 W pour des SPS. Pour 200 litres de coraux mous et de LPS, comptez 60 à 150 W.",
    },
    {
      question: 'Combien d’heures éclairer un bac récifal ?',
      reponse:
        "8 à 10 heures par jour, dont une partie en intensité réduite au lever et au coucher. Une période de nuit complète est nécessaire au repos des coraux et des poissons.",
    },
    {
      question: 'Pourquoi mes coraux blanchissent-ils après un changement de LED ?',
      reponse:
        "La lumière est trop forte pour eux : ils perdent leurs zooxanthelles. Baissez aussitôt l'intensité, puis remontez de 10 % par semaine environ.",
    },
    {
      question: 'Peut-on acheter une rampe récifale d’occasion ?',
      reponse:
        "Oui, c'est même une bonne façon de faire des économies. Testez chaque canal, vérifiez l'application ou le contrôleur et l'absence de corrosion, et demandez l'année d'achat.",
    },
    {
      question: "Spot LED ou rampe LED pour un aquarium récifal ?",
      reponse:
        "Les spots concentrent la puissance et créent de jolis reflets dans l'eau ; comptez un spot pour 50 à 60 cm de longueur de bac. Les rampes éclairent de façon plus homogène, avec moins d'ombres sous les roches.",
    },
    {
      question: "Quelle rampe LED pour un aquarium récifal de 120 ou 150 cm ?",
      reponse:
        "Deux spots pour un bac de 120 cm, deux à trois pour 150 cm, ou une rampe de la longueur du bac. Ajustez la puissance au volume et aux coraux : 90 à 225 W réels pour 300 litres de coraux mous à LPS.",
    },
    {
      question: "Quel spectre bleu et blanc pour les coraux en aquarium récifal ?",
      reponse:
        "Une lumière à dominante bleue, complétée de blanc pour un rendu plus naturel : les bleus nourrissent les coraux et font ressortir leur fluorescence. Modifiez les réglages par petites touches, en surveillant la couleur des coraux.",
    },
  ],
  liens: [
    { href: '/guides/eclairage-recifal-choisir-led', label: 'Choisir son éclairage LED pour un aquarium récifal' },
    { href: '/guides/coraux-mous-lps-sps-differences', label: 'Coraux mous, LPS, SPS : quelles différences ?' },
    { href: '/guides/aquarium-recifal-par-ou-commencer', label: 'Aquarium récifal pour débutant : le tutoriel complet' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/eclairage-recifal-choisir-led.webp',
    entretien: {
      src: '/guides/sections/eclairage-recifal-choisir-led/4.webp',
      alt: 'Intensité lumineuse augmentée par paliers sur plusieurs semaines pour éviter le blanchiment des coraux',
    },
  },
};
