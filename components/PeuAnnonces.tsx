import Link from 'next/link';
import AnnoncesLocales from '@/components/AnnoncesLocales';
import type { AnnonceLocale } from '@/lib/lieux';

// Page d'attente d'un lieu, d'un volume ou d'une espèce qui n'a pas (ou plus)
// assez d'annonces. Elle répond normalement (200) mais en « noindex » : avec
// notFound(), Next.js garde le statut 404 en cache, et la page restait
// « introuvable » pour Google même après le retour des annonces.
export default function PeuAnnonces({ titre, annonces, liens }: {
  titre: string;
  annonces: AnnonceLocale[];
  liens: { href: string; label: string }[];
}) {
  return (
    <div className="wrap annonce-wrap">
      <div className="section-head" style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>{titre}</h1>
        <p style={{ marginTop: 14 }}>
          {annonces.length > 0
            ? "Il y a peu d'annonces ici pour le moment. De nouvelles annonces arrivent chaque jour : revenez bientôt, ou élargissez votre recherche."
            : "Il n'y a pas d'annonce ici pour le moment. De nouvelles annonces arrivent chaque jour : revenez bientôt, ou élargissez votre recherche."}
        </p>
      </div>
      {annonces.length > 0 && <AnnoncesLocales annonces={annonces} />}
      <ul style={{ margin: '28px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
        {liens.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
      </ul>
    </div>
  );
}
