import type { MetadataRoute } from 'next';
import { fetchAnnoncesPourSitemap, fetchVenduesPourSitemap, buildSlug, CATEGORIE_VERS_SLUG, BIOTOPE_VERS_SLUG } from '@/lib/annonces';
import { GUIDES } from '@/lib/guides';
import { FICHES_MATERIEL } from '@/lib/materiel';
import { PAGES_VOLUME } from '@/lib/materiel-volumes';
import { scenarios, slugVolume } from '@/lib/assistants/scenarios';
import { GLOSSAIRE } from '@/lib/glossaire';
import { ESPECES_PUBLIEES } from '@/lib/especes';
import { chargerAnnoncesLocales, grouperVilles, grouperDepartements } from '@/lib/lieux';
import { chargerAnnoncesMarche, grouperVolumes, grouperDonsParEspece } from '@/lib/marketplace-seo';

const SITE_URL = 'https://aquatopia.fr';

// Régénéré automatiquement toutes les 10 minutes (voir `revalidate`) : une
// annonce vendue ou désactivée sort du sitemap sans intervention manuelle,
// et une nouvelle annonce y apparaît dès la prochaine régénération.
// Exception : une annonce vendue y reste 90 jours (priorité basse), voir plus bas.
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const racine: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/simulateur`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/budget-aquarium`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const categories: MetadataRoute.Sitemap = Object.values(CATEGORIE_VERS_SLUG).map((slug) => ({
    url: `${SITE_URL}/categorie/${slug}`,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const biotopes: MetadataRoute.Sitemap = Object.values(BIOTOPE_VERS_SLUG).map((slug) => ({
    url: `${SITE_URL}/biotope/${slug}`,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const transactions: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/dons`, changeFrequency: 'daily', priority: 0.7 },
    { url: `${SITE_URL}/echanges`, changeFrequency: 'daily', priority: 0.7 },
  ];

  const guides: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/guides`, changeFrequency: 'weekly', priority: 0.7 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: g.datePublication,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/materiel`, changeFrequency: 'monthly', priority: 0.7 },
    ...FICHES_MATERIEL.map((f) => ({
      url: `${SITE_URL}/materiel/${f.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...PAGES_VOLUME.flatMap((p) =>
      p.volumes
        .filter((v) => scenarios(p.slug, v).length > 0)
        .map((v) => ({ url: `${SITE_URL}/materiel/${p.slug}/${slugVolume(v)}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ),
    { url: `${SITE_URL}/faq`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/a-propos`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/mentions-legales`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/confidentialite`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/conditions-utilisation`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/supprimer-compte`, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const glossaire: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/glossaire`, changeFrequency: 'monthly', priority: 0.6 },
    ...GLOSSAIRE.map((t) => ({
      url: `${SITE_URL}/glossaire/${t.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];

  const especes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/especes`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/poissons-spectaculaires`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/especes-interdites`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/reproduction-poissons-aquarium`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/bouturage-plantes-aquarium`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/bouturage-coraux-aquarium`, changeFrequency: 'monthly', priority: 0.7 },
    ...ESPECES_PUBLIEES.map((e) => ({
      url: `${SITE_URL}/especes/${e.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  let lieux: MetadataRoute.Sitemap = [];
  try {
    const liste = await chargerAnnoncesLocales();
    const villes = grouperVilles(liste);
    const depts = grouperDepartements(liste);
    if (villes.length > 0 || depts.length > 0) {
      lieux = [
        { url: `${SITE_URL}/aquarium-occasion`, changeFrequency: 'daily', priority: 0.7 },
        ...villes.map((v) => ({ url: `${SITE_URL}/aquarium-occasion/${v.slug}`, changeFrequency: 'daily' as const, priority: 0.7 })),
        ...depts.map((d) => ({ url: `${SITE_URL}/poissons-a-vendre/${d.slug}`, changeFrequency: 'daily' as const, priority: 0.7 })),
      ];
    }
  } catch {
    // Supabase injoignable : on ignore les pages locales plutôt que de casser le sitemap.
  }

  // Pages marketplace (volumes d'aquarium, espèces à donner) : seulement à partir de 3 annonces.
  let marche: MetadataRoute.Sitemap = [];
  try {
    const liste = await chargerAnnoncesMarche();
    marche = [
      ...grouperVolumes(liste).map((p) => ({ url: `${SITE_URL}/aquarium-occasion/volume/${p.slug}`, lastModified: p.annonces[0]?.created_at, changeFrequency: 'daily' as const, priority: 0.7 })),
      ...grouperDonsParEspece(liste).map((p) => ({ url: `${SITE_URL}/dons/${p.slug}`, lastModified: p.annonces[0]?.created_at, changeFrequency: 'daily' as const, priority: 0.6 })),
    ];
  } catch {
    // Supabase injoignable : on ignore ces pages plutôt que de casser le sitemap.
  }

  let annonces: MetadataRoute.Sitemap = [];
  try {
    const liste = await fetchAnnoncesPourSitemap();
    annonces = liste.map((a) => ({
      url: `${SITE_URL}/annonce/${buildSlug(a)}`,
      lastModified: a.created_at,
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  } catch {
    // Si Supabase est momentanément injoignable, on renvoie au moins la
    // page d'accueil plutôt que de faire échouer tout le sitemap.
  }

  // Annonces vendues depuis 90 jours au plus : encore en ligne (bandeau
  // « Vendu »), mais moins prioritaires que les annonces disponibles.
  let vendues: MetadataRoute.Sitemap = [];
  try {
    const liste = await fetchVenduesPourSitemap();
    vendues = liste.map((a) => ({
      url: `${SITE_URL}/annonce/${buildSlug(a)}`,
      ...(a.vendu_at ? { lastModified: a.vendu_at } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    }));
  } catch {
    // Supabase injoignable : on ignore les annonces vendues plutôt que de casser le sitemap.
  }

  return [...racine, ...categories, ...biotopes, ...transactions, ...guides, ...glossaire, ...especes, ...lieux, ...marche, ...annonces, ...vendues];
}
