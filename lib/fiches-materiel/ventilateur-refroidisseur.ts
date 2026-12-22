import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'ventilateur-refroidisseur',
  rubrique: 'Chauffage et température',
  nom: 'Ventilateur ou refroidisseur',
  titrePage: "Ventilateur et refroidisseur d'aquarium : bien choisir, neuf ou d'occasion",
  eyebrow: 'Chauffage et température',
  description:
    "Ventilateur ou refroidisseur d'aquarium : lequel choisir contre la chaleur, quelle taille selon le volume et ce qu'il faut vérifier pour l'acheter d'occasion.",
  enBref:
    "Quand la pièce dépasse 28 °C, l'eau du bac chauffe aussi. Des ventilateurs posés au-dessus de l'eau la refroidissent de 2 à 4 °C par évaporation, pour quelques dizaines d'euros ; au-delà, ou pour un grand récifal, il faut un refroidisseur à compresseur. D'occasion, un refroidisseur se teste dans un seau : l'eau doit sortir nettement plus froide.",
  intro:
    "L'eau chaude contient moins d'oxygène, et au-delà de 28 à 30 °C la plupart des poissons tropicaux et des coraux souffrent. Il existe deux solutions. Le ventilateur souffle sur la surface de l'eau : l'évaporation emporte de la chaleur, comme la transpiration sur la peau. C'est simple, silencieux et bon marché, mais l'effet est limité et le niveau d'eau baisse vite. Le refroidisseur, ou groupe froid, fonctionne comme un petit réfrigérateur : l'eau passe dans un échangeur refroidi par un compresseur, et un thermostat la maintient à la température voulue, quelle que soit la chaleur de la pièce.",
  tuiles: [
    { label: 'Utile dès', valeur: 'Pièce au-dessus de 28 °C' },
    { label: 'Ventilateur', valeur: '– 2 à 4 °C' },
    { label: 'Refroidisseur', valeur: 'Température fixe' },
    { label: 'Effet secondaire', valeur: 'Évaporation (ventilateur)' },
    { label: 'Prix neuf', valeur: '15 à 900 €' },
    { label: 'Difficulté', valeur: 'Facile à moyenne' },
  ],
  aQuoiCaSert: [
    "Empêcher l'eau de dépasser 28 à 30 °C pendant les fortes chaleurs.",
    "Protéger les espèces sensibles à la chaleur : crevettes, coraux, poissons d'eau fraîche.",
    "Garder assez d'oxygène dans l'eau, car l'eau chaude en contient moins.",
    "Compenser la chaleur dégagée par l'éclairage et les pompes dans un bac fermé.",
  ],
  pourQui: {
    ideal:
      "Ventilateur : la plupart des bacs d'eau douce et des petits récifaux dans une pièce qui monte à 28 à 30 °C l'été. Refroidisseur : grands récifaux, bacs de SPS, et pièces qui dépassent régulièrement 30 °C.",
    aEviter:
      "Un refroidisseur pour un petit bac d'eau douce dans une pièce tempérée : un ventilateur, de l'ombre et un éclairage réduit suffisent. Et un ventilateur seul dans une pièce très chaude : il ne fera pas de miracle au-delà de 3 à 4 °C de baisse.",
  },
  tailles: [
    { volume: 'Jusqu’à 60 L', debit: '1 ventilateur' },
    { volume: '60 à 150 L', debit: '2 ventilateurs' },
    { volume: '150 à 300 L', debit: '3 à 4 ventilateurs, ou refroidisseur 1/10 à 1/5 CV' },
    { volume: '300 à 500 L', debit: 'Refroidisseur 1/5 à 1/4 CV' },
    { volume: '500 à 800 L', debit: 'Refroidisseur 1/4 à 1/3 CV' },
  ],
  entetesTailles: ['Volume du bac', 'Solution conseillée'],
  remarqueTailles:
    "Les puissances de refroidisseur sont données pour faire baisser l'eau de 3 à 5 °C ; si la pièce est très chaude, prenez la taille au-dessus. Un refroidisseur rejette dans la pièce la chaleur qu'il retire de l'eau : il lui faut de l'air autour, pas un meuble fermé.",
  verifierOccasion: [
    {
      titre: 'Le ventilateur tourne sans bruit',
      texte:
        "Branchez-le : il doit tourner régulièrement, sans grincement ni vibration. Un bruit de frottement annonce un roulement usé. Vérifiez aussi la pince de fixation et le transformateur fourni.",
    },
    {
      titre: 'Le refroidisseur démarre et refroidit',
      texte:
        "Demandez une démonstration avec une pompe et un seau d'eau : après une quinzaine de minutes, l'eau qui sort doit être nettement plus froide, mesurée au thermomètre. Un compresseur qui démarre puis s'arrête aussitôt est mauvais signe.",
    },
    {
      titre: 'Pas de trace d’huile',
      texte:
        "Regardez sous l'appareil et autour des tuyaux en cuivre : une tache grasse peut signaler une fuite de gaz réfrigérant. Un refroidisseur qui a perdu son gaz ne refroidit plus et sa réparation coûte cher.",
    },
    {
      titre: 'La grille et l’échangeur',
      texte:
        "La grille d'aération doit être propre et non tordue. Demandez si l'échangeur a été détartré : du calcaire ou des cristaux de sel à l'entrée ou à la sortie d'eau réduisent l'efficacité.",
    },
    {
      titre: 'Le thermostat et la sonde',
      texte:
        "L'affichage doit fonctionner et la température indiquée correspondre à celle d'un thermomètre séparé. Vérifiez que la sonde et son câble sont fournis et intacts.",
    },
    {
      titre: 'Les raccords et le bruit',
      texte:
        "Embouts fournis et adaptés à vos tuyaux, sans fêlure. Écoutez aussi le bruit en fonctionnement : un refroidisseur ronronne comme un réfrigérateur, ce qui peut gêner dans une chambre.",
    },
  ],
  piecesUsure: [
    { piece: 'Ventilateur (moteur)', duree: '2 à 5 ans', prix: '10 à 25 €' },
    { piece: 'Transformateur du ventilateur', duree: '5 ans et plus', prix: '10 à 20 €' },
    { piece: 'Filtre anti-poussière du refroidisseur', duree: 'Nettoyage chaque mois en été', prix: '5 à 15 €' },
    { piece: 'Sonde de température', duree: '5 ans et plus', prix: '15 à 30 €' },
  ],
  prix: {
    neuf: '15 à 900 €',
    occasion: '10 à 500 €',
    texte:
      "Comptez 15 à 50 € neuf pour un ou plusieurs ventilateurs, et 250 à 900 € pour un refroidisseur selon sa puissance. D'occasion, un refroidisseur en état de marche se trouve souvent à 40 à 60 % du prix neuf, mais seulement s'il a été testé devant vous. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Avec un ventilateur, complétez l'eau évaporée chaque jour avec de l'eau douce ou osmosée, jamais avec de l'eau salée en récifal : seule l'eau s'évapore, le sel reste.",
    'Dépoussiérez la grille et le filtre à air du refroidisseur chaque mois pendant l’été.',
    "Détartrez l'échangeur du refroidisseur une fois par an, en suivant la notice.",
    "Réglez le refroidisseur 1 à 2 °C au-dessus du chauffage pour qu'ils ne travaillent jamais l'un contre l'autre.",
    'Gardez les câbles et transformateurs hors de portée des éclaboussures, avec une boucle sous la prise pour que l’eau ne coule pas jusqu’à elle.',
  ],
  faq: [
    {
      question: 'Comment refroidir un aquarium en été ou pendant une canicule ?',
      reponse:
        "Fermez les volets, réduisez l'éclairage, ouvrez le couvercle et faites souffler un ventilateur sur la surface de l'eau. Ajoutez un bulleur pour l'oxygène. Évitez les glaçons ou les bouteilles d'eau glacée posées sans surveillance, qui font varier la température trop brutalement.",
    },
    {
      question: 'Un ventilateur suffit-il pour un aquarium ?',
      reponse:
        "Oui dans la plupart des cas en eau douce : il fait baisser l'eau de 2 à 4 °C. Si la pièce dépasse souvent 30 °C ou si vous avez des coraux exigeants, un refroidisseur devient nécessaire.",
    },
    {
      question: 'Quelle puissance de refroidisseur pour mon aquarium ?',
      reponse:
        "En repère, 1/10 CV jusqu'à environ 200 litres, 1/5 CV jusqu'à 400 litres et 1/4 CV jusqu'à 700 litres, pour une baisse de 3 à 5 °C. Prenez la taille au-dessus si la pièce est très chaude.",
    },
    {
      question: 'Pourquoi le niveau d’eau baisse-t-il vite avec un ventilateur ?',
      reponse:
        "C'est justement l'évaporation qui refroidit l'eau. Comptez plusieurs litres par semaine sur un bac moyen : un osmolateur est très pratique en récifal.",
    },
    {
      question: "Quelle température maximale pour un aquarium ?",
      reponse:
        "Pour la plupart des poissons tropicaux, essayez de rester sous 28 °C : au-delà de 28 à 30 °C, l'eau manque d'oxygène et les poissons souffrent. Si la température grimpe, ajoutez un bulleur et faites souffler un ventilateur sur l'eau.",
    },
    {
      question: "Comment refroidir un aquarium d'axolotl ?",
      reponse:
        "L'axolotl a besoin d'une eau fraîche, entre 14 et 20 °C, comme l'indique sa fiche espèce. Un ventilateur aide dans une pièce tempérée, mais dès que la pièce dépasse régulièrement 24 à 25 °C, un refroidisseur devient souvent nécessaire.",
    },
    {
      question: "Faut-il un ventilateur d'aquarium avec thermostat ?",
      reponse:
        "C'est pratique : il ne tourne que quand l'eau dépasse la température choisie, ce qui limite l'évaporation. Sans thermostat, branchez-le sur une minuterie pendant les heures chaudes.",
    },
  ],
  liens: [
    { href: '/guides/chauffage-aquarium-bien-choisir-puissance', label: "Chauffage d'aquarium : comment bien choisir sa puissance" },
    { href: '/guides/materiel-recifal-ecumeur-osmolateur-brassage', label: 'Écumeur, osmolateur, brassage : le matériel récifal expliqué' },
    { href: '/materiel/thermometre', label: 'Thermomètre : bien le choisir' },
  ],
  offresNeuf: [],
  images: { couverture: '/materiel/ventilateur-refroidisseur.svg' },
};
