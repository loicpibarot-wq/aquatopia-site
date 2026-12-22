import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'kit-tests-eau',
  rubrique: 'Eau',
  nom: 'Kit de tests',
  eyebrow: 'Eau',
  description:
    "Kit de tests d'eau d'aquarium : bandelettes ou gouttes, quels paramètres tester selon votre bac, ce qu'il faut vérifier d'occasion, recharges et prix.",
  enBref:
    "Un kit de tests mesure ce que l'œil ne voit pas : ammoniac, nitrites, nitrates, pH, dureté. Les tests en gouttes sont plus précis que les bandelettes et un coffret de base coûte 25 à 40 € neuf. D'occasion, seuls la mallette, les tubes et la charte comptent : les réactifs, eux, doivent être récents et non périmés.",
  intro:
    "Un kit de tests est un ensemble de réactifs, de tubes et de chartes de couleurs : on prélève un peu d'eau, on ajoute quelques gouttes, on compare la teinte. C'est l'outil qui permet de suivre le cyclage d'un nouveau bac, de décider quand changer l'eau et de comprendre un problème avant qu'il ne touche les poissons. Les bandelettes sont plus rapides mais moins fiables ; les testeurs électroniques servent surtout pour le pH et la salinité. Les réactifs se périment : c'est le point à surveiller avant tout achat.",
  tuiles: [
    { label: 'Indispensable pour', valeur: 'Tous les bacs' },
    { label: 'Le plus fiable', valeur: 'Tests en gouttes' },
    { label: 'Prix d’un coffret', valeur: '25 à 40 €' },
    { label: 'Conservation', valeur: '1 à 3 ans selon le réactif' },
    { label: 'Fréquence au début', valeur: '2 à 3 fois par semaine' },
    { label: 'Bac stabilisé', valeur: 'Toutes les 1 à 2 semaines' },
  ],
  aQuoiCaSert: [
    "Suivre le cyclage d'un nouveau bac : on n'ajoute des poissons que quand l'ammoniac et les nitrites sont à zéro.",
    "Savoir quand changer l'eau grâce au taux de nitrates.",
    "Vérifier que le pH et la dureté (GH, KH) conviennent aux espèces que vous gardez.",
    "Réagir vite quand un poisson va mal : on teste ammoniac et nitrites avant toute autre chose.",
    "En récifal, régler le dosage du calcium, du KH et du magnésium.",
  ],
  pourQui: {
    ideal:
      "Tous les aquariophiles, débutants en premier : pendant le cyclage, le kit de tests est le seul moyen de savoir si le bac est prêt.",
    aEviter:
      "Les bandelettes seules pour un suivi précis ou un récifal : elles donnent une tendance, pas une mesure fiable. Préférez les gouttes.",
  },
  tailles: [
    { volume: 'Bac en cours de cyclage', debit: 'Ammoniac, nitrites, nitrates' },
    { volume: "Bac d'eau douce stabilisé", debit: 'Nitrates, pH, GH, KH' },
    { volume: 'Crevettes, bac planté avec CO2', debit: 'GH, KH, pH, nitrates' },
    { volume: 'Bac récifal', debit: 'KH, calcium, magnésium, nitrates, phosphates', remarque: 'et la salinité au réfractomètre' },
    { volume: 'Bassin de jardin', debit: 'Nitrites, pH, KH' },
  ],
  entetesTailles: ['Votre situation', 'Tests à avoir'],
  titreTailles: 'Quels tests choisir ?',
  remarqueTailles:
    "Un coffret de base en gouttes (ammoniac, nitrites, nitrates, pH) suffit pour démarrer en eau douce. Ajoutez GH et KH si vous gardez des espèces exigeantes. Pensez à tester aussi l'eau du robinet : elle contient parfois des nitrates ou des phosphates.",
  verifierOccasion: [
    {
      titre: 'La date de péremption de chaque flacon',
      texte:
        "Elle est imprimée sur le flacon ou la boîte. Un réactif périmé donne des résultats faux, souvent rassurants à tort. Si la date est illisible ou dépassée, considérez le flacon comme bon à jeter.",
    },
    {
      titre: 'Le niveau des flacons',
      texte:
        "Regardez ce qu'il reste dans chaque flacon. Un coffret où le réactif des nitrites ou de l'ammoniac est presque vide perd vite son intérêt : ce sont les tests dont on se sert le plus.",
    },
    {
      titre: 'L’aspect des réactifs',
      texte:
        "Un réactif qui a changé de couleur, qui a cristallisé ou qui présente un dépôt anormal ne doit pas être utilisé. Les bandelettes ne doivent pas avoir pris l'humidité : flacon bien fermé, sachet déshydratant présent.",
    },
    {
      titre: 'La charte de couleurs et les tubes',
      texte:
        "La charte doit être propre et non décolorée par le soleil, sinon la lecture est faussée. Les tubes doivent être complets, avec leurs bouchons, sans rayure qui gêne la lecture.",
    },
    {
      titre: 'Les conditions de stockage',
      texte:
        "Demandez où le kit a été rangé : un placard frais et sec, c'est bien ; un meuble d'aquarium chaud et humide ou un rebord de fenêtre au soleil, c'est moins bon pour les réactifs.",
    },
  ],
  piecesUsure: [
    { piece: 'Recharge de réactif (un paramètre)', duree: '50 à 100 tests environ', prix: '5 à 15 €' },
    { piece: 'Tubes de mesure', duree: 'Quand ils sont rayés ou perdus', prix: '3 à 8 €' },
    { piece: 'Bandelettes', duree: 'Quelques mois une fois ouvertes', prix: '8 à 20 €' },
    { piece: 'Solution d’étalonnage (sonde pH)', duree: 'À chaque étalonnage', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '10 à 80 €',
    occasion: '5 à 25 €',
    texte:
      "Comptez 10 à 20 € pour des bandelettes, 25 à 40 € pour un coffret en gouttes d'eau douce, et 50 à 80 € pour un ensemble récifal (KH, calcium, magnésium). D'occasion, l'économie est faible : payez surtout la mallette et les tubes, et rachetez les réactifs à recharger. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Rincez les tubes à l'eau de l'aquarium avant le test et à l'eau claire juste après, sans savon.",
    "Respectez le nombre de gouttes, le temps d'attente et secouez les flacons quand la notice le demande (surtout pour les nitrates).",
    "Lisez la couleur à la lumière du jour, sur un fond blanc.",
    "Rangez le kit au frais et au sec, à l'abri de la lumière, et remplacez chaque réactif à sa date de péremption.",
    "Notez vos résultats pour repérer les tendances d'une semaine à l'autre.",
  ],
  faq: [
    {
      question: 'Quel test d’eau acheter pour débuter en aquarium ?',
      reponse:
        "Un coffret en gouttes qui mesure l'ammoniac, les nitrites, les nitrates et le pH. C'est ce dont vous aurez besoin pendant le cyclage puis pour suivre le bac au quotidien.",
    },
    {
      question: 'Les bandelettes de test sont-elles fiables ?',
      reponse:
        "Elles donnent une indication utile pour repérer un problème franc, mais elles sont moins précises que les gouttes et se conservent mal une fois le flacon ouvert. Elles ne suffisent pas pour suivre un cyclage.",
    },
    {
      question: 'Tous les combien tester l’eau de son aquarium ?',
      reponse:
        "Deux à trois fois par semaine pendant le cyclage, puis toutes les une à deux semaines quand le bac est stable. Testez immédiatement si un poisson se comporte anormalement.",
    },
    {
      question: 'Un kit de tests périmé est-il encore utilisable ?',
      reponse:
        "Non, mieux vaut le remplacer : un réactif périmé peut afficher zéro alors que l'eau est polluée. Les recharges se vendent à l'unité, paramètre par paramètre.",
    },
    {
      question: "Comment tester les nitrites (NO2) dans un aquarium ?",
      reponse:
        "Avec un test en gouttes : remplissez le tube d'eau du bac, ajoutez les réactifs, attendez le temps indiqué et comparez la couleur à la charte. Les nitrites doivent être à zéro ; sinon, faites un changement d'eau et réduisez la nourriture.",
    },
    {
      question: "Comment lire les résultats d'une bandelette de test d'aquarium ?",
      reponse:
        "Trempez-la brièvement, secouez l'excès d'eau et comparez chaque case à la charte, à la lumière du jour, dans le délai indiqué sur la boîte. Les couleurs continuent d'évoluer : une lecture trop tardive fausse le résultat.",
    },
    {
      question: "Quels tests pour un aquarium d'eau de mer ?",
      reponse:
        "KH, calcium, magnésium, nitrates et phosphates, plus la salinité, mesurée au réfractomètre. Pendant le cyclage, ajoutez l'ammoniac et les nitrites.",
    },
    {
      question: "Comment tester le pH, le KH et le GH d'un aquarium ?",
      reponse:
        "Le pH se lit par la couleur après quelques gouttes. Pour le KH et le GH, on compte les gouttes jusqu'au changement de couleur : avec la plupart des tests, chaque goutte correspond à un degré, vérifiez la notice.",
    },
  ],
  liens: [
    { href: '/guides/kit-test-eau-aquarium-lequel-choisir', label: "Quel kit de test d'eau choisir pour son aquarium ?" },
    { href: '/guides/parametres-eau-ph-gh-kh', label: "pH, GH, KH : comprendre les paramètres de l'eau" },
    { href: '/guides/cycle-de-lazote-aquarium', label: "Le cycle de l'azote en aquariophilie" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/kit-test-eau-aquarium-lequel-choisir.webp',
    aQuoi: {
      src: '/guides/sections/kit-test-eau-aquarium-lequel-choisir/4.webp',
      alt: "Trois niveaux de tests : ammoniac, nitrites et nitrates pendant le cyclage, pH et dureté ensuite, calcium, KH et magnésium en récifal",
    },
    entretien: {
      src: '/guides/sections/kit-test-eau-aquarium-lequel-choisir/2.webp',
      alt: "Quatre tubes de test en gouttes pour l'ammoniac, les nitrites, les nitrates et le pH",
    },
  },
};
