import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'kit-co2',
  rubrique: 'Plantes et aquascaping',
  nom: 'Kit CO2',
  eyebrow: 'Plantes et aquascaping',
  description:
    "Kit CO2 d'aquarium planté : bouteille ou levure, quel système selon le volume, ce qu'il faut vérifier d'occasion (date d'épreuve, détendeur), sécurité et prix.",
  enBref:
    "Le kit CO2 apporte aux plantes le gaz carbonique qui leur manque dans un bac très éclairé. Une bouteille rechargeable avec détendeur convient dès 60 à 100 litres ; la levure suffit pour essayer sur un petit bac. D'occasion, vérifiez d'abord la date d'épreuve gravée sur la bouteille et l'état du détendeur.",
  intro:
    "Le kit CO2 injecte du gaz carbonique dans l'eau d'un aquarium planté. Les plantes s'en servent pour leur photosynthèse : quand la lumière est forte, c'est souvent lui qui manque, et les algues prennent le dessus. Il existe deux grandes familles : la bouteille sous pression, avec un détendeur, précise et stable, et le CO2 « bio » à la levure, très économique mais irrégulier. Un bac aux plantes peu exigeantes (anubias, mousses, cryptocorynes) s'en passe très bien.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: "Bacs plantés d'eau douce" },
    { label: 'Débit de départ', valeur: '1 bulle/s pour 100 L' },
    { label: 'Taux à viser', valeur: '20 à 30 mg/L' },
    { label: 'Horaires', valeur: '1 h avant la lumière' },
    { label: 'Recharge 2 kg', valeur: 'Environ 15 à 30 €' },
    { label: 'Difficulté', valeur: 'Moyenne' },
  ],
  aQuoiCaSert: [
    "Fournir aux plantes le CO2 dont elles ont besoin pour pousser sous un éclairage puissant.",
    "Rendre possibles les plantes exigeantes : tapis de premier plan, plantes à tiges rouges, certaines Rotala.",
    "Limiter les algues, en rééquilibrant lumière, engrais et CO2.",
    "Obtenir une croissance plus rapide et des plantes plus denses et plus colorées.",
  ],
  pourQui: {
    ideal:
      "Bacs plantés d'eau douce avec un éclairage puissant, aquascapes avec tapis de sol, aquariophiles prêts à suivre le pH et le drop checker les premières semaines.",
    aEviter:
      "Bacs aux plantes peu exigeantes sous éclairage modéré, bacs récifaux, bacs à cichlidés africains peu plantés, et toute personne qui ne pourra pas surveiller les poissons après un réglage.",
  },
  tailles: [
    { volume: "Jusqu'à 40 L", debit: 'Levure ou cartouches jetables', remarque: 'ou petite bouteille de 500 g' },
    { volume: '40 à 100 L', debit: 'Bouteille de 500 g à 1 kg', remarque: 'la levure pour essayer' },
    { volume: '100 à 200 L', debit: 'Bouteille de 2 kg avec électrovanne' },
    { volume: 'Plus de 200 L', debit: 'Bouteille de 2 à 5 kg', remarque: 'réacteur ou gros diffuseur' },
  ],
  entetesTailles: ['Volume du bac', 'Système conseillé'],
  titreTailles: 'Quel système choisir ?',
  remarqueTailles:
    "Démarrez à environ 1 bulle par seconde pour 100 litres, puis augmentez par petites touches tous les deux ou trois jours en suivant le drop checker. Une bouteille de 2 kg dure en général plusieurs mois sur un bac de 100 à 200 litres. La levure produit pendant 2 à 3 semaines, avec un débit qui varie selon la température.",
  verifierOccasion: [
    {
      titre: "La date d'épreuve de la bouteille",
      texte:
        "Elle est gravée sur l'ogive (le haut de la bouteille). Une bouteille sous pression doit être requalifiée régulièrement, en général tous les 10 ans : si la date est dépassée, les recharges seront refusées et une nouvelle épreuve coûte cher. Refusez une bouteille cabossée, rouillée ou sans marquage.",
    },
    {
      titre: 'Les manomètres',
      texte:
        "Bouteille fermée et détendeur purgé, les aiguilles doivent revenir à zéro. Verre fendu ou aiguille bloquée : le détendeur n'est pas fiable.",
    },
    {
      titre: "Le pointeau et l'électrovanne",
      texte:
        "Le pointeau (la molette de réglage fin) doit tourner en douceur. Branchez l'électrovanne : elle doit faire un petit « clic » à la mise sous tension et à la coupure. Si elle chauffe fort ou reste muette, elle est à changer.",
    },
    {
      titre: 'Le filetage et le joint',
      texte:
        "Vérifiez que le filetage du détendeur correspond à votre bouteille (bouteille rechargeable et cartouche jetable n'ont pas le même) et que le joint est présent, souple et sans entaille.",
    },
    {
      titre: 'Pas de fuite',
      texte:
        "Si la bouteille contient encore du gaz, montez le détendeur sur place et passez un peu d'eau savonneuse sur les raccords : la moindre bulle signale une fuite.",
    },
    {
      titre: 'Ce qui est fourni',
      texte:
        "Clapet anti-retour, compte-bulles, diffuseur, tuyau spécial CO2 et drop checker : un kit complet évite 30 à 60 € d'achats en plus. Prévoyez de toute façon un clapet et un tuyau neufs.",
    },
  ],
  piecesUsure: [
    { piece: 'Clapet anti-retour', duree: '6 mois à 1 an', prix: '3 à 10 €' },
    { piece: 'Tuyau spécial CO2', duree: 'Quand il durcit, 1 à 2 ans', prix: '5 à 10 €' },
    { piece: 'Diffuseur céramique', duree: 'Se nettoie ; à changer quand il reste colmaté', prix: '10 à 25 €' },
    { piece: 'Joint du détendeur', duree: 'À chaque doute, après plusieurs recharges', prix: '1 à 5 €' },
  ],
  prix: {
    neuf: '20 à 300 €',
    occasion: '10 à 180 €',
    texte:
      "Comptez 20 à 40 € pour un kit à levure, 40 à 80 € pour un kit à cartouches jetables, et 150 à 300 € pour un kit complet avec bouteille rechargeable, détendeur à électrovanne, diffuseur et drop checker. La recharge d'une bouteille de 2 kg coûte environ 15 à 30 € selon le lieu (magasin d'aquariophilie, soudeur, brasserie). D'occasion, un détendeur avec électrovanne en bon état se trouve souvent entre 50 et 100 €. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Comptez les bulles et regardez le drop checker chaque jour les premières semaines, puis chaque semaine : il doit rester vert en fin de journée.",
    "Remplacez la solution du drop checker toutes les 3 à 4 semaines, et l'eau du compte-bulles quand elle se trouble.",
    "Nettoyez le diffuseur quand les bulles grossissent : trempage dans de l'eau de Javel diluée, puis rinçage très soigneux et trempage dans de l'eau avec anti-chlore.",
    "Pour changer la bouteille, fermez-la, laissez le détendeur se vider, puis dévissez : ne démontez jamais un détendeur encore sous pression.",
    "Pour la levure, renouvelez le mélange toutes les 2 à 3 semaines et ne remplissez jamais la bouteille plus qu'aux trois quarts.",
  ],
  faq: [
    {
      question: 'Le CO2 est-il dangereux pour les poissons ?',
      reponse:
        "Bien dosé, non. Trop de CO2 les asphyxie : s'ils restent en surface ou respirent vite, coupez l'injection et aérez aussitôt. Augmentez toujours le débit progressivement.",
    },
    {
      question: 'Une bouteille de CO2 est-elle dangereuse à la maison ?',
      reponse:
        "Une bouteille d'aquarium bien fixée, debout, loin du soleil et des radiateurs, ne pose pas de souci dans une pièce de vie. Vérifiez les raccords à l'eau savonneuse et, en cas de grosse fuite, ouvrez les fenêtres : le CO2 est plus lourd que l'air.",
    },
    {
      question: 'Le CO2 à la levure, ça marche vraiment ?',
      reponse:
        "Oui pour un bac de 20 à 60 litres ou pour essayer : c'est économique. Mais le débit n'est pas réglable, varie avec la température et s'arrête au bout de 2 à 3 semaines. Utilisez une bouteille en plastique prévue pour les boissons gazeuses, jamais en verre.",
    },
    {
      question: 'Faut-il couper le CO2 la nuit ?',
      reponse:
        "Oui. Les plantes ne l'utilisent qu'à la lumière : une électrovanne sur minuterie l'allume une heure avant l'éclairage et le coupe une heure avant l'extinction.",
    },
    {
      question: "Combien de bulles de CO2 par seconde ou par minute pour un aquarium ?",
      reponse:
        "Démarrez à environ 1 bulle par seconde pour 100 litres, soit une soixantaine de bulles par minute, et moitié moins pour 50 litres. Augmentez ensuite par petites touches tous les deux ou trois jours en suivant le drop checker : la taille des bulles varie selon le compte-bulles, ce chiffre n'est qu'un point de départ.",
    },
    {
      question: "Faut-il du CO2 dans un aquarium planté ?",
      reponse:
        "Pas forcément : les plantes peu exigeantes (anubias, mousses, cryptocorynes) s'en passent très bien sous un éclairage modéré. Il devient utile avec un éclairage puissant, un tapis de premier plan ou des plantes rouges.",
    },
    {
      question: "Combien de temps dure une bouteille de CO2 d'aquarium (500 g ou 2 kg) ?",
      reponse:
        "Une bouteille de 2 kg dure en général plusieurs mois sur un bac de 100 à 200 litres. Une bouteille de 500 g dure environ quatre fois moins au même débit, souvent un à deux mois.",
    },
    {
      question: "Comment installer un kit CO2 sur un aquarium ?",
      reponse:
        "Dans l'ordre : la bouteille, le détendeur avec électrovanne, le clapet anti-retour, le compte-bulles puis le diffuseur, placé sous le rejet du filtre. Vérifiez les raccords à l'eau savonneuse et programmez l'électrovanne une heure avant l'éclairage.",
    },
  ],
  liens: [
    { href: '/guides/installer-co2-aquarium-tutoriel', label: 'Installer le CO₂ dans son aquarium : le tutoriel pas à pas' },
    { href: '/guides/co2-aquarium-plante-utile', label: 'Le CO2 en aquarium planté : utile ou indispensable ?' },
    { href: '/guides/parametres-eau-ph-gh-kh', label: "pH, GH, KH : comprendre les paramètres de l'eau" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/installer-co2-aquarium-tutoriel.webp',
    aQuoi: { src: '/guides/sections/installer-co2-aquarium-tutoriel/1.webp', alt: "Le montage CO2 dans l'ordre : bouteille, détendeur avec électrovanne, clapet anti-retour, compte-bulles et diffuseur" },
    entretien: { src: '/guides/sections/installer-co2-aquarium-tutoriel/2.webp', alt: 'Les trois couleurs du drop checker : bleu pas assez de CO2, vert la bonne dose, jaune trop de CO2' },
  },
};
