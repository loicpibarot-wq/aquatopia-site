import Link from 'next/link';
import { chargerAnnoncesMarche, fourchettePrix, grouperVolumes } from '@/lib/marketplace-seo';
import { chargerAnnoncesLocales, grouperVilles } from '@/lib/lieux';
import { formatPrix } from '@/lib/format';

// Page « Aquariums d'occasion » : prix constatés et accès par volume et par ville,
// calculés sur les vraies annonces en ligne. Section secondaire : une erreur de
// lecture la masque, sans faire échouer la page.
export default async function OccasionVolumesPrix() {
  const [marche, locales] = await Promise.all([
    chargerAnnoncesMarche().catch(() => []),
    chargerAnnoncesLocales().catch(() => []),
  ]);
  const volumes = grouperVolumes(marche);
  const avecCuve = new Set(locales.filter((a) => a.categorie === 'Cuves').map((a) => a.villeSlug));
  const villes = grouperVilles(locales).filter((v) => avecCuve.has(v.slug)).slice(0, 12);
  if (volumes.length === 0 && villes.length === 0) return null;

  return (
    <section style={{ marginTop: 56, maxWidth: 760 }} aria-labelledby="prix-occasion">
      {volumes.length > 0 && (
        <>
          <h2 id="prix-occasion" style={{ fontSize: '1.2rem', marginBottom: 12 }}>Quel prix pour un aquarium d&apos;occasion ?</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
            Voici les prix demandés en ce moment par les particuliers sur Aquatopia. Ils varient surtout selon
            l&apos;état du bac et ce qui est inclus : meuble, filtre, éclairage, décor.
          </p>
          <ul style={{ margin: '12px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
            {volumes.map((p) => {
              const prix = fourchettePrix(p.annonces);
              return (
                <li key={p.slug}>
                  <Link href={`/aquarium-occasion/volume/${p.slug}`}>Aquarium {p.libelle} d&apos;occasion</Link>
                  {prix
                    ? ` : de ${formatPrix(prix.min)} à ${formatPrix(prix.max)}, prix médian ${formatPrix(prix.median)}`
                    : ` : ${p.annonces.length} annonces`}
                </li>
              );
            })}
          </ul>
        </>
      )}
      {villes.length > 0 && (
        <>
          <h2 style={{ fontSize: '1.2rem', margin: '32px 0 12px' }}>Aquariums d&apos;occasion près de chez vous</h2>
          <div className="subcat-row">
            {villes.map((v) => (
              <Link key={v.slug} href={`/aquarium-occasion/${v.slug}`} className="subcat-chip">{v.nom}</Link>
            ))}
            <Link href="/aquarium-occasion" className="subcat-chip">Toutes les villes</Link>
          </div>
        </>
      )}
    </section>
  );
}
