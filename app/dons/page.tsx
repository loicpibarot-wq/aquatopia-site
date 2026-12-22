import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { fetchAnnoncesParType, fetchAnnoncesVenduesRecentes, buildSlug, ouVideAuBuild } from '@/lib/annonces';
import RecemmentVendus from '@/components/RecemmentVendus';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import { chargerAnnoncesMarche, grouperDonsParEspece } from '@/lib/marketplace-seo';

const SITE_URL = 'https://aquatopia.fr';
const PAR_PAGE = 24;

const TITRE = "Don de poissons gratuits, plantes et aquariums à donner";
const DESCRIPTION =
  "Poissons à donner gratuitement par des particuliers : guppys, poissons de bassin, crevettes, plantes et aquariums. Remise en main propre près de chez vous.";

const FAQ = [
  {
    q: 'Où trouver des poissons à donner gratuitement ?',
    a: "Sur Aquatopia, des particuliers donnent leurs poissons en surplus ou ceux qu'ils ne peuvent plus garder. Les annonces sont vérifiées avant leur mise en ligne et la remise se fait en main propre, près de chez vous.",
  },
  {
    q: "Comment donner mes poissons rouges ou mes poissons d'aquarium ?",
    a: "Publiez gratuitement une annonce en choisissant le type « don », avec une photo, l'espèce, la taille des poissons et votre ville. Ne les relâchez jamais dans la nature : c'est interdit et cela menace les espèces locales.",
  },
  {
    q: 'Peut-on récupérer un aquarium gratuitement ?',
    a: "Oui, des aquariums et du matériel sont parfois proposés en don. Avec l'application, vous pouvez créer une alerte pour être prévenu des nouveautés.",
  },
];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { page?: string };
}): Promise<Metadata> {
  const page = Math.max(1, Number(searchParams?.page) || 1);
  const suffixe = page > 1 ? ` — page ${page}` : '';
  const url = `/dons${page > 1 ? `?page=${page}` : ''}`;

  return {
    title: `${TITRE}${suffixe}`,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { title: `${TITRE}${suffixe} | Aquatopia`, description: DESCRIPTION, url, type: 'website', images: ['/og-image.jpg'], siteName: 'Aquatopia', locale: 'fr_FR' },
  };
}

export const revalidate = 300;

export default async function DonsPage({ searchParams }: { searchParams: { page?: string } }) {
  const page = Math.max(1, Number(searchParams?.page) || 1);
  const offset = (page - 1) * PAR_PAGE;

  const { annonces, total } = await ouVideAuBuild(fetchAnnoncesParType('don', { limit: PAR_PAGE, offset }), { annonces: [], total: 0 });
  const totalPages = Math.max(1, Math.ceil(total / PAR_PAGE));
  const donsParEspece = await chargerAnnoncesMarche().then(grouperDonsParEspece).catch(() => []);
  // Section secondaire : une erreur ne doit jamais faire échouer la page.
  const donnes = await fetchAnnoncesVenduesRecentes({ type: 'don', limit: 8 }).catch(() => []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITRE,
    description: DESCRIPTION,
    url: `${SITE_URL}/dons${page > 1 ? `?page=${page}` : ''}`,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  const fil = [
    { name: 'Accueil', url: '/' },
    { name: 'Dons' },
  ];

  return (
    <div className="wrap annonce-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />

      {page === 1 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(faqJsonLd) }} />}

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · Dons
      </div>

      <div className="section-head" style={{ marginBottom: 28 }}>
        <span className="eyebrow">Don</span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginTop: 14 }}>{TITRE}</h1>
        <p style={{ marginTop: 14 }}>
          Toutes catégories confondues (vivant, plantes, matériel, cuves...), des passionnés donnent ce dont ils n&apos;ont
          plus besoin plutôt que de le jeter. Une bonne occasion de démarrer ou compléter son installation à moindre
          coût.
        </p>
      </div>

      <div
        style={{
          background: 'var(--bg-2)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '18px 22px',
          marginBottom: 36,
          maxWidth: 760,
        }}
      >
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
          <b style={{ color: 'var(--text)' }}>À savoir : </b>
          Un don reste un engagement : vérifiez que vous pouvez accueillir l&apos;animal ou le matériel dans de bonnes
          conditions avant de contacter le donateur, et prévenez-le rapidement si vous n&apos;êtes plus disponible pour
          la remise.
        </p>
      </div>

      {annonces.length > 0 ? (
        <>
          <div className="annonce-grille-liens">
            {annonces.map((a) => (
              <Link key={a.id} href={`/annonce/${buildSlug(a)}`} className="annonce-card-mini">
                {a.photos?.[0] && <Image src={a.photos[0]} alt={a.titre} width={300} height={225} />}
                <div className="body">
                  <h4 title={a.titre}>{a.titre}</h4>
                  <span className="prix">Don</span>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 40 }}
            >
              {page > 1 ? (
                <Link href={`/dons${page - 1 > 1 ? `?page=${page - 1}` : ''}`} className="btn btn-ghost">
                  ← Précédent
                </Link>
              ) : (
                <span />
              )}
              <span style={{ fontSize: '0.85rem', color: 'var(--text-faint)' }}>
                Page {page} / {totalPages}
              </span>
              {page < totalPages ? (
                <Link href={`/dons?page=${page + 1}`} className="btn btn-ghost">
                  Suivant →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </>
      ) : (
        <p style={{ color: 'var(--text-muted)' }}>Aucun don en cours pour le moment.</p>
      )}

      <RecemmentVendus annonces={donnes} surtitre="Récemment donnés" titre="Ils ont trouvé un nouveau foyer" />

      {donsParEspece.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <p className="subcat-label eyebrow">Dons par espèce</p>
          <div className="subcat-row">
            {donsParEspece.map((p) => (
              <Link key={p.slug} href={`/dons/${p.slug}`} className="subcat-chip">
                {p.nom} ({p.annonces.length})
              </Link>
            ))}
          </div>
        </section>
      )}

      {page === 1 && (
        <section style={{ marginTop: 56, maxWidth: 760 }} aria-labelledby="faq-dons">
          <h2 id="faq-dons" style={{ fontSize: '1.2rem', marginBottom: 16 }}>Questions fréquentes</h2>
          {FAQ.map(({ q, a }) => (
            <div key={q} style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: '0.98rem', marginBottom: 6 }}>{q}</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>{a}</p>
            </div>
          ))}
        </section>
      )}

      <section style={{ marginTop: 64 }}>
        <p className="subcat-label eyebrow">Voir aussi</p>
        <div className="subcat-row">
          <Link href="/echanges" className="subcat-chip">
            Échanges
          </Link>
          <Link href="/categorie/vivant" className="subcat-chip">
            Vivant
          </Link>
          <Link href="/categorie/materiel" className="subcat-chip">
            Matériel
          </Link>
        </div>
      </section>
    </div>
  );
}
