import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'distributeur-nourriture',
  rubrique: 'Entretien',
  nom: 'Distributeur de nourriture',
  eyebrow: 'Entretien',
  description:
    "Distributeur automatique de nourriture pour aquarium : est-il utile, pour quelle absence, que vérifier pour l'acheter d'occasion, réglages et prix constatés.",
  enBref:
    "Le distributeur automatique donne une petite ration à heure fixe pendant vos absences. Il n'est pas utile pour un week-end : des poissons adultes en bonne santé tiennent plusieurs jours sans manger. D'occasion, faites-le tourner devant vous et vérifiez que le réservoir est sec et propre.",
  intro:
    "Le distributeur de nourriture est un petit boîtier fixé au bord de l'aquarium : un réservoir tournant, une minuterie, et une ouverture réglable qui laisse tomber une dose de paillettes ou de granulés à l'heure programmée. Il rend service pour une absence d'une à deux semaines, ou pour nourrir à heure régulière des poissons qui ont besoin de plusieurs petits repas. Son principal défaut : l'humidité, qui fait coller la nourriture et peut bloquer le mécanisme ou provoquer une surdose.",
  tuiles: [
    { label: 'Utile pour', valeur: 'Absences de 4 à 15 jours' },
    { label: 'Repas par jour', valeur: '1 à 2, en petite quantité' },
    { label: 'À tester', valeur: '1 semaine avant le départ' },
    { label: 'Alimentation', valeur: 'Piles ou secteur' },
    { label: 'Nourriture', valeur: 'Paillettes ou granulés secs' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Nourrir les poissons pendant une absence d'une à deux semaines, sans demander à un voisin de le faire.",
    "Donner une ration mesurée et régulière, plus sûre qu'un bloc de nourriture qui se dissout et peut polluer l'eau.",
    "Fractionner les repas en plusieurs petites doses pour les jeunes poissons ou les espèces qui mangent souvent.",
    "Garder des horaires réguliers au quotidien, si vous rentrez tard ou si vos horaires changent.",
  ],
  pourQui: {
    ideal:
      "Les absences de quatre jours à deux semaines, les jeunes poissons qui ont besoin de repas réguliers, et les bassins dont les poissons sont nourris en saison chaude.",
    aEviter:
      "Les week-ends (inutile pour des poissons adultes), les poissons qui ne mangent que de la nourriture congelée ou vivante, et les absences de plus de deux semaines sans aucune visite.",
  },
  tailles: [
    { volume: '2 à 3 jours', debit: 'Rien : ne nourrissez pas' },
    { volume: '4 jours à 1 semaine', debit: 'Distributeur facultatif, 1 petit repas par jour' },
    { volume: '1 à 2 semaines', debit: 'Distributeur testé, et une visite si possible' },
    { volume: 'Plus de 2 semaines', debit: 'Une vraie visite : changement d’eau et contrôle' },
  ],
  entetesTailles: ['Durée de l’absence', 'Ce qu’il faut prévoir'],
  titreTailles: 'Selon la durée de votre absence',
  remarqueTailles:
    "Les alevins et les jeunes poissons font exception : ils ont besoin de repas réguliers même pour une absence courte. Réglez toujours la dose plus petite qu'à la main, jamais en double ration.",
  verifierOccasion: [
    {
      titre: 'Le fonctionnement',
      texte:
        "Demandez à le voir tourner : programmez un repas dans la minute ou utilisez le bouton de test. Le réservoir doit pivoter franchement et la trappe s'ouvrir complètement.",
    },
    {
      titre: 'Le réservoir',
      texte:
        "Il doit être sec, sans traces de moisissure ni nourriture collée. Des résidus durcis montrent que l'appareil a pris l'humidité, ce qui risque de se reproduire.",
    },
    {
      titre: 'Le compartiment des piles',
      texte:
        "Ouvrez-le : des contacts verts ou rouillés signalent des piles qui ont coulé. Un compartiment oxydé donne des pannes aléatoires, le pire défaut pour ce type d'appareil.",
    },
    {
      titre: 'Le réglage de la dose',
      texte:
        "La molette ou le volet qui règle l'ouverture doit bouger et rester en place. C'est lui qui évite la surdose.",
    },
    {
      titre: 'La fixation',
      texte:
        "Vérifiez la pince ou le support : il doit tenir sur l'épaisseur de votre vitre ou de votre couvercle. Un appareil qui tombe dans l'eau, c'est une surdose de nourriture garantie.",
    },
  ],
  piecesUsure: [
    { piece: 'Piles', duree: 'À changer avant chaque départ', prix: '3 à 8 €' },
    { piece: 'Réservoir ou tambour', duree: 'Quand il se fend ou se déforme', prix: '5 à 15 € s’il est vendu seul' },
    { piece: 'Sachet déshydratant', duree: 'À chaque remplissage', prix: 'Quelques centimes' },
  ],
  prix: {
    neuf: '15 à 60 €',
    occasion: '5 à 25 €',
    texte:
      "Comptez 15 à 30 € pour un modèle à piles simple, 30 à 60 € pour un modèle avec ventilation anti-humidité ou plusieurs repas, et 60 à 200 € pour un distributeur de bassin. D'occasion, l'appareil vaut surtout s'il fonctionne encore parfaitement : n'en donnez pas plus de la moitié du prix neuf. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Mettez des piles neuves avant chaque départ, même si les anciennes semblent fonctionner.",
    "Remplissez le réservoir avec une nourriture bien sèche, sans le tasser, et seulement au tiers ou à la moitié.",
    "Testez-le une semaine avant de partir en observant la quantité réellement distribuée à chaque repas.",
    "Placez-le à l'écart des projections d'eau et de la buée, loin du rejet du filtre ou du bulleur.",
    "Au retour, videz le réservoir et laissez-le sécher ouvert avant de le ranger.",
  ],
  faq: [
    {
      question: 'Combien de jours un poisson peut-il rester sans manger ?',
      reponse:
        "Un poisson adulte en bonne santé supporte sans difficulté deux à trois jours sans nourriture, et souvent jusqu'à une semaine. Les alevins et les jeunes poissons ont en revanche besoin de repas réguliers.",
    },
    {
      question: 'Les blocs de nourriture pour les vacances sont-ils une bonne idée ?',
      reponse:
        "Ils sont moins sûrs qu'un distributeur : s'ils se dissolvent trop vite, ils dégradent la qualité de l'eau. Un distributeur programmé donne une dose mesurée.",
    },
    {
      question: 'Pourquoi mon distributeur donne-t-il trop de nourriture ?',
      reponse:
        "Le plus souvent, la nourriture a pris l'humidité et colle en paquets. Éloignez l'appareil de l'eau, réduisez l'ouverture et ne remplissez pas trop le réservoir.",
    },
    {
      question: "Comment nourrir ses poissons d'aquarium pendant les vacances ?",
      reponse:
        "Pour 2 à 3 jours, ne nourrissez pas : des poissons adultes en bonne santé n'en souffrent pas. De quatre jours à deux semaines, un distributeur testé une semaine avant le départ fait l'affaire ; au-delà, prévoyez une vraie visite.",
    },
    {
      question: "Combien de temps un poisson rouge ou un combattant d'aquarium peut-il rester sans manger ?",
      reponse:
        "Adulte et en bonne santé, il supporte sans difficulté deux à trois jours sans nourriture, et souvent jusqu'à une semaine. Les jeunes poissons ont en revanche besoin de repas réguliers.",
    },
    {
      question: "Comment installer un distributeur de nourriture sur un aquarium avec couvercle ?",
      reponse:
        "Fixez-le au-dessus de la trappe de nourrissage, ou découpez une petite ouverture adaptée, avec un support qui tient sur l'épaisseur du couvercle. Éloignez-le du rejet du filtre et du bulleur, dont la buée fait coller la nourriture.",
    },
    {
      question: "Comment choisir un distributeur de nourriture pour un bassin ?",
      reponse:
        "Prenez un modèle prévu pour l'extérieur, protégé de la pluie, avec un grand réservoir pour les granulés : comptez 60 à 200 €. Adaptez les rations à la température de l'eau et arrêtez de nourrir quand elle devient froide.",
    },
  ],
  liens: [
    { href: '/guides/vacances-aquarium-que-faire', label: 'Partir en vacances : comment préparer son aquarium' },
    { href: '/guides/bien-nourrir-poissons-aquarium', label: 'Bien nourrir ses poissons : quantité, fréquence et erreurs à éviter' },
    { href: '/guides/minuterie-programmateur-aquarium-utilite', label: 'Minuterie et programmateur : automatiser son aquarium' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/distributeur-nourriture.svg',
    entretien: { src: '/guides/sections/minuterie-programmateur-aquarium-utilite/4.webp', alt: 'Nourrisseur automatique et prise programmable qui maintiennent le bac pendant une absence de quelques jours' },
  },
};
