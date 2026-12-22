import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'aspirateur-de-sol',
  rubrique: 'Entretien',
  nom: 'Aspirateur de sol',
  eyebrow: 'Entretien',
  description:
    "Aspirateur de sol (siphon à cloche) d'aquarium : lequel choisir selon le sol et le volume, que vérifier pour l'acheter d'occasion, entretien et prix constatés.",
  enBref:
    "L'aspirateur de sol, ou siphon à cloche, aspire les déchets du fond tout en vidant l'eau pour le changement hebdomadaire. Un siphon manuel suffit jusqu'à 200 litres environ ; au-delà, un modèle raccordé au robinet évite les seaux. D'occasion, vérifiez surtout que le tuyau est souple, sans fissure, et que la poire d'amorçage fonctionne.",
  intro:
    "L'aspirateur de sol est l'outil du changement d'eau : une cloche rigide que l'on promène sur le sable ou le gravier, reliée à un tuyau qui descend vers un seau. Le courant soulève les débris légers (restes de nourriture, excréments, feuilles mortes) sans emporter les grains du sol. C'est un petit matériel peu coûteux, mais c'est lui qui rend l'entretien rapide ou pénible : un tuyau trop fin ou trop court double le temps passé.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: 'Tous, dès 20 L' },
    { label: 'Usage', valeur: 'À chaque changement d’eau' },
    { label: 'Eau changée', valeur: '10 à 20 % par semaine' },
    { label: 'Durée de vie', valeur: '5 ans et plus' },
    { label: 'Électricité', valeur: 'Aucune (manuel)' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Retirer les déchets qui s'accumulent dans le sol avant qu'ils ne se décomposent et ne fassent monter les nitrates.",
    "Vider l'eau du changement hebdomadaire en même temps : deux tâches en une seule opération.",
    "Nettoyer le fond par zones, sans retourner tout le sol ni déranger les racines des plantes.",
    "Aspirer ponctuellement un dépôt localisé : nourriture tombée derrière le décor, algues décollées, cadavre d'escargot.",
  ],
  pourQui: {
    ideal:
      "Tous les aquariums avec du sable ou du gravier, et en particulier les bacs peuplés de poissons de fond (corydoras, loches) qui ont besoin d'un sol propre.",
    aEviter:
      "Les bacs plantés sur sol nutritif, que l'on ne siphonne qu'en surface pour ne pas libérer les engrais, et les récifaux sur sable vivant épais, où l'on siphonne peu et avec précaution.",
  },
  tailles: [
    { volume: 'Jusqu’à 60 L', debit: 'Petite cloche, tuyau de 12 mm' },
    { volume: '60 à 150 L', debit: 'Cloche moyenne, tuyau de 16 mm' },
    { volume: '150 à 300 L', debit: 'Grande cloche, tuyau de 20 à 25 mm' },
    { volume: 'Plus de 300 L', debit: 'Modèle raccordé au robinet', remarque: 'ou pompe de vidange' },
  ],
  entetesTailles: ['Volume du bac', 'Siphon conseillé'],
  titreTailles: 'Quel siphon choisir ?',
  remarqueTailles:
    "Un tuyau trop gros dans un petit bac vide l'eau avant que vous ayez fini le sol. Pour des crevettes ou des alevins, posez une mousse ou un filet sur l'entrée de la cloche. Prévoyez un tuyau assez long pour atteindre le seau ou l'évacuation sans le tendre.",
  verifierOccasion: [
    {
      titre: 'Le tuyau',
      texte:
        "Pliez-le légèrement sur toute sa longueur : il doit rester souple, sans fissure ni zone durcie. Un tuyau jauni et cassant finit par fuir, mais il se remplace pour quelques euros.",
    },
    {
      titre: 'La cloche',
      texte:
        "Elle ne doit être ni fendue ni ébréchée sur le bord. Une petite grille à l'entrée est un plus : elle évite d'aspirer les graviers ou un petit poisson.",
    },
    {
      titre: 'La poire ou la pompe d’amorçage',
      texte:
        "Pressez-la plusieurs fois : elle doit reprendre sa forme seule et le clapet doit tenir. Une poire percée ne permet plus d'amorcer sans aspirer à la bouche.",
    },
    {
      titre: 'Le robinet de débit',
      texte:
        "S'il y en a un, il doit tourner sans forcer et couper vraiment l'écoulement. C'est très pratique pour faire une pause sans désamorcer.",
    },
    {
      titre: 'Le modèle raccordé au robinet',
      texte:
        "Vérifiez le raccord de robinet (filetage, joint) et le venturi. Demandez si votre type de robinet est compatible : sans le bon adaptateur, il ne sert à rien.",
    },
    {
      titre: 'L’hygiène',
      texte:
        "Rincez-le longuement à l'eau très chaude, sans savon ni produit, avant de l'utiliser : un matériel qui vient d'un autre bac peut transporter des parasites.",
    },
  ],
  piecesUsure: [
    { piece: 'Tuyau souple', duree: '3 à 5 ans', prix: '3 à 15 €' },
    { piece: 'Poire d’amorçage', duree: '2 à 5 ans', prix: '5 à 10 €' },
    { piece: 'Grille ou mousse de cloche', duree: 'Quand elle se déchire', prix: '2 à 5 €' },
    { piece: 'Piles (modèle électrique)', duree: 'Quelques mois', prix: '5 à 10 €' },
  ],
  prix: {
    neuf: '8 à 80 €',
    occasion: '3 à 30 €',
    texte:
      "Un siphon manuel à cloche avec poire coûte 8 à 30 € neuf, un aspirateur électrique à piles 25 à 60 €, et un système raccordé au robinet 30 à 80 €. D'occasion, on le trouve souvent dans les lots avec un aquarium, pour quelques euros. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Après chaque usage, rincez la cloche et le tuyau à l'eau claire, sans savon.",
    "Laissez le tuyau sécher, déroulé ou suspendu, pour éviter les dépôts et les mauvaises odeurs.",
    "Rangez-le avec le seau réservé à l'aquarium, jamais avec le matériel de ménage.",
    "Si plusieurs bacs partagent le même siphon, rincez-le à l'eau très chaude entre deux bacs.",
  ],
  faq: [
    {
      question: 'Comment amorcer un siphon d’aquarium sans aspirer avec la bouche ?',
      reponse:
        "Utilisez la poire d'amorçage, ou plongez entièrement la cloche dans le bac puis secouez-la de haut en bas : l'eau monte dans le tuyau. Il suffit ensuite de placer l'extrémité dans un seau plus bas que l'aquarium.",
    },
    {
      question: 'Faut-il siphonner tout le sol à chaque changement d’eau ?',
      reponse:
        "Non. Siphonnez une partie du fond à chaque fois, par zones, pour préserver les bactéries utiles. En un mois, tout le sol aura été nettoyé.",
    },
    {
      question: 'Peut-on siphonner un sable fin ?',
      reponse:
        "Oui, en passant la cloche juste au-dessus du sable sans l'enfoncer : le courant soulève les déchets, et les grains retombent. Pincez le tuyau si le sable commence à monter.",
    },
    {
      question: 'Un aspirateur électrique est-il mieux qu’un siphon ?',
      reponse:
        "Il nettoie sans vider l'eau, ce qui convient aux petits bacs ou aux retouches. Pour le changement d'eau hebdomadaire, le siphon classique reste plus simple et plus efficace.",
    },
    {
      question: "Tous les combien siphonner un aquarium ?",
      reponse:
        "À chaque changement d'eau, en général une fois par semaine, en retirant 10 à 20 % de l'eau. Siphonnez le fond par zones pour préserver les bactéries.",
    },
    {
      question: "Faut-il siphonner un sol technique dans un aquarium planté ?",
      reponse:
        "Seulement en surface, sans enfoncer la cloche, pour ne pas libérer les engrais du sol nutritif. Retirez juste les débris visibles entre les plantes.",
    },
    {
      question: "Comment siphonner un aquarium avec un simple tuyau ?",
      reponse:
        "Plongez tout le tuyau dans le bac pour le remplir d'eau, bouchez une extrémité avec le pouce et sortez-la vers un seau placé plus bas : l'eau s'écoule seule. Sans cloche, le tuyau aspire facilement le gravier, alors restez au-dessus du sol.",
    },
  ],
  liens: [
    { href: '/guides/changement-eau-aquarium-frequence-methode', label: "Changement d'eau en aquarium : fréquence et bonne méthode" },
    { href: '/guides/nettoyer-aquarium-sans-stresser-poissons', label: 'Nettoyer son aquarium sans stresser ses poissons' },
    { href: '/guides/epuisette-materiel-manipulation-poissons', label: 'Épuisette et matériel de manipulation : les indispensables' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/aspirateur-de-sol.svg',
    entretien: { src: '/guides/sections/nettoyer-aquarium-sans-stresser-poissons/3.webp', alt: 'On siphonne le sol par zones, une partie à chaque entretien, pour préserver les bactéries utiles' },
  },
};
