import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ESPECES_PUBLIEES } from '@/lib/especes';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import EspeceRecherche from '@/components/EspeceRecherche';

const SITE_URL = 'https://aquatopia.fr';
const TITRE = "Fiches espèces : poissons, plantes, coraux et invertébrés d'aquarium";
const DESCRIPTION =
  "Volume minimum, compatibilité, paramètres d'eau (pH, température, salinité), conseils d'entretien et statut légal en France pour chaque espèce d'aquarium d'eau douce, d'eau de mer récifal ou de bassin.";

const GUIDES = [
  { href: '/poissons-spectaculaires', titre: 'Comportements spectaculaires', sousTitre: 'Les espèces qui surprennent' },
  { href: '/reproduction-poissons-aquarium', titre: 'Reproduction', sousTitre: 'Faire se reproduire vos poissons' },
  { href: '/bouturage-plantes-aquarium', titre: 'Bouturer ses plantes', sousTitre: 'Multiplier vos plantes' },
  { href: '/bouturage-coraux-aquarium', titre: 'Bouturer ses coraux', sousTitre: 'Réussir vos boutures' },
];

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: '/especes' },
  openGraph: { title: `${TITRE} | Aquatopia`, description: DESCRIPTION, url: '/especes', type: 'website', images: ['/og-image.jpg'], siteName: 'Aquatopia', locale: 'fr_FR' },
};

export default function EspecesPage() {
  const especes = [...ESPECES_PUBLIEES]
    .sort((a, b) => a.nomCommun.localeCompare(b.nomCommun, 'fr'))
    .map((e) => ({
      slug: e.slug,
      nomCommun: e.nomCommun,
      nomScientifique: e.nomScientifique,
      categorie: e.categorie,
      statutLegal: e.statutLegal,
      autresNoms: e.autresNoms,
    }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITRE,
    description: DESCRIPTION,
    url: `${SITE_URL}/especes`,
  };

  const fil = [
    { name: 'Accueil', url: '/' },
    { name: 'Espèces' },
  ];

  return (
    <div className="wrap annonce-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · Espèces
      </div>

      <div className="section-head" style={{ marginBottom: 12 }}>
        <span className="eyebrow">Espèces</span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginTop: 14 }}>{TITRE}</h1>
        <p className="esp-intro">{DESCRIPTION}</p>
        <Link href="/especes-interdites" className="esp-interdites">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
            <path d="M12 8v5M12 16.5v.01" />
          </svg>
          <span>Espèces interdites en France<span className="esp-interdites-suite"> : à vérifier avant d&apos;acheter</span></span>
        </Link>
      </div>

      <EspeceRecherche especes={especes} />

      <nav className="esp-guides" aria-labelledby="esp-guides-titre">
        <h2 id="esp-guides-titre">Pour aller plus loin</h2>
        <div className="esp-guides-grille">
          {GUIDES.map((g) => (
            <Link key={g.href} href={g.href} className="esp-guide">
              <strong>{g.titre}</strong>
              <span>{g.sousTitre}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
