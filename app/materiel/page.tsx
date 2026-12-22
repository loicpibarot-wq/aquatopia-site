import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FICHES_MATERIEL, RUBRIQUES_MATERIEL } from '@/lib/materiel';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';

const SITE_URL = 'https://aquatopia.fr';
const TITRE = "Fiches matériel d'aquarium : bien choisir, neuf ou d'occasion";
const DESCRIPTION =
  "Filtre, chauffage, éclairage, osmoseur, écumeur, pompe de bassin… Pour chaque matériel : quelle taille choisir, ce qu'il faut vérifier d'occasion et les prix constatés.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: '/materiel' },
  openGraph: { title: `${TITRE} | Aquatopia`, description: DESCRIPTION, url: '/materiel', type: 'website', images: ['/og-image.jpg'], siteName: 'Aquatopia', locale: 'fr_FR' },
};

const ancre = (r: string) =>
  r.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function MaterielPage() {
  const rubriques = RUBRIQUES_MATERIEL.map((rubrique) => ({
    rubrique,
    fiches: FICHES_MATERIEL.filter((f) => f.rubrique === rubrique),
  })).filter((r) => r.fiches.length > 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITRE,
    description: DESCRIPTION,
    url: `${SITE_URL}/materiel`,
  };
  const fil = [{ name: 'Accueil', url: '/' }, { name: 'Matériel' }];

  return (
    <div className="wrap annonce-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · Matériel
      </div>

      <div className="section-head" style={{ marginBottom: 24 }}>
        <span className="eyebrow">Matériel</span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginTop: 14 }}>{TITRE}</h1>
        <p style={{ marginTop: 14 }}>{DESCRIPTION}</p>
      </div>

      {rubriques.length > 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gridAutoRows: '1fr', gap: 10, marginBottom: 28 }}>
          {rubriques.map((r) => (
            <a key={r.rubrique} href={`#${ancre(r.rubrique)}`} className="subcat-chip" style={{ padding: '10px 16px', fontSize: '0.82rem', justifyContent: 'center', textAlign: 'center' }}>
              {r.rubrique}
            </a>
          ))}
        </div>
      )}

      {rubriques.map((r) => (
        <section key={r.rubrique} id={ancre(r.rubrique)} style={{ marginBottom: 28, padding: 0, scrollMarginTop: 0 }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: 10, textAlign: 'center' }}>{r.rubrique}</h2>
          <div className="guide-grid" style={{ marginTop: 0, gap: 14 }}>
            {r.fiches.map((f) => (
              <Link key={f.slug} href={`/materiel/${f.slug}`} className={`guide-card${f.images?.couverture ? ' photo-grande' : ''}`}>
                {f.images?.couverture && (
                  <div className="carte-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.images.couverture} alt="" width={960} height={600} loading="lazy" className="espece-vignette" />
                  </div>
                )}
                <div className="carte-texte">
                  <span className="eyebrow">{f.eyebrow}</span>
                  <h3>{f.nom}</h3>
                  <p>{f.enBref.split('. ')[0]}.</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
