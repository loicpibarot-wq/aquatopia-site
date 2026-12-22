import Image from 'next/image';
import Link from 'next/link';
import { buildSlug } from '@/lib/annonces';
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
  const visibles = annonces.slice(0, MAX_CARTES);
  const reste = n - visibles.length;
  const dons = annonces.filter((a) => a.is_don).length;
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
                <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)', textAlign: 'right' }}>{a.ville}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 20px' }}>
        <DownloadButton className="btn btn-primary">
          {reste > 0
            ? `Voir ${reste > 1 ? `les ${reste} autres annonces` : "l'autre annonce"} dans l'application`
            : "Contacter les vendeurs dans l'application"}
        </DownloadButton>
        {dons >= MIN_ANNONCES && (
          <Link href={`/dons/${slug}`} style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.92rem' }}>{nom} à donner →</Link>
        )}
        <Link href={categorie.href} style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.92rem' }}>{categorie.label} →</Link>
      </div>
    </section>
  );
}
