'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ASSISTANTS } from '@/lib/assistants';
import {
  type Milieu, type OptionAssistant, type QuestionAssistant, type Reponses,
  VOLUMES_REPERES, VOLUME_DEFAUT, milieuDe, nombre,
} from '@/lib/assistants/types';

// Assistant des fiches matériel : une question à la fois, puis la recommandation.
// La configuration de chaque fiche est dans lib/assistants/<slug>.ts.

// --- Question du volume : un curseur qui fait grandir le bac à l'écran ---

const BORNES: Record<Milieu, [number, number]> = { douce: [10, 600], mer: [20, 1000], bassin: [300, 30000] };

function versVolume(milieu: Milieu, pos: number) {
  const [min, max] = BORNES[milieu];
  const v = min * Math.pow(max / min, pos / 100);
  return v < 100 ? Math.round(v / 5) * 5 : v < 1000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100;
}
function versPosition(milieu: Milieu, volume: number) {
  const [min, max] = BORNES[milieu];
  const v = Math.min(max, Math.max(min, volume));
  return (Math.log(v / min) / Math.log(max / min)) * 100;
}
function equivalence(milieu: Milieu, volume: number) {
  if (milieu === 'bassin') {
    const b = Math.max(1, Math.round(volume / 150));
    return `environ ${nombre(b)} baignoire${b > 1 ? 's' : ''}`;
  }
  const s = Math.max(1, Math.round(volume / 10));
  return `environ ${nombre(s)} seau${s > 1 ? 'x' : ''} de 10 litres`;
}
function taille(milieu: Milieu, volume: number) {
  if (milieu === 'bassin') return volume < 2000 ? 'Petit bassin' : volume < 8000 ? 'Bassin moyen' : 'Grand bassin';
  return volume < 40 ? 'Nano' : volume < 100 ? 'Petit bac' : volume < 250 ? 'Bac moyen' : 'Grand bac';
}

const COULEURS: Record<Milieu, { eau: [string, string]; poisson: string[] }> = {
  douce: { eau: ['#5FC4E8', '#1F7FAF'], poisson: ['#FF8A3D', '#FFD23F', '#E8485F', '#7EE0FF'] },
  mer: { eau: ['#4FA3F7', '#16408F'], poisson: ['#FF7A1A', '#FFE14D', '#B06CFF', '#3DE0C8'] },
  bassin: { eau: ['#4BB3C8', '#17607A'], poisson: ['#FF6B3D', '#FFFFFF', '#FFB13D', '#FF6B3D'] },
};

function Poisson({ x, y, couleur, echelle, sens, delai }: { x: number; y: number; couleur: string; echelle: number; sens: 1 | -1; delai: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle * sens} ${echelle})`}>
      <g className="assistant-poisson" style={{ animationDelay: `${delai}s` }}>
        <path d="M-9 0 C -4 -6, 6 -6, 9 0 C 6 6, -4 6, -9 0 Z" fill={couleur} />
        <path d="M-8 0 L -15 -5 L -15 5 Z" fill={couleur} />
        <circle cx="5" cy="-1.5" r="1.3" fill="#0B1F2A" />
      </g>
    </g>
  );
}

function Visuel({ milieu, volume }: { milieu: Milieu; volume: number }) {
  const t = versPosition(milieu, volume) / 100;
  const c = COULEURS[milieu];
  const nbPoissons = Math.min(12, Math.max(1, Math.round(1 + t * 11)));
  const id = `eau-${milieu}`;

  if (milieu === 'bassin') {
    const rx = 50 + 105 * t;
    const ry = 18 + 38 * t;
    const cx = 160, cy = 92;
    return (
      <svg viewBox="0 0 320 160" className="assistant-visuel" aria-hidden="true">
        <defs>
          <radialGradient id={id} cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor={c.eau[0]} />
            <stop offset="100%" stopColor={c.eau[1]} />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="320" height="160" rx="14" fill="#2E6B3A" />
        <ellipse cx={cx} cy={cy} rx={rx + 8} ry={ry + 6} fill="#A8A08A" />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
        <ellipse cx={cx - rx * 0.55} cy={cy - ry * 0.35} rx={7} ry={4} fill="#62C46B" />
        <ellipse cx={cx + rx * 0.6} cy={cy + ry * 0.3} rx={8} ry={4.5} fill="#62C46B" />
        {Array.from({ length: nbPoissons }, (_, i) => {
          const a = (i * 137.5 * Math.PI) / 180;
          const r = 0.25 + ((i * 0.37) % 0.55);
          return (
            <Poisson key={i} x={cx + Math.cos(a) * rx * r} y={cy + Math.sin(a) * ry * r} couleur={c.poisson[i % 4]}
              echelle={0.9} sens={i % 2 ? 1 : -1} delai={i * 0.3} />
          );
        })}
      </svg>
    );
  }

  const w = 110 + 190 * t;
  const h = 55 + 80 * t;
  const x = 160 - w / 2;
  const y = 150 - h;
  return (
    <svg viewBox="0 0 320 160" className="assistant-visuel" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.eau[0]} />
          <stop offset="100%" stopColor={c.eau[1]} />
        </linearGradient>
      </defs>
      <rect x={x} y={y + 8} width={w} height={h - 8} rx="4" fill={`url(#${id})`} />
      <rect x={x} y={y + h - 12} width={w} height="12" rx="3" fill={milieu === 'mer' ? '#F1E3C2' : '#E3CFA0'} />
      {milieu === 'douce'
        ? [0.12, 0.2, 0.8, 0.88].map((p, i) => (
            <path key={i} d={`M ${x + w * p} ${y + h - 10} q ${i % 2 ? 6 : -6} ${-h * 0.3} 0 ${-h * 0.55}`} stroke="#5BD67A" strokeWidth="3" fill="none" strokeLinecap="round" />
          ))
        : (
          <>
            <path d={`M ${x + w * 0.05} ${y + h - 10} L ${x + w * 0.2} ${y + h * 0.55} L ${x + w * 0.38} ${y + h - 10} Z`} fill="#8C7E76" />
            <path d={`M ${x + w * 0.6} ${y + h - 10} L ${x + w * 0.78} ${y + h * 0.6} L ${x + w * 0.95} ${y + h - 10} Z`} fill="#8C7E76" />
            <circle cx={x + w * 0.2} cy={y + h * 0.55} r="4" fill="#FF7FB5" />
            <circle cx={x + w * 0.78} cy={y + h * 0.6} r="4" fill="#FFB13D" />
          </>
        )}
      <rect x={x} y={y} width={w} height={h} rx="5" fill="none" stroke="#CFE9F2" strokeOpacity="0.8" strokeWidth="2.5" />
      {Array.from({ length: nbPoissons }, (_, i) => {
        const px = x + w * (0.18 + ((i * 0.61) % 0.64));
        const py = y + 18 + (h - 40) * ((i * 0.43) % 1);
        return (
          <Poisson key={i} x={px} y={py} couleur={c.poisson[i % 4]} echelle={0.7 + t * 0.3} sens={i % 2 ? 1 : -1} delai={i * 0.25} />
        );
      })}
    </svg>
  );
}

function ChoixVolume({ milieu, volume, onChange, onValider }: { milieu: Milieu; volume: number; onChange: (v: number) => void; onValider: () => void }) {
  return (
    <div className={`assistant-volume-ludique milieu-${milieu}`}>
      <Visuel milieu={milieu} volume={volume} />
      <p className="assistant-litres">
        <strong>{nombre(volume)} L</strong>
        <span>{taille(milieu, volume)} · {equivalence(milieu, volume)}</span>
      </p>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={versPosition(milieu, volume)}
        onChange={(e) => onChange(versVolume(milieu, Number(e.target.value)))}
        aria-label="Volume en litres"
        aria-valuetext={`${nombre(volume)} litres`}
        className="assistant-curseur"
      />
      <div className="assistant-choix assistant-reperes">
        {VOLUMES_REPERES[milieu].map((v) => (
          <button key={v} type="button" className={volume === v ? 'actif' : ''} onClick={() => onChange(v)}>{nombre(v)} L</button>
        ))}
      </div>
      <button type="button" className="btn btn-primary assistant-valider" onClick={onValider}>C&apos;est mon volume →</button>
    </div>
  );
}


const texte = (v: string | ((r: Reponses) => string), r: Reponses) => (typeof v === 'function' ? v(r) : v);
const optionsDe = (q: QuestionAssistant, r: Reponses): OptionAssistant[] =>
  q.type === 'volume' ? [] : typeof q.options === 'function' ? q.options(r) : q.options;
const milieuVolume = (q: QuestionAssistant, r: Reponses): Milieu =>
  q.type === 'volume' && q.milieu ? q.milieu(r) : milieuDe(r);

export default function AssistantMateriel({ slug }: { slug: string }) {
  const assistant = ASSISTANTS[slug];
  const [reponses, setReponses] = useState<Reponses>({});
  const [etape, setEtape] = useState(0);

  // Questions visibles selon les réponses déjà données.
  const visibles = useMemo(
    () => (assistant ? assistant.questions.filter((q) => !q.si || q.si(reponses)) : []),
    [assistant, reponses],
  );
  if (!assistant) return null;

  const fini = etape >= visibles.length;
  const q = visibles[Math.min(etape, visibles.length - 1)];

  const repondre = (id: string, valeur: string | number) => {
    // Une réponse change la suite : on efface les réponses des questions suivantes.
    const index = assistant.questions.findIndex((x) => x.id === id);
    const suite = Object.fromEntries(
      Object.entries(reponses).filter(([cle]) => {
        const i = assistant.questions.findIndex((x) => x.id === cle);
        return i === -1 ? false : i < index;
      }),
    );
    setReponses({ ...suite, [id]: valeur });
    setEtape(etape + 1);
  };

  const volumeCourant = (question: QuestionAssistant) =>
    typeof reponses[question.id] === 'number' ? (reponses[question.id] as number) : VOLUME_DEFAUT[milieuVolume(question, reponses)];

  const reco = fini ? assistant.recommandation(reponses) : null;
  const resume = visibles
    .map((question) => {
      const v = reponses[question.id];
      if (question.type === 'volume') return typeof v === 'number' ? `${nombre(v)} L` : null;
      return optionsDe(question, reponses).find((o) => o.id === v)?.label ?? null;
    })
    .filter(Boolean)
    .join(' · ');
  const caseVisible = assistant.caseACocher && (!assistant.caseACocher.si || assistant.caseACocher.si(reponses));

  return (
    <section className="assistant-materiel" aria-labelledby="assistant-titre">
      <div className="assistant-tete">
        <h2 id="assistant-titre">{assistant.titre}</h2>
        {!fini && <span className="assistant-progression">{etape + 1} / {visibles.length}</span>}
      </div>

      {!fini && q ? (
        <div className={`assistant-question${q.type === 'cartes' ? '' : ' centree'}`}>
          <p className="assistant-libelle">{texte(q.libelle, reponses)}</p>
          {q.type === 'volume' ? (
            <ChoixVolume
              milieu={milieuVolume(q, reponses)}
              volume={volumeCourant(q)}
              onChange={(v) => setReponses({ ...reponses, [q.id]: v })}
              onValider={() => repondre(q.id, volumeCourant(q))}
            />
          ) : q.type === 'cartes' ? (
            <div className="assistant-cartes">
              {optionsDe(q, reponses).map((o) => (
                <button key={o.id} type="button" className={`assistant-carte${o.couleur ? ` milieu-${o.couleur}` : ''}`} onClick={() => repondre(q.id, o.id)}>
                  {o.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={o.image} alt="" loading="lazy" width={300} height={190} />
                  ) : null}
                  <span>{o.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="assistant-choix">
              {optionsDe(q, reponses).map((o) => (
                <button key={o.id} type="button" onClick={() => repondre(q.id, o.id)}>{o.label}</button>
              ))}
            </div>
          )}
          {etape > 0 && (
            <button type="button" className="assistant-retour" onClick={() => setEtape(etape - 1)}>← Retour</button>
          )}
        </div>
      ) : reco ? (
        <div className="assistant-resultat" aria-live="polite">
          {resume && <p className="assistant-resume">{resume}</p>}
          <span className={`assistant-badge ${reco.verdict}`}>{reco.verdictTexte}</span>
          <p className="assistant-reco"><strong>{reco.titre}</strong></p>
          {reco.chiffre && (
            <p className="assistant-debit">{reco.chiffre.label} : <strong>{reco.chiffre.valeur}</strong></p>
          )}
          <ul>
            {reco.conseils.map((c) => <li key={c}>{c}</li>)}
          </ul>
          {caseVisible && assistant.caseACocher && (
            <label className="assistant-case">
              <input
                type="checkbox"
                checked={reponses[assistant.caseACocher.id] === true}
                onChange={(e) => setReponses({ ...reponses, [assistant.caseACocher!.id]: e.target.checked })}
              />
              {assistant.caseACocher.label}
            </label>
          )}
          <div className="assistant-actions">
            <button type="button" className="assistant-retour" onClick={() => { setReponses({}); setEtape(0); }}>Recommencer</button>
            <Link href="/categorie/materiel" className="assistant-lien">Voir le matériel d&apos;occasion →</Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}
