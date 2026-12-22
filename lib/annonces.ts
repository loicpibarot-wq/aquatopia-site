import { cache } from 'react';
import { lireTout } from './pagination';
import { supabase } from './supabase';
import { formatPrix } from '@/lib/format';

export type Annonce = {
  id: number;
  created_at: string;
  titre: string;
  description: string | null;
  prix: number | null;
  ville: string | null;
  code_postal: string | null;
  categorie: string;
  biotope: string;
  photos: string[];
  is_don: boolean;
  is_echange: boolean;
  echange_souhaite: string | null;
  volume: string | null;
  etat: string | null;
  nom_scientifique: string | null;
  nom_commun: string | null;
  quantite: number | null;
  prix_par_unite: boolean | null;
  envoi_possible: boolean | null;
  vues: number | null;
  nb_favoris: number | null;
  vendu_at: string | null;
  statut?: string;
};

// Colonnes utiles pour l'affichage public — on évite `select=*` pour ne pas
// exposer par erreur une colonne interne ajoutée plus tard côté app sans
// review ici (déclarations CITES, journal de modération, etc.).
const COLONNES_PUBLIQUES =
  'id, created_at, titre, description, prix, ville, code_postal, categorie, biotope, photos, is_don, is_echange, echange_souhaite, volume, etat, nom_scientifique, nom_commun, quantite, prix_par_unite, envoi_possible, vues, nb_favoris, vendu_at, statut';

// Toute annonce affichée sur le site public doit être validée et active —
// seule exception : une annonce vendue depuis 90 jours au plus reste visible
// avec un bandeau « Vendu », sans vendeur ni contact (voir fetchAnnonceParId).
// En attente, refusée, retirée ou brouillon => jamais affichée ni indexée.
// Pendant `next build` uniquement : si Supabase est injoignable, la page est générée vide (puis
// rafraîchie par la régénération automatique) au lieu de faire échouer tout le déploiement.
// À l'exécution, l'erreur est relancée : Next garde alors la dernière version valide de la page.
export async function ouVideAuBuild<T>(requete: Promise<T>, vide: T): Promise<T> {
  try {
    return await requete;
  } catch (e) {
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      console.error('Supabase injoignable pendant le build, page générée vide :', e);
      return vide;
    }
    throw e;
  }
}

export async function fetchAnnoncesActives(limit = 5000): Promise<Annonce[]> {
  const { data, error } = await supabase
    .from('annonces')
    .select(COLONNES_PUBLIQUES)
    .eq('statut', 'active')
    .eq('validee', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []) as unknown as Annonce[];
}

// Nombre d'annonces actuellement en ligne (actives et validées), pour la
// preuve sociale de la page d'accueil. Renvoie null si la requête échoue :
// l'appelant n'affiche alors aucun chiffre plutôt qu'un chiffre faux.
export async function compterAnnoncesActives(): Promise<number | null> {
  try {
    const { count, error } = await supabase
      .from('annonces')
      .select('id', { count: 'exact', head: true })
      .eq('statut', 'active')
      .eq('validee', true);
    if (error || typeof count !== 'number') return null;
    return count;
  } catch {
    return null;
  }
}

// Nombre de membres inscrits, pour la preuve sociale de l'accueil. Passe par
// la fonction SQL `nombre_membres()` qui ne renvoie QUE le total (aucune
// donnée personnelle, la table des profils reste fermée au public). Renvoie
// null si la fonction n'existe pas encore ou échoue : aucun chiffre affiché.
export async function compterMembres(): Promise<number | null> {
  try {
    const { data, error } = await supabase.rpc('nombre_membres');
    if (error || typeof data !== 'number') return null;
    return data;
  } catch {
    return null;
  }
}

// Version allégée réservée au sitemap : seules les colonnes nécessaires à
// construire l'URL et la date sont demandées (pas les photos/description),
// pour que la requête reste rapide même avec des centaines d'annonces et
// évite les échecs intermittents observés avec la requête complète.
export async function fetchAnnoncesPourSitemap(): Promise<Pick<Annonce, 'id' | 'titre' | 'ville' | 'created_at' | 'categorie' | 'biotope' | 'is_don' | 'is_echange'>[]> {
  return lireTout<Pick<Annonce, 'id' | 'titre' | 'ville' | 'created_at' | 'categorie' | 'biotope' | 'is_don' | 'is_echange'>>((de, a) => supabase
    .from('annonces')
    .select('id, titre, ville, created_at, categorie, biotope, is_don, is_echange')
    .eq('statut', 'active')
    .eq('validee', true)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(de, a));
}

// Même principe que fetchAnnoncesPourSitemap, mais avec les photos en plus
// (pour le sitemap d'images) : requête séparée plutôt que d'alourdir la
// requête principale du sitemap classique.
export async function fetchAnnoncesPourSitemapImages(): Promise<Pick<Annonce, 'id' | 'titre' | 'ville' | 'photos'>[]> {
  return lireTout<Pick<Annonce, 'id' | 'titre' | 'ville' | 'photos'>>((de, a) => supabase
    .from('annonces')
    .select('id, titre, ville, photos')
    .eq('statut', 'active')
    .eq('validee', true)
    .not('photos', 'is', null)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(de, a));
}

// --- Catégories ----------------------------------------------------------
// Mêmes 6 catégories que dans l'app (voir CATEGORIES dans ajouter.tsx),
// avec un slug d'URL propre pour chacune. Le libellé exact stocké en base
// (accents compris) reste la clé de gauche : c'est la valeur de la colonne
// `categorie`, utilisée telle quelle dans les filtres Supabase.
export const CATEGORIE_VERS_SLUG: Record<string, string> = {
  Vivant: 'vivant',
  Matériel: 'materiel',
  Cuves: 'cuves',
  Plantes: 'plantes',
  Éclairage: 'eclairage',
  Décor: 'decor',
};

export const SLUG_VERS_CATEGORIE: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORIE_VERS_SLUG).map(([categorie, slug]) => [slug, categorie])
);

// Pagination sur une catégorie : `count: 'exact'` en plus de `range` pour
// pouvoir afficher le nombre total et calculer le nombre de pages côté
// appelant, sans requête séparée.
export async function fetchAnnoncesParCategorie(
  categorie: string,
  { limit = 24, offset = 0 }: { limit?: number; offset?: number } = {}
): Promise<{ annonces: Annonce[]; total: number }> {
  const { data, error, count } = await supabase
    .from('annonces')
    .select(COLONNES_PUBLIQUES, { count: 'exact' })
    .eq('statut', 'active')
    .eq('validee', true)
    .eq('categorie', categorie)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return { annonces: (data ?? []) as unknown as Annonce[], total: count ?? 0 };
}

// --- Biotopes --------------------------------------------------------------
// Les 3 biotopes de l'app (voir ajouter.tsx) : Eau Douce, Eau de Mer, Bassin.
// Même logique que CATEGORIE_VERS_SLUG ci-dessus, mais sur la colonne
// `biotope` plutôt que `categorie`.
export const BIOTOPE_VERS_SLUG: Record<string, string> = {
  'Eau Douce': 'eau-douce',
  'Eau de Mer': 'eau-de-mer',
  Bassin: 'bassin',
};

export const SLUG_VERS_BIOTOPE: Record<string, string> = Object.fromEntries(
  Object.entries(BIOTOPE_VERS_SLUG).map(([biotope, slug]) => [slug, biotope])
);

export async function fetchAnnoncesParBiotope(
  biotope: string,
  { limit = 24, offset = 0 }: { limit?: number; offset?: number } = {}
): Promise<{ annonces: Annonce[]; total: number }> {
  const { data, error, count } = await supabase
    .from('annonces')
    .select(COLONNES_PUBLIQUES, { count: 'exact' })
    .eq('statut', 'active')
    .eq('validee', true)
    .eq('biotope', biotope)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return { annonces: (data ?? []) as unknown as Annonce[], total: count ?? 0 };
}

// --- Dons / échanges ---------------------------------------------------
// Pages transversales (toutes catégories/biotopes confondus) sur le type de
// transaction plutôt que sur l'objet — ce sont des recherches fréquentes
// ("aquarium à donner", "poisson à échanger") assez peu couvertes par les
// sites concurrents.
export async function fetchAnnoncesParType(
  type: 'don' | 'echange',
  { limit = 24, offset = 0 }: { limit?: number; offset?: number } = {}
): Promise<{ annonces: Annonce[]; total: number }> {
  const colonne = type === 'don' ? 'is_don' : 'is_echange';
  const { data, error, count } = await supabase
    .from('annonces')
    .select(COLONNES_PUBLIQUES, { count: 'exact' })
    .eq('statut', 'active')
    .eq('validee', true)
    .eq(colonne, true)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return { annonces: (data ?? []) as unknown as Annonce[], total: count ?? 0 };
}

// `cache` : generateMetadata et la page demandent la même annonce pendant un
// même rendu ; on ne l'interroge qu'une seule fois en base.
// Renvoie une annonce active et validée, OU une annonce vendue (validée) depuis
// JOURS_VENDUE_VISIBLE jours au plus : elle reste alors affichée (bandeau
// « Vendu », sans vendeur ni contact) pour ne pas perdre son référencement.
// Retirée, brouillon, non validée, vendue depuis trop longtemps : null (404).
export const fetchAnnonceParId = cache(async (id: number): Promise<Annonce | null> => {
  const { data, error } = await supabase
    .from('annonces')
    .select(COLONNES_PUBLIQUES)
    .eq('id', id)
    .in('statut', ['active', 'vendue'])
    .eq('validee', true)
    .maybeSingle();

  if (error) throw error;
  const annonce = (data as unknown as Annonce) ?? null;
  if (annonce && annonce.statut === 'vendue' && !venduePubliable(annonce)) return null;
  return annonce;
});

// --- Annonces vendues ----------------------------------------------------
// Une annonce vendue reste visible JOURS_VENDUE_VISIBLE jours après la vente.
// Date de référence : `vendu_at` (renseignée par l'appli au passage en
// « vendue », présente sur 100 % des annonces vendues en base). Sans cette
// date, on ne peut pas garantir la limite : l'annonce n'est pas affichée.
export const JOURS_VENDUE_VISIBLE = 90;

export function dateLimiteVendue(): string {
  return new Date(Date.now() - JOURS_VENDUE_VISIBLE * 86_400_000).toISOString();
}

export function estVendue(annonce: Pick<Annonce, 'statut'>): boolean {
  return annonce.statut === 'vendue';
}

function venduePubliable(annonce: Pick<Annonce, 'vendu_at'>): boolean {
  if (!annonce.vendu_at) return false;
  return new Date(annonce.vendu_at).getTime() >= Date.now() - JOURS_VENDUE_VISIBLE * 86_400_000;
}

// « Vendu », « Donné » ou « Échangé » selon le type de transaction de l'annonce.
export function libelleVendu(annonce: Pick<Annonce, 'is_don' | 'is_echange'>): string {
  if (annonce.is_don) return 'Donné';
  if (annonce.is_echange) return 'Échangé';
  return 'Vendu';
}

// JJ/MM/AAAA
export function dateCourte(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Paris' });
}

// « 29 nov. » : date des petites cartes d'annonces.
export function jourMois(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'Europe/Paris' });
}

export type AnnonceVendue = Pick<
  Annonce,
  'id' | 'titre' | 'ville' | 'code_postal' | 'photos' | 'categorie' | 'biotope' | 'is_don' | 'is_echange' | 'created_at' | 'vendu_at'
  | 'nom_commun' | 'nom_scientifique'
>;

const COLONNES_VENDUES =
  'id, titre, ville, code_postal, photos, categorie, biotope, is_don, is_echange, created_at, vendu_at, nom_commun, nom_scientifique';

// Annonces vendues récemment (mêmes filtres que les actives, seul le statut
// change). Ni prix ni vendeur : uniquement de quoi afficher une carte.
// `type` : 'don' => annonces données ; 'echange' => échangées (échange sans
// don, même règle que libelleVendu).
export async function fetchAnnoncesVenduesRecentes(
  { categorie, type, limit = 4 }: { categorie?: string; type?: 'don' | 'echange'; limit?: number } = {}
): Promise<AnnonceVendue[]> {
  let requete = supabase
    .from('annonces')
    .select(COLONNES_VENDUES)
    .eq('statut', 'vendue')
    .eq('validee', true)
    .gte('vendu_at', dateLimiteVendue());
  if (categorie) requete = requete.eq('categorie', categorie);
  if (type === 'don') requete = requete.eq('is_don', true);
  if (type === 'echange') requete = requete.eq('is_echange', true).eq('is_don', false);
  const { data, error } = await requete.order('vendu_at', { ascending: false }).limit(limit);

  if (error) throw error;
  return (data ?? []) as unknown as AnnonceVendue[];
}

// Annonces actives et validées de la même catégorie, classées par proximité
// avec l'annonce vendue (même département, puis même biotope, puis récence).
export async function fetchAnnoncesSimilairesDisponibles(
  annonce: Pick<Annonce, 'id' | 'categorie' | 'biotope' | 'code_postal'>,
  limit = 8
): Promise<Annonce[]> {
  const { data, error } = await supabase
    .from('annonces')
    .select(COLONNES_PUBLIQUES)
    .eq('statut', 'active')
    .eq('validee', true)
    .eq('categorie', annonce.categorie)
    .order('created_at', { ascending: false })
    .limit(120);

  if (error) throw error;
  const dep = (cp: string | null) => (cp && /^\d{5}$/.test(cp.trim()) ? cp.trim().slice(0, cp.trim().startsWith('97') ? 3 : 2) : null);
  const depRef = dep(annonce.code_postal);
  const score = (a: Annonce) =>
    (depRef && dep(a.code_postal) === depRef ? 2 : 0) + (a.biotope === annonce.biotope ? 1 : 0);
  return ((data ?? []) as unknown as Annonce[])
    .filter((a) => a.id !== annonce.id)
    .map((a, i) => ({ a, i, s: score(a) }))
    .sort((x, y) => y.s - x.s || x.i - y.i)
    .slice(0, limit)
    .map(({ a }) => a);
}

// Sitemap : annonces vendues depuis JOURS_VENDUE_VISIBLE jours au plus.
export async function fetchVenduesPourSitemap(): Promise<Pick<Annonce, 'id' | 'titre' | 'ville' | 'vendu_at'>[]> {
  return lireTout<Pick<Annonce, 'id' | 'titre' | 'ville' | 'vendu_at'>>((de, a) => supabase
    .from('annonces')
    .select('id, titre, ville, vendu_at')
    .eq('statut', 'vendue')
    .eq('validee', true)
    .gte('vendu_at', dateLimiteVendue())
    .order('vendu_at', { ascending: false })
    .order('id', { ascending: false })
    .range(de, a));
}

// --- Slugs -------------------------------------------------------------
// Format : titre-et-ville-lisibles-ID (ex: neocaridina-blue-velvet-thionville-92)
// L'ID en fin de slug est la seule partie qui compte pour la recherche en
// base — le texte devant sert uniquement au référencement et à la lecture
// humaine de l'URL. Si le titre change après publication, l'ancien lien
// reste fonctionnel (on ignore juste le texte, seul l'ID est utilisé), voir
// generateStaticParams/page.tsx qui redirige vers le slug à jour le cas
// échéant.
export function slugify(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function buildSlug(annonce: Pick<Annonce, 'id' | 'titre' | 'ville'>): string {
  const base = slugify(`${annonce.titre} ${annonce.ville ?? ''}`) || 'annonce';
  return `${base}-${annonce.id}`;
}

export function parseIdFromSlug(slug: string): number | null {
  const m = slug.match(/(\d+)$/);
  if (!m) return null;
  const id = Number(m[1]);
  return Number.isFinite(id) ? id : null;
}

// --- Textes SEO ----------------------------------------------------------
export function nomAffiche(annonce: Annonce): string {
  return (annonce.nom_commun || annonce.nom_scientifique || annonce.titre).trim();
}

export function typeTransactionLabel(annonce: Annonce): string {
  if (annonce.is_don && annonce.is_echange) return 'à donner ou à échanger';
  if (annonce.is_don) return 'à donner';
  if (annonce.is_echange) return 'à échanger';
  return 'à vendre';
}

// Le suffixe "| Aquatopia" est déjà ajouté par le template de
// app/layout.tsx (title.template) — ne pas le répéter ici.
export function metaTitle(annonce: Annonce): string {
  const nom = nomAffiche(annonce);
  const ville = annonce.ville?.trim();
  const type = typeTransactionLabel(annonce);
  const lieu = ville ? ` à ${ville}` : '';
  if (!annonce.is_don && !annonce.is_echange && annonce.prix) {
    return `${nom} ${type}${lieu} — ${formatPrix(annonce.prix)}`;
  }
  return `${nom} ${type}${lieu}`;
}

export function metaDescription(annonce: Annonce): string {
  const brut = (annonce.description ?? '').trim().replace(/\s+/g, ' ');
  if (brut.length >= 40) {
    return brut.length > 155 ? `${brut.slice(0, 152)}…` : brut;
  }
  const nom = nomAffiche(annonce);
  const ville = annonce.ville?.trim();
  const type = typeTransactionLabel(annonce);
  const lieu = ville ? ` à ${ville}` : ' en France';
  return `${nom} ${type}${lieu} sur Aquatopia, la marketplace aquariophile locale. Annonces vérifiées, remise en main propre.`;
}
