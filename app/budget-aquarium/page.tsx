import type { Metadata } from 'next';
import Link from 'next/link';
import { jsonLdSur } from '@/lib/json-ld';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import { formatNombre } from '@/lib/format';
import { TYPES_BAC, VOLUMES_BAC } from '@/lib/configurateur';
import { FAQ_BUDGET, estimerBudget } from '@/lib/budget-aquarium';
import CalculateurBudget from '@/components/CalculateurBudget';

const SITE_URL = 'https://aquatopia.fr';
const TITRE = 'Combien coûte un aquarium ? Calculez votre budget';
const DESCRIPTION =
  "Calculez le prix de votre aquarium selon votre projet : eau douce, eau de mer ou bassin, du nano au grand bac. Prix du matériel neuf, en occasion, et coût par mois.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: '/budget-aquarium' },
  openGraph: {
    title: `${TITRE} | Aquatopia`,
    description: DESCRIPTION,
    url: '/budget-aquarium',
    type: 'website',
    images: ['/og-image.jpg'],
    siteName: 'Aquatopia',
    locale: 'fr_FR',
  },
};

const fourchette = ([min, max]: [number, number]) => `${formatNombre(min)} – ${formatNombre(max)} €`;

export default function BudgetAquariumPage() {
  const fil = [{ name: 'Accueil', url: '/' }, { name: "Budget d'un aquarium" }];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: TITRE,
    description: DESCRIPTION,
    url: `${SITE_URL}/budget-aquarium`,
  };
  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_BUDGET.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.reponse },
    })),
  };

  return (
    <div className="wrap annonce-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLdFaq) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · Budget d&apos;un aquarium
      </div>

      <div className="section-head" style={{ marginBottom: 20 }}>
        <span className="eyebrow">Calculateur de budget</span>
        <h1 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.9rem)', marginTop: 10 }}>{TITRE}</h1>
        <p style={{ marginTop: 10, fontSize: '0.95rem', maxWidth: 720 }}>
          Choisissez votre type d&apos;aquarium, son volume et la gamme de matériel : vous obtenez le prix en neuf,
          ce que vous pouvez économiser en occasion, et ce que l&apos;aquarium vous coûtera chaque mois.
        </p>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <CalculateurBudget />
        <p style={{ marginTop: 14, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Vous ne savez pas encore quel aquarium choisir ? Le{' '}
          <Link href="/simulateur" style={{ color: 'var(--teal)' }}>simulateur d&apos;aquarium</Link>{' '}
          vous conseille la cuve, le matériel et les espèces adaptés à votre niveau.
        </p>
      </div>

      {/* Tableau complet rendu côté serveur : lisible par Google sans JavaScript. */}
      <section style={{ margin: '56px auto 0', maxWidth: 820, padding: 0 }} aria-labelledby="prix-titre">
        <h2 id="prix-titre" style={{ fontSize: '1.2rem', marginBottom: 8 }}>Prix d&apos;un aquarium selon sa taille</h2>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: 18 }}>
          Matériel de gamme équilibrée, hors animaux et plantes. L&apos;occasion correspond aux prix habituels entre particuliers.
        </p>
        {TYPES_BAC.map((t) => (
          <div key={t.id} style={{ marginBottom: 26 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>{t.label}</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '6px 8px 6px 0', fontWeight: 600 }}>Volume</th>
                    <th style={{ padding: '6px 8px', fontWeight: 600 }}>Neuf</th>
                    <th style={{ padding: '6px 8px', fontWeight: 600 }}>Occasion</th>
                    <th style={{ padding: '6px 0 6px 8px', fontWeight: 600 }}>Par mois</th>
                  </tr>
                </thead>
                <tbody>
                  {VOLUMES_BAC[t.id].map((v) => {
                    const e = estimerBudget(t.id, v.id, 'moyen');
                    return (
                      <tr key={v.id} style={{ borderTop: '1px solid var(--border)' }}>
                        <td style={{ padding: '8px 8px 8px 0' }}>{v.label.replace(/\s+/g, ' ')}</td>
                        <td style={{ padding: 8, whiteSpace: 'nowrap' }}>{fourchette(e.neuf)}</td>
                        <td style={{ padding: 8, whiteSpace: 'nowrap', color: 'var(--teal)' }}>{fourchette(e.occasion)}</td>
                        <td style={{ padding: '8px 0 8px 8px', whiteSpace: 'nowrap' }}>{fourchette(e.mensuel)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

      <section id="faq" style={{ margin: '40px auto 0', maxWidth: 820, padding: 0 }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 14 }}>Questions fréquentes sur le budget</h2>
        <div className="faq-list">
          {FAQ_BUDGET.map((q) => (
            <details className="faq-item" key={q.question}>
              <summary>{q.question}</summary>
              <p>{q.reponse}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: 18, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
          Pour réduire la facture, parcourez le{' '}
          <Link href="/categorie/materiel" style={{ color: 'var(--teal)' }}>matériel d&apos;occasion</Link>, les{' '}
          <Link href="/categorie/cuves" style={{ color: 'var(--teal)' }}>aquariums d&apos;occasion</Link> et les{' '}
          <Link href="/dons" style={{ color: 'var(--teal)' }}>annonces à donner</Link> près de chez vous.
        </p>
      </section>
    </div>
  );
}
