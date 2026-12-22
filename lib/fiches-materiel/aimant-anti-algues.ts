import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'aimant-anti-algues',
  rubrique: 'Entretien',
  nom: 'Aimant anti-algues',
  eyebrow: 'Entretien',
  description:
    "Aimant anti-algues d'aquarium : quel modèle selon l'épaisseur de vitre, verre ou acrylique, ce qu'il faut vérifier d'occasion, patins et prix constatés.",
  enBref:
    "L'aimant anti-algues nettoie les vitres de l'intérieur sans mouiller les mains. Choisissez-le selon l'épaisseur de votre vitre, et prenez un modèle spécial pour une cuve en acrylique. D'occasion, vérifiez surtout que le patin intérieur est propre et sans grain de sable, qui rayerait la vitre.",
  intro:
    "Il se compose de deux parties aimantées : l'une, avec un patin abrasif, se place dans l'eau contre la vitre ; l'autre, garnie de feutre, se tient à l'extérieur et la guide. En la déplaçant, on retire le voile d'algues vertes en quelques secondes. C'est un petit accessoire très pratique au quotidien, à condition de choisir la bonne force d'aimant et de faire attention au sable.",
  tuiles: [
    { label: 'Choix', valeur: "Selon l'épaisseur de vitre" },
    { label: 'Usage', valeur: '1 à 2 fois par semaine' },
    { label: 'Vitre en acrylique', valeur: 'Modèle spécial obligatoire' },
    { label: 'Ennemi n° 1', valeur: 'Le grain de sable' },
    { label: 'Durée de vie', valeur: 'Plusieurs années' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Retirer le voile d'algues vertes et les dépôts sur les vitres, sans plonger les mains dans le bac.",
    "Garder une vue nette sur les poissons entre deux grands entretiens.",
    "En récifal, avec un modèle à lame, décoller les algues calcaires plus dures.",
  ],
  pourQui: {
    ideal:
      "Tous les aquariums dont les vitres sont planes et accessibles, en eau douce comme en eau de mer.",
    aEviter:
      "Les vitres bombées ou les coins arrondis, mieux nettoyés à la raclette à manche. Et les cuves en acrylique avec un aimant prévu pour le verre, qui les rayerait.",
  },
  tailles: [
    { volume: '4 à 6 mm (petits bacs)', debit: 'Petit modèle' },
    { volume: '6 à 10 mm (bacs de 80 à 250 L)', debit: 'Modèle moyen' },
    { volume: '10 à 15 mm (bacs de 250 à 500 L)', debit: 'Grand modèle' },
    { volume: '15 mm et plus (grands bacs)', debit: 'Très grand modèle, aimant puissant' },
  ],
  entetesTailles: ['Épaisseur de vitre', 'Aimant à choisir'],
  titreTailles: 'Quel aimant choisir ?',
  remarqueTailles:
    "Mesurez l'épaisseur sur un bord de la vitre plutôt que de la deviner : les volumes indiqués ne sont que des repères. Un aimant trop faible décroche et tombe au fond ; un aimant trop fort glisse mal et peut pincer les doigts.",
  verifierOccasion: [
    {
      titre: 'Le patin intérieur',
      texte:
        "C'est la partie qui frotte la vitre. Passez le doigt dessus : il ne doit contenir aucun grain de sable ni débris dur incrusté. Un patin contaminé raye le verre de façon définitive ; dans le doute, remplacez-le.",
    },
    {
      titre: 'La force de l\u2019aimant',
      texte:
        "Vérifiez l'épaisseur de vitre indiquée sur le modèle, et testez l'aimant à travers une vitre ou une planche de la même épaisseur que votre bac : les deux parties doivent tenir fermement l'une à l'autre.",
    },
    {
      titre: 'Le feutre extérieur',
      texte:
        "Il protège l'extérieur de la vitre. Il doit être entier et bien collé, sans arête de plastique à nu.",
    },
    {
      titre: 'La lame, s\u2019il y en a une',
      texte:
        "Elle doit être droite, sans rouille ni ébréchure, et bien fixée. Vérifiez que des lames de rechange existent encore pour ce modèle.",
    },
    {
      titre: 'Le flotteur',
      texte:
        "Sur les modèles flottants, la partie intérieure remonte seule si elle se détache. Lâchez-la dans un seau d'eau pour vérifier qu'elle flotte bien.",
    },
  ],
  piecesUsure: [
    { piece: 'Patin abrasif intérieur', duree: '1 à 2 ans', prix: '5 à 15 €' },
    { piece: 'Feutre extérieur', duree: 'Plusieurs années', prix: '5 à 10 €' },
    { piece: 'Lame (modèles à lame)', duree: 'Quand elle s’émousse ou rouille', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '8 à 80 €',
    occasion: '3 à 30 €',
    texte:
      "Un petit aimant pour vitre fine coûte environ 8 à 20 € neuf. Les modèles flottants ou à lame pour vitres épaisses se situent plutôt entre 30 et 80 €. D'occasion, ils se vendent souvent à moitié prix, mais prévoyez un patin neuf si l'état du patin intérieur est douteux. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Passez l'aimant lentement, sans descendre jusqu'au sable : un grain coincé sous le patin raye la vitre.",
    "Rincez le patin à l'eau claire après chaque usage, en vérifiant qu'aucun grain ne s'y est incrusté.",
    "Remplacez le patin dès qu'il est usé ou abîmé.",
    "Rangez l'aimant hors de portée des jeunes enfants et loin des téléphones et des cartes bancaires : les aimants puissants pincent les doigts et peuvent abîmer certains appareils.",
  ],
  faq: [
    {
      question: 'Un aimant anti-algues raye-t-il la vitre ?',
      reponse:
        "Non, s'il est adapté à votre vitre et que son patin est propre. Les rayures viennent presque toujours d'un grain de sable coincé sous le patin, ou d'un aimant pour verre utilisé sur de l'acrylique.",
    },
    {
      question: "Comment connaître l'épaisseur de la vitre de mon aquarium ?",
      reponse:
        "Mesurez-la sur un bord visible avec une règle ou un pied à coulisse. Les petits bacs ont souvent 4 à 6 mm, les bacs de 200 litres environ 8 à 10 mm.",
    },
    {
      question: 'Peut-on utiliser un aimant sur un aquarium en acrylique ?',
      reponse:
        "Oui, mais uniquement un modèle conçu pour l'acrylique, avec un patin doux et sans lame. L'acrylique se raye beaucoup plus facilement que le verre.",
    },
    {
      question: "L'aimant enlève-t-il toutes les algues ?",
      reponse:
        "Il retire le voile vert et les dépôts légers. Les algues en points très dures demandent une lame ou une raclette. Si les algues reviennent très vite, c'est souvent un excès de lumière ou de nutriments qu'il faut corriger.",
    },
    {
      question: "Aimant d'aquarium : quel côté mettre à l'intérieur ?",
      reponse:
        "La partie avec le patin abrasif se place dans l'eau, contre la vitre, et la partie garnie de feutre reste à l'extérieur pour la guider. Sur les modèles flottants, c'est la partie intérieure qui flotte.",
    },
    {
      question: "Comment nettoyer les vitres d'un aquarium ?",
      reponse:
        "À l'intérieur, passez l'aimant ou une raclette une à deux fois par semaine, avant le changement d'eau pour siphonner ensuite les algues tombées. À l'extérieur, une microfibre humide suffit, sans produit ménager.",
    },
    {
      question: "Aimant à lame ou raclette à manche pour l'aquarium : que choisir ?",
      reponse:
        "L'aimant est le plus pratique au quotidien sur des vitres planes. La lame ou la raclette à manche vient à bout des algues dures et des coins arrondis, mais jamais de lame sur l'acrylique.",
    },
  ],
  liens: [
    { href: '/guides/nettoyer-aquarium-sans-stresser-poissons', label: 'Nettoyer son aquarium sans stresser ses poissons' },
    { href: '/guides/lutter-contre-les-algues-aquarium', label: 'Lutter contre les algues en aquarium : identifier et agir' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/nettoyer-aquarium-sans-stresser-poissons.webp',
    entretien: { src: '/guides/sections/nettoyer-aquarium-sans-stresser-poissons/1.webp', alt: 'Aimant ou raclette passés lentement sur la vitre pour retirer les algues' },
  },
};
