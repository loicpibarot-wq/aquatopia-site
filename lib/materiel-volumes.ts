// Pages « Quel <matériel> pour un aquarium de N litres ? » : uniquement pour le matériel qu'on
// cherche vraiment par volume sur Google, et pour les volumes les plus courants.
// Contenu calculé avec l'assistant de la fiche (lib/assistants/scenarios.ts).

export type PageVolumeConfig = {
  slug: string;
  /** La question telle qu'on la tape dans Google. */
  question: (litres: string, bassin: boolean) => string;
  /** Mot court pour les liens « Autres volumes » et le fil d'Ariane. */
  court: string;
  volumes: number[];
  /** Réponses du cas le plus courant, mis en avant dans la « Réponse ». Pour un bassin : casBassin. */
  casCourant: Record<string, string>;
  casBassin?: Record<string, string>;
};

// Volumes les plus cherchés sur Google (autocomplétion, décembre 2026) : 200, 300, 100, 30, 20, 500, 400, 120, 60…
const AQUARIUM = [20, 30, 50, 60, 100, 120, 150, 200, 240, 300, 400, 500];
const AQUARIUM_MER = [60, 100, 120, 200, 300, 400, 500];
const BASSIN = [1000, 2000, 3000, 5000, 10000, 20000];

const pour = (litres: string, bassin: boolean) => (bassin ? `un bassin de ${litres} litres` : `un aquarium de ${litres} litres`);

export const PAGES_VOLUME: PageVolumeConfig[] = [
  { slug: 'chauffage', court: 'Chauffage', question: (l, b) => `Quel chauffage pour ${pour(l, b)} ?`, casCourant: { milieu: 'douce', piece: 'chauffee' }, volumes: AQUARIUM },
  { slug: 'filtre-externe', court: 'Filtre externe', question: (l, b) => `Quel filtre externe pour ${pour(l, b)} ?`, casCourant: { milieu: 'douce', peuplement: 'classique' }, volumes: AQUARIUM },
  { slug: 'filtre-interne', court: 'Filtre interne', question: (l, b) => `Quel filtre interne pour ${pour(l, b)} ?`, casCourant: { habitants: 'classique' }, volumes: [20, 30, 40, 50, 60, 100] },
  { slug: 'eclairage-led-eau-douce', court: 'Éclairage LED', question: (l, b) => `Quel éclairage LED pour ${pour(l, b)} ?`, casCourant: { plantes: 'courantes', hauteur: 'moyenne' }, volumes: AQUARIUM },
  { slug: 'eclairage-led-recifal', court: 'Éclairage récifal', question: (l) => `Quel éclairage LED pour un aquarium récifal de ${l} litres ?`, casCourant: { coraux: 'mous' }, volumes: AQUARIUM_MER },
  { slug: 'pompe-a-air', court: 'Pompe à air', question: (l, b) => `Quelle pompe à air pour ${pour(l, b)} ?`, casCourant: { milieu: 'douce', usage: 'aerer' }, volumes: [20, 30, 60, 100, 200, 300] },
  { slug: 'pompe-de-brassage', court: 'Pompe de brassage', question: (l, b) => `Quelle pompe de brassage pour ${pour(l, b)} ?`, casCourant: { milieu: 'mer', habitants: 'lps' }, volumes: AQUARIUM_MER },
  { slug: 'ecumeur', court: 'Écumeur', question: (l, b) => `Quel écumeur pour ${pour(l, b)} ?`, casCourant: { installation: 'sump', peuplement: 'normal' }, volumes: AQUARIUM_MER },
  { slug: 'osmoseur', court: 'Osmoseur', question: (l, b) => `Quel osmoseur pour ${pour(l, b)} ?`, casCourant: { milieu: 'mer' }, volumes: [100, 200, 300, 500] },
  { slug: 'ventilateur-refroidisseur', court: 'Refroidir l’aquarium', question: (l) => `Comment refroidir un aquarium de ${l} litres en été ?`, casCourant: { milieu: 'douce', chaleur: 'chaud' }, volumes: [60, 100, 200, 300, 500] },
  { slug: 'meuble-aquarium', court: 'Meuble', question: (l) => `Quel meuble pour un aquarium de ${l} litres ?`, casCourant: { rangement: 'externe', sol: 'dalle' }, volumes: [60, 100, 120, 200, 240, 300, 400, 500] },
  { slug: 'kit-co2', court: 'CO2', question: (l) => `Quel kit CO2 pour un aquarium de ${l} litres ?`, casCourant: { plantes: 'tiges', eclairage: 'puissant' }, volumes: [30, 60, 100, 200, 300] },
  { slug: 'sterilisateur-uv', court: 'Stérilisateur UV', question: (l, b) => `Quel stérilisateur UV pour ${pour(l, b)} ?`, casCourant: { milieu: 'douce', objectif: 'verte' }, casBassin: { milieu: 'bassin', poissons: 'rouges' }, volumes: [100, 200, 300, ...BASSIN] },
  { slug: 'pompe-de-bassin', court: 'Pompe de bassin', question: (l) => `Quelle pompe pour un bassin de ${l} litres ?`, casCourant: { peuplement: 'rouges', hauteur: 'moyen' }, volumes: BASSIN },
  { slug: 'filtre-de-bassin', court: 'Filtre de bassin', question: (l) => `Quel filtre pour un bassin de ${l} litres ?`, casCourant: { peuplement: 'rouges', soleil: 'moyen' }, volumes: BASSIN },
];

export const configVolume = (slug: string) => PAGES_VOLUME.find((p) => p.slug === slug);
