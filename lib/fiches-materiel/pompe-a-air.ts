import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'pompe-a-air',
  rubrique: 'Air et brassage',
  nom: 'Pompe à air',
  article: 'une',
  titrePage: "Pompe à air d'aquarium : bien la choisir, neuve ou d'occasion",
  eyebrow: 'Air et brassage',
  description:
    "Pompe à air d'aquarium ou de bassin : à quoi elle sert, quel débit d'air choisir, ce qu'il faut vérifier pour l'acheter d'occasion, membranes et prix constatés.",
  enBref:
    "La pompe à air (bulleur) agite la surface pour favoriser les échanges d'oxygène et fait tourner les filtres à mousse. Comptez 1 à 2 litres d'air par heure et par litre d'eau en aquarium. D'occasion, écoutez-la tourner et vérifiez qu'elle souffle franchement : une membrane usée se change pour quelques euros.",
  intro:
    "La pompe à air est un petit boîtier posé à côté de l'aquarium : une membrane qui vibre pousse de l'air dans un tuyau jusqu'à un diffuseur, un filtre à mousse ou un décor. Ce ne sont pas les bulles qui oxygènent l'eau, mais le mouvement qu'elles créent à la surface, où l'oxygène entre et le gaz carbonique en excès s'échappe. Pas toujours indispensable si le rejet du filtre agite déjà bien la surface, elle rend de grands services par forte chaleur, dans un bac très peuplé, en quarantaine ou en bassin l'hiver.",
  tuiles: [
    { label: "Débit d'air", valeur: '1 à 2 × le volume / h' },
    { label: 'Placement', valeur: "Au-dessus de l'eau" },
    { label: 'Membrane', valeur: 'À changer tous les 1 à 3 ans' },
    { label: 'Consommation', valeur: '2 à 5 W en aquarium' },
    { label: 'Bruit', valeur: 'Faible à moyen' },
    { label: 'Difficulté', valeur: 'Très facile' },
  ],
  aQuoiCaSert: [
    "Agiter la surface pour faire entrer l'oxygène dans l'eau et sortir le gaz carbonique en excès.",
    "Compléter l'aération par forte chaleur, dans un bac très peuplé, pendant un traitement ou la nuit dans un bac très planté.",
    'Faire fonctionner un filtre à mousse, idéal pour les alevins, les crevettes et les bacs de quarantaine.',
    "En bassin : garder un trou dans la glace en hiver et oxygéner l'eau pendant les grosses chaleurs.",
    "Servir d'aération de secours, avec un modèle à piles, en cas de coupure de courant.",
  ],
  pourQui: {
    ideal:
      "Bacs très peuplés ou chauds, bacs à crevettes ou à alevins avec filtre à mousse, bacs de quarantaine, bassins de jardin en hiver et en été.",
    aEviter:
      "Bacs plantés avec injection de CO2 pendant la journée (le bulleur chasse le CO2 utile aux plantes : faites-le tourner seulement la nuit), et bacs récifaux où l'écumeur apporte déjà beaucoup d'air.",
  },
  tailles: [
    { volume: '30 L', debit: '30 à 60 l/h', remarque: 'soit 0,5 à 1 l/min' },
    { volume: '60 L', debit: '60 à 120 l/h' },
    { volume: '100 L', debit: '100 à 200 l/h' },
    { volume: '200 L', debit: '200 à 400 l/h', remarque: 'souvent une pompe à deux sorties' },
    { volume: 'Bassin de 5 000 L', debit: '500 à 1 000 l/h', remarque: 'pompe de bassin, plusieurs diffuseurs' },
  ],
  entetesTailles: ['Volume', "Débit d'air à viser"],
  remarqueTailles:
    "Les fabricants annoncent le débit en l/min ou en l/h (1 l/min = 60 l/h), mesuré sans diffuseur ni profondeur : il baisse avec un bac haut ou une pierre colmatée. Pour un filtre à mousse, comptez environ 50 à 100 l/h par filtre. Une pompe un peu trop forte se règle avec un robinet de débit.",
  verifierOccasion: [
    {
      titre: 'Elle souffle franchement',
      texte:
        "Branchez-la et posez le doigt sur la sortie : vous devez sentir une poussée nette et régulière. Un souffle faible ou irrégulier indique une membrane fendue ou des clapets usés.",
    },
    {
      titre: 'Le bruit',
      texte:
        "Un léger bourdonnement est normal. Un claquement, un grésillement ou une vibration forte annoncent une membrane fatiguée ou une pièce desserrée. Posez-la sur une surface souple pour juger le vrai bruit.",
    },
    {
      titre: 'Le boîtier et le câble',
      texte:
        "Pas de fissure sur le boîtier, un câble souple, sans entaille ni réparation au ruban adhésif, une prise intacte. Refusez un appareil électrique abîmé : l'eau n'est jamais loin.",
    },
    {
      titre: "Pas de trace d'eau à l'intérieur",
      texte:
        "Regardez dans la sortie d'air et sous la pompe : des traces de calcaire ou d'humidité signalent que de l'eau est déjà remontée dans le tuyau. Ce modèle a été mal installé et peut être abîmé.",
    },
    {
      titre: 'Les membranes de rechange existent',
      texte:
        "Demandez la référence exacte : sur la plupart des pompes, le dessous se dévisse et la membrane se change en cinq minutes. Si les membranes ne se trouvent plus, la pompe vaut peu.",
    },
    {
      titre: 'Ce qui est fourni',
      texte:
        "Tuyau, diffuseur, clapet anti-retour et robinet de réglage. Pour une pompe à piles de secours, testez-la avec des piles neuves sur place.",
    },
  ],
  piecesUsure: [
    { piece: 'Membrane (et clapets)', duree: '1 à 3 ans', prix: '3 à 10 €' },
    { piece: 'Diffuseur (pierre poreuse)', duree: 'Quelques mois, quand il se colmate', prix: '2 à 8 €' },
    { piece: 'Tuyau à air', duree: 'Quand il durcit ou jaunit', prix: '2 à 5 €' },
    { piece: 'Clapet anti-retour', duree: '1 à 2 ans', prix: '2 à 5 €' },
  ],
  prix: {
    neuf: '10 à 150 €',
    occasion: '5 à 70 €',
    texte:
      "Comptez 10 à 25 € neuf pour une petite pompe d'aquarium, 25 à 50 € pour un modèle silencieux à deux sorties, 10 à 25 € pour une pompe à piles de secours, et 40 à 150 € pour une pompe de bassin. D'occasion, une pompe en bon état se trouve souvent à 30 à 50 % du prix neuf ; une membrane neuve la remet à niveau pour quelques euros. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez la pompe avant toute intervention.",
    "Rincez ou changez le diffuseur quand les bulles deviennent grosses et irrégulières : c'est le signe qu'il se colmate.",
    "Vérifiez le clapet anti-retour et l'état du tuyau tous les quelques mois.",
    "Quand le débit baisse ou que le bruit augmente, ouvrez le dessous de la pompe et remplacez la membrane.",
    "Gardez la pompe au-dessus du niveau de l'eau, ou un clapet anti-retour en place, et faites une boucle vers le bas avec le câble avant la prise pour que les gouttes ne remontent pas jusqu'à elle.",
  ],
  faq: [
    {
      question: 'Faut-il laisser le bulleur allumé la nuit ?',
      reponse:
        "Oui, c'est même la nuit qu'il est le plus utile : les plantes consomment alors de l'oxygène comme les poissons. Dans un bac avec injection de CO2, faites-le tourner seulement la nuit.",
    },
    {
      question: 'Une pompe à air est-elle obligatoire dans un aquarium ?',
      reponse:
        "Non, si le rejet du filtre agite bien la surface. Elle devient utile par forte chaleur, dans un bac très peuplé, pendant un traitement, ou pour faire tourner un filtre à mousse.",
    },
    {
      question: 'Comment rendre une pompe à air moins bruyante ?',
      reponse:
        "Posez-la sur un support souple (mousse, petit tapis), suspendez-la ou éloignez-la du meuble qui résonne. Si elle claque, changez la membrane.",
    },
    {
      question: 'Quelle pompe à air pour un bassin en hiver ?',
      reponse:
        "Une petite pompe suffit : elle sert seulement à garder une ouverture dans la glace. Placez le diffuseur à mi-profondeur, jamais au fond, pour ne pas brasser l'eau plus chaude où les poissons se reposent.",
    },
    {
      question: "Faut-il un bulleur dans un aquarium de combattant, de guppys ou de poisson rouge ?",
      reponse:
        "Pour un combattant, non : il respire aussi l'air en surface et préfère une eau calme. Pour des guppys, ce n'est pas obligatoire si le filtre agite bien la surface ; pour des poissons rouges, gros consommateurs d'oxygène, il est souvent utile.",
    },
    {
      question: "Pourquoi mon bulleur d'aquarium ne fait plus de bulles ?",
      reponse:
        "Vérifiez dans l'ordre : le diffuseur colmaté, le tuyau plié ou débranché, le clapet anti-retour monté à l'envers ou bloqué, puis la membrane de la pompe. Une membrane usée se change pour quelques euros.",
    },
    {
      question: "Où placer la pompe à air d'un aquarium : au-dessus ou en dessous de l'eau ?",
      reponse:
        "Au-dessus du niveau de l'eau, pour qu'elle ne puisse pas se remplir en cas de coupure. Si elle doit rester plus bas, un clapet anti-retour sur le tuyau est indispensable.",
    },
    {
      question: "Une pompe à air d'aquarium consomme-t-elle beaucoup ?",
      reponse:
        "Très peu : 2 à 5 W en aquarium. Même en tournant jour et nuit, cela fait seulement quelques kilowattheures par mois.",
    },
  ],
  liens: [
    { href: '/guides/pompe-a-air-utilite-aquarium', label: 'À quoi sert une pompe à air (bulleur) en aquarium ?' },
    { href: '/materiel/filtre-eponge', label: 'Fiche matériel : le filtre à éponge' },
    { href: '/guides/hivernage-poissons-bassin', label: "Bassin de jardin : bien préparer l'hivernage de vos poissons" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/pompe-a-air-utilite-aquarium.webp',
    aQuoi: { src: '/guides/sections/pompe-a-air-utilite-aquarium/3.webp', alt: 'Une seule pompe à air peut alimenter un filtre à éponge, un diffuseur et un décor animé' },
  },
};
