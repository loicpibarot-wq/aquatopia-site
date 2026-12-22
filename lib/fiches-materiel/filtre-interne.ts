import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'filtre-interne',
  rubrique: 'Filtration',
  nom: 'Filtre interne',
  eyebrow: 'Filtration',
  description:
    "Filtre interne d'aquarium : pour quels bacs, quel débit selon le volume, ce qu'il faut vérifier pour l'acheter d'occasion, pièces d'usure et prix constatés.",
  enBref:
    "Le filtre interne se place dans le bac et convient aux aquariums jusqu'à 60 à 80 litres environ. Visez un débit de 4 à 6 fois le volume du bac par heure, réglable pour les crevettes et les Bettas. D'occasion, il coûte très peu : vérifiez surtout la turbine, les ventouses et que le moteur démarre sans bruit.",
  intro:
    "Le filtre interne est un petit bloc moteur posé sur une cartouche de mousse, fixé par ventouses sur une vitre de l'aquarium. Il aspire l'eau par le bas, la fait passer dans la mousse et la rejette en haut. Simple, bon marché et sans risque de fuite hors du bac, c'est le filtre classique des petits aquariums et des kits. Sa limite : peu de place pour les masses filtrantes, donc un entretien plus fréquent.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: "Jusqu'à 60 à 80 L" },
    { label: 'Débit à viser', valeur: '4 à 6 × le volume / h' },
    { label: 'Durée de vie', valeur: '3 à 8 ans' },
    { label: 'Entretien', valeur: 'Toutes les 2 à 4 semaines' },
    { label: 'Risque de fuite', valeur: 'Aucun' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Retenir les particules en suspension (restes de nourriture, débris) dans sa mousse.",
    "Héberger les bactéries qui transforment l'ammoniaque et les nitrites, toxiques, en nitrates beaucoup moins dangereux.",
    "Brasser l'eau et agiter la surface, ce qui apporte de l'oxygène et répartit la chaleur.",
    "Servir de filtre d'appoint dans un grand bac, ou de filtre principal dans un bac de quarantaine.",
  ],
  pourQui: {
    ideal:
      "Bacs de 20 à 80 litres, premiers aquariums, nano-bacs, bacs de quarantaine, et tous ceux qui n'ont pas de meuble fermé pour cacher un filtre externe.",
    aEviter:
      "Bacs de plus de 100 litres ou très peuplés, où il s'encrasse trop vite, et aquascapes où l'on ne veut voir aucun matériel. Pour des crevettes ou des alevins, choisissez un modèle avec une mousse fine à l'aspiration, ou un filtre à éponge.",
  },
  tailles: [
    { volume: '20 L', debit: '80 à 120 l/h', remarque: 'débit réglable conseillé' },
    { volume: '40 L', debit: '160 à 240 l/h' },
    { volume: '60 L', debit: '240 à 360 l/h' },
    { volume: '80 L', debit: '320 à 480 l/h', remarque: 'au-delà, préférez un filtre externe' },
  ],
  remarqueTailles:
    "Le débit annoncé est mesuré à vide et baisse vite quand la mousse se colmate. Prenez un modèle annoncé pour un volume un peu supérieur au vôtre, avec un débit réglable si vous avez des poissons à voiles ou des crevettes.",
  verifierOccasion: [
    {
      titre: 'Le moteur en marche',
      texte:
        "Demandez à le voir tourner dans un seau d'eau : il doit démarrer tout de suite, sans claquement ni vibration. Ne le faites jamais tourner à sec, cela abîme l'axe.",
    },
    {
      titre: 'La turbine et son axe',
      texte:
        "Ouvrez le couvercle de la turbine : l'aimant doit tourner librement, les ailettes ne doivent pas être cassées, et l'axe ne doit être ni fendu ni rayé.",
    },
    {
      titre: 'Le câble et la prise',
      texte:
        "Le câble doit être souple, sans entaille ni réparation au ruban adhésif. Un câble abîmé ne se répare pas sur un appareil immergé : on le refuse.",
    },
    {
      titre: 'Les ventouses et le support',
      texte:
        "Des ventouses durcies ne tiennent plus et le filtre glisse au fond. Elles se remplacent pour quelques euros, à condition de trouver la bonne taille.",
    },
    {
      titre: 'La mousse et les pièces',
      texte:
        "La mousse d'un filtre d'occasion est à remplacer. Demandez la référence exacte du modèle pour vérifier qu'on trouve encore des mousses à la bonne taille.",
    },
  ],
  piecesUsure: [
    { piece: 'Mousse ou cartouche', duree: '6 mois à 1 an', prix: '3 à 10 €' },
    { piece: 'Ventouses', duree: '2 à 4 ans', prix: '2 à 5 €' },
    { piece: 'Turbine et axe', duree: '3 ans et plus', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '10 à 50 €',
    occasion: '5 à 20 €',
    texte:
      "Comptez environ 10 à 25 € neuf pour un petit bac et 25 à 50 € pour un modèle de 60 à 100 litres. D'occasion, il se trouve souvent dans les lots ou avec un kit, pour quelques euros. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez toujours le filtre avant de le sortir de l'eau.",
    "Rincez la mousse dans un seau d'eau prélevée dans l'aquarium, jamais sous le robinet : le chlore tuerait les bactéries utiles.",
    "Nettoyez la turbine et son logement avec une petite brosse quand le débit baisse malgré une mousse propre.",
    "Ne changez jamais toute la mousse d'un coup : si le modèle en a deux, remplacez-les à quelques semaines d'écart.",
  ],
  faq: [
    {
      question: 'Jusqu’à quel volume un filtre interne suffit-il ?',
      reponse:
        "En repère, jusqu'à 60 à 80 litres. Au-delà, ou pour un bac très peuplé, un filtre externe offre beaucoup plus de place pour les masses filtrantes.",
    },
    {
      question: 'Filtre interne ou externe : lequel choisir ?',
      reponse:
        "Le filtre interne est moins cher et plus simple, mais visible et vite encrassé. Le filtre externe est plus cher, invisible et s'entretient moins souvent : il devient intéressant à partir d'une soixantaine de litres.",
    },
    {
      question: 'Faut-il laisser le filtre interne allumé la nuit ?',
      reponse:
        "Oui, toujours. Les bactéries du filtre ont besoin d'un courant d'eau permanent ; un filtre arrêté quelques heures commence à perdre son efficacité.",
    },
    {
      question: 'Mon filtre interne aspire mes crevettes, que faire ?',
      reponse:
        "Enfilez une mousse fine sur la crépine d'aspiration et réduisez le débit. Pour un bac de crevettes, un filtre à éponge reste la solution la plus sûre.",
    },
    {
      question: "Comment nettoyer un filtre interne d'aquarium ?",
      reponse:
        "Débranchez-le, sortez-le de l'eau et rincez la mousse dans un seau d'eau du bac, jamais sous le robinet. Comptez un rinçage toutes les 2 à 4 semaines, et nettoyez la turbine quand le débit baisse malgré une mousse propre.",
    },
    {
      question: "Où placer un filtre interne dans l'aquarium ?",
      reponse:
        "Dans un coin, entièrement immergé, la sortie juste sous la surface pour bien l'agiter. Placer le chauffage près de lui aide à répartir la chaleur dans tout le bac.",
    },
    {
      question: "Un filtre interne d'aquarium fait-il du bruit ?",
      reponse:
        "Presque pas quand il est bien immergé. Un bourdonnement ou un cliquetis vient souvent d'une turbine encrassée, d'un axe usé ou d'air aspiré parce que le niveau d'eau a baissé.",
    },
    {
      question: "Quel filtre interne pour un aquarium de 60 litres ?",
      reponse:
        "Visez un débit d'environ 240 à 360 l/h, idéalement réglable. Prenez un modèle annoncé pour un volume un peu supérieur au vôtre, car le débit baisse quand la mousse se colmate.",
    },
  ],
  liens: [
    { href: '/guides/filtre-interne-ou-externe-comparatif', label: 'Filtre interne ou externe : lequel choisir ?' },
    { href: '/guides/quel-filtre-choisir-selon-volume', label: 'Quel filtre choisir selon le volume de son aquarium ?' },
    { href: '/guides/entretien-filtre-aquarium-bonne-frequence', label: "Entretien du filtre d'aquarium : quelle fréquence et comment procéder" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/filtre-interne.svg',
    entretien: { src: '/guides/sections/entretien-filtre-aquarium-bonne-frequence/3.webp', alt: "On rince la mousse dans l'eau du bac, jamais sous le robinet chloré" },
  },
};
