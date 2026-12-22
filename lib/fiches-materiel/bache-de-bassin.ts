import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'bache-de-bassin',
  rubrique: 'Bassin',
  nom: 'Bâche de bassin',
  article: 'une',
  titrePage: "Bâche de bassin : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Bassin',
  description:
    "Bâche de bassin EPDM ou PVC : calculer ses dimensions, quelle épaisseur choisir, que vérifier pour l'acheter d'occasion, réparations et prix au mètre carré.",
  enBref:
    "La bâche rend le bassin étanche et permet toutes les formes. Pour la dimensionner, ajoutez deux fois la profondeur et environ 1 mètre de marge à la longueur comme à la largeur. D'occasion, dépliez-la entièrement et inspectez-la à contre-jour : un seul trou suffit à vider un bassin.",
  intro:
    "La bâche souple est la solution la plus répandue pour créer un bassin : on creuse la forme voulue avec ses paliers, on pose un feutre de protection, puis la bâche, que l'on cale sous les pierres de bordure. Deux matières dominent : l'EPDM, un caoutchouc synthétique très souple et durable, et le PVC, moins cher mais qui durcit avec le temps. Bien posée et protégée du soleil sur les bords, une bonne bâche dure plusieurs dizaines d'années.",
  tuiles: [
    { label: 'Dimension', valeur: 'L + 2 × profondeur + 1 m' },
    { label: 'Épaisseur', valeur: '1 mm (EPDM) ou 0,5 à 1 mm (PVC)' },
    { label: 'Durée de vie EPDM', valeur: '20 à 30 ans et plus' },
    { label: 'Durée de vie PVC', valeur: '10 à 15 ans' },
    { label: 'Indispensable dessous', valeur: 'Feutre géotextile' },
    { label: 'Difficulté', valeur: 'Moyenne' },
  ],
  aQuoiCaSert: [
    "Rendre étanche un bassin creusé, quelle que soit sa forme et le nombre de paliers.",
    "Créer des zones de profondeurs différentes : berges pour les plantes, palier pour les nénuphars, fosse pour l'hiver des poissons.",
    "Agrandir ou modifier un bassin plus facilement qu'avec une coque préformée ou du béton.",
    "Habiller un ruisseau ou une cascade, avec des chutes de la même bâche.",
  ],
  pourQui: {
    ideal:
      "Les bassins de jardin de toutes tailles, les formes libres et les bassins profonds pour poissons rouges ou koï. Pour un premier bassin, c'est le meilleur compromis entre budget, durée de vie et liberté de forme.",
    aEviter:
      "Les terrains très caillouteux sans feutre de protection, les zones fréquentées par de grands chiens qui grattent, et les tout petits bassins, où une coque préformée est plus simple.",
  },
  tailles: [
    { volume: '2 × 1,5 m, 60 cm de profondeur', debit: '4,5 × 4 m' },
    { volume: '3 × 2 m, 80 cm de profondeur', debit: '6 × 5 m' },
    { volume: '4 × 3 m, 1 m de profondeur', debit: '7 × 6 m' },
    { volume: '6 × 4 m, 1,30 m de profondeur', debit: '10 × 8 m', remarque: 'bassin à koï' },
  ],
  entetesTailles: ['Bassin (longueur × largeur, profondeur)', 'Bâche à prévoir'],
  titreTailles: 'Quelle taille de bâche ?',
  remarqueTailles:
    "Le calcul : longueur de la bâche = longueur du bassin + 2 × profondeur maximale + 1 m de marge (50 cm de chaque côté) ; même calcul pour la largeur. Mesurez au plus large et au plus profond. Prévoyez un feutre géotextile de la même taille.",
  verifierOccasion: [
    {
      titre: 'Dépliez-la entièrement',
      texte:
        "Sur une pelouse ou un sol propre, jamais pliée en boule. Mesurez-la vous-même : une bâche découpée ou rétrécie ne correspond plus à l'annonce.",
    },
    {
      titre: 'Cherchez les trous',
      texte:
        "Inspectez-la à contre-jour, ou soulevez-la par zones face au soleil : le moindre point lumineux est un trou. Repérez aussi les rustines déjà posées et vérifiez qu'elles tiennent.",
    },
    {
      titre: 'La souplesse',
      texte:
        "Pliez fortement un coin. L'EPDM doit rester souple comme du caoutchouc ; un PVC qui craquelle, blanchit au pli ou casse est trop vieux pour être reposé.",
    },
    {
      titre: 'La matière et l’épaisseur',
      texte:
        "L'EPDM est noir mat, épais et lourd ; le PVC est plus brillant et plus raide. Demandez l'épaisseur : moins de 0,5 mm est trop fragile pour un bassin avec poissons.",
    },
    {
      titre: 'Son histoire',
      texte:
        "Demandez depuis quand elle est sortie de l'eau et comment elle a été stockée. Une bâche restée des mois au soleil, pliée, ou en contact avec des produits (fioul, traitements du bois) est à éviter.",
    },
  ],
  piecesUsure: [
    { piece: 'Bords exposés au soleil', duree: 'Protégés par des pierres : très longtemps', prix: 'Pierres ou galets de bordure' },
    { piece: 'Kit de réparation (rustine et colle)', duree: 'En cas de trou', prix: '10 à 25 €' },
    { piece: 'Feutre géotextile', duree: 'Aussi longtemps que la bâche', prix: '1 à 3 € / m²' },
  ],
  prix: {
    neuf: '3 à 15 € / m²',
    occasion: '1 à 5 € / m²',
    texte:
      "Comptez environ 3 à 6 € le mètre carré pour du PVC de 0,5 à 1 mm, et 7 à 15 € pour de l'EPDM de 1 mm. Pour un bassin de 3 × 2 m, la bâche de 6 × 5 m coûte ainsi environ 100 à 450 €, plus le feutre. D'occasion, une bâche saine se négocie souvent à moins de la moitié du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Retirez les pierres, racines et cailloux du trou, puis posez une couche de sable et le feutre géotextile avant la bâche.",
    "Déployez-la par une journée chaude : elle est plus souple et épouse mieux la forme. Remplissez progressivement en lissant les plis.",
    "Ne découpez le surplus qu'une fois le bassin plein et tassé, puis cachez les bords sous des pierres ou de la terre : le soleil est son principal ennemi.",
    "Chaque printemps, vérifiez le niveau d'eau : une baisse rapide hors forte chaleur peut signaler une fuite, souvent sur un bord affaissé.",
  ],
  faq: [
    {
      question: 'Comment calculer la taille d’une bâche de bassin ?',
      reponse:
        "Longueur de la bâche = longueur du bassin + 2 × profondeur maximale + 1 m de marge. Faites le même calcul pour la largeur. Pour un bassin de 3 × 2 m et 80 cm de profondeur : environ 6 × 5 m.",
    },
    {
      question: 'Bâche EPDM ou PVC : laquelle choisir ?',
      reponse:
        "L'EPDM est plus cher, mais plus souple, plus facile à poser et beaucoup plus durable. Le PVC convient à un petit budget ou à un bassin provisoire. Pour des poissons ou des koï, l'EPDM est le choix le plus sûr.",
    },
    {
      question: 'Comment réparer une bâche de bassin percée ?',
      reponse:
        "Baissez le niveau sous le trou, nettoyez et séchez la zone, puis collez une rustine du même matériau avec la colle adaptée (EPDM ou PVC). Laissez sécher selon la notice avant de remplir.",
    },
    {
      question: 'La bâche est-elle sans danger pour les poissons ?',
      reponse:
        "Oui, si elle est vendue pour les bassins. Évitez les bâches de chantier ou de toiture, qui peuvent contenir des produits toxiques pour les poissons et les plantes.",
    },
    {
      question: "Quelle épaisseur pour une bâche de bassin ?",
      reponse:
        "Environ 1 mm pour l'EPDM, et 0,5 à 1 mm pour le PVC. En dessous de 0,5 mm, elle est trop fragile pour un bassin avec poissons ; sur un terrain caillouteux, préférez 1 mm avec un feutre dessous.",
    },
    {
      question: "Comment poser une bâche de bassin ?",
      reponse:
        "Retirez cailloux et racines, posez du sable puis le feutre géotextile, et déployez la bâche par temps chaud. Remplissez progressivement en lissant les plis, puis découpez le surplus une fois le bassin plein.",
    },
    {
      question: "Comment cacher les bords d'une bâche de bassin ?",
      reponse:
        "Recouvrez-les de pierres plates qui débordent légèrement sur l'eau, de galets ou de terre plantée. Cela protège aussi la bâche du soleil, son principal ennemi.",
    },
    {
      question: "Bâche de bassin : côté brillant ou côté mat vers le haut ?",
      reponse:
        "Suivez d'abord l'indication du fabricant, s'il en donne une. Sur la plupart des bâches, les deux faces résistent de la même façon : le choix est surtout une question d'aspect.",
    },
  ],
  liens: [
    { href: '/guides/demarrer-bassin-jardin', label: 'Bien démarrer un bassin de jardin' },
    { href: '/guides/bassin-koi-volume-filtration-entretien', label: 'Bassin à koï : volume, profondeur, filtration et entretien' },
    { href: '/materiel/pompe-de-bassin', label: 'Pompe de bassin : bien la choisir' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/bache-de-bassin.svg',
  },
};
