import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'eclairage-led-eau-douce',
  rubrique: 'Éclairage',
  nom: 'Éclairage LED eau douce',
  titrePage: "Éclairage LED pour aquarium d'eau douce : bien le choisir, neuf ou d'occasion",
  eyebrow: 'Éclairage',
  description:
    "Éclairage LED pour aquarium d'eau douce : quelle puissance selon le volume et les plantes, combien d'heures, et que vérifier pour l'acheter d'occasion.",
  enBref:
    "La rampe LED éclaire le bac et fait pousser les plantes. Choisissez-la de la longueur du bac et comptez environ 20 à 40 lumens par litre pour des plantes courantes, moins pour des Anubias, davantage pour un gazon. D'occasion, c'est souvent une bonne affaire : vérifiez que toutes les LED s'allument et que l'alimentation d'origine est fournie.",
  intro:
    "La LED a remplacé les tubes néon : elle consomme moins, chauffe moins, garde sa puissance plusieurs années et se règle souvent en intensité. En eau douce, l'éclairage sert d'abord aux plantes, qui utilisent surtout le rouge et le bleu, et ensuite à votre plaisir des yeux : une lumière blanche autour de 6 500 K donne un rendu naturel. L'enjeu n'est pas d'éclairer le plus fort possible, mais d'adapter la lumière à vos plantes : trop de lumière sans engrais ni CO2 nourrit surtout les algues.",
  tuiles: [
    { label: 'Longueur', valeur: 'Celle du bac' },
    { label: 'Plantes courantes', valeur: '20 à 40 lumens / L' },
    { label: 'Couleur', valeur: 'Environ 6 500 K' },
    { label: 'Durée par jour', valeur: '7 à 8 heures' },
    { label: 'Durée de vie', valeur: 'Plusieurs années' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    'Fournir aux plantes la lumière de la photosynthèse, qui leur permet de pousser et d’oxygéner l’eau.',
    'Donner au bac un rythme jour et nuit régulier, rassurant pour les poissons.',
    'Mettre en valeur les couleurs des poissons et du décor.',
    'Simuler un lever et un coucher de soleil progressifs avec les modèles programmables.',
  ],
  pourQui: {
    ideal:
      "Tous les aquariums d'eau douce, plantés ou non. Une rampe réglable est un vrai plus pour un bac planté, car elle permet de monter progressivement la puissance.",
    aEviter:
      "Une rampe très puissante sur un bac sans CO2 ni engrais : les algues en profiteront. Les modèles conçus pour le récifal, à dominante bleue, ne conviennent pas non plus à un bac planté.",
  },
  tailles: [
    { volume: '30 L', debit: '600 à 1 200 lumens' },
    { volume: '60 L', debit: '1 200 à 2 400 lumens' },
    { volume: '100 L', debit: '2 000 à 4 000 lumens' },
    { volume: '200 L', debit: '4 000 à 8 000 lumens' },
    { volume: '300 L', debit: '6 000 à 12 000 lumens', remarque: 'souvent deux rampes' },
  ],
  entetesTailles: ['Volume du bac', 'Flux lumineux (plantes courantes)'],
  titreTailles: 'Quelle puissance choisir ?',
  remarqueTailles:
    "Ces valeurs visent des plantes courantes. Divisez par deux pour des Anubias, des fougères ou des mousses, et augmentez de moitié pour un gazon ou des plantes rouges, avec du CO2. Au-delà de 50 cm de hauteur d'eau, prévoyez un modèle plus puissant : la lumière diminue vite avec la profondeur.",
  verifierOccasion: [
    {
      titre: 'Toutes les LED s’allument',
      texte:
        "Demandez à la voir allumée, à pleine puissance puis au minimum : aucune LED éteinte, aucun clignotement. Une seule rangée en panne peut venir d'un défaut difficile à réparer.",
    },
    {
      titre: 'L’alimentation d’origine',
      texte:
        "Le transformateur doit être fourni, avec la bonne tension indiquée sur l'étiquette. Une alimentation inadaptée peut abîmer la rampe ; une alimentation d'origine manquante coûte 15 à 40 €.",
    },
    {
      titre: 'Calcaire et corrosion',
      texte:
        "Regardez le dessous de la rampe et les connecteurs : un dépôt blanc de calcaire se nettoie, mais des contacts verts ou rouillés signalent une infiltration d'eau.",
    },
    {
      titre: 'La longueur et les fixations',
      texte:
        "Mesurez votre bac avant de vous déplacer : la rampe doit couvrir sa longueur, et ses pattes de fixation doivent s'adapter à l'épaisseur des vitres ou au couvercle.",
    },
    {
      titre: 'La programmation',
      texte:
        "Si la rampe se règle par une télécommande ou une application, vérifiez que la télécommande est fournie et que l'application existe encore et reconnaît le modèle.",
    },
    {
      titre: 'Le ventilateur, s’il y en a un',
      texte: 'Sur les modèles puissants, le petit ventilateur intégré doit tourner sans bruit : un grincement annonce une panne prochaine.',
    },
  ],
  piecesUsure: [
    { piece: 'Alimentation (transformateur)', duree: '5 ans et plus', prix: '15 à 40 €' },
    { piece: 'Diffuseur ou capot transparent', duree: 'À détartrer régulièrement', prix: '10 à 20 €' },
    { piece: 'Ventilateur intégré (modèles puissants)', duree: '3 à 5 ans', prix: '5 à 15 €' },
    { piece: 'Pattes de fixation', duree: 'Si elles cassent', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '25 à 300 €',
    occasion: '15 à 150 €',
    texte:
      "Comptez 25 à 60 € neuf pour une rampe simple de petit bac, 60 à 150 € pour une rampe réglable de 80 à 120 cm, et 150 à 300 € pour les modèles programmables puissants pour bac planté. D'occasion, une rampe complète en bon état se trouve souvent à 40 à 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    'Programmez l’éclairage avec une minuterie : 6 heures dans un bac neuf, puis 7 à 8 heures par jour.',
    "Dans un bac jeune, démarrez à 50 % de la puissance et augmentez de 10 % toutes les deux semaines si les plantes poussent bien sans algues.",
    'Débranchez la rampe puis nettoyez le dessous avec un chiffon et un peu de vinaigre blanc dilué : le calcaire filtre la lumière.',
    'Nettoyez aussi le couvercle et les vitres, qui retiennent une part importante de la lumière.',
    "Si des algues apparaissent, réduisez d'abord la durée d'éclairage avant de changer autre chose.",
  ],
  faq: [
    {
      question: 'Combien d’heures par jour éclairer un aquarium ?',
      reponse:
        "7 à 8 heures par jour suffisent pour la plupart des bacs, plantés ou non, avec 6 heures pour commencer dans un bac neuf. Au-delà de 10 heures, la lumière profite surtout aux algues.",
    },
    {
      question: 'Quelle puissance de LED pour un aquarium de 100 litres ?',
      reponse:
        "Environ 2 000 à 4 000 lumens pour des plantes courantes, soit 20 à 40 lumens par litre. La moitié suffit pour des Anubias et des mousses ; un gazon demande davantage, avec du CO2.",
    },
    {
      question: 'Faut-il une LED spéciale pour les plantes ?',
      reponse:
        "Une rampe annoncée pour bac planté, avec une lumière blanche autour de 6 500 K, suffit pour débuter. Les spectres très rouges et bleus favorisent les plantes, mais donnent un rendu moins naturel.",
    },
    {
      question: 'Faut-il remplacer un vieux néon par une LED ?',
      reponse:
        "Pas forcément tout de suite : un néon qui fonctionne peut être gardé. Au moment de le changer, la LED est presque toujours plus économique à moyen terme.",
    },
    {
      question: "Faut-il éteindre la lumière de l'aquarium la nuit ?",
      reponse:
        "Oui. Les poissons et les plantes ont besoin d'un rythme jour et nuit régulier, et une lumière allumée en continu favorise les algues. Une minuterie garde les mêmes horaires chaque jour.",
    },
    {
      question: "Pourquoi mon aquarium verdit avec l'éclairage LED ?",
      reponse:
        "Le plus souvent, la lumière est trop forte ou allumée trop longtemps par rapport aux plantes, aux engrais et au CO2. Réduisez d'abord la durée à 7 à 8 heures, puis la puissance, avant de changer autre chose.",
    },
    {
      question: "Quelle rampe LED pour un aquarium de 60, 100 ou 120 cm ?",
      reponse:
        "Prenez une rampe de la longueur du bac, puis choisissez sa puissance selon le volume : par exemple 1 200 à 2 400 lumens pour un 60 litres et 4 000 à 8 000 lumens pour un 200 litres, avec des plantes courantes. Au-delà de 50 cm de hauteur d'eau, visez un modèle plus puissant.",
    },
    {
      question: "Quelle est la durée de vie d'un éclairage LED d'aquarium ?",
      reponse:
        "Plusieurs années : une LED garde l'essentiel de sa puissance bien plus longtemps qu'un tube néon. Ce sont souvent l'alimentation ou le petit ventilateur qui lâchent en premier, et ils se remplacent.",
    },
  ],
  liens: [
    { href: '/guides/eclairage-bac-plante-choisir', label: "Choisir l'éclairage de son aquarium planté" },
    { href: '/guides/led-vs-neon-eclairage-aquarium-comparatif', label: 'Éclairage LED ou néon : quel choix pour son aquarium ?' },
    { href: '/guides/comprendre-la-photoperiode-aquarium', label: "Comprendre la photopériode et son rôle dans l'aquarium" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/eclairage-bac-plante-choisir.webp',
  },
};
