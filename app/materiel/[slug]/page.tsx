import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FICHES_MATERIEL, ficheMaterielParSlug } from '@/lib/materiel';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import DownloadButton from '@/components/DownloadButton';
import SignalementModal from '@/components/SignalementModal';
import AssistantMateriel from '@/components/AssistantMateriel';
import { configVolume } from '@/lib/materiel-volumes';
import { scenarios, slugVolume } from '@/lib/assistants/scenarios';
import { ASSISTANTS } from '@/lib/assistants';

const SITE_URL = 'https://aquatopia.fr';

export function generateStaticParams() {
  return FICHES_MATERIEL.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const fiche = ficheMaterielParSlug(params.slug);
  if (!fiche) return {};
  const titre = fiche.titrePage ?? `${fiche.nom} d'aquarium : bien le choisir, neuf ou d'occasion`;
  const url = `/materiel/${fiche.slug}`;
  return {
    title: titre,
    description: fiche.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${titre} | Aquatopia`,
      description: fiche.description,
      url,
      type: 'article',
      images: [`${SITE_URL}/og-image.jpg`],
      siteName: 'Aquatopia',
      locale: 'fr_FR',
    },
  };
}

// Sous-titre : la fin du titre de page (après « : »), sinon la formule par défaut.
function sousTitre(titrePage?: string) {
  const fin = titrePage?.split(' : ')[1];
  return fin ? fin.charAt(0).toUpperCase() + fin.slice(1) : "Bien le choisir, neuf ou d'occasion";
}

const h2 = { fontSize: '1.2rem', marginBottom: 14 } as const;
const texte = { margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 } as const;
const bloc = { maxWidth: 760, marginBottom: 40, padding: 0 } as const;
const encadre = {
  background: 'var(--bg-2)',
  border: '1px solid var(--border)',
  borderRadius: 14,
  padding: '18px 22px',
} as const;

export default function FicheMaterielPage({ params }: { params: { slug: string } }) {
  const fiche = ficheMaterielParSlug(params.slug);
  if (!fiche) notFound();

  const fil = [
    { name: 'Accueil', url: '/' },
    { name: 'Matériel', url: '/materiel' },
    { name: fiche.nom },
  ];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: fiche.titrePage ?? `${fiche.nom} d'aquarium : bien le choisir, neuf ou d'occasion`,
    description: fiche.description,
    abstract: fiche.enBref,
    inLanguage: 'fr-FR',
    about: { '@type': 'Thing', name: fiche.nom },
    ...(fiche.images?.couverture ? { image: `${SITE_URL}${fiche.images.couverture}` } : {}),
    author: { '@type': 'Organization', name: 'Aquatopia' },
    publisher: { '@type': 'Organization', name: 'Aquatopia' },
    mainEntityOfPage: `${SITE_URL}/materiel/${fiche.slug}`,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: fiche.faq.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.reponse },
    })),
  };

  return (
    <div className="wrap annonce-wrap espece-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(articleJsonLd) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · <Link href="/materiel">Matériel</Link> · {fiche.nom}
      </div>

      <div className="section-head" style={{ marginBottom: 8, maxWidth: 760 }}>
        <span className="eyebrow">{fiche.eyebrow}</span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginTop: 14 }}>{fiche.nom}</h1>
        <p style={{ marginTop: 6, color: 'var(--text-muted)' }}>{sousTitre(fiche.titrePage)}</p>
      </div>

      {fiche.images?.couverture && (
        <div style={{ maxWidth: 760, marginTop: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fiche.images.couverture} alt={fiche.nom} width={960} height={600} className="materiel-image" />
        </div>
      )}

      <div style={{ ...encadre, maxWidth: 760, margin: '24px 0', borderLeft: '4px solid var(--teal)' }}>
        <p style={{ margin: 0, lineHeight: 1.65, color: 'var(--text)' }}>
          <strong>En bref :</strong> {fiche.enBref}
        </p>
      </div>

      {ASSISTANTS[fiche.slug] && <AssistantMateriel slug={fiche.slug} />}

      <p className="annonce-desc" style={{ maxWidth: 760 }}>{fiche.intro}</p>

      <div className="espece-facts">
        {fiche.tuiles.map((t) => (
          <div className="espece-fact" key={t.label}>
            <span>{t.label}</span>
            <strong>{t.valeur}</strong>
          </div>
        ))}
      </div>

      <section style={bloc} aria-labelledby="a-quoi">
        <h2 id="a-quoi" style={h2}>{fiche.article === 'des' ? 'À quoi servent des' : `À quoi sert ${fiche.article ?? 'un'}`} {fiche.nom.charAt(0).toLowerCase() + fiche.nom.slice(1)} ?</h2>
        {fiche.images?.aQuoi && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fiche.images.aQuoi.src} alt={fiche.images.aQuoi.alt} width={1200} height={675} loading="lazy" className="materiel-image" style={{ marginBottom: 14 }} />
        )}
        <ul style={{ ...texte, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {fiche.aQuoiCaSert.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, maxWidth: 760, marginBottom: 40 }}>
        <div>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 8 }}>Idéal pour</h3>
          <p style={texte}>{fiche.pourQui.ideal}</p>
        </div>
        <div>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 8 }}>Moins adapté</h3>
          <p style={texte}>{fiche.pourQui.aEviter}</p>
        </div>
      </div>

      <section style={bloc} aria-labelledby="taille">
        <h2 id="taille" style={h2}>{fiche.titreTailles ?? 'Quelle taille choisir ?'}</h2>
        <div className="materiel-tableau">
          <div className="materiel-ligne materiel-entete">
            <span>{fiche.entetesTailles?.[0] ?? 'Volume du bac'}</span><span>{fiche.entetesTailles?.[1] ?? 'Débit à viser'}</span>
          </div>
          {fiche.tailles.map((t) => (
            <div className="materiel-ligne" key={t.volume}>
              <span>{t.volume}</span>
              <span>{t.debit}{t.remarque ? <em> ({t.remarque})</em> : null}</span>
            </div>
          ))}
        </div>
        <p style={{ ...texte, marginTop: 12 }}>{fiche.remarqueTailles}</p>
        {configVolume(fiche.slug) && (
          <div style={{ marginTop: 16 }}>
            <p style={{ margin: '0 0 10px', fontWeight: 700, color: 'var(--text)', fontSize: '0.92rem' }}>La réponse pour votre volume</p>
            <div className="assistant-choix">
              {configVolume(fiche.slug)!.volumes.filter((v) => scenarios(fiche.slug, v).length > 0).map((v) => (
                <Link key={v} href={`/materiel/${fiche.slug}/${slugVolume(v)}`} className="materiel-volume-lien">{v.toLocaleString('fr-FR')} L</Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section id="occasion" style={{ ...bloc, scrollMarginTop: 0 }} aria-labelledby="occasion-titre">
        <h2 id="occasion-titre" style={h2}>Acheter d&apos;occasion : ce qu&apos;il faut vérifier</h2>
        <div className="materiel-verifs">
          {fiche.verifierOccasion.map((v, i) => (
            <div className="materiel-verif" key={v.titre}>
              <span className="materiel-num">{i + 1}</span>
              <div>
                <h3 style={{ fontSize: '0.95rem', margin: '0 0 4px' }}>{v.titre}</h3>
                <p style={texte}>{v.texte}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={bloc} aria-labelledby="usure">
        <h2 id="usure" style={h2}>Pièces d&apos;usure</h2>
        <div className="materiel-tableau">
          <div className="materiel-ligne materiel-ligne-3 materiel-entete">
            <span>Pièce</span><span>À changer</span><span>Prix</span>
          </div>
          {fiche.piecesUsure.map((p) => (
            <div className="materiel-ligne materiel-ligne-3" key={p.piece}>
              <span>{p.piece}</span><span>{p.duree}</span><span>{p.prix}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={bloc} aria-labelledby="prix">
        <h2 id="prix" style={h2}>Combien ça coûte ?</h2>
        <div className="espece-facts" style={{ margin: '0 0 12px' }}>
          <div className="espece-fact"><span>Neuf</span><strong>{fiche.prix.neuf}</strong></div>
          <div className="espece-fact"><span>D&apos;occasion</span><strong>{fiche.prix.occasion}</strong></div>
        </div>
        <p style={texte}>{fiche.prix.texte}</p>
      </section>

      {/* Emplacement prévu pour des liens vers des boutiques (neuf). Rien ne s'affiche tant qu'il n'y en a pas. */}
      {fiche.offresNeuf.length > 0 && (
        <section style={bloc} aria-labelledby="neuf">
          <h2 id="neuf" style={h2}>Acheter neuf</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {fiche.offresNeuf.map((o) => (
              <a key={o.href} href={o.href} rel="sponsored nofollow noopener" target="_blank" style={{ color: 'var(--teal)' }}>
                → {o.libelle} ({o.marchand})
              </a>
            ))}
          </div>
          <p style={{ ...texte, fontSize: '0.8rem', marginTop: 10 }}>
            Liens commerciaux : Aquatopia peut recevoir une commission sur les achats effectués via ces liens, sans surcoût pour vous.
          </p>
        </section>
      )}

      <div style={{
        maxWidth: 760, marginBottom: 48, padding: '24px',
        borderRadius: 'var(--radius-m)', background: 'var(--bg-2)', border: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12,
      }}>
        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{fiche.nom} d&apos;occasion entre particuliers</h2>
        <p style={texte}>
          Des aquariophiles revendent régulièrement leur matériel sur Aquatopia, classé par distance pour une remise en main propre. Chaque annonce est vérifiée avant sa mise en ligne.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/categorie/materiel" className="btn btn-ghost">Voir le matériel en vente</Link>
          <DownloadButton className="btn btn-primary">Télécharger l&apos;application</DownloadButton>
        </div>
      </div>

      <section style={bloc} aria-labelledby="entretien">
        <h2 id="entretien" style={h2}>Entretien</h2>
        {fiche.images?.entretien && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fiche.images.entretien.src} alt={fiche.images.entretien.alt} width={1200} height={675} loading="lazy" className="materiel-image" style={{ marginBottom: 14 }} />
        )}
        <ol style={{ ...texte, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {fiche.entretien.map((p) => <li key={p}>{p}</li>)}
        </ol>
      </section>

      <section style={bloc} aria-labelledby="faq">
        <h2 id="faq" style={h2}>Questions fréquentes</h2>
        {fiche.faq.map((q) => (
          <div key={q.question} style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: '0.98rem', marginBottom: 6 }}>{q.question}</h3>
            <p style={texte}>{q.reponse}</p>
          </div>
        ))}
      </section>

      <div style={{ ...encadre, maxWidth: 760, marginBottom: 56 }}>
        <p style={{ margin: '0 0 10px', fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>Pour aller plus loin</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {fiche.liens.map((l) => (
            <Link key={l.href} href={l.href} style={{ fontSize: '0.9rem', color: 'var(--teal)' }}>→ {l.label}</Link>
          ))}
        </div>
      </div>

      <SignalementModal />
    </div>
  );
}
