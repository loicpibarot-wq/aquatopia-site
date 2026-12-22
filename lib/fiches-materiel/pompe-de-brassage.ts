import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'pompe-de-brassage',
  rubrique: 'Air et brassage',
  nom: 'Pompe de brassage',
  article: 'une',
  titrePage: "Pompe de brassage d'aquarium : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Air et brassage',
  description:
    "Pompe de brassage d'aquarium : à quoi elle sert en récifal et en eau douce, quel débit viser, ce qu'il faut vérifier pour l'acheter d'occasion et prix.",
  enBref:
    "La pompe de brassage crée du courant dans le bac. En récifal, visez 20 à 40 fois le volume par heure (plus pour les SPS) ; en eau douce, elle sert surtout aux bacs de rivière et aux grands bacs. D'occasion, vérifiez l'hélice, l'axe, la force de l'aimant de fixation et que le contrôleur est fourni.",
  intro:
    "Une pompe de brassage est un moteur à hélice que l'on fixe à l'intérieur du bac, le plus souvent par un support aimanté posé de part et d'autre de la vitre. Contrairement à la pompe d'un filtre, elle ne filtre rien : elle déplace un gros volume d'eau pour éviter les zones mortes, apporter la nourriture aux coraux et maintenir les déchets en suspension jusqu'à la filtration. Les modèles pilotables, avec contrôleur, alternent les courants et imitent le ressac. Robustes et peu sensibles à l'usure, elles s'achètent bien d'occasion.",
  tuiles: [
    { label: 'Surtout pour', valeur: 'Récifal, bacs de rivière' },
    { label: 'Débit en récifal', valeur: '20 à 40 × le volume / h' },
    { label: 'Nombre de pompes', valeur: '2 dès 100 L en récifal' },
    { label: 'Fixation', valeur: 'Support aimanté' },
    { label: 'Détartrage', valeur: 'Tous les 2 à 3 mois' },
    { label: 'Durée de vie', valeur: '5 à 10 ans' },
  ],
  aQuoiCaSert: [
    "Supprimer les zones mortes où les déchets s'accumulent et où les algues s'installent.",
    "Apporter nourriture et oxygène aux coraux, et les débarrasser de leurs déchets : un corail bien brassé se porte et se colore mieux.",
    "Garder les particules en suspension pour que l'écumeur ou le filtre les capte.",
    "Recréer le courant fort dont ont besoin les poissons de rivière (loches, garras, certains danios).",
    "Agiter la surface pour favoriser les échanges d'oxygène.",
  ],
  pourQui: {
    ideal:
      "Tous les bacs récifaux et marins, les bacs biotopes de rivière avec des poissons de courant, et les grands bacs d'eau douce (plus de 300 litres) où le filtre seul laisse des zones mortes.",
    aEviter:
      "Les bacs plantés calmes, les Betta, les scalaires, les discus et les alevins, qui préfèrent une eau tranquille. Dans un bac d'eau douce classique, le rejet du filtre suffit généralement.",
  },
  tailles: [
    { volume: '100 L (récifal)', debit: '2 000 à 4 000 l/h', remarque: 'en deux pompes' },
    { volume: '200 L (récifal)', debit: '4 000 à 8 000 l/h' },
    { volume: '300 L (récifal)', debit: '6 000 à 12 000 l/h' },
    { volume: '500 L (récifal)', debit: '10 000 à 20 000 l/h', remarque: 'en deux à quatre pompes' },
    { volume: "200 L (eau douce, rivière)", debit: '2 000 à 4 000 l/h', remarque: 'filtre compris' },
  ],
  remarqueTailles:
    "Ces chiffres correspondent à un bac récifal mixte (20 à 40 fois le volume par heure). Comptez moins pour des coraux mous, nettement plus pour des SPS. En eau douce, un bac de rivière vise 10 à 20 fois le volume, filtre compris. Répartissez toujours le débit sur plusieurs pompes plutôt qu'une seule très puissante.",
  verifierOccasion: [
    {
      titre: 'L’hélice et l’axe',
      texte:
        "Démontez la cage avant : l'hélice doit être entière, sans pale cassée, et tourner librement à la main. L'axe (souvent en céramique) ne doit être ni fendu ni rayé. Une pompe qui claque ou vibre a souvent un axe ou un palier usé.",
    },
    {
      titre: 'L’aimant de fixation',
      texte:
        "Le support aimanté doit être prévu pour l'épaisseur de votre vitre. Trop faible, la pompe tombe ; trop fort sur une vitre fine, il peut la marquer. Vérifiez aussi que les patins en caoutchouc sont présents, pour ne pas rayer le verre.",
    },
    {
      titre: 'Le contrôleur et l’alimentation',
      texte:
        "Les pompes pilotables ne fonctionnent qu'avec leur alimentation et leur contrôleur d'origine. Demandez à voir les différents modes (courant constant, alterné, vagues) fonctionner.",
    },
    {
      titre: 'Le câble et l’étanchéité',
      texte:
        "Le câble ne doit présenter ni coupure, ni gaine fendue, notamment à l'entrée du moteur. Au moindre doute sur l'isolation, ne prenez pas le risque : l'eau et l'électricité ne font pas bon ménage.",
    },
    {
      titre: 'Le calcaire et le bruit',
      texte:
        "Un dépôt blanc se nettoie au vinaigre, ce n'est pas grave. En revanche, une pompe qui reste bruyante une fois propre et immergée a un problème mécanique.",
    },
  ],
  piecesUsure: [
    { piece: 'Hélice ou rotor avec axe', duree: '3 à 5 ans', prix: '10 à 40 €' },
    { piece: 'Support aimanté et patins', duree: 'Quand ils sont abîmés', prix: '5 à 25 €' },
    { piece: 'Alimentation ou contrôleur', duree: 'En cas de panne', prix: '20 à 80 €' },
  ],
  prix: {
    neuf: '20 à 400 €',
    occasion: '10 à 200 €',
    texte:
      "Comptez 20 à 60 € neuf pour une pompe de brassage simple à débit fixe, et 80 à 400 € pour une pompe pilotable avec contrôleur. D'occasion, les pompes pilotables complètes se trouvent souvent entre 40 et 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez toujours la pompe avant de la sortir de l'eau ou de la démonter.",
    "Tous les 2 à 3 mois, démontez la cage et l'hélice et faites-les tremper dans de l'eau vinaigrée pour dissoudre le calcaire, puis rincez bien.",
    "Vérifiez l'état de l'axe et des patins de l'aimant à chaque nettoyage.",
    "Formez une boucle d'égouttement sur le câble et branchez la pompe sur une prise protégée par un disjoncteur différentiel.",
  ],
  faq: [
    {
      question: 'Quel brassage pour un aquarium récifal ?',
      reponse:
        "Visez 20 à 40 fois le volume du bac par heure pour un bac mixte, davantage pour des SPS, moins pour des coraux mous. Pour un bac de 200 litres, cela fait 4 000 à 8 000 l/h, répartis sur deux pompes.",
    },
    {
      question: 'Faut-il une pompe de brassage en eau douce ?',
      reponse:
        "Pas dans la plupart des bacs : le rejet du filtre suffit. Elle devient utile dans un bac de rivière avec des poissons de courant, ou dans un grand bac où l'eau stagne dans certains coins.",
    },
    {
      question: 'Où placer une pompe de brassage ?',
      reponse:
        "En haut du bac, orientée vers la vitre opposée ou le long de la surface, plutôt que directement sur les coraux. Avec deux pompes, placez-les de part et d'autre pour croiser les courants.",
    },
    {
      question: 'Une ou deux pompes de brassage ?',
      reponse:
        "Deux pompes moyennes valent mieux qu'une seule puissante : le courant est mieux réparti, et si l'une tombe en panne, l'autre continue de brasser.",
    },
    {
      question: "Quelle pompe de brassage pour un nano aquarium récifal ?",
      reponse:
        "Une petite pompe réglable suffit souvent : pour un nano de 60 litres, visez 1 200 à 2 400 l/h, soit 20 à 40 fois le volume. Le réglage permet d'éviter un courant trop fort sur les coraux dans un petit volume.",
    },
    {
      question: "Quelle pompe de brassage pour un aquarium de cichlidés ?",
      reponse:
        "Dans un grand bac de cichlidés africains, une pompe modérée évite les zones mortes où les déchets s'accumulent. Les scalaires et les discus préfèrent en revanche une eau calme : le rejet du filtre leur suffit.",
    },
    {
      question: "Une pompe de brassage d'aquarium fait-elle du bruit ?",
      reponse:
        "Presque pas une fois immergée. Un bourdonnement vient souvent de l'aimant qui vibre contre la vitre (patins absents ou usés) ou du calcaire sur l'hélice et l'axe.",
    },
  ],
  liens: [
    { href: '/guides/materiel-recifal-ecumeur-osmolateur-brassage', label: 'Écumeur, osmolateur, brassage : le matériel récifal expliqué' },
    { href: '/guides/coraux-mous-lps-sps-differences', label: 'Coraux mous, LPS, SPS : quelles différences ?' },
    { href: '/guides/aquarium-biotope-reproduire-milieu-naturel', label: 'Créer un aquarium biotope qui reproduit un milieu naturel' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/pompe-de-brassage.svg',
  },
};
