import Image from 'next/image';
import Link from 'next/link';
import { buildSlug, jourMois } from '@/lib/annonces';
import { MIN_ANNONCES, type AnnonceMarche } from '@/lib/marketplace-seo';
import { formatPrix } from '@/lib/format';
import DownloadButton from '@/components/DownloadButton';

const MAX_CARTES = 6;

// Annonces en ligne d'une espèce, affichées sur sa fiche (/especes/…).
// Au-delà de MAX_CARTES, le bouton de téléchargement prend le relais.
export default function AnnoncesEspece({ slug, nom, annonces, categorie }: {
  slug: string;
  nom: string;
  annonces: AnnonceMarche[];
  categorie: { href: string; label: string };
}) {
  if (annonces.length === 0) return null;
  const n = annonces.length;
  // S'il en reste d'autres, la dernière place de la grille devient une tuile « +N annonces »
  // avec un aperçu de leurs photos : plus engageant qu'un simple bouton sous la liste.
  const visibles = annonces.slice(0, n > MAX_CARTES ? MAX_CARTES - 1 : MAX_CARTES);
  const autres = annonces.slice(visibles.length);
  const reste = autres.length;
  const dons = annonces.filter((a) => a.is_don).length;
  const donsAutres = autres.filter((a) => a.is_don).length;
  const prixAutres = autres
    .filter((a) => !a.is_don && !a.is_echange && typeof a.prix === 'number' && a.prix > 0)
    .map((a) => a.prix as number);
  const apercus = autres.map((a) => a.photos?.[0]).filter(Boolean).slice(0, 4) as string[];
  const cheminAppli = `resultats?recherche=${encodeURIComponent(nom)}`;
  const details = [
    prixAutres.length > 0 && `dès ${formatPrix(Math.min(...prixAutres))}`,
    donsAutres > 0 && `${donsAutres} ${donsAutres > 1 ? 'dons' : 'don'}`,
  ].filter(Boolean).join(' · ');
  return (
    <section style={{ marginBottom: 48, padding: 0 }} aria-labelledby="annonces-espece">
      <h2 id="annonces-espece" style={{ fontSize: '1.2rem', margin: 0 }}>{nom} : annonces en cours</h2>
      <p style={{ margin: '8px 0 0', maxWidth: 760, color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
        {n > 1
          ? `${n} annonces de particuliers sont en ligne sur Aquatopia, vérifiées avant leur publication.`
          : 'Une annonce de particulier est en ligne sur Aquatopia, vérifiée avant sa publication.'}
      </p>
      <div className="annonce-grille-liens">
        {visibles.map((a) => (
          <Link key={a.id} href={`/annonce/${buildSlug(a)}`} className="annonce-card-mini">
            {a.photos?.[0] && <Image src={a.photos[0]} alt={`${a.titre} à ${a.ville}`} width={300} height={225} />}
            <div className="body">
              <h3 title={a.titre}>{a.titre}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="prix" style={{ flexShrink: 0 }}>{a.is_don ? 'Don' : a.is_echange ? 'Échange' : formatPrix(a.prix)}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)', textAlign: 'right' }}>{a.ville}{a.created_at && ` · ${jourMois(a.created_at)}`}</span>
              </div>
            </div>
          </Link>
        ))}
        {reste > 0 && (
          <DownloadButton className="annonce-tuile-plus" cheminAppli={cheminAppli}>
            <span className={`apercus apercus-${Math.min(apercus.length, 4)}`} aria-hidden="true">
              {apercus.map((src) => (
                <Image key={src} src={src} alt="" width={160} height={120} />
              ))}
            </span>
            <span className="contenu">
              <span className="nombre">+{reste}</span>
              <span className="libelle">{reste > 1 ? 'autres annonces' : 'autre annonce'} de {nom}</span>
              {details && <span className="details">{details}</span>}
              <span className="action">Les voir dans l&apos;appli →</span>
            </span>
          </DownloadButton>
        )}
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 20px' }}>
        {/* Avec la tuile « +N », ce bouton ferait doublon. */}
        {reste === 0 && (
          <DownloadButton className="btn btn-primary" cheminAppli={cheminAppli}>
            Contacter les vendeurs dans l&apos;application
          </DownloadButton>
        )}
        {dons >= MIN_ANNONCES && (
          <Link href={`/dons/${slug}`} style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.92rem' }}>{nom} à donner →</Link>
        )}
        <Link href={categorie.href} style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.92rem' }}>{categorie.label} →</Link>
      </div>
    </section>
  );
}
