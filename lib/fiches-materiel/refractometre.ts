import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'refractometre',
  rubrique: 'Eau de mer',
  nom: 'Réfractomètre',
  eyebrow: 'Eau de mer',
  description:
    "Réfractomètre d'aquarium : mesurer la salinité de l'eau de mer, quel modèle choisir, comment l'étalonner et ce qu'il faut vérifier pour l'acheter d'occasion.",
  enBref:
    "Le réfractomètre mesure la salinité de l'eau de mer : on vise 35 g/L, soit une densité d'environ 1,025. Un modèle optique avec compensation de température suffit et coûte 25 à 60 € neuf. D'occasion, vérifiez que le prisme n'est pas rayé et étalonnez-le avant de vous y fier.",
  intro:
    "Le réfractomètre est un petit tube à oculaire : on dépose deux ou trois gouttes d'eau sur un prisme, on rabat le couvercle et on lit la salinité sur une échelle, en regardant vers la lumière. Il est bien plus fiable que le densimètre à aiguille, qui se dérègle avec le calcaire et les bulles. En récifal, c'est l'outil qui sert à préparer l'eau de mer, à vérifier le bac et à contrôler l'eau d'un nouvel arrivage. Il n'a ni pile ni pièce mobile : un réfractomètre bien traité dure des années, ce qui en fait un très bon achat d'occasion.",
  tuiles: [
    { label: 'Indispensable pour', valeur: 'Tout bac marin' },
    { label: 'Salinité à viser', valeur: '35 g/L (densité 1,025)' },
    { label: 'Précision', valeur: 'Environ ± 1 g/L' },
    { label: 'Étalonnage', valeur: 'Tous les 1 à 2 mois' },
    { label: 'Option clé', valeur: 'Compensation de température (ATC)' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Préparer l'eau de mer : on dissout le sel marin dans l'eau osmosée jusqu'à 35 g/L.",
    "Vérifier la salinité du bac chaque semaine, pour repérer un osmolateur en panne ou une évaporation mal compensée.",
    "Contrôler l'eau d'un poisson ou d'un corail qui arrive, avant l'acclimatation.",
    "Régler la salinité d'un bac d'eau saumâtre, plus basse qu'en eau de mer.",
  ],
  pourQui: {
    ideal:
      "Tous les bacs d'eau de mer, récifaux ou non, ainsi que les bacs d'eau saumâtre et les bacs de quarantaine marins.",
    aEviter:
      "Les bacs d'eau douce : il ne mesure que la salinité. Pour l'eau douce, c'est un kit de tests (pH, GH, KH) qu'il vous faut.",
  },
  tailles: [
    { volume: 'Densimètre à aiguille', debit: 'Approximative, se dérègle avec le temps' },
    { volume: 'Réfractomètre optique sans ATC', debit: 'Bonne, si l’eau est à 20 °C' },
    { volume: 'Réfractomètre optique avec ATC', debit: 'Bonne (environ ± 1 g/L)', remarque: 'le meilleur rapport qualité-prix' },
    { volume: 'Réfractomètre numérique', debit: 'Très bonne, lecture sur écran' },
  ],
  entetesTailles: ['Instrument', 'Précision'],
  titreTailles: 'Quel modèle choisir ?',
  remarqueTailles:
    "ATC signifie « compensation automatique de la température » : la lecture reste juste même si l'échantillon n'est pas exactement à 20 °C. Choisissez un modèle gradué pour l'eau de mer (échelle en g/L ou ‰ et en densité), pas un réfractomètre pour le sel de cuisine ou le sucre.",
  verifierOccasion: [
    {
      titre: 'Le prisme',
      texte:
        "C'est la petite surface sous le couvercle, où l'on dépose l'eau. Elle doit être propre, lisse, sans rayure ni dépôt blanc de sel incrusté. Un prisme rayé ou piqué fausse la lecture.",
    },
    {
      titre: 'Le couvercle et sa charnière',
      texte:
        "Le couvercle transparent doit se rabattre bien à plat sur le prisme. Une charnière cassée ou un couvercle voilé laisse une couche d'eau irrégulière et une lecture floue.",
    },
    {
      titre: 'La lecture dans l’oculaire',
      texte:
        "Regardez vers la lumière avec quelques gouttes d'eau du robinet : la limite entre la zone bleue et la zone blanche doit être nette. Une image trouble, de la buée ou de l'humidité dans le tube sont mauvais signe.",
    },
    {
      titre: 'L’étalonnage',
      texte:
        "Avec de l'eau osmosée ou distillée, le réfractomètre doit indiquer 0. S'il est décalé, la petite vis d'étalonnage doit tourner sans forcer. Si elle est bloquée ou absente, passez votre chemin.",
    },
    {
      titre: 'L’échelle et la mention ATC',
      texte:
        "Vérifiez qu'il est bien gradué pour l'eau de mer (densité de 1,000 à 1,070 et salinité en ‰) et qu'il porte la mention ATC. Demandez aussi l'étui, la pipette et le petit tournevis.",
    },
  ],
  piecesUsure: [
    { piece: 'Solution d’étalonnage à 35 ‰', duree: 'Un flacon dure plusieurs mois', prix: '5 à 15 €' },
    { piece: 'Pipettes', duree: 'Quand elles sont perdues ou sales', prix: '2 à 5 €' },
    { piece: 'Prisme', duree: 'Toute la vie s’il est rincé après usage', prix: 'Non remplaçable' },
  ],
  prix: {
    neuf: '25 à 150 €',
    occasion: '10 à 50 €',
    texte:
      "Comptez 25 à 60 € neuf pour un réfractomètre optique avec ATC, suffisant pour un particulier, et 80 à 150 € pour un modèle numérique. D'occasion, un modèle optique en bon état se trouve souvent entre 10 et 30 €. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Après chaque mesure, rincez le prisme à l'eau osmosée et essuyez-le avec un chiffon doux : le sel qui sèche finit par le rayer.",
    "Étalonnez-le tous les 1 à 2 mois : à 0 avec de l'eau osmosée, ou mieux avec une solution d'étalonnage à 35 ‰.",
    "Laissez l'échantillon une trentaine de secondes sur le prisme avant de lire, le temps qu'il prenne la température de l'appareil.",
    "Ne le plongez jamais dans l'eau et rangez-le dans son étui, à l'abri des chocs.",
  ],
  faq: [
    {
      question: 'Quelle salinité pour un aquarium récifal ?',
      reponse:
        "On vise en général 35 g/L, soit une densité d'environ 1,025. L'important est surtout de rester stable : corrigez un écart doucement, sur plusieurs jours.",
    },
    {
      question: 'Réfractomètre ou densimètre : lequel choisir ?',
      reponse:
        "Le réfractomètre. Le densimètre à aiguille est moins cher mais se dérègle avec le calcaire et les bulles, et ses erreurs passent inaperçues.",
    },
    {
      question: 'Comment étalonner un réfractomètre ?',
      reponse:
        "Déposez quelques gouttes d'eau osmosée ou de solution d'étalonnage, attendez 30 secondes, puis tournez la petite vis jusqu'à lire 0 (ou 35 ‰ avec la solution). Rincez et essuyez ensuite le prisme.",
    },
    {
      question: "Comment mesurer la salinité d'un aquarium d'eau de mer ?",
      reponse:
        "Avec un réfractomètre : déposez deux ou trois gouttes d'eau du bac sur le prisme, rabattez le couvercle, attendez une trentaine de secondes et lisez l'échelle face à la lumière. On vise en général 35 g/L, soit une densité d'environ 1,025.",
    },
    {
      question: "Comment lire un réfractomètre d'aquarium ?",
      reponse:
        "Regardez dans l'oculaire vers la lumière : la valeur se lit à la limite entre la zone bleue et la zone blanche. L'échelle donne la densité d'un côté et la salinité en ‰ de l'autre.",
    },
    {
      question: "Un densimètre électronique pour aquarium est-il fiable ?",
      reponse:
        "Oui, à condition de l'étalonner régulièrement avec une solution à 35 ‰ : sa sonde dérive avec le temps. Vérifiez-le de temps en temps au réfractomètre.",
    },
  ],
  liens: [
    { href: '/guides/aquarium-recifal-par-ou-commencer', label: 'Aquarium récifal pour débutant : le tutoriel complet' },
    { href: '/guides/acclimatation-goutte-a-goutte-poissons-coraux', label: 'Acclimater poissons et coraux marins au goutte-à-goutte' },
    { href: '/materiel/osmoseur', label: "L'osmoseur : produire l'eau de base de l'eau de mer" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/refractometre.svg',
    aQuoi: {
      src: '/guides/sections/osmoseur-aquarium-a-quoi-ca-sert/2.webp',
      alt: "Eau osmosée mélangée à du sel marin pour préparer une eau de mer constante, salinité contrôlée au réfractomètre",
    },
  },
};
