import type { FicheMateriel } from './types';

export const FICHE: FicheMateriel = {
  slug: 'filtre-eponge',
  rubrique: 'Filtration',
  nom: 'Filtre à éponge',
  eyebrow: 'Filtration',
  description:
    "Filtre à éponge d'aquarium : idéal pour crevettes, alevins et quarantaine. Quelle taille selon le volume, pompe à air, achat d'occasion et prix constatés.",
  enBref:
    "Le filtre à éponge, relié à une pompe à air, filtre en douceur sans jamais aspirer crevettes ni alevins. Il convient aux bacs jusqu'à 60 à 100 litres environ, avec une ou deux éponges selon le volume. D'occasion, il coûte presque rien : il suffit de vérifier que l'éponge n'est pas déchirée ou durcie et que la pompe à air fonctionne.",
  intro:
    "Le filtre à éponge (ou filtre à air à mousse) est l'un des filtres les plus simples qui existent : une grosse mousse posée au fond du bac, traversée par un tube dans lequel une pompe à air envoie des bulles. En remontant, les bulles entraînent l'eau, qui traverse lentement la mousse. Pas de moteur dans l'eau, pas de turbine, presque rien à casser : c'est le filtre préféré des éleveurs de crevettes et d'alevins, et le filtre idéal d'un bac de quarantaine.",
  tuiles: [
    { label: 'Pour quels bacs', valeur: "Jusqu'à 60 à 100 L" },
    { label: 'Courant', valeur: 'Très doux' },
    { label: 'Fonctionne avec', valeur: 'Une pompe à air' },
    { label: 'Durée de vie', valeur: '5 ans et plus' },
    { label: 'Entretien', valeur: 'Toutes les 2 à 6 semaines' },
    { label: 'Prix', valeur: 'Le filtre le moins cher' },
  ],
  aQuoiCaSert: [
    "Héberger une grande quantité de bactéries utiles dans sa mousse : la filtration biologique est excellente pour sa taille.",
    "Filtrer sans aspirer les crevettes, les alevins ou les petits poissons fragiles.",
    "Oxygéner l'eau grâce aux bulles, avec un courant très faible qui convient aux Bettas.",
    "Être prêt à tout moment : une éponge laissée dans un bac qui tourne peut démarrer un bac de quarantaine du jour au lendemain.",
  ],
  pourQui: {
    ideal:
      "Bacs de crevettes, bacs d'élevage et d'alevins, bacs de quarantaine ou d'hôpital, nano-bacs et Bettas. Il sert aussi de filtre de secours dans un plus grand bac.",
    aEviter:
      "Bacs de plus de 100 litres bien peuplés, poissons rouges ou cichlidés qui salissent beaucoup, et aquascapes où l'on ne veut voir aucun matériel. Il fait aussi un léger bruit de bulles.",
  },
  entetesTailles: ['Volume du bac', 'Filtre à prévoir'],
  tailles: [
    { volume: "Jusqu'à 30 L", debit: '1 petite éponge' },
    { volume: '30 à 60 L', debit: '1 éponge moyenne' },
    { volume: '60 à 100 L', debit: '1 grande éponge double', remarque: 'ou 2 éponges moyennes' },
    { volume: 'Plus de 100 L', debit: '2 grandes éponges', remarque: 'ou un filtre externe' },
  ],
  remarqueTailles:
    "Une pompe à air de petite taille suffit pour une ou deux éponges ; un robinet d'air permet de régler le débit. Pour des crevettes, préférez une mousse à pores fins ; pour un bac plus chargé, une mousse à pores plus larges se colmate moins vite.",
  verifierOccasion: [
    {
      titre: "L'éponge",
      texte:
        "Elle doit rester souple et reprendre sa forme quand on la presse. Une éponge durcie, qui s'effrite ou déchirée est à remplacer, ce qui ne coûte que quelques euros.",
    },
    {
      titre: 'Le tube et la base',
      texte:
        "Vérifiez que le tube en plastique n'est pas fendu et que la base est lestée ou tient bien au fond : un filtre qui flotte ne filtre plus.",
    },
    {
      titre: 'La pompe à air, si elle est fournie',
      texte:
        "Branchez-la : elle doit souffler régulièrement et ne faire qu'un léger bourdonnement. Une pompe qui vibre fort ou souffle faiblement a souvent une membrane usée.",
    },
    {
      titre: "Le tuyau et le clapet anti-retour",
      texte:
        "Un tuyau durci se change pour presque rien. Le clapet anti-retour, s'il manque, est indispensable : il empêche l'eau de redescendre dans la pompe en cas de coupure.",
    },
    {
      titre: "Une éponge « vivante », un vrai plus",
      texte:
        "Si le vendeur sort l'éponge d'un bac qui tourne et vous la donne dans un sac d'eau du bac, elle peut accélérer le démarrage de votre aquarium. Installez-la le jour même.",
    },
  ],
  piecesUsure: [
    { piece: 'Éponge', duree: '2 à 4 ans', prix: '3 à 10 €' },
    { piece: 'Membrane de la pompe à air', duree: '1 à 3 ans', prix: '3 à 10 €' },
    { piece: 'Tuyau à air et clapet', duree: 'Quand le tuyau durcit', prix: '2 à 6 €' },
  ],
  prix: {
    neuf: '5 à 25 €',
    occasion: '2 à 10 €',
    texte:
      "Comptez environ 5 à 25 € neuf pour le filtre seul, et 15 à 40 € de plus pour une pompe à air avec tuyau et clapet. D'occasion, il est souvent donné avec un lot de matériel. Prix indicatifs constatés en 2026.",
  },
  entretien: [
    "Arrêtez la pompe à air, puis soulevez l'éponge doucement pour ne pas relâcher la saleté dans le bac.",
    "Pressez l'éponge plusieurs fois dans un seau d'eau prélevée dans l'aquarium, jamais sous le robinet.",
    "Ne la rendez pas parfaitement propre : un rinçage grossier suffit et préserve les bactéries.",
    "Si vous avez deux éponges, nettoyez-les à une ou deux semaines d'écart.",
  ],
  faq: [
    {
      question: 'Un filtre à éponge suffit-il pour un aquarium ?',
      reponse:
        "Oui pour un bac de crevettes, d'alevins ou peu peuplé jusqu'à 60 à 100 litres environ. Pour un bac plus grand ou très peuplé, il vaut mieux un filtre externe, éventuellement complété par une éponge.",
    },
    {
      question: 'Faut-il une pompe à air pour un filtre à éponge ?',
      reponse:
        "Oui, c'est la pompe à air qui fait circuler l'eau à travers l'éponge. Une petite pompe suffit, avec un clapet anti-retour sur le tuyau.",
    },
    {
      question: 'Un filtre à éponge est-il bruyant ?',
      reponse:
        "Il fait un léger bruit de bulles. La pompe à air bourdonne un peu : posez-la sur un support souple, à l'écart de la chambre si vous êtes sensible au bruit.",
    },
    {
      question: 'Le filtre à éponge convient-il à un Betta ?',
      reponse:
        "Oui, c'est l'un des meilleurs choix : le courant est très doux. Réduisez le débit d'air avec un robinet si le Betta a du mal à nager près du filtre.",
    },
    {
      question: "Quel filtre pour un aquarium à crevettes ou à alevins ?",
      reponse:
        "Le filtre à éponge est le choix le plus sûr : il filtre en douceur et n'aspire ni les crevettes ni les alevins. Préférez une mousse à pores fins, avec une petite pompe à air et un robinet pour régler le débit.",
    },
    {
      question: "Comment nettoyer l'éponge d'un filtre d'aquarium ?",
      reponse:
        "Arrêtez la pompe à air, soulevez l'éponge doucement puis pressez-la plusieurs fois dans un seau d'eau du bac, jamais sous le robinet. Un rinçage grossier toutes les 2 à 6 semaines suffit et préserve les bactéries.",
    },
    {
      question: "Comment fonctionne un filtre à éponge d'aquarium ?",
      reponse:
        "Une pompe à air envoie des bulles dans un tube : en remontant, elles entraînent l'eau, qui traverse lentement la mousse. Les déchets y restent piégés et les bactéries utiles s'y installent.",
    },
  ],
  liens: [
    { href: '/guides/pompe-a-air-utilite-aquarium', label: 'À quoi sert une pompe à air (bulleur) en aquarium ?' },
    { href: '/guides/filtre-interne-ou-externe-comparatif', label: 'Filtre interne ou externe : lequel choisir ?' },
    { href: '/materiel/pompe-a-air', label: "Pompe à air : bien la choisir, neuf ou d'occasion" },
  ],
  offresNeuf: [],
  images: { couverture: '/materiel/filtre-eponge.svg' },
};
