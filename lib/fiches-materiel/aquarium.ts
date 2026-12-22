import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'aquarium',
  rubrique: 'Aquarium et meuble',
  nom: 'Aquarium',
  titrePage: "Choisir son aquarium : quel volume, neuf ou d'occasion",
  eyebrow: 'Aquarium et meuble',
  description:
    "Aquarium : quel volume choisir selon vos poissons, poids à prévoir, ce qu'il faut vérifier pour l'acheter d'occasion (vitres, silicone) et prix constatés.",
  enBref:
    "Le volume se choisit d'après les poissons, pas d'après la place libre : 54 à 60 litres au minimum pour débuter, 100 litres étant souvent le meilleur compromis. Comptez environ 1,3 kg par litre une fois rempli et décoré. D'occasion, un bac se négocie souvent à moitié prix : vérifiez les joints de silicone et les vitres, et faites un test d'étanchéité avant d'y mettre des poissons.",
  intro:
    "L'aquarium, ou « bac », est une cuve en verre collée au silicone, parfois livrée avec un couvercle, un éclairage et un filtre (on parle alors de kit). C'est l'achat qui conditionne tout le reste : les espèces possibles, la puissance du filtre et du chauffage, le meuble et le budget. C'est aussi l'article le plus échangé entre aquariophiles, car un bac en verre bien entretenu dure des années et se revend facilement.",
  tuiles: [
    { label: 'Pour débuter', valeur: '54 à 100 L' },
    { label: 'Poids rempli', valeur: 'Environ 1,3 kg / litre' },
    { label: 'Forme conseillée', valeur: 'Long plutôt que haut' },
    { label: 'Durée de vie', valeur: '10 à 15 ans et plus' },
    { label: 'Point clé occasion', valeur: 'Silicone et vitres' },
    { label: 'Difficulté', valeur: 'Facile' },
  ],
  aQuoiCaSert: [
    "Offrir aux poissons, crevettes et plantes un volume d'eau stable : plus il est grand, plus la température et la qualité de l'eau varient lentement.",
    "Accueillir le matériel qui maintient la vie dans le bac : filtre, chauffage, éclairage, substrat et décor.",
    "Donner de l'espace de nage et une surface d'échange avec l'air, qui apporte l'oxygène : c'est pourquoi un bac long vaut mieux qu'un bac haut.",
    "Recréer un milieu précis (bac planté, biotope, récifal) selon le volume et la forme choisis.",
  ],
  pourQui: {
    ideal:
      "Tous les projets, à condition de choisir le volume d'après les espèces adultes. Pour un premier bac, un 60 à 100 litres long, posé sur un vrai meuble, est le choix le plus sûr.",
    aEviter:
      "Le bocal ou le très petit bac (moins de 30 litres) pour débuter : l'eau s'y dégrade et change de température trop vite. Les poissons rouges, qui dépassent 25 cm, demandent un bassin ou un très grand aquarium.",
  },
  entetesTailles: ['Volume du bac', 'Dimensions et poids rempli'],
  tailles: [
    { volume: '30 L', debit: '40 × 25 × 30 cm · environ 40 kg', remarque: 'crevettes, Betta seul, plutôt pour initiés' },
    { volume: '54 à 60 L', debit: '60 × 30 × 30 cm · environ 70 kg', remarque: 'petits poissons en groupe' },
    { volume: '100 à 120 L', debit: '80 × 35 × 40 cm · environ 150 kg', remarque: 'le meilleur compromis pour débuter' },
    { volume: '200 L', debit: '100 × 40 × 50 cm · environ 260 kg', remarque: 'Scalaires, cichlidés du Malawi' },
    { volume: '300 L', debit: '120 × 50 × 50 cm · environ 390 kg', remarque: 'grands bancs, récifal confortable' },
  ],
  remarqueTailles:
    "Les dimensions sont des formats courants ; le volume réel en eau est environ 10 % plus faible une fois le sable et le décor en place. Au-delà de 200 litres, vérifiez que votre plancher et votre meuble supportent la charge.",
  verifierOccasion: [
    {
      titre: 'Les joints de silicone',
      texte:
        "Regardez chaque angle de près : le silicone doit être continu, sans bulle, sans décollement ni fil d'eau entre le joint et la vitre. Un silicone noirci en surface est souvent juste taché ; un joint qui se décolle sous l'ongle annonce une fuite.",
    },
    {
      titre: 'Les vitres et les bords',
      texte:
        "Passez la main sur les arêtes : un éclat ou une fissure, même petite, surtout sur la vitre du fond ou dans un angle, rend le bac dangereux une fois rempli. Les rayures fines ne sont qu'esthétiques ; les rayures profondes à l'avant gênent la vue.",
    },
    {
      titre: "Le test d'étanchéité",
      texte:
        "Demandez à voir le bac rempli, ou au moins quelques centimètres d'eau sur une serviette sèche. À défaut, remplissez-le chez vous sur une surface protégée et attendez 48 heures avant d'y mettre quoi que ce soit.",
    },
    {
      titre: 'Le cadre et la vitre du fond',
      texte:
        "Sur un bac à cadre, le plastique ne doit être ni fendu ni déformé. Sur un bac sans cadre, la vitre du fond doit reposer parfaitement à plat : demandez s'il était posé sur une plaque de mousse et sur un meuble de niveau.",
    },
    {
      titre: 'Ce qui est fourni',
      texte:
        "Couvercle, éclairage, filtre, chauffage, meuble : notez ce qui est inclus et faites tourner ce qui se branche. Un kit complet en état de marche vaut nettement plus qu'une cuve seule.",
    },
    {
      titre: 'Le transport',
      texte:
        "Prévoyez de venir à deux, avec des couvertures et un véhicule assez grand : un bac se porte vide, sans sable, à plat et jamais par les bords. Au-delà de 200 litres, la cuve seule pèse souvent plus de 50 kg.",
    },
  ],
  piecesUsure: [
    { piece: 'Joints de silicone', duree: '10 à 15 ans selon les conditions', prix: '15 à 30 € de silicone (refaire un bac demande du soin)' },
    { piece: 'Couvercle et trappes', duree: 'Charnières : 5 à 10 ans', prix: '10 à 60 €' },
    { piece: 'Plaque de mousse sous le bac', duree: 'À changer à chaque déménagement', prix: '5 à 20 €' },
  ],
  prix: {
    neuf: '50 à 1 500 €',
    occasion: '20 à 600 €',
    texte:
      "Comptez environ 50 à 100 € neuf pour une cuve de 60 litres, 100 à 200 € pour un kit de 60 à 100 litres, et 400 à 1 000 € pour un 200 litres avec son meuble. D'occasion, un bac complet se négocie souvent à la moitié du prix neuf, parfois moins pour les grands volumes, difficiles à transporter. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Nettoyez les vitres chaque semaine avec un aimant ou une raclette, avant le changement d'eau, pour retirer les algues.",
    "Changez 10 à 20 % de l'eau chaque semaine, avec une eau conditionnée à la même température.",
    "N'utilisez jamais de produit ménager, même pour l'extérieur des vitres : une simple microfibre humide suffit.",
    "Contrôlez les joints de silicone de temps en temps, surtout dans les angles, et essuyez les traces d'humidité sous le bac.",
  ],
  faq: [
    {
      question: 'Quelle taille d’aquarium pour débuter ?',
      reponse:
        "Visez au moins 54 à 60 litres, et idéalement autour de 100 litres. Un bac plus grand est plus stable et pardonne davantage les erreurs de débutant.",
    },
    {
      question: 'Combien pèse un aquarium rempli ?',
      reponse:
        "Comptez environ 1 kg par litre d'eau, plus le verre, le sable et le décor, soit environ 1,3 kg par litre au total. Un bac de 200 litres dépasse facilement 250 kg.",
    },
    {
      question: 'Peut-on acheter un aquarium d’occasion sans risque ?',
      reponse:
        "Oui, c'est même le meilleur moyen d'avoir un grand volume à petit prix. Vérifiez les joints de silicone et les vitres, et faites un test d'étanchéité de 48 heures avant d'y installer vos poissons.",
    },
    {
      question: 'Faut-il refaire les joints d’un vieil aquarium ?',
      reponse:
        "Seulement s'ils se décollent ou fuient. Refaire les joints est possible mais demande de tout retirer, de nettoyer à la lame et d'utiliser un silicone spécial aquarium ; sur un grand bac, mieux vaut s'abstenir sans expérience.",
    },
    {
      question: "Comment calculer le volume d'un aquarium en litres ?",
      reponse:
        "Multipliez longueur × largeur × hauteur en centimètres, puis divisez par 1 000 : un bac de 80 × 35 × 40 cm fait 112 litres. Retirez environ 10 % pour le sable et le décor afin d'obtenir le volume réel en eau.",
    },
    {
      question: "Combien de litres par poisson dans un aquarium ?",
      reponse:
        "Il n'existe pas de chiffre unique : tout dépend de la taille adulte et du comportement de chaque espèce. Raisonnez plutôt par espèce : par exemple, un groupe de petits poissons de banc se plaît dans un bac de 54 à 60 litres, alors qu'un poisson rouge demande un bassin ou un très grand aquarium.",
    },
    {
      question: "Quel aquarium pour un combattant (Betta) ?",
      reponse:
        "Un bac d'environ 30 litres, chauffé et filtré avec un courant doux, convient à un Betta seul. Un 54 à 60 litres est encore plus stable et plus facile à entretenir.",
    },
    {
      question: "Quel aquarium pour un poisson rouge ou un axolotl ?",
      reponse:
        "Le poisson rouge dépasse 25 cm adulte : il lui faut un bassin ou un très grand aquarium, jamais un bocal. Pour un axolotl, prévoyez un bac long d'au moins 100 litres environ, à eau fraîche et sans chauffage.",
    },
  ],
  liens: [
    { href: '/guides/meilleur-aquarium-pour-debutant', label: 'Quel aquarium choisir pour débuter ?' },
    { href: '/guides/quel-volume-aquarium-choisir-espece', label: "Quel volume d'aquarium choisir selon les poissons envisagés ?" },
    { href: '/guides/aquarium-neuf-ou-occasion-comparatif', label: "Aquarium neuf ou d'occasion : que choisir ?" },
  ],
  offresNeuf: [],
  images: {
    couverture: '/guides/couvertures/acheter-aquarium-occasion-verifications.webp',
  },
};
