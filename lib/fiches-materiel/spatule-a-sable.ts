import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'spatule-a-sable',
  rubrique: 'Plantes et aquascaping',
  nom: 'Spatule à sable',
  article: 'une',
  titrePage: "Spatule à sable d'aquarium : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Plantes et aquascaping',
  description:
    "Spatule à sable d'aquarium : à quoi elle sert, quelle longueur selon le bac, pour quel substrat, que vérifier d'occasion (lame, rouille) et prix constatés.",
  enBref:
    "La spatule à sable sert à niveler le sol, façonner une pente et ramener le sable qui glisse, sans plonger la main ni déterrer les plantes. Comptez environ 25 cm pour un bac de 60 à 120 litres, 30 cm et plus au-delà. D'occasion, vérifiez simplement que la lame est droite, sans rouille et bien fixée au manche.",
  intro:
    "Une fois le bac rempli, le sable a tendance à s'affaisser, à glisser vers l'avant ou à se creuser sous le rejet du filtre. La spatule à sable, longue tige terminée par une petite lame plate, permet de remettre le sol en forme, de lisser le premier plan et de tasser autour d'une roche sans troubler toute l'eau. Elle sert aussi à décoller les dépôts sur la vitre, au ras du sable. C'est un outil simple, souvent vendu en lot avec des ciseaux et une pince.",
  tuiles: [
    { label: 'Longueur courante', valeur: '25 à 35 cm' },
    { label: 'Matière', valeur: 'Acier inoxydable' },
    { label: 'Idéale pour', valeur: 'Sable et sol nutritif' },
    { label: 'Moins utile avec', valeur: 'Gros gravier' },
    { label: 'Durée de vie', valeur: 'Des années' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Niveler et lisser le sable du premier plan pour un rendu net.",
    "Façonner une pente ou des terrasses, plus épaisses à l'arrière qu'à l'avant.",
    "Ramener le sable qui a glissé ou qui a été creusé par le courant ou les poissons.",
    "Tasser le sol autour d'une roche ou d'une racine pour la stabiliser.",
    "Décoller les algues sur la vitre au ras du sable, là où l'éponge passe mal.",
  ],
  pourQui: {
    ideal:
      "Aquascapes au sable visible, bacs plantés sur sol nutritif, bacs à poissons fouisseurs (Corydoras, cichlidés) qui déplacent sans cesse le sable.",
    aEviter:
      "Bacs à gros gravier, où les grains roulent sous la lame : une pince ou la main fait mieux.",
  },
  tailles: [
    { volume: "Jusqu'à 40 L (25 à 30 cm de haut)", debit: '20 à 25 cm, petite lame' },
    { volume: '60 à 120 L (35 à 45 cm de haut)', debit: 'Environ 25 cm' },
    { volume: '150 à 250 L (45 à 55 cm de haut)', debit: 'Environ 30 cm' },
    { volume: 'Plus de 250 L (55 cm de haut et plus)', debit: '35 cm et plus, lame large' },
  ],
  entetesTailles: ['Taille du bac', 'Longueur à viser'],
  titreTailles: 'Quelle longueur choisir ?',
  remarqueTailles:
    "Visez la hauteur d'eau plus une dizaine de centimètres. Une petite lame est plus précise entre les plantes ; une lame large déplace plus de sable d'un coup dans un grand bac.",
  verifierOccasion: [
    {
      titre: 'La lame est droite',
      texte:
        "Posez-la sur une table : elle doit reposer à plat, sans être tordue ni voilée. Une lame pliée laisse des sillons au lieu de lisser.",
    },
    {
      titre: 'Le bord de la lame',
      texte:
        "Passez le doigt sur le bord : il ne doit être ni ébréché ni coupant. Un bord abîmé raye la vitre, surtout sur un bac en verre extra-clair ou en acrylique.",
    },
    {
      titre: 'La fixation',
      texte:
        "La lame ne doit pas tourner ni bouger sur la tige. Regardez la soudure : une fissure finit par céder sous l'eau.",
    },
    {
      titre: 'La rouille',
      texte:
        "Pas de rouille à la soudure ni sur la lame. Quelques points se retirent, mais une rouille profonde n'a rien à faire dans le bac.",
    },
  ],
  piecesUsure: [
    { piece: 'Bord de la lame', duree: "S'abîme en cas de choc", prix: 'Se lisse au papier de verre fin' },
    { piece: 'Rouille de surface', duree: 'Si elle reste humide', prix: 'Se retire à la laine d’acier inox' },
  ],
  prix: {
    neuf: '8 à 25 €',
    occasion: '3 à 12 €',
    texte:
      "Comptez 8 à 25 € neuf pour une spatule en acier inoxydable, et 20 à 40 € pour un lot ciseaux, pince et spatule. D'occasion, elle vaut peu, et c'est souvent un bonus glissé dans un lot avec un bac planté. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Rincez la spatule à l'eau claire après chaque utilisation.",
    'Séchez-la bien, surtout à la soudure entre la lame et la tige.',
    'Rangez-la à plat ou dans un étui pour ne pas tordre la lame.',
  ],
  faq: [
    {
      question: "À quoi sert une spatule dans un aquarium ?",
      reponse:
        "À niveler et façonner le sable ou le sol nutritif après la plantation, à ramener le sable qui glisse et à nettoyer la vitre au ras du sol, sans mettre la main dans l'eau.",
    },
    {
      question: "Comment faire une pente de sable qui tient dans l'aquarium ?",
      reponse:
        "Façonnez la pente avec la spatule, puis retenez-la avec des roches ou des racines : sans appui, le sable redescend en quelques semaines. Un sol nutritif à grains tient mieux qu'un sable fin.",
    },
    {
      question: 'La spatule peut-elle rayer la vitre ?',
      reponse:
        "Une lame lisse, non ébréchée, ne raye pas le verre. Attention en revanche à ne pas coincer un grain de sable entre la lame et la vitre, et soyez très doux sur un bac en acrylique.",
    },
    {
      question: "Comment niveler le sable d'un aquarium ?",
      reponse:
        "Passez la spatule à plat, par petits mouvements, de l'arrière vers l'avant, puis lissez le premier plan. Travaillez doucement pour ne pas troubler l'eau, et laissez-la s'éclaircir avant de juger le résultat.",
    },
    {
      question: "Comment nettoyer le sable d'un aquarium ?",
      reponse:
        "Avec un siphon à cloche, passé juste au-dessus du sable pendant le changement d'eau : les déchets partent, les grains retombent. La spatule sert seulement à remettre le sable en place ensuite.",
    },
    {
      question: "Comment enlever les algues au bas de la vitre de l'aquarium ?",
      reponse:
        "Glissez la lame de la spatule le long de la vitre, au ras du sable, là où l'aimant passe mal. Vérifiez qu'aucun grain n'est coincé sous la lame, et soyez très doux sur l'acrylique.",
    },
  ],
  liens: [
    { href: '/guides/choisir-son-substrat-aquarium', label: "Bien choisir son substrat d'aquarium" },
    { href: '/guides/aquascaping-decor-naturel', label: 'Aquascaping : composer un décor naturel pour son aquarium' },
    { href: '/materiel/pinces-aquascaping', label: "Fiche matériel : la pince d'aquascaping" },
  ],
  offresNeuf: [],
  images: { couverture: '/materiel/spatule-a-sable.svg' },
};
