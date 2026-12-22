import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'ecumeur',
  rubrique: 'Eau de mer',
  nom: 'Écumeur',
  titrePage: "Écumeur pour aquarium récifal (eau de mer) : bien le choisir, neuf ou d'occasion",
  eyebrow: 'Eau de mer',
  description:
    "Écumeur d'aquarium récifal : à quoi il sert, quelle taille selon le volume, ce qu'il faut vérifier pour l'acheter d'occasion, pièces d'usure et prix constatés.",
  enBref:
    "L'écumeur retire les déchets organiques dissous de l'eau de mer avant qu'ils ne se transforment en nitrates et phosphates. Choisissez un modèle annoncé pour 1,5 à 2 fois le volume réel de votre bac. D'occasion, c'est souvent une très bonne affaire : vérifiez surtout la pompe, son rotor et l'état du corps.",
  intro:
    "L'écumeur est une colonne dans laquelle une pompe mélange l'eau du bac à une grande quantité de fines bulles d'air. Les déchets organiques (restes de nourriture, mucus, excréments dissous) s'accrochent aux bulles, montent en mousse dans le col et tombent dans un godet que l'on vide. C'est la pièce maîtresse de la filtration d'un bac récifal, avec les pierres vivantes. Il se place le plus souvent dans la décantation (sump), parfois suspendu à l'arrière du bac. Il dure de nombreuses années et se revend bien quand le propriétaire change de bac.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Eau de mer uniquement' },
    { label: 'Taille à viser', valeur: '1,5 à 2 × le volume du bac' },
    { label: 'Godet', valeur: 'À vider chaque semaine' },
    { label: 'Pompe', valeur: 'À détartrer tous les 3 à 6 mois' },
    { label: 'Durée de vie', valeur: '10 ans et plus' },
    { label: 'Réglage', valeur: 'Quelques jours après la mise en route' },
  ],
  aQuoiCaSert: [
    "Retirer les déchets organiques dissous avant qu'ils ne se décomposent en nitrates et phosphates.",
    "Limiter les algues indésirables et les cyanobactéries, qui se nourrissent de ces déchets.",
    "Oxygéner l'eau grâce au très grand volume d'air qui la traverse.",
    "Éclaircir l'eau, qui perd sa teinte jaunâtre.",
  ],
  pourQui: {
    ideal:
      "Les bacs récifaux et marins à partir de 100 litres environ, surtout s'ils comptent beaucoup de poissons ou si l'on nourrit beaucoup les coraux.",
    aEviter:
      "Les bacs d'eau douce, où il ne fonctionne pas. Pour un nano récifal de moins de 60 litres peu peuplé, des changements d'eau réguliers peuvent suffire.",
  },
  tailles: [
    { volume: '60 L', debit: 'Écumeur prévu pour 90 à 120 L', remarque: 'souvent un modèle suspendu' },
    { volume: '100 L', debit: 'Écumeur prévu pour 150 à 200 L' },
    { volume: '200 L', debit: 'Écumeur prévu pour 300 à 400 L' },
    { volume: '300 L', debit: 'Écumeur prévu pour 450 à 600 L' },
    { volume: '500 L', debit: 'Écumeur prévu pour 750 à 1 000 L' },
  ],
  entetesTailles: ['Volume du bac', 'Taille à viser'],
  remarqueTailles:
    "Les volumes annoncés par les fabricants sont souvent optimistes et supposent un bac peu peuplé. Visez 1,5 fois votre volume pour un bac calme, 2 fois s'il est très peuplé ou si vous nourrissez beaucoup. Vérifiez aussi la hauteur d'eau demandée et l'encombrement : l'écumeur doit tenir dans le compartiment de votre décantation, couvercle compris.",
  verifierOccasion: [
    {
      titre: 'La pompe et son rotor',
      texte:
        "Demandez à la voir tourner dans un seau d'eau : elle doit démarrer seule, sans grincement. Démontez le rotor (souvent à aiguilles ou à picots) : les aiguilles doivent être entières et l'axe sans fissure. Un rotor neuf coûte cher, c'est le premier point à vérifier.",
    },
    {
      titre: 'Le corps et le col',
      texte:
        "Le tube doit être sans fêlure, ni trace de choc, notamment autour des collages. Des dépôts bruns ou du calcaire se nettoient au vinaigre ; une fissure, non.",
    },
    {
      titre: 'L’arrivée d’air et le silencieux',
      texte:
        "Le petit tuyau qui aspire l'air doit être souple et non bouché, avec son silencieux. Un tuyau colmaté par le calcaire fait chuter la production de bulles et donc l'efficacité.",
    },
    {
      titre: 'Le réglage du niveau',
      texte:
        "La vanne ou la molette de sortie qui règle la hauteur d'eau dans l'écumeur doit tourner librement. Si elle est grippée, l'écumeur sera difficile à régler.",
    },
    {
      titre: 'La taille réelle et la hauteur d’eau',
      texte:
        "Demandez la référence exacte, l'encombrement au sol et la hauteur d'eau conseillée. Un écumeur trop haut pour votre meuble ou trop large pour votre décantation n'est pas une affaire.",
    },
    {
      titre: 'La pompe d’origine',
      texte:
        "Assurez-vous que l'écumeur est vendu avec sa propre pompe et son alimentation. Sans elle, il ne fonctionnera pas correctement avec une pompe quelconque.",
    },
  ],
  piecesUsure: [
    { piece: 'Rotor de pompe', duree: '3 à 5 ans', prix: '20 à 60 €' },
    { piece: 'Pompe complète', duree: '5 à 8 ans', prix: '60 à 200 €' },
    { piece: 'Tuyau d’air et silencieux', duree: 'Quand ils sont colmatés', prix: '5 à 15 €' },
    { piece: 'Joints du godet', duree: 'Quand ils durcissent', prix: '5 à 10 €' },
  ],
  prix: {
    neuf: '80 à 600 €',
    occasion: '40 à 300 €',
    texte:
      "Comptez 80 à 150 € neuf pour un petit écumeur suspendu ou interne, 150 à 350 € pour un écumeur de décantation adapté à un bac de 200 à 300 litres, et davantage pour les grands bacs. D'occasion, un écumeur complet avec sa pompe se trouve souvent entre 40 et 60 % du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Videz et rincez le godet chaque semaine, et essuyez l'intérieur du col : un col gras écume beaucoup moins.",
    "Tous les 3 à 6 mois, débranchez la pompe et faites-la tremper dans de l'eau vinaigrée pour dissoudre le calcaire, puis rincez bien.",
    "Vérifiez que l'arrivée d'air n'est pas colmatée ; nettoyez le silencieux si besoin.",
    "Après un nettoyage ou un ajout de produit, laissez à l'écumeur quelques heures à quelques jours pour retrouver son rythme avant de toucher aux réglages.",
  ],
  faq: [
    {
      question: 'Un écumeur est-il obligatoire en récifal ?',
      reponse:
        "Il est fortement conseillé à partir d'une centaine de litres. Pour un nano peu peuplé, des changements d'eau fréquents peuvent suffire, mais l'écumeur reste le moyen le plus efficace de garder une eau propre.",
    },
    {
      question: 'Quelle taille d’écumeur pour mon aquarium ?',
      reponse:
        "Choisissez un modèle annoncé pour 1,5 à 2 fois le volume réel du bac : environ 300 à 400 litres pour un bac de 200 litres. Il vaut mieux un peu trop grand que trop juste.",
    },
    {
      question: 'Pourquoi mon écumeur ne fait plus de mousse ?',
      reponse:
        "Souvent après un nettoyage, un ajout de produit ou de nourriture grasse : c'est passager. Si cela dure, vérifiez l'arrivée d'air, le calcaire sur la pompe et la hauteur d'eau dans le compartiment.",
    },
    {
      question: 'Peut-on utiliser un écumeur en eau douce ?',
      reponse:
        "Non : en eau douce, les bulles ne forment pas de mousse stable et l'écumeur ne retire presque rien. La filtration et les changements d'eau font ce travail.",
    },
    {
      question: "Comment régler un écumeur d'aquarium récifal ?",
      reponse:
        "Après la mise en route, laissez-le se roder quelques jours, puis réglez la hauteur d'eau avec la vanne de sortie : la mousse doit monter doucement dans le col. Une écume très claire et abondante signale un réglage trop haut ; aucune écume, un réglage trop bas.",
    },
    {
      question: "Écumeur de décantation ou suspendu pour un aquarium d'eau de mer ?",
      reponse:
        "L'écumeur de décantation, posé dans le sump, est le plus courant et le plus efficace. Le modèle suspendu à l'arrière du bac convient aux petits bacs sans décantation.",
    },
    {
      question: "Mon écumeur d'aquarium déborde, que faire ?",
      reponse:
        "Cela arrive souvent après un ajout de produit, de nourriture ou un nettoyage. Baissez la hauteur d'eau, videz le godet et laissez l'écumeur retrouver son rythme quelques heures avant de régler à nouveau.",
    },
    {
      question: "Écumeur de surface (skimmer) d'aquarium : à quoi ça sert ?",
      reponse:
        "C'est un autre appareil : une petite crépine flottante qui aspire le film gras de la surface, utile aussi en eau douce. Il ne remplace pas l'écumeur à bulles d'un bac récifal.",
    },
  ],
  liens: [
    { href: '/guides/materiel-recifal-ecumeur-osmolateur-brassage', label: 'Écumeur, osmolateur, brassage : le matériel récifal expliqué' },
    { href: '/guides/sump-aquarium-recifal-installation', label: 'Le sump (cuve technique) en aquarium récifal' },
    { href: '/materiel/decantation-sump', label: 'Décantation (sump) : bien la choisir' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/ecumeur.svg',
    aQuoi: {
      src: '/guides/sections/materiel-recifal-ecumeur-osmolateur-brassage/4.webp',
      alt: "Écumeur et brassage légèrement surdimensionnés par rapport au volume du bac",
    },
  },
};
