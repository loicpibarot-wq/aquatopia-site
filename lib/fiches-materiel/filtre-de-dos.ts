import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'filtre-de-dos',
  rubrique: 'Filtration',
  nom: 'Filtre de dos',
  titrePage: "Filtration de dos d'aquarium (bac tout-en-un) : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Filtration',
  description:
    "Filtration de dos d'aquarium (bac tout-en-un) : comment elle marche, quelles masses filtrantes et dans quel ordre, que vérifier d'occasion et prix constatés.",
  enBref:
    "Le filtre de dos est un compartiment caché derrière une fausse paroi, à l'arrière du bac : l'eau y passe par un peigne, traverse les masses filtrantes et revient par une petite pompe. On le trouve sur les bacs « tout-en-un », en eau douce comme en récifal, jusqu'à 150 à 200 litres environ. D'occasion, vérifiez surtout le collage des cloisons et la pompe de retour.",
  intro:
    "Le filtre de dos (ou filtration arrière) occupe une bande étroite à l'arrière de l'aquarium, séparée par une paroi noire ou opaque. L'eau entre par un peigne en surface, descend à travers plusieurs compartiments (mousses, ouate, masses biologiques, parfois un écumeur en eau de mer), puis une pompe la renvoie dans le bac. Il est le plus souvent intégré d'origine dans les bacs « tout-en-un », mais existe aussi en boîtier à coller ou à suspendre à l'arrière. Il ne faut pas le confondre avec le filtre en cascade, accroché sur le bord du bac.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: '30 à 200 L' },
    { label: 'Débit de retour', valeur: '4 à 6 × le volume / h' },
    { label: 'Visible dans le bac', valeur: 'Seulement la paroi' },
    { label: 'Entretien', valeur: 'Toutes les 2 à 6 semaines' },
    { label: 'Risque de fuite', valeur: 'Aucun hors du bac' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Filtrer l'eau (mousses, ouate, masses biologiques) sans aucun tuyau ni filtre visible dans le bac.",
    "Prélever l'eau en surface grâce au peigne, ce qui évacue le film gras et améliore les échanges avec l'air.",
    "Cacher le chauffage, et en eau de mer l'écumeur, l'osmolateur ou des sondes, comme une petite décantation intégrée.",
    "Éviter tout risque de fuite à l'extérieur : l'eau reste dans la cuve.",
  ],
  pourQui: {
    ideal:
      "Bacs « tout-en-un » de 30 à 200 litres, nano-récifal, bacs posés dans un salon où l'on veut un rendu épuré, et aquariophiles qui n'ont pas de place dans le meuble pour un filtre externe.",
    aEviter:
      "Très grands bacs ou bacs très chargés, où la place manque pour les masses filtrantes, et projets récifaux ambitieux de plus de 250 litres, mieux servis par une décantation sous le meuble.",
  },
  entetesTailles: ['Volume du bac', 'Débit de la pompe de retour'],
  tailles: [
    { volume: '30 L', debit: '120 à 180 l/h' },
    { volume: '60 L', debit: '240 à 360 l/h' },
    { volume: '100 L', debit: '400 à 600 l/h' },
    { volume: '150 L', debit: '600 à 900 l/h' },
    { volume: '200 L', debit: '800 à 1 200 l/h', remarque: 'en récifal, ajoutez des pompes de brassage' },
  ],
  remarqueTailles:
    "Ces débits valent pour l'eau douce et pour le retour d'un bac récifal. En eau de mer, la pompe de retour ne suffit pas à brasser le bac : on ajoute une ou deux pompes de brassage. Une pompe réglable permet d'adapter le débit au peigne et aux habitants.",
  verifierOccasion: [
    {
      titre: 'Le collage des cloisons',
      texte:
        "Regardez les joints de silicone de la paroi arrière et des cloisons internes : ils doivent être continus, sans décollement. Une cloison décollée ne fuit pas dehors, mais l'eau contourne alors les masses filtrantes.",
    },
    {
      titre: 'La pompe de retour',
      texte:
        "Faites-la tourner dans un seau d'eau : démarrage immédiat, sans claquement. Ouvrez-la pour voir le rotor, et demandez la référence : c'est la pièce la plus souvent à remplacer.",
    },
    {
      titre: 'Le peigne et les grilles',
      texte:
        "Le peigne de surverse et les grilles doivent être complets et propres : ils empêchent les poissons et les crevettes de tomber dans la filtration.",
    },
    {
      titre: 'Les paniers et le niveau minimum',
      texte:
        "Vérifiez que les paniers à masses sont fournis et que le compartiment de la pompe est assez profond. Demandez quel niveau baisse avec l'évaporation : la pompe ne doit jamais aspirer d'air.",
    },
    {
      titre: 'Le bruit de chute',
      texte:
        "Si vous pouvez voir le bac en eau, écoutez : un léger glouglou est normal, un bruit de cascade fort signale un niveau trop bas ou un réglage à revoir.",
    },
  ],
  piecesUsure: [
    { piece: 'Mousses et ouate', duree: 'Ouate : à chaque entretien ; mousses : 1 à 2 ans', prix: '5 à 15 €' },
    { piece: 'Pompe de retour', duree: '3 à 6 ans', prix: '20 à 60 €' },
    { piece: 'Rotor de la pompe', duree: '2 à 4 ans', prix: '8 à 20 €' },
  ],
  prix: {
    neuf: '30 à 150 €',
    occasion: '15 à 60 €',
    texte:
      "Comptez environ 30 à 150 € neuf pour un boîtier de dos à ajouter. Le plus souvent, il est vendu avec le bac : un aquarium « tout-en-un » coûte alors environ 150 à 600 € neuf selon le volume, et se trouve d'occasion autour de la moitié de ce prix. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez la pompe de retour avant toute intervention.",
    "Retirez la ouate fine et rincez les mousses dans un seau d'eau du bac, jamais sous le robinet.",
    "Ne touchez aux masses biologiques que si elles sont colmatées.",
    "Nettoyez le peigne et la pompe de retour quelques fois par an, quand le débit baisse.",
    "Surveillez le niveau d'eau dans le dernier compartiment : complétez l'évaporation avant que la pompe ne tourne à vide.",
  ],
  faq: [
    {
      question: 'Qu’est-ce qu’un filtre de dos ?',
      reponse:
        "C'est un compartiment de filtration placé derrière une fausse paroi à l'arrière du bac. L'eau y passe par un peigne et revient par une petite pompe : tout est caché, sans tuyau dans le meuble.",
    },
    {
      question: 'Filtre de dos ou filtre externe : lequel choisir ?',
      reponse:
        "Le filtre de dos est plus discret et ne risque pas de fuir hors du bac, mais il offre moins de place. Le filtre externe contient plus de masses filtrantes et convient mieux aux bacs chargés.",
    },
    {
      question: 'Un filtre de dos suffit-il en récifal ?',
      reponse:
        "Oui pour un nano ou un bac jusqu'à 150 à 200 litres, avec des pierres vivantes, un petit écumeur logé dans le compartiment et des pompes de brassage. Au-delà, une décantation sous le meuble est plus confortable.",
    },
    {
      question: "Quelle masse filtrante mettre dans la filtration de dos d'un aquarium, et dans quel ordre ?",
      reponse:
        "Dans le sens de l'eau : mousse et ouate juste après le peigne pour retenir les déchets, puis les masses biologiques, et la pompe de retour dans le dernier compartiment, souvent avec le chauffage. En eau de mer, le petit écumeur se place en général dans le premier compartiment.",
    },
    {
      question: "Comment nettoyer la filtration de dos d'un aquarium ?",
      reponse:
        "Toutes les 2 à 6 semaines, pompe débranchée, retirez la ouate fine et rincez les mousses dans un seau d'eau du bac. Laissez les masses biologiques tranquilles sauf si elles sont colmatées.",
    },
    {
      question: "Comment améliorer la filtration d'un aquarium tout équipé ?",
      reponse:
        "Remplacez peu à peu les cartouches d'origine par des mousses et des masses biologiques en vrac, qui se rincent au lieu de se jeter. Changez un seul élément à la fois, à quelques semaines d'écart, pour ne pas perdre les bactéries.",
    },
    {
      question: "Le niveau baisse dans la filtration de dos de mon aquarium : est-ce grave ?",
      reponse:
        "C'est l'évaporation, qui se voit surtout dans le dernier compartiment. Complétez avant que la pompe n'aspire de l'air : elle deviendrait bruyante et pourrait s'abîmer.",
    },
  ],
  liens: [
    { href: '/guides/choisir-filtration-aquarium', label: 'Filtre interne, externe ou à décantation : lequel choisir ?' },
    { href: '/guides/sump-aquarium-recifal-installation', label: 'Le sump (cuve technique) en aquarium récifal' },
    { href: '/materiel/filtre-externe', label: "Filtre externe : bien le choisir, neuf ou d'occasion" },
  ],
  offresNeuf: [],
  images: { couverture: '/materiel/filtre-de-dos.svg' },
};
