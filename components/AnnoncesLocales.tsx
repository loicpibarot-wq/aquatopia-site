import Image from 'next/image';
import Link from 'next/link';
import { buildSlug } from '@/lib/annonces';
import type { AnnonceLocale } from '@/lib/lieux';
import VoirPlusAnnonces from '@/components/VoirPlusAnnonces';
import { formatPrix } from '@/lib/format';

const PAR_PAGE = 24;

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

export default function AnnoncesLocales({ annonces }: { annonces: AnnonceLocale[] }) {
  const visibles = annonces.slice(0, PAR_PAGE);
  return (
    <>
      <div className="annonce-grille-liens">
        {visibles.map((a) => (
          <Link key={a.id} href={`/annonce/${buildSlug(a)}`} className="annonce-card-mini">
            {a.photos?.[0] && <Image src={a.photos[0]} alt={`${a.titre} à ${a.ville}`} width={300} height={225} />}
            <div className="body">
              <h4 title={a.titre}>{a.titre}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="prix">{a.is_don ? 'Don' : a.is_echange ? 'Échange' : formatPrix(a.prix)}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)', flexShrink: 0 }}>{a.ville} · {formatDate(a.created_at)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <VoirPlusAnnonces />
    </>
  );
}
