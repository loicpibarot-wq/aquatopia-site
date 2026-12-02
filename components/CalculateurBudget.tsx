'use client';

import { useState } from 'react';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import { suivre } from '@/lib/analytics';
import { formatNombre } from '@/lib/format';
import { TYPES_BAC, VOLUMES_BAC, type Budget, type TypeBac, type VolumeBac } from '@/lib/configurateur';
import { GAMMES, estimerBudget } from '@/lib/budget-aquarium';

// Calculateur de la page /budget-aquarium : type de bac + volume + gamme → prix neuf,
// prix d'occasion et coût mensuel. Tout se calcule dans le navigateur, sans envoi de données.
const fourchette = ([min, max]: [number, number]) => `${formatNombre(min)} – ${formatNombre(max)} €`;

function Pastille({ actif, onClick, children }: { actif: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={actif} className={`budget-choix${actif ? ' actif' : ''}`}>
      {children}
    </button>
  );
}

export default function CalculateurBudget() {
  const [typeBac, setTypeBac] = useState<TypeBac>('douce-plante');
  const [volume, setVolume] = useState<VolumeBac>('moyen');
  const [gamme, setGamme] = useState<Budget>('moyen');
  const e = estimerBudget(typeBac, volume, gamme);

  const choisir = <T,>(set: (v: T) => void, v: T, champ: string) => {
    set(v);
    suivre('budget_calcul', { champ, valeur: String(v) });
  };

  return (
    <div className="budget-carte">
      <style>{`
        .budget-carte { border: 1px solid var(--border); border-radius: var(--radius-m); background: var(--bg-2); padding: 20px; }
        .budget-question { font-size: 0.95rem; font-weight: 600; margin: 0 0 10px; color: var(--text); }
        .budget-groupe { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 20px; }
        .budget-groupe.trois { grid-template-columns: repeat(3, 1fr); }
        .budget-choix {
          padding: 10px 12px; border-radius: 12px; min-height: 48px; border: 1px solid var(--border); background: var(--bg-3, transparent);
          color: var(--text); font-size: 0.88rem; cursor: pointer; text-align: center; line-height: 1.3; width: 100%; font-family: inherit;
        }
        .budget-choix.actif { border-color: var(--teal); background: rgba(47,217,190,0.1); box-shadow: 0 0 0 1px var(--teal); }
        .budget-choix small { display: block; font-size: 0.74rem; color: var(--text-muted); }
        .budget-resultat { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--border); border-radius: var(--radius-m); overflow: hidden; margin-top: 4px; }
        .budget-col { padding: 14px 16px; }
        .budget-col + .budget-col { border-left: 1px solid var(--border); }
        .budget-col.occasion { background: rgba(47,217,190,0.06); }
        .budget-etiquette { font-family: var(--font-plex-mono), monospace; font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-faint); margin-bottom: 4px; }
        .budget-col.occasion .budget-etiquette { color: var(--teal); }
        .budget-montant { font-family: var(--font-fredoka), sans-serif; font-size: 1.2rem; font-weight: 600; color: var(--text); white-space: nowrap; }
        .budget-col.occasion .budget-montant { color: var(--teal); }
        .budget-note { font-size: 0.78rem; color: var(--text-muted); margin-top: 2px; }
        .budget-lignes { margin: 18px 0 0; padding: 0; list-style: none; font-size: 0.88rem; }
        .budget-lignes li { padding: 8px 0; border-top: 1px solid var(--border); color: var(--text-muted); }
        .budget-lignes strong { color: var(--text); font-weight: 600; }
        @media (max-width: 600px) {
          .budget-carte { padding: 16px; }
          .budget-groupe { grid-template-columns: 1fr 1fr; }
          .budget-groupe.trois { grid-template-columns: 1fr; }
          .budget-resultat { grid-template-columns: 1fr; }
          .budget-col + .budget-col { border-left: 0; border-top: 1px solid var(--border); }
        }
      `}</style>

      <p className="budget-question">1. Quel type d&apos;aquarium ?</p>
      <div className="budget-groupe">
        {TYPES_BAC.map((t) => (
          <Pastille key={t.id} actif={typeBac === t.id} onClick={() => choisir(setTypeBac, t.id, 'type')}>
            {t.label}
          </Pastille>
        ))}
      </div>

      <p className="budget-question">2. Quel volume ?</p>
      <div className="budget-groupe">
        {VOLUMES_BAC[typeBac].map((v) => (
          <Pastille key={v.id} actif={volume === v.id} onClick={() => choisir(setVolume, v.id, 'volume')}>
            {v.label.replace(/\s+/g, ' ')}
          </Pastille>
        ))}
      </div>

      <p className="budget-question">3. Quelle gamme de matériel ?</p>
      <div className="budget-groupe trois">
        {GAMMES.map((g) => (
          <Pastille key={g.id} actif={gamme === g.id} onClick={() => choisir(setGamme, g.id, 'gamme')}>
            {g.label}
            <small>{g.desc}</small>
          </Pastille>
        ))}
      </div>

      <div className="budget-resultat" aria-live="polite">
        <div className="budget-col">
          <div className="budget-etiquette">Matériel neuf</div>
          <div className="budget-montant">{fourchette(e.neuf)}</div>
          <div className="budget-note">hors animaux et plantes</div>
        </div>
        <div className="budget-col occasion">
          <div className="budget-etiquette">En occasion</div>
          <div className="budget-montant">{fourchette(e.occasion)}</div>
          <div className="budget-note">entre particuliers, selon les annonces</div>
        </div>
        <div className="budget-col">
          <div className="budget-etiquette">Chaque mois</div>
          <div className="budget-montant">{fourchette(e.mensuel)}</div>
          <div className="budget-note">électricité, nourriture, entretien</div>
        </div>
      </div>

      <ul className="budget-lignes">
        {e.lignes.map((l) => (
          <li key={l.categorie}>
            <strong>{l.categorie} :</strong> {l.item}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
        <Link href={typeBac === 'bassin' ? '/categorie/materiel' : '/categorie/cuves'} className="btn btn-primary">
          {typeBac === 'bassin' ? 'Voir le matériel d’occasion' : 'Voir les aquariums d’occasion'}
        </Link>
        <DownloadButton className="btn btn-ghost">Télécharger l&apos;application</DownloadButton>
      </div>
      <p style={{ margin: '12px 0 0', fontSize: '0.78rem', color: 'var(--text-faint)' }}>
        Estimations indicatives, à partir des prix constatés en magasin et sur les annonces. Les prix réels varient selon les marques et les vendeurs.
      </p>
    </div>
  );
}
