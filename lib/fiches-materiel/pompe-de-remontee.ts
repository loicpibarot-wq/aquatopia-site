import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'pompe-de-remontee',
  rubrique: 'Eau de mer',
  nom: 'Pompe de remontée',
  article: 'une',
  titrePage: "Pompe de remontée pour aquarium récifal (eau de mer) : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Décantation (sump)',
  description:
    "Pompe de remontée d'aquarium récifal : quel débit selon le volume et la hauteur, comment la rendre silencieuse, que vérifier d'occasion et prix constatés.",
  enBref:
    "La pompe de remontée renvoie dans l'aquarium l'eau filtrée dans la décantation (sump). Visez un débit réel de 3 à 5 fois le volume du bac par heure en récifal, en tenant compte de la hauteur à remonter, qui fait fortement baisser le débit. D'occasion, vérifiez le rotor, le bruit et la présence du boîtier de réglage.",
  intro:
    "Dans un aquarium équipé d'une décantation, l'eau descend du bac par gravité, traverse la cuve technique puis doit remonter : c'est le travail de la pompe de remontée, aussi appelée pompe de retour. Elle tourne jour et nuit, ce qui en fait l'appareil le plus sollicité du bac. Un modèle bien dimensionné, silencieux et économe en électricité se rentabilise vite, et c'est un matériel qui se revend bien entre récifalistes.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Bacs avec décantation' },
    { label: 'Débit réel à viser', valeur: '3 à 5 × le volume / h' },
    { label: 'Hauteur', valeur: '30 à 50 % de débit perdu' },
    { label: 'Durée de vie', valeur: '5 à 10 ans' },
    { label: 'Entretien', valeur: 'Tous les 3 à 6 mois' },
    { label: 'Difficulté', valeur: 'Moyenne' },
  ],
  aQuoiCaSert: [
    "Renvoyer dans l'aquarium l'eau qui a traversé la décantation, où elle a été écumée, filtrée et chauffée.",
    "Fixer le rythme auquel toute l'eau du bac passe dans la cuve technique : trop lent, l'écumeur travaille moins bien ; trop rapide, l'eau n'a pas le temps de décanter et le trop-plein devient bruyant.",
    "Participer un peu au brassage du bac, sans remplacer les pompes de brassage.",
  ],
  pourQui: {
    ideal:
      "Aquariums récifaux de plus de 100 litres équipés d'une décantation, et grands bacs d'eau douce filtrés par une cuve technique.",
    aEviter:
      "Bacs sans décantation : la pompe de remontée n'a pas de rôle sans cuve technique. Pour un nano récifal, préférez un bac avec filtre de dos intégré.",
  },
  tailles: [
    { volume: '100 L', debit: '300 à 500 l/h' },
    { volume: '200 L', debit: '600 à 1 000 l/h' },
    { volume: '300 L', debit: '900 à 1 500 l/h' },
    { volume: '500 L', debit: '1 500 à 2 500 l/h' },
    { volume: '800 L', debit: '2 400 à 4 000 l/h', remarque: 'vérifiez la capacité du trop-plein' },
  ],
  entetesTailles: ['Volume du bac', 'Débit réel à viser'],
  remarqueTailles:
    "Ces débits sont ceux qui arrivent réellement dans le bac. Le débit annoncé sur la boîte est mesuré à zéro mètre : à 1,2 ou 1,5 mètre de hauteur, il baisse souvent de 30 à 50 %. Choisissez une pompe annoncée à environ 1,5 à 2 fois le débit visé, et vérifiez que votre trop-plein peut évacuer ce débit sans déborder. En eau douce, visez plutôt 4 à 6 fois le volume par heure, comme pour un filtre.",
  verifierOccasion: [
    {
      titre: 'Le rotor et son axe',
      texte:
        "Démontez la volute (le capot de la pompe) et sortez le rotor : il doit tourner librement, sans jeu, et l'axe ne doit être ni fendu ni rayé. Un rotor qui frotte fait du bruit et finit par bloquer la pompe.",
    },
    {
      titre: 'Le bruit en marche',
      texte:
        "Demandez à la voir tourner dans un seau d'eau. Une pompe de remontée doit être quasi silencieuse : un cliquetis ou un bourdonnement fort trahit un axe usé ou un rotor abîmé, et elle tournera chez vous 24 heures sur 24.",
    },
    {
      titre: 'Le boîtier de réglage et l\u2019alimentation',
      texte:
        "Les pompes réglables (dites « DC ») fonctionnent avec un boîtier de commande et un bloc d'alimentation propres au modèle. Sans eux, la pompe est inutilisable et les pièces coûtent souvent 40 à 100 €. Vérifiez qu'ils sont fournis et que le réglage de vitesse fonctionne.",
    },
    {
      titre: 'Le câble',
      texte:
        "Le câble ne doit être ni entaillé, ni recollé, ni rafistolé avec du ruban adhésif : c'est un appareil immergé, alimenté en permanence. Au moindre doute sur l'isolation, renoncez.",
    },
    {
      titre: 'Le calcaire et l\u2019état général',
      texte:
        "Un dépôt blanc à l'intérieur est normal en récifal et part dans un bain d'eau vinaigrée. En revanche, un corps fissuré ou une volute cassée imposent des pièces qui ne sont pas toujours disponibles.",
    },
    {
      titre: 'La référence et les raccords',
      texte:
        "Demandez la référence exacte pour connaître le débit à la hauteur de votre bac (courbe de débit du fabricant) et le diamètre de sortie, afin de vérifier qu'il correspond à vos tuyaux.",
    },
  ],
  piecesUsure: [
    { piece: 'Rotor et axe', duree: '3 à 6 ans', prix: '15 à 50 €' },
    { piece: 'Pieds ou supports antivibration', duree: 'Quand ils durcissent', prix: '5 à 15 €' },
    { piece: 'Boîtier de réglage (pompes DC)', duree: 'Variable', prix: '40 à 100 €' },
  ],
  prix: {
    neuf: '50 à 400 €',
    occasion: '30 à 200 €',
    texte:
      "Une pompe simple, non réglable, coûte environ 50 à 120 € neuve. Les pompes réglables, plus silencieuses et plus économes, se situent plutôt entre 120 et 400 €. D'occasion, un modèle réglable complet et silencieux se trouve souvent à 40 à 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Coupez l'alimentation avant toute intervention et laissez redescendre l'eau dans la décantation.",
    "Tous les 3 à 6 mois, démontez la volute et le rotor, puis brossez-les pour retirer les dépôts.",
    "Si le calcaire est important, laissez tremper les pièces quelques heures dans de l'eau vinaigrée, puis rincez abondamment avant de remonter.",
    "Après chaque entretien, refaites un test de coupure : débranchez la pompe et vérifiez que la décantation absorbe l'eau qui redescend sans déborder.",
  ],
  faq: [
    {
      question: 'Quel débit pour une pompe de remontée ?',
      reponse:
        "En récifal, visez un débit réel de 3 à 5 fois le volume du bac par heure, soit 600 à 1 000 l/h pour 200 litres. Comme la hauteur fait perdre du débit, choisissez une pompe annoncée nettement au-dessus.",
    },
    {
      question: 'Quelle différence entre une pompe de remontée et une pompe de brassage ?',
      reponse:
        "La pompe de remontée pousse l'eau dans un tuyau, sur une certaine hauteur, depuis la décantation. La pompe de brassage reste dans le bac et crée du courant sans rien remonter. Les deux sont complémentaires.",
    },
    {
      question: 'Pourquoi ma pompe de remontée fait-elle du bruit ?',
      reponse:
        "Le plus souvent, elle aspire de l'air parce que le niveau de la décantation est trop bas, ou son rotor est usé ou encrassé. Vérifiez le niveau d'eau, puis nettoyez le rotor.",
    },
    {
      question: 'Que se passe-t-il en cas de coupure de courant ?',
      reponse:
        "L'eau du bac redescend dans la décantation jusqu'à ce que le niveau passe sous le déversoir. La cuve doit pouvoir l'absorber sans déborder, et un petit trou sous la surface, sur la sortie de remontée, empêche le bac de se vider par la pompe.",
    },
    {
      question: "Comment calculer la hauteur de refoulement d'une pompe de remontée d'aquarium ?",
      reponse:
        "Mesurez la hauteur entre le niveau d'eau de la décantation et la sortie dans le bac, puis ajoutez une marge pour les coudes et la longueur de tuyau. Lisez ensuite le débit à cette hauteur sur la courbe du fabricant.",
    },
    {
      question: "Comment rendre une pompe de remontée d'aquarium silencieuse ?",
      reponse:
        "Posez-la sur des supports antivibration, reliez-la par un bout de tuyau souple, et gardez assez d'eau dans le compartiment pour qu'elle n'aspire pas d'air. Un rotor propre et une vitesse réduite sur une pompe réglable font aussi baisser le bruit.",
    },
    {
      question: "Une pompe de remontée réglable est-elle utile en aquarium récifal ?",
      reponse:
        "Oui : elle permet d'adapter exactement le débit à ce que la descente peut évacuer. Les modèles réglables sont aussi, en général, plus silencieux et plus économes.",
    },
  ],
  liens: [
    { href: '/guides/sump-aquarium-recifal-installation', label: 'Le sump en aquarium récifal : à quoi ça sert et comment l’installer' },
    { href: '/materiel/decantation-sump', label: 'Décantation (sump) : bien la choisir' },
    { href: '/guides/materiel-recifal-ecumeur-osmolateur-brassage', label: 'Écumeur, osmolateur, brassage : le matériel récifal expliqué' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/sump-aquarium-recifal-installation.webp',
  },
};
