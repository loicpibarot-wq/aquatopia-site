import carte from '@/lib/carte-pays.json';
import type { OrigineEspece } from '@/lib/origines-especes';

// Carte du monde de l'aire d'origine d'une espèce. Le fond (public/carte-monde.svg,
// Natural Earth, domaine public) est commun à toutes les fiches et mis en cache
// par le navigateur ; seuls les pays d'origine sont dessinés dans la page.
// Fichiers générés par un script à partir de world-atlas (countries-110m).

type Pays = { nom: string; d: string; c: number[]; b: number[] };
const PAYS = carte.pays as Record<string, Pays>;

export default function CarteOrigine({ origine }: { origine: OrigineEspece }) {
  const zones = origine.pays.map((id) => PAYS[id]).filter(Boolean);
  if (zones.length === 0 && !origine.repere) return null;
  // Repère au cœur de l'aire (sans lui, une petite région se perd sur la
  // carte) : point fourni, sinon moyenne des centres des pays.
  const [cx, cy] = origine.repere ?? [
    zones.reduce((s, p) => s + p.c[0], 0) / zones.length,
    zones.reduce((s, p) => s + p.c[1], 0) / zones.length,
  ];

  // Encart zoomé sur l'aire d'origine (carré, avec une marge) : à côté de la
  // carte sur grand écran, en dessous sur téléphone.
  const x0 = Math.min(cx, ...zones.map((p) => p.b[0]));
  const y0 = Math.min(cy, ...zones.map((p) => p.b[1]));
  const x1 = Math.max(cx, ...zones.map((p) => p.b[2]));
  const y1 = Math.max(cy, ...zones.map((p) => p.b[3]));
  const cote = Math.max(x1 - x0, y1 - y0, 24) * 1.9;
  const zx = (x0 + x1) / 2 - cote / 2;
  const zy = (y0 + y1) / 2 - cote / 2;

  return (
    <section className="carte-origine" aria-labelledby="origine-titre">
      <h2 id="origine-titre">D’où vient cette espèce ?</h2>
      <div className="carte-origine-grille">
      <div className="carte-origine-cadre">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/carte-monde.svg" alt="" aria-hidden="true" width={carte.largeur} height={carte.hauteur} />
        <svg
          viewBox={`0 0 ${carte.largeur} ${carte.hauteur}`}
          role="img"
          aria-label={`Carte du monde : aire d'origine naturelle, ${origine.texte}`}
        >
          {zones.map((p) => (
            <path key={p.nom} d={p.d} className="carte-origine-pays" />
          ))}
          <circle cx={cx} cy={cy} r={34} className="carte-origine-onde" />
          <circle cx={cx} cy={cy} r={34} className="carte-origine-anneau" />
        </svg>
      </div>
        <div className="carte-origine-zoom" aria-hidden="true">
          <svg viewBox={`${zx} ${zy} ${cote} ${cote}`}>
            <image href="/carte-monde.svg" x={0} y={0} width={carte.largeur} height={carte.hauteur} />
            {zones.map((p) => (
              <path key={p.nom} d={p.d} className="carte-origine-pays" style={{ strokeWidth: cote / 300 }} />
            ))}
            <circle cx={cx} cy={cy} r={cote / 30} className="carte-origine-point" />
          </svg>
          <span>Zoom</span>
        </div>
      </div>
      <p className="carte-origine-texte">
        <strong>Origine naturelle : </strong>
        {origine.texte}
      </p>
      <p className="carte-origine-milieu">
        <strong>Dans la nature : </strong>
        {origine.milieu}
      </p>
      <p className="carte-origine-source">Source : {origine.source}. Les pays où l’espèce a seulement été introduite ne sont pas indiqués.</p>
    </section>
  );
}
