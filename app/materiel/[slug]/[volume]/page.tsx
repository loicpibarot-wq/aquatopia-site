import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ficheMaterielParSlug } from '@/lib/materiel';
import { PAGES_VOLUME, configVolume } from '@/lib/materiel-volumes';
import { scenarios, slugVolume, volumeDuSlug, type Scenario } from '@/lib/assistants/scenarios';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import AssistantMateriel from '@/components/AssistantMateriel';
import SignalementModal from '@/components/SignalementModal';

const SITE_URL = 'https://aquatopia.fr';
const n = (x: number) => x.toLocaleString('fr-FR');

export function generateStaticParams() {
  return PAGES_VOLUME.flatMap((p) =>
    p.volumes.filter((v) => scenarios(p.slug, v).length > 0).map((v) => ({ slug: p.slug, volume: slugVolume(v) })),
  );
}
export const dynamicParams = false;

type Ligne = { cas: string; titre: string; chiffre?: string; verdict: Scenario['reco']['verdict'] };

/** Regroupe les cas qui donnent le même conseil, pour un tableau court et lisible. */
function lignes(liste: Scenario[]): Ligne[] {
  const groupes = new Map<string, { prefixe: string[]; derniers: string[]; s: Scenario }>();
  const total = new Map<string, number>();
  for (const s of liste) {
    const prefixe = s.conditions.slice(0, -1).join(' · ');
    total.set(prefixe, (total.get(prefixe) ?? 0) + 1);
    const cle = `${prefixe}|${s.reco.titre}|${s.reco.chiffre?.valeur ?? ''}`;
    const g = groupes.get(cle);
    const dernier = s.conditions[s.conditions.length - 1] ?? '';
    if (g) g.derniers.push(dernier);
    else groupes.set(cle, { prefixe: s.conditions.slice(0, -1), derniers: [dernier], s });
  }
  return [...groupes.values()].map((g) => {
    const tous = g.derniers.length === total.get(g.prefixe.join(' · ')) && g.derniers.length > 1;
    const morceaux = [...g.prefixe, ...(tous ? [] : [g.derniers.filter(Boolean).join(' ou ')])].filter(Boolean);
    return {
      cas: morceaux.join(' · ') || 'Dans tous les cas',
      titre: g.s.reco.titre,
      chiffre: g.s.reco.chiffre?.valeur,
      verdict: g.s.reco.verdict,
    };
  });
}

function donnees(slugFiche: string, slugVol: string) {
  const fiche = ficheMaterielParSlug(slugFiche);
  const config = configVolume(slugFiche);
  const volume = volumeDuSlug(slugVol);
  if (!fiche || !config || volume === null || !config.volumes.includes(volume)) return null;
  const liste = scenarios(slugFiche, volume);
  if (!liste.length) return null;
  const bassin = volume >= 1000;
  const question = config.question(n(volume), bassin);
  const cible = (bassin && config.casBassin) || config.casCourant;
  const correspond = (s: Scenario) => Object.entries(cible).every(([k, v]) => s.reponses[k] === undefined || s.reponses[k] === v);
  const principal = liste.find((s) => correspond(s) && s.reco.chiffre) ?? liste.find(correspond) ?? liste.find((s) => s.reco.chiffre) ?? liste[0];
  const chiffreLabel = liste.find((s) => s.reco.chiffre)?.reco.chiffre?.label;
  const valeurs = [...new Set(liste.map((s) => s.reco.chiffre?.valeur).filter(Boolean))];
  const c = principal.reco.chiffre;
  const titre = principal.reco.titre.charAt(0).toLowerCase() + principal.reco.titre.slice(1);
  const avecChiffre = c && !principal.reco.titre.includes(c.valeur) ? `${titre} (${c.label.toLowerCase()} : ${c.valeur})` : titre;
  const cas = principal.conditions.length ? `, cas le plus courant (${principal.conditions.join(', ').toLowerCase()})` : '';
  const reponse =
    `Pour ${bassin ? 'un bassin' : 'un aquarium'} de ${n(volume)} litres${cas} : ${avecChiffre}.` +
    (valeurs.length > 1 ? ' La réponse change selon votre bac : le tableau ci-dessous donne chaque cas.' : '');
  return { fiche, config, volume, bassin, question, liste, principal, chiffreLabel, reponse };
}

export async function generateMetadata({ params }: { params: { slug: string; volume: string } }): Promise<Metadata> {
  const d = donnees(params.slug, params.volume);
  if (!d) return {};
  const url = `/materiel/${d.fiche.slug}/${slugVolume(d.volume)}`;
  const description = d.reponse.length > 158 ? `${d.reponse.slice(0, 155).replace(/\s+\S*$/, '')}…` : d.reponse;
  return {
    title: d.question,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${d.question} | Aquatopia`, description, url, type: 'article', images: [`${SITE_URL}/og-image.jpg`], siteName: 'Aquatopia', locale: 'fr_FR' },
  };
}

const texte = { margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 } as const;

export default function PageVolume({ params }: { params: { slug: string; volume: string } }) {
  const d = donnees(params.slug, params.volume);
  if (!d) notFound();
  const { fiche, config, volume, bassin, question, liste, principal, chiffreLabel, reponse } = d;
  const tableau = lignes(liste);
  const autres = config.volumes.filter((v) => v !== volume && (v >= 1000) === bassin && scenarios(fiche.slug, v).length > 0);

  const fil = [
    { name: 'Accueil', url: '/' },
    { name: 'Matériel', url: '/materiel' },
    { name: fiche.nom, url: `/materiel/${fiche.slug}` },
    { name: `${n(volume)} litres` },
  ];
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: reponse } },
      ...fiche.faq.slice(0, 2).map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.reponse } })),
    ],
  };

  return (
    <div className="wrap annonce-wrap espece-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(faqJsonLd) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · <Link href="/materiel">Matériel</Link> · <Link href={`/materiel/${fiche.slug}`}>{fiche.nom}</Link> · {n(volume)} litres
      </div>

      <div className="section-head" style={{ marginBottom: 8, maxWidth: 760 }}>
        <span className="eyebrow">{fiche.eyebrow}</span>
        <h1 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', marginTop: 14 }}>{question}</h1>
      </div>

      <div style={{ maxWidth: 760, margin: '24px 0', padding: '16px 20px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderLeft: '4px solid var(--teal)', borderRadius: 12 }}>
        <p style={{ margin: 0, lineHeight: 1.65, color: 'var(--text)' }}>
          <strong>Réponse :</strong> {reponse}
        </p>
      </div>

      <section style={{ maxWidth: 760, marginBottom: 36, padding: 0 }} aria-labelledby="cas">
        <h2 id="cas" style={{ fontSize: '1.2rem', marginBottom: 14 }}>Selon votre bac</h2>
        <div className="materiel-tableau">
          <div className="materiel-ligne materiel-ligne-3 materiel-entete">
            <span>Votre cas</span><span>Notre conseil</span><span>{chiffreLabel ?? 'Repère'}</span>
          </div>
          {tableau.map((l) => (
            <div className="materiel-ligne materiel-ligne-3" key={`${l.cas}-${l.titre}`}>
              <span>{l.cas}</span>
              <span style={{ color: l.verdict === 'non' ? 'var(--text-faint)' : undefined }}>{l.titre}</span>
              <span style={{ color: 'var(--teal)', fontWeight: 600 }}>{l.chiffre ?? '—'}</span>
            </div>
          ))}
        </div>
      </section>

      {principal.reco.conseils.length > 0 && (
        <section style={{ maxWidth: 760, marginBottom: 36, padding: 0 }} aria-labelledby="retenir">
          <h2 id="retenir" style={{ fontSize: '1.2rem', marginBottom: 12 }}>À retenir pour {bassin ? 'un bassin' : 'un bac'} de {n(volume)} litres</h2>
          <ul style={{ ...texte, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {principal.reco.conseils.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>
      )}

      <AssistantMateriel slug={fiche.slug} />

      <div style={{ maxWidth: 760, marginBottom: 36, padding: '18px 22px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 14 }}>
        <p style={{ margin: '0 0 8px', fontWeight: 700, color: 'var(--text)' }}>Vous l&apos;achetez d&apos;occasion ?</p>
        <p style={texte}>
          {fiche.verifierOccasion.slice(0, 3).map((v) => v.titre.toLowerCase()).join(', ')} : les points à contrôler avant d&apos;acheter sont détaillés dans la{' '}
          <Link href={`/materiel/${fiche.slug}#occasion`} style={{ color: 'var(--teal)' }}>fiche {fiche.nom.toLowerCase()}</Link>.
          Des aquariophiles revendent aussi leur matériel près de chez vous :{' '}
          <Link href="/categorie/materiel" style={{ color: 'var(--teal)' }}>voir le matériel en vente</Link>.
        </p>
      </div>

      {autres.length > 0 && (
        <section style={{ maxWidth: 760, marginBottom: 48, padding: 0 }} aria-labelledby="autres">
          <h2 id="autres" style={{ fontSize: '1.05rem', marginBottom: 12 }}>{config.court} : autres volumes</h2>
          <div className="assistant-choix">
            {autres.map((v) => (
              <Link key={v} href={`/materiel/${fiche.slug}/${slugVolume(v)}`} className="materiel-volume-lien">{n(v)} L</Link>
            ))}
          </div>
        </section>
      )}

      <SignalementModal />
    </div>
  );
}
