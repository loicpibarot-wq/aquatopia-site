'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import DownloadButton from '@/components/DownloadButton';
import Link from 'next/link';
import { suivre, sourceVisite } from '@/lib/analytics';
import Icone, { IconePastille } from '@/components/Icone';
import { ArrowRight, RotateCcw } from 'lucide-react';
import type { IconeNom } from '@/lib/icones';
import { formatNombre } from '@/lib/format';
import {
  type Niveau, type TypeBac, type VolumeChoix, type Budget, type TempsEntretien,
  type EspeceLight, type EspeceReco, type ResultatRecommandation,
  NIVEAUX, TYPES_BAC, VOLUMES_BAC, BUDGETS, STYLES, TEMPS_ENTRETIEN,
  recommander,
} from '@/lib/configurateur';

interface Props {
  pool: EspeceLight[];
  annoncesArrondi?: string | null;
}

const CLE_SESSION = 'aquatopia_configurateur_v1';
// Parties dépliées de la page de résultats (Équipement, Conseils, Espèces, Setups).
const CLE_SECTIONS = 'aquatopia_configurateur_sections_v1';
// Position de défilement au moment où l'on ouvre une fiche espèce : au retour,
// on revient exactement là où l'on avait cliqué.
const CLE_SCROLL = 'aquatopia_configurateur_scroll_v1';
// Slug de la fiche ouverte depuis le simulateur : la fiche affiche alors « Simulateur » en retour.
const CLE_ORIGINE = 'aquatopia_simulateur_origine_v1';

type Etape = 1 | 2 | 3 | 4 | 5 | 6 | 'resultats';

interface WizardState {
  etape:       Etape;
  niveau:      Niveau | null;
  typeBac:     TypeBac | null;
  volume:      VolumeChoix | null;
  budget:      Budget | null;
  style:       string | null;
  temps:       TempsEntretien | null;
  resultats:   ResultatRecommandation | null;
}

interface AnnonceReco {
  slug:  string;
  titre: string;
  ville: string | null;
  prix:  number | null;
  is_don: boolean;
  is_echange: boolean;
  photo: string | null;
  nom_scientifique: string | null;
}

interface AnnoncesInfo {
  counts:   Record<string, number>;
  annonces: AnnonceReco[];
  total:    number;
}

const ETAPES_LABEL = ['Niveau', 'Type de bac', 'Volume', 'Budget', 'Style', 'Entretien'];

// ─── Badge de catégorie ────────────────────────────────────────────────────────
function BadgeCategorie({ cat }: { cat: string }) {
  const map: Record<string, string> = {
    'Eau Douce':                      '#173A57',
    'Plantes':                        '#1E5C43',
    'Crustacés / Invertébrés eau douce': '#173A57',
    'Mollusques eau douce':           '#173A57',
    'Poissons marins':                '#193050',
    'Coraux et anémones':             '#2a2010',
    'Invertébrés marins':             '#193050',
    'Macroalgues marines':            '#1E5C43',
    'Bassin':                         '#1E5C43',
  };
  const bg = map[cat] ?? '#173A57';
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 9px',
      borderRadius: 20,
      fontSize: '0.72rem',
      fontFamily: "var(--font-plex-mono), monospace",
      letterSpacing: '0.06em',
      background: bg,
      color: 'var(--text-muted)',
    }}>
      {cat}
    </span>
  );
}

// ─── Barre de progression ──────────────────────────────────────────────────────
function BarreProgression({ etape, onAller }: { etape: Etape; onAller: (n: Etape) => void }) {
  const courante = etape === 'resultats' ? ETAPES_LABEL.length : (etape as number);
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
        {ETAPES_LABEL.map((label, i) => {
          const num = i + 1;
          const active = num === courante;
          const done   = num < courante || etape === 'resultats';
          return (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: i < ETAPES_LABEL.length - 1 ? '1' : undefined }}>
              {/* Une étape déjà remplie est cliquable : on y revient sans perdre les réponses. */}
              <button
                type="button"
                aria-disabled={!done}
                tabIndex={done ? 0 : -1}
                onClick={done ? () => onAller(num as Etape) : undefined}
                aria-label={done ? `Revenir à l'étape ${num} : ${label}` : `Étape ${num} : ${label}`}
                aria-current={active ? 'step' : undefined}
                title={done ? `Revenir à l'étape ${num} : ${label}` : undefined}
                style={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                border: 'none', padding: 0, font: 'inherit',
                cursor: done ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.78rem', fontWeight: 700,
                background: done ? 'var(--teal)' : active ? 'linear-gradient(135deg, var(--teal), var(--blue))' : 'var(--bg-3)',
                color: (done || active) ? '#052027' : 'var(--text-muted)',
                transition: 'all .2s',
              }}>
                {done ? <Icone nom="valide" size={15} strokeWidth={2.6} /> : num}
              </button>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: active ? 700 : 400,
                color: active ? 'var(--text)' : done ? 'var(--teal)' : 'var(--text-faint)',
                display: 'none',
              }}
                className="step-label"
              >
                {label}
              </span>
              {i < ETAPES_LABEL.length - 1 && (
                <div style={{
                  flex: 1, height: 2,
                  background: done ? 'var(--teal)' : 'var(--border)',
                  borderRadius: 2,
                  transition: 'background .3s',
                }} />
              )}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: "var(--font-plex-mono),monospace", letterSpacing: '0.06em', textAlign: 'center' }}>
        {etape === 'resultats'
          ? 'Votre projet Aquatopia sur mesure'
          : `Étape ${courante} sur ${ETAPES_LABEL.length} — ${ETAPES_LABEL[(courante as number) - 1]}`}
      </div>
    </div>
  );
}

// ─── Card de sélection ─────────────────────────────────────────────────────────
// Image d'une carte de choix : public/simulateur/cartes/<nom>.webp (accents retirés).
const carteImg = (nom: string) =>
  `/simulateur/cartes/${nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.webp`;

function ChoixCard({
  icone, repete, label, desc, selected, onClick, image, disposition = 'gauche',
}: {
  icone: IconeNom; repete?: number; label: string; desc?: string; selected: boolean; onClick: () => void;
  image?: string; disposition?: 'haut' | 'gauche';
}) {
  const haut = disposition === 'haut';
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: image && !haut ? 'row' : 'column', gap: image ? 0 : 8,
        padding: image ? 0 : '18px 20px',
        overflow: 'hidden',
        borderRadius: 'var(--radius-m)',
        border: `1px solid ${selected ? 'var(--teal)' : 'var(--border)'}`,
        background: selected ? 'rgba(47,217,190,0.08)' : 'var(--bg-2)',
        cursor: 'pointer', textAlign: 'left', transition: 'all .15s',
        boxShadow: selected ? '0 0 0 1px var(--teal)' : 'none',
        position: 'relative',
      }}
    >
      {/* Coche dans un coin (sur l'illustration quand elle est à gauche) :
          dans la ligne du titre, un long titre la collait au bord sur téléphone. */}
      {selected && (
        <span style={{
          position: 'absolute', top: 10, zIndex: 1,
          ...(image && !haut ? { left: 10 } : { right: 10 }),
          width: 20, height: 20, borderRadius: '50%',
          background: 'var(--teal)', color: '#052027', display: 'flex',
          alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}><Icone nom="valide" size={12} strokeWidth={3} /></span>
      )}
      {image && (
        // Illustration décorative : le libellé de la carte porte le sens.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          width={480}
          height={300}
          loading="lazy"
          draggable={false}
          className={haut ? undefined : 'choix-img-gauche'}
          style={haut
            ? {
                width: '100%', height: 'auto', display: 'block',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
              }
            : {
                width: 132, height: 'auto', flexShrink: 0, alignSelf: 'stretch', objectFit: 'cover',
                WebkitMaskImage: 'linear-gradient(to right, #000 55%, transparent 100%)',
                maskImage: 'linear-gradient(to right, #000 55%, transparent 100%)',
              }}
        />
      )}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0,
        padding: image ? (haut ? '0 20px 18px' : '16px 20px 16px 4px') : 0,
        marginTop: image && haut ? -26 : 0, position: 'relative',
        justifyContent: image && !haut ? 'center' : undefined,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingRight: !image && selected ? 18 : 0 }}>
          <IconePastille nom={icone} repete={repete} />
          <span style={{
            fontFamily: "var(--font-fredoka), sans-serif", fontWeight: 600,
            fontSize: '1.08rem', color: selected ? 'var(--teal)' : 'var(--text)',
          }}>
            {label}
          </span>
        </div>
        {desc && (
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {desc}
          </p>
        )}
      </div>
    </button>
  );
}

// ─── Chip préférence (multi-select) ───────────────────────────────────────────
function Chip({
  label, selected, onClick,
}: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: '8px 16px',
        borderRadius: 'var(--radius-l)',
        border: `1px solid ${selected ? 'var(--teal)' : 'var(--border-strong)'}`,
        background: selected ? 'rgba(47,217,190,0.1)' : 'transparent',
        color: selected ? 'var(--teal)' : 'var(--text-muted)',
        cursor: 'pointer', fontSize: '0.88rem', fontWeight: selected ? 700 : 400,
        transition: 'all .15s',
      }}
    >
      {selected && <Icone nom="valide" size={14} strokeWidth={2.6} style={{ marginRight: 6, verticalAlign: '-2px' }} />}{label}
    </button>
  );
}

// ─── Carte espèce résultat ─────────────────────────────────────────────────────
function CarteEspece({ e }: { e: EspeceReco }) {
  // Grande photo en haut qui se fond dans la carte ; si le fichier manque, la carte
  // garde sa forme simple sans photo.
  const [photoOk, setPhotoOk] = useState(true);
  const pastille = (
    <span className={photoOk ? 'pastille-quantite sur-photo' : 'pastille-quantite'}>× {e.quantite}</span>
  );
  return (
    <Link
      href={`/especes/${e.slug}`}
      onClick={() => {
        try {
          sessionStorage.setItem(CLE_SCROLL, String(Math.round(window.scrollY)));
          sessionStorage.setItem(CLE_ORIGINE, e.slug);
        } catch { /* ignoré */ }
      }}
      style={{ textDecoration: 'none', display: 'flex', height: '100%' }}
    >
      <div
        className={photoOk ? 'photo-grande' : undefined}
        style={{
          padding: photoOk ? 0 : '14px 16px',
          overflow: 'hidden',
          flex: 1,
          borderRadius: 'var(--radius-s)',
          border: '1px solid var(--border)',
          background: 'var(--bg-2)',
          transition: 'border-color .15s, transform .15s',
          cursor: 'pointer',
        }}
        onMouseEnter={(ev) => {
          (ev.currentTarget as HTMLDivElement).style.borderColor = 'rgba(47,217,190,0.5)';
          (ev.currentTarget as HTMLDivElement).style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(ev) => {
          (ev.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
          (ev.currentTarget as HTMLDivElement).style.transform = 'none';
        }}
      >
        {photoOk && (
          <div className="carte-photo">
            <Image
              src={`/especes/${e.slug}.webp`}
              alt={e.nomCommun}
              width={640}
              height={400}
              sizes="(max-width: 600px) 50vw, 320px"
              loading="lazy"
              className="espece-vignette"
              onError={() => setPhotoOk(false)}
            />
            {pastille}
          </div>
        )}
        <div
          className={photoOk ? 'carte-texte' : undefined}
          style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>
              {e.nomCommun}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {e.nomScientifique}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="badge-cat-carte"><BadgeCategorie cat={e.categorie} /></span>
            {!photoOk && pastille}
            <span style={{
              fontSize: '0.72rem', color: 'var(--text-faint)',
              fontFamily: "var(--font-plex-mono),monospace",
            }}>
              {e.difficulte}<span className="infos-detail-carte"> · {e.volumeMin ? `${e.volumeMin} L min` : e.tailleAdulte}</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Carte « setup prêt à l'emploi » ───────────────────────────────────────────
type SetupAffiche = ResultatRecommandation['presets'][number];
type MembreAffiche = SetupAffiche['membres'][number];

const estPlante = (m: MembreAffiche) => m.espece.categorie === 'Plantes';

function iconeCategorie(cat: string): IconeNom {
  if (cat === 'Plantes') return 'plante';
  if (/crustac/i.test(cat)) return 'crevette';
  if (/mollusque/i.test(cat)) return 'escargot';
  if (/coraux/i.test(cat)) return 'corail';
  if (/invert/i.test(cat)) return 'coquillage';
  return 'poisson';
}

// Avant d'ouvrir une fiche : on mémorise la position pour revenir au même endroit.
function memoriserDepart(slug: string) {
  try {
    sessionStorage.setItem(CLE_SCROLL, String(Math.round(window.scrollY)));
    sessionStorage.setItem(CLE_ORIGINE, slug);
  } catch { /* ignoré */ }
}

// Petite photo ronde d'une espèce ; pastille avec icône si la photo manque.
function VignetteRonde({ e, taille }: { e: EspeceReco; taille: number }) {
  const [ok, setOk] = useState(true);
  return (
    <span className="setup-vignette" style={{ width: taille, height: taille }}>
      {ok ? (
        <Image
          src={`/especes/${e.slug}.webp`}
          alt=""
          width={taille * 2}
          height={taille * 2}
          sizes={`${taille}px`}
          loading="lazy"
          onError={() => setOk(false)}
        />
      ) : (
        <Icone nom={iconeCategorie(e.categorie)} size={Math.round(taille * 0.5)} />
      )}
    </span>
  );
}

// Partie des résultats qu'on déplie / replie en touchant son titre (fermée au départ).
function SectionRepliable({ id, icone, titre, resume, ouvert, onBascule, children, petit = false }: {
  id: string; icone: IconeNom; titre: string; resume?: string;
  ouvert: boolean; onBascule: (id: string, ouvert: boolean) => void; children: React.ReactNode;
  /** Sous-partie (Plantes, Poissons…) à l'intérieur d'une partie dépliée. */
  petit?: boolean;
}) {
  return (
    <details
      className={petit ? 'bloc-repliable petit' : 'bloc-repliable'}
      open={ouvert}
      onToggle={(ev) => onBascule(id, (ev.currentTarget as HTMLDetailsElement).open)}
    >
      <summary>
        <span className="bloc-repliable-icone"><Icone nom={icone} size={20} /></span>
        <span style={{ minWidth: 0, flex: 1 }}>
          <span className="bloc-repliable-titre">{titre}</span>
          {resume && <span className="bloc-repliable-resume">{resume}</span>}
        </span>
        <span className={ouvert ? 'bloc-repliable-chevron ouvert' : 'bloc-repliable-chevron'} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
        </span>
      </summary>
      <div className="bloc-repliable-corps">{children}</div>
    </details>
  );
}

function CarteSetup({ p }: { p: SetupAffiche }) {
  const animaux = p.membres.filter((m) => !estPlante(m));
  const plantes = p.membres.filter(estPlante);
  // Bandeau qu'on fait glisser : une photo large par animal (la vedette du titre en premier).
  // Une photo large dans un cadre large ne coupe que des bandes en haut et en bas, là où certaines
  // photos portent un nom écrit : chaque animal reste entier.
  const tous = Array.from(
    new Map((animaux.length ? animaux : plantes).map((m) => [m.espece.slug, m.espece])).values(),
  );
  const candidats = [...tous.filter((e) => p.titre.includes(e.nomCommun)), ...tous.filter((e) => !p.titre.includes(e.nomCommun))];
  const [ratees, setRatees] = useState<string[]>([]);
  const photos = candidats.filter((e) => !ratees.includes(e.slug)).slice(0, 4);
  // Photo affichée dans le bandeau (pour les points et la flèche « suivante »).
  const defile = useRef<HTMLDivElement>(null);
  const [vue, setVue] = useState(0);
  const pasDefile = () => {
    const d = defile.current;
    const tuile = d?.firstElementChild as HTMLElement | null;
    return d && tuile ? tuile.offsetWidth + 3 : 0;
  };
  const surDefile = () => {
    const d = defile.current;
    const pas = pasDefile();
    if (!d || !pas) return;
    // En bout de course, la dernière photo compte comme affichée.
    const fin = d.scrollLeft + d.clientWidth >= d.scrollWidth - 4;
    setVue(fin ? photos.length - 1 : Math.round(d.scrollLeft / pas));
  };
  const allerPhoto = (i: number) => {
    defile.current?.scrollTo({ left: i * pasDefile(), behavior: 'smooth' });
  };
  // Signe qu'on peut faire glisser : la 1re fois que le bandeau apparaît à l'écran, il
  // avance un peu vers la photo suivante puis revient (sauf si l'utilisateur limite les animations).
  const nbPhotos = photos.length;
  useEffect(() => {
    const d = defile.current;
    if (!d || nbPhotos < 2 || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let minuteur: ReturnType<typeof setTimeout> | undefined;
    const obs = new IntersectionObserver((entrees) => {
      if (!entrees.some((en) => en.isIntersecting)) return;
      obs.disconnect();
      if (d.scrollLeft > 0) return;
      // L'aimantation des photos ramènerait aussitôt le bandeau : on la coupe le temps du mouvement.
      minuteur = setTimeout(() => {
        d.style.scrollSnapType = 'none';
        d.scrollTo({ left: 64, behavior: 'smooth' });
        minuteur = setTimeout(() => {
          d.scrollTo({ left: 0, behavior: 'smooth' });
          minuteur = setTimeout(() => { d.style.scrollSnapType = ''; }, 600);
        }, 650);
      }, 350);
    }, { threshold: 0.8 });
    obs.observe(d);
    return () => { obs.disconnect(); if (minuteur) clearTimeout(minuteur); d.style.scrollSnapType = ''; };
  }, [nbPhotos]);
  // Même quantité pour toutes les plantes : on l'écrit une seule fois, les pastilles restent courtes.
  const qtePlantes = plantes.length > 1 && plantes.every((m) => m.espece.quantite === plantes[0].espece.quantite)
    ? plantes[0].espece.quantite : null;

  return (
    <div className="setup-carte">
      {photos.length > 0 && (
        <div className={photos.length > 1 ? 'setup-mosaique plusieurs' : 'setup-mosaique'}>
          <div ref={defile} onScroll={surDefile} className="setup-defile" tabIndex={photos.length > 1 ? 0 : undefined} aria-label={photos.length > 1 ? `Photos des ${photos.length} animaux du setup, à faire glisser` : undefined}>
          {photos.map((e) => (
            <div key={e.slug} className="setup-tuile">
              <div className="setup-cadre">
              <Image
                src={`/especes/${e.slug}.webp`}
                alt={e.nomCommun}
                width={800}
                height={500}
                sizes="(max-width: 600px) 100vw, 420px"
                loading="lazy"
                onError={() => setRatees((r) => (r.includes(e.slug) ? r : [...r, e.slug]))}
              />
              </div>
              {photos.length > 1 && <span className="setup-tuile-nom">{e.nomCommun}</span>}
            </div>
          ))}
          </div>
          {photos.length > 1 && (
            <>
              {/* Repères : un point par photo (toucher un point affiche la photo). */}
              <div className="setup-points">
                {photos.map((e, i) => (
                  <button
                    key={e.slug}
                    type="button"
                    className={i === vue ? 'actif' : undefined}
                    aria-label={`Voir la photo ${i + 1} sur ${photos.length} : ${e.nomCommun}`}
                    aria-current={i === vue ? 'true' : undefined}
                    onClick={() => allerPhoto(i)}
                  />
                ))}
              </div>
            </>
          )}
          <div className="setup-voile-bas" aria-hidden="true" />
        </div>
      )}

      <div className="setup-corps">
        <div>
          <div className="setup-titre">{p.titre}</div>
          <div className="setup-desc">{p.desc}</div>
        </div>

        {/* Température et pH sous le texte (sur la photo, ils cachaient l'animal). */}
        {(p.temp || p.ph) && (
          <div className="setup-params">
            {p.temp && <span><Icone nom="chauffage" size={14} />{p.temp}</span>}
            {p.ph && <span><Icone nom="gouttes" size={14} />pH {p.ph}</span>}
          </div>
        )}

        {animaux.length > 0 && (
          <ul className="setup-animaux">
            {animaux.map((m, i) => (
              <li key={`${m.role}-${m.espece.slug}-${i}`}>
                <Link href={`/especes/${m.espece.slug}`} className="setup-ligne-animal" onClick={() => memoriserDepart(m.espece.slug)}>
                  <VignetteRonde e={m.espece} taille={44} />
                  <span className="setup-nom">
                    <span className="setup-role">{m.role}</span>
                    <span className="setup-nom-commun">{m.espece.nomCommun}</span>
                  </span>
                  <span className="setup-qte">× {m.espece.quantite}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {plantes.length > 0 && (
          <div>
            <div className="setup-sous-titre">
              <Icone nom="plante" size={13} />Plantes
              {qtePlantes && <span className="setup-sous-titre-qte">× {qtePlantes} chacune</span>}
            </div>
            <ul className="setup-plantes">
              {plantes.map((m, i) => (
                <li key={`${m.role}-${m.espece.slug}-${i}`}>
                  <Link
                    href={`/especes/${m.espece.slug}`}
                    className="setup-puce-plante"
                    title={m.role}
                    onClick={() => memoriserDepart(m.espece.slug)}
                  >
                    <VignetteRonde e={m.espece} taille={32} />
                    <span className="setup-puce-nom">{m.espece.nomCommun}</span>
                    {!qtePlantes && <span className="setup-puce-qte">× {m.espece.quantite}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Composant principal ────────────────────────────────────────────────────────
export default function ConfigurateurWizard({ pool, annoncesArrondi }: Props) {
  const [state, setState] = useState<WizardState>({
    etape: 1, niveau: null, typeBac: null, volume: null,
    budget: null, style: null, temps: null, resultats: null,
  });
  const [annoncesInfo, setAnnoncesInfo] = useState<AnnoncesInfo | null>(null);
  const [restaure, setRestaure] = useState(false);
  // Vrai quand l'utilisateur vient de changer d'étape : l'effet plus bas cale alors
  // le haut du simulateur juste sous l'en-tête (pas lors d'une restauration).
  const caler = useRef(false);
  const conteneur = useRef<HTMLDivElement>(null);
  // Parties dépliées des résultats (fermées au départ), gardées au retour d'une fiche espèce.
  const [ouvertes, setOuvertes] = useState<string[]>([]);
  function basculerSection(id: string, ouvert: boolean) {
    setOuvertes((o) => (ouvert ? (o.includes(id) ? o : [...o, id]) : o.filter((x) => x !== id)));
  }

  // Les réponses survivent à un aller-retour vers une fiche espèce : on les
  // garde dans sessionStorage et on recalcule les résultats au retour.
  useEffect(() => {
    try {
      // On est de retour sur le simulateur : la fiche n'a plus à s'en réclamer.
      sessionStorage.removeItem(CLE_ORIGINE);
      const brut = sessionStorage.getItem(CLE_SESSION);
      if (brut) {
        const d = JSON.parse(brut) as Partial<WizardState>;
        if (d.etape === 'resultats' && d.niveau && d.typeBac && d.volume && d.temps) {
          const resultats = recommander(pool, d.niveau, d.typeBac, d.volume, d.style ?? null, d.budget ?? 'moyen', d.temps);
          setState({ ...(d as WizardState), resultats });
          const sections: unknown = JSON.parse(sessionStorage.getItem(CLE_SECTIONS) ?? '[]');
          if (Array.isArray(sections)) setOuvertes(sections.filter((x): x is string => typeof x === 'string'));
        } else if (typeof d.etape === 'number') {
          setState({ etape: d.etape, niveau: d.niveau ?? null, typeBac: d.typeBac ?? null, volume: d.volume ?? null,
            budget: d.budget ?? null, style: d.style ?? null, temps: d.temps ?? null, resultats: null });
        }
      }
    } catch { /* stockage indisponible : on repart de zéro */ }
    setRestaure(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!restaure) return;
    try {
      const { resultats: _r, ...reponses } = state;
      sessionStorage.setItem(CLE_SESSION, JSON.stringify(reponses));
    } catch { /* ignoré */ }
  }, [state, restaure]);

  useEffect(() => {
    if (!restaure) return;
    try { sessionStorage.setItem(CLE_SECTIONS, JSON.stringify(ouvertes)); } catch { /* ignoré */ }
  }, [ouvertes, restaure]);

  function choisirNiveau(n: Niveau) {
    setState((s) => ({ ...s, niveau: n, etape: 2 }));
    caler.current = true;
  }
  function choisirTypeBac(t: TypeBac) {
    setState((s) => ({ ...s, typeBac: t, volume: null, style: null, etape: 3 }));
    caler.current = true;
  }
  function choisirVolume(v: VolumeChoix) {
    setState((s) => ({ ...s, volume: v, etape: 4 }));
    caler.current = true;
  }
  function choisirBudget(b: Budget | null) {
    setState((s) => ({ ...s, budget: b, etape: 5 }));
    caler.current = true;
  }
  function choisirStyle(id: string | null) {
    setState((s) => ({ ...s, style: id, etape: 6 }));
    caler.current = true;
  }
  function choisirTemps(t: TempsEntretien) {
    const { niveau, typeBac, volume, budget, style } = state;
    if (!niveau || !typeBac || !volume) return;
    const resultats = recommander(pool, niveau, typeBac, volume, style, budget ?? 'moyen', t);
    setState((s) => ({ ...s, temps: t, etape: 'resultats', resultats }));
    setOuvertes([]);
    caler.current = true;
    fetch('/api/stats/configurateur_utilisations', { method: 'POST' }).catch(() => {});
    suivre('simulateur_termine', {
      niveau, type_bac: typeBac, volume, style: style ?? 'aucun', budget: budget ?? 'moyen', temps: t, source: sourceVisite(),
    });
  }
  function recommencer() {
    setState({ etape: 1, niveau: null, typeBac: null, volume: null, budget: null, style: null, temps: null, resultats: null });
    setAnnoncesInfo(null);
    setOuvertes([]);
    // Le défilement se fait dans l'effet ci-dessous, une fois la page redessinée.
    caler.current = true;
  }
  // Clic sur un rond déjà rempli de la barre de progression.
  function allerA(n: Etape) {
    setState((s) => ({ ...s, etape: n }));
    caler.current = true;
  }
  function retour() {
    setState((s) => {
      if (s.etape === 'resultats') return { ...s, etape: 6 };
      if (typeof s.etape === 'number' && s.etape > 1) return { ...s, etape: (s.etape - 1) as Etape };
      return s;
    });
    caler.current = true;
  }

  const { etape, niveau, typeBac, volume, budget, style, temps, resultats } = state;

  // À chaque changement d'étape voulu par l'utilisateur (choix, Retour, Passer,
  // rond de la barre, Recommencer) : le haut du simulateur (barre des étapes)
  // se cale juste sous l'en-tête collant, au lieu de rester au milieu de l'écran.
  useEffect(() => {
    if (!caler.current) return;
    caler.current = false;
    const cible = conteneur.current;
    if (!cible) return;
    const entete = document.querySelector('header.nav');
    const bas = entete ? entete.getBoundingClientRect().bottom : 80;
    window.scrollTo({ top: Math.max(0, cible.getBoundingClientRect().top + window.scrollY - bas - 16), behavior: 'instant' as ScrollBehavior });
  }, [state.etape]);

  // Retour depuis une fiche espèce : une fois les résultats réaffichés, on
  // remet la page à la position où l'on avait cliqué (une seule fois).
  const scrollRestaure = useRef(false);
  useEffect(() => {
    if (scrollRestaure.current || !restaure) return;
    scrollRestaure.current = true;
    // Pas de résultats à réafficher : une ancienne position ne doit pas servir.
    if (etape !== 'resultats' || !resultats) {
      try { sessionStorage.removeItem(CLE_SCROLL); } catch { /* ignoré */ }
      return;
    }
    try {
      const y = Number(sessionStorage.getItem(CLE_SCROLL));
      sessionStorage.removeItem(CLE_SCROLL);
      if (y > 0) {
        // Deux images d'attente : le temps que les cartes soient dessinées.
        requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, y)));
      }
    } catch { /* ignoré */ }
  }, [restaure, etape, resultats]);

  // Annonces réellement en ligne pour les espèces conseillées (nombre + quelques
  // annonces récentes). Échec silencieux : la page reste utile sans.
  useEffect(() => {
    if (!resultats || resultats.especes.length === 0) { setAnnoncesInfo(null); return; }
    let annule = false;
    const noms = resultats.especes.map((e) => e.nomScientifique).join(',');
    fetch(`/api/configurateur/annonces?noms=${encodeURIComponent(noms)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!annule && d) setAnnoncesInfo(d as AnnoncesInfo); })
      .catch(() => {});
    return () => { annule = true; };
  }, [resultats]);

  return (
    <div
      ref={conteneur}
      style={
        etape === 'resultats'
          ? { maxWidth: 720, margin: '0 auto' }
          : {
              maxWidth: 720, margin: '0 auto', padding: '20px 18px 22px',
              background: 'var(--bg-2)', border: '1px solid var(--border-strong)',
              borderRadius: 22, boxShadow: 'var(--shadow)',
            }
      }
    >
      <style>{`
        @media (min-width: 540px) { .step-label { display: inline !important; } }
        @media (max-width: 420px) { .choix-img-gauche { width: 100px !important; } }
        .grille-especes { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
        /* Téléphone : 2 cartes par ligne, plus compactes, pour moins faire défiler. */
        @media (max-width: 600px) {
          .grille-especes { grid-template-columns: 1fr 1fr; gap: 8px; }
          .grille-especes .photo-grande .carte-texte { margin-top: -22px; padding: 0 10px 12px; }
          .grille-especes .pastille-quantite.sur-photo { top: 6px; right: 6px; padding: 2px 7px; font-size: 0.68rem; }
          .grille-especes .badge-cat-carte, .grille-especes .infos-detail-carte { display: none; }
        }
        .setup-ligne:hover { background: var(--bg-3) !important; }
        /* Setups prêts à l’emploi : photos des animaux en tête de carte. */
        .setup-grille { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; }
        .setup-carte {
          display: flex; flex-direction: column; overflow: hidden;
          border-radius: var(--radius-m); border: 1px solid var(--border); background: var(--bg-2);
        }
        /* Hauteur suivant la forme des photos (paysage) : on ne coupe ni la tête ni la queue des poissons. */
        /* Bandeau a faire glisser, une photo large (2,3 pour 1) par animal. Les photos font 3 pour 2 ou 16 pour 9 : seule
           la bande du milieu (environ 18 à 83 % de la hauteur) est montrée. Les noms écrits en haut à
           gauche ou en bas à droite de certaines photos sortent du cadre, les animaux restent entiers. */
        .setup-mosaique { position: relative; background: var(--bg-3); }
        .setup-defile { display: flex; gap: 3px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .setup-defile::-webkit-scrollbar { display: none; }
        .setup-mosaique.plusieurs .setup-tuile { flex-basis: 86%; }
        .setup-cadre { position: relative; height: 0; padding-top: 43.5%; overflow: hidden; }
        .setup-cadre img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 50%; display: block; }
        .setup-tuile-nom {
          position: absolute; left: 10px; bottom: 10px; z-index: 2; padding: 3px 10px; border-radius: 999px;
          font-size: 0.74rem; font-weight: 600; color: var(--text);
          background: rgba(8,28,38,0.78); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        }
        .setup-voile-bas {
          position: absolute; inset: auto 0 0 0; height: 40px; pointer-events: none;
          background: linear-gradient(to bottom, rgba(11,37,48,0), var(--bg-2));
        }
        .setup-tuile { position: relative; flex: 0 0 100%; scroll-snap-align: start; }
        .setup-points {
          position: absolute; right: 10px; bottom: 12px; z-index: 3; display: flex; gap: 5px;
          padding: 5px 7px; border-radius: 999px; background: rgba(8,28,38,0.7);
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        }
        .setup-points button {
          width: 7px; height: 7px; padding: 0; border: none; border-radius: 999px; cursor: pointer;
          background: rgba(255,255,255,0.4); transition: width .2s, background .2s;
        }
        .setup-points button.actif { width: 18px; background: var(--teal); }
        .bloc-repliable { margin-bottom: 12px; border: 1px solid var(--border); border-radius: var(--radius-m); background: var(--bg-2); }
        .bloc-repliable[open] { border-color: rgba(47,217,190,0.35); }
        .bloc-repliable summary { list-style: none; cursor: pointer; display: flex; align-items: center; gap: 12px; padding: 14px 16px; min-height: 64px; }
        .bloc-repliable summary::-webkit-details-marker { display: none; }
        .bloc-repliable-icone { flex-shrink: 0; width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--teal); background: rgba(47,217,190,0.1); }
        .bloc-repliable-titre { display: block; font-family: var(--font-fredoka),sans-serif; font-size: 1.06rem; font-weight: 600; color: var(--text); line-height: 1.3; }
        .bloc-repliable-resume { display: block; font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; line-height: 1.4; }
        .bloc-repliable-chevron { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--teal); background: var(--bg-3); transition: transform .2s; }
        .bloc-repliable-chevron.ouvert { transform: rotate(180deg); }
        .bloc-repliable-corps { padding: 2px 14px 16px; }
        .bloc-repliable.petit { margin-bottom: 8px; background: var(--bg); border-radius: var(--radius-s); }
        .bloc-repliable.petit summary { min-height: 54px; padding: 10px 12px; gap: 10px; }
        .bloc-repliable.petit .bloc-repliable-icone { width: 32px; height: 32px; border-radius: 10px; }
        .bloc-repliable.petit .bloc-repliable-titre { font-size: 0.98rem; }
        .bloc-repliable.petit .bloc-repliable-resume { font-size: 0.76rem; }
        .bloc-repliable.petit .bloc-repliable-chevron { width: 28px; height: 28px; }
        .bloc-repliable.petit .bloc-repliable-corps { padding: 4px 10px 14px; }
        .projet-carte { margin-bottom: 32px; border: 1px solid var(--border); border-radius: var(--radius-m); background: var(--bg-2); overflow: hidden; }
        .projet-tete { padding: 18px 18px 4px; }
        .projet-titre { font-family: var(--font-fredoka),sans-serif; font-size: 1.32rem; font-weight: 600; line-height: 1.25; color: var(--text); margin: 0; }
        .projet-cuve { display: flex; align-items: flex-start; gap: 12px; padding: 14px 18px 16px; }
        .projet-etiquette { display: flex; align-items: center; min-height: 20px; flex-wrap: wrap; gap: 4px 8px; margin-bottom: 3px; font-family: var(--font-plex-mono),monospace; font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--teal); }
        .projet-etiquette.muet { color: var(--text-faint); }
        .projet-cuve-titre { font-family: var(--font-fredoka),sans-serif; font-size: 1.06rem; font-weight: 600; color: var(--text); line-height: 1.3; }
        .projet-note { font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; line-height: 1.4; }
        .projet-note.faible { color: var(--text-faint); }
        .projet-prix { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--border); }
        .projet-prix-col { padding: 14px 18px 16px; }
        .projet-prix-col.aquatopia { border-left: 1px solid var(--border); background: rgba(47,217,190,0.05); }
        .projet-montant { font-family: var(--font-fredoka),sans-serif; font-size: 1.24rem; font-weight: 600; color: var(--teal); line-height: 1.25; white-space: nowrap; }
        .projet-montant.barre { color: var(--text-faint); text-decoration: line-through; text-decoration-thickness: 1.5px; }
        .projet-remise { padding: 1px 8px; border-radius: 999px; font-family: inherit; font-size: 0.66rem; font-weight: 700; letter-spacing: 0.02em; text-transform: none; white-space: nowrap; color: var(--teal); background: rgba(47,217,190,0.14); border: 1px solid rgba(47,217,190,0.3); }
        .projet-suite { display: flex; flex-direction: column; align-items: center; text-align: center; margin: 4px 0 14px; }
        .projet-suite-titre { font-family: var(--font-fredoka),sans-serif; font-size: 1.15rem; font-weight: 600; color: var(--text); }
        .projet-suite-sous { font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; }
        .projet-recommencer { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 48px; padding: 10px 16px; border: none; border-top: 1px solid var(--border); background: transparent; color: var(--text-muted); font: inherit; font-size: 0.88rem; font-weight: 600; cursor: pointer; transition: color .15s, background .15s; }
        .projet-recommencer:hover { color: var(--teal); background: rgba(47,217,190,0.05); }
        .projet-cta { display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 14px 16px 14px 18px; text-decoration: none; border-top: 1px solid rgba(47,217,190,0.3); background: rgba(47,217,190,0.1); transition: background .15s; }
        .projet-cta:hover { background: rgba(47,217,190,0.16); }
        .projet-cta:focus-visible { outline: 2px solid var(--teal); outline-offset: -2px; }
        .projet-cta .bloc-repliable-icone { background: rgba(47,217,190,0.16); }
        .projet-cta-texte { flex: 1; min-width: 0; }
        .projet-cta-titre { display: block; font-family: var(--font-fredoka),sans-serif; font-size: 1.06rem; font-weight: 600; color: var(--teal); line-height: 1.3; }
        .projet-cta-sous { display: block; font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; line-height: 1.4; }
        .projet-cta-fleche { flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #052027; background: var(--teal); transition: transform .15s; }
        .projet-cta:hover .projet-cta-fleche { transform: translateX(3px); }
        @media (max-width: 420px) {
          .projet-tete { padding: 16px 16px 2px; }
          .projet-titre { font-size: 1.22rem; }
          .projet-cuve { padding: 12px 16px 14px; }
          .projet-prix-col { padding: 12px 14px 14px; }
          .projet-prix-col:first-child { padding-left: 16px; }
          .projet-montant { font-size: 1.08rem; }
          .projet-cta { padding: 12px 12px 12px 16px; }
        }
        .setup-voile-haut {
          position: absolute; inset: 0 0 auto 0; height: 60px; z-index: 1; pointer-events: none;
          background: linear-gradient(to top, rgba(6,24,32,0), rgba(6,24,32,0.45));
        }
        .setup-params { display: flex; gap: 8px; flex-wrap: wrap; }
        .setup-params span {
          display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px;
          font-size: 0.78rem; font-weight: 600; color: var(--text);
          background: var(--bg-3); border: 1px solid var(--border);
        }
        .setup-params span svg { color: var(--teal); }
        .setup-params.sur-photo { position: absolute; top: 10px; left: 10px; z-index: 2; }
        .setup-params.sur-photo span {
          background: rgba(6,24,32,0.78); border-color: rgba(255,255,255,0.18);
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        }
        .setup-corps { display: flex; flex-direction: column; gap: 14px; padding: 4px 16px 16px; position: relative; }
        .setup-corps:first-child { padding-top: 16px; }
        .setup-titre { font-family: var(--font-fredoka),sans-serif; font-size: 1.08rem; font-weight: 600; color: var(--text); line-height: 1.3; }
        .setup-desc { font-size: 0.84rem; color: var(--text-muted); line-height: 1.5; margin-top: 4px; }
        .setup-animaux { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
        .setup-ligne-animal {
          display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 4px 8px 4px 4px;
          margin: 0 -4px; border-radius: var(--radius-s); text-decoration: none; transition: background .15s;
        }
        .setup-ligne-animal:hover { background: var(--bg-3); }
        .setup-ligne-animal:focus-visible, .setup-puce-plante:focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }
        .setup-vignette {
          flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center;
          border-radius: 50%; overflow: hidden; background: var(--bg-3); color: var(--teal);
          border: 2px solid rgba(47,217,190,0.35);
        }
        .setup-vignette img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; transform: scale(1.4); }
        .setup-nom { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
        .setup-role {
          font-size: 0.66rem; letter-spacing: 0.05em; text-transform: uppercase;
          color: var(--text-faint); font-family: var(--font-plex-mono),monospace;
        }
        .setup-nom-commun { font-size: 0.92rem; font-weight: 600; color: var(--text); line-height: 1.3; }
        .setup-qte {
          flex: 0 0 auto; padding: 3px 9px; border-radius: 999px; white-space: nowrap;
          font-size: 0.78rem; font-weight: 700; color: var(--teal); background: rgba(47,217,190,0.12);
        }
        .setup-sous-titre {
          display: flex; align-items: center; gap: 6px; margin-bottom: 8px;
          font-size: 0.7rem; letter-spacing: 0.05em; text-transform: uppercase;
          color: var(--text-faint); font-family: var(--font-plex-mono),monospace;
        }
        .setup-sous-titre svg { color: var(--teal); }
        .setup-sous-titre-qte { color: var(--teal); font-weight: 600; text-transform: none; letter-spacing: 0; margin-left: 4px; }
        .setup-plantes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .setup-puce-plante {
          display: flex; align-items: center; gap: 8px; height: 100%; min-height: 44px; padding: 5px 10px 5px 5px;
          border-radius: 24px; border: 1px solid var(--border); background: var(--bg-3);
          text-decoration: none; font-size: 0.78rem; line-height: 1.25; transition: border-color .15s;
        }
        .setup-puce-plante:hover { border-color: rgba(47,217,190,0.5); }
        .setup-puce-plante .setup-vignette { border-width: 1px; }
        .setup-puce-nom { color: var(--text); font-weight: 600; min-width: 0; flex: 1; overflow-wrap: anywhere; }
        .setup-puce-qte { color: var(--teal); font-weight: 700; white-space: nowrap; }
        @media (max-width: 600px) {
          .setup-grille { grid-template-columns: 1fr; }
        }
      `}</style>

      <BarreProgression etape={etape} onAller={allerA} />

      {/* ── Étape 1 : Niveau ────────────────────────────────────────────── */}
      {etape === 1 && (
        <section style={{ padding: 0 }}>
          <h2 style={{ fontFamily: "var(--font-fredoka),sans-serif", fontSize: '1.3rem', marginBottom: 4, textAlign: 'center' }}>
            Quel est votre niveau en aquariophilie ?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16, marginTop: 4, textAlign: 'center' }}>
            Cela nous permet de vous proposer des espèces adaptées et des équipements proportionnés.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {NIVEAUX.map((n) => (
              <ChoixCard key={n.id} image={carteImg(`niveau-${n.id.toLowerCase()}`)} icone={n.icone} repete={n.repete} label={n.label} desc={n.desc}
                selected={niveau === n.id} onClick={() => choisirNiveau(n.id)} />
            ))}
          </div>
        </section>
      )}

      {/* ── Étape 2 : Type de bac ────────────────────────────────────────── */}
      {etape === 2 && (
        <section style={{ padding: 0 }}>
          <h2 style={{ fontFamily: "var(--font-fredoka),sans-serif", fontSize: '1.3rem', marginBottom: 4, textAlign: 'center' }}>
            Quel type d'aquarium vous attire ?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16, marginTop: 4, textAlign: 'center' }}>
            Chaque univers a ses contraintes et ses récompenses. Choisissez ce qui vous fait rêver.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
            {TYPES_BAC.map((t) => (
              <ChoixCard key={t.id} image={carteImg(`type-${t.id}`)} disposition="haut" icone={t.icone} repete={t.repete} label={t.label} desc={t.desc}
                selected={typeBac === t.id} onClick={() => choisirTypeBac(t.id)} />
            ))}
          </div>
          <button type="button" onClick={retour} style={{
            marginTop: 20, background: 'none', border: 'none', color: 'var(--text-muted)',
            cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
          }}>← Retour</button>
        </section>
      )}

      {/* ── Étape 3 : Volume ────────────────────────────────────────────── */}
      {etape === 3 && typeBac && (
        <section style={{ padding: 0 }}>
          <h2 style={{ fontFamily: "var(--font-fredoka),sans-serif", fontSize: '1.3rem', marginBottom: 4, textAlign: 'center' }}>
            Quel volume avez-vous prévu ?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16, marginTop: 4, textAlign: 'center' }}>
            Le volume détermine les espèces compatibles et le dimensionnement de votre filtration.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {VOLUMES_BAC[typeBac].map((v) => (
              <ChoixCard key={v.id} image={carteImg(`volume-${v.id}`)} icone="regle" label={v.label} desc={v.detail}
                selected={volume === v.id} onClick={() => choisirVolume(v.id)} />
            ))}
            <ChoixCard image={carteImg('volume-auto')} icone="aide" label="Je ne sais pas encore"
              desc="Laissez le simulateur recommander la taille idéale selon votre niveau et votre budget."
              selected={volume === 'auto'} onClick={() => choisirVolume('auto')} />
          </div>
          <button type="button" onClick={retour} style={{
            marginTop: 20, background: 'none', border: 'none', color: 'var(--text-muted)',
            cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
          }}>← Retour</button>
        </section>
      )}

      {/* ── Étape 4 : Budget ─────────────────────────────────────────────── */}
      {etape === 4 && (
        <section style={{ padding: 0 }}>
          <h2 style={{ fontFamily: "var(--font-fredoka),sans-serif", fontSize: '1.3rem', marginBottom: 4, textAlign: 'center' }}>
            Quel est votre budget global ?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16, marginTop: 4, textAlign: 'center' }}>
            Aquarium et animaux compris. Il adapte le niveau de gamme du matériel conseillé — étape facultative.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {BUDGETS.map((b) => (
              <ChoixCard key={b.id} image={carteImg(`budget-${b.id}`)} icone={b.icone} repete={b.repete} label={b.label} desc={b.desc}
                selected={budget === b.id} onClick={() => choisirBudget(b.id)} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 20, flexWrap: 'wrap' }}>
            <button type="button" onClick={retour} style={{
              background: 'none', border: 'none', color: 'var(--text-muted)',
              cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
            }}>← Retour</button>
            <button type="button" onClick={() => choisirBudget(null)} style={{
              background: 'none', border: 'none', color: 'var(--teal)',
              cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
            }}>Passer cette étape →</button>
          </div>
        </section>
      )}

      {/* ── Étape 5 : Style ──────────────────────────────────────────────── */}
      {etape === 5 && typeBac && (
        <section style={{ padding: 0 }}>
          <h2 style={{ fontFamily: "var(--font-fredoka),sans-serif", fontSize: '1.3rem', marginBottom: 4, textAlign: 'center' }}>
            Qu'aimeriez-vous voir principalement dans votre bac ?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16, marginTop: 4, textAlign: 'center' }}>
            Cela oriente les espèces phares et le décor conseillés.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
            {STYLES[typeBac].map((st) => (
              <ChoixCard key={st.id} image={carteImg(`style-${st.id}`)} disposition="haut" icone={st.icone} repete={st.repete} label={st.label} desc={st.desc}
                selected={style === st.id} onClick={() => choisirStyle(st.id)} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 20, flexWrap: 'wrap' }}>
            <button type="button" onClick={retour} style={{
              background: 'none', border: 'none', color: 'var(--text-muted)',
              cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
            }}>← Retour</button>
            <button type="button" onClick={() => choisirStyle(null)} style={{
              background: 'none', border: 'none', color: 'var(--teal)',
              cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
            }}>Peu importe, un bac équilibré →</button>
          </div>
        </section>
      )}

      {/* ── Étape 6 : Temps d'entretien ──────────────────────────────────── */}
      {etape === 6 && (
        <section style={{ padding: 0 }}>
          <h2 style={{ fontFamily: "var(--font-fredoka),sans-serif", fontSize: '1.3rem', marginBottom: 4, textAlign: 'center' }}>
            Combien de temps pouvez-vous accorder à l'entretien ?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16, marginTop: 4, textAlign: 'center' }}>
            Indispensable pour ne pas vous orienter vers des espèces trop exigeantes.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {TEMPS_ENTRETIEN.map((t) => (
              <ChoixCard key={t.id} image={carteImg(`temps-${t.id}`)} icone={t.icone} repete={t.repete} label={t.label} desc={t.desc}
                selected={temps === t.id} onClick={() => choisirTemps(t.id)} />
            ))}
          </div>
          <button type="button" onClick={retour} style={{
            marginTop: 20, background: 'none', border: 'none', color: 'var(--text-muted)',
            cursor: 'pointer', fontSize: '0.86rem', padding: '4px 0',
          }}>← Retour</button>
        </section>
      )}

      {/* ── Résultats ────────────────────────────────────────────────────── */}
      {etape === 'resultats' && resultats && (
        <section style={{ padding: 0 }}>
          {/* Header résultats */}
          <div className="projet-carte">
            <div className="projet-tete">
              <h2 className="projet-titre">{resultats.setup.titre}</h2>
            </div>

            {/* Cuve idéale */}
            <div className="projet-cuve">
              <span className="bloc-repliable-icone" aria-hidden="true"><Icone nom="cuve" size={20} /></span>
              <div style={{ minWidth: 0 }}>
                <div className="projet-etiquette">La cuve idéale</div>
                <div className="projet-cuve-titre">{resultats.cuve.titre}</div>
                {resultats.cuve.detail && (
                  <div className="projet-note">{resultats.cuve.detail}</div>
                )}
                {resultats.volumeAuto && (
                  <div className="projet-note faible">
                    Volume choisi pour vous (« Je ne sais pas encore ») selon votre niveau et votre budget.
                  </div>
                )}
              </div>
            </div>

            {/* Comparaison prix neuf vs Aquatopia */}
            <div className="projet-prix">
              {/* Prix neuf */}
              <div className="projet-prix-col">
                <div className="projet-etiquette muet">Prix en neuf</div>
                <div className="projet-montant barre">
                  {formatNombre(resultats.setup.budgetMin)} – {formatNombre(resultats.setup.budgetMax)}&nbsp;€
                </div>
                <div className="projet-note faible">hors animaux et plantes</div>
              </div>

              {/* Prix Aquatopia */}
              <div className="projet-prix-col aquatopia">
                <div className="projet-etiquette">
                  Via Aquatopia
                </div>
                <div className="projet-montant">
                  {formatNombre(Math.round(resultats.setup.budgetMin * 0.45 / 10) * 10)} – {formatNombre(Math.round(resultats.setup.budgetMax * 0.55 / 10) * 10)}&nbsp;€
                </div>
                {/* Remise sous le prix : les deux montants restent alignés. */}
                <div style={{ margin: '4px 0 2px' }}>
                  <span className="projet-remise">jusqu&apos;à –&nbsp;50&nbsp;%</span>
                </div>
                <div className="projet-note">estimation indicative, selon les annonces</div>
              </div>
            </div>

            {/* Recommencer, en bas de la carte */}
            <button type="button" onClick={recommencer} className="projet-recommencer">
              <RotateCcw size={15} strokeWidth={2.2} aria-hidden="true" />
              Recommencer le simulateur
            </button>
          </div>

          {/* Intertitre : montre qu'il y a une suite sous la carte (sinon on peut croire que tout s'arrête là). */}
          <div className="projet-suite">
            <div className="projet-suite-titre">Le détail de votre projet</div>
            <div className="projet-suite-sous">Touchez un titre pour l'ouvrir.</div>
          </div>

          {/* Setup équipement */}
          <SectionRepliable
            id="equipement" icone="outil" titre="Équipement nécessaire"
            resume={`${resultats.setup.lignes.length} éléments pour votre bac`}
            ouvert={ouvertes.includes('equipement')} onBascule={basculerSection}
          >
          <div style={{
            borderRadius: 'var(--radius-s)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}>
            {resultats.setup.lignes.map((ligne, i) => (
              <div key={i} className="setup-ligne" style={{
                display: 'grid', gridTemplateColumns: '36px 1fr',
                gap: '0 12px', padding: '14px 18px',
                borderBottom: i < resultats.setup.lignes.length - 1 ? '1px solid var(--border)' : 'none',
                background: i % 2 === 0 ? 'var(--bg-2)' : 'var(--bg)',
                transition: 'background .12s',
              }}>
                <span style={{ color: 'var(--teal)', paddingTop: 2 }}><Icone nom={ligne.icone} size={22} /></span>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px', alignItems: 'baseline' }}>
                    <span style={{
                      fontSize: '0.72rem', fontFamily: "var(--font-plex-mono),monospace",
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: 'var(--teal)',
                    }}>
                      {ligne.categorie}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text)', margin: '2px 0' }}>
                    {ligne.item}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {ligne.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
          </SectionRepliable>

          {/* Conseils */}
          <SectionRepliable
            id="conseils" icone="eclairage" titre="Conseils essentiels"
            resume={`${resultats.setup.conseils.length} conseils pour bien démarrer`}
            ouvert={ouvertes.includes('conseils')} onBascule={basculerSection}
          >
          <ul style={{
            margin: 0, padding: '2px 6px 0',
            listStyle: 'none',
          }}>
            {resultats.setup.conseils.map((c, i) => (
              <li key={i} style={{
                fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6,
                paddingBottom: i < resultats.setup.conseils.length - 1 ? 10 : 0,
                paddingLeft: 0,
                display: 'flex', gap: 10,
              }}>
                <span style={{ color: 'var(--teal)', flexShrink: 0, marginTop: 2 }}>▸</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          </SectionRepliable>

          {/* Espèces recommandées, classées par type puis par zone du bac */}
          <SectionRepliable
            id="especes" icone="poisson" titre="Espèces compatibles"
            resume={resultats.especes.length > 0 ? `${resultats.especes.length} espèces, par zone du bac` : 'Aucune fiche pour ces critères'}
            ouvert={ouvertes.includes('especes')} onBascule={basculerSection}
          >
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 20, marginTop: 0 }}>
            Sélection adaptée à votre niveau, votre volume et vos envies, rangée par emplacement dans le bac. Les quantités sont indicatives — cliquez sur une fiche pour tous les détails.
          </p>
          {resultats.sections.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {resultats.sections.map((sec) => (
                <SectionRepliable
                  key={sec.id} petit
                  id={`especes-${sec.id}`} icone={sec.icone} titre={sec.titre}
                  resume={(() => {
                    const n = sec.groupes.reduce((t, g) => t + g.especes.length, 0);
                    const autres = sec.groupes.reduce((t, g) => t + (g.autres?.length ?? 0), 0);
                    return `${n} conseillée${n > 1 ? 's' : ''}${autres ? ` + ${autres} autre${autres > 1 ? 's' : ''} compatible${autres > 1 ? 's' : ''}` : ''} · ${sec.groupes.map((g) => g.label).join(', ')}`;
                  })()}
                  ouvert={ouvertes.includes(`especes-${sec.id}`)} onBascule={basculerSection}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {sec.groupes.map((g) => (
                      <div key={g.id}>
                        {/* Zone du bac (Arrière-plan, Milieu de bac…) : bien visible, barre de couleur à gauche. */}
                        <div style={{ marginBottom: 10, paddingLeft: 10, borderLeft: '3px solid var(--teal)' }}>
                          <div style={{
                            fontFamily: "var(--font-fredoka),sans-serif", fontWeight: 600,
                            fontSize: '1rem', color: 'var(--teal)', lineHeight: 1.3,
                          }}>{g.label}</div>
                          {g.astuce && (
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{g.astuce}</div>
                          )}
                        </div>
                        <div className="grille-especes">
                          {g.especes.map((e) => (
                            <CarteEspece key={e.slug} e={e} />
                          ))}
                        </div>
                        {g.autres && g.autres.length > 0 && (
                          <details style={{ marginTop: 10 }}>
                            <summary style={{ cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, color: 'var(--teal)' }}>
                              Voir {g.autres.length === 1 ? "l'autre espèce compatible" : `les ${g.autres.length} autres espèces compatibles`}
                            </summary>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-faint)', margin: '8px 0 10px' }}>
                              Elles supportent la même eau que la sélection ci-dessus. Vérifiez sur leur fiche qu&apos;elles s&apos;entendent entre elles avant de les mélanger.
                            </p>
                            <div className="grille-especes">
                              {g.autres.map((e) => (
                                <CarteEspece key={e.slug} e={e} />
                              ))}
                            </div>
                          </details>
                        )}
                      </div>
                    ))}
                  </div>
                </SectionRepliable>
              ))}
            </div>
          ) : (
            <div style={{
              padding: '20px', borderRadius: 'var(--radius-m)', background: 'var(--bg-2)',
              border: '1px solid var(--border)', color: 'var(--text-muted)', marginBottom: 32,
              fontSize: '0.9rem',
            }}>
              Aucune fiche ne correspond exactement à vos critères pour l'instant.{' '}
              <Link href="/especes" style={{ color: 'var(--teal)' }}>Voir toutes les espèces →</Link>
            </div>
          )}
          </SectionRepliable>

          {/* Setups prêts à l'emploi */}
          {resultats.presets.length === 0 && style && (
            <div style={{
              padding: '16px 18px', borderRadius: 'var(--radius-m)', background: 'var(--bg-2)',
              border: '1px solid var(--border)', color: 'var(--text-muted)', marginBottom: 32, fontSize: '0.88rem', lineHeight: 1.55,
            }}>
              {resultats.raisonSansSetup ? `${resultats.raisonSansSetup} ` : 'Aucun setup prêt à l’emploi ne correspond à ce choix pour votre niveau et ce volume. '}
              Les espèces compatibles ci-dessus restent utilisables, ou modifiez vos réponses (volume, style).
            </div>
          )}

          {resultats.presets.length > 0 && (
            <SectionRepliable
              id="setups" icone="cuve" titre="Setups prêts à l'emploi"
              resume={resultats.presetsRepli
                ? `Votre style ne tient pas dans ce bac : ${resultats.presets.length} autre${resultats.presets.length > 1 ? 's' : ''} idée${resultats.presets.length > 1 ? 's' : ''} à la place`
                : `${resultats.presets.length} association${resultats.presets.length > 1 ? 's' : ''} d'espèces, en photos`}
              ouvert={ouvertes.includes('setups')} onBascule={basculerSection}
            >
              {resultats.presetsRepli && resultats.raisonSansSetup && (
                // Style choisi impossible dans ce bac : on explique, puis on propose d'autres styles.
                <div style={{
                  padding: '12px 14px', borderRadius: 'var(--radius-s)', marginBottom: 12,
                  background: 'rgba(47,217,190,0.06)', border: '1px solid rgba(47,217,190,0.3)',
                  fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text)',
                }}>
                  {resultats.raisonSansSetup}{' '}
                  <strong style={{ color: 'var(--teal)' }}>À la place, voici ce qui fonctionne dans votre bac.</strong>
                </div>
              )}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 16, marginTop: 0 }}>
                {resultats.presets.length > 1 ? 'Des associations construites' : 'Une association construite'}{resultats.presetsRepli ? ' pour votre bac, dans d\u2019autres styles' : ' à partir de vos choix'}
                {typeBac && volume ? ` (${[
                  TYPES_BAC.find((t) => t.id === typeBac)?.label,
                  VOLUMES_BAC[typeBac].find((v) => v.id === resultats.volume)?.label,
                  (resultats.presetsRepli ? undefined : STYLES[typeBac].find((x) => x.id === style)?.label)?.replace(/^./, (c) => c.toLowerCase()),
                ].filter(Boolean).join(', ').replace(/\s+/g, ' ')})` : ''}.
                {' '}Les espèces d&apos;un même setup partagent la même température et un pH commun : vous pouvez les prendre telles quelles.
              </p>
              <div className="setup-grille">
                {resultats.presets.map((p) => (
                  <CarteSetup key={p.id} p={p} />
                ))}
              </div>
            </SectionRepliable>
          )}

          {/* Application : après le détail du projet, pour que le haut de page montre d'abord le projet */}
          <div className="projet-carte" style={{ marginBottom: 32 }}>
            <div className="projet-tete">
              <h2 className="projet-titre" style={{ fontSize: '1.1rem' }}>Trouvez tout ça d&apos;occasion</h2>
              <div className="projet-note" style={{ marginTop: 4 }}>
                {annoncesArrondi ? `${annoncesArrondi} annonces` : 'Des annonces'} entre aquariophiles passionnés sur l&apos;application Aquatopia : matériel, poissons, plantes, près de chez vous.
              </div>
            </div>
            <DownloadButton className="projet-cta">
              <span className="bloc-repliable-icone" aria-hidden="true"><Icone nom="mobile" size={20} /></span>
              <span className="projet-cta-texte">
                <span className="projet-cta-titre">Télécharger l&apos;application</span>
                <span className="projet-cta-sous">Gratuite — achetez, échangez ou adoptez près de chez vous</span>
              </span>
              <span className="projet-cta-fleche" aria-hidden="true"><ArrowRight size={18} strokeWidth={2.4} /></span>
            </DownloadButton>
          </div>

        </section>
      )}
    </div>
  );
}
