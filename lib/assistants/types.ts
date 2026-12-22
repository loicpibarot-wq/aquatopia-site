// Assistants des fiches matériel : 2 à 3 questions, puis une recommandation.
// Chaque fiche a sa configuration (un fichier par fiche dans ce dossier), affichée par
// components/AssistantMateriel.tsx. Pas de JSX ici : uniquement des données et des règles.

export type Milieu = 'douce' | 'mer' | 'bassin';

/** Réponses données jusqu'ici. Clé = id de la question ; valeur = id d'option ou volume en litres. */
export type Reponses = Record<string, string | number | boolean | undefined>;

export type OptionAssistant = {
  id: string;
  label: string;
  /** Image existante du site (dossier public), ex. '/especes/guppy.webp'. Facultative. */
  image?: string;
  /** Pour les cartes du type de bac : couleur de fond de la carte. */
  couleur?: Milieu;
};

export type QuestionAssistant =
  | {
      id: string;
      /** 'cartes' : grandes cartes avec image ; 'boutons' : boutons simples (sans image). */
      type: 'cartes' | 'boutons';
      libelle: string | ((r: Reponses) => string);
      options: OptionAssistant[] | ((r: Reponses) => OptionAssistant[]);
      /** Question affichée seulement si cette condition est vraie. */
      si?: (r: Reponses) => boolean;
    }
  | {
      id: string;
      /** Curseur ludique : le bac ou le bassin grandit à l'écran. */
      type: 'volume';
      libelle: string | ((r: Reponses) => string);
      /** Dessin à montrer ; par défaut la réponse à la question 'milieu', sinon eau douce. */
      milieu?: (r: Reponses) => Milieu;
      si?: (r: Reponses) => boolean;
    };

export type Recommandation = {
  /** 'oui' : cet appareil convient ; 'possible' : convient sous conditions ; 'non' : autre chose est conseillé. */
  verdict: 'oui' | 'possible' | 'non';
  /** Texte du badge, ex. « Le chauffage est indispensable ». */
  verdictTexte: string;
  /** Le conseil principal, ex. « Chauffage de 100 à 150 W ». */
  titre: string;
  /** Chiffre clé facultatif, ex. { label: 'Puissance à viser', valeur: '100 à 150 W' }. */
  chiffre?: { label: string; valeur: string };
  /** 1 à 3 conseils courts. */
  conseils: string[];
};

export type Assistant = {
  /** Titre de l'encadré, ex. « Quel chauffage pour votre bac ? » */
  titre: string;
  /** 2 ou 3 questions visibles au maximum pour un même parcours. */
  questions: QuestionAssistant[];
  /** Case à cocher facultative, affichée avec le résultat ; sa valeur est r[case.id] === true. */
  caseACocher?: { id: string; label: string; si?: (r: Reponses) => boolean };
  recommandation: (r: Reponses) => Recommandation;
};

// --- Aides communes ---

export const nombre = (n: number) => Math.round(n).toLocaleString('fr-FR');
export const arrondi = (n: number) => (n >= 1000 ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10);
/** « 400 à 600 » à partir d'un volume et de deux facteurs. */
export const fourchette = (base: number, a: number, b: number, unite: string) =>
  `${nombre(arrondi(base * a))} à ${nombre(arrondi(base * b))} ${unite}`;

/** Question standard « Quel type de bac ? » avec les trois cartes colorées. */
export const QUESTION_MILIEU = (options: Milieu[] = ['douce', 'mer', 'bassin']): QuestionAssistant => ({
  id: 'milieu',
  type: 'cartes',
  libelle: 'Quel type de bac ?',
  options: MILIEUX.filter((m) => options.includes(m.id as Milieu)),
});

export const MILIEUX: OptionAssistant[] = [
  { id: 'douce', label: 'Eau douce', image: '/guides/couvertures/demarrer-aquarium-eau-douce.webp', couleur: 'douce' },
  { id: 'mer', label: 'Eau de mer (récifal)', image: '/guides/couvertures/aquarium-recifal-par-ou-commencer.webp', couleur: 'mer' },
  { id: 'bassin', label: 'Bassin de jardin', image: '/guides/couvertures/demarrer-bassin-jardin.webp', couleur: 'bassin' },
];

/** Question standard du volume (curseur). */
export const QUESTION_VOLUME: QuestionAssistant = { id: 'volume', type: 'volume', libelle: 'Quel volume ?' };

export const VOLUMES_REPERES: Record<Milieu, number[]> = {
  douce: [30, 60, 100, 200, 300, 450],
  mer: [60, 100, 200, 300, 500],
  bassin: [1000, 3000, 5000, 10000, 20000],
};
export const VOLUME_DEFAUT: Record<Milieu, number> = { douce: 100, mer: 200, bassin: 3000 };

export const milieuDe = (r: Reponses): Milieu =>
  r.milieu === 'mer' || r.milieu === 'bassin' ? r.milieu : 'douce';
export const volumeDe = (r: Reponses): number => (typeof r.volume === 'number' ? r.volume : VOLUME_DEFAUT[milieuDe(r)]);
