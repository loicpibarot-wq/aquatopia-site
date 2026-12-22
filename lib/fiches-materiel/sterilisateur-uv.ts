import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'sterilisateur-uv',
  rubrique: 'Filtration',
  nom: 'Stérilisateur UV',
  titrePage: "Stérilisateur UV pour aquarium et bassin : bien le choisir, neuf ou d'occasion",
  eyebrow: 'Filtration',
  description:
    "Stérilisateur UV pour aquarium et bassin : à quoi il sert, quelle puissance selon le volume, ce qu'il faut vérifier d'occasion et quand changer la lampe.",
  enBref:
    "Le stérilisateur UV fait passer l'eau devant une lampe ultraviolette qui détruit les algues en suspension et une partie des germes : c'est la solution la plus fiable contre l'eau verte. Comptez environ 1 W pour 30 litres en aquarium et 1 W pour 150 à 400 litres en bassin selon les poissons. D'occasion, prévoyez presque toujours une lampe neuve : elle s'use en un an même si elle s'allume encore.",
  intro:
    "Le stérilisateur UV, aussi appelé clarificateur UV, est un tube étanche placé sur le circuit d'eau, après la pompe ou le filtre. À l'intérieur, une lampe protégée par une gaine en quartz émet des ultraviolets (UV-C) qui détruisent les algues microscopiques responsables de l'eau verte. Les algues mortes s'agglomèrent puis sont piégées par le filtre. Il ne remplace pas la filtration et ne corrige pas la cause du problème, mais il règle l'eau verte en quelques jours. On l'utilise surtout en bassin, plus rarement en aquarium d'eau douce, et parfois en récifal pour limiter les parasites.",
  tuiles: [
    { label: 'Contre', valeur: 'Eau verte, germes' },
    { label: 'Aquarium', valeur: 'Environ 1 W pour 30 L' },
    { label: 'Bassin', valeur: '1 W pour 150 à 400 L' },
    { label: 'Lampe', valeur: 'À changer chaque année' },
    { label: 'Entretien', valeur: 'Gaine : tous les 3 à 6 mois' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Supprimer l'eau verte : les algues microscopiques en suspension sont détruites puis retenues par le filtre.",
    "Limiter une partie des germes et des parasites qui flottent dans l'eau, utile en bassin à koï et en récifal.",
    "Garder une eau limpide en été, quand le soleil et la chaleur favorisent les algues.",
    "Gagner du temps pendant que les plantes s'installent dans un bassin neuf.",
  ],
  pourQui: {
    ideal:
      "Bassins de jardin avec poissons, surtout au soleil ou avec des koï, et aquariums sujets à l'eau verte à répétition. En récifal, en complément pour limiter les parasites dans un bac bien peuplé en poissons.",
    aEviter:
      "Aquariums d'eau douce équilibrés sans problème d'eau : il n'apporte rien de plus. Il ne règle pas non plus les algues fixées sur les vitres ou le décor, ni un excès de nourriture ou de nitrates : il faut d'abord corriger la cause.",
  },
  tailles: [
    { volume: 'Aquarium 100 L', debit: '5 W', remarque: 'contre l’eau verte' },
    { volume: 'Aquarium 300 L', debit: '9 à 11 W' },
    { volume: 'Récifal 300 L', debit: '18 à 24 W', remarque: 'pour limiter les parasites' },
    { volume: 'Bassin 3 000 L', debit: '11 à 18 W', remarque: 'poissons rouges' },
    { volume: 'Bassin 10 000 L', debit: '36 à 55 W', remarque: 'poissons rouges' },
    { volume: 'Bassin 20 000 L', debit: 'Environ 130 W', remarque: 'koï, souvent en deux appareils' },
  ],
  entetesTailles: ['Volume', 'Puissance de lampe'],
  titreTailles: 'Quelle puissance choisir ?',
  remarqueTailles:
    "En bassin, comptez environ 1 W pour 400 litres sans poissons, 1 W pour 250 litres avec des poissons rouges et 1 W pour 150 litres avec des koï. L'eau doit passer lentement devant la lampe : ne dépassez pas le débit maximal indiqué par le fabricant, sinon l'UV perd son efficacité. Un bassin au plein soleil demande un modèle un cran au-dessus.",
  verifierOccasion: [
    {
      titre: 'La lampe s’allume, mais depuis quand ?',
      texte:
        "Vérifiez l'allumage par le petit hublot témoin, jamais en regardant la lampe directement : les UV-C abîment les yeux et la peau. Une lampe qui s'allume peut ne plus émettre assez d'ultraviolets après un an : demandez son âge et prévoyez une lampe neuve.",
    },
    {
      titre: 'La gaine en quartz',
      texte:
        "C'est le tube transparent qui protège la lampe de l'eau. Il doit être clair, sans fêlure ni éclat. Un dépôt de calcaire se nettoie ; une gaine fêlée doit être remplacée avant toute utilisation.",
    },
    {
      titre: 'Le corps et les joints',
      texte:
        "Le boîtier ne doit présenter ni fissure ni plastique devenu cassant au soleil. Les joints toriques aux extrémités doivent être souples : ce sont eux qui empêchent l'eau d'atteindre la partie électrique.",
    },
    {
      titre: 'Le câble et le transformateur',
      texte:
        "Câble sans entaille, transformateur (ballast) sans trace d'humidité ni de rouille, prise en bon état. En bassin, l'appareil doit être prévu pour l'extérieur et branché sur une prise protégée par un différentiel.",
    },
    {
      titre: 'La référence de la lampe',
      texte:
        "Demandez la référence exacte du modèle et vérifiez que la lampe de rechange et la gaine sont encore vendues. Une lampe introuvable rend l'appareil inutile.",
    },
    {
      titre: 'Les raccords',
      texte:
        "Vérifiez que les embouts sont fournis et qu'ils correspondent au diamètre de vos tuyaux. Des embouts manquants se trouvent, mais un raccord fendu fuira.",
    },
  ],
  piecesUsure: [
    { piece: 'Lampe UV', duree: 'Tous les ans (environ 8 000 à 9 000 heures)', prix: '10 à 40 €' },
    { piece: 'Gaine en quartz', duree: 'Nettoyage tous les 3 à 6 mois ; à changer si fêlée', prix: '10 à 30 €' },
    { piece: 'Joints toriques', duree: '2 à 3 ans', prix: '3 à 10 €' },
    { piece: 'Transformateur (ballast)', duree: '5 ans et plus', prix: '20 à 50 €' },
  ],
  prix: {
    neuf: '30 à 300 €',
    occasion: '15 à 150 €',
    texte:
      "Comptez 30 à 80 € neuf pour un petit modèle d'aquarium, 50 à 150 € pour un bassin de quelques milliers de litres et 150 à 300 € pour un grand bassin à koï. D'occasion, ajoutez le prix d'une lampe neuve au prix demandé pour juger l'affaire. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Débranchez toujours l'appareil avant de l'ouvrir, et ne l'allumez jamais hors de l'eau.",
    "Nettoyez la gaine en quartz tous les 3 à 6 mois avec un chiffon doux et un peu de vinaigre blanc : un dépôt de calcaire bloque les UV.",
    "Changez la lampe chaque année, de préférence au printemps pour un bassin, même si elle s'allume encore.",
    "Vérifiez les joints à chaque ouverture et graissez-les légèrement avec un lubrifiant silicone.",
    "En bassin, rentrez l'appareil à l'abri du gel pendant l'hiver.",
  ],
  faq: [
    {
      question: 'Un stérilisateur UV est-il dangereux pour les poissons ?',
      reponse:
        "Non : les poissons ne passent jamais devant la lampe, seule l'eau traverse l'appareil. Il ne détruit pas non plus les bactéries utiles du filtre, qui vivent fixées sur les masses filtrantes.",
    },
    {
      question: 'Combien de temps faut-il pour que l’eau verte disparaisse ?',
      reponse:
        "En général une à deux semaines avec un appareil bien dimensionné et une lampe neuve. Si l'eau reste verte, la lampe est souvent usée, le débit trop fort ou la gaine encrassée.",
    },
    {
      question: 'Faut-il laisser l’UV allumé en permanence ?',
      reponse:
        "En bassin, on le fait fonctionner en continu pendant la belle saison et on l'arrête l'hiver. En aquarium d'eau douce, on peut le réserver aux périodes d'eau verte. Coupez-le pendant un traitement médicamenteux, car les UV peuvent dégrader certains produits.",
    },
    {
      question: 'Quand changer la lampe d’un stérilisateur UV ?',
      reponse:
        "Une fois par an environ. Elle continue d'éclairer bien après, mais elle n'émet presque plus d'ultraviolets utiles.",
    },
    {
      question: "Quelle puissance de lampe UV pour un bassin de 10 000 litres ?",
      reponse:
        "Environ 36 à 55 W avec des poissons rouges, et autour de 65 à 70 W avec des koï, souvent répartis en deux appareils. Un bassin en plein soleil demande un modèle un cran au-dessus.",
    },
    {
      question: "Comment savoir si la lampe UV de mon bassin fonctionne ?",
      reponse:
        "Regardez le hublot témoin, jamais la lampe directement. Mais une lampe allumée n'émet plus assez d'ultraviolets après un an environ : si l'eau reste verte, changez-la et nettoyez la gaine en quartz.",
    },
    {
      question: "Un stérilisateur UV élimine-t-il les algues de l'aquarium ?",
      reponse:
        "Il supprime les algues en suspension responsables de l'eau verte, mais pas celles fixées sur les vitres ou le décor. Contre celles-ci, il faut corriger la cause : trop de lumière, de nourriture ou de nitrates.",
    },
  ],
  liens: [
    { href: '/guides/eau-verte-bassin-solutions', label: 'Eau verte dans un bassin : causes et solutions' },
    { href: '/guides/pompe-filtration-bassin-bien-choisir', label: 'Bien choisir sa pompe et sa filtration de bassin' },
    { href: '/materiel/filtre-de-bassin', label: 'Filtre de bassin : bien le choisir' },
  ],
  offresNeuf: [],
  images: {
    couverture: '/materiel/sterilisateur-uv.svg',
  },
};
