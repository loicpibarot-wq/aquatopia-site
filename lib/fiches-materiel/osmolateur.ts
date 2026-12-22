import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'osmolateur',
  rubrique: 'Eau de mer',
  nom: 'Osmolateur',
  eyebrow: 'Eau de mer',
  description:
    "Osmolateur d'aquarium : à quoi il sert, quelle réserve d'eau osmosée prévoir, ce qu'il faut vérifier pour l'acheter d'occasion, sécurités et prix constatés.",
  enBref:
    "L'osmolateur remplace automatiquement l'eau évaporée par de l'eau osmosée, pour garder un niveau et une salinité stables. Prévoyez une réserve d'au moins une semaine d'évaporation, soit 1 à 2 % du volume du bac par jour en récifal. D'occasion, vérifiez surtout les capteurs et la sécurité anti-débordement.",
  intro:
    "L'eau d'un aquarium s'évapore en continu, mais le sel et les minéraux restent : sans compensation, la salinité d'un bac récifal grimpe de jour en jour. L'osmolateur règle le problème avec un capteur de niveau, une petite pompe et une réserve d'eau osmosée. Il ajoute un peu d'eau dès que le niveau baisse, bien plus régulièrement qu'à la main. C'est un appareil simple, mais qui touche directement à la sécurité du bac : un osmolateur bloqué en marche peut diluer l'eau en quelques heures.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Récifal surtout' },
    { label: 'Évaporation', valeur: '1 à 2 % du volume / jour' },
    { label: 'Réserve', valeur: '1 semaine au minimum' },
    { label: 'Eau utilisée', valeur: 'Osmosée, sans sel' },
    { label: 'Sécurité', valeur: 'Double capteur conseillé' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Compenser l'évaporation avec de l'eau osmosée pure, pour que la salinité reste stable en récifal.",
    "Garder un niveau constant dans la décantation, ce qui stabilise le fonctionnement de l'écumeur et de la pompe de remontée.",
    "Éviter au chauffage et à la pompe de se retrouver hors de l'eau quand le niveau baisse.",
    "Partir quelques jours sans demander à quelqu'un de refaire les niveaux.",
  ],
  pourQui: {
    ideal:
      "Tous les aquariums récifaux, avec ou sans décantation, et les bacs d'eau douce ouverts qui évaporent beaucoup.",
    aEviter:
      "Les bacs d'eau douce couverts, où l'évaporation reste faible et se compense facilement lors des changements d'eau. Et toute installation sans sécurité contre le débordement.",
  },
  tailles: [
    { volume: '60 L', debit: '10 L' },
    { volume: '100 L', debit: '15 L' },
    { volume: '200 L', debit: '25 à 30 L' },
    { volume: '300 L', debit: '40 L' },
    { volume: '500 L', debit: '60 à 70 L', remarque: 'ou remplissage par osmoseur' },
  ],
  entetesTailles: ['Volume du bac', 'Réserve pour une semaine'],
  titreTailles: 'Quelle réserve choisir ?',
  remarqueTailles:
    "Calcul sur une évaporation de 1 à 2 % du volume par jour, courante en récifal avec un bac ouvert et des ventilateurs. Un bac couvert ou une pièce fraîche évaporent moins. Mesurez votre évaporation réelle pendant une semaine pour ajuster la taille de la réserve.",
  verifierOccasion: [
    {
      titre: 'Les capteurs',
      texte:
        "Un capteur optique doit être propre, sans dépôt blanc ni algue sur la pointe. Un flotteur doit monter et descendre librement. Demandez une démonstration dans un verre d'eau : la pompe doit démarrer quand le capteur est hors de l'eau et s'arrêter dès qu'il est immergé.",
    },
    {
      titre: 'La sécurité anti-débordement',
      texte:
        "Vérifiez la présence d'un second capteur de niveau haut ou d'une durée maximale de pompage, qui coupe tout en cas de problème. Sans cette sécurité, mieux vaut passer son chemin ou prévoir d'en ajouter une.",
    },
    {
      titre: 'La pompe d\u2019appoint',
      texte:
        "C'est une petite pompe placée dans la réserve. Elle doit démarrer franchement et débiter sans bruit anormal. Elle se remplace pour 10 à 30 €, mais vérifiez qu'elle est fournie.",
    },
    {
      titre: 'Le boîtier, les câbles et les supports',
      texte:
        "Câbles intacts, alimentation d'origine, support du capteur aimanté ou à pince adapté à l'épaisseur de votre vitre ou de votre décantation.",
    },
    {
      titre: 'La réserve, si elle est vendue avec',
      texte:
        "Elle doit avoir servi uniquement à de l'eau osmosée. Rincez-la soigneusement : une réserve qui a contenu de l'eau de chaux ou un produit inconnu peut relarguer des dépôts.",
    },
  ],
  piecesUsure: [
    { piece: "Pompe d'appoint", duree: '3 à 5 ans', prix: '10 à 30 €' },
    { piece: 'Capteur optique ou flotteur', duree: '3 ans et plus', prix: '10 à 50 €' },
    { piece: 'Tuyau souple', duree: 'Quand il durcit', prix: '3 à 10 €' },
  ],
  prix: {
    neuf: '40 à 250 €',
    occasion: '20 à 120 €',
    texte:
      "Un osmolateur simple à flotteur coûte environ 40 à 80 € neuf. Les modèles à capteurs optiques avec double sécurité et alarme se situent entre 80 et 250 €, sans la réserve. D'occasion, ils se vendent souvent à la moitié du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Remplissez la réserve uniquement avec de l'eau osmosée, jamais avec de l'eau de mer ni de l'eau du robinet non traitée.",
    "Nettoyez les capteurs tous les mois avec une brosse douce : un dépôt sur un capteur optique peut fausser la détection.",
    "Vérifiez chaque semaine que la réserve n'est pas vide : sans eau, la pompe d'appoint tourne à sec et s'abîme.",
    "Testez la sécurité de temps en temps en soulevant le capteur haut : la pompe doit s'arrêter.",
  ],
  faq: [
    {
      question: 'Un osmolateur est-il indispensable en récifal ?',
      reponse:
        "Presque. Sans lui, il faut compléter l'évaporation à la main tous les jours avec de l'eau osmosée, sinon la salinité monte. C'est l'un des premiers automatismes conseillés.",
    },
    {
      question: "Peut-on mettre de l'eau du robinet dans un osmolateur ?",
      reponse:
        "En récifal, non : l'eau du robinet apporte nitrates, phosphates et silicates qui nourrissent les algues. En eau douce, c'est possible avec une eau conditionnée, mais la dureté du bac montera peu à peu.",
    },
    {
      question: 'Capteur optique ou flotteur : que choisir ?',
      reponse:
        "Le capteur optique n'a pas de pièce mobile et ne se coince pas, mais il doit rester propre. Le flotteur est simple et bon marché, mais un escargot ou un dépôt peut le bloquer. Dans les deux cas, une seconde sécurité est conseillée.",
    },
    {
      question: "Où placer le capteur d'un osmolateur ?",
      reponse:
        "Dans la décantation, dans le compartiment où l'évaporation fait varier le niveau, celui de la pompe de remontée. Sans décantation, dans le bac, à l'abri des vagues créées par le brassage.",
    },
    {
      question: "Comment fonctionne un osmolateur d'aquarium ?",
      reponse:
        "Un capteur surveille le niveau d'eau ; dès qu'il baisse à cause de l'évaporation, une petite pompe ajoute de l'eau osmosée depuis une réserve, puis s'arrête. Un second capteur ou une durée maximale de pompage évite tout débordement.",
    },
    {
      question: "Un osmolateur est-il utile en aquarium d'eau douce ?",
      reponse:
        "Rarement : dans un bac couvert, l'évaporation reste faible et se compense lors des changements d'eau. Il devient pratique pour un bac ouvert qui évapore beaucoup.",
    },
    {
      question: "Comment compenser l'évaporation d'un aquarium ?",
      reponse:
        "En récifal, avec de l'eau osmosée, jamais avec de l'eau de mer : seule l'eau s'évapore, le sel reste. En eau douce, complétez avec une eau conditionnée à la même température.",
    },
    {
      question: "Peut-on fabriquer un osmolateur d'aquarium soi-même ?",
      reponse:
        "C'est possible avec un flotteur, une petite pompe et une réserve, mais la sécurité anti-débordement est indispensable. Pour un premier récifal, un modèle du commerce avec double capteur est plus sûr.",
    },
  ],
  liens: [
    { href: '/guides/materiel-recifal-ecumeur-osmolateur-brassage', label: 'Écumeur, osmolateur, brassage : le matériel récifal expliqué' },
    { href: '/materiel/osmoseur', label: 'Osmoseur : bien le choisir' },
    { href: '/guides/sump-aquarium-recifal-installation', label: 'Le sump en aquarium récifal : à quoi ça sert et comment l’installer' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/osmolateur.svg',
  },
};
