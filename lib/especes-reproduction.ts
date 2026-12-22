// Tutoriels de reproduction en aquarium, espèce par espèce (poissons, invertébrés
// et amphibiens vendables uniquement : pas d'espèce interdite ni soumise à
// autorisation ; plantes et coraux passent par le guide de bouturage).
//
// Chaque texte est rédigé d'après des sources publiques recoupées (SeriouslyFish,
// Planet Catfish, Loaches.com, Fishkeeper, Wikipédia, publications scientifiques,
// programmes d'élevage de poissons marins). Quand une espèce ne se reproduit pas
// en aquarium amateur, la fiche le dit honnêtement (faisable: false) au lieu
// d'inventer des étapes. Le même objet alimente la section affichée ET la FAQ
// déclarée à Google : jamais deux contenus différents.

export type NiveauRepro =
  | 'Très facile'
  | 'Facile'
  | 'Modérée'
  | 'Difficile'
  | 'Très difficile'
  | 'Impossible en captivité';

export interface ReproductionEspece {
  niveau: NiveauRepro;
  /** false : la reproduction n'est pas réalisée (ou pas réalisable) en aquarium amateur. */
  faisable: boolean;
  /** Mode de reproduction, ex. « Vivipare ». */
  methode?: string;
  /** Texte d'introduction propre à l'espèce. */
  resume: string;
  materiel?: string[];
  etapes?: string[];
  /** Élevage des alevins / larves. */
  alevins?: string;
  /** Point d'attention. */
  precaution?: string;
}

const r = (
  niveau: NiveauRepro,
  methode: string,
  resume: string,
  materiel: string[],
  etapes: string[],
  alevins: string,
  precaution?: string,
): ReproductionEspece => ({ niveau, faisable: true, methode, resume, materiel, etapes, alevins, precaution });

// Espèce dont la reproduction n'est pas réalisée en aquarium amateur.
const nr = (niveau: NiveauRepro, resume: string, precaution?: string): ReproductionEspece => ({
  niveau,
  faisable: false,
  resume,
  precaution,
});

const MAT_VIVIPARE = [
  'Un bac de naissance de 20 à 30 L, ou un aquarium bien garni de plantes',
  'Plantes touffues et flottantes (mousse de Java, cératophylle, plantes flottantes) pour cacher les alevins',
  'Nauplies d’artémia ou flocons réduits en poudre pour les alevins',
];

const MAT_PONTE_DISPERSEE = [
  'Un petit bac de ponte (environ 40 à 50 cm de long), tamisé ou presque noir',
  'Un fond de maille grossière, de billes de verre ou de gazon synthétique, ou des touffes de mousse de Java et des fibres de ponte, pour que les œufs échappent aux parents',
  'Un petit filtre à éponge branché sur une pompe à air, réglé très doucement',
  'Une alimentation riche en proies vivantes ou congelées pour conditionner les adultes',
];

const MAT_CORYDORAS = [
  'Un bac bien oxygéné, avec du courant, et de l’eau un peu plus fraîche pour les changements d’eau (50 à 70 % du volume)',
  'Des proies vivantes ou congelées pour conditionner le groupe (vers de vase, vers blancs, daphnies)',
  'Un peu de bleu de méthylène ou des cônes d’aulne contre les moisissures, et une pipette pour retirer les œufs abîmés',
  'Une fine couche de sable au fond du bac d’élevage',
];

const MAT_NID_BULLES = [
  'Un bac de reproduction de faible hauteur (15 à 20 cm d’eau), avec couvercle bien ajusté pour garder l’air chaud et humide au-dessus de la surface',
  'Des plantes flottantes (ou un morceau de polystyrène) et des plantes à feuilles fines, pour que le mâle ancre son nid',
  'Un filtre à éponge doux, branché sur une pompe à air',
  'Des infusoires ou un aliment liquide pour alevins, puis des nauplies d’artémia',
];

const MAT_PONTE_MAILLE = [
  'Un bac de ponte tamisé, peu éclairé',
  'Un fond de maille, de gazon synthétique ou de mousse de Java, pour que les œufs échappent aux parents',
  'Un filtre à éponge ou une pierre à air, réglé doucement',
  'Des paramécies ou un aliment de 5 à 50 microns pour les premiers jours, puis des nauplies d’artémia',
];

const MAT_CLOWN = [
  'Un couple stable, acheté déjà formé ou grandi ensemble à partir de jeunes, de préférence issus d’élevage',
  'Un support de ponte : pot en terre cuite, carrelage ou pierre plate',
  'Un petit bac d’élevage d’environ 40 L, avec chauffage, diffuseur d’air et filtre à éponge mûri depuis au moins une semaine, éclairage très faible et parois masquées',
  'Des cultures de rotifères et de phytoplancton prêtes avant la ponte',
];

const ETAPES_CLOWN = [
  'Formez un couple stable : achetez un couple déjà formé ou faites grandir ensemble de jeunes poissons. Un jeune couple peut mettre un an ou deux avant de pondre, un couple établi beaucoup moins longtemps.',
  'Placez un pot en terre cuite, un carrelage ou une pierre plate : le couple nettoie la surface choisie (souvent l’intérieur d’un pot) avant de pondre.',
  'La femelle pond des centaines d’œufs orange que le mâle féconde puis ventile jusqu’à l’éclosion.',
  'Les œufs éclosent en 7 à 8 jours en général, le plus souvent de nuit. Le bac d’élevage et les rotifères doivent être prêts avant.',
  'Le soir de l’éclosion, coupez les pompes et attirez les larves avec une lampe de poche faible pour les rassembler, puis transférez-les dans le bac d’élevage.',
];

const ALEVINS_CLOWN =
  'Pendant les dix premiers jours, les larves ne mangent que des proies vivantes : des rotifères enrichis au phytoplancton (technique de l’eau verte). La métamorphose commence vers le 10e jour et se termine vers le 20e, quand les jeunes ressemblent à de petits adultes : c’est l’étape la plus délicate, qui demande un bac stable, nettoyé avant les jours 8 à 9, puis sans gros changement d’eau. Les nauplies d’artémia s’introduisent ensuite avec prudence, puis des aliments secs très fins à partir de deux semaines environ.';

const PREC_CLOWN =
  'Les difficultés fréquentes sont un mauvais taux d’éclosion, des larves qui ne se nourrissent pas et le passage aux nauplies d’artémia.';

const clown = (resume: string): ReproductionEspece =>
  r('Modérée', 'Œufs collés sur un support, gardés par le mâle', resume, MAT_CLOWN, ETAPES_CLOWN, ALEVINS_CLOWN, PREC_CLOWN);

const MAT_SEAHORSE = [
  'Un couple adulte, de préférence né en élevage',
  'Un bac de mise bas séparé, où le mâle est placé avant la naissance',
  'Des copépodes et des rotifères pour les premiers jours, puis des nauplies d’artémia enrichies',
  'Plus tard, des mysis vivantes et des cyclops, puis des mysis congelées',
];

const ETAPES_SEAHORSE = [
  'Réunissez un couple adulte : le mâle porte une poche incubatrice sous le ventre, la femelle un ovipositeur.',
  'La femelle dépose ses œufs dans la poche du mâle, qui les féconde et les garde.',
  'La gestation dure jusqu’à environ 3 semaines selon l’espèce et la température. Placez le mâle dans le bac de mise bas avant la naissance.',
  'Le mâle met bas de quelques jeunes à plusieurs centaines, parfois un millier.',
  'Retirez le mâle si besoin et occupez-vous tout de suite des jeunes : les premiers jours sont les plus critiques.',
];

const PREC_SEAHORSE =
  'Tous les hippocampes sont inscrits à l’annexe II de la CITES : le commerce international doit être légal et suivi. Renseignez-vous sur les documents nécessaires avant de céder des animaux.';

const TEXTE_CHIRURGIEN =
  'Seules huit espèces de chirurgiens ont été reproduites en captivité, en laboratoire ou à petite échelle par quelques producteurs : le chirurgien jaune n’a été élevé pour la première fois qu’en 2015 et le chirurgien bleu seulement en petits lots. Il n’existe pas de méthode à la portée d’un amateur, et les poissons vendus sont en pratique prélevés dans la nature.';

const TEXTE_LABRE =
  'Aucun labre d’ornement n’est produit commercialement : tous les labres du commerce sont prélevés dans la nature, et moins de dix espèces ont été reproduites en captivité. Il n’existe pas de méthode à la portée d’un amateur.';

const TEXTE_NON_DOCUMENTE =
  'À notre connaissance, aucune reproduction de cette espèce n’est documentée en aquarium amateur. La grande majorité des poissons marins d’ornement sont encore prélevés dans la nature : environ 398 espèces marines ont été reproduites en captivité, dont une quarantaine seulement sont couramment disponibles.';

const TEXTE_ANGE_NAIN =
  'Les poissons-anges nains (genre Centropyge) vivent en harem : ce sont des hermaphrodites protogynes, des femelles dont certaines deviennent mâles en l’absence de mâle dominant. Leurs œufs, fragiles, flottent grâce à une goutte d’huile, et l’élevage des larves est resté très difficile ; il n’a été réussi que dans des structures spécialisées, par exemple à Hawaï. Aucun protocole accessible à un amateur n’est publié.';

const TEXTE_DEMOISELLE_CHRYSIPTERA =
  'Parmi les 28 genres de demoiselles, seuls les poissons-clowns (Amphiprion et Premnas) sont élevés à l’échelle commerciale. Les tentatives d’élevage avec le genre Chrysiptera ont eu peu de succès : les larves, très petites à l’éclosion, ne peuvent pas manger les rotifères. Cette reproduction n’est pas réalisable par un amateur.';

const TEXTE_DASCYLLUS =
  'Les Dascyllus pondent en aquarium : dans un rapport d’éleveur sur le Dascyllus à trois points, un couple a pondu environ tous les 9 à 10 jours une masse d’environ 1 000 œufs sur une roche, que le mâle nettoie ; les œufs ont éclos en 4 à 5 jours, une trentaine de minutes après l’extinction des lumières. Mais les larves n’ont pas été élevées, et les tentatives d’élevage de Dascyllus ont eu peu de succès : le Dascyllus à trois bandes n’a été élevé qu’en laboratoire, avec du plancton sauvage. Cette reproduction n’est pas réalisable par un amateur.';

// ── Modèles communs aux fiches ajoutées le 01/12/2026 ──

const MAT_INCUBATEUR_MALAWI = [
  'Un harem : un mâle pour trois ou quatre femelles, dans un bac de roches riche en grottes',
  'Un petit bac de 40 à 60 L, bien cyclé, garni de cachettes, pour isoler la femelle avant la libération',
  'Nauplies d’artémia et paillettes ou granulés écrasés pour les alevins',
];

const ETAPES_INCUBATEUR_MALAWI = [
  'Formez un harem d’un mâle pour trois ou quatre femelles, pour répartir les assiduités du mâle.',
  'Le mâle prend ses plus belles couleurs et parade devant une grotte ou une petite cuvette de sable.',
  'La femelle pond quelques œufs à la fois et les reprend aussitôt en bouche, où le mâle les féconde.',
  'Repérez la femelle qui incube : gorge gonflée, elle se cache et refuse la nourriture pendant environ 3 semaines.',
  'Quelques jours avant la fin de l’incubation, déplacez-la doucement dans le petit bac. Après la libération des alevins, laissez-la se refaire une santé quelques jours avant de la remettre dans le groupe.',
];

const PREC_INCUBATEUR_MALAWI =
  'Ne mélangez pas des espèces ou des formes locales proches dans le même bac : les cichlidés du Malawi s’hybrident facilement, et les hybrides ne doivent pas être cédés comme des poissons purs.';

const malawi = (niveau: NiveauRepro, resume: string, alevins: string, precaution: string = PREC_INCUBATEUR_MALAWI): ReproductionEspece =>
  r(niveau, 'Incubation buccale maternelle', resume, MAT_INCUBATEUR_MALAWI, ETAPES_INCUBATEUR_MALAWI, alevins, precaution);

const ETAPES_CORYDORAS_PONTE = [
  'Gardez un groupe d’au moins 6 poissons, avec plus de mâles que de femelles si possible (2 mâles pour 1 femelle).',
  'Conditionnez le groupe une à deux semaines avec des proies vivantes ou congelées, plusieurs fois par jour.',
  'Faites un changement d’eau important (50 % environ) avec une eau 2 à 3 °C plus fraîche : cela imite la saison des pluies et déclenche souvent la ponte dans les heures qui suivent.',
  'Les poissons forment la position en « T » : la femelle recueille quelques œufs entre ses nageoires ventrales, puis les colle sur une vitre, une feuille ou le décor. L’opération se répète pendant une à deux heures.',
  'Décollez délicatement les œufs avec le doigt ou une carte et placez-les dans un récipient aéré avec l’eau du bac, ou retirez les adultes, qui mangent la ponte.',
];

const MAT_CAVERNE_PLECO = [
  'Un bac spécifique ou peu peuplé, avec un courant marqué et une eau chaude et très oxygénée',
  'Des grottes à entrée étroite (tubes en céramique, ardoise, bambou), au moins une par mâle, orientées vers le courant',
  'Des pastilles écrasées, des microvers et des nauplies d’artémia pour les jeunes',
];

const ETAPES_CAVERNE_PLECO = [
  'Installez un mâle et une ou plusieurs femelles adultes, avec plus de grottes que de poissons.',
  'Nourrissez-les généreusement et faites des changements d’eau importants et réguliers ; une eau un peu plus fraîche à l’occasion peut déclencher la ponte.',
  'Le mâle choisit une grotte, la nettoie et y attire une femelle, qui pond au fond de la cavité.',
  'Le mâle chasse la femelle et garde seul la ponte, qu’il ventile avec ses nageoires. Ne dérangez pas la grotte pendant cette période.',
  'Après l’éclosion, les larves restent dans la grotte jusqu’à la résorption de leur vésicule vitelline, puis sortent et se dispersent.',
];

const pleco = (niveau: NiveauRepro, resume: string, alevins: string, precaution?: string): ReproductionEspece =>
  r(niveau, 'Pondeur en caverne, soins paternels', resume, MAT_CAVERNE_PLECO, ETAPES_CAVERNE_PLECO, alevins, precaution);

const ETAPES_PONTE_DISPERSEE = [
  'Séparez mâles et femelles une à deux semaines et nourrissez-les abondamment de proies vivantes ou congelées.',
  'Remplissez le bac de ponte avec une eau douce et propre, à la bonne température, et garnissez le fond de mousse, de fibres ou d’une grille.',
  'Placez-y le couple (ou un mâle et deux femelles) le soir : la ponte a souvent lieu au petit matin.',
  'Retirez les adultes dès la fin de la ponte : ils mangent les œufs.',
  'Gardez le bac dans la pénombre pendant l’incubation et retirez les œufs blancs, morts ou moisis.',
];

const dispersee = (niveau: NiveauRepro, resume: string, alevins: string, precaution?: string): ReproductionEspece =>
  r(niveau, 'Ponte dispersée, sans soins parentaux', resume, MAT_PONTE_DISPERSEE, ETAPES_PONTE_DISPERSEE, alevins, precaution);

const MAT_PONDEUR_SUBSTRAT = [
  'Un couple formé, idéalement à partir d’un groupe de jeunes grandis ensemble',
  'Une pierre plate, une ardoise, une racine ou une grotte selon l’espèce, comme support de ponte',
  'Un bac assez grand pour que le couple défende un territoire sans blesser les autres poissons',
  'Nauplies d’artémia et nourriture en poudre pour les alevins',
];

const ETAPES_PONDEUR_SUBSTRAT = [
  'Laissez un couple se former au sein d’un petit groupe de jeunes, puis retirez les autres individus si le couple devient agressif.',
  'Nourrissez le couple de façon riche et variée et faites des changements d’eau réguliers.',
  'Le couple nettoie le support choisi, puis la femelle y colle ses œufs en rangées que le mâle féconde.',
  'Les deux parents gardent et ventilent la ponte, retirent les œufs morts, puis déplacent les larves dans de petites fosses.',
  'Quand les alevins nagent, les parents les conduisent en banc et les défendent. Laissez-les faire : c’est la meilleure garantie de survie.',
];

const substrat = (niveau: NiveauRepro, methode: string, resume: string, alevins: string, precaution?: string): ReproductionEspece =>
  r(niveau, methode, resume, MAT_PONDEUR_SUBSTRAT, ETAPES_PONDEUR_SUBSTRAT, alevins, precaution);

const MAT_NEOCARIDINA = [
  'Un bac bien cyclé et stable, planté de mousses, sans poissons prédateurs',
  'Un filtre à éponge, ou une mousse sur l’entrée du filtre, pour ne pas aspirer les jeunes',
  'Une eau sans cuivre (attention aux traitements contre les parasites et aux engrais)',
  'Nourriture fine pour crevettes et biofilm abondant pour les jeunes',
];

const ETAPES_NEOCARIDINA = [
  'Installez un groupe d’au moins 10 crevettes, pour être sûr d’avoir des deux sexes.',
  'Repérez les femelles : plus grandes, plus colorées, avec un abdomen plus large et souvent une « selle » jaune ou verte derrière la tête (les ovaires).',
  'Après la mue d’une femelle, les mâles la cherchent dans tout le bac : l’accouplement suit dans les heures qui viennent.',
  'La femelle porte ensuite 20 à 30 œufs sous l’abdomen pendant 3 à 4 semaines en les ventilant sans cesse.',
  'Les jeunes naissent déjà formés, comme des adultes miniatures, sans stade larvaire : laissez-les dans le bac.',
];

const ALEVINS_NEOCARIDINA =
  'Les jeunes vivent du biofilm et des débris dans la mousse. Complétez avec une poudre pour jeunes crevettes ou un aliment très fin, en petites quantités. Ils atteignent la maturité en 3 à 4 mois.';

const neocaridina = (resume: string, precaution: string): ReproductionEspece =>
  r('Très facile', 'Œufs portés par la femelle, développement direct', resume, MAT_NEOCARIDINA, ETAPES_NEOCARIDINA, ALEVINS_NEOCARIDINA, precaution);

const PREC_NEOCARIDINA =
  'Toutes les variétés de Neocaridina davidi se croisent entre elles : mélangez-les et la descendance reviendra en quelques générations à une couleur brune, proche de la forme sauvage. Une seule couleur par bac.';

const MAT_CARIDINA = [
  'Un bac spécifique, bien rodé, avec un sol actif qui maintient un pH acide',
  'Une eau osmosée reminéralisée avec un sel pour Caridina (GH 4 à 6, KH 0 à 1, TDS 120 à 180)',
  'Un filtre à éponge, des mousses et des feuilles mortes',
  'Une nourriture fine pour jeunes crevettes',
];

const ETAPES_CARIDINA = [
  'Installez un groupe d’au moins 10 crevettes dans un bac rodé depuis plusieurs semaines, aux paramètres très stables.',
  'Faites de petits changements d’eau réguliers (10 % par semaine) avec une eau préparée aux mêmes valeurs : les écarts provoquent des mues ratées et la perte des œufs.',
  'Après la mue d’une femelle, l’accouplement a lieu ; elle porte ensuite ses œufs environ 4 semaines sous l’abdomen.',
  'Ne déplacez pas une femelle grainée : le stress peut lui faire lâcher ses œufs.',
  'Les jeunes naissent déjà formés et restent cachés dans la mousse et le sol.',
];

const ALEVINS_CARIDINA =
  'Les jeunes se nourrissent du biofilm du sol actif et de la mousse. Ajoutez une poudre pour jeunes crevettes en très petite quantité. Évitez tout écart de paramètres pendant les premières semaines, période la plus délicate.';

const caridina = (niveau: NiveauRepro, resume: string, precaution: string): ReproductionEspece =>
  r(niveau, 'Œufs portés par la femelle, développement direct', resume, MAT_CARIDINA, ETAPES_CARIDINA, ALEVINS_CARIDINA, precaution);

const TEXTE_INVERTEBRE_LARVES =
  'Ses larves sont planctoniques et passent plusieurs semaines dans le plancton avant de se fixer ou de se transformer : leur élevage demande des cultures de phytoplancton et des installations spécialisées.';

export const REPRODUCTIONS: Record<string, ReproductionEspece> = {
  // ── Vivipares ──
  'guppy': r(
    'Très facile',
    'Vivipare',
    'Le guppy est vivipare : la femelle porte ses œufs dans son corps et met bas des alevins déjà formés, qui nagent dès la naissance. La gestation dure environ 4 semaines (25 à 35 jours en élevage) et une portée compte en général de 5 à 60 alevins.',
    MAT_VIVIPARE,
    [
      'Gardez plus de femelles que de mâles (au moins 2 femelles pour 1 mâle) : les mâles poursuivent les femelles sans relâche.',
      'Une seule fécondation suffit : la femelle stocke le sperme et peut donner plusieurs portées pendant 6 mois ou plus sans mâle. Pour contrôler les croisements, séparez les femelles des mâles dès que les sexes se distinguent.',
      'Repérez la gestation : la tache gravide sombre, derrière la nageoire anale, fonce et le ventre s’arrondit.',
      'Avant la mise bas, garnissez le bac de plantes denses et de plantes flottantes (ou préparez un bac de naissance planté).',
      'Après la naissance, retirez la femelle ou ramassez les alevins : les adultes mangent les petits.',
      'Élevez les alevins à part, avec une nourriture très fine plusieurs fois par jour.',
    ],
    'Les alevins nagent et mangent dès la naissance : nauplies d’artémia ou flocons pulvérisés, en petites quantités plusieurs fois par jour. Gardez-les séparés des adultes jusqu’à ce qu’ils soient trop gros pour être avalés.',
    'Une femelle enchaîne les portées : prévoyez à l’avance où placer les alevins avant de laisser un groupe se reproduire librement.',
  ),
  'molly-voile-noir': r(
    'Très facile',
    'Vivipare',
    'Le molly est vivipare et se reproduit très facilement dès que le groupe compte un mâle et plusieurs femelles. La gestation dure de 4 à 8 semaines selon la température et la variété, et la portée peut atteindre une centaine d’alevins, déjà assez gros pour accepter des nauplies d’artémia ou des flocons pulvérisés.',
    MAT_VIVIPARE,
    [
      'Formez un groupe avec un mâle pour 2 ou 3 femelles : les mâles sont très insistants.',
      'Garnissez le bac de plantes denses : sans cachettes, les alevins sont mangés par les adultes.',
      'Quand la femelle est visiblement ronde, installez-la seule dans un bac de naissance planté (les filets de ponte sont déconseillés : trop petits pour élever les alevins).',
      'Après la mise bas, remettez la femelle dans le bac principal sans attendre.',
      'Élevez les alevins à part ; une femelle peut avoir de nouvelles portées sans nouvel accouplement.',
    ],
    'Les alevins naissent assez gros : nauplies d’artémia ou flocons pulvérisés dès le premier jour, plusieurs fois par jour.',
    'Les mâles harcèlent les femelles : ne gardez jamais un mâle avec une seule femelle.',
  ),
  'molly-ballon': r(
    'Très facile',
    'Vivipare',
    'Variété ballon du molly, il se reproduit exactement comme les autres mollies : vivipare, gestation de 4 à 8 semaines selon la température, portées pouvant atteindre une centaine d’alevins.',
    MAT_VIVIPARE,
    [
      'Formez un groupe avec un mâle pour 2 ou 3 femelles pour répartir le harcèlement.',
      'Garnissez le bac de plantes denses et de plantes flottantes.',
      'Installez la femelle gestante seule dans un bac de naissance planté quand elle est bien ronde.',
      'Remettez-la dans le bac principal juste après la mise bas.',
      'Élevez les alevins à part avec des nauplies d’artémia ou des flocons pulvérisés.',
    ],
    'Les alevins naissent assez gros et mangent dès la naissance : nauplies d’artémia ou flocons pulvérisés plusieurs fois par jour.',
    'Les mâles harcèlent les femelles : ne gardez jamais un mâle avec une seule femelle.',
  ),
  'molly-voile-de-lyre': r(
    'Très facile',
    'Vivipare',
    'Le molly voile de lyre (forme à grandes nageoires du molly voilier) est vivipare. La gestation dure environ 4 semaines à 2 mois et une portée peut compter de 20 à 150 alevins. Il apprécie une eau dure et alcaline, parfois additionnée d’un peu de sel marin.',
    MAT_VIVIPARE,
    [
      'Gardez un mâle avec au moins 2 femelles (idéalement trois).',
      'Maintenez une eau dure et alcaline (KH élevé) ou ajoutez du sel marin pour aquarium : sans cela le molly voilier dépérit.',
      'Garnissez le bac de plantes denses : les alevins sont mangés par les adultes et les autres poissons.',
      'Installez la femelle gestante dans un bac de naissance planté, puis remettez-la dans le bac principal après la mise bas.',
      'Élevez les alevins à part.',
    ],
    'Les alevins naissent assez gros : nauplies d’artémia, microvers ou flocons pulvérisés dès la naissance.',
    'Les mâles sont très insistants : prévoyez toujours plusieurs femelles par mâle.',
  ),
  'platy': r(
    'Très facile',
    'Vivipare',
    'Le platy est vivipare : la gestation dure 4 à 6 semaines et la femelle met bas jusqu’à 80 alevins déjà assez gros pour manger de la nourriture en poudre ou des nauplies d’artémia. Les adultes mangent peu leurs petits, mais les autres poissons le feront.',
    MAT_VIVIPARE,
    [
      'Gardez plusieurs femelles par mâle : un mâle seul épuise une femelle.',
      'Garnissez le bac de plantes denses et de plantes flottantes pour offrir un refuge aux alevins.',
      'Repérez la femelle gestante (ventre rond, tache gravide sombre près de l’anale) et, si le bac est peuplé, installez-la seule dans un bac de naissance.',
      'Après la mise bas, remettez-la dans le bac principal.',
      'Nourrissez les alevins deux à trois fois par jour : ils grandissent vite.',
    ],
    'Les alevins sont assez gros pour accepter des nauplies d’artémia ou des flocons en poudre dès la naissance, deux à trois fois par jour.',
    'Le platy hybride facilement avec le xipho : séparez les deux espèces si vous voulez des lignées pures.',
  ),
  'xipho-porte-epee': r(
    'Très facile',
    'Vivipare',
    'Le xipho est vivipare. La gestation dure de 4 à 6 semaines et la femelle donne en général de 50 à 120 alevins d’environ 8 mm. Les adultes mangent volontiers les petits : séparer la femelle ou prévoir un bac très planté est indispensable.',
    MAT_VIVIPARE,
    [
      'Gardez un mâle avec deux ou trois femelles.',
      'Isolez la femelle gestante dès qu’elle est ronde, dans un bac de naissance garni de plantes flottantes (un panier de ponte peut servir de refuge, mais il est trop petit pour élever les alevins).',
      'Après la naissance, remettez la femelle dans le bac principal : les parents et les autres poissons mangent les petits.',
      'Élevez les alevins à part, plusieurs repas fins par jour.',
    ],
    'Les alevins mesurent environ 8 mm à la naissance : nauplies d’artémia ou flocons pulvérisés dès le premier jour.',
    'Certaines femelles peuvent changer de sexe en vieillissant : ne vous étonnez pas de voir apparaître un gonopode chez une ancienne femelle.',
  ),
  'endler': r(
    'Très facile',
    'Vivipare',
    'L’endler est vivipare : une femelle peut mettre bas toutes les 3 à 4 semaines (23 à 24 jours en moyenne), pour des portées plus petites que celles du guppy, de 5 à 25 alevins. Il hybride facilement avec le guppy.',
    MAT_VIVIPARE,
    [
      'Gardez uniquement des endlers dans le bac : les croisements avec les guppys donnent des descendants fertiles et la lignée pure disparaît.',
      'Installez des plantes denses et flottantes.',
      'Quand une femelle est visiblement gestante, déplacez-la dans un bac séparé pour la mise bas (les filets de ponte ne conviennent pas pour élever les alevins).',
      'Remettez-la dans le bac principal après la naissance : les adultes mangent rarement leurs petits.',
      'Les mâles prennent leurs couleurs en 3 à 5 semaines et les femelles peuvent avoir des petits dès 2 mois.',
    ],
    'Les alevins sont assez gros pour accepter nauplies d’artémia ou flocons pulvérisés dès la naissance ; nourrissez-les deux à trois fois par jour.',
    'Si vous ne voulez pas multiplier la population, achetez uniquement des mâles.',
  ),
  'xenotoca-poisson-a-queue-rouge': r(
    'Facile',
    'Vivipare',
    'Le xenotoca est un goodéidé vivipare : la gestation dure 7 à 8 semaines et les 5 à 50 alevins naissent gros, capables d’avaler la nourriture des adultes. Les parents mangent rarement leurs petits, mais les mâles peuvent être impétueux.',
    MAT_VIVIPARE,
    [
      'Gardez le groupe dans un aquarium d’espèce, avec beaucoup de plantes.',
      'Repérez la femelle au ventre arrondi : la gestation dure entre 7 et 8 semaines.',
      'Garnissez le bac de plantes denses : les alevins sont hardis et entrent en concurrence avec les autres poissons.',
      'Après la naissance, laissez les alevins grandir à part si le bac est peuplé.',
    ],
    'Les alevins sont assez gros pour accepter dès la naissance les mêmes aliments que les adultes (paillettes fines, nauplies, microvers).',
    'Le caractère du xenotoca est imprévisible : certains individus attaquent leurs voisins.',
  ),
  // ── Characidés ──
  'tetra-neon': r(
    'Difficile',
    'Pondeur d’œufs dispersés',
    'Le néon disperse ses œufs sans soin parental. Il pond de préférence dans une eau très douce et acide (pH 5,5 à 6,5, gH 1 à 5) à 26,5–29 °C, dans une pénombre presque totale : œufs et alevins sont sensibles à la lumière. Les œufs éclosent en 24 à 36 heures.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez mâles et femelles séparément, avec une alimentation variée riche en petites proies.',
      'Préparez le bac de ponte : eau douce et acide (pH 5,5 à 6,5, gH 1 à 5), 26,5 à 29 °C, éclairage très faible.',
      'Le soir, transférez la femelle la plus ronde et le mâle le mieux coloré. La ponte a lieu le lendemain matin. En groupe, comptez environ six individus de chaque sexe.',
      'Dès que les œufs sont repérés, retirez les adultes : ils mangent les œufs.',
      'Gardez le bac dans le noir : les œufs éclosent en 24 à 36 heures et les alevins nagent librement 3 à 4 jours plus tard.',
    ],
    'Pendant les premiers jours, donnez une nourriture de type infusoires, puis des microvers ou des nauplies d’artémia quand les alevins sont assez grands.',
    'Les œufs et les alevins craignent la lumière : n’allumez le bac qu’avec parcimonie.',
  ),
  'tetra-cardinal': r(
    'Difficile',
    'Pondeur d’œufs dispersés',
    'Le tétra cardinal est désormais élevé commercialement à grande échelle, mais une partie des poissons vendus reste pêchée dans la nature. La ponte demande une eau douce et acide (pH 5,5 à 6,5, gH 1 à 5), 26,5 à 29 °C et très peu de lumière. Les œufs éclosent en 24 à 36 heures.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez mâles et femelles séparément.',
      'Préparez un bac de ponte tamisé : eau douce et acide (pH 5,5 à 6,5, gH 1 à 5), 26,5 à 29 °C.',
      'Le soir, placez un couple choisi (femelle bien ronde, mâle bien coloré) dans le bac de ponte : ils pondent généralement vers minuit.',
      'Retirez les adultes dès que les œufs apparaissent : ils les mangent. Dans un bac très planté, on peut les laisser et aspirer les alevins au fur et à mesure.',
      'Maintenez le noir : les œufs éclosent en 24 à 36 heures, les alevins nagent librement 3 à 4 jours plus tard.',
    ],
    'Donnez des infusoires pendant les premiers jours, puis des microvers ou des nauplies d’artémia.',
    'Les œufs et les alevins sont sensibles à la lumière : gardez le bac sombre.',
  ),
  'tetra-citron': r(
    'Modérée',
    'Pondeur d’œufs dispersés',
    'Le tétra citron disperse ses œufs sans soin parental. Il faut un petit bac de ponte très tamisé, rempli d’eau mûre légèrement acide à neutre, et une température dans le haut de sa plage (jusqu’à 28 °C).',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez les adultes avec une alimentation variée et riche en proies.',
      'Préparez un bac de ponte plus petit, rempli d’eau mûre légèrement acide à neutre, très peu éclairé, avec filtre à éponge et maille ou plantes fines au fond.',
      'Introduisez un couple, ou un ou deux mâles avec plusieurs femelles, une fois les adultes en forme.',
      'Laissez-les jusqu’à ce que les œufs soient repérés, en général le lendemain matin, puis retirez les adultes pour protéger les œufs.',
      'Surveillez l’éclosion et préparez la première nourriture des alevins.',
    ],
    'Les alevins se nourrissent d’abord de paramécies ou d’un aliment sec de 5 à 50 microns, puis de nauplies d’artémia et de microvers quand ils sont assez grands.',
    'L’éclosion n’est pas précisément documentée pour cette espèce : retirez les adultes et suivez le développement des œufs sans les exposer à la lumière.',
  ),
  'tetra-rouge-minor': r(
    'Facile',
    'Pondeur d’œufs dispersés',
    'Le tétra rouge se reproduit souvent seul : quelques alevins peuvent apparaître dans un bac mûr sans intervention. Pour en obtenir davantage, il pond ses œufs dispersés dans un bac tamisé, sans soin parental, dans une eau légèrement acide à neutre.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez bien les adultes : ils pondent souvent.',
      'Préparez un petit bac de ponte rempli d’eau mûre, très peu éclairé, avec maille ou plantes fines au fond et filtre à éponge.',
      'Choisissez une température dans le haut de sa plage (jusqu’à 28 °C) et une eau légèrement acide à neutre.',
      'Introduisez un couple, ou un ou deux mâles avec plusieurs femelles.',
      'Retirez les adultes dès que des œufs apparaissent, en général le lendemain matin.',
    ],
    'Les alevins se nourrissent d’abord de paramécies ou d’un aliment sec de 5 à 50 microns, puis de nauplies d’artémia et de microvers.',
  ),
  'tetra-empereur': r(
    'Modérée',
    'Pondeur d’œufs dispersés',
    'Le tétra empereur pond ses œufs un peu à la fois, ce qui peut durer plusieurs heures. Il lui faut une eau douce et acide (pH 6,0 à 7,0, gH 1 à 10) à 24–26,5 °C et un bac de ponte d’environ 40 × 20 × 20 cm. Les œufs éclosent en 24 à 36 heures.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez mâles et femelles dans des bacs séparés.',
      'Préparez un bac d’environ 40 × 20 × 20 cm, très peu éclairé, avec filtre à éponge doux, eau douce et acide (pH 6,0 à 7,0, gH 1 à 10), 24 à 26,5 °C.',
      'Le soir, placez la femelle la plus ronde et le mâle le mieux coloré dans le bac. Ils pondent le lendemain matin, quelques œufs à la fois.',
      'Si aucun œuf n’apparaît après quelques jours, essayez un autre couple. En groupe (six de chaque sexe), prévoyez un bac plus grand pour que les mâles gardent leur territoire.',
      'Retirez les adultes dès que les œufs sont repérés : ils les mangent volontiers.',
      'Les œufs éclosent en 24 à 36 heures ; les alevins nagent librement 4 à 5 jours plus tard.',
    ],
    'Donnez une nourriture de type infusoires pendant la première semaine environ, puis des microvers ou des nauplies d’artémia.',
  ),
  'tetra-glowlight': r(
    'Modérée',
    'Pondeur d’œufs dispersés',
    'Le tétra glowlight pond dans une eau douce et acide (pH 5,5 à 6,5, gH 1 à 5) à 26,5–29 °C. Une femelle produit en moyenne 120 à 150 œufs, qui éclosent en 24 à 36 heures. Œufs et alevins sont sensibles à la lumière.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez bien le groupe avec beaucoup de petites proies vivantes ou congelées.',
      'Préparez un bac d’environ 45 × 25 × 25 cm, très peu éclairé, rempli d’eau douce et acide (pH 5,5 à 6,5, gH 1 à 5), à 26,5–29 °C, avec fond de maille ou plantes fines. L’eau d’osmose ou filtrée sur tourbe aide.',
      'Placez le soir un couple (femelle bien ronde, mâle bien coloré), ou un groupe d’environ six de chaque sexe. La ponte a lieu le lendemain matin, et le couple se retourne parfois complètement pendant la ponte.',
      'Retirez les adultes dès que les œufs sont repérés.',
      'Maintenez le bac dans l’obscurité : éclosion en 24 à 36 heures, nage libre 3 à 4 jours plus tard.',
    ],
    'Infusoires pendant les premiers jours, puis microvers ou nauplies d’artémia.',
  ),
  'tetra-a-queue-rouge': r(
    'Très difficile',
    'Pondeur d’œufs dispersés',
    'Le tétra nez rouge est réputé très difficile à reproduire, et l’élevage des alevins l’est encore davantage. Il lui faut une eau très douce et acide (pH 5,5 à 6,5, dH 1 à 4) à 27–28 °C, quelques œufs étant lâchés au fond ou dans des plantes fines. Les alevins éclosent en 30 à 36 heures.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez le groupe avec des vers blancs et d’autres proies vivantes ou congelées.',
      'Préparez un bac de ponte très peu éclairé, avec fond de maille ou plantes fines, eau très douce et acide (pH 5,5 à 6,5, dH 1 à 4), 27 à 28 °C.',
      'Placez un couple choisi dans le bac. Quelques œufs sont lâchés, au fond ou dans les plantes.',
      'Retirez les parents après la ponte : ils mangent les œufs.',
      'Les alevins éclosent en 30 à 36 heures et nagent librement après 4 jours.',
    ],
    'Les alevins ne peuvent d’abord manger que de minuscules organismes (infusoires) : leur élevage est délicat.',
    'Réservé aux aquariophiles expérimentés : ne tentez pas la reproduction sans maîtriser l’eau très douce et l’élevage d’infusoires.',
  ),
  'tetra-buenos-aires-albinos': r(
    'Facile',
    'Pondeur d’œufs dispersés',
    'Le tétra de Buenos Aires est un pondeur d’œufs dispersés sans soin parental. Une femelle bien nourrie peut pondre jusqu’à 2 000 œufs pendant 2 à 4 heures, qui éclosent en 24 à 36 heures. Une eau légèrement acide à neutre convient.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez les adultes ensemble avec une alimentation riche.',
      'Préparez un bac de ponte plus petit, rempli d’eau mûre légèrement acide à neutre, très peu éclairé, avec fond de maille ou plantes fines et filtre à éponge.',
      'Introduisez un couple, ou un ou deux mâles avec plusieurs femelles. Les œufs sont repérés le lendemain matin ; la ponte dure 2 à 4 heures.',
      'Retirez les adultes dès que les œufs sont repérés.',
      'Les œufs éclosent en 24 à 36 heures ; les larves portent encore un gros sac vitellin.',
    ],
    'Paramécies ou aliment sec de 5 à 50 microns au début, puis nauplies d’artémia et microvers.',
    'Cette espèce grignote les plantes tendres et peut devenir turbulente : prévoyez un bac assez grand pour le groupe.',
  ),
  'tetra-rouge-du-congo': r(
    'Difficile',
    'Pondeur d’œufs dispersés',
    'Le tétra du Congo pond jusqu’à 300 gros œufs sur plusieurs jours (100 à 200 est plus courant). Beaucoup d’œufs moisissent dans les 24 à 48 heures et doivent être retirés à la pipette, et l’éclosion prend environ 6 jours.',
    MAT_PONTE_DISPERSEE,
    [
      'Conditionnez le groupe avec des proies vivantes et congelées, puis choisissez le mâle le plus coloré et la femelle la plus ronde.',
      'Préparez un petit bac de ponte avec fond de maille, éclairage faible, plantes en touffes et eau douce, légèrement en dessous de la neutralité.',
      'Placez le couple dans le bac : la femelle pond sur plusieurs jours.',
      'Retirez régulièrement les œufs moisis avec une longue pipette, surtout pendant les 24 à 48 premières heures.',
      'Les œufs éclosent en environ 6 jours.',
    ],
    'Quand le sac vitellin est résorbé (environ 24 heures après l’éclosion), donnez des infusoires ; 2 à 3 jours plus tard, passez aux nauplies d’artémia ou aux microvers.',
    'Surveillez la qualité de l’eau : le développement des œufs est long, d’où le risque de moisissures.',
  ),
  // ── Corydoras, loches et autres poissons de fond ──
  'corydoras-bronze': r(
    'Facile',
    'Pondeur de petits œufs collants',
    'Le corydoras bronzé pond de petits œufs collés sur la vitre ou le décor après un gros changement d’eau fraîche, avec deux mâles pour une femelle. Les œufs éclosent en 3 à 4 jours.',
    MAT_CORYDORAS,
    [
      'Formez un groupe avec deux mâles pour une femelle et nourrissez-le avec des proies vivantes, congelées et sèches.',
      'Quand les femelles sont visiblement pleines d’œufs, changez 50 à 70 % de l’eau avec une eau plus fraîche, augmentez l’oxygénation et le courant.',
      'Répétez chaque jour jusqu’à la ponte. Les œufs sont déposés sur la vitre en général (des plantes à feuilles fines ou des fibres de ponte conviennent aussi).',
      'Une fois la ponte finie, retirez les adultes ou les œufs : ils les mangent. Les œufs se décollent en les roulant doucement avec le doigt sur la vitre vers un bac rempli de la même eau, bien oxygéné.',
      'Ajoutez quelques gouttes de bleu de méthylène ou un cône d’aulne et retirez les œufs blancs et moisis.',
      'Les œufs éclosent en 3 à 4 jours.',
    ],
    'Une fois le sac vitellin résorbé, donnez des microvers ou des nauplies d’artémia. Les alevins semblent moins sensibles aux maladies sur une fine couche de sable que sur un fond nu.',
  ),
  'corydoras-panda': r(
    'Modérée',
    'Pondeur de petits œufs collants',
    'Le corydoras panda pond ses œufs un à un, en général sur la vitre. Il se reproduit à environ 24 °C et pH 6,5, après des changements d’eau plus fraîche. Beaucoup de corydoras pondent surtout à certaines saisons : si l’été échoue, recommencez en hiver.',
    MAT_CORYDORAS,
    [
      'Gardez deux mâles par femelle et nourrissez avec des proies variées (vivantes, congelées, sèches).',
      'Quand les femelles sont pleines d’œufs, changez 50 à 70 % de l’eau avec de l’eau plus fraîche (environ 24 °C, pH 6,5), augmentez l’oxygénation et le courant, et répétez chaque jour jusqu’à la ponte.',
      'La femelle dépose les œufs un à un sur la vitre, souvent là où le courant est assez fort.',
      'Retirez les adultes ou décollez les œufs avec le doigt pour les mettre dans un bac rempli de la même eau, bien oxygéné.',
      'Ajoutez du bleu de méthylène ou un cône d’aulne et retirez les œufs moisis.',
      'Les œufs éclosent en 3 à 5 jours.',
    ],
    'Après la résorption du sac vitellin, donnez des infusoires quelques jours, puis des microvers ou des nauplies d’artémia. Une fine couche de sable limite les maladies.',
  ),
  'corydoras-pygmee': r(
    'Modérée',
    'Pondeur de petits œufs collants',
    'Le corydoras pygmée suit le même schéma que les autres corydoras : un groupe avec deux mâles pour une femelle, de l’eau fraîche et du courant pour déclencher la ponte, des œufs déposés un à un sur la vitre, qui éclosent en 3 à 5 jours.',
    MAT_CORYDORAS,
    [
      'Gardez deux mâles pour une femelle ; conditionnez avec des proies variées.',
      'Quand les femelles sont pleines d’œufs, changez 50 à 70 % de l’eau avec de l’eau plus fraîche (environ 24 °C, pH 6,5), augmentez oxygénation et courant, et répétez chaque jour.',
      'Les œufs sont déposés un à un sur la vitre. Surveillez-les : les adultes les mangent.',
      'Retirez les adultes, ou déplacez les œufs dans un bac rempli de la même eau, bien oxygéné.',
      'Ajoutez du bleu de méthylène et retirez les œufs moisis.',
      'Éclosion en 3 à 5 jours.',
    ],
    'Une fois le sac vitellin résorbé, infusoires pendant quelques jours puis microvers ou nauplies d’artémia ; une fine couche de sable limite les maladies.',
  ),
  'corydoras-de-sterba': r(
    'Modérée',
    'Pondeur de petits œufs collants',
    'Le corydoras de Sterba est difficile à faire pondre : un gros changement d’eau plus fraîche suivi d’une remontée progressive de la température vers 28 °C peut déclencher la ponte. Les œufs semi-collants sont fixés aux plantes, au décor ou à la vitre, et éclosent en environ 5 jours.',
    MAT_CORYDORAS,
    [
      'Gardez deux mâles pour une femelle, avec des proies vivantes ou congelées.',
      'Faites un gros changement d’eau avec une eau un peu plus fraîche, puis laissez la température remonter lentement jusque vers 28 °C.',
      'Le couple se place en « T » : le mâle féconde les œufs tenus entre les nageoires pelviennes de la femelle, qui les fixe sur plantes, décor ou vitre. Le cycle se répète.',
      'Quand la ponte est terminée, retirez les adultes pour éviter qu’ils mangent les œufs, ou déplacez les œufs.',
      'Les œufs éclosent en 3 à 5 jours ; retirez les œufs moisis.',
      'Les alevins nagent quelques jours après l’éclosion.',
    ],
    'Donnez des poudres très fines puis des nauplies d’artémia aux alevins quand ils nagent librement.',
  ),
  'poisson-chat-corydoras-venezuela': r(
    'Modérée',
    'Pondeur de petits œufs collants',
    'Le corydoras du Venezuela suit le schéma du genre : un groupe conditionné avec des proies vivantes ou congelées, et un changement d’eau pour déclencher la ponte. Des reproducteurs ont pondu le lendemain d’un changement d’eau, à pH 7, 24 °C environ.',
    MAT_CORYDORAS,
    [
      'Conditionnez le groupe avec des vers de vase, vers blancs, daphnies ou tubifex.',
      'Faites un gros changement d’eau un peu plus fraîche, avec des paramètres proches de son habitat naturel (pH 7, eau moyennement dure, environ 24 °C).',
      'La ponte a lieu en général le lendemain d’un changement d’eau ; surveillez les œufs.',
      'Retirez les adultes ou déplacez les œufs dans un bac rempli de la même eau, bien oxygéné.',
      'Retirez les œufs moisis.',
    ],
    'Microvers ou nauplies d’artémia pour les alevins, une fois le sac vitellin résorbé.',
    'Les détails de l’incubation ne sont pas documentés aussi précisément que pour d’autres corydoras : observez vos œufs et notez leurs délais.',
  ),
  'loche-clown': nr(
    'Impossible en captivité',
    'La loche clown ne se reproduit pas en aquarium d’amateur : aucune reproduction n’y est connue. Les poissons du commerce sont soit capturés à l’état sauvage, soit produits dans des élevages d’Asie du Sud-Est et d’Europe de l’Est qui utilisent des hormones. Mieux vaut choisir des sujets d’élevage plutôt que sauvages.',
    'Ne tentez pas de reproduction : elle repose sur des traitements hormonaux et du matériel d’élevage.',
  ),
  'loche-kuhli': nr(
    'Très difficile',
    'La reproduction de la loche kuhli en aquarium reste occasionnelle : quelques aquariophiles ont trouvé de jeunes poissons dans un bac planté de mousse de Java, d’anubias et de bois, mais il n’existe pas de méthode fiable et reproductible. La ponte et l’incubation ne sont pas bien documentées.',
    'Si vous voyez de jeunes loches, déplacez les adultes quelques semaines : ils pourraient manger les petits.',
  ),
  'poisson-clown-loche-yoyo': nr(
    'Très difficile',
    'La loche yoyo ne se reproduit pas en aquarium d’amateur : aucune reproduction n’a été rapportée en aquarium privé. Une partie des poissons du commerce provient d’élevages commerciaux utilisant des hormones, qui ont aussi produit des hybrides.',
    'Ne tentez pas de reproduction : elle repose sur des traitements hormonaux.',
  ),
  // ── Labyrinthidés ──
  'combattant-betta': r(
    'Modérée',
    'Nid de bulles, soins paternels',
    'Le mâle du combattant construit un nid de bulles à la surface, ramasse les œufs à mesure qu’ils tombent et les garde. La femelle doit être retirée dès la fin de la ponte. Une ponte compte environ 300 à 500 œufs, qui éclosent en 24 à 36 heures.',
    MAT_NID_BULLES,
    [
      'Préparez un petit bac de 4 à 20 L, avec des plantes flottantes ou un morceau de polystyrène pour que le mâle accroche son nid.',
      'Placez un mâle et une femelle ensemble : la ponte a lieu en général dans les 1 à 3 jours qui suivent.',
      'Le mâle bâtit le nid de bulles à la surface, enlace la femelle sous le nid, puis place chaque œuf dans le nid à mesure qu’ils tombent.',
      'Retirez la femelle une fois la ponte terminée : le mâle ne la tolère plus.',
      'Le mâle surveille les œufs et les larves. Les œufs éclosent en 24 à 36 heures ; retirez-le à ce moment-là.',
      'Les larves absorbent leur sac vitellin en environ 3 jours.',
    ],
    'Dès que le sac vitellin est résorbé (environ 3 jours après l’éclosion), donnez des infusoires, puis des nauplies d’artémia, avant de passer progressivement à des flocons ou granulés fins.',
    'Ne laissez jamais le mâle et la femelle ensemble sans surveillance après la ponte.',
  ),
  'gourami-nain': r(
    'Modérée',
    'Nid de bulles, soins paternels',
    'Le gourami nain est un pondeur en nid de bulles : le mâle construit un radeau de bulles à la surface, puis garde la ponte (jusqu’à 700 œufs). Les œufs éclosent en moins de 36 heures. Les plantes fines et flottantes sont indispensables à la réussite.',
    MAT_NID_BULLES,
    [
      'Baissez le niveau d’eau à 15–20 cm et montez la température à 26,5–29 °C.',
      'Ajoutez de grosses touffes de cératophylle ou d’autres plantes fines, plus des plantes flottantes comme le riccia : elles sont indispensables au succès.',
      'Quand la femelle est prête, le mâle construit son nid de bulles à la surface puis prend en charge la ponte.',
      'Retirez la femelle dès la fin de la ponte : le mâle ne la tolère plus et pourrait la blesser.',
      'Les œufs éclosent en général en 36 heures et le nid se désagrège. Le mâle peut rester les deux premiers jours, jusqu’à la résorption du sac vitellin.',
    ],
    'Donnez des infusoires pendant la première semaine environ, puis des microvers ou des nauplies d’artémia.',
  ),
  'gourami-miel': r(
    'Facile',
    'Nid de bulles, soins paternels',
    'Le gourami miel construit un petit nid de bulles sans matière végétale, souvent sous une grande feuille ou dans un coin du bac. Les œufs éclosent en 24 à 36 heures ; les alevins, très petits, ont besoin d’une couche d’air chaud et humide à la surface pour développer leur organe labyrinthique.',
    MAT_NID_BULLES,
    [
      'Garnissez le bac de plantes flottantes ou à tiges qui atteignent la surface, avec une filtration douce et un couvercle bien ajusté.',
      'Le mâle construit d’abord un petit nid de bulles, puis fait la cour aux femelles prêtes à pondre.',
      'Après une longue parade, le couple s’enlace sous le nid et libère œufs et laitance ; le mâle ramasse les œufs et les place dans le nid. Plusieurs pontes peuvent se suivre.',
      'Quand il n’y a plus d’œufs, la femelle est chassée : retirez-la.',
      'Le mâle garde le nid jusqu’à l’éclosion (24 à 36 heures), puis vous pouvez le retirer. Les alevins nagent librement 24 à 48 heures plus tard.',
    ],
    'Infusoires ou aliment liquide pendant la première semaine, puis nauplies d’artémia ou microvers. Les jeunes sont très sensibles aux variations de température et de qualité de l’eau : faites de petits changements d’eau doux.',
    'Gardez une couche d’air chaud et humide au-dessus de l’eau : sans elle, l’organe labyrinthique des alevins peut mal se développer.',
  ),
  'gourami-perle': r(
    'Modérée',
    'Nid de bulles, soins paternels',
    'Le gourami perlé construit un large nid de bulles, parfois d’environ 25 cm, ancré dans les plantes flottantes. Après une parade active, le couple pond 200 à 300 œufs transparents ; l’éclosion prend 20 à 30 heures et les alevins restent 4 à 5 jours dans le nid.',
    MAT_NID_BULLES,
    [
      'Préparez un bac d’espèce avec beaucoup de plantes flottantes, qui serviront d’ancrage au nid.',
      'Le mâle construit un grand nid de bulles à la surface.',
      'Après une parade active, le couple pond environ 200 à 300 œufs transparents. La ponte peut se poursuivre pendant des semaines.',
      'Dès que le mâle garde les œufs, retirez tous les autres poissons, y compris la femelle.',
      'Les œufs éclosent en 20 à 30 heures ; les alevins restent dans le nid 4 à 5 jours.',
      'Retirez le mâle quand les alevins nagent librement.',
    ],
    'Les premiers jours, donnez des paramécies, des rotifères ou des infusoires, puis des nauplies d’artémia.',
  ),
  'gourami-dore': r(
    'Facile',
    'Nid de bulles, soins paternels',
    'Le gourami doré (gourami à trois taches) construit un nid de bulles dans les plantes flottantes. Une ponte compte 500 à 1 200 œufs, qui éclosent en 20 à 30 heures ; les alevins nagent librement 4 à 5 jours plus tard.',
    MAT_NID_BULLES,
    [
      'Réduisez la hauteur d’eau à 15–20 cm, avec beaucoup de plantes flottantes et une filtration douce.',
      'Prévoyez 2 ou 3 femelles par mâle : il peut être dur avec une femelle qui n’est pas prête.',
      'Quand une femelle est pleine d’œufs, le mâle construit un grand nid dans les plantes flottantes et y ajoute des morceaux de plantes.',
      'Pendant la ponte, sous le nid, le mâle ramasse les œufs flottants et les place dans le nid. Retirez la femelle dès la fin de la ponte : elle risque d’être sérieusement blessée.',
      'Les œufs éclosent en 20 à 30 heures, pendant que le mâle garde le nid. Retirez-le quand les alevins nagent librement (4 à 5 jours plus tard).',
    ],
    'Infusoires ou aliment liquide pendant la première semaine, puis nauplies d’artémia, microvers et flocons en poudre. Triez les alevins selon leur taille : sans cela, le cannibalisme est fréquent.',
  ),
  'blue-gourami': r(
    'Facile',
    'Nid de bulles, soins paternels',
    'Le gourami bleu est une variété du gourami à trois taches et se reproduit de la même façon : nid de bulles dans les plantes flottantes, 500 à 1 200 œufs par ponte, éclosion en 20 à 30 heures, alevins nageant 4 à 5 jours plus tard.',
    MAT_NID_BULLES,
    [
      'Réduisez la hauteur d’eau à 15–20 cm, avec beaucoup de plantes flottantes et une filtration douce.',
      'Prévoyez 2 ou 3 femelles par mâle.',
      'Quand la femelle est pleine d’œufs, le mâle construit un grand nid dans les plantes flottantes.',
      'Retirez la femelle dès la fin de la ponte : le mâle peut la blesser sérieusement.',
      'Les œufs éclosent en 20 à 30 heures ; retirez le mâle quand les alevins nagent librement.',
    ],
    'Infusoires la première semaine, puis nauplies d’artémia, microvers et flocons en poudre. Triez les alevins selon leur taille pour limiter le cannibalisme.',
  ),
  'gourami-geant': nr(
    'Très difficile',
    'Le gourami géant se reproduit surtout en bassin d’élevage : il construit un nid de fibres végétales, le mâle devient presque noir, et les œufs éclosent en environ 24 heures. L’espèce atteint le plus souvent 45 cm (jusqu’à 80 cm) : aucun aquarium domestique ne permet de la faire se reproduire.',
    'Ne prévoyez pas d’élevage en aquarium d’appartement.',
  ),
  // ── Cyprinidés ──
  'danio-zebre': r(
    'Très facile',
    'Pondeur d’œufs dispersés',
    'Le danio zébré dissémine ses œufs sans soin parental. Il suffit de lui proposer un bac de ponte peu éclairé, avec un fond de maille, et de déclencher la ponte par des ajouts d’eau fraîche. Les œufs éclosent en 24 à 36 heures.',
    MAT_PONTE_MAILLE,
    [
      'Conditionnez le groupe avec de petites proies vivantes ou congelées.',
      'Préparez un ou plusieurs bacs à moitié remplis, très peu éclairés, avec un fond de maille, de gazon synthétique ou de mousse de Java, un petit filtre dont le courant longe le bac, une eau légèrement acide à neutre et une température dans le haut de la plage 18–25 °C.',
      'Quand les femelles sont pleines d’œufs, placez un ou deux couples dans chaque bac.',
      'Ajoutez un peu d’eau fraîche toutes les quelques heures pour compléter progressivement le niveau : cela déclenche la ponte, en général le lendemain matin. Une femelle qui a pondu est visiblement plus fine.',
      'Retirez les adultes au bout d’un ou deux jours : ils mangent les œufs. Remplacez alors le filtre par un filtre à éponge pour ne pas aspirer les alevins.',
      'Les œufs éclosent en 24 à 36 heures ; les alevins nagent quelques jours plus tard.',
    ],
    'Paramécies ou aliment sec très fin (5 à 50 microns) au début, puis nauplies d’artémia ou microvers quand les alevins sont assez grands.',
  ),
  'danio-leopard': r(
    'Très facile',
    'Pondeur d’œufs dispersés',
    'Le danio léopard est une variété du danio zébré et se reproduit de la même façon : pondeur d’œufs dispersés sans soin parental, ponte déclenchée par des ajouts d’eau fraîche, éclosion en 24 à 36 heures.',
    MAT_PONTE_MAILLE,
    [
      'Conditionnez le groupe avec de petites proies vivantes ou congelées.',
      'Préparez un ou plusieurs bacs à moitié remplis, très peu éclairés, avec un fond de maille ou de mousse de Java, un filtre doux, une eau légèrement acide à neutre et une température dans le haut de la plage 18–25 °C.',
      'Placez un ou deux couples dans chaque bac quand les femelles sont pleines.',
      'Ajoutez un peu d’eau fraîche toutes les quelques heures : la ponte a lieu en général le lendemain matin.',
      'Retirez les adultes au bout d’un ou deux jours et remplacez le filtre par une éponge.',
      'Éclosion en 24 à 36 heures.',
    ],
    'Paramécies ou aliment sec très fin (5 à 50 microns) au début, puis nauplies d’artémia ou microvers.',
  ),
  'barbus-de-sumatra': r(
    'Facile',
    'Pondeur d’œufs dispersés',
    'Le barbus de Sumatra disperse ses œufs sans soin parental dans un bac de ponte peu éclairé, au fond protégé par une maille. Les œufs éclosent en 24 à 48 heures et les alevins nagent environ 24 heures plus tard.',
    MAT_PONTE_MAILLE,
    [
      'Conditionnez le groupe ensemble. Vous pouvez aussi garder environ six individus de chaque sexe dans un bac plus grand.',
      'Préparez un bac de ponte rempli d’eau mûre, peu éclairé, au fond de maille ou de gazon synthétique, avec une eau légèrement acide à neutre et une température dans le haut de la plage 20–26 °C.',
      'Quand les femelles sont pleines, introduisez un ou deux couples : la ponte a lieu en général le lendemain matin.',
      'Retirez les adultes après la ponte.',
      'Les œufs éclosent en 24 à 48 heures ; les alevins nagent environ 24 heures plus tard.',
    ],
    'Infusoires pendant les premiers jours, puis microvers ou nauplies d’artémia quand les alevins sont assez grands.',
  ),
  'barbus-rose': r(
    'Facile',
    'Pondeur d’œufs dispersés',
    'Le barbus rosé disperse ses œufs sans soin parental. La ponte a lieu en général le lendemain matin, dans un bac de ponte peu éclairé. Les œufs éclosent en 24 à 48 heures.',
    MAT_PONTE_MAILLE,
    [
      'Conditionnez le groupe ; vous pouvez aussi garder environ six individus de chaque sexe dans un bac plus grand.',
      'Préparez un bac d’eau mûre, peu éclairé, au fond de maille, avec une eau légèrement acide à neutre et une température dans le haut de la plage 16–24 °C.',
      'Quand les femelles sont pleines d’œufs, introduisez un ou deux couples.',
      'Retirez les œufs ou les adultes dès que les œufs sont repérés : les adultes les mangent probablement.',
      'Les œufs éclosent en 24 à 48 heures ; les alevins nagent environ 24 heures plus tard.',
    ],
    'Infusoires pendant quelques jours, puis microvers ou nauplies d’artémia.',
  ),
  'barbus-cerise': r(
    'Modérée',
    'Pondeur sur plantes',
    'Le barbus cerise pond de petits groupes d’œufs collants (1 à 3 à la fois) jusqu’à 200 à 300 œufs au total, dans un bac très planté, à 26–27 °C et pH 6,0 à 6,5. Les œufs éclosent en environ 24 heures.',
    [
      'Un bac de ponte très planté (plantes fines ou fils de ponte)',
      'Des vers blancs pour nourrir les parents pendant la ponte',
      'Des nauplies d’artémia fraîchement écloses et des flocons écrasés pour les alevins',
    ],
    [
      'Installez un couple dans un bac de ponte très planté, à 26–27 °C, pH 6,0 à 6,5 et dureté de 4 à 10 °dH.',
      'Donnez aux parents des vers blancs pendant la ponte : ils mangent moins leurs œufs.',
      'À chaque rapprochement, 1 à 3 œufs sont pondus, collés aux plantes fines ou aux fils de ponte, jusqu’à un total de 200 à 300 œufs.',
      'Retirez le couple une fois la ponte terminée.',
      'Les œufs éclosent après environ 24 heures ; les alevins nagent librement 2 à 3 jours plus tard.',
    ],
    'Nauplies d’artémia fraîchement écloses et flocons écrasés.',
  ),
  'rasbora-arlequin': r(
    'Difficile',
    'Œufs collés sous une feuille',
    'Le rasbora arlequin colle ses œufs sous une large feuille et est souvent réputé difficile à reproduire. L’eau doit être douce et acide (pH 5,0 à 6,0, 1 à 5 °dH). L’incubation dure 24 à 48 heures et les alevins nagent librement environ une semaine plus tard.',
    MAT_PONTE_MAILLE,
    [
      'Choisissez des adultes d’un an ou plus : les poissons plus jeunes pondent moins souvent et moins.',
      'Préparez un bac de ponte très peu éclairé avec une grosse touffe de plante à larges feuilles (Microsorium, Cryptocoryne, ou un substitut artificiel), un fond nu ou de maille, et un petit filtre à éponge facultatif.',
      'Réglez l’eau : pH 5,0 à 6,0, 1 à 5 °dH, température dans le haut de la plage 21–28 °C.',
      'La femelle choisit la face inférieure d’une feuille : le couple pond à l’envers et fixe les œufs sous la feuille.',
      'Retirez les adultes ou les œufs sans attendre : les adultes mangent tous les œufs qu’ils trouvent.',
      'L’incubation dure en général de 24 à 48 heures, selon la température.',
    ],
    'Les alevins nagent librement environ une semaine plus tard. Donnez des paramécies ou un aliment très fin, puis des nauplies d’artémia ou des microvers.',
  ),
  'poisson-arlequin-cuivre': r(
    'Difficile',
    'Œufs collés sous une feuille',
    'Le rasbora de Lambchop colle ses œufs sous une large feuille. Comme les autres Trigonostigma, il est souvent réputé difficile à reproduire. Il faut une eau douce et acide (pH 5,0 à 6,0, 1 à 5 °dH). L’incubation dure 24 à 48 heures.',
    MAT_PONTE_MAILLE,
    [
      'Choisissez des adultes d’un an ou plus.',
      'Préparez un bac de ponte très peu éclairé avec une grosse touffe de plante à larges feuilles (Microsorium, Cryptocoryne, ou un substitut artificiel).',
      'Réglez l’eau : pH 5,0 à 6,0, 1 à 5 °dH, température dans le haut de la plage 21–28 °C.',
      'La femelle fixe les œufs sous une feuille, à l’envers.',
      'Retirez les adultes ou les œufs sans attendre : les adultes mangent les œufs.',
      'L’incubation dure en général de 24 à 48 heures.',
    ],
    'Paramécies ou aliment très fin au début, puis nauplies d’artémia et microvers.',
  ),
  'rasbora-tete-de-cuivre': r(
    'Difficile',
    'Pondeur d’œufs dispersés',
    'Le rasbora à ciseaux est un pondeur d’œufs dispersés qui pond en continu. Sa reproduction en aquarium n’est pas clairement documentée : des alevins peuvent apparaître dans un bac mûr et très planté, mais une ponte contrôlée suppose un grand bac de ponte et une méthode d’élevage soignée.',
    MAT_PONTE_MAILLE,
    [
      'Dans un bac très planté et mûr, des alevins peuvent apparaître spontanément : n’intervenez pas trop.',
      'Pour une ponte contrôlée, préparez un ou plusieurs bacs longs et peu profonds, d’environ 120 × 30 × 30 cm, à moitié remplis et très peu éclairés, avec fond de maille ou de gazon synthétique.',
      'Mettez l’eau légèrement acide à neutre, dans le haut de la plage 20–25 °C. Conditionnez les adultes ensemble.',
      'Quand les femelles sont pleines, placez un ou deux couples dans chaque bac, ajoutez un peu d’eau fraîche toutes les quelques heures et nourrissez avec de petites proies vivantes ou congelées.',
      'Retirez les adultes au bout d’un ou deux jours, puis remplacez le filtre par une éponge pour ne pas aspirer les alevins.',
      'Les œufs éclosent en 18 à 48 heures et les alevins nagent librement 24 à 48 heures plus tard.',
    ],
    'Nauplies d’artémia ou microvers dès que les alevins nagent.',
    'Réservé aux éleveurs expérimentés : les spécialistes eux-mêmes ne savent pas si cette espèce a déjà été reproduite en aquarium de façon fiable.',
  ),
  'requin-arc-en-ciel': nr(
    'Impossible en captivité',
    'Aucun aquariophile n’a, à notre connaissance, reproduit le requin arc-en-ciel en aquarium. Les poissons vendus viennent d’élevages commerciaux qui utilisent des hormones.',
    'Ne tentez pas de reproduction : elle repose sur des traitements hormonaux.',
  ),
  'requin-a-queue-rouge': nr(
    'Impossible en captivité',
    'Le requin à queue rouge ne s’est pas reproduit en aquarium privé, à notre connaissance. Les élevages commerciaux utilisent des hormones, notamment en Thaïlande, où l’espèce est produite en bassins extérieurs. L’obstacle principal est qu’il est très difficile de garder plus d’un adulte dans un même aquarium.',
    'Ne tentez pas de reproduction : elle repose sur des traitements hormonaux et sur des installations spécialisées.',
  ),
  // ── Poissons arc-en-ciel ──
  'poisson-arc-en-ciel': r(
    'Facile',
    'Pondeur sur plantes fines ou fibres',
    'Le poisson arc-en-ciel de Boeseman pond pendant plusieurs semaines, par petits lots chaque jour, sur des plantes fines ou des fibres de ponte. Les œufs éclosent en 7 à 12 jours selon la température.',
    [
      'Des plantes à feuilles fines (mousse de Java) ou des fibres de ponte, sans substrat',
      'Un bac d’élevage rempli d’eau du bac de ponte',
      'Des infusoires, puis des nauplies d’artémia pour les alevins',
    ],
    [
      'Installez le couple dans un bac de ponte à 26,5–29 °C et pH d’environ 7,5, garni de mousse de Java ou de fibres de ponte. Une légère hausse de température déclenche souvent la ponte.',
      'La femelle pond tous les jours pendant plusieurs semaines, par lots.',
      'Contrôlez régulièrement les plantes ou fibres de ponte et déplacez les œufs dans un bac d’élevage rempli d’eau du bac de ponte.',
      'Les œufs éclosent en 7 à 12 jours selon la température.',
    ],
    'Infusoires les premiers jours, puis nauplies d’artémia après environ une semaine. Évitez les aliments qui coulent : les alevins restent près de la surface.',
  ),
  // ── Cichlidés ──
  'scalaire': r(
    'Modérée',
    'Pondeur sur support vertical, soins parentaux',
    'Le scalaire forme un couple stable (vers 4 mois) et pond sur une feuille de grande plante ou sur un support vertical. Les œufs éclosent en 3 à 4 jours et les alevins nagent vers le 7ᵉ jour. Les parents mangent souvent leur première ponte.',
    [
      'Un grand aquarium haut, avec des grandes feuilles (plante type Amazone) ou un support vertical pour la ponte',
      'Une eau à environ 25 °C et pH 7 (dureté moyenne)',
      'Un bac d’incubation rempli de l’eau du bac principal',
      'Infusoires ou aliment liquide pour alevins, puis nauplies d’artémia',
    ],
    [
      'Achetez un petit groupe de jeunes et laissez-les s’apparier d’eux-mêmes : dans un cas décrit, à environ 4 mois, deux des plus gros nageaient ensemble et chassaient les autres.',
      'Retirez les autres poissons du bac ou isolez le couple.',
      'Laissez un support de ponte vertical (feuille de plante, tube de filtre, ardoise). Le couple le nettoie puis y fixe les œufs.',
      'Les parents mangent facilement leur première ponte : si vous voulez des alevins, retirez le support de ponte (ou la moitié des œufs) vers un bac d’incubation rempli de la même eau.',
      'Les œufs éclosent en 3 à 4 jours ; les alevins nagent librement vers le 7ᵉ jour.',
    ],
    'Pendant les 2 à 3 premiers jours de nage, donnez des infusoires ou un aliment liquide pour alevins, puis des nauplies d’artémia fraîchement écloses.',
  ),
  'scalaire-manacapuru': r(
    'Modérée',
    'Pondeur sur support vertical, soins parentaux',
    'Cette variété de scalaire se reproduit comme l’espèce de base : couple stable, ponte sur un support vertical, éclosion en 3 à 4 jours et alevins nageant vers le 7ᵉ jour. Les parents mangent souvent leur première ponte.',
    [
      'Un grand aquarium haut, avec des grandes feuilles ou un support vertical pour la ponte',
      'Une eau à environ 25 °C et pH 7',
      'Un bac d’incubation rempli de l’eau du bac principal',
      'Infusoires ou aliment liquide pour alevins, puis nauplies d’artémia',
    ],
    [
      'Achetez un petit groupe de jeunes et laissez-les s’apparier d’eux-mêmes.',
      'Isolez le couple des autres poissons.',
      'Laissez un support vertical (feuille, tube de filtre, ardoise) pour la ponte.',
      'Si vous voulez des alevins, retirez le support de ponte vers un bac d’incubation rempli de la même eau : les parents mangent facilement leur première ponte.',
      'Les œufs éclosent en 3 à 4 jours ; les alevins nagent vers le 7ᵉ jour.',
    ],
    'Infusoires ou aliment liquide pour alevins pendant 2 à 3 jours, puis nauplies d’artémia fraîchement écloses.',
  ),
  'discus': r(
    'Difficile',
    'Pondeur sur support vertical, alevins nourris de mucus',
    'Le discus pond sur un support nettoyé au préalable, dans une eau très douce et acide (pH 6,0 à 6,5 requis). Les parents protègent œufs et alevins, et les alevins se nourrissent d’abord du mucus de leur peau.',
    [
      'Un bac de reproduction sans décor (nu), avec un cône de ponte ou un support vertical',
      'Une eau très douce (osmose possible, environ 1 °dH), acide (pH 6,0 à 6,5), chauffée jusqu’à environ 29 °C',
      'Un filtre à éponge de grande taille',
      'Nauplies d’artémia fraîchement écloses, puis petits granulés',
    ],
    [
      'Formez un couple (les poissons s’apparient d’eux-mêmes) et isolez-le dans un bac de reproduction nu, avec un cône de ponte.',
      'Réglez l’eau : très douce et acide (pH 6,0 à 6,5 est requis pour la reproduction), autour de 29 °C.',
      'Le couple nettoie le support puis pond (de l’ordre de 150 œufs ou plus). Les parents éventent les œufs et mangent ceux qui moisissent.',
      'Les œufs éclosent en environ 2 à 3 jours ; les parents déplacent les larves sur le cône, qui nagent librement vers le 6ᵉ jour.',
      'Les alevins broutent le mucus de la peau des parents pendant la première semaine environ, et certains continuent plusieurs semaines.',
      'Vers 4 semaines, passez à de très petits granulés ; vers 6 semaines, introduisez les vers de vase.',
    ],
    'Les premiers jours, les alevins se nourrissent du mucus des parents. Complétez avec des nauplies d’artémia fraîchement écloses, puis de très petits granulés vers 4 semaines.',
    'Il arrive que les parents mangent la première couvée : un couple qui n’a jamais élevé d’alevins peut demander plusieurs pontes avant de réussir.',
  ),
  'kribensis': r(
    'Facile',
    'Pondeur en caverne, soins parentaux',
    'Le kribensis pond jusqu’à 300 œufs sur le toit ou la paroi d’une caverne. La femelle soigne les œufs pendant que le mâle garde le territoire. Les œufs éclosent en 2 à 3 jours et les alevins nagent après 7 à 8 jours.',
    [
      'Des cavernes (pots de terre cuite dont on a retiré un morceau du bord)',
      'Une eau à 24–27 °C et pH 6,5 à 7,0, avec un filtre à éponge doux (les alevins se font aspirer par les filtres puissants)',
      'Nauplies d’artémia ou microvers pour les alevins',
    ],
    [
      'Installez plusieurs cavernes (pots de terre cuite) dans le bac.',
      'Réglez l’eau : 24 à 27 °C, pH 6,5 à 7,0. Un pH alcalin donne surtout des mâles, un pH acide surtout des femelles.',
      'Le couple choisit une caverne, parfois creusée sous le décor, et la femelle y pond jusqu’à 300 œufs sur le toit ou la paroi.',
      'La femelle soigne les œufs ; le mâle défend le territoire.',
      'Les œufs éclosent en 2 à 3 jours ; les alevins nagent librement après 7 à 8 jours.',
    ],
    'Premiers repas : nauplies d’artémia ou microvers. Les alevins broutent aussi algues et détritus.',
  ),
  'apistogramma-cacatuoides': r(
    'Modérée',
    'Pondeur en caverne, soins maternels',
    'L’apistogramma cacatoïde pond jusqu’à 300 œufs dans une caverne (pot de terre cuite ou niche dans un bois). Les œufs éclosent en 3 à 4 jours, les larves restent dans un creux jusqu’à la résorption du sac vitellin, puis nagent 4 à 7 jours plus tard. La femelle guide les alevins pendant plusieurs semaines.',
    [
      'Des pots de terre cuite, des cavernes et des cachettes',
      'Une eau tolérant un pH de 7,0 à 7,6 (inutile de l’acidifier à outrance)',
      'Nauplies d’artémia fraîchement écloses',
    ],
    [
      'Mettez un mâle avec une ou plusieurs femelles, avec beaucoup de cachettes et de pots de terre cuite.',
      'La femelle choisit sa caverne (parfois une niche dans un bois plutôt que le pot) et y pond jusqu’à 300 œufs.',
      'Elle garde et soigne les œufs ; le mâle défend le territoire. Quand le mâle devient trop pressant, déplacez-le ou séparez-le.',
      'Les œufs éclosent en 3 à 4 jours ; les larves tombent au fond de la caverne et restent dans un creux du substrat jusqu’à la résorption du sac vitellin.',
      'Les alevins nagent librement 4 à 7 jours plus tard.',
      'La femelle conduit les alevins dans le bac pendant plusieurs semaines.',
    ],
    'Nauplies d’artémia fraîchement écloses, proposées à la pipette près des alevins.',
    'Le mâle ne tolère aucun autre poisson dans son territoire : déplacez les poissons en trop une fois le couple formé.',
  ),
  'apistogramma-viejita': r(
    'Difficile',
    'Pondeur en caverne, soins maternels',
    'L’apistogramma viejita demande une eau douce, acide et de très bonne qualité, ainsi qu’une caverne à petite entrée. Les alevins nagent environ une semaine après la ponte, gardés par la femelle pendant que le mâle défend le territoire.',
    [
      'Une caverne à petite entrée (pot de terre cuite par exemple)',
      'Une eau douce, acide et de très bonne qualité',
      'Nauplies d’artémia ou microvers pour les alevins',
    ],
    [
      'Préparez une eau douce et acide, de très bonne qualité : c’est la condition de base.',
      'Fournissez des cavernes à petite entrée.',
      'Formez un couple, ou un harem (un mâle, plusieurs femelles ayant chacune son petit territoire).',
      'La femelle pond dans la caverne et garde la couvée ; le mâle défend le territoire.',
      'Les alevins nagent librement environ une semaine après l’éclosion ; la femelle les garde.',
    ],
    'Nauplies d’artémia fraîchement écloses ou microvers dès que les alevins nagent.',
  ),
  'ram-papiliochromis': r(
    'Modérée',
    'Pondeur sur pierre plate, soins biparentaux',
    'Le ram pond environ 200 œufs ambrés sur une pierre plate nettoyée. Les œufs éclosent en 4 jours, les alevins nagent 4 jours plus tard. Il faut une eau douce et chaude, un bac calme et aucun autre poisson : les rams mangent facilement leur ponte quand ils se sentent dérangés.',
    [
      'Des pierres plates et de petits pots de terre cuite',
      'Une eau douce (moins de 6 °dH pour des poissons d’élevage), à 27 °C ou un peu plus',
      'Un bac calme, éclairé modérément, sans autres poissons',
      'Nauplies d’artémia de petite taille, microvers et aliment en poudre',
    ],
    [
      'Identifiez un couple à leur couleur et à leur comportement : la femelle montre un ventre rose-rouge en condition de ponte et sa papille génitale est plus petite et arrondie.',
      'Préparez un bac calme, sans autres poissons, avec une pierre plate et des pots de terre cuite.',
      'Réglez l’eau : douce (moins de 6 °dH), pH 5 à 7, 27 °C ou un peu plus.',
      'Le couple nettoie la pierre et y pond environ 200 œufs ambrés.',
      'Les œufs éclosent en environ 4 jours ; le mâle peut déplacer les larves vers un pot couché. Les alevins nagent environ 4 jours plus tard.',
      'Retirez les parents vers 3 semaines si vous craignez que la couvée soit mangée.',
    ],
    'Nauplies d’artémia de petite taille, puis microvers et aliment en poudre très fin.',
    'N’ajoutez aucun autre poisson dans le bac de ponte : un ram qui se sent en insécurité mange ses œufs.',
  ),
  'oscar': r(
    'Modérée',
    'Pondeur sur roche plate, soins parentaux',
    'L’oscar pond sur une roche plate nettoyée (jusqu’à 2 000 œufs). Les parents s’en occupent longtemps, mais la difficulté est surtout la taille : un aquarium de 150 × 60 cm convient à peine à un seul adulte, bien plus grand pour un couple.',
    [
      'Un très grand aquarium (au moins 150 × 60 cm pour un adulte, davantage pour un couple)',
      'Des roches plates où le couple pond',
      'Rotifères, nauplies d’artémia et de cyclops pour les alevins',
    ],
    [
      'Achetez un groupe d’une demi-douzaine de jeunes ou plus et laissez-les s’apparier en grandissant, puis retirez les autres.',
      'Placez des roches plates dans le bac : le couple choisit un site et le nettoie.',
      'La femelle pond jusqu’à 2 000 œufs blancs et opaques, qui deviennent colorés en 24 heures s’ils sont viables.',
      'Les œufs éclosent en 3 à 4 jours ; les larves sont transférées dans des creux, où elles restent 6 à 7 jours jusqu’à ce qu’elles nagent.',
      'Les soins parentaux se prolongent après l’éclosion. Quand les alevins nagent librement, séparez-les des adultes.',
    ],
    'Rotifères, nauplies d’artémia et nauplies de cyclops au début, puis aliments plus gros.',
    'Un couple est agressif pendant la ponte et l’élevage des alevins : ne mélangez pas avec d’autres poissons.',
  ),
  'poisson-perroquet-nain-convict': r(
    'Très facile',
    'Pondeur en caverne, soins parentaux',
    'Le convict pond jusqu’à 300 œufs dans une caverne. La femelle garde les œufs et les alevins pendant plusieurs semaines, le mâle défend le territoire. Les œufs éclosent en 3 à 4 jours et les alevins nagent 4 à 7 jours plus tard. Le couple est très agressif pendant la reproduction.',
    [
      'Plusieurs cavernes et cachettes (pots de terre cuite)',
      'Une eau à 24–28 °C',
      'Nauplies d’artémia pour les alevins',
    ],
    [
      'Installez des cavernes et des pots de terre cuite : la ponte (jusqu’à 300 œufs) y sera déposée.',
      'La femelle garde les œufs ; le mâle défend le territoire et ne tolère pas d’autres poissons.',
      'Les œufs éclosent en 3 à 4 jours. Les larves tombent au fond de la caverne puis dans un creux du substrat jusqu’à la résorption du sac vitellin.',
      'Les alevins nagent 4 à 7 jours plus tard. Les parents les soignent pendant plusieurs semaines.',
      'Retirez les autres poissons une fois le couple formé.',
    ],
    'Nauplies d’artémia fraîchement écloses dès que les alevins nagent.',
    'Un couple de convicts devient très agressif : même un doigt imprudent peut être attaqué.',
  ),
  'cichlide-zebre-du-malawi': r(
    'Facile',
    'Incubation buccale maternelle',
    'Le cichlidé zèbre du Malawi est un incubateur buccal : la femelle garde les œufs dans sa bouche pendant 3 à 4 semaines sans manger, puis libère en moyenne 10 à 15 alevins déjà assez gros pour accepter des nauplies d’artémia et des aliments écrasés.',
    [
      'Un aquarium d’environ 120 cm, avec des roches plates et de la place en sable ouvert',
      'Une eau dure et alcaline (pH 8,0 à 8,5), à 25–26,5 °C',
      'Un petit bac vide, bien cyclé, pour la femelle avec les alevins',
    ],
    [
      'Formez un harem : un mâle et au moins trois femelles.',
      'Installez des roches plates et des zones de sable ouvert : la ponte et la fécondation s’y déroulent.',
      'Quand une femelle porte les œufs en bouche (joues gonflées), elle ne mange plus pendant 3 à 4 semaines.',
      'Pour protéger les alevins, isolez la femelle dans un petit bac garni de cachettes ; le mâle peut manger les alevins à la libération.',
      'La femelle libère les alevins nageurs au bout de 3 à 4 semaines.',
    ],
    'Dès la libération, les alevins prennent des nauplies d’artémia et des aliments secs écrasés.',
    'Ne dépouillez pas la bouche de la femelle avant 2 semaines : c’est réservé aux éleveurs expérimentés.',
  ),
  'cichlide-paon-aulonocara': r(
    'Facile',
    'Incubation buccale maternelle',
    'Le cichlidé paon est un incubateur buccal : les œufs éclosent 10 à 15 jours après la fécondation et la femelle garde ensuite les alevins en bouche jusqu’à deux semaines de plus, pour une couvée de 10 à 30 alevins environ.',
    [
      'Un aquarium bien décoré, avec cachettes',
      'Un harem : un mâle pour trois ou quatre femelles',
      'Un petit bac de 40 à 60 L, bien cyclé et garni de cachettes, pour la femelle et les alevins',
    ],
    [
      'Formez un groupe de même espèce : un mâle pour trois ou quatre femelles. Deux mâles adultes se battent jusqu’à la mort de l’un d’eux.',
      'Les femelles qui portent les œufs en bouche (joues gonflées) sont facilement repérées.',
      'Les œufs éclosent 10 à 15 jours après la fécondation ; la femelle garde ensuite les alevins jusqu’à deux semaines.',
      'Si vous voulez les sauver, déplacez la femelle dans un petit bac garni de cachettes avant la libération.',
      'Après la libération, les alevins sont à l’abri dans le petit bac ; les adultes du bac principal les mangeraient.',
    ],
    'Aliments très fins (nauplies d’artémia, flocons écrasés) pour les alevins déjà assez gros à la libération.',
    'Un mâle présent à la libération peut manger les alevins.',
  ),
  'cichlide-frontosa-tanganyika': r(
    'Difficile',
    'Incubation buccale maternelle',
    'Le frontosa est un incubateur buccal à maturité lente : il faut plusieurs années avant que les jeunes soient prêts. La femelle garde les œufs en bouche pendant 35 à 50 jours ou plus, pour seulement 10 à 50 œufs très gros.',
    [
      'Un très grand aquarium avec cachettes et roches',
      'Un harem : un mâle pour au moins trois ou quatre femelles',
      'Un bac séparé, bien cyclé, pour la femelle et les alevins',
    ],
    [
      'Achetez un groupe de jeunes : l’espèce n’est mature qu’après plusieurs années, patience.',
      'Formez un harem avec un mâle pour au moins trois ou quatre femelles : les mâles sont polygames.',
      'La femelle prend les œufs en bouche juste après la fécondation et les garde 35 à 50 jours ou plus. Elle peut alors recevoir de petits aliments, comme des nauplies d’artémia.',
      'Les alevins restent dans la bouche jusqu’à ce qu’ils soient capables de survivre seuls.',
      'Quand ils nagent librement, retirez-les du bac principal pour les élever séparément.',
    ],
    'Alevins déjà gros à la libération : nauplies d’artémia, puis aliments fins.',
    'Certains éleveurs retirent les œufs de la bouche pour les faire éclore ailleurs : cette technique est déconseillée aux débutants.',
  ),
  // ── Poissons-chats, plecos et autres ──
  'ancistrus-plecos-commun': r(
    'Facile',
    'Pondeur en caverne, soins paternels',
    'L’ancistrus pond en grappe dans une caverne ou une crevasse que le mâle a choisie et nettoyée. Une fois la femelle chassée, c’est le mâle qui garde les œufs. Les alevins vivent d’abord sur leur sac vitellin pendant 4 à 7 jours.',
    [
      'Des cavernes ou crevasses (tube, pot de terre cuite, bois creux)',
      'Un bac d’élevage rempli de l’eau du bac principal (facultatif)',
      'Infusoires, légumes, nauplies d’artémia ou microvers pour les alevins',
    ],
    [
      'Proposez plusieurs cavernes ou crevasses : le mâle en choisit une et la nettoie.',
      'La femelle y pond ses œufs en grappe.',
      'Le mâle chasse la femelle puis garde seul les œufs.',
      'Les alevins se collent aux parois de la caverne, vivent de leur sac vitellin pendant 4 à 7 jours, puis nagent librement.',
      'Quand ils nagent, laissez-les : quelques-uns survivent dans un bac peuplé s’il y a assez de cachettes, davantage s’ils sont élevés à part.',
    ],
    'Une fois le sac vitellin résorbé, donnez des infusoires, des légumes, des nauplies d’artémia ou des microvers.',
  ),
  'bristlenose-ancistrus-nain': r(
    'Facile',
    'Pondeur en caverne, soins paternels',
    'L’ancistrus nain pond en grappe dans une caverne ou une crevasse que le mâle a choisie et nettoyée. Une fois la femelle chassée, c’est le mâle qui garde les œufs. Les alevins vivent d’abord sur leur sac vitellin pendant 4 à 7 jours.',
    [
      'Des cavernes ou crevasses (tube, pot de terre cuite, bois creux)',
      'Un bac d’élevage rempli de l’eau du bac principal (facultatif)',
      'Infusoires, légumes, nauplies d’artémia ou microvers pour les alevins',
    ],
    [
      'Proposez plusieurs cavernes ou crevasses : le mâle en choisit une et la nettoie.',
      'La femelle y pond ses œufs en grappe.',
      'Le mâle chasse la femelle puis garde seul les œufs.',
      'Les alevins se collent aux parois de la caverne, vivent de leur sac vitellin pendant 4 à 7 jours, puis nagent librement.',
      'Quand ils nagent, laissez-les : quelques-uns survivent dans un bac peuplé s’il y a assez de cachettes, davantage s’ils sont élevés à part.',
    ],
    'Une fois le sac vitellin résorbé, donnez des infusoires, des légumes, des nauplies d’artémia ou des microvers.',
  ),
  'pleco-commun': nr(
    'Impossible en captivité',
    'Le pleco commun ne se reproduit pas en aquarium : les pontes observées concernaient des poissons de plus de 30 cm, dans de grands bassins. Les élevages commerciaux (Singapour, Floride, Hong Kong) utilisent de grands bassins aux berges abruptes, où chaque couple creuse un terrier et y pond environ 300 œufs.',
  ),
  'hypancistrus-zebra-l046': r(
    'Modérée',
    'Pondeur en caverne, soins paternels',
    'Le zèbre L046 se reproduit assez souvent en aquarium. Il faut un bac séparé avec des cavernes à entrée à peine plus large que le poisson, une eau chaude (28–30 °C) et du courant. Le mâle surveille la ponte de 7 à 15 œufs, qui éclosent en une semaine.',
    [
      'Un bac d’élevage séparé, avec de nombreuses cavernes dont l’entrée est à peine plus grande que le poisson',
      'Un léger courant près des entrées',
      'Un chauffage réglé à 28–30 °C',
      'Microvers et nauplies d’artémia en continu pour les alevins',
    ],
    [
      'Formez un groupe de reproduction avec 2 à 3 femelles par mâle, dans un bac séparé garni de cavernes à petite entrée.',
      'Réglez la température à 28–30 °C et assurez un peu de courant devant les cavernes.',
      'Après la ponte (7 à 15 œufs en général), le mâle défend la caverne et éventille les œufs. Certains éleveurs retirent les œufs et les élèvent dans un récipient suspendu avec une pierre à air.',
      'Les œufs éclosent en une semaine environ.',
      'Si la ponte tarde, faites de gros changements d’eau fraîche (50 à 70 %), à répéter tous les 2 ou 3 jours.',
    ],
    'Les alevins vivent de leur sac vitellin pendant 2 à 3 jours de plus, puis ont besoin de microvers ou de nauplies d’artémia, disponibles en permanence.',
  ),
  'otocinclus': r(
    'Difficile',
    'Pondeur sur vitre et plantes',
    'La reproduction de l’otocinclus en aquarium est possible mais peu documentée. Les femelles pondent quelques œufs à la fois sur la vitre ou sous les feuilles de plantes, et la survie des alevins reste inégale.',
    [
      'Un bac d’espèce planté, avec de la vitre propre',
      'Une eau de très bonne qualité',
      'Un aliment en poudre pour les alevins',
    ],
    [
      'Gardez un groupe d’otocinclus en bon état dans un bac planté et calme.',
      'Les femelles pondent quelques œufs à la fois, sur la vitre ou sous les feuilles. Vous pouvez en trouver sur plusieurs jours.',
      'Surveillez les œufs : ils éclosent en quelques jours et les alevins se cachent dans les plantes.',
      'Donnez un aliment en poudre dès le 3ᵉ jour après l’éclosion : un éleveur a obtenu une meilleure survie ainsi.',
      'Les alevins broutent aussi des légumes blanchis (courgette).',
    ],
    'Aliment en poudre à partir du 3ᵉ jour, et légumes blanchis (courgette).',
    'Les données sont limitées : sur plus de 50 œufs, un éleveur n’a obtenu qu’une trentaine d’alevins survivants. La qualité de l’eau est déterminante.',
  ),
  'poisson-chat-synodontis': r(
    'Difficile',
    'Pondeur en cavité ou dépression',
    'La reproduction du synodontis à l’envers a été obtenue en aquarium, mais les détails sont rares. Il pond jusqu’à 450 œufs, dans une dépression du substrat ou dans des tubes. Les alevins nagent après 4 jours et prennent la posture inversée vers 7 à 8 semaines.',
    [
      'Un bac d’espèce avec une dépression dans le substrat et des tubes (cavernes)',
      'Un gros changement d’eau froide pour déclencher la ponte',
      'Nauplies d’artémia ou microvers pour les alevins',
    ],
    [
      'Proposez des tubes et une dépression dans le substrat : les témoignages divergent sur le site de ponte.',
      'Déclenchez la ponte par un gros changement d’eau froide, qui imite la saison des pluies.',
      'Les œufs (jusqu’à 450 environ) éclosent, et les alevins nagent après 4 jours.',
      'Les alevins nagent d’abord à l’endroit, puis adoptent la posture inversée après 7 à 8 semaines.',
    ],
    'Nauplies d’artémia ou microvers dès que les alevins nagent.',
    'Peu de données fiables : traitez les chiffres comme des ordres de grandeur.',
  ),
  'poisson-chat-pictus': nr(
    'Impossible en captivité',
    'La reproduction du poisson-chat pictus en aquarium n’est pas connue de la communauté aquariophile : à notre connaissance, elle n’a pas été obtenue en aquarium privé.',
  ),
  'poisson-chat-de-verre': nr(
    'Impossible en captivité',
    'Aucune reproduction du poisson-chat de verre n’est documentée, et l’espèce ne semble jamais avoir été élevée commercialement : tous les poissons vendus sont pêchés dans la nature.',
  ),
  'poisson-hachette': nr(
    'Impossible en captivité',
    'La reproduction du poisson-hachette en aquarium n’est pas documentée, et l’espèce n’est pas élevée commercialement : tous les poissons en vente sont pêchés dans la nature.',
  ),
  'killie-nothobranchius': r(
    'Modérée',
    'Pondeur sur tourbe, œufs à incubation sèche',
    'Le killi Nothobranchius est un poisson annuel : il enfouit ses œufs dans la tourbe, qu’on retire et fait sécher plusieurs mois (de 5 à 7 mois pour N. rachovii) avant de la remouiller. La méthode est simple mais demande de la patience.',
    [
      'Un bac de ponte avec une couche de tourbe de sphaigne bouillie et rincée (environ 1,5 cm), ou un bac plastique avec un couvercle percé',
      'Une épuisette fine pour récolter la tourbe',
      'Un sac plastique étiqueté pour stocker la tourbe',
      'Des nauplies d’artémia ou des microvers pour les alevins',
    ],
    [
      'Placez la tourbe bouillie et rincée au fond du bac (environ 1,5 cm). Laissez les poissons pondre 1 à 3 semaines.',
      'Retirez la tourbe avec une épuisette fine, pressez-la pour retirer l’excès d’eau, puis laissez-la sécher à l’air jusqu’à ce qu’elle soit humide sans être détrempée.',
      'Fermez-la dans un sac plastique étiqueté (espèce, dates de récolte). Conservez-la vers 24 °C pendant toute la durée d’incubation propre à l’espèce (comptez 5 à 7 mois pour N. rachovii).',
      'Vérifiez que les œufs sont prêts : les yeux des embryons doivent être visibles.',
      'Plongez la tourbe dans environ 7 cm d’eau fraîche et mûre (16 à 20 °C), cassez toutes les mottes, retirez la tourbe qui flotte : l’éclosion commence en quelques heures.',
      'Une fois les alevins en train de manger, déplacez-les dans un autre récipient. Séchez de nouveau la tourbe 4 semaines avant de la remouiller : un second lot d’œufs peut éclore.',
    ],
    'Les alevins prennent des nauplies d’artémia fraîchement écloses peu après l’éclosion (parfois un jour d’infusoires pour N. rachovii), ainsi que des microvers. Changez l’eau souvent.',
    'Les œufs doivent rester humides mais non détrempés pendant toute la conservation.',
  ),
  'poisson-lune-metynnis': r(
    'Difficile',
    'Pondeur en groupe, œufs au fond',
    'Le métynnis pond en groupe, dans un grand bac, dans une eau plus douce et plus acide et à environ 28 °C. Une paire peut pondre jusqu’à 2 000 œufs, qui coulent au fond et éclosent en environ 3 jours.',
    [
      'Un grand bac d’élevage pour le groupe',
      'Une eau douce et acide, vers le bas de la plage de l’espèce',
      'Une eau chauffée à environ 28 °C',
      'Infusoires puis nauplies d’artémia et aliments en poudre',
    ],
    [
      'Conditionnez bien le groupe, puis installez-le dans un grand bac de ponte.',
      'Abaissez la dureté et le pH vers le bas de la plage de l’espèce et montez la température à environ 28 °C. Un changement d’eau un peu plus chaude peut déclencher la ponte.',
      'Les mâles foncent aux nageoires et leur poitrine devient plus rouge ; ils poursuivent les femelles et nagent à côté d’elles. La femelle libère les œufs et le mâle les féconde.',
      'Une fois la ponte finie, retirez les œufs : les adultes en mangent moins que d’autres poissons, mais l’élevage est plus simple ainsi.',
      'Les œufs éclosent en environ 3 jours.',
    ],
    'Une fois le sac vitellin résorbé, donnez des infusoires, puis des nauplies d’artémia fraîchement écloses et des aliments en poudre. Retirez les alevins petits ou déformés pour garder une couvée gérable.',
    'Une paire peut pondre jusqu’à 2 000 œufs : la mortalité est élevée.',
  ),
  'anableps-poisson-a-quatre-yeux': r(
    'Difficile',
    'Vivipare',
    'L’anableps est vivipare. La gestation dure environ 12 semaines et les jeunes naissent déjà grands (40 à 50 mm). Les naissances prématurées sont fréquentes en aquarium, parfois avec une hernie de l’intestin, et leur cause est inconnue.',
    [
      'Un groupe mixte dans un grand aquarium d’eau saumâtre (densité de 1,005 à 1,015)',
      'Un bac séparé pour isoler les femelles gestantes',
      'Une alimentation variée riche en protéines et en algues',
    ],
    [
      'Gardez un groupe mixte : l’accouplement se passe en général bien.',
      'Observez la femelle : son appétit augmente pendant les 12 semaines de gestation.',
      'Isolez les femelles gestantes et donnez une alimentation variée avec des proies riches en protéines et des algues.',
      'Peu avant la naissance, la femelle devient hostile envers ses voisins et cherche un endroit tranquille.',
      'En cas de naissance prématurée, certains jeunes ont été sauvés en les déplaçant dans un bac d’eau stérile.',
    ],
    'Les jeunes naissent complètement formés (40 à 50 mm) et acceptent d’emblée des aliments assez gros.',
    'La cause des naissances prématurées n’est pas connue : qualité de l’eau, régime, maturité ou stress sont suspectés.',
  ),
  // ── Autres poissons d'eau douce ──
  'poisson-archer': nr(
    'Impossible en captivité',
    'Aucune reproduction du poisson archer n’est rapportée en aquarium. L’espèce migrerait vers l’eau de mer pour se reproduire, des conditions très difficiles à reproduire en aquarium.',
  ),
  'poisson-couteau': nr(
    'Très difficile',
    'La reproduction du couteau fantôme noir est documentée en laboratoire et en aquaculture (ponte de nuit, entre 23 h et 2 h, meilleur résultat avec 2 mâles pour 3 femelles dans un aquarium de 80 × 40 × 40 cm), mais pas par des aquariophiles amateurs.',
    'Ne tentez pas de reproduction à domicile.',
  ),
  'poisson-elephant-mormyridae': nr(
    'Impossible en captivité',
    'Aucune reproduction du poisson-éléphant n’a été obtenue en captivité. En aquarium, les signaux électriques propres à chaque sexe deviennent moins nets, voire inversés : les poissons ne reconnaissent plus leur partenaire, ce qui inhibe la ponte.',
  ),
  'raie-d-eau-douce-potamotrygon-motoro': r(
    'Très difficile',
    'Vivipare matrotrophe',
    'La raie motoro est vivipare : les petits se développent dans la mère, qui les nourrit, et naissent sous forme de mini-adultes. La gestation dure 2 à 3 mois pour une portée de 1 à 8 raies. L’espèce a été reproduite en aquarium domestique, mais très lentement : la maturité sexuelle demande de nombreuses années.',
    [
      'Un très grand aquarium adapté à une raie adulte',
      'Un second bac pour séparer le couple et les jeunes',
      'Des changements d’eau importants et réguliers',
    ],
    [
      'Attendez la maturité sexuelle : les raies mettent de nombreuses années à l’atteindre.',
      'Formez un couple avec une femelle plus grande que le mâle : la parade peut être rude.',
      'Surveillez la gestation, qui dure 2 à 3 mois.',
      'Préparez des bacs séparés pour les jeunes : ils risquent d’être mangés et la naissance trouble l’eau.',
      'Après chaque naissance, prévoyez un grand changement d’eau, auquel les jeunes peuvent être sensibles.',
      'Séparez le couple après quelques portées : la reproduction est éprouvante pour la femelle.',
    ],
    'Les jeunes naissent déjà formés (mini-adultes) ; ils ont besoin de bacs séparés et d’une eau très propre.',
    'Cette espèce est réglementée (CITES) : conservez les documents de votre animal et des jeunes.',
  ),
  'arowana-asiatique': nr(
    'Très difficile',
    'L’arowana asiatique est un incubateur buccal paternel : le mâle porte les œufs dans sa bouche. Il est élevé commercialement surtout en bassins extérieurs par des éleveurs enregistrés CITES, et chaque poisson doit être micropucé et accompagné de documents officiels. La reproduction en aquarium amateur n’est pas envisageable.',
    'L’espèce est inscrite à l’annexe I de la CITES : chaque poisson doit être accompagné de papiers officiels.',
  ),
  'esturgeon-nain': nr(
    'Impossible en captivité',
    'Le sterlet fraye au printemps en remontant les rivières, sur du gravier en courant fort, et ne devient mature qu’après une longue croissance (taille de première maturité d’environ 43 cm, temps de génération de plus de 13 ans). Leur reproduction n’est pas envisageable en aquarium ou en petit bassin.',
  ),
  'poisson-chat-requin-pangasius': nr(
    'Impossible en captivité',
    'Le pangasius ne se reproduit pas en aquarium amateur. Il est produit en aquaculture professionnelle, en écloserie, à partir de géniteurs sélectionnés.',
  ),
  'poisson-roseau': nr(
    'Très difficile',
    'La reproduction du poisson-roseau n’a pas été enregistrée en aquarium.',
  ),
  'anguille-serpent-mastacembelus': nr(
    'Impossible en captivité',
    'Aucune reproduction de l’anguille épineuse n’est rapportée en aquarium d’amateur.',
  ),
  'perche-soleil-naine-decorative': r(
    'Difficile',
    'Nid gardé par le mâle',
    'La perche soleil à bandes noires construit un nid et le protège contre les prédateurs. Une période hivernale froide de deux à trois mois est jugée nécessaire par certains éleveurs, dans une eau très douce et acide. La reproduction est peu documentée.',
    [
      'Un bac d’espèce planté, avec une eau très douce et acide (pH au plus aux alentours de 6,5)',
      'Un endroit frais pour l’hivernage (environ 4 à 10 °C)',
      'Des plantes ou des abris pour le nid',
      'Des nauplies d’artémia fraîchement écloses pour les alevins',
    ],
    [
      'Gardez le groupe dans une eau très douce et acide (pH au plus vers le milieu des 6).',
      'Faites passer l’hiver aux poissons au froid pendant deux ou trois mois, vers 4 à 10 °C, avec une alimentation réduite.',
      'Au printemps, remontez la température et observez le mâle : il choisit un site de nid parmi les plantes ou un autre abri.',
      'La femelle y pond, puis le mâle la chasse : retirez la femelle si elle est poursuivie.',
      'Le mâle garde les œufs jusqu’à l’éclosion et environ une semaine de plus, jusqu’à ce que les alevins nagent.',
    ],
    'Une fois le sac vitellin résorbé, donnez des nauplies d’artémia fraîchement écloses.',
    'Aucune reproduction en élevage n’est connue de la communauté britannique : les informations sont limitées.',
  ),
  // ── Poissons de bassin ──
  'carpe-koi': r(
    'Modérée',
    'Pondeur sur supports, œufs dispersés',
    'Le koï se reproduit naturellement dans un bassin si des mâles et des femelles matures sont présents et si les conditions leur conviennent. Beaucoup de pontes passent inaperçues parce que les parents et les autres poissons mangent les œufs. Les œufs éclosent en 4 à 5 jours.',
    [
      'Un bassin avec des supports de ponte (cordes, brosses ou fibres de ponte)',
      'Un grand récipient avec des plantes de bassin et une oxygénation douce',
      'Une eau identique à celle du bassin principal',
      'Des infusoires et des daphnies pour les alevins',
    ],
    [
      'Gardez des mâles et des femelles matures dans un bassin avec des supports de ponte (cordes, brosses).',
      'Observez régulièrement les poissons pour repérer la ponte.',
      'Une fois les œufs déposés, retirez-les : séparez-les des parents et élevez-les dans un récipient.',
      'Le récipient doit être spacieux, avec des plantes de bassin et une oxygénation douce et continue, dans une eau identique à celle du bassin.',
      'Les œufs éclosent en général en 4 à 5 jours.',
    ],
    'Les alevins se nourrissent de leur sac vitellin pendant les premiers jours, puis ont besoin d’un apport régulier de petites proies vivantes, comme des infusoires et des daphnies.',
  ),
  'poisson-rouge-carassin-dore': r(
    'Facile',
    'Pondeur sur plantes, œufs collants',
    'Le poisson rouge se reproduit dès que l’eau atteint environ 15 °C : les mâles poursuivent les femelles vers les plantes ou des supports de ponte. Une femelle pond de 500 à 1 000 œufs, qui éclosent en 48 à 72 heures selon la température.',
    [
      'Des plantes aquatiques ou des fibres de ponte (supports de ponte artificiels)',
      'Un second bac ou bassin pour les œufs, rempli d’eau identique',
      'Des nauplies d’artémia pour les alevins',
    ],
    [
      'Gardez deux mâles pour une femelle pour de meilleures chances de fécondation. Les mâles mûrs ont des boutons blancs sur les nageoires pectorales et les ouïes.',
      'Quand l’eau atteint environ 15 °C, les mâles poursuivent les femelles : les œufs sont pondus parmi les plantes ou sur des fibres de ponte.',
      'Retirez les adultes (ou les supports de ponte portant les œufs) : les autres poissons mangent facilement les œufs.',
      'Les œufs sains sont clairs, les œufs abîmés deviennent opaques : retirez ces derniers pour limiter les moisissures.',
      'Les œufs éclosent en 48 à 72 heures selon la température. Évitez de déranger les alevins : ils peuvent d’abord couler au fond.',
    ],
    'Nauplies d’artémia en petites quantités et en continu. Retirez les restes au bout de quelques heures.',
  ),
  'shubunkin': r(
    'Facile',
    'Pondeur sur plantes, œufs collants',
    'Le shubunkin est un poisson rouge et se reproduit comme lui : dès que l’eau atteint environ 15 °C, les mâles poursuivent les femelles vers les plantes ou des fibres de ponte. Les œufs éclosent en 48 à 72 heures.',
    [
      'Des plantes aquatiques ou des fibres de ponte',
      'Un second bac ou bassin pour les œufs, rempli d’eau identique',
      'Des nauplies d’artémia pour les alevins',
    ],
    [
      'Gardez deux mâles pour une femelle.',
      'Quand l’eau atteint environ 15 °C, les mâles poursuivent les femelles : les œufs sont pondus parmi les plantes ou sur des fibres de ponte.',
      'Retirez les adultes (ou les supports portant les œufs) : les autres poissons mangent les œufs.',
      'Retirez les œufs opaques pour limiter les moisissures.',
      'Éclosion en 48 à 72 heures selon la température.',
    ],
    'Nauplies d’artémia en petites quantités et en continu.',
  ),
  'ryukin': r(
    'Modérée',
    'Pondeur sur plantes, œufs collants',
    'Le ryukin est un poisson rouge de forme sélectionnée et se reproduit comme lui : dès que l’eau atteint environ 15 °C, les mâles poursuivent les femelles vers des plantes ou des fibres de ponte. Les œufs éclosent en 48 à 72 heures.',
    [
      'Des plantes aquatiques ou des fibres de ponte',
      'Un second bac ou bassin pour les œufs, rempli d’eau identique',
      'Des nauplies d’artémia pour les alevins',
    ],
    [
      'Gardez deux mâles pour une femelle.',
      'Quand l’eau atteint environ 15 °C, les mâles poursuivent les femelles : les œufs sont pondus parmi les plantes ou sur des fibres de ponte.',
      'Retirez les adultes (ou les supports portant les œufs) : les autres poissons mangent les œufs.',
      'Retirez les œufs opaques pour limiter les moisissures.',
      'Éclosion en 48 à 72 heures selon la température.',
    ],
    'Nauplies d’artémia en petites quantités et en continu.',
  ),
  'poisson-rouge-bubble-eye': r(
    'Modérée',
    'Pondeur sur plantes, œufs collants',
    'Le poisson rouge bubble eye se reproduit comme les autres poissons rouges : dès que l’eau atteint environ 15 °C, les mâles poursuivent les femelles vers des plantes ou des fibres de ponte. Les œufs éclosent en 48 à 72 heures.',
    [
      'Des plantes aquatiques ou des fibres de ponte',
      'Un second bac ou bassin pour les œufs, rempli d’eau identique',
      'Des nauplies d’artémia pour les alevins',
    ],
    [
      'Gardez deux mâles pour une femelle.',
      'Quand l’eau atteint environ 15 °C, les mâles poursuivent les femelles : les œufs sont pondus parmi les plantes ou sur des fibres de ponte.',
      'Retirez les adultes (ou les supports portant les œufs) : les autres poissons mangent les œufs.',
      'Retirez les œufs opaques pour limiter les moisissures.',
      'Éclosion en 48 à 72 heures selon la température.',
    ],
    'Nauplies d’artémia en petites quantités et en continu.',
  ),
  'tanche': r(
    'Modérée',
    'Pondeur sur plantes, œufs collants',
    'La tanche pond de mai à septembre vers 19–20 °C dans une végétation dense, en eau calme. Ses œufs verts et collants sont pondus tous les 1 à 5 jours pendant environ deux mois et éclosent en 3 jours à 20 °C. Elle est mature à 2–3 ans (mâles) et 3–7 ans (femelles).',
    [
      'Un grand bassin avec une végétation dense et une eau calme',
      'Une eau à 19–20 °C',
    ],
    [
      'Attendez la maturité : environ 2 à 3 ans pour les mâles, 3 à 7 ans pour les femelles.',
      'Garnissez le bassin de végétation dense en eau calme.',
      'Entre mai et septembre, vers 19 à 20 °C, la femelle pond de nombreux œufs verts et collants, collés aux plantes ou déposés au fond, tous les 1 à 5 jours pendant environ deux mois.',
      'Les œufs éclosent en environ 3 jours à 20 °C.',
      'Les larves (4 à 5 mm) restent accrochées aux plantes jusqu’à la résorption du sac vitellin.',
    ],
    'Les larves restent accrochées aux plantes quelques jours, puis ont besoin de petites proies vivantes.',
    'La croissance est lente : la maturité demande plusieurs années.',
  ),
  'vairon': nr(
    'Difficile',
    'Le vairon fraie au printemps sur du gravier propre en courant, ou sur les rives balayées par les vagues des lacs : les femelles pondent des œufs collants enfouis dans le gravier, qui éclosent en 4 à 5 jours à 18 °C. Cette reproduction n’est pas documentée en aquarium ou en petit bassin.',
  ),
  'ide-melanote': nr(
    'Difficile',
    'L’ide fraie au printemps, en eau peu profonde, pendant 3 à 4 jours ; les œufs adhèrent au gravier ou à la végétation et éclosent en 1 à 2 semaines. L’espèce est mature à 3–5 ans, voire 7 ans en eau fraîche. La reproduction n’est pas documentée en bassin d’amateur.',
  ),
  'amour-blanc': nr(
    'Impossible en captivité',
    'L’amour blanc atteint la maturité en captivité mais ne peut pas se reproduire naturellement : la ponte exige un courant et des variations du niveau d’eau, et les élevages professionnels utilisent des injections d’hormones dans de grands bassins en béton.',
  ),
  'poisson-clown-ocellaris': clown(
    'Le poisson-clown ocellaris est considéré comme l’un des poissons marins les plus faciles à reproduire en aquarium domestique : le couple pond sur un support nettoyé et le mâle garde les œufs. L’étape exigeante est l’élevage des larves, qui demande des proies vivantes microscopiques.',
  ),
  'poisson-clown-percula': clown(
    'Le poisson-clown percula se reproduit comme les autres poissons-clowns du genre Amphiprion : ponte sur un support nettoyé, œufs gardés par le mâle, puis larves planctoniques à élever avec des proies vivantes microscopiques.',
  ),
  'poisson-clown-tomate': clown(
    'Le poisson-clown tomate se reproduit comme les autres poissons-clowns du genre Amphiprion : ponte sur un support nettoyé, œufs gardés par le mâle, puis larves planctoniques à élever avec des proies vivantes microscopiques.',
  ),
  'poisson-clown-de-clark': clown(
    'Le poisson-clown de Clark se reproduit comme les autres poissons-clowns du genre Amphiprion : ponte sur un support nettoyé, œufs gardés par le mâle, puis larves planctoniques à élever avec des proies vivantes microscopiques.',
  ),
  'poisson-clown-skunk': clown(
    'Le poisson-clown skunk se reproduit comme les autres poissons-clowns du genre Amphiprion : ponte sur un support nettoyé, œufs gardés par le mâle, puis larves planctoniques à élever avec des proies vivantes microscopiques.',
  ),
  'poisson-clown-a-dos-rouge': clown(
    'Le poisson-clown à dos rouge se reproduit comme les autres poissons-clowns du genre Amphiprion : ponte sur un support nettoyé, œufs gardés par le mâle, puis larves planctoniques à élever avec des proies vivantes microscopiques.',
  ),
  'poisson-clown-marron': clown(
    'Le poisson-clown marron (genre Premnas) fait partie, avec les Amphiprion, des seuls poissons de la famille des demoiselles élevés à l’échelle commerciale. La ponte se déroule comme chez les autres poissons-clowns ; l’élevage des larves demande des proies vivantes microscopiques.',
  ),
  'cardinalis-de-banggai': r(
    'Facile',
    'Incubation buccale par le mâle',
    'Le cardinal de Banggai se reproduit facilement en aquarium : le mâle incube les œufs dans sa bouche, puis libère de petits poissons déjà formés, sans phase larvaire planctonique. C’est l’un des poissons marins les plus accessibles pour un amateur.',
    [
      'Un aquarium marin mûr d’au moins 80 L pour un couple, avec des structures verticales (roches, branches) où se réfugier',
      'Un groupe de jeunes (une demi-douzaine ou plus) pour que le couple se forme seul, ou un couple connu',
      'Une eau stable, vers 25 à 27 °C',
      'Des nauplies d’artémia fraîchement écloses pour les jeunes',
    ],
    [
      'Gardez un groupe de jeunes ou un couple connu : les sexes se distinguent mal, mais le mâle a la mâchoire inférieure qui fonce pendant la parade.',
      'La femelle lance la parade : les deux poissons nagent côte à côte, la tête proche de l’orifice génital de l’autre.',
      'La femelle libère une vingtaine à une soixantaine d’œufs de 2,5 à 3 mm près du fond ; le mâle les féconde et les prend dans sa bouche.',
      'Le mâle incube pendant environ 3 à 4 semaines, sans manger. Ne le dérangez pas.',
      'Il libère alors de petits poissons de 6 à 8 mm, complètement formés. Il ne s’en occupe plus ensuite : les jeunes ont besoin de cachettes, par exemple entre des branches.',
    ],
    'Les jeunes ressemblent à de petits adultes et acceptent dès le début des nauplies d’artémia fraîchement écloses, plusieurs fois par jour, sans phase de rotifères. On passe ensuite à des aliments très fins (granulés écrasés, cyclops congelés, aliment en gel), puis à des mysis hachées.',
    'L’espèce est classée « en danger » par l’UICN : préférez des poissons nés en élevage, largement disponibles.',
  ),
  'cardinal-pyjama': r(
    'Difficile',
    'Incubation buccale par le mâle',
    'Chez le cardinal pyjama, le mâle incube les œufs dans sa bouche, comme le cardinal de Banggai. Mais ici les œufs donnent de vraies larves planctoniques, minuscules : leur élevage est la difficulté de l’espèce, bien qu’elle soit produite en élevage commercial.',
    [
      'Un couple ou un petit groupe bien nourri',
      'Un bac d’élevage séparé, assombri',
      'Des cultures de rotifères marins et de nannochloropsis, prêtes avant la ponte',
      'Des nauplies d’artémia enrichies, puis un aliment sec pour larves de 50 à 100 microns',
    ],
    [
      'Nourrissez bien le couple. Une fois la reproduction lancée, il pond environ toutes les deux à trois semaines.',
      'Le mâle porte les œufs dans sa bouche. Au début, il arrive qu’il les mange ou les relâche : plusieurs pontes peuvent être nécessaires.',
      'Les larves commencent à éclore vers le 7e–8e jour, et le reste de la ponte quitte la bouche du mâle vers le 9e jour.',
      'Les éleveurs prélèvent les œufs vers le 8e jour pour les faire éclore dans le bac d’élevage séparé.',
    ],
    'Les larves reçoivent des rotifères marins en forte densité dans une eau assombrie à la nannochloropsis. Les rotifères sont enrichis en acides gras dès le 5e jour, les nauplies d’artémia enrichies viennent après le 12e jour et un aliment sec pour larves de 50 à 100 microns à partir de la troisième semaine.',
    'Les larves sont très sensibles à la hausse de l’ammoniaque. Un éleveur amateur cité par TFH Magazine a eu besoin de quatre ans d’essais pour obtenir des résultats réguliers.',
  ),
  'opistognathe-a-front-jaune': r(
    'Difficile',
    'Incubation buccale par le mâle',
    'Le mâle de l’opistognathe à front jaune incube les œufs dans sa bouche et vit dans un terrier qu’il creuse lui-même : il faut donc un fond très épais. Les pontes réussies restent rares chez les amateurs, car les jeunes mâles mangent souvent les œufs.',
    [
      'Un fond de sable et de gravier très profond : au moins 15 cm, certains éleveurs recommandent jusqu’à 30 cm',
      'Des coquillages et de petits cailloux, que les poissons utilisent pour bâtir et couvrir leurs terriers',
      'Un bac d’élevage séparé d’environ 75 L, pour les larves',
      'Des cultures de rotifères, d’algues et de nauplies d’artémia prêtes avant la ponte',
    ],
    [
      'Aménagez un fond profond avec des coquilles et des cailloux : chaque poisson creuse son propre terrier.',
      'Réunissez un couple. La femelle pond une masse d’environ 100 œufs de 2 mm, adhésifs, que le mâle prend dans sa bouche.',
      'Le mâle incube seul. Les jeunes mâles mangent souvent les œufs un à trois jours après les avoir pris, et même des couples bien assortis échouent souvent sur leurs premières pontes.',
      'Les larves éclosent dans le noir, mesurent 2 à 3 mm et sont fragiles. Il faut les isoler dans le bac d’élevage dès l’éclosion, car elles ne survivent pas en bac communautaire.',
    ],
    'Dans un rapport d’éleveur, les larves reçoivent d’abord des rotifères enrichis, puis des nauplies d’artémia et des copépodes benthiques. La survie y atteint 35 % la première semaine et 16 % la quatrième ; la métamorphose a lieu vers les jours 20 à 23. Les jeunes sont robustes mais sujets aux infections bactériennes.',
    'La plupart des opistognathes du commerce sont prélevés dans la nature, et les reproductions réussies documentées restent peu nombreuses.',
  ),
  'gramma-royal': r(
    'Difficile',
    'Nid gardé par le mâle',
    'Le mâle du gramma royal construit et garde un nid dans une cavité, où une ou plusieurs femelles viennent pondre. La ponte est possible en aquarium ; l’élevage des larves, très petites, reste la difficulté et les protocoles accessibles sont peu documentés.',
    [
      'Un aquarium avec plusieurs cavités (tubes en PVC, arches de roche) : les essais cités utilisaient de petits bacs de 23 L',
      'Un mâle pour deux femelles, un rapport qui favorise la parade et l’utilisation du nid d’après des essais préliminaires',
      'Un bac d’élevage et des cultures de proies vivantes de très petite taille',
    ],
    [
      'Installez un groupe avec un mâle pour deux femelles, dans un bac offrant plusieurs cavités.',
      'Le mâle choisit une cavité, l’entretient comme un nid et s’y accouple avec les femelles. Plusieurs femelles peuvent y pondre.',
      'Le mâle garde les œufs jusqu’à l’éclosion de larves déjà robustes.',
      'Pour récupérer les larves, des éleveurs utilisent un nid en PVC fermé par une grille qui sépare les larves des adultes.',
    ],
    'Les larves sont minuscules et demandent des proies vivantes de la taille des rotifères. Les publications consultées décrivent surtout leur collecte, pas un protocole détaillé de nourrissage : n’espérez pas de succès sans expérience préalable de l’élevage de larves marines.',
    'La fécondité du gramma est plus faible que celle d’autres espèces, ce qui freine son élevage commercial.',
  ),
  'pseudochromis-de-fridman': r(
    'Difficile',
    'Œufs adhésifs en cavité, gardés par le mâle',
    'Le pseudochromis de Fridman pond dans une cavité choisie par le mâle. La ponte est régulière en aquarium et l’espèce est produite en élevage commercial, mais les larves demandent beaucoup de soins.',
    [
      'Un couple dans un bac avec une cavité profonde (une grotte d’environ 10 cm de profondeur dans un rapport d’éleveur) ou un tube en PVC',
      'Un bac d’élevage séparé pour les larves',
      'Des cultures de rotifères enrichis et du plancton, prêts avant la ponte',
    ],
    [
      'Offrez une cavité : le mâle choisit une grotte ou un tube en PVC et fait une parade à l’extérieur.',
      'Si la femelle accepte, elle entre et pond plusieurs centaines d’œufs adhésifs que le mâle féconde dans la foulée (environ un millier dans un rapport d’éleveur, en une masse d’environ 2 cm).',
      'Le mâle chasse la femelle, ventile les œufs avec ses nageoires pectorales et peut les déplacer en cas de danger. Dans un rapport d’éleveur, il pond environ tous les 6 jours.',
      'Les œufs éclosent en 3 à 5 jours selon la température, peu après la tombée de la nuit. Séparez les jeunes des parents juste avant, car les soins parentaux s’arrêtent à l’éclosion.',
    ],
    'Les larves de 2,5 mm sont attirées par la lumière. Dans un rapport d’éleveur, elles reçoivent des rotifères enrichis deux à trois fois par jour, puis du plancton sauvage dès le 3e jour, et se métamorphosent en 22 à 32 jours. La survie y est d’environ 50 % la première semaine puis 20 % la deuxième.',
    'La femelle peut sortir de la ponte avec des nageoires déchirées ou des écailles manquantes : surveillez la qualité de l’eau pour qu’elle récupère.',
  ),
  'poisson-mandarin': r(
    'Très difficile',
    'Œufs pélagiques, ponte au crépuscule',
    'Le mandarin pond au crépuscule, lors d’une montée vers la surface, et ses œufs flottent. La ponte est possible en aquarium mais l’élevage est l’un des plus exigeants du loisir : les larves sont parmi les plus petites larves de poissons marins et exigent des copépodes en culture.',
    [
      'Un couple ou un harem bien conditionné (un mâle, plusieurs femelles), habitué aux proies congelées et nourri aussi de proies vivantes',
      'Un bac d’élevage séparé, avec un léger courant',
      'Des cultures stables de copépodes pélagiques (Parvocalanus crassirostris) et de rotifères',
      'Un éclairage à deux phases, avec une lumière actinique pour l’aube et le crépuscule',
    ],
    [
      'Constituez un couple ou un harem. Le mâle a le premier rayon de la nageoire dorsale allongé. Les couples échouent souvent quand les poissons sont mal conditionnés ou quand le mâle est plus petit que la femelle.',
      'Nourrissez-les abondamment de proies vivantes et congelées. Un éclairage principal de 12 à 14 heures complété par une lumière actinique pour l’aube et le crépuscule aide certains éleveurs à synchroniser la ponte.',
      'Au crépuscule, le couple monte en parade vers la surface et libère œufs et sperme, puis redescend. Un couple bien nourri peut pondre toutes les une à trois nuits.',
      'Récoltez les œufs flottants à la surface avec un bécher et transférez-les dans le bac d’élevage dans les 15 heures, avant l’éclosion.',
    ],
    'Vers le 3e jour, les larves passent du vert au jaune vif et mangent seules. Elles ont besoin de nauplies de copépodes pélagiques, assez petites pour elles ; d’autres éleveurs ont aussi utilisé des rotifères ou du plancton sauvage. Elles se posent vers le 12e jour, grandissent très lentement et peuvent mettre presque un an à atteindre une taille vendable, avec l’essentiel des pertes pendant cette période.',
    'Sans cultures de copépodes déjà en place avant la ponte, il est inutile de commencer.',
  ),
  'mandarin-psychedelique': r(
    'Très difficile',
    'Œufs pélagiques, ponte au crépuscule',
    'Le mandarin psychédélique, ou mandarin tacheté, suit la même reproduction que les autres mandarins : ponte au crépuscule lors d’une montée vers la surface, œufs flottants, larves minuscules. Ce sont les copépodes en culture qui rendent l’élevage exigeant.',
    [
      'Un couple ou un harem bien conditionné (un mâle, plusieurs femelles), habitué aux proies congelées et nourri aussi de proies vivantes',
      'Un bac d’élevage séparé, avec un léger courant',
      'Des cultures stables de copépodes pélagiques (Parvocalanus crassirostris) et de rotifères',
      'Un éclairage à deux phases, avec une lumière actinique pour l’aube et le crépuscule',
    ],
    [
      'Constituez un couple ou un harem. Le mâle a le premier rayon de la nageoire dorsale allongé. Les couples échouent souvent quand les poissons sont mal conditionnés ou quand le mâle est plus petit que la femelle.',
      'Nourrissez-les abondamment de proies vivantes et congelées.',
      'Au crépuscule, le couple monte en parade vers la surface et libère œufs et sperme, puis redescend.',
      'Récoltez les œufs flottants à la surface avec un bécher et transférez-les dans le bac d’élevage dans les 15 heures, avant l’éclosion.',
    ],
    'Les larves ont besoin de nauplies de copépodes pélagiques, assez petites pour elles ; d’autres éleveurs ont aussi utilisé des rotifères ou du plancton sauvage. Chez les mandarins tachetés, la métamorphose a lieu en 12 à 14 jours environ. La croissance est ensuite très lente et la plupart des pertes ont lieu avant la taille vendable.',
    'Sans cultures de copépodes déjà en place avant la ponte, il est inutile de commencer.',
  ),
  'gobie-neon': r(
    'Difficile',
    'Œufs collés, gardés par le mâle',
    'Le gobie néon pond facilement en aquarium : les gobies du genre Elacatinus font partie des gobies produits en élevage. La difficulté vient des larves, qui sont planctoniques et demandent des rotifères enrichis.',
    [
      'Un couple dans un petit aquarium individuel (20 à 40 L), dont les vitres voisines sont masquées pour limiter le stress',
      'Un support de ponte : tube en PVC de petit diamètre, pot en terre cuite, carrelage ou roche',
      'Un bac d’élevage avec une aération très douce',
      'Des rotifères enrichis, puis des nauplies d’artémia',
    ],
    [
      'Formez un couple : les gobies néon forment toujours des couples bien distincts pour pondre. Une alimentation riche en protéines et un éclairage d’au moins 12 heures par jour favorisent la ponte.',
      'Proposez un tube en PVC court ou un autre support : les œufs, retenus par des filaments, y sont collés et soignés par les parents.',
      'Une fois les œufs pondus, vous pouvez déplacer le tube avec les œufs dans un bac identique, à l’abri des prédateurs, avec une aération très douce.',
      'Les œufs éclosent en environ 8 jours, selon la température.',
    ],
    'Les larves de 3 à 3,5 mm reçoivent d’abord des rotifères enrichis en acides gras (DHA, EPA), puis des nauplies d’artémia vers le 7e jour et enfin des aliments microparticulaires, jusqu’à la fixation, qui a lieu entre 26 et 58 jours après l’éclosion selon l’espèce. Les jeunes fixés sont fragiles.',
    'Les pertes d’œufs et de larves sont fréquentes : l’alimentation des larves doit être gérée avec soin.',
  ),
  'gobie-clown': r(
    'Difficile',
    'Œufs collés sur un support, gardés par le mâle',
    'Le gobie clown jaune pond sur le corail qui l’abrite ou sur toute surface du bac. La ponte est signalée seulement de façon sporadique chez les amateurs, car les larves sont minuscules et difficiles à nourrir.',
    [
      'Un aquarium d’au moins 100 L, car ces gobies se disputent dans les très petits bacs',
      'Plusieurs gobies pour obtenir un couple, ou un couple déjà formé',
      'Un bac d’élevage, et de grandes quantités de rotifères et de petits ciliés',
      'Des nauplies d’artémia pour les jeunes au moment de la fixation',
    ],
    [
      'Gardez un couple dans un bac d’au moins 100 L ; en ajouter plusieurs peut aider à en obtenir un.',
      'La femelle dépose ses œufs sur le corail hôte ou sur la surface qu’ils utilisent dans le bac ; la fécondation est externe.',
      'Le mâle garde les œufs, les ventile et retire les moisissures.',
      'Les œufs éclosent en moins d’une semaine. Une ponte peut donner jusqu’à environ 500 larves.',
    ],
    'Les larves de gobies clowns et de Paragobiodon sont plus petites que celles des autres gobies : il leur faut des proies de moins de 180 microns, comme des ciliés et des rotifères, en grandes quantités. Elles restent planctoniques environ 30 jours avant de se poser sur les branches des coraux. À ce stade, elles acceptent des nauplies d’artémia.',
    'L’élevage des larves est l’étape qui fait échouer la plupart des tentatives.',
  ),
  'gobie-crevette': nr(
    'Très difficile',
    'Le gobie crevette jaune fait partie des gobies produits à l’échelle commerciale, mais cette production relève d’écloseries professionnelles. En aquarium amateur, un rapport d’éleveur décrit une ponte de plus de 5 000 œufs jaunes fixés au plafond d’un demi-pot de fleurs, éclos en 4 à 5 jours au lever du jour : les larves de moins de 2 mm ont reçu des rotifères, mais la survie a chuté à moins de 1 % à la 4e semaine et aucune n’a dépassé 30 jours.',
  ),
  'gobie-nemateleotris': nr(
    'Très difficile',
    'Le gobie nemateleotris (poisson de feu) n’est pas élevé en aquarium amateur. Un laboratoire de l’université de Floride a obtenu des pontes de 3 000 à 6 000 œufs environ chaque mois chez un couple, et élevé des larves jusqu’à 52 jours sans qu’elles se posent. Le passage des nauplies de copépodes à l’artémia provoque une forte mortalité : l’espèce reste au stade de la recherche.',
  ),
  'gobie-a-longs-filaments': nr(
    'Très difficile',
    'Le genre Stonogobiops est cité parmi les genres de gobies élevés en captivité, et une photo montre un Stonogobiops yasha qui garde ses œufs. Nous n’avons toutefois retrouvé aucun protocole publié pour cette espèce : aucune méthode accessible à un amateur n’est documentée.',
  ),
  'gobie-nettoyeur-de-sable': nr(
    'Très difficile',
    'Les genres Valenciennea et Amblygobius sont cités comme élevés en captivité, mais aucune espèce de ces genres ne figure parmi les gobies produits couramment. Aucun protocole publié pour cette espèce n’a été retrouvé : aucune méthode accessible à un amateur n’est documentée.',
  ),
  'gobie-sifteur-de-sable': nr(
    'Très difficile',
    'Les genres Valenciennea et Amblygobius sont cités comme élevés en captivité, mais aucune espèce de ces genres ne figure parmi les gobies produits couramment. Aucun protocole publié pour cette espèce n’a été retrouvé : aucune méthode accessible à un amateur n’est documentée.',
  ),
  'blennie-a-queue-fourchue': r(
    'Difficile',
    'Œufs collés dans une cavité, gardés par le mâle',
    'La blennie à queue fourchue se reproduit en bac et a été élevée par des chercheurs : les pontes sont régulières, et l’éclosion se passe bien. La difficulté est l’élevage des larves, qui demande des rotifères puis des nauplies d’artémia.',
    [
      'Un petit groupe d’adultes (des harems de six poissons ont pondu dans un essai), avec des abris en tube PVC de 50 mm à entrée réduite à 25 mm',
      'Un bac d’éclosion séparé pour y placer les œufs juste avant l’éclosion',
      'Une alimentation riche en protéines (plus de 40 %) complétée d’algues pour les adultes',
      'Des rotifères enrichis, de l’eau verte, des nauplies d’artémia et des aliments microparticulaires pour les larves',
    ],
    [
      'Formez des couples en laissant un petit groupe de jeunes s’apparier seul, ou installez un harem.',
      'Offrez des abris en tube PVC : le mâle y garde les œufs. Dans l’essai cité, la ponte a débuté environ trois mois après l’arrivée des poissons ; la femelle lance la parade.',
      'Les œufs, collés au support, mesurent environ 1 mm ; ils sont jaunes ou orange à la ponte puis grisent en se développant. Un couple peut ensuite pondre environ tous les 8 jours.',
      'Les œufs restent avec les parents : ils éclosent mieux et attrapent moins de maladies. Ils éclosent en 7 à 11 jours selon la température (environ 181 heures à 28 °C dans l’essai).',
      'Juste avant l’éclosion, déplacez les œufs dans un bac séparé pour que les parents ne mangent pas les larves.',
    ],
    'Les larves de 3 mm environ vivent sur leur vitellus jusqu’au 3e jour, puis reçoivent des rotifères enrichis (avec de l’eau verte), puis des nauplies d’artémia vers le 7e jour (elles peuvent en manger entre les jours 6 et 10), et ensuite des aliments microparticulaires. La fixation a lieu vers 35 jours après l’éclosion.',
    'Chez les Meiacanthus, les premières pontes peuvent demander des mois et donner de petites pontes ou des larves de mauvaise qualité.',
  ),
  'blennie-bicolore': nr(
    'Très difficile',
    'Le genre Ecsenius figure parmi les genres de blennies élevés en captivité, mais aucune méthode détaillée n’a été publiée pour cette espèce. Chez les blennies qui pondent dans une cavité (Meiacanthus, Salarias), le mâle garde les œufs ; pour Ecsenius bicolor, aucun protocole fiable n’a été retrouvé.',
  ),
  'blennie-leopard': nr(
    'Très difficile',
    'La blennie léopard (Salarias fasciatus) n’a été élevée avec succès que très récemment : en 2023, un producteur (The Biota Group) a annoncé ses premiers jeunes, alors qu’aucun jeune n’avait jamais été publié auparavant. Les blennies de ce genre pondent dans une cavité où le mâle garde les œufs, et leurs larves se posent dès le 14e jour environ, mais aucun protocole accessible à un amateur n’existe.',
  ),
  'hippocampe': r(
    'Difficile',
    'Gestation par le mâle (poche incubatrice)',
    'Chez l’hippocampe, c’est le mâle qui porte les œufs dans une poche sur le ventre et qui met bas. Les couples peuvent se reproduire en aquarium ; la difficulté, ce sont les tout premiers jours des petits, qui demandent des proies vivantes minuscules.',
    MAT_SEAHORSE,
    ETAPES_SEAHORSE,
    'Pendant les premiers jours, les petits reçoivent des copépodes et des rotifères, car l’artémia est plus difficile à digérer. À partir du 4e ou 5e jour, on donne des nauplies d’artémia enrichies en algues. Vers 2 mois, ils passent à des mysis vivantes et des cyclops, puis à des mysis congelées pour les sevrer des proies vivantes.',
    PREC_SEAHORSE,
  ),
  'hippocampe-kuda': r(
    'Difficile',
    'Gestation par le mâle (poche incubatrice)',
    'L’hippocampe kuda se reproduit en captivité : des élevages indiens obtiennent des centaines de jeunes par naissance. Comme chez tous les hippocampes, la réussite dépend des premiers jours des petits et d’une alimentation vivante adaptée.',
    MAT_SEAHORSE,
    ETAPES_SEAHORSE,
    'Dans une étude indienne, une naissance donnait en moyenne environ 262 jeunes, nourris à volonté de nauplies d’artémia ; en 30 jours, ils passaient de 7,8 mm à 31 mm. La survie par cycle d’élevage est passée de moins de 1 % à environ 65 % après amélioration des conditions d’élevage. Pour un amateur, commencez par des copépodes et des rotifères pendant les premiers jours, comme pour les autres hippocampes.',
    PREC_SEAHORSE,
  ),
  'poisson-pipe-a-bandes': r(
    'Très difficile',
    'Incubation par le mâle, petits indépendants à la naissance',
    'Le poisson-pipe à bandes a été reproduit en élevage : ses petits naissent transparents, comme de petites copies des adultes, et ils sont attirés par la lumière. Le principal danger est le système d’aspiration du bac et la nourriture des nouveau-nés.',
    [
      'Un couple de poissons-pipes dans un bac dont le trop-plein est protégé (filtre grillagé) ou un bac de mise bas',
      'Un bac d’élevage noirci, avec un seul point éclairé où les petits se rassemblent',
      'Des rotifères enrichis en acides gras, ou des copépodes',
    ],
    [
      'Installez un couple dans un bac calme. Comme chez tous les syngnathidés (hippocampes et poissons-pipes), c’est le mâle qui porte les œufs.',
      'Avant la naissance, protégez le trop-plein du bac ou déplacez le parent : les nouveau-nés pourraient être aspirés.',
      'Les petits naissent transparents et attirés par la lumière : ils se regroupent près de la surface.',
    ],
    'Comme pour les petits hippocampes pélagiques, on commence par des rotifères enrichis ou des copépodes larvaires. Un éleveur noircit le bac d’élevage et éclaire un seul point, où les petits viennent manger. La coloration de la queue apparaît vers 15 mm.',
    'La durée de gestation n’est pas précisée dans les sources consultées.',
  ),
  'requin-taupe-requin-de-recif-aquarium-geant': r(
    'Difficile',
    'Ovipare (capsules d’œufs)',
    'Le requin bambou à bandes brunes pond des œufs en capsules et peut se reproduire en captivité. La vraie contrainte est la taille : l’adulte atteint environ 1 m et la maturité n’est atteinte qu’à environ 63 cm pour la femelle et 68 à 76 cm pour le mâle, soit bien plus que ce qu’un aquarium familial peut accueillir.',
    [
      'Un très grand bac ou bassin, adapté à des animaux de 1 m',
      'Au moins un mâle et une femelle adultes',
    ],
    [
      'Gardez un mâle et une femelle matures : les femelles atteignent la maturité vers 63 cm, les mâles vers 68 à 76 cm.',
      'La femelle dépose au fond des capsules d’œufs aplaties d’environ 11 × 15 cm. Les embryons vivent entièrement sur leur vitellus.',
      'En captivité, l’éclosion peut prendre jusqu’à quatre mois.',
      'Les petits mesurent 13 à 17 cm à l’éclosion.',
    ],
    'Les jeunes sont déjà bien formés à la naissance. Prévoyez surtout de l’espace, car ils deviennent vite grands.',
    'L’espèce peut dépasser un mètre à l’âge adulte et vit environ 25 ans : elle ne convient pas à un aquarium domestique ordinaire.',
  ),
  'poisson-lion-volant': nr(
    'Très difficile',
    'Le poisson-lion volant n’a pas été reproduit en aquarium domestique. En mer, le mâle fait une parade pour attirer plusieurs femelles ; elles libèrent des milliers d’œufs collés par un mucus qui se dissout après environ 36 heures, puis les larves vivent en plancton. Aucune méthode d’élevage de ces larves n’est publiée pour un amateur.',
    'Espèce venimeuse. Introduite dans l’Atlantique occidental et le golfe du Mexique, où elle cause des dégâts écologiques : ne la relâchez jamais dans le milieu naturel.',
  ),
  'poisson-comete': nr(
    'Très difficile',
    'Le poisson-comète a été élevé par un producteur américain (Sustainable Aquatics), mais aucune méthode d’élevage détaillée n’a été publiée. Les obstacles cités sont l’obtention de pontes régulières chez les couples et l’agressivité entre jeunes ; la croissance est très lente, comparable à celle des mandarins.',
  ),
  'pseudochromis-royal': nr(
    'Très difficile',
    'Le pseudochromis royal a déjà été reproduit en captivité, mais on ne sait pas s’il est produit commercialement, et aucun protocole détaillé n’est publié. Le pseudochromis de Fridman, un proche, pond dans une cavité gardée par le mâle ; pour le pseudochromis royal lui-même, aucune méthode fiable n’a été retrouvée.',
  ),
  'assessor-bleu': nr(
    'Très difficile',
    'L’assessor bleu est aujourd’hui vendu principalement issu d’élevages professionnels, mais aucun protocole détaillé n’est publié pour cette espèce. Aucune méthode accessible à un amateur n’est documentée.',
  ),
  'chirurgien-bleu': nr('Très difficile', 'Le chirurgien bleu a été produit à l’université de Floride, mais seulement en petits lots. ' + TEXTE_CHIRURGIEN),
  'chirurgien-voile-jaune': nr('Très difficile', TEXTE_CHIRURGIEN),
  'chirurgien-pourpre': nr('Très difficile', TEXTE_CHIRURGIEN),
  'chirurgien-voile': nr('Très difficile', TEXTE_CHIRURGIEN),
  'chirurgien-kole': nr('Très difficile', TEXTE_CHIRURGIEN),
  'chirurgien-bleu-poudre': nr('Très difficile', TEXTE_CHIRURGIEN),
  'nason-a-licorne': nr('Très difficile', 'Les nasons sont des poissons de la même famille que les chirurgiens. ' + TEXTE_CHIRURGIEN),
  'demoiselle-bleue': nr('Très difficile', TEXTE_DEMOISELLE_CHRYSIPTERA),
  'demoiselle-azur': nr('Très difficile', TEXTE_DEMOISELLE_CHRYSIPTERA),
  'demoiselle-jaune-et-bleue': nr('Très difficile', TEXTE_DEMOISELLE_CHRYSIPTERA),
  'demoiselle-verte': nr(
    'Très difficile',
    'Parmi les 28 genres de demoiselles, seuls les poissons-clowns (Amphiprion et Premnas) sont élevés à l’échelle commerciale : les larves des autres demoiselles, très petites, sont difficiles à élever. Aucun protocole accessible à un amateur n’est publié pour la demoiselle verte.',
  ),
  'demoiselle-a-trois-bandes': nr('Très difficile', TEXTE_DASCYLLUS),
  'demoiselle-a-trois-points': nr('Très difficile', TEXTE_DASCYLLUS),
  'poisson-ange-nain': nr('Très difficile', TEXTE_ANGE_NAIN),
  'poisson-ange-bicolore': nr('Très difficile', TEXTE_ANGE_NAIN),
  'poisson-ange-citron': nr('Très difficile', TEXTE_ANGE_NAIN),
  'poisson-ange-cherub': nr('Très difficile', TEXTE_ANGE_NAIN),
  'poisson-ange-de-bellus': nr(
    'Très difficile',
    'Les poissons-anges (famille des Pomacanthidae) sont produits en élevage seulement en petites quantités et rarement. Aucune reproduction du poisson-ange de Bellus n’est documentée en aquarium amateur.',
  ),
  'poisson-ange-royal': nr(
    'Très difficile',
    'Les poissons-anges (famille des Pomacanthidae) sont produits en élevage seulement en petites quantités et rarement. À notre connaissance, aucune reproduction du poisson-ange royal n’est documentée en aquarium amateur ; les poissons vendus sont prélevés dans la nature.',
  ),
  'labre-nettoyeur': nr('Très difficile', TEXTE_LABRE),
  'labre-fee-de-scott': nr('Très difficile', TEXTE_LABRE),
  'labre-de-carpenter': nr('Très difficile', TEXTE_LABRE),
  'labre-a-six-lignes': nr('Très difficile', TEXTE_LABRE),
  'labre-jaune': nr('Très difficile', TEXTE_LABRE),
  'labre-leopard': nr('Très difficile', TEXTE_LABRE),
  'napoleon': nr(
    'Très difficile',
    'Le napoléon est l’un des plus grands poissons de récif (jusqu’à 2,3 m) et un hermaphrodite protogyne : en mer, les adultes se rassemblent pour pondre en pleine eau. Aucune reproduction n’est documentée en aquarium amateur.',
    'Espèce inscrite à l’annexe II de la CITES et classée « en danger » par l’UICN.',
  ),
  'anthias-a-ecailles-carrees': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'poisson-perroquet': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'poisson-papillon': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'poisson-cocher': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'baliste-picasso': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'baliste-clown': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'baliste-noir-a-dents-rouges': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'poisson-coffre-jaune': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'canthigaster-de-valentin': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'poisson-rasoir': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'idole-des-maures': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'anguille-ruban': nr('Très difficile', TEXTE_NON_DOCUMENTE),
  'poisson-lapin-renard': nr(
    'Très difficile',
    'Un brevet chinois décrit l’élevage artificiel d’alevins de Siganus vulpinus en intérieur, ce qui relève d’un élevage professionnel. Aucune méthode accessible à un amateur n’est publiée pour cette espèce.',
  ),
  // @@FIN@@
  'medaka': r(
    'Facile',
    'Ovipare (œufs portés puis déposés sur les plantes)',
    "Le medaka pond presque tous les jours à la belle saison. Après la fécondation, tôt le matin, la femelle porte sa grappe d'œufs sous le ventre pendant quelques heures, puis la dépose sur des plantes fines. Une ponte compte en général 15 à 40 œufs, qui éclosent en 7 à 14 jours selon la température.",
    [
      "Un groupe d'adultes bien nourris, sans trop de mâles (plusieurs mâles se gênent pendant l'accouplement)",
      "Des plantes fines où déposer les œufs : mousse de Java, cératophylle, racines de plantes flottantes, ou une frayère en fibres",
      "Un petit bac ou une boîte d'élevage séparée pour les œufs",
      "Infusoires ou nourriture en poudre très fine, puis nauplies d'artémia pour les alevins",
    ],
    [
      "Offrez de longues journées : environ 13 à 14 heures de lumière par jour, et une eau tiède (la ponte est optimale vers 22 à 28 °C ; rien sous 10 °C). En bassin, elle démarre seule à la fin du printemps.",
      "Nourrissez copieusement les adultes, avec des proies vivantes ou congelées en complément.",
      "Repérez les sexes : le mâle a une nageoire anale plus grande et plus carrée ; celles de la femelle sont plus petites, à bord régulier. Le matin, la femelle porte souvent sa grappe d'œufs sous le ventre.",
      "Chaque jour, récupérez les œufs accrochés aux plantes (ou déplacez la touffe de mousse) dans le bac séparé : les adultes mangent les alevins.",
      "Laissez incuber 7 à 14 jours dans une eau propre, et retirez les œufs devenus blancs.",
    ],
    "Les alevins sont minuscules : donnez des infusoires ou une poudre très fine plusieurs fois par jour, puis des nauplies d'artémia. Triez-les par taille, car les plus grands mangent les plus petits. Ils deviennent adultes vers 2 à 3 mois.",
    "Ne laissez jamais œufs et alevins avec les adultes : les parents ne s'en occupent pas et mangent les petits.",
  ),

  // ── Fiches ajoutées le 01/12/2026 ──
  'spotted-talking-catfish': nr(
    'Très difficile',
    'Les pontes du poisson-chat parleur tacheté en aquarium sont rares et le plus souvent accidentelles, sans protocole reproductible. Comme d’autres Doradidés, il pondrait dans un nid de débris végétaux après une baisse de température et de forts changements d’eau qui imitent la saison des pluies. Les poissons vendus proviennent de la nature ou d’élevages professionnels qui utilisent des hormones.',
    'Si des alevins apparaissent, retirez-les dans un bac séparé et nourrissez-les de nauplies d’artémia et de microvers.',
  ),
  'sajica': substrat(
    'Facile',
    'Pondeur sur substrat caché, soins biparentaux',
    'Le sajica pond dans une grotte ou sous une pierre, où la femelle colle 100 à 300 œufs. Les deux parents gardent la ponte, qui éclot en environ 3 jours à 26 °C, puis conduisent les alevins pendant plusieurs semaines.',
    'Dès la nage libre (environ 5 à 7 jours après la ponte), donnez des nauplies d’artémia et une nourriture en poudre plusieurs fois par jour. Les parents gardent les alevins quelques semaines ; séparez-les quand le couple prépare une nouvelle ponte.',
    'Un couple qui garde ses petits devient agressif : prévoyez un bac assez grand ou une séparation pour les autres poissons.',
  ),
  'axolotl': r(
    'Facile',
    'Fécondation interne par spermatophores, œufs pondus un à un',
    'L’axolotl se reproduit à partir de 12 à 18 mois. Le mâle dépose sur le fond de petits paquets de sperme que la femelle récupère avec son cloaque ; elle pond ensuite plusieurs centaines d’œufs, un par un, sur les plantes et le décor. Les larves éclosent en 10 à 14 jours.',
    [
      'Un mâle et une femelle adultes, en bonne santé, d’au moins 18 mois pour la femelle',
      'Des plantes (naturelles ou artificielles) et des décors lisses où la femelle peut coller ses œufs',
      'Plusieurs bacs ou bacs à étages pour élever et trier les larves par taille',
      'Des nauplies d’artémia, puis des daphnies et des vers de vase hachés',
    ],
    [
      'Identifiez les sexes : le mâle adulte a un cloaque nettement gonflé à la base de la queue, la femelle un corps plus rond.',
      'Une baisse de température de quelques degrés puis un retour progressif, avec un éclairage qui imite l’allongement des jours, déclenche souvent la parade.',
      'Le mâle dépose plusieurs spermatophores sur le fond et guide la femelle au-dessus ; elle pond dans les heures ou le jour suivant.',
      'Retirez les adultes ou déplacez les œufs dans un bac séparé : les parents les mangent.',
      'Laissez incuber 10 à 14 jours à 18-20 °C, et retirez les œufs blancs, non fécondés ou moisis.',
    ],
    'Les larves se nourrissent d’abord de leur réserve vitelline, puis de nauplies d’artémia vivantes plusieurs fois par jour. Passez ensuite aux daphnies, aux vers de vase hachés et aux petits vers. Triez-les souvent par taille : elles se mordent et se mangent entre elles. Les pattes avant apparaissent vers 2 à 3 semaines.',
    'Une seule ponte donne des centaines d’animaux protégés par la CITES (annexe II, annexe B de l’UE) : avant de faire reproduire, assurez-vous de pouvoir les placer, et remettez à chaque acheteur une attestation de cession indiquant leur naissance en captivité.',
  ),
  'escargot-assassin': r(
    'Facile',
    'Sexes séparés, capsules d’un seul œuf collées sur le décor',
    'L’escargot assassin a des sexes séparés, impossibles à distinguer de l’extérieur. Après l’accouplement, la femelle colle sur le décor de petites capsules transparentes contenant chacune un seul œuf. La reproduction reste lente, ce qui évite toute prolifération.',
    [
      'Un groupe de 5 à 6 escargots pour obtenir des couples',
      'Un fond de sable fin, où les jeunes s’enfouissent',
      'Une eau assez dure, entre 25 et 27 °C',
      'Une nourriture carnée abondante : escargots, vers de vase, pastilles carnées',
    ],
    [
      'Gardez un petit groupe et nourrissez-le généreusement de proies et d’aliments carnés.',
      'Les accouplements durent souvent plusieurs heures : on voit deux escargots soudés coquille contre coquille.',
      'La femelle colle ensuite une à quelques capsules carrées sur les pierres, le bois ou les vitres.',
      'L’éclosion a lieu après 3 à 6 semaines selon la température.',
      'Le jeune escargot s’enfouit aussitôt dans le sable et n’en ressort qu’après plusieurs mois, à 5 à 7 mm.',
    ],
    'Les jeunes grandissent cachés dans le sable, où ils se nourrissent de détritus et de petites proies. Laissez quelques restes carnés au fond. Ils deviennent visibles au bout de 3 à 6 mois.',
    'Ne relâchez jamais d’escargots assassins dans la nature : ils menaceraient les escargots indigènes.',
  ),
  'killi-bitaeniatum': r(
    'Modérée',
    'Pondeur sur plantes, non annuel',
    'Le killi bitaeniatum pond chaque jour quelques œufs dans les plantes fines ou une frayère. Les œufs éclosent en 12 à 18 jours à 23-24 °C, et les alevins mangent tout de suite des nauplies d’artémia.',
    MAT_PONTE_MAILLE,
    [
      'Installez un mâle avec deux ou trois femelles dans un petit bac, à l’eau douce et acide.',
      'Placez une frayère en laine acrylique ou une touffe de mousse de Java.',
      'Nourrissez abondamment avec des proies vivantes ou congelées.',
      'Ramassez les œufs tous les 2 ou 3 jours et placez-les dans une petite boîte avec de l’eau du bac et une goutte de bleu de méthylène.',
      'Retirez chaque jour les œufs blancs, et transférez les alevins dans un bac d’élevage dès l’éclosion.',
    ],
    'Les alevins acceptent tout de suite les nauplies d’artémia et les microvers. Faites de petits changements d’eau fréquents et triez-les par taille, car les plus gros mangent les plus petits.',
    'Gardez les populations (codes de localité) séparées et indiquez la localité lors de chaque cession.',
  ),
  'pistogramma-agassizii-fire-red': r(
    'Modérée',
    'Pondeur en grotte, soins maternels',
    'L’Apistogramma agassizii pond 50 à 150 œufs rouges au plafond d’une grotte. La femelle garde seule la ponte, puis conduit le banc d’alevins pendant plusieurs semaines, pendant que le mâle défend les abords.',
    [
      'Un bac calme de 60 L au moins, avec une grotte par femelle (noix de coco, petite cavité)',
      'Une eau très douce et acide : pH 5 à 6,5, conductivité faible, 26-28 °C',
      'Des feuilles mortes (catappa, chêne) qui libèrent des tanins',
      'Nauplies d’artémia et microvers pour les alevins',
    ],
    [
      'Gardez un mâle avec une ou deux femelles, chacune avec sa grotte.',
      'Abaissez progressivement la dureté et le pH avec de l’eau osmosée et des feuilles mortes.',
      'Quand la femelle prend une livrée jaune vif barrée de noir, elle a pondu dans sa grotte : ne la dérangez pas.',
      'Les œufs éclosent en 2 à 3 jours ; les alevins nagent environ 5 jours plus tard et la femelle les conduit dans le bac.',
      'Si le mâle gêne la femelle, retirez-le.',
    ],
    'Donnez des nauplies d’artémia vivantes et des microvers plusieurs fois par jour, en petites quantités, et faites de petits changements d’eau réguliers. La femelle garde ses petits 3 à 4 semaines.',
    'Le pH et la température influencent le sexe des alevins : à pH élevé ou très chaud, on obtient surtout des mâles.',
  ),
  'apistogramma-a-trois-bandes': r(
    'Modérée',
    'Pondeur en grotte, soins maternels',
    'L’Apistogramma à trois bandes pond 40 à 100 œufs au plafond d’une petite cavité. La femelle les garde seule ; l’éclosion a lieu en 2 à 3 jours, puis les alevins nagent environ 5 jours plus tard.',
    [
      'Un bac calme et planté de 60 L au moins, avec plusieurs petites grottes',
      'Une eau douce et acide à 27-29 °C',
      'Des feuilles mortes et des plantes fines',
      'Nauplies d’artémia et microvers pour les alevins',
    ],
    [
      'Gardez un mâle avec deux femelles, chacune disposant de sa cavité.',
      'Conditionnez-les avec des proies vivantes ou congelées variées.',
      'La femelle pond dans sa grotte et prend une livrée jaune contrastée : elle chasse alors tous les poissons qui s’approchent.',
      'Laissez-la soigner les œufs et conduire les alevins ; retirez les autres poissons si le bac est petit.',
    ],
    'Nourrissez les alevins de nauplies d’artémia et de microvers plusieurs fois par jour, avec de petits changements d’eau réguliers.',
  ),
  'escargot-zebre': r(
    'Modérée',
    'Sexes séparés, ponte gélatineuse sous l’eau',
    'L’escargot zèbre a des sexes séparés. Contrairement aux Pomacea, qui pondent hors de l’eau, il dépose sous l’eau des grappes gélatineuses d’œufs transparents. Les jeunes éclosent en 2 à 3 semaines.',
    [
      'Un petit groupe de 4 à 6 escargots pour obtenir des couples',
      'Une eau moyennement dure à dure (GH supérieur à 8), entre 22 et 26 °C',
      'Un sol de sable fin et des légumes blanchis',
    ],
    [
      'Gardez un petit groupe et nourrissez-le de façon variée (pastilles, légumes blanchis).',
      'Repérez les grappes gélatineuses d’œufs collées sur les vitres ou les décors.',
      'Laissez-les en place, ou déplacez le support dans un bac sans poissons pour améliorer la survie.',
      'Les jeunes éclosent en 2 à 3 semaines et s’enfouissent dans le sol.',
    ],
    'Les jeunes se nourrissent de biofilm, de nourriture en poudre et de légumes blanchis. Maintenez une eau assez dure pour que leur coquille se forme bien.',
  ),
  'red-dragon': malawi(
    'Facile',
    'L’Aulonocara Red Dragon est un incubateur buccal maternel : la femelle incube 20 à 50 œufs pendant environ 3 semaines, sans s’alimenter, puis libère des alevins déjà autonomes.',
    'Dès leur sortie de la bouche, les alevins acceptent des nauplies d’artémia et des granulés écrasés, plusieurs fois par jour.',
    'Comme beaucoup de formes de couleur d’Aulonocara, cette variété peut être d’origine hybride : ne la croisez pas avec d’autres Aulonocara, et signalez qu’il s’agit d’une forme d’élevage lors d’une cession.',
  ),
  'requin-argente': nr(
    'Impossible en captivité',
    'Le requin argenté ne se reproduit pas en aquarium amateur : sa taille adulte et son besoin d’espace l’en empêchent. Les poissons du commerce sont produits dans des fermes d’Asie du Sud-Est, en bassins extérieurs et le plus souvent par injection d’hormones. L’espèce pond des œufs libres, sans soins parentaux.',
  ),
  'barbu-dore': dispersee(
    'Facile',
    'Le barbu doré pond plusieurs centaines d’œufs légèrement collants dans les plantes fines, souvent au petit matin. Les œufs éclosent en 24 à 48 heures à 24-26 °C et les alevins nagent librement environ 3 jours plus tard.',
    'Nourrissez les alevins d’infusoires ou d’un aliment liquide pendant quelques jours, puis de nauplies d’artémia et de nourriture en poudre.',
  ),
  'barbeau-aluminium-a-queue-rouge': nr(
    'Impossible en captivité',
    'Aucune reproduction n’est documentée en aquarium amateur. Dans la nature, l’espèce migre vers les zones inondées à la saison des pluies pour y pondre des œufs libres. Les poissons du commerce proviennent d’élevages en bassins d’Asie du Sud-Est, souvent avec stimulation hormonale.',
  ),
  'betta-d-edith': r(
    'Modérée',
    'Incubation buccale paternelle',
    'Le Betta d’Edith est un incubateur buccal : après l’enlacement, la femelle crache les œufs vers le mâle, qui les garde en bouche 10 à 14 jours. Les alevins relâchés mesurent environ 5 mm.',
    [
      'Un couple dans un bac calme de 60 L, sans autres poissons',
      'Une eau douce et acide, tamisée par des plantes flottantes, avec des feuilles mortes',
      'Un couvercle bien ajusté pour garder l’air chaud et humide',
      'Nauplies d’artémia et microvers pour les alevins',
    ],
    [
      'Installez un couple bien nourri dans son bac, avec beaucoup de cachettes.',
      'L’enlacement a lieu près du fond ; la femelle recueille les œufs et les crache vers le mâle, qui les prend en bouche.',
      'Repérez le mâle incubateur : gorge gonflée, il se tient à l’écart et ne mange plus.',
      'Ne le déplacez pas pendant l’incubation : stressé, il risque d’avaler la ponte.',
      'Après 10 à 14 jours, il relâche les alevins ; vous pouvez alors les transférer dans un bac d’élevage.',
    ],
    'Les alevins acceptent tout de suite les nauplies d’artémia et les microvers. Les parents les mangent rarement, mais un bac séparé améliore la survie.',
  ),
  'reticulate-loach': nr(
    'Impossible en captivité',
    'La reproduction spontanée du botia réticulé en aquarium n’est pas documentée de façon fiable. Comme les autres botias, il effectue dans la nature des migrations de reproduction liées à la mousson ; les poissons vendus sont capturés dans la nature ou produits en ferme par injection d’hormones.',
  ),
  'galaxy-shrimp': caridina(
    'Difficile',
    'La crevette Galaxy est un hybride de Caridina. La femelle porte 20 à 40 œufs environ 4 semaines sous l’abdomen ; les jeunes naissent déjà formés, mais leur couleur est imprévisible.',
    'Hybride : une partie de la descendance revient à des couleurs plus ternes. Ne la mélangez pas avec d’autres Caridina si vous voulez garder une lignée lisible, et précisez qu’il s’agit d’un hybride lors d’une cession.',
  ),
  'poisson-a-tete-de-serpent': r(
    'Modérée',
    'Incubation buccale paternelle (données d’élevage peu nombreuses)',
    'Channa asiatica fait partie des petits têtes-de-serpent dont le mâle incube les œufs en bouche environ une semaine ; le couple garde ensuite les alevins. Les retours d’élevage restent peu nombreux.',
    [
      'Un couple formé dans un bac spécifique bien couvert, avec des plantes flottantes et des cachettes',
      'Une période plus fraîche en hiver (15-18 °C) suivie d’un réchauffement progressif',
      'Des nauplies d’artémia, puis des vers de vase hachés pour les jeunes',
    ],
    [
      'Laissez un couple se former au sein d’un groupe de jeunes, puis séparez les autres.',
      'Après un hiver plus frais, remontez la température et augmentez la durée d’éclairage.',
      'Après l’enlacement, le mâle recueille les œufs en bouche et se tient à l’écart.',
      'Laissez le couple seul pendant l’incubation et la garde des alevins.',
    ],
    'Nourrissez les jeunes de nauplies d’artémia, puis de vers de vase hachés. Séparez-les par taille dès quelques centimètres : ils deviennent cannibales.',
    'Ne relâchez jamais de Channa dans la nature.',
  ),
  'pulchra-snakehead': r(
    'Modérée',
    'Incubation buccale paternelle, puis soins biparentaux',
    'Chez le tête-de-serpent pulchra, le mâle garde les œufs en bouche environ une semaine, puis le couple protège les alevins pendant plusieurs semaines. La femelle pond alors parfois des œufs non fécondés qui servent de nourriture aux jeunes.',
    [
      'Un couple formé dans un bac spécifique hermétiquement couvert',
      'Des racines, des plantes et des cachettes pour casser les lignes de vue',
      'Une période plus fraîche en hiver, puis un réchauffement progressif',
      'Des nauplies d’artémia et des vers de vase pour les jeunes',
    ],
    [
      'Laissez un couple se former au sein d’un groupe de jeunes, puis séparez les autres.',
      'Après un hiver plus frais (16-18 °C), remontez progressivement la température.',
      'Après l’enlacement, le mâle prend les œufs en bouche et ne mange plus.',
      'Laissez le couple garder les alevins : les parents s’en occupent plusieurs semaines.',
    ],
    'Complétez la nourriture apportée par les parents avec des nauplies d’artémia puis des vers de vase. Séparez les jeunes à quelques centimètres, car ils deviennent cannibales.',
    'Ne relâchez jamais de Channa dans la nature.',
  ),
  'demasoni': malawi(
    'Facile',
    'Le demasoni est un incubateur buccal maternel : la femelle incube 10 à 20 œufs environ 3 semaines. Dans un groupe nombreux, une partie des alevins survit souvent dans les fissures des rochers.',
    'Les jeunes mangent tout de suite des paillettes de spiruline écrasées et des nauplies d’artémia.',
    'Gardez au moins 12 demasoni : en petit nombre, le mâle dominant peut tuer ses congénères. Évitez les autres mbunas à rayures bleues (hybridation, combats).',
  ),
  'yellowfin-mbuna': malawi(
    'Facile',
    'Le mbuna flavus est un incubateur buccal maternel : la femelle incube 10 à 25 œufs environ 3 semaines, sans s’alimenter.',
    'Les alevins mangent dès leur sortie des nauplies d’artémia et des paillettes végétales écrasées.',
  ),
  'saulosi': malawi(
    'Facile',
    'Le saulosi est un incubateur buccal maternel : la femelle, jaune, incube une quinzaine d’œufs environ 3 semaines. Tous les jeunes naissent jaunes ; les mâles virent au bleu vers 4 à 5 cm.',
    'Les alevins acceptent tout de suite nauplies d’artémia et paillettes végétales écrasées, et grandissent vite.',
  ),
  'duplicareus-cory': r(
    'Modérée',
    'Œufs collés sur un support, sans soins parentaux',
    'Le Corydoras duplicareus pond 30 à 60 œufs collés sur les vitres ou les plantes, en position en « T ». Les œufs éclosent en 4 à 5 jours.',
    MAT_CORYDORAS,
    ETAPES_CORYDORAS_PONTE,
    'Après résorption de la vésicule, nourrissez les alevins de microvers, de nauplies d’artémia et de poudre fine, sur une fine couche de sable propre. Faites de petits changements d’eau quotidiens.',
    'Espèce d’eaux noires : une eau douce, acide et pas trop chaude (22 à 26 °C) améliore la fertilité des œufs.',
  ),
  'corydoras-poivre': r(
    'Facile',
    'Œufs collés sur un support, sans soins parentaux',
    'Le Corydoras poivré est l’un des corydoras les plus faciles à reproduire : la femelle colle 100 à 300 œufs sur les vitres, les plantes ou le décor. Les œufs éclosent en 4 à 6 jours.',
    MAT_CORYDORAS,
    ETAPES_CORYDORAS_PONTE,
    'Nourrissez les alevins de microvers, de nauplies d’artémia et de nourriture en poudre, avec des changements d’eau fréquents. Ils grandissent vite.',
    'Espèce subtropicale : évitez une eau au-dessus de 25 °C en permanence, qui réduit la fertilité.',
  ),
  'crossocheilus-siamensis': nr(
    'Impossible en captivité',
    'La reproduction du mangeur d’algues siamois n’est pas réalisée en aquarium amateur : les poissons du commerce sont produits en fermes d’Asie du Sud-Est par stimulation hormonale, ou capturés dans la nature. L’espèce pond des œufs libres sans soins parentaux.',
  ),
  'white-top-hara': malawi(
    'Facile',
    'Le Cynotilapia White Top Hara est un incubateur buccal maternel : la femelle pond 10 à 30 œufs au fond d’une grotte et les incube environ 3 semaines.',
    'Les alevins mangent dès leur sortie des nauplies d’artémia et des paillettes écrasées.',
    'Ne mélangez pas plusieurs formes de Cynotilapia afra ni des mbunas bleus rayés, pour éviter les hybrides, et indiquez la localité lors d’une cession.',
  ),
  'galaxy-rasbora': r(
    'Facile',
    'Ponte dispersée dans les mousses, sans soins parentaux',
    'Le rasbora galaxy pond chaque jour quelques œufs dans la mousse et les plantes fines, près du fond. Les parents mangent œufs et alevins : il faut récolter les œufs régulièrement.',
    [
      'Un bac planté, rempli de mousse de Java ou de plantes très fines',
      'Un petit bac d’élevage avec un filtre éponge',
      'Des infusoires ou un aliment très fin, puis des nauplies d’artémia',
    ],
    [
      'Gardez un groupe avec plus de femelles que de mâles, bien nourri de proies vivantes ou congelées fines.',
      'Les mâles paradent et défendent de petites zones près du fond, où ont lieu les pontes.',
      'Tous les 2 ou 3 jours, déplacez une partie de la mousse dans le bac d’élevage.',
      'Les œufs éclosent en environ 3 jours ; les alevins restent près du fond.',
    ],
    'Les alevins sont très petits : infusoires ou aliment très fin pendant une semaine, puis nauplies d’artémia. Ils prennent leurs couleurs vers 2 à 3 mois.',
  ),
  'daphnie': r(
    'Très facile',
    'Parthénogenèse (femelles seules), œufs de résistance en conditions difficiles',
    'Une culture de daphnies se compose presque uniquement de femelles, qui se reproduisent sans mâle et libèrent des petits déjà formés tous les 3 à 4 jours : une population peut doubler en quelques jours.',
    [
      'Un bac ou un seau dédié de 20 L ou plus, sans filtre qui les aspire',
      'Une eau vieillie, sans chlore ni cuivre',
      'Une lumière douce ou une exposition à mi-ombre',
      'De l’eau verte, de la levure de boulanger délayée ou de la spiruline en poudre',
    ],
    [
      'Démarrez la culture avec quelques dizaines de daphnies dans une eau à 18-22 °C.',
      'Nourrissez très légèrement : l’eau doit redevenir claire en 24 heures.',
      'Remplacez de temps en temps une partie de l’eau par de l’eau vieillie à la même température.',
      'Récoltez régulièrement une partie de la population avec une épuisette fine pour éviter la surpopulation.',
    ],
    'Les jeunes daphnies naissent prêtes à filtrer l’eau, comme les adultes : il n’y a rien à faire de plus que nourrir la culture.',
    'Quand des mâles apparaissent et que les femelles portent des « selles » sombres (œufs de résistance), la culture est en difficulté : récoltez davantage, nourrissez moins et changez une partie de l’eau.',
  ),
  'barbus-de-denison': nr(
    'Très difficile',
    'Le barbus de Denison ne se reproduit qu’exceptionnellement en aquarium amateur. Il pond des œufs dispersés, sans soins, et la production commerciale (Asie du Sud-Est, Inde) utilise des bassins et une stimulation hormonale.',
    'Si vous tentez l’expérience, conditionnez un groupe aux proies vivantes dans un grand bac à fort courant et récupérez les œufs sur une grille ou de la mousse ; les alevins acceptent des infusoires, puis des nauplies d’artémia.',
  ),
  'puntius-pentazona': dispersee(
    'Modérée',
    'Le barbu à cinq bandes pond quelques centaines d’œufs dans les plantes fines, souvent au petit matin. Il lui faut une eau très douce et acide (pH 5,5 à 6,5). Les œufs éclosent en 24 à 48 heures.',
    'Les alevins nagent environ 3 jours après l’éclosion : donnez des infusoires, puis des nauplies d’artémia.',
  ),
  'blennie-de-midas': nr(
    'Très difficile',
    'La femelle dépose ses œufs dans un trou ou un tube gardé par le mâle, qui les ventile jusqu’à l’éclosion. Mais les larves, minuscules et planctoniques, demandent des cultures de rotifères et de phytoplancton : leur élevage n’a été réussi qu’à petite échelle et n’est pas à la portée d’un amateur.',
  ),
  'clown-killi': r(
    'Facile',
    'Pondeur sur plantes flottantes, non annuel',
    'Le killi clown pond chaque jour quelques œufs dans les racines des plantes flottantes ou la mousse. L’incubation dure environ 8 à 12 jours ; les alevins, minuscules, restent juste sous la surface.',
    MAT_PONTE_MAILLE,
    [
      'Installez un couple ou un trio (un mâle, deux femelles) dans un petit bac avec beaucoup de plantes flottantes et très peu de courant.',
      'Nourrissez abondamment avec de petites proies vivantes ou congelées.',
      'Récoltez régulièrement les racines ou la mousse chargées d’œufs et placez-les dans un bac d’élevage, ou récupérez les alevins à la surface avec une cuillère.',
      'Laissez incuber 8 à 12 jours dans une eau propre, à la même température.',
    ],
    'Donnez des infusoires ou un aliment liquide pendant quelques jours, puis des nauplies d’artémia. Les alevins restent en surface : nourrissez-les en petites quantités plusieurs fois par jour.',
  ),
  'alawi-sand-diver': malawi(
    'Modérée',
    'Le rostratus est un incubateur buccal maternel : le mâle creuse un nid dans le sable et parade, puis la femelle incube jusqu’à 50 à 80 œufs pendant environ 3 semaines. La maturité est tardive (à partir de 12 à 15 cm), et l’espèce a besoin d’un très grand bac pour parader.',
    'Les alevins, assez gros, acceptent tout de suite des nauplies d’artémia et des granulés écrasés.',
  ),
  'garra-rufa': r(
    'Difficile',
    'Ponte libre, sans soins parentaux',
    'Le Garra rufa pond des œufs libres, sans soins parentaux. Quelques reproductions ont été obtenues en aquarium spécifique, mais elles restent rares ; les poissons du commerce sont surtout produits en ferme.',
    [
      'Un bac spécifique avec un fort courant, des galets et des pierres plates',
      'Un groupe adulte bien nourri',
      'Un réglage du chauffage permettant une baisse puis une remontée de température',
    ],
    [
      'Maintenez quelques semaines une température plus basse (18-20 °C), puis remontez-la progressivement à 24-26 °C.',
      'Augmentez le courant et faites des changements d’eau importants.',
      'Si une ponte a lieu entre les galets, retirez les adultes.',
      'Les œufs éclosent en quelques jours.',
    ],
    'Nourrissez les alevins d’infusoires, puis de nauplies d’artémia et de spiruline en poudre.',
  ),
  'geophagus-red-head': r(
    'Modérée',
    'Incubation buccale différée',
    'Le Géophagus tête rouge pond sur une pierre plate ; après 1 à 2 jours, la femelle (parfois aidée du mâle) reprend les œufs ou les larves en bouche. Les alevins en sortent environ 2 semaines plus tard et y retournent en cas de danger.',
    [
      'Un groupe de 5 à 6 jeunes pour laisser un couple se former',
      'Une pierre plate posée sur un sable fin',
      'Une eau douce et chaude (27-29 °C), bien filtrée',
      'Nauplies d’artémia et microvers pour les alevins',
    ],
    [
      'Laissez un couple se former dans le groupe.',
      'Le couple nettoie une pierre plate et la femelle y pond.',
      'Les œufs sont gardés à découvert un à deux jours, puis ramassés en bouche.',
      'Laissez les parents faire : les alevins sortent de la bouche environ 2 semaines plus tard et y retournent au moindre danger.',
    ],
    'Dès que les alevins sortent de la bouche, nourrissez-les de nauplies d’artémia et de microvers plusieurs fois par jour.',
  ),
  'veuve-noire': dispersee(
    'Facile',
    'La veuve noire pond plusieurs centaines d’œufs dans les plantes fines, souvent au petit matin, dans une eau douce et légèrement acide à 26-27 °C. Les œufs éclosent en 24 à 36 heures.',
    'Les alevins nagent 4 à 5 jours après l’éclosion : infusoires ou aliment liquide, puis nauplies d’artémia.',
  ),
  'gourami-embrasseur': r(
    'Difficile',
    'Œufs flottants, sans nid de bulles ni soins',
    'Contrairement aux autres labyrinthidés, le gourami embrasseur ne construit pas de vrai nid de bulles : il pond plusieurs centaines à plus d’un millier d’œufs flottants, souvent sous une feuille ou une plante flottante, sans s’en occuper. La taille des adultes rend cette reproduction rare chez les amateurs.',
    [
      'Un grand bac et un couple adulte bien nourri',
      'Des plantes flottantes ou une laitue d’eau en surface',
      'Un couvercle qui garde l’air chaud et humide',
      'Des infusoires, puis des nauplies d’artémia',
    ],
    [
      'Conditionnez le couple avec une alimentation riche et variée.',
      'La ponte a lieu près de la surface ; les œufs flottent.',
      'Retirez les parents après la ponte.',
      'Les œufs éclosent en environ 24 heures.',
    ],
    'Nourrissez les alevins d’infusoires, puis de nauplies d’artémia. Gardez un couvercle bien ajusté le temps que leur organe labyrinthe se forme.',
  ),
  'l106': pleco(
    'Difficile',
    'Le pléco L106 pond au fond d’une grotte, où le mâle garde et ventile les œufs, puis les larves, jusqu’à la résorption de leur vésicule. Les pontes restent rares en aquarium.',
    'Les jeunes acceptent de petites pastilles, des légumes blanchis et des nauplies d’artémia.',
  ),
  'rummy-nose-tetra': dispersee(
    'Difficile',
    'Le nez rouge pond une centaine d’œufs dans une eau très douce et acide (pH 5,5 à 6,5, conductivité très faible), indispensable au développement des œufs. Les œufs éclosent en 30 heures environ.',
    'Les alevins nagent 3 à 4 jours après l’éclosion : infusoires, puis nauplies d’artémia.',
  ),
  'zebra-tilapia': substrat(
    'Modérée',
    'Pondeur sur substrat découvert, soins biparentaux',
    'Le tilapia zèbre pond plusieurs centaines à plus d’un millier d’œufs sur une pierre plate ou dans une fosse. Les deux parents défendent la ponte et les alevins avec une extrême agressivité.',
    'Nourrissez les jeunes de nauplies d’artémia et de nourriture en poudre ; séparez-les des parents quand ceux-ci préparent une nouvelle ponte.',
    'La principale difficulté est de former un couple sans que le mâle tue la femelle : laissez-les grandir ensemble, avec une séparation transparente au besoin.',
  ),
  'bandit-cory': r(
    'Modérée',
    'Œufs collés sur un support, sans soins parentaux',
    'Le Corydoras bandit colle une trentaine à une centaine d’œufs sur les vitres et les plantes. Les œufs éclosent en 4 à 5 jours.',
    MAT_CORYDORAS,
    ETAPES_CORYDORAS_PONTE,
    'Nourrissez les alevins de microvers et de nauplies d’artémia, sur une fine couche de sable propre, avec de petits changements d’eau fréquents.',
  ),
  'three-stripe-corydoras': r(
    'Facile',
    'Œufs collés sur un support, sans soins parentaux',
    'Le Corydoras à trois lignes colle jusqu’à 100 à 150 œufs sur les vitres et les plantes. Les œufs éclosent en 4 à 5 jours.',
    MAT_CORYDORAS,
    ETAPES_CORYDORAS_PONTE,
    'Nourrissez les alevins de microvers, de nauplies d’artémia et de nourriture en poudre, sur une fine couche de sable propre.',
  ),
  'rainbow-shiner': r(
    'Difficile',
    'Ponte sur gravier, sans soins parentaux',
    'Dans la nature, le méné arc-en-ciel pond au printemps au-dessus des nids de gravier construits par d’autres poissons. En aquarium, la reproduction demande un hivernage frais, un fort courant et un fond de gravier fin.',
    [
      'Un bac long avec un fort courant et un fond de gravier fin',
      'Une pièce non chauffée ou un groupe froid pour l’hivernage',
      'Un éclairage réglable pour allonger les journées au printemps',
    ],
    [
      'Hivernez le groupe 6 à 8 semaines à 10-12 °C, avec des journées courtes.',
      'Remontez progressivement la température vers 20-22 °C et allongez l’éclairage.',
      'Nourrissez abondamment : les mâles prennent leurs couleurs de reproduction.',
      'Les œufs tombent entre les graviers ; retirez les adultes après les pontes.',
    ],
    'Nourrissez les alevins d’infusoires, puis de nauplies d’artémia.',
  ),
  'king-tiger-pleco': pleco(
    'Modérée',
    'Le pléco tigre royal pond une dizaine à une vingtaine de gros œufs dans la grotte du mâle, qui les garde seul. L’éclosion a lieu en 5 à 7 jours ; les larves restent dans la grotte environ 10 jours.',
    'Les jeunes acceptent ensuite des pastilles écrasées, des microvers et des nauplies d’artémia.',
    'Ne gardez qu’une seule espèce d’Hypancistrus par bac : ils s’hybrident facilement, et les hybrides ne doivent pas être cédés comme des poissons purs.',
  ),
  'l471': pleco(
    'Modérée',
    'Le pléco L471 pond une quinzaine de gros œufs dans la grotte du mâle, qui assure seul la garde et la ventilation. Un bac chaud (28-29 °C) avec du courant augmente les chances.',
    'Les jeunes acceptent ensuite des pastilles écrasées, des microvers et des nauplies d’artémia.',
    'Ne gardez qu’une seule espèce d’Hypancistrus par bac : ils s’hybrident facilement.',
  ),
  'bleeding-heart-tetra': dispersee(
    'Difficile',
    'Le tétra cœur saignant pond dans une eau très douce et acide (pH 5,5 à 6, conductivité très faible). Les œufs éclosent en 24 à 36 heures ; la réussite dépend surtout de la qualité de l’eau.',
    'Les alevins nagent quelques jours après l’éclosion : infusoires, puis nauplies d’artémia.',
  ),
  'flame-tetra': dispersee(
    'Facile',
    'Le tétra flamme pond 100 à 200 œufs dans une eau douce et légèrement acide. Les œufs éclosent en 24 à 36 heures.',
    'Donnez des infusoires aux alevins pendant quelques jours, puis des nauplies d’artémia.',
  ),
  'black-neon-tetra': dispersee(
    'Modérée',
    'Le néon noir pond quelques centaines d’œufs dans une eau douce et acide (pH 6 à 6,5). Les œufs sont sensibles à la lumière : couvrez le bac pendant l’incubation. Ils éclosent en 24 à 36 heures.',
    'Les alevins nagent 3 à 4 jours après l’éclosion et mangent des infusoires, puis des nauplies d’artémia.',
  ),
  'tetra-royal': dispersee(
    'Modérée',
    'Le tétra royal pond dans une eau douce et acide, dans la mousse ou au-dessus d’une grille. Les œufs éclosent en 24 à 36 heures.',
    'Nourrissez les alevins d’infusoires, puis de nauplies d’artémia.',
  ),
  'scratched-inpa-tetra': nr(
    'Modérée',
    'Espèce décrite en 2024, sa reproduction en aquarium n’est pas encore documentée. On peut s’attendre à un pondeur dispersant sans soins, comme le tétra royal : bac de ponte tamisé à l’eau douce et acide, garni de mousse, adultes retirés après la ponte.',
    'Si vous obtenez une ponte, nourrissez les alevins d’infusoires, puis de nauplies d’artémia, et partagez votre expérience : chaque retour compte pour une espèce aussi récente.',
  ),
  'zebra-acara': substrat(
    'Modérée',
    'Pondeur sur substrat caché, soins biparentaux',
    'L’acara zèbre colle 100 à 200 œufs dans une grotte ou sous une feuille. Une eau très douce et acide est nécessaire au développement des œufs. L’éclosion a lieu en 3 jours environ et les alevins nagent une semaine plus tard.',
    'Nourrissez les alevins de nauplies d’artémia et de microvers ; le couple les guide plusieurs semaines.',
  ),
  'scrapermouth-mbuna': malawi(
    'Facile',
    'Le Labeotropheus de Trewavas est un incubateur buccal maternel : la femelle pond une vingtaine à une quarantaine d’œufs près d’un rocher et les incube environ 3 semaines.',
    'Les jeunes mangent tout de suite des paillettes végétales écrasées et des nauplies d’artémia.',
  ),
  'yellow-lab': malawi(
    'Facile',
    'Le Labidochromis jaune est un incubateur buccal maternel : la femelle pond 10 à 25 œufs, souvent dans une grotte, et les incube environ 3 semaines.',
    'Les alevins mangent dès leur sortie des nauplies d’artémia et des paillettes écrasées.',
  ),
  'curviceps': substrat(
    'Facile',
    'Pondeur sur substrat découvert, soins biparentaux',
    'L’acara curviceps colle 100 à 200 œufs sur une pierre plate ou une feuille large. Les deux parents gardent la ponte, déplacent les larves puis conduisent le banc d’alevins.',
    'Nourrissez les jeunes de nauplies d’artémia et de microvers dès qu’ils nagent.',
    'Dans un bac communautaire, le couple mange parfois ses premières pontes : c’est fréquent et sans gravité.',
  ),
  'lepisoste-tachete': nr(
    'Impossible en captivité',
    'Le lépisosté tacheté ne se reproduit pas en aquarium amateur. Dans la nature, la ponte a lieu au printemps dans des eaux peu profondes et végétalisées, où un groupe de mâles accompagne une femelle ; les œufs, toxiques, sont collés sur la végétation, sans soins. Elle n’est réalisée qu’en bassins spécialisés ou en écloserie.',
  ),
  'crevette-annelee': r(
    'Modérée',
    'Œufs portés par la femelle, développement abrégé en eau douce',
    'Contrairement à de nombreux Macrobrachium, la crevette annelée n’a pas besoin d’eau saumâtre : la femelle porte quelques dizaines de gros œufs pendant 3 à 4 semaines, puis libère des jeunes déjà presque formés.',
    [
      'Un bac séparé, avec de nombreuses cachettes (roches, tubes, mousse)',
      'Une femelle grainée (œufs visibles sous l’abdomen)',
      'Nourriture en poudre, vers de vase hachés et nauplies d’artémia pour les jeunes',
    ],
    [
      'Gardez un mâle pour plusieurs femelles, avec assez de cachettes pour les mues.',
      'Après la mue d’une femelle, l’accouplement suit rapidement ; elle porte ensuite ses œufs sous l’abdomen.',
      'Déplacez la femelle grainée dans un bac séparé : les adultes mangent les jeunes.',
      'Après la libération des jeunes, remettez la femelle dans le bac principal.',
    ],
    'Nourrissez les jeunes de nourriture en poudre, de vers de vase hachés et de nauplies d’artémia. Triez-les par taille, car ils se mangent entre eux.',
  ),
  'poisson-paradis': r(
    'Facile',
    'Nid de bulles, soins paternels',
    'Le mâle construit un nid de bulles en surface, puis enlace la femelle sous le nid et y place les œufs flottants. La ponte compte plusieurs centaines d’œufs ; le mâle garde le nid jusqu’à la nage libre des alevins.',
    MAT_NID_BULLES,
    [
      'Installez le couple dans un bac bas, avec des plantes flottantes, à 24-26 °C.',
      'Le mâle construit son nid de bulles, souvent sous une plante flottante, et parade devant la femelle.',
      'Après l’enlacement, il recueille les œufs et les place dans le nid.',
      'Retirez la femelle : le mâle la chasse après la ponte.',
      'Retirez le mâle quand les alevins nagent librement, environ 4 à 5 jours après la ponte.',
    ],
    'Nourrissez les alevins d’infusoires, puis de nauplies d’artémia. Gardez un couvercle bien ajusté pour que l’air reste chaud et humide.',
  ),
  'red-zebra': malawi(
    'Facile',
    'Le zèbre rouge est un incubateur buccal maternel : la femelle pond 20 à 40 œufs et les incube environ 3 semaines en bouche, sans manger.',
    'Les jeunes acceptent tout de suite nauplies d’artémia et paillettes végétales écrasées.',
  ),
  'maylandia-pyrsonotos': malawi(
    'Facile',
    'Le zèbre à dos rouge est un incubateur buccal maternel : la femelle incube 15 à 30 œufs environ 3 semaines.',
    'Les alevins mangent dès leur sortie des nauplies d’artémia et des paillettes végétales écrasées.',
  ),
  'dwarf-rainbowfish': r(
    'Facile',
    'Pondeur sur plantes, ponte étalée sur plusieurs semaines',
    'L’arc-en-ciel nain pond chaque jour, pendant plusieurs semaines, quelques œufs munis de filaments collants qui s’accrochent à la mousse ou à une frayère. Les œufs éclosent en 7 à 10 jours.',
    MAT_PONTE_MAILLE,
    [
      'Installez un mâle avec deux ou trois femelles, bien nourris de proies vivantes ou congelées.',
      'Placez une frayère en laine acrylique ou une touffe de mousse de Java.',
      'Tous les 2 ou 3 jours, déplacez la frayère ou la mousse dans un bac d’élevage et remplacez-la.',
      'Laissez incuber 7 à 10 jours dans une eau propre.',
    ],
    'Les alevins, très petits, restent en surface : infusoires ou aliment liquide, puis nauplies d’artémia après une semaine.',
  ),
  'princess-cichlid': r(
    'Très facile',
    'Pondeur en grotte, élevage coopératif en famille',
    'La princesse du Burundi pond 50 à 200 œufs au plafond d’une grotte. Le couple, aidé des jeunes des pontes précédentes, défend la ponte et les alevins : la colonie grandit d’elle-même.',
    [
      'Un décor de roches empilées avec de nombreuses fissures, sur du sable',
      'Une eau dure et alcaline (pH 8 à 9), à 24-26 °C',
      'Nauplies d’artémia et cyclops pour les alevins',
    ],
    [
      'Achetez un groupe de 5 ou 6 jeunes et laissez un couple se former.',
      'La femelle pond dans une grotte ; le couple garde la ponte.',
      'Les œufs éclosent en 2 à 3 jours et les alevins nagent environ une semaine plus tard.',
      'Laissez les jeunes avec la famille : ils participeront à la garde des pontes suivantes.',
    ],
    'Nourrissez les alevins de nauplies d’artémia et de cyclops, en plusieurs petits repas. La colonie se régule d’elle-même, mais prévoyez de céder régulièrement des jeunes.',
  ),
  'multies': r(
    'Très facile',
    'Pondeur dans les coquilles vides, soins maternels',
    'Le cichlidé des coquilles pond 20 à 40 œufs à l’intérieur d’une coquille vide, que la femelle garde. Les adultes tolèrent longtemps leurs jeunes : la colonie s’agrandit d’elle-même.',
    [
      'Un sable fin de 4 à 5 cm d’épaisseur',
      'Au moins 3 à 4 coquilles vides par poisson',
      'Une eau dure et alcaline',
      'Nauplies d’artémia et cyclops pour les alevins',
    ],
    [
      'Formez un groupe d’environ 2 femelles par mâle.',
      'Chaque poisson s’approprie une ou plusieurs coquilles.',
      'La femelle pond dans sa coquille et garde les œufs, pendant que le mâle défend les abords.',
      'Les alevins sortent au bout d’une dizaine de jours et restent près de la coquille.',
      'Ajoutez des coquilles au fur et à mesure que la colonie grandit.',
    ],
    'Nourrissez les jeunes de nauplies d’artémia et de cyclops. Ils restent dans la colonie et occupent à leur tour des coquilles.',
  ),
  'neolamprologus-prochilus': nr(
    'Difficile',
    'Espèce rare et peu documentée en aquarium. Comme les autres Neolamprologus rupicoles, on peut s’attendre à un pondeur en grotte : ponte collée dans une fissure, soins assurés par la femelle pendant que le mâle défend le territoire. Aucun protocole d’élevage détaillé n’est publié.',
    'Si un couple pond, laissez-le s’occuper des alevins et nourrissez ceux-ci de nauplies d’artémia et de cyclops.',
  ),
  'tanganyika-tilapia': nr(
    'Difficile',
    'Le tilapia du Tanganyika est un incubateur buccal maternel : le mâle creuse une grande cuvette dans le sable, puis la femelle incube les œufs plusieurs semaines et protège encore les alevins. Sa taille adulte (30 à 40 cm) et l’espace nécessaire rendent cette reproduction très rare en aquarium amateur.',
  ),
  'alenquer-tiger-pleco': pleco(
    'Modérée',
    'Le pléco tigre d’Alenquer pond une vingtaine à une cinquantaine d’œufs dans une grotte étroite, que le mâle garde ensuite seul. L’éclosion a lieu en environ une semaine.',
    'Les jeunes se nourrissent de légumes blanchis, de pastilles végétales écrasées et du biofilm du bois flotté.',
  ),
  'iridescent-toothcarp': r(
    'Facile',
    'Pondeur sur plantes, sans soins parentaux',
    'L’Aphanius irisé dépose chaque jour quelques œufs dans la mousse ou les plantes fines. Les œufs éclosent en 7 à 12 jours selon la température.',
    MAT_PONTE_MAILLE,
    [
      'Gardez plusieurs femelles par mâle dans un bac à l’eau dure et alcaline.',
      'Après un hivernage plus frais (12-16 °C), remontez progressivement la température au printemps.',
      'Placez une frayère en laine ou une touffe de mousse, et récoltez-la régulièrement.',
      'Faites incuber les œufs dans un bac d’élevage, à l’abri des adultes.',
    ],
    'Les alevins mangent tout de suite des nauplies d’artémia et de la nourriture en poudre.',
    'Ne mélangez pas plusieurs espèces ou populations d’Aphanius : elles s’hybrident.',
  ),
  'worm-line-peckoltia': pleco(
    'Modérée',
    'Le Peckoltia vermiculé pond dans une grotte étroite que le mâle garde et ventile seul. L’éclosion a lieu en 5 à 7 jours, puis les larves restent dans la grotte jusqu’à la résorption de leur vésicule.',
    'Nourrissez les jeunes de pastilles végétales écrasées, de légumes blanchis et de microvers.',
  ),
  'spotted-tilapia': substrat(
    'Modérée',
    'Pondeur sur substrat découvert, soins biparentaux',
    'Le tilapia tacheté colle plusieurs centaines à plus d’un millier d’œufs sur une pierre plate ou une racine. Les œufs éclosent en 2 à 3 jours, puis les parents guident les alevins pendant plusieurs semaines.',
    'Nourrissez les jeunes de nauplies d’artémia et de nourriture en poudre.',
    'Ne relâchez jamais de jeunes dans la nature : l’espèce est devenue envahissante dans plusieurs régions chaudes.',
  ),
  'odessa-barb': dispersee(
    'Facile',
    'Le barbu d’Odessa pond plusieurs centaines d’œufs dans les plantes fines, souvent au petit matin. Les œufs éclosent en 24 à 48 heures.',
    'Les alevins nagent 3 jours après l’éclosion : infusoires ou aliment liquide, puis nauplies d’artémia.',
  ),
  'polyptere-de-delhez': nr(
    'Très difficile',
    'Les reproductions du polyptère de Delhez en aquarium sont rares. Le mâle forme avec sa large nageoire anale une coupe où il recueille et féconde les œufs, ensuite dispersés dans la végétation dense, sans soins. Elles demandent un grand bac spécifique très planté et une saison des pluies simulée (eau plus douce et plus fraîche).',
    'Si une ponte a lieu, retirez les adultes ; les larves, munies de branchies externes, acceptent ensuite des nauplies d’artémia et des microvers.',
  ),
  'dascille-a-ventre-dore': nr(
    'Très difficile',
    'La demoiselle à ventre doré pond en aquarium : le mâle garde et ventile les œufs collés sur une surface dure. Mais les larves, minuscules et planctoniques, demandent des cultures de rotifères et de copépodes et ne sont presque jamais élevées par des amateurs.',
  ),
  'maingano': malawi(
    'Facile',
    'Le maingano est un incubateur buccal maternel : la femelle pond 10 à 20 œufs et les incube environ 3 semaines.',
    'Les jeunes acceptent tout de suite nauplies d’artémia et paillettes végétales écrasées.',
    'Évitez les Melanochromis à rayures horizontales dans le même bac (hybridation).',
  ),
  'elongate-mbuna': malawi(
    'Facile',
    'Le mbuna élancé est un incubateur buccal maternel : la femelle pond 10 à 20 œufs et les incube environ 3 semaines.',
    'Les jeunes mangent tout de suite des nauplies d’artémia et des paillettes végétales écrasées.',
    'Le mâle harcèle beaucoup les femelles : gardez-en au moins trois par mâle.',
  ),
  'jack-dempsey': substrat(
    'Facile',
    'Pondeur sur substrat découvert, soins biparentaux',
    'Le Jack Dempsey colle 500 à 800 œufs sur une pierre plate. Les œufs éclosent en 3 jours environ ; les parents déplacent les larves dans des fosses, puis guident les alevins plusieurs semaines.',
    'Nourrissez les jeunes de nauplies d’artémia et de nourriture en poudre.',
    'Un mâle adulte peut tuer une femelle qui ne lui convient pas : formez le couple à partir de jeunes grandis ensemble.',
  ),
  'joyau': substrat(
    'Facile',
    'Pondeur sur substrat découvert, soins biparentaux',
    'Le cichlidé joyau colle 200 à 500 œufs sur une pierre plate. Les œufs éclosent en 2 jours environ, puis le couple, rouge écarlate, guide et défend le banc d’alevins pendant plusieurs semaines.',
    'Nourrissez les jeunes de nauplies d’artémia et de nourriture en poudre.',
  ),
  'blood-red-jewel-cichlid': substrat(
    'Facile',
    'Pondeur sur substrat, soins biparentaux',
    'Le cichlidé joyau rouge sang pond quelques centaines d’œufs sur une pierre ou dans une grotte. Les œufs éclosent en 2 à 3 jours ; le couple déplace les larves puis guide les alevins.',
    'Nourrissez les jeunes de nauplies d’artémia et de microvers.',
    'Ne le mélangez pas avec d’autres cichlidés joyaux (hybridation).',
  ),
  'electric-blue-hap': malawi(
    'Facile',
    'L’haplochromis bleu électrique est un incubateur buccal maternel : la femelle pond 30 à 60 œufs près d’un rocher et les incube environ 3 semaines.',
    'Les jeunes acceptent tout de suite des nauplies d’artémia et des granulés écrasés.',
    'Les adultes, prédateurs, mangent les alevins : isolez toujours la femelle avant la libération. Évitez les autres haplochromis bleus (hybridation).',
  ),
  'loche-leopard': r(
    'Modérée',
    'Œufs déposés dans le gravier, sans soins parentaux',
    'La loche léopard se reproduit régulièrement dans les bacs bien installés : les œufs sont déposés dans le gravier ou sous les pierres, et les jeunes apparaissent souvent par surprise, déjà miniatures, collés aux pierres.',
    [
      'Un bac mûr de type « rivière », avec un fort courant et beaucoup de biofilm',
      'Des galets et des pierres plates sur un gravier fin',
      'Une eau fraîche (20 à 23 °C) et très oxygénée',
    ],
    [
      'Gardez un groupe d’au moins 4 loches bien nourries.',
      'Repérez les mâles (pectorales plus larges, tête plus carrée) qui défendent une pierre.',
      'Les pontes ont lieu dans le gravier, sans intervention.',
      'Laissez les jeunes dans le bac s’il n’y a pas de prédateurs, ou transférez-les dans un bac avec beaucoup de biofilm.',
    ],
    'Les jeunes broutent le biofilm ; complétez avec de la spiruline en poudre et des nauplies d’artémia.',
  ),
  'white-cloud-mountain-minnow': r(
    'Très facile',
    'Ponte dispersée sur plantes, sans soins parentaux',
    'Le néon du pauvre pond pendant plusieurs jours quelques œufs collants dans la mousse et les plantes fines. Les parents mangent peu leurs petits : dans un bac planté sans autres espèces, des jeunes apparaissent souvent spontanément.',
    [
      'Un bac planté de mousse de Java ou de plantes fines',
      'Une eau tempérée (18 à 22 °C)',
      'Des infusoires ou une poudre fine, puis des nauplies d’artémia',
    ],
    [
      'Gardez un groupe d’au moins 8 poissons, bien nourri de petites proies.',
      'Laissez la mousse se garnir d’œufs ; vous pouvez la déplacer dans un bac d’élevage pour augmenter le nombre de jeunes.',
      'Les œufs éclosent en 2 à 3 jours.',
    ],
    'Les alevins mangent des infusoires ou de la nourriture en poudre, puis des nauplies d’artémia. Ils grandissent sans difficulté dans un bac planté.',
  ),
  'tetra-pingouin': dispersee(
    'Modérée',
    'Le tétra pingouin pond plusieurs centaines d’œufs dans une eau douce et acide. Les œufs éclosent en 24 à 36 heures.',
    'Nourrissez les alevins d’infusoires, puis de nauplies d’artémia.',
  ),
  'ellioti-s-cichlid': substrat(
    'Facile',
    'Pondeur sur substrat découvert, soins biparentaux',
    'Le cichlidé d’Elliot colle 200 à 500 œufs sur une pierre plate. Les œufs éclosent en 2 à 3 jours à 26 °C ; le couple déplace les larves dans des fosses, puis guide le banc d’alevins.',
    'Nourrissez les jeunes de nauplies d’artémia et de nourriture en poudre.',
  ),

  // ── Invertébrés d'eau douce (tutoriels ajoutés le 01/12/2026) ──
  'crevette-red-cherry': neocaridina(
    'La crevette red cherry est l’une des crevettes les plus faciles à reproduire : dans un bac stable sans poissons prédateurs, une colonie s’installe d’elle-même. La femelle porte 20 à 30 œufs pendant 3 à 4 semaines ; les jeunes naissent déjà formés.',
    PREC_NEOCARIDINA,
  ),
  'crevette-blue-dream': neocaridina(
    'La crevette Blue Dream, variété bleue de Neocaridina davidi, se reproduit aussi facilement que la red cherry. La femelle porte ses œufs 3 à 4 semaines ; les jeunes naissent déjà formés.',
    `${PREC_NEOCARIDINA} Retirez les jeunes moins bleus pour conserver une lignée intense.`,
  ),
  'crevette-yellow-neon': neocaridina(
    'La crevette Yellow Neon, variété jaune de Neocaridina davidi, se reproduit facilement dans un bac stable. La femelle porte ses œufs 3 à 4 semaines ; les jeunes naissent déjà formés.',
    `${PREC_NEOCARIDINA} Retirez les jeunes les plus pâles pour conserver un jaune intense.`,
  ),
  'crevette-green-jade': neocaridina(
    'La crevette Green Jade, variété verte de Neocaridina davidi, se reproduit facilement dans un bac stable. La femelle porte ses œufs 3 à 4 semaines ; les jeunes naissent déjà formés.',
    `${PREC_NEOCARIDINA} Retirez les jeunes les plus pâles pour conserver un vert intense.`,
  ),
  'crevette-orange-sunkist': neocaridina(
    'La crevette Orange Sunkist, variété orange de Neocaridina davidi, se reproduit facilement dans un bac stable. La femelle porte ses œufs 3 à 4 semaines ; les jeunes naissent déjà formés.',
    `${PREC_NEOCARIDINA} Retirez les jeunes les plus pâles pour conserver un orange intense.`,
  ),
  'crevette-black-sakura': neocaridina(
    'La crevette Black Sakura, variété noire de Neocaridina davidi, se reproduit facilement dans un bac stable. La femelle porte ses œufs 3 à 4 semaines ; les jeunes naissent déjà formés.',
    `${PREC_NEOCARIDINA} Retirez les jeunes moins noirs pour conserver une lignée intense.`,
  ),
  'crevette-rili': neocaridina(
    'La crevette Rili, variété de Neocaridina davidi au corps en partie transparent, se reproduit facilement dans un bac stable. La femelle porte ses œufs 3 à 4 semaines ; les jeunes naissent déjà formés.',
    `${PREC_NEOCARIDINA} Le motif Rili est variable : sélectionnez les jeunes au motif le plus net pour la reproduction.`,
  ),
  'crevette-crystal-red': caridina(
    'Difficile',
    'La crevette Crystal Red se reproduit bien dans une eau très douce, acide et parfaitement stable. La femelle porte 20 à 30 œufs environ 4 semaines ; les jeunes naissent déjà formés.',
    'Ne la mélangez pas avec d’autres Caridina (Tiger, Blue Bolt…) si vous voulez garder une lignée pure. Proscrivez tout cuivre (traitements, engrais).',
  ),
  'crevette-tigre': caridina(
    'Modérée',
    'La crevette tigre (Caridina mariae, souvent vendue comme Caridina cantonensis var. tigre) se reproduit dans une eau douce et stable. La femelle porte ses œufs environ 4 semaines ; les jeunes naissent déjà formés.',
    'Elle s’hybride avec les autres Caridina (Crystal, Taiwan Bee) : une seule lignée par bac si vous voulez des jeunes conformes.',
  ),
  'crevette-blue-bolt': caridina(
    'Difficile',
    'La crevette Blue Bolt, sélection bleue de Caridina, se reproduit dans une eau très douce, acide et parfaitement stable. La femelle porte ses œufs environ 4 semaines ; les jeunes naissent déjà formés, mais leur coloration varie.',
    'Lignée issue de croisements de Caridina : une partie des jeunes est moins colorée. Ne la mélangez pas avec d’autres Caridina si vous sélectionnez la lignée.',
  ),
  'crevette-amano': nr(
    'Très difficile',
    'La crevette amano porte ses œufs en eau douce, mais ses larves, libérées par milliers, ont besoin d’eau de mer pour se développer : dans la nature, elles dérivent vers l’estuaire. En aquarium d’eau douce, elles meurent en quelques jours. Quelques passionnés réussissent l’élevage en transférant les larves dans de l’eau salée (environ 30 à 35 g/L), nourries de phytoplancton, avant de les ramener progressivement en eau douce après la métamorphose, au bout de 4 à 6 semaines.',
    'Si vous voyez une femelle grainée dans votre bac, c’est normal : les larves ne survivront pas en eau douce, et cela ne pose aucun problème pour le bac.',
  ),
  'crevette-fantome': r(
    'Modérée',
    'Œufs portés par la femelle, larves en eau douce',
    'La crevette fantôme (Palaemonetes paludosus) porte ses œufs sous l’abdomen pendant 2 à 3 semaines, puis libère de très petites larves qui nagent en pleine eau et se développent en eau douce. Elles doivent être élevées à part, car les adultes les mangent.',
    [
      'Un petit bac d’élevage avec un filtre à éponge et des plantes',
      'Une femelle grainée (œufs verdâtres visibles sous l’abdomen)',
      'Infusoires, eau verte ou aliment liquide, puis nauplies d’artémia',
    ],
    [
      'Repérez une femelle grainée et placez-la dans le bac d’élevage.',
      'Après l’éclosion des larves, remettez-la dans le bac principal.',
      'Nourrissez les larves plusieurs fois par jour avec une nourriture microscopique.',
      'Après environ une à deux semaines, elles prennent l’aspect de petites crevettes et descendent vers le fond.',
    ],
    'Une fois métamorphosées, les jeunes crevettes acceptent des nauplies d’artémia et de la nourriture en poudre.',
    'Plusieurs espèces sont vendues sous le nom de « crevette fantôme » ; certaines ont des larves qui ont besoin d’eau saumâtre. Si toutes les larves meurent en eau douce, c’est probablement le cas.',
  ),
  'triops': r(
    'Très facile',
    'Œufs de résistance qui éclosent après séchage',
    'Le triops pond chaque jour dans le sable des œufs qui n’éclosent qu’après avoir séché. Conservé au sec, ce sable donne une nouvelle génération une fois remis en eau, parfois dès 24 heures.',
    [
      'Un petit bac avec du sable fin',
      'De l’eau très peu minéralisée pour l’éclosion (eau déminéralisée coupée d’eau de source)',
      'Une lampe pour maintenir 22 à 28 °C',
      'Un contenant hermétique pour conserver le sable sec',
    ],
    [
      'Laissez les adultes pondre dans le sable pendant plusieurs semaines.',
      'En fin de vie des adultes, baissez le niveau d’eau et laissez sécher le sable à cœur pendant plusieurs semaines.',
      'Conservez le sable sec dans un contenant hermétique, à l’abri de la lumière.',
      'Pour une nouvelle génération, remettez le sable en eau très peu minéralisée, à 22-28 °C, sous la lumière.',
    ],
    'Les jeunes ne mangent rien les 2 à 3 premiers jours, puis une pointe de spiruline une à deux fois par jour, avant de passer aux granulés écrasés.',
    'Ne relâchez jamais de triops ni de sable d’élevage dans la nature.',
  ),

  // ── Mollusques d'eau douce (tutoriels ajoutés le 01/12/2026) ──
  'neritine': nr(
    'Très difficile',
    'La néritine pond en eau douce de petits œufs blancs et durs, collés sur le décor, mais ils n’éclosent pas ou leurs larves meurent : comme dans la nature, celles-ci ont besoin d’eau saumâtre ou salée pour se développer. C’est ce qui en fait un mangeur d’algues qui ne prolifère pas. Quelques passionnés élèvent les larves en eau saumâtre, avec du phytoplancton, mais c’est très délicat.',
    'Les œufs blancs restent collés plusieurs semaines sur le décor : on peut les retirer en grattant doucement.',
  ),
  'planorbe-rouge': r(
    'Très facile',
    'Hermaphrodite, pontes gélatineuses',
    'Le planorbe rouge est hermaphrodite : deux individus suffisent, et même un seul peut parfois pondre. Il dépose sur les vitres et les plantes de petites pontes gélatineuses, d’où sortent des jeunes en 1 à 2 semaines.',
    [
      'Un bac sans poissons mangeurs d’escargots',
      'Une eau moyennement dure pour la solidité des coquilles',
      'Des légumes blanchis et des pastilles végétales',
    ],
    [
      'Installez quelques planorbes et nourrissez-les régulièrement.',
      'Repérez les petites pontes gélatineuses sur les vitres et les plantes.',
      'Laissez-les en place : les jeunes éclosent en 1 à 2 semaines.',
    ],
    'Les jeunes broutent le biofilm et les algues ; un peu de légumes blanchis suffit.',
    'Sa population suit la quantité de nourriture : si les planorbes deviennent trop nombreux, réduisez les repas des poissons.',
  ),
  'planorbe': r(
    'Facile',
    'Hermaphrodite, pontes gélatineuses',
    'Le planorbe est hermaphrodite : chaque individu est à la fois mâle et femelle, et deux adultes suffisent pour démarrer. Il colle sur les plantes et les vitres des pontes gélatineuses, d’où sortent de minuscules escargots en 2 à 4 semaines selon la température.',
    [
      'Un aquarium ou un bassin sans animaux mangeurs d’escargots',
      'Une eau moyennement dure à dure pour la solidité des coquilles',
      'Des plantes, des feuilles mortes et des légumes blanchis',
    ],
    [
      'Installez quelques adultes et nourrissez-les régulièrement.',
      'Repérez les pontes gélatineuses sur les plantes et les vitres.',
      'Laissez-les en place : les jeunes éclosent en 2 à 4 semaines.',
    ],
    'Les jeunes broutent le biofilm et les algues ; un peu de légumes blanchis suffit.',
    'Sa population suit la quantité de nourriture : réduisez les repas si les jeunes deviennent trop nombreux, et ne relâchez jamais d’escargots dans la nature.',
  ),
  'physe': r(
    'Très facile',
    'Hermaphrodite, pontes gélatineuses',
    'La physe est hermaphrodite et pond très souvent de petites masses gélatineuses sur le décor. Les jeunes éclosent en 1 à 2 semaines et deviennent adultes en quelques semaines.',
    [
      'Un bac où la nourriture est disponible (restes, algues)',
      'Aucun matériel particulier',
    ],
    [
      'Un seul individu peut suffire à démarrer une population.',
      'Les pontes gélatineuses apparaissent sur les vitres, les plantes et le décor.',
      'Les jeunes éclosent en 1 à 2 semaines.',
    ],
    'Les jeunes broutent le biofilm et les restes de nourriture.',
    'Elle prolifère quand on nourrit trop : réduisez les repas, retirez les pontes à la main ou utilisez un piège à escargots plutôt qu’un traitement chimique.',
  ),
  'escargot-trompette-de-malaisie': r(
    'Très facile',
    'Ovovivipare, reproduction souvent sans mâle',
    'L’escargot trompette de Malaisie garde ses œufs dans son corps et donne naissance à des jeunes déjà formés. Les populations d’aquarium sont souvent composées de femelles qui se reproduisent sans mâle (parthénogenèse).',
    [
      'Un sol de sable ou de gravier fin, où les jeunes vivent enfouis',
      'Aucun matériel particulier',
    ],
    [
      'Un seul individu peut suffire à démarrer une population.',
      'Les jeunes naissent directement dans le sol, déjà formés.',
      'Ils restent enfouis et sortent surtout la nuit.',
    ],
    'Les jeunes se nourrissent des restes et des détritus du sol.',
    'Sa population suit la quantité de nourriture : réduisez les repas si elle devient trop importante.',
  ),
  'escargot-tylomelania': r(
    'Facile',
    'Vivipare, sexes séparés',
    'L’escargot Tylomelania, originaire des lacs de Sulawesi, est vivipare : la femelle met au monde, à intervalles de quelques semaines, un ou quelques jeunes déjà formés, enveloppés dans une capsule. La reproduction est lente mais régulière.',
    [
      'Un groupe de 5 à 6 escargots pour obtenir des deux sexes',
      'Une eau chaude (26 à 30 °C), légèrement alcaline',
      'Une nourriture abondante : légumes blanchis, pastilles végétales',
    ],
    [
      'Gardez un petit groupe dans une eau chaude et stable.',
      'Nourrissez généreusement : les femelles bien nourries se reproduisent plus souvent.',
      'Les jeunes naissent un à un, déjà formés, et restent près du fond.',
    ],
    'Les jeunes acceptent tout de suite la même nourriture que les adultes, en morceaux plus petits.',
    'Les différentes espèces de Tylomelania s’hybrident : une seule espèce par bac si vous voulez des jeunes conformes.',
  ),

  // ── Invertébrés marins (tutoriels ajoutés le 01/12/2026) ──
  'benitier-tridacna': nr(
    'Très difficile',
    'Le bénitier est hermaphrodite et libère en pleine eau ses œufs et son sperme. Ses larves passent environ une semaine dans le plancton avant de se fixer et d’acquérir leurs algues symbiotiques : leur élevage n’est réalisé que dans des fermes marines spécialisées.',
    'Tous les bénitiers sont inscrits à la CITES (annexe II, annexe B de l’UE) : conservez la preuve d’origine (ferme d’élevage, permis d’importation).',
  ),
  'benitier-crocea': nr(
    'Très difficile',
    'Le bénitier crocea est hermaphrodite et libère en pleine eau ses œufs et son sperme. Les larves, planctoniques, ne sont élevées que dans des fermes marines spécialisées ; la plupart des crocea du commerce en proviennent.',
    'Tous les bénitiers sont inscrits à la CITES (annexe II, annexe B de l’UE) : conservez la preuve d’origine.',
  ),
  'benitier-geant-derasa': nr(
    'Très difficile',
    'Le bénitier derasa est hermaphrodite et libère ses gamètes en pleine eau. Ses larves ne sont élevées qu’en fermes marines spécialisées, d’où proviennent les derasa du commerce.',
    'Tous les bénitiers sont inscrits à la CITES (annexe II, annexe B de l’UE) : conservez la preuve d’origine.',
  ),
  'benitier-squamosa': nr(
    'Très difficile',
    'Le bénitier squamosa est hermaphrodite et libère ses gamètes en pleine eau. Ses larves ne sont élevées qu’en fermes marines spécialisées.',
    'Tous les bénitiers sont inscrits à la CITES (annexe II, annexe B de l’UE) : conservez la preuve d’origine.',
  ),
  'crevette-nettoyeuse': nr(
    'Très difficile',
    'Les crevettes nettoyeuses sont des hermaphrodites : deux individus forment un couple et pondent régulièrement, souvent toutes les 2 à 3 semaines, après la mue. Les larves libérées la nuit sont planctoniques et vivent plusieurs mois avant de se métamorphoser : leur élevage, qui demande des installations spécialisées et des proies vivantes enrichies, n’a été réussi qu’en laboratoire ou en écloserie.',
    'Les larves libérées dans le bac servent de nourriture vivante aux poissons et aux coraux.',
  ),
  'crevette-de-feu': nr(
    'Très difficile',
    'La crevette de feu est hermaphrodite : un couple pond régulièrement en aquarium, mais ses larves planctoniques vivent plusieurs mois avant de se métamorphoser et n’ont été élevées qu’en installations spécialisées.',
    'Les larves libérées dans le bac sont une bonne nourriture vivante pour les poissons et les coraux.',
  ),
  'crevette-menthe': nr(
    'Très difficile',
    'La crevette menthe est hermaphrodite et pond souvent en aquarium. Ses larves planctoniques, qui vivent plusieurs semaines avant de se métamorphoser, ont été élevées par quelques amateurs très équipés (bac à larves, rotifères et nauplies d’artémia enrichis), mais cela reste réservé aux spécialistes.',
  ),
  'crevette-bandee': nr(
    'Très difficile',
    'La crevette bandée vit en couple et pond régulièrement en aquarium, mais ses larves planctoniques ont une longue vie dans le plancton et ne sont élevées qu’en installations spécialisées.',
    'Deux crevettes bandées non appariées se battent souvent à mort : achetez un couple déjà formé.',
  ),
  'crevette-pistolet': nr(
    'Très difficile',
    `La crevette pistolet vit en couple et pond en aquarium. ${TEXTE_INVERTEBRE_LARVES} Cette reproduction n’est pas réalisable par un amateur.`,
  ),
  'crevette-harlequin': nr(
    'Très difficile',
    'La crevette harlequin vit en couple et pond régulièrement en aquarium. Ses larves planctoniques ont été élevées en laboratoire et par quelques spécialistes, mais il faut ensuite nourrir les jeunes d’étoiles de mer, ce qui rend l’élevage très contraignant.',
  ),
  'crevette-sexy': nr(
    'Très difficile',
    `La crevette sexy pond régulièrement en aquarium et les femelles portent souvent des œufs. ${TEXTE_INVERTEBRE_LARVES} Quelques élevages ont été réussis par des spécialistes, mais cela reste hors de portée d’un amateur.`,
  ),
  'crevette-d-anemone': nr(
    'Très difficile',
    `La crevette d’anémone pond en aquarium. ${TEXTE_INVERTEBRE_LARVES} Cette reproduction n’est pas réalisable par un amateur.`,
  ),
  'bernard-l-ermite-marin': nr(
    'Impossible en captivité',
    `Le bernard-l’ermite marin porte ses œufs sous l’abdomen, dans sa coquille, mais ses larves planctoniques ont besoin de plusieurs stades en pleine mer avant de chercher une coquille. ${TEXTE_INVERTEBRE_LARVES}`,
  ),
  'bernard-l-ermite-a-pattes-bleues': nr(
    'Impossible en captivité',
    `Le bernard-l’ermite à pattes bleues porte ses œufs dans sa coquille, mais ses larves planctoniques ne se développent pas en aquarium. ${TEXTE_INVERTEBRE_LARVES}`,
  ),
  'crabe-porcelaine': nr(
    'Très difficile',
    `Le crabe porcelaine vit souvent en couple dans son anémone, et la femelle porte ses œufs sous l’abdomen. ${TEXTE_INVERTEBRE_LARVES} Cette reproduction n’est pas réalisable par un amateur.`,
  ),
  'crabe-emeraude': nr(
    'Très difficile',
    `La femelle du crabe émeraude porte ses œufs sous l’abdomen. ${TEXTE_INVERTEBRE_LARVES} Cette reproduction n’est pas réalisable par un amateur.`,
  ),
  'etoile-de-mer-bleue': nr(
    'Impossible en captivité',
    'L’étoile de mer bleue se reproduit dans la nature par ponte en pleine eau et aussi en se divisant (un bras détaché peut reformer une étoile). En aquarium, aucune reproduction n’est réalisée : les individus du commerce sont prélevés dans la nature.',
  ),
  'etoile-fromia': nr(
    'Impossible en captivité',
    'L’étoile Fromia se reproduit dans la nature par ponte en pleine eau, avec des larves planctoniques. Aucune reproduction n’est réalisée en aquarium : les individus du commerce sont prélevés dans la nature.',
  ),
  'etoile-sablier': nr(
    'Très difficile',
    'L’étoile sablier forme des couples au moment de la ponte (le mâle se place sur la femelle), mais œufs et sperme sont libérés en pleine eau et les larves sont planctoniques. Son élevage n’est réalisé qu’en installations spécialisées.',
  ),
  'etoile-a-cornes': nr(
    'Impossible en captivité',
    'L’étoile à cornes libère ses gamètes en pleine eau, et ses larves sont planctoniques. Aucune reproduction n’est réalisée en aquarium amateur.',
  ),
  'oursin-tuxedo': nr(
    'Très difficile',
    'L’oursin tuxedo libère ses œufs et son sperme en pleine eau ; ses larves planctoniques ont été élevées en installations spécialisées et une partie des oursins tuxedo du commerce en provient. Ce n’est pas réalisable dans un bac récifal amateur.',
  ),
  'oursin-crayon': nr(
    'Très difficile',
    'L’oursin crayon libère ses gamètes en pleine eau, et ses larves sont planctoniques. Son élevage n’est réalisé qu’en laboratoire ou en écloserie.',
  ),
  'diademe': nr(
    'Très difficile',
    'Le diadème libère ses gamètes en pleine eau, et ses larves vivent plusieurs semaines dans le plancton. Son élevage n’est réalisé qu’en laboratoire.',
  ),
  'ophiure-verte': nr(
    'Impossible en captivité',
    'L’ophiure verte libère ses gamètes en pleine eau. Contrairement à certaines petites ophiures qui se multiplient en se divisant, elle ne se reproduit pas en aquarium.',
  ),
  'escargot-turbo': nr(
    'Très difficile',
    'L’escargot Turbo libère parfois ses gamètes dans le bac, ce qui trouble l’eau quelques minutes, mais les larves planctoniques ne survivent pas en aquarium ordinaire. Les individus du commerce sont prélevés dans la nature.',
  ),
  'escargot-astraea': nr(
    'Très difficile',
    'L’escargot Astraea libère ses gamètes en pleine eau, souvent la nuit. Les larves planctoniques survivent très rarement en aquarium, même si quelques jeunes apparaissent parfois dans les bacs sans pompes ni écumeur trop puissants.',
  ),
  'escargot-trochus': r(
    'Modérée',
    'Ponte en pleine eau, larves de courte durée',
    'L’escargot Trochus est l’un des rares escargots marins qui se reproduisent spontanément en aquarium récifal : il libère ses gamètes en pleine eau, et ses larves, qui ne restent que peu de temps dans le plancton, peuvent se fixer dans le bac. De petits Trochus apparaissent alors sur les vitres.',
    [
      'Un groupe de plusieurs Trochus adultes dans un bac récifal mûr',
      'Un bac avec du biofilm et des algues abondants',
      'Un refuge ou un bac technique sans pompe puissante, idéal pour les jeunes',
    ],
    [
      'Gardez plusieurs Trochus pour avoir des deux sexes.',
      'La ponte a souvent lieu le soir : les escargots se dressent et libèrent un nuage blanchâtre.',
      'Si possible, coupez l’écumeur quelques heures après une ponte pour ne pas retirer les larves.',
      'Quelques semaines plus tard, de minuscules escargots apparaissent sur les vitres.',
    ],
    'Les jeunes broutent le biofilm et les algues microscopiques ; un bac mûr suffit à les nourrir.',
  ),
  'escargot-cerith': r(
    'Facile',
    'Ponte de cordons d’œufs sur le décor',
    'L’escargot Cerith se reproduit souvent en aquarium : il dépose sur les vitres et la roche de fins cordons gélatineux d’œufs, et certains jeunes se développent dans le bac.',
    [
      'Un groupe de plusieurs Cerith dans un bac récifal mûr',
      'Un sable fin et beaucoup de biofilm',
      'Un refuge sans prédateurs (labres, crabes), idéal pour les jeunes',
    ],
    [
      'Gardez plusieurs Cerith pour avoir des deux sexes.',
      'Repérez les cordons d’œufs blanchâtres en spirale collés sur les vitres.',
      'Laissez-les en place : une partie des jeunes se développe dans le bac ou le refuge.',
    ],
    'Les jeunes broutent le biofilm et les détritus du sable.',
  ),
  'escargot-nassarius': nr(
    'Très difficile',
    'L’escargot Nassarius pond régulièrement en aquarium de petites capsules d’œufs sur les vitres et le décor. Les larves qui en sortent sont planctoniques et ne survivent pas en aquarium ordinaire.',
  ),
  'lievre-de-mer': nr(
    'Très difficile',
    'Le lièvre de mer est hermaphrodite et pond en aquarium de longs cordons d’œufs. Ses larves planctoniques ne survivent pas dans un bac ordinaire, et l’animal vit souvent peu de temps une fois les algues épuisées.',
  ),
  'ver-arbre-de-noel': nr(
    'Impossible en captivité',
    'Le ver arbre de Noël libère ses gamètes en pleine eau et ses larves se fixent sur un corail vivant. Il n’est vendu qu’avec la roche ou le corail dans lequel il vit, et il ne se reproduit pas en aquarium.',
  ),
  'ver-plumeau': nr(
    'Très difficile',
    'Le ver plumeau se reproduit dans la nature en libérant ses gamètes en pleine eau. En aquarium, il arrive qu’un individu se divise ou que de petits vers apparaissent, mais cela reste rare et imprévisible.',
  ),
  'seiche-naine': r(
    'Difficile',
    'Gros œufs collés sur le décor, développement direct',
    'La seiche naine se reproduit en aquarium : la femelle colle sur les roches de gros œufs noirs, d’où sortent après environ un mois des seiches miniatures, sans stade larvaire. La difficulté est de nourrir les jeunes avec des proies vivantes.',
    [
      'Un bac spécifique sans poissons, avec des roches et des cachettes',
      'Un couple adulte bien nourri',
      'Une source régulière de petites proies vivantes (mysis, petits crustacés) pour les jeunes',
    ],
    [
      'Gardez un mâle et une femelle adultes ; l’accouplement se fait tête contre tête.',
      'La femelle colle ensuite ses œufs sous les roches ou dans les recoins.',
      'Laissez les œufs en place ou déplacez-les dans un bac d’élevage avec un courant doux.',
      'L’éclosion a lieu après 3 à 4 semaines environ ; les jeunes chassent dès le premier jour.',
    ],
    'Les jeunes ne mangent que des proies vivantes de leur taille (mysis, petites crevettes, amphipodes), plusieurs fois par jour. Prévoyez cette nourriture avant l’éclosion.',
    'Les adultes meurent souvent peu après la reproduction : sa vie est courte, environ un an.',
  ),
};

export function reproductionEspece(slug: string): ReproductionEspece | undefined {
  return REPRODUCTIONS[slug];
}

const phraseRepro = (t: string) => (/[.!?…]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);

/** Questions/réponses de la FAQ (JSON-LD) : mêmes textes que la section affichée. */
export function faqReproduction(slug: string, nom: string): { question: string; reponse: string }[] {
  const g = REPRODUCTIONS[slug];
  if (!g) return [];
  if (!g.faisable) {
    return [
      {
        question: `La reproduction de ${nom} est-elle possible en aquarium ?`,
        reponse: `Reproduction ${g.niveau.toLowerCase()}. ${phraseRepro(g.resume)}${g.precaution ? ` ${phraseRepro(g.precaution)}` : ''}`,
      },
    ];
  }
  const faq = [
    {
      question: `La reproduction de ${nom} est-elle facile ?`,
      reponse: `Reproduction ${g.niveau.toLowerCase()}. ${phraseRepro(g.resume)}`,
    },
    {
      question: `Comment faire se reproduire ${nom} ?`,
      reponse: `${(g.etapes ?? []).map((e, i) => `${i + 1}. ${phraseRepro(e)}`).join(' ')}${g.precaution ? ` ${phraseRepro(g.precaution)}` : ''}`,
    },
  ];
  if (g.materiel?.length) {
    faq.push({
      question: `Quel matériel pour faire se reproduire ${nom} ?`,
      reponse: `${g.materiel.join(' ; ')}.`,
    });
  }
  if (g.alevins) {
    faq.push({
      question: `Comment élever les jeunes de ${nom} ?`,
      reponse: phraseRepro(g.alevins),
    });
  }
  return faq;
}
