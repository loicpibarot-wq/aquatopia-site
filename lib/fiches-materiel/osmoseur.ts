import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'osmoseur',
  rubrique: 'Eau',
  nom: 'Osmoseur',
  eyebrow: 'Eau',
  description:
    "Osmoseur d'aquarium : à quoi il sert, quelle capacité choisir, ce qu'il faut vérifier pour l'acheter d'occasion, cartouches à changer et prix constatés.",
  enBref:
    "L'osmoseur produit une eau presque pure à partir de l'eau du robinet. Il est indispensable en récifal et utile en eau douce pour les espèces exigeantes ou si votre eau est très dure. Un modèle de 50 à 75 GPD suffit à un particulier ; d'occasion, prévoyez de changer les préfiltres et vérifiez la membrane avec un testeur TDS.",
  intro:
    "Un osmoseur est un ensemble de cartouches que l'on branche sur l'arrivée d'eau froide. L'eau traverse un filtre à sédiments, un ou deux filtres à charbon, puis une membrane très fine qui ne laisse passer que l'eau : minéraux, nitrates, phosphates et chlore partent à l'égout avec l'eau de rejet. On obtient une eau que l'on reminéralise ensuite (sel marin en récifal, sels spécifiques ou coupage avec l'eau du robinet en eau douce). Le corps de l'appareil dure très longtemps : seules les cartouches et la membrane s'usent, ce qui en fait un bon achat d'occasion.",
  tuiles: [
    { label: 'Indispensable pour', valeur: 'Récifal, crevettes Caridina' },
    { label: 'Capacité suffisante', valeur: '50 à 75 GPD' },
    { label: 'Eau de rejet', valeur: '2 à 4 L par litre produit' },
    { label: 'Préfiltres', valeur: 'Tous les 6 à 12 mois' },
    { label: 'Membrane', valeur: 'Tous les 2 à 3 ans' },
    { label: 'Pression conseillée', valeur: 'Environ 3 bars' },
  ],
  aQuoiCaSert: [
    "Préparer l'eau de mer d'un bac récifal à partir d'une eau pure et de sel marin, pour une salinité et une composition maîtrisées.",
    "Compenser l'évaporation en récifal avec de l'eau sans sel, souvent via un osmolateur.",
    "Adoucir une eau du robinet trop dure ou chargée en nitrates, en la coupant avec de l'eau osmosée.",
    "Offrir une eau douce et peu minéralisée aux espèces qui l'exigent : crevettes Caridina, discus, tétras d'Amazonie.",
  ],
  pourQui: {
    ideal:
      "Tous les bacs récifaux, les bacs de crevettes Caridina ou de poissons d'eau très douce, et les régions où l'eau du robinet est très calcaire ou riche en nitrates.",
    aEviter:
      "Les bacs de poissons courants avec une eau du robinet correcte : un conditionneur anti-chlore suffit. Pour un petit bac, l'eau osmosée achetée au litre peut aussi suffire au début.",
  },
  tailles: [
    { volume: "Jusqu'à 100 L", debit: '50 GPD (environ 190 L/jour)' },
    { volume: '100 à 300 L', debit: '50 à 75 GPD (190 à 280 L/jour)' },
    { volume: '300 à 600 L', debit: '75 à 100 GPD (280 à 380 L/jour)' },
    { volume: 'Plus de 600 L ou plusieurs bacs', debit: '100 GPD et plus', remarque: 'avec un bidon de stockage' },
  ],
  entetesTailles: ['Volume du bac', 'Capacité à viser'],
  titreTailles: 'Quelle capacité choisir ?',
  remarqueTailles:
    "GPD signifie « gallons par jour » : 1 GPD vaut environ 3,8 litres par jour. La capacité annoncée suppose une eau à 25 °C et une bonne pression : en hiver ou avec une pression faible, comptez parfois moitié moins. Pour un particulier, un modèle de 75 GPD est presque toujours suffisant.",
  verifierOccasion: [
    {
      titre: "La qualité de l'eau produite",
      texte:
        "Le test le plus parlant : branchez l'osmoseur, laissez couler quelques minutes et mesurez l'eau produite avec un testeur TDS (quelques euros). En dessous de 10 ppm, la membrane est bonne ; au-delà de 20 à 30 ppm, prévoyez une membrane neuve.",
    },
    {
      titre: "L'âge des cartouches",
      texte:
        "Demandez quand les préfiltres et la membrane ont été changés. Si personne ne le sait, partez du principe que les préfiltres sont à remplacer : c'est peu coûteux, mais à prévoir dans le prix.",
    },
    {
      titre: 'Les boîtiers (bols) et leurs joints',
      texte:
        "Les bols transparents ou opaques qui contiennent les préfiltres ne doivent avoir ni fêlure ni trace de choc. Les joints toriques doivent être souples. Une fêlure, même fine, finit par fuir sous la pression du réseau.",
    },
    {
      titre: 'Les raccords et les tuyaux',
      texte:
        "Vérifiez que la prise sur l'arrivée d'eau, le robinet d'arrêt, le limiteur de débit du rejet et les tuyaux sont fournis. Des tuyaux jaunis ou durcis se remplacent pour quelques euros, mais un limiteur de rejet manquant gâche beaucoup d'eau.",
    },
    {
      titre: 'Le stockage depuis le dernier usage',
      texte:
        "Une membrane restée sèche ou stockée humide plusieurs mois sans protection peut être abîmée ou contaminée. Demandez comment l'appareil a été rangé ; dans le doute, comptez une membrane neuve.",
    },
    {
      titre: 'La résine, si elle est présente',
      texte:
        "Certains modèles ont une dernière cartouche de résine qui descend l'eau à 0 ppm, utile en récifal. Une résine qui a changé de couleur sur toute sa hauteur est épuisée et doit être remplacée.",
    },
  ],
  piecesUsure: [
    { piece: 'Préfiltres sédiments et charbon', duree: '6 à 12 mois', prix: '10 à 30 € le jeu' },
    { piece: 'Membrane', duree: '2 à 3 ans', prix: '25 à 60 €' },
    { piece: 'Résine (si présente)', duree: 'Quand elle a changé de couleur', prix: '10 à 25 €' },
    { piece: 'Joints et tuyaux', duree: 'Quand ils durcissent', prix: '5 à 15 €' },
  ],
  prix: {
    neuf: '70 à 250 €',
    occasion: '30 à 120 €',
    texte:
      "Comptez environ 70 à 150 € neuf pour un osmoseur de 50 à 75 GPD à 4 étages, et jusqu'à 250 € avec résine, testeur TDS intégré ou pompe de surpression. D'occasion, un appareil complet se trouve souvent entre 30 et 50 % du prix neuf ; ajoutez le prix d'un jeu de préfiltres. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Remplacez les préfiltres à sédiments et à charbon tous les 6 à 12 mois, selon la qualité de votre eau : le chlore qui passe un charbon épuisé abîme la membrane.",
    "Mesurez régulièrement l'eau produite avec un testeur TDS ; une valeur qui remonte nettement signale une membrane à changer.",
    "Après chaque changement de cartouche, laissez couler l'eau quelques minutes avant de l'utiliser et vérifiez l'absence de fuite.",
    "Stockez l'eau produite dans un bidon propre, fermé et à l'abri de la lumière ; ne la versez jamais pure dans un bac d'eau douce sans la reminéraliser.",
    "Réutilisez l'eau de rejet pour l'arrosage ou le ménage plutôt que de la perdre.",
  ],
  faq: [
    {
      question: 'Faut-il un osmoseur pour un aquarium d’eau douce ?',
      reponse:
        "Pas dans la plupart des cas : les poissons courants vivent très bien dans l'eau du robinet traitée avec un conditionneur. Il devient utile si votre eau est très dure ou chargée en nitrates, ou pour des crevettes Caridina et des poissons d'eau très douce.",
    },
    {
      question: 'Peut-on mettre de l’eau osmosée pure dans un aquarium ?',
      reponse:
        "Non. Sans minéraux, l'eau osmosée n'a plus de pouvoir tampon et le pH devient instable. On la reminéralise toujours : sel marin en récifal, sels de reminéralisation ou mélange avec l'eau du robinet en eau douce.",
    },
    {
      question: 'Combien d’eau consomme un osmoseur ?',
      reponse:
        "Selon les modèles et la pression, il rejette 2 à 4 litres à l'égout pour chaque litre d'eau pure produit. Un limiteur de rejet en bon état et une pression d'environ 3 bars limitent ce gaspillage.",
    },
    {
      question: 'Quand changer la membrane d’un osmoseur ?',
      reponse:
        "En général tous les 2 à 3 ans, ou dès que le testeur TDS montre une valeur qui remonte nettement malgré des préfiltres neufs.",
    },
    {
      question: "Comment installer et brancher un osmoseur pour aquarium ?",
      reponse:
        "Raccordez-le à l'arrivée d'eau froide avec la prise fournie, envoyez le tuyau de rejet vers une évacuation et l'eau produite vers un bidon propre. Laissez couler quelques minutes et vérifiez l'absence de fuite avant la première utilisation ; n'utilisez jamais d'eau chaude.",
    },
    {
      question: "Quand changer les cartouches d'un osmoseur d'aquarium ?",
      reponse:
        "Les préfiltres à sédiments et à charbon tous les 6 à 12 mois, selon la qualité de votre eau, et la membrane tous les 2 à 3 ans. Un testeur TDS indique quand la membrane faiblit.",
    },
    {
      question: "Un osmoseur avec pompe booster est-il utile pour un aquarium ?",
      reponse:
        "Oui si la pression de votre eau est faible, nettement sous les 3 bars conseillés : la production baisse et le rejet augmente. Avec une pression correcte, la pompe n'apporte presque rien.",
    },
    {
      question: "Quel osmoseur pour un aquarium récifal ?",
      reponse:
        "Un modèle de 50 à 75 GPD suffit presque toujours, de préférence avec une cartouche de résine en sortie pour descendre l'eau à 0 ppm. Contrôlez-la régulièrement avec un testeur TDS.",
    },
  ],
  liens: [
    { href: '/guides/osmoseur-aquarium-a-quoi-ca-sert', label: "L'osmoseur : à quoi sert une eau osmosée en aquarium ?" },
    { href: '/guides/difference-eau-osmosee-eau-robinet-aquarium', label: "Eau du robinet ou eau osmosée : ce qu'il faut savoir" },
    { href: '/materiel/osmolateur', label: "L'osmolateur : compenser l'évaporation automatiquement" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/osmoseur-aquarium-a-quoi-ca-sert.webp',
    aQuoi: {
      src: '/guides/sections/osmoseur-aquarium-a-quoi-ca-sert/1.webp',
      alt: "Eau du robinet poussée à travers une membrane qui retient minéraux et impuretés et laisse passer une eau presque pure",
    },
    entretien: {
      src: '/guides/sections/osmoseur-aquarium-a-quoi-ca-sert/4.webp',
      alt: "Eau osmosée qui doit être reminéralisée avant d'arriver dans l'aquarium, jamais utilisée directement",
    },
  },
};
