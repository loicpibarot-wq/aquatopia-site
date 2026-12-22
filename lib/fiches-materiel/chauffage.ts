import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'chauffage',
  rubrique: 'Chauffage et température',
  nom: 'Chauffage',
  eyebrow: 'Chauffage et température',
  description:
    "Chauffage d'aquarium : quelle puissance selon le volume et la pièce, un ou deux appareils, ce qu'il faut vérifier d'occasion et comment le tester avant usage.",
  enBref:
    "Le chauffage maintient l'eau d'un bac tropical ou récifal entre 24 et 26 °C. Comptez environ 1 W par litre dans une pièce chauffée, davantage si elle est fraîche, et deux appareils au-delà de 150 à 200 litres. D'occasion, testez-le 24 heures dans un seau avec un thermomètre avant de le mettre dans le bac.",
  intro:
    "Le chauffage d'aquarium est une résistance enfermée dans un tube étanche, en verre ou en titane, avec un thermostat qui coupe la chauffe une fois la température atteinte. C'est un appareil simple et peu cher, mais c'est aussi un équipement de sécurité : un thermostat qui reste bloqué peut surchauffer le bac en une nuit, et un chauffage trop faible laisse l'eau refroidir l'hiver. Bien le dimensionner et le vérifier régulièrement suffit à éviter ces deux pièges. Les poissons rouges et les espèces d'eau froide n'en ont pas besoin.",
  tuiles: [
    { label: 'Puissance', valeur: 'Environ 1 W par litre' },
    { label: 'Température', valeur: '24 à 26 °C (tropical)' },
    { label: 'Au-delà de 150 L', valeur: 'Deux chauffages' },
    { label: 'Renouvellement', valeur: 'Tous les 2 à 3 ans' },
    { label: 'Contrôle', valeur: 'Thermomètre séparé' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Maintenir l'eau d'un bac tropical ou récifal à une température stable, autour de 24 à 26 °C.",
    "Éviter les chutes de température l'hiver ou la nuit, qui stressent et affaiblissent les poissons.",
    'Adapter la température aux besoins d’une espèce, par exemple plus chaud pour des Discus.',
    'Réchauffer un bac de quarantaine ou d’hôpital.',
  ],
  pourQui: {
    ideal:
      'Tous les aquariums tropicaux d’eau douce et tous les bacs récifaux, quel que soit leur volume, surtout dans une pièce qui se refroidit la nuit ou l’hiver.',
    aEviter:
      "Les bacs de poissons rouges et d'espèces d'eau froide, qui vivent mieux entre 15 et 22 °C, et les bassins de jardin : leurs poissons suivent les saisons.",
  },
  tailles: [
    { volume: '30 L', debit: '25 à 50 W' },
    { volume: '60 L', debit: '50 à 75 W' },
    { volume: '100 L', debit: '100 W' },
    { volume: '200 L', debit: '200 W', remarque: 'idéalement 2 × 100 W' },
    { volume: '300 L', debit: '300 W', remarque: '2 × 150 W' },
  ],
  entetesTailles: ['Volume du bac', 'Puissance'],
  titreTailles: 'Quelle puissance choisir ?',
  remarqueTailles:
    "Ces valeurs valent pour une pièce chauffée l'hiver. Dans une pièce fraîche ou avec un bac ouvert, prévoyez 30 à 50 % de plus. Deux chauffages placés aux deux extrémités répartissent mieux la chaleur, et si l'un reste bloqué en marche, il ne peut pas surchauffer le bac à lui seul.",
  verifierOccasion: [
    {
      titre: 'Le tube',
      texte:
        "En verre ou en titane, il ne doit présenter ni fêlure, ni éclat, ni rayure profonde. Regardez à contre-jour : une seule fissure suffit à laisser entrer l'eau, ce qui rend l'appareil dangereux.",
    },
    {
      titre: 'Pas d’eau ni de buée à l’intérieur',
      texte:
        "Une trace d'humidité, de la buée ou de la rouille à l'intérieur du tube signifie que l'étanchéité est perdue. Dans ce cas, n'achetez pas.",
    },
    {
      titre: 'Le câble et sa jonction',
      texte:
        "Vérifiez le câble sur toute sa longueur, surtout à l'endroit où il entre dans la tête du chauffage : il ne doit être ni dénudé, ni écrasé, ni durci.",
    },
    {
      titre: 'Le thermostat et le voyant',
      texte:
        "La molette doit tourner sans forcer. Si le vendeur peut le brancher dans un seau d'eau quelques instants, le voyant doit s'allumer quand on monte le réglage et s'éteindre quand on le baisse. Ne le branchez jamais hors de l'eau.",
    },
    {
      titre: 'L’âge de l’appareil',
      texte:
        "Demandez depuis combien de temps il sert. Au-delà de 3 ans, ou si le vendeur ne sait pas, un chauffage neuf coûte peu et rassure davantage.",
    },
    {
      titre: 'Le test de 24 heures',
      texte:
        "Une fois chez vous, faites-le fonctionner 24 heures dans un seau d'eau avec un thermomètre séparé. La température doit se stabiliser près du réglage, sans continuer à monter.",
    },
  ],
  piecesUsure: [
    { piece: 'Ventouses et support', duree: '1 à 3 ans (elles durcissent)', prix: '2 à 5 €' },
    { piece: 'Protection anti-brûlure en plastique', duree: 'Si elle casse', prix: '5 à 10 €' },
    { piece: 'Le chauffage lui-même', duree: 'À renouveler tous les 2 à 3 ans par prudence', prix: '15 à 60 €' },
  ],
  prix: {
    neuf: '15 à 60 €',
    occasion: '5 à 25 €',
    texte:
      "Comptez 15 à 30 € neuf pour un chauffage de 50 à 100 W, et 30 à 60 € pour 200 à 300 W ou un modèle en titane. D'occasion, il se vend souvent dans les lots avec l'aquarium : à ce prix, c'est l'âge et l'état qui comptent plus que la marque. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    'Débranchez le chauffage avant de baisser fortement le niveau d’eau, par exemple pour un grand changement d’eau : à l’air libre, il chauffe et peut se briser.',
    'Attendez une quinzaine de minutes après l’avoir sorti de l’eau avant de le manipuler ou de le rebrancher.',
    "Nettoyez le tube à chaque entretien avec une éponge douce : le calcaire et les algues gênent la diffusion de la chaleur.",
    'Comparez chaque semaine la température affichée par votre thermomètre avec le réglage du chauffage.',
    'Remplacez les ventouses dès qu’elles durcissent, pour que le chauffage reste bien en place dans le courant du filtre.',
  ],
  faq: [
    {
      question: 'Quelle puissance de chauffage pour un aquarium de 100 litres ?',
      reponse:
        "Environ 100 W dans une pièce chauffée l'hiver, et 130 à 150 W si la pièce est fraîche. Deux chauffages de 50 W à chaque extrémité sont aussi une bonne solution.",
    },
    {
      question: 'Où placer le chauffage dans l’aquarium ?',
      reponse:
        "Dans une zone où l'eau circule, idéalement près de la sortie du filtre, légèrement incliné, et jamais enfoui dans le sable. Placez le thermomètre à l'autre bout du bac.",
    },
    {
      question: 'Un chauffage d’aquarium consomme-t-il beaucoup ?',
      reponse:
        "Il ne chauffe qu'une partie du temps : dans une pièce chauffée, un chauffage de 100 W fonctionne souvent quelques heures par jour seulement. La consommation augmente nettement dans une pièce froide ou avec un bac sans couvercle.",
    },
    {
      question: 'Peut-on acheter un chauffage d’aquarium d’occasion ?',
      reponse:
        "Oui, s'il est récent et en parfait état, et à condition de le tester 24 heures dans un seau avec un thermomètre avant de l'utiliser. En cas de doute sur son âge, mieux vaut le neuf, qui coûte peu.",
    },
    {
      question: "Faut-il un chauffage dans un aquarium pour un combattant (Betta) ?",
      reponse:
        "Oui : le Betta est un poisson tropical qui a besoin d'une eau stable autour de 24 à 27 °C. Même dans un petit bac, un chauffage de 25 W à thermostat est conseillé, surtout en hiver.",
    },
    {
      question: "Faut-il un chauffage dans un aquarium de guppys ou de crevettes ?",
      reponse:
        "Pour les guppys, oui dans la plupart des logements : ils aiment une eau stable autour de 24 à 26 °C. Les crevettes d'eau douce les plus courantes supportent mieux une pièce chauffée sans chauffage, mais un petit appareil évite les chutes de température l'hiver.",
    },
    {
      question: "Comment savoir si le chauffage de l'aquarium fonctionne ?",
      reponse:
        "Le voyant s'allume quand il chauffe et s'éteint une fois la température atteinte. Contrôlez surtout avec un thermomètre séparé : une eau qui reste froide ou qui monte au-dessus du réglage signale un thermostat défaillant.",
    },
    {
      question: "Quelle température régler pour un aquarium d'eau douce ?",
      reponse:
        "Entre 24 et 26 °C pour la plupart des poissons tropicaux. Les poissons rouges et les espèces d'eau froide vivent mieux entre 15 et 22 °C, sans chauffage.",
    },
  ],
  liens: [
    { href: '/guides/chauffage-aquarium-bien-choisir-puissance', label: "Chauffage d'aquarium : comment bien choisir sa puissance" },
    { href: '/guides/aquarium-eau-froide-ou-tropical', label: 'Aquarium d’eau froide ou tropical : quelle différence ?' },
    { href: '/materiel/thermometre', label: 'Thermomètre : bien le choisir' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/chauffage-aquarium-bien-choisir-puissance.webp',
    entretien: {
      src: '/guides/sections/chauffage-aquarium-bien-choisir-puissance/4.webp',
      alt: "Chauffage à l'air libre après une baisse du niveau d'eau : on le débranche avant un grand changement d'eau",
    },
  },
};
