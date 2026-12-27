import { jsonLdSur } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ESPECES_PUBLIEES, estPoisson, type CategorieEspece } from '@/lib/especes';
import { COMPORTEMENT_NIVEAUX, comportementEspece } from '@/lib/especes-comportement';
import { nomsIdentiques } from '@/lib/especes-seo';
import { breadcrumbJsonLd } from '@/lib/breadcrumb';
import CarteEspeceLiee from '@/components/CarteEspeceLiee';
import Icone from '@/components/Icone';
import type { IconeNom } from '@/lib/icones';

const SITE_URL = 'https://aquatopia.fr';
const TITRE = "Poissons d'aquarium spectaculaires : comportements à observer";
const DESCRIPTION =
  "Combattant, poisson-clown, hippocampe, gobie crevette : les poissons d'eau douce, d'eau de mer et de bassin dont le comportement est le plus passionnant à observer.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: '/poissons-spectaculaires' },
  openGraph: {
    title: `${TITRE} | Aquatopia`,
    description: DESCRIPTION,
    url: '/poissons-spectaculaires',
    type: 'website',
    images: ['/og-image.jpg'],
    siteName: 'Aquatopia',
    locale: 'fr_FR',
  },
};

const MILIEUX: { cle: string; titre: string; icone: IconeNom; categories: CategorieEspece[] }[] = [
  { cle: 'eau-douce', titre: 'Poissons d’eau douce', icone: 'poisson', categories: ['Eau Douce'] },
  { cle: 'eau-de-mer', titre: 'Poissons d’eau de mer', icone: 'poisson-symbole', categories: ['Poissons marins'] },
  { cle: 'bassin', titre: 'Poissons de bassin', icone: 'arbre', categories: ['Bassin'] },
];

// Premier fragment de phrase du texte de comportement, pour la carte.
function extrait(texte: string): string {
  const m = texte.match(/^.+?[.!?](\s|$)/);
  const p = (m ? m[0] : texte).trim();
  return p.length <= 170 ? p : `${p.slice(0, 167).replace(/\s+\S*$/, '')}…`;
}

const enumeration = (items: string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`;

export default function PoissonsSpectaculairesPage() {
  // Seules les espèces librement détenables par un particulier sont mises en avant :
  // pas d'espèce interdite ni soumise à autorisation.
  const poissons = ESPECES_PUBLIEES.flatMap((e) => {
    const c = comportementEspece(e.slug);
    if (!c || c.niveau < 4 || !estPoisson(e)) return [];
    if (e.statutLegal === 'interdite' || e.statutLegal === 'autorisation_requise') return [];
    return [{ espece: e, comportement: c }];
  }).sort((a, b) => a.espece.nomCommun.localeCompare(b.espece.nomCommun, 'fr'));

  const niveaux = [5, 4] as const;
  const sections = niveaux.map((niveau) => ({
    niveau,
    libelle: COMPORTEMENT_NIVEAUX[niveau].libelle,
    milieux: MILIEUX.map((m) => ({
      ...m,
      poissons: poissons.filter((p) => p.comportement.niveau === niveau && m.categories.includes(p.espece.categorie)),
    })).filter((m) => m.poissons.length > 0),
    total: poissons.filter((p) => p.comportement.niveau === niveau).length,
  }));

  const spectaculaires = poissons.filter((p) => p.comportement.niveau === 5).map((p) => p.espece.nomCommun);

  const faq = [
    {
      question: "Quels poissons d'aquarium ont le comportement le plus spectaculaire ?",
      reponse: `Les poissons notés 5 sur 5 pour l'intérêt de leur comportement sont : ${enumeration(spectaculaires)}.`,
    },
    {
      question: "Comment est noté l'intérêt du comportement d'un poisson ?",
      reponse:
        "La note va de 1 (très discret) à 5 (spectaculaire). Elle reflète ce qu'on voit réellement en aquarium : parade, nage particulière, association avec un autre animal, soins aux œufs. Chaque description est rédigée d'après des sources publiques d'aquariophilie et de zoologie, et la note est un jugement éditorial d'Aquatopia.",
    },
  ];

  const jsonLdListe = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITRE,
    description: DESCRIPTION,
    url: `${SITE_URL}/poissons-spectaculaires`,
    inLanguage: 'fr-FR',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: poissons.length,
      itemListElement: poissons.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/especes/${p.espece.slug}`,
        name: p.espece.nomCommun,
      })),
    },
  };
  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.reponse },
    })),
  };

  const fil = [
    { name: 'Accueil', url: '/' },
    { name: 'Espèces', url: '/especes' },
    { name: 'Poissons spectaculaires' },
  ];

  return (
    <div className="wrap annonce-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLdListe) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(jsonLdFaq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSur(breadcrumbJsonLd(fil)) }} />

      <div className="breadcrumb">
        <Link href="/">Accueil</Link> · <Link href="/especes">Espèces</Link> · Poissons spectaculaires
      </div>

      <div className="section-head" style={{ marginBottom: 12 }}>
        <span className="eyebrow">Comportement</span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginTop: 14 }}>{TITRE}</h1>
        <p className="esp-intro">
          Parades, nids d&apos;écume, jets d&apos;eau pour chasser, associations avec un autre animal&nbsp;: voici les poissons dont le comportement est noté{' '}
          <b>spectaculaire</b> ou <b>très agréable à observer</b>, et ce qu&apos;on y voit vraiment.
        </p>
      </div>

      {sections.map((s) => (
        <section key={s.niveau} className="ps-niveau" aria-labelledby={`niveau-${s.niveau}`}>
          <div className="ps-niveau-tete">
            <h2 id={`niveau-${s.niveau}`}>
              {s.niveau === 5 ? 'Les plus spectaculaires' : 'Très agréables à observer'}{' '}
              <span className="ps-niveau-nb">({s.total})</span>
            </h2>
            <p>Note {s.niveau} sur 5 : {s.libelle.toLowerCase()}</p>
          </div>
          {/* Une rubrique dépliable par milieu (même présentation que la page Espèces).
              Les fiches restent dans la page, visibles par Google, même rubrique fermée. */}
          <div className="esp-rubriques ps-rubriques">
            {s.milieux.map((m) => (
              <details key={m.cle} className="esp-rubrique">
                <summary>
                  <span className="esp-rubrique-icone"><Icone nom={m.icone} size={22} /></span>
                  <h3>{m.titre}</h3>
                  <span className="esp-rubrique-nb">{m.poissons.length}</span>
                  <span className="esp-rubrique-chevron" aria-hidden="true" />
                </summary>
                <div className="guide-grid" style={{ gap: 14 }}>
                  {m.poissons.map(({ espece, comportement }) => (
                    <CarteEspeceLiee
                      key={espece.slug}
                      slug={espece.slug}
                      nomCommun={espece.nomCommun}
                      categorie={espece.categorie}
                      nomScientifique={nomsIdentiques(espece.nomCommun, espece.nomScientifique) ? undefined : espece.nomScientifique}
                      extrait={extrait(comportement.description)}
                    />
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}

      <section className="ps-faq" aria-labelledby="faq-spectaculaires">
        <h2 id="faq-spectaculaires">Questions fréquentes</h2>
        {/* Réponses dans le HTML (FAQ structurée), repliées pour alléger la page. */}
        {faq.map((q) => (
          <details key={q.question} className="ps-faq-item">
            <summary>
              <h3>{q.question}</h3>
              <span className="esp-rubrique-chevron" aria-hidden="true" />
            </summary>
            <p>{q.reponse}</p>
          </details>
        ))}
        <div className="ps-cta">
          <p>Envie de les voir chez vous ? Vérifiez qu&apos;ils cohabitent dans le même bac.</p>
          <Link href="/simulateur" className="btn btn-primary">Composer mon aquarium</Link>
        </div>
      </section>
    </div>
  );
}
