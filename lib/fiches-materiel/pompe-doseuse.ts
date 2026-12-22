import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'pompe-doseuse',
  rubrique: 'Eau de mer',
  nom: 'Pompe doseuse',
  article: 'une',
  titrePage: "Pompe doseuse d'aquarium : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Eau de mer',
  description:
    "Pompe doseuse d'aquarium récifal : à quoi elle sert, combien de voies choisir, ce qu'il faut vérifier pour l'acheter d'occasion, pièces d'usure et prix.",
  enBref:
    "La pompe doseuse ajoute chaque jour, en petites doses, le calcium, le KH et le magnésium que consomment les coraux durs. Comptez 2 ou 3 voies pour un bac de LPS, 3 ou 4 pour un bac de SPS ; un bac de coraux mous s'en passe le plus souvent. D'occasion, vérifiez les têtes de pompe, les tuyaux et la précision du dosage.",
  intro:
    "En récifal, les coraux durs puisent dans l'eau le calcium et les carbonates (mesurés par le KH) pour construire leur squelette. Plus ils grandissent, plus ces paramètres baissent vite. La pompe doseuse compense cette consommation en injectant chaque jour quelques millilitres de solutions, répartis en plusieurs fois, ce qui garde des paramètres bien plus stables qu'un ajout manuel. Chaque « voie » est une petite pompe indépendante, programmée pour une solution.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Récifal avec coraux durs' },
    { label: 'Nombre de voies', valeur: '2 à 4' },
    { label: 'Correction max.', valeur: '1 dKH par jour' },
    { label: 'Étalonnage', valeur: 'Tous les mois' },
    { label: 'Tuyaux', valeur: 'À changer tous les 1 à 2 ans' },
    { label: 'Difficulté', valeur: 'Moyenne' },
  ],
  aQuoiCaSert: [
    "Compenser automatiquement le calcium, le KH et le magnésium consommés par les coraux durs.",
    "Répartir les apports en petites doses au fil de la journée, pour éviter les à-coups qui stressent les coraux.",
    "Ajouter d'autres produits à heure fixe : oligo-éléments, bactéries, nourriture liquide pour coraux.",
    "Garder des paramètres stables pendant vos absences.",
  ],
  pourQui: {
    ideal:
      "Bacs récifaux avec des LPS ou des SPS en croissance, dès que la consommation de KH dépasse ce que les changements d'eau compensent.",
    aEviter:
      "Bacs de coraux mous ou de poissons seuls, où les changements d'eau suffisent. Et tout aquariophile qui ne teste pas encore régulièrement son KH : doser sans mesurer est plus dangereux que de ne pas doser.",
  },
  tailles: [
    { volume: 'Coraux mous', debit: 'Aucune en général' },
    { volume: 'Quelques LPS', debit: '2 voies (calcium, KH)' },
    { volume: 'Bac de LPS bien garni', debit: '3 voies (+ magnésium)' },
    { volume: 'SPS ou bac mixte chargé', debit: '3 à 4 voies', remarque: '+ oligo-éléments' },
  ],
  entetesTailles: ['Votre bac', 'Voies à prévoir'],
  titreTailles: 'Combien de voies choisir ?',
  remarqueTailles:
    "Le nombre de voies dépend des coraux, pas du volume. Avant de choisir, mesurez la consommation de votre bac : testez le KH, ne dosez rien pendant 24 heures, puis testez à nouveau. Une pompe à 4 voies laisse de la marge pour plus tard.",
  verifierOccasion: [
    {
      titre: 'Les têtes de pompe',
      texte:
        "Chaque voie a une tête qui écrase un petit tuyau pour faire avancer le liquide. Faites tourner chaque voie : elle doit démarrer sans à-coups et sans bruit de frottement. Des cristaux blancs dans la tête signalent une fuite de solution.",
    },
    {
      titre: 'Les tuyaux internes',
      texte:
        "Ce sont les vraies pièces d'usure : écrasés en permanence, ils durcissent et finissent par fuir. Demandez quand ils ont été changés et vérifiez que les tuyaux de rechange existent encore pour ce modèle.",
    },
    {
      titre: 'La précision du dosage',
      texte:
        "Programmez une dose de 10 ml dans un verre doseur ou une seringue graduée. Un écart de 1 ml se corrige par l'étalonnage ; un écart beaucoup plus grand ou irrégulier trahit une tête usée.",
    },
    {
      titre: 'Le programme et l\u2019alimentation',
      texte:
        "Vérifiez que l'écran, les boutons ou l'application fonctionnent, que l'horloge garde l'heure après une coupure et que le bloc d'alimentation d'origine est fourni.",
    },
    {
      titre: 'Les supports et clapets',
      texte:
        "Supports de tuyaux au-dessus de l'eau, clapets anti-retour, bidons : leur présence vous évite quelques dizaines d'euros d'achats et limite le risque de siphonnage.",
    },
  ],
  piecesUsure: [
    { piece: 'Tuyau interne de la tête', duree: '1 à 2 ans', prix: '5 à 15 € par voie' },
    { piece: 'Tête de pompe complète', duree: '3 à 5 ans', prix: '15 à 40 € par voie' },
    { piece: 'Tuyaux de dosage', duree: 'Quand ils durcissent', prix: '5 à 10 €' },
  ],
  prix: {
    neuf: '50 à 400 €',
    occasion: '30 à 200 €',
    texte:
      "Une pompe à une voie coûte environ 50 à 100 € neuve, une pompe à 3 ou 4 voies programmable entre 150 et 400 €. D'occasion, elles se vendent souvent à la moitié du prix neuf, mais prévoyez des tuyaux internes neufs. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Étalonnez chaque voie tous les mois en mesurant ce qu'elle débite réellement dans un verre doseur.",
    "Testez le KH au moins une fois par semaine, et ajustez les doses par petites touches : pas plus de 1 dKH de correction par jour.",
    "Placez les bidons plus bas que la pompe et les sorties de tuyaux au-dessus du niveau de l'eau, pour éviter qu'ils se vident par siphonnage.",
    "Ne laissez jamais les solutions se mélanger concentrées : dosez-les à des heures différentes ou à des endroits éloignés, sinon elles précipitent.",
    "Changez les tuyaux internes tous les 1 à 2 ans, ou dès que le débit baisse malgré l'étalonnage.",
  ],
  faq: [
    {
      question: 'Une pompe doseuse est-elle indispensable en récifal ?',
      reponse:
        "Non pour un bac de coraux mous, où les changements d'eau suffisent. Elle devient très utile dès que des LPS ou des SPS font baisser le KH de plus d'un point par semaine.",
    },
    {
      question: 'Combien de voies pour une pompe doseuse ?',
      reponse:
        "Deux voies pour le calcium et le KH, trois avec le magnésium. Une quatrième voie sert aux oligo-éléments ou à une nourriture liquide.",
    },
    {
      question: 'Comment régler la dose quotidienne ?',
      reponse:
        "Mesurez la baisse du KH sur 24 heures sans dosage, puis dosez juste assez pour la compenser. Ajustez ensuite par petites touches, d'après vos tests de la semaine.",
    },
    {
      question: "Comment amorcer et étalonner une pompe doseuse d'aquarium ?",
      reponse:
        "Lancez la fonction de remplissage jusqu'à ce que la solution sorte au bout du tuyau, puis programmez une dose de 10 ml dans un verre doseur ou une seringue graduée. Corrigez l'écart dans le réglage, et refaites l'étalonnage chaque mois.",
    },
    {
      question: "Une pompe doseuse pour engrais liquide en aquarium planté est-elle utile ?",
      reponse:
        "Oui, pour donner chaque jour une petite dose régulière, y compris pendant vos absences. Une ou deux voies suffisent, avec les mêmes précautions : bidons plus bas que la pompe et sorties au-dessus de l'eau.",
    },
    {
      question: "Pompe doseuse et méthode Balling en aquarium récifal : comment ça marche ?",
      reponse:
        "La méthode Balling consiste à doser chaque jour trois solutions séparées, pour le calcium, le KH et le magnésium, chacune sur sa voie. Dosez-les à des heures différentes ou à des endroits éloignés, pour qu'elles ne précipitent pas.",
    },
    {
      question: "Une pompe doseuse connectée (wifi) pour aquarium est-elle utile ?",
      reponse:
        "Elle permet de régler les doses à distance et de suivre les réservoirs, ce qui est pratique. Vérifiez qu'elle garde son programme si le wifi coupe et que l'application est toujours mise à jour.",
    },
  ],
  liens: [
    { href: '/guides/calcium-kh-magnesium-recifal', label: 'Calcium, KH, magnésium : bien doser les 3 éléments en récifal' },
    { href: '/guides/coraux-mous-lps-sps-differences', label: 'Coraux mous, LPS, SPS : quelles différences ?' },
    { href: '/materiel/kit-tests-eau', label: "Kit de tests d'eau : bien le choisir" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/pompe-doseuse.svg',
    aQuoi: { src: '/guides/sections/calcium-kh-magnesium-recifal/3.webp', alt: 'Eau de chaux, dosage liquide à plusieurs composants et réacteur à calcium : la pompe doseuse sert au dosage liquide' },
  },
};
