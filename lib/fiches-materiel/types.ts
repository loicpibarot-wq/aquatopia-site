// Fiches matériel : un type de matériel par fiche, sans marque.
// Angle propre à Aquatopia : à quoi ça sert, quelle taille, et surtout ce qu'il faut vérifier
// pour l'acheter d'occasion. `offresNeuf` est prévu pour plus tard (liens marchands) : vide pour l'instant.

export interface OffreNeuf {
  libelle: string;
  href: string;
  marchand: string;
}

export interface FicheMateriel {
  slug: string;
  /** Rubrique de la page « Matériel » : 'Aquarium et meuble', 'Filtration', 'Chauffage et température', 'Éclairage', 'Air et brassage', 'Plantes et aquascaping', 'Eau', 'Eau de mer', 'Entretien', 'Bassin'. */
  rubrique: string;
  nom: string;
  /** Titre de la page pour Google. Par défaut : « <nom> d'aquarium : bien le choisir, neuf ou d'occasion ». */
  titrePage?: string;
  /** Article devant le nom (« À quoi sert une pompe… ? »). Par défaut « un ». */
  article?: 'un' | 'une' | 'des';
  eyebrow: string;
  description: string; // meta description
  enBref: string;
  intro: string;
  tuiles: { label: string; valeur: string }[];
  aQuoiCaSert: string[];
  pourQui: { ideal: string; aEviter: string };
  tailles: { volume: string; debit: string; remarque?: string }[];
  /** En-têtes des deux colonnes du tableau des tailles. Par défaut : « Volume du bac » / « Débit à viser ». */
  entetesTailles?: [string, string];
  /** Titre de la partie tailles. Par défaut : « Quelle taille choisir ? » */
  titreTailles?: string;
  remarqueTailles: string;
  verifierOccasion: { titre: string; texte: string }[];
  piecesUsure: { piece: string; duree: string; prix: string }[];
  prix: { neuf: string; occasion: string; texte: string };
  entretien: string[];
  faq: { question: string; reponse: string }[];
  liens: { href: string; label: string }[];
  offresNeuf: OffreNeuf[];
  /** Images existantes du site (dossier public). couverture : en haut de la fiche ; entretien : dans la partie entretien. */
  images?: { couverture?: string; aQuoi?: { src: string; alt: string }; entretien?: { src: string; alt: string } };
}

