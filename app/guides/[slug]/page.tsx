import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ctaPour, appelAppliPour } from '@/lib/cta';
import AppelAquatopia from '@/components/AppelAquatopia';
import VuesGuide from '@/components/VuesGuide';
import { notFound } from 'next/navigation';
import { GUIDES, fetchGuideParSlug, couvertureGuide } from '@/lib/guides';
import CarteGuide from '@/components/CarteGuide';
import CouvertureGuide from '@/components/CouvertureGuide';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import SignalementModal from '@/components/SignalementModal';
import { MATERIEL_PAR_GUIDE } from '@/lib/materiel-guides';
import { ficheMaterielParSlug } from '@/lib/materiel';

const SITE_URL = 'https://aquatopia.fr';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const guide = fetchGuideParSlug(params.slug);
  if (!guide) return {};
  const url = `/guides/${guide.slug}`;
  // Aperçu de partage : la couverture du guide si elle existe, sinon l'image générique.
  const couverture = couvertureGuide(guide.slug);
  const imageApercu = couverture
    ? [{ url: `${SITE_URL}${couverture}`, width: 960, height: 600, alt: guide.titre }]
    : [`${SITE_URL}/og-image.jpg`];

  return {
    title: guide.titre,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${guide.titre} | Aquatopia`,
      description: guide.description,
      url,
      type: 'article', images: imageApercu, siteName: 'Aquatopia', locale: 'fr_FR',
      publishedTime: guide.datePublication,
    },
  };
}

export default function GuideArticlePage({ params }: { params: { slug: string } }) {
  const guide = fetchGuideParSlug(params.slug);
  if (!guide) notFound();

  const appel = appelAppliPour(guide.slug);
  const materielGuide = (MATERIEL_PAR_GUIDE[guide.slug] ?? []).map(ficheMaterielParSlug).filter((f) => f !== undefined);
  const autresGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.titre,
    description: guide.description,
    datePublished: guide.datePublication,
    inLanguage: 'fr-FR',
    ...(guide.enBref ? { abstract: guide.enBref } : {}),
    ...(couvertureGuide(guide.slug) ? { image: `${SITE_URL}${couvertureGuide(guide.slug)}` } : {}),
    author: { '@type': 'Organization', name: 'Aquatopia' },
    publisher: { '@type': 'Organization', name: 'Aquatopia' },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  const fil = [
    { name: 'Accueil', url: '/' },
    { name: 'Guides', url: '/guides' },
    { name: guide.titre },
  ];

  return (
    <div className="wrap annonce-wrap guide-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · <Link href="/guides">Guides</Link> · {guide.eyebrow}
      </div>

      <div className="section-head" style={{ marginBottom: 32, maxWidth: 720 }}>
        <span className="eyebrow">{guide.eyebrow}</span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginTop: 14 }}>{guide.titre}</h1>
        <VuesGuide slug={guide.slug} />
      </div>

      {guide.enBref && (
        <div
          style={{
            maxWidth: 720,
            marginBottom: 28,
            padding: '16px 20px',
            background: 'var(--bg-2)',
            border: '1px solid var(--border)',
            borderLeft: '4px solid var(--teal)',
            borderRadius: 12,
          }}
        >
          <p style={{ margin: 0, lineHeight: 1.65, color: 'var(--text)' }}>
            <strong>En bref :</strong> {guide.enBref}
          </p>
        </div>
      )}

      {couvertureGuide(guide.slug) && (
        <CouvertureGuide src={couvertureGuide(guide.slug)!} alt={guide.titre} />
      )}

      <div style={{ maxWidth: 720 }}>
        {guide.sections.map((section, i) => (
          <div key={i} style={{ marginBottom: 28 }}>
            {section.titre && (
              <h2 style={{ fontSize: '1.2rem', marginBottom: 10 }}>{section.titre}</h2>
            )}
            {section.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={section.image.src}
                alt={section.image.alt}
                width={1200}
                height={675}
                loading="lazy"
                style={{ width: '100%', height: 'auto', borderRadius: 14, border: '1px solid var(--border)', marginBottom: 14, display: 'block' }}
              />
            )}
            {section.paragraphes.map((p, j) => (
              <p key={j} className="annonce-desc" style={{ marginTop: j === 0 ? 0 : 12 }}>
                {p}
              </p>
            ))}
            {section.liste && section.liste.length > 0 && (
              <ul
                style={{
                  margin: section.paragraphes.length > 0 ? '12px 0 0' : 0,
                  paddingLeft: 22,
                  color: 'var(--text-muted)',
                  lineHeight: 1.7,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                {section.liste.map((item, k) => (
                  <li key={k}>{item}</li>
                ))}
              </ul>
            )}
            {appel && appel.apresSection === i && (
              <div style={{ marginTop: 20 }}>
                <AppelAquatopia appel={appel} />
              </div>
            )}
          </div>
        ))}
      </div>

      {appel && appel.apresSection === undefined && (
        <div style={{ maxWidth: 720 }}>
          <AppelAquatopia appel={appel} />
        </div>
      )}

      {ctaPour(guide.titre) && (
        <div style={{ maxWidth: 720, marginTop: 8, marginBottom: 28, textAlign: 'center' }}>
          <Link href={ctaPour(guide.titre)!.href} className="btn btn-primary">
            {ctaPour(guide.titre)!.label}
          </Link>
        </div>
      )}

      {materielGuide.length > 0 && (
        <section className="materiel-espece" style={{ marginTop: 20 }} aria-labelledby="materiel-guide-titre">
          <h2 id="materiel-guide-titre">Le matériel de ce guide</h2>
          <div className="materiel-espece-grille">
            {materielGuide.map((f) => (
              <Link key={f.slug} href={`/materiel/${f.slug}`} className="materiel-espece-carte">
                <span>Fiche matériel</span>
                <strong>{f.nom}</strong>
                <em>Bien le choisir, ce qu&apos;il faut vérifier d&apos;occasion et les prix</em>
              </Link>
            ))}
          </div>
        </section>
      )}

      {guide.liensUtiles.length > 0 && (
        <div
          style={{
            background: 'var(--bg-2)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '18px 22px',
            marginTop: 20,
            marginBottom: 56,
            maxWidth: 720,
          }}
        >
          <p style={{ margin: '0 0 10px', fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>
            Pour aller plus loin
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {guide.liensUtiles.map((lien) => (
              <Link key={lien.href} href={lien.href} style={{ fontSize: '0.9rem', color: 'var(--teal)' }}>
                → {lien.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {autresGuides.length > 0 && (
        <section style={{ marginTop: 24 }}>
          <div className="section-head" style={{ marginBottom: 24 }}>
            <span className="eyebrow">À lire aussi</span>
          </div>
          <div className="guide-grid">
            {autresGuides.map((g) => (
              <CarteGuide
                key={g.slug}
                slug={g.slug}
                eyebrow={g.eyebrow}
                titre={g.titre}
                description={g.description}
                couverture={couvertureGuide(g.slug)}
              />
            ))}
          </div>
        </section>
      )}

      <SignalementModal />
    </div>
  );
}
