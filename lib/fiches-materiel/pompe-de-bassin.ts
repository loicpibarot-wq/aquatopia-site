import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'pompe-de-bassin',
  rubrique: 'Bassin',
  nom: 'Pompe de bassin',
  article: 'une',
  titrePage: "Pompe de bassin : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Bassin',
  description:
    "Pompe de bassin de jardin : quel débit selon le volume et les poissons, l'effet de la hauteur, que vérifier pour l'acheter d'occasion, pièces d'usure et prix.",
  enBref:
    "La pompe fait circuler l'eau du bassin vers le filtre, la cascade ou le stérilisateur UV. Visez un débit qui fait passer tout le volume en une à deux heures, et au moins une fois par heure avec des koï. D'occasion, refusez toute pompe dont le câble est abîmé ou réparé, et faites-la tourner devant vous.",
  intro:
    "La pompe est le cœur d'un bassin avec poissons : immergée au fond, elle aspire l'eau et l'envoie vers le filtre, qui la rend ensuite au bassin, souvent par une cascade. Elle tourne jour et nuit pendant toute la belle saison, ce qui en fait aussi le premier poste de consommation électrique du bassin. Bien choisie, elle dure de nombreuses années ; mal dimensionnée, elle donne une eau verte ou une facture qui pique.",
  tuiles: [
    { label: 'Débit à viser', valeur: 'Tout le volume en 1 à 2 h' },
    { label: 'Avec des koï', valeur: 'Au moins 1 × le volume / h' },
    { label: 'Fonctionnement', valeur: '24 h/24 en saison' },
    { label: 'Durée de vie', valeur: '5 à 10 ans' },
    { label: 'Sécurité', valeur: 'Différentiel 30 mA' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Faire passer l'eau du bassin dans le filtre, où elle est débarrassée des débris et des déchets des poissons.",
    "Alimenter une cascade, une fontaine ou un stérilisateur UV.",
    "Brasser l'eau et l'oxygéner, ce qui compte surtout en été, quand l'eau chaude contient moins d'oxygène.",
    "Éviter les zones d'eau stagnante, où la vase et les algues s'installent.",
  ],
  pourQui: {
    ideal:
      "Tous les bassins avec poissons, et les bassins avec cascade ou fontaine. C'est l'équipement à acheter en premier, avec le filtre.",
    aEviter:
      "Les petites mares purement végétales, qui peuvent s'en passer, et les bassins sans prise étanche protégée par un différentiel : faites d'abord installer l'électricité.",
  },
  tailles: [
    { volume: '1 000 L', debit: '500 à 1 000 l/h' },
    { volume: '3 000 L', debit: '1 500 à 3 000 l/h' },
    { volume: '5 000 L', debit: '2 500 à 5 000 l/h' },
    { volume: '10 000 L', debit: '5 000 à 10 000 l/h' },
    { volume: '10 000 L avec koï', debit: '10 000 à 15 000 l/h', remarque: 'au moins 1 × le volume / h' },
  ],
  entetesTailles: ['Volume du bassin', 'Débit réel à viser'],
  remarqueTailles:
    "Le débit annoncé est mesuré sans hauteur ni tuyau. Dès que l'eau monte vers un filtre ou une cascade, il baisse nettement : regardez la courbe de débit à la hauteur réelle, et comptez environ 75 % du débit annoncé dans une installation simple. Mieux vaut une pompe un peu forte, que l'on bride, qu'une pompe trop juste.",
  verifierOccasion: [
    {
      titre: 'Le câble',
      texte:
        "Inspectez-le sur toute sa longueur : aucune entaille, aucune gaine fendue, aucune réparation au ruban adhésif. Sur la plupart des pompes, le câble ne se remplace pas. Un câble abîmé, c'est un refus, pour votre sécurité.",
    },
    {
      titre: 'Un essai dans un seau',
      texte:
        "Faites-la tourner dans un seau d'eau, branchée sur une prise protégée par un différentiel, sans mettre la main dans l'eau pendant l'essai. Elle doit démarrer seule, sans claquement ni grognement.",
    },
    {
      titre: 'Le rotor',
      texte:
        "Pompe débranchée, ouvrez le carter : le rotor doit tourner librement, sans jeu sur son axe. Du calcaire se nettoie, un axe cassé ou des ailettes ébréchées demandent une pièce neuve.",
    },
    {
      titre: 'L’étiquette',
      texte:
        "Relevez la référence, le débit maximal, la hauteur maximale et la puissance en watts. Vous saurez si elle convient à votre bassin et si les pièces existent encore.",
    },
    {
      titre: 'Le boîtier et la crépine',
      texte:
        "Le boîtier ne doit pas être fêlé. La crépine ou la cage d'aspiration doit être présente : sans elle, la pompe aspire feuilles et petits poissons.",
    },
  ],
  piecesUsure: [
    { piece: 'Rotor et axe', duree: '3 à 6 ans', prix: '20 à 60 €' },
    { piece: 'Mousse ou panier de préfiltre', duree: '1 à 3 ans', prix: '5 à 20 €' },
    { piece: 'Joints et raccords', duree: 'Quand ils fuient', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '40 à 400 €',
    occasion: '20 à 200 €',
    texte:
      "Comptez 40 à 100 € pour une pompe de petit bassin (jusqu'à 3 000 litres environ), 100 à 250 € pour un bassin moyen, et 250 à 400 € ou plus pour un grand bassin à koï. Les modèles économes coûtent plus cher à l'achat mais se rentabilisent vite, puisqu'ils tournent jour et nuit. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez toujours la pompe avant de la sortir de l'eau ou d'y toucher.",
    "En saison, rincez le préfiltre ou la crépine dès que le débit baisse, à l'eau du bassin.",
    "Une à deux fois par an, ouvrez le carter et nettoyez le rotor et son logement avec une petite brosse.",
    "En hiver, réduisez le débit ou arrêtez la pompe par grand froid ; une pompe sortie de l'eau se range au sec et hors gel, ou dans un seau d'eau selon la notice.",
    "Au printemps, remettez-la en route progressivement, avec le filtre.",
  ],
  faq: [
    {
      question: 'Quel débit de pompe pour mon bassin ?',
      reponse:
        "Faites circuler tout le volume en une à deux heures : 2 500 à 5 000 l/h pour un bassin de 5 000 litres. Avec des koï, visez au moins une fois le volume par heure, en débit réel.",
    },
    {
      question: 'Faut-il laisser tourner la pompe de bassin la nuit ?',
      reponse:
        "Oui, en saison : les bactéries du filtre ont besoin d'un courant d'eau permanent, et l'oxygène manque surtout la nuit. Couper la pompe plusieurs heures peut tuer une partie de la filtration.",
    },
    {
      question: 'Combien consomme une pompe de bassin ?',
      reponse:
        "Regardez la puissance en watts sur l'étiquette : elle tourne environ 24 heures sur 24, soit 720 heures par mois. Une pompe de 50 W consomme ainsi environ 36 kWh par mois.",
    },
    {
      question: 'Faut-il sortir la pompe du bassin en hiver ?',
      reponse:
        "Pas forcément. Beaucoup de bassins gardent une circulation réduite en profondeur ; par grand froid, on l'arrête ou on la remonte pour ne pas refroidir le fond, où les poissons se reposent.",
    },
    {
      question: "Quelle pompe pour un bassin de 1 000, 2 000 ou 5 000 litres ?",
      reponse:
        "En débit réel, environ 500 à 1 000 l/h pour 1 000 litres, 1 000 à 2 000 l/h pour 2 000 litres et 2 500 à 5 000 l/h pour 5 000 litres. Comme la hauteur fait perdre du débit, choisissez une pompe annoncée un peu au-dessus.",
    },
    {
      question: "Pourquoi ma pompe de bassin ne fonctionne plus ?",
      reponse:
        "Débranchez-la, puis vérifiez dans l'ordre : le préfiltre ou la crépine colmatés, le rotor bloqué par du calcaire ou des débris, et le différentiel qui a pu sauter. Si elle grogne sans tourner, l'axe ou le rotor est souvent à changer.",
    },
    {
      question: "Une pompe de bassin solaire est-elle efficace ?",
      reponse:
        "Pour une petite fontaine décorative, oui. Pour la filtration d'un bassin avec poissons, qui doit tourner jour et nuit, elle est rarement suffisante, même avec une batterie.",
    },
    {
      question: "Comment installer une pompe de bassin ?",
      reponse:
        "Posez-la au point bas, surélevée sur une brique pour ne pas aspirer la vase, et à l'opposé du retour d'eau du filtre ou de la cascade. Branchez-la sur une prise étanche protégée par un différentiel 30 mA.",
    },
  ],
  liens: [
    { href: '/guides/pompe-filtration-bassin-bien-choisir', label: 'Bien choisir sa pompe et sa filtration de bassin' },
    { href: '/materiel/filtre-de-bassin', label: 'Filtre de bassin : bien le choisir' },
    { href: '/guides/hivernage-poissons-bassin', label: 'Bassin de jardin : bien préparer l’hivernage de vos poissons' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/pompe-filtration-bassin-bien-choisir.webp',
    entretien: { src: '/guides/sections/printemps-bassin-redemarrage/3.webp', alt: "Pompe et filtre remis en route progressivement sur plusieurs jours après l'hiver" },
  },
};
