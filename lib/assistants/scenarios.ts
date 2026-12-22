// Pages « Quel <matériel> pour un aquarium de N litres ? » : on fait tourner l'assistant de la fiche
// pour un volume donné, sur toutes les combinaisons de réponses, afin d'afficher un tableau de cas.
import { ASSISTANTS } from './index';
import type { Milieu, OptionAssistant, QuestionAssistant, Recommandation, Reponses } from './types';

export type Scenario = { conditions: string[]; reco: Recommandation; reponses: Reponses };

const optionsDe = (q: QuestionAssistant, r: Reponses): OptionAssistant[] =>
  q.type === 'volume' ? [] : typeof q.options === 'function' ? q.options(r) : q.options;

/** Volumes proposés en pages dédiées. */
export const VOLUMES_AQUARIUM = [20, 30, 54, 60, 80, 100, 120, 150, 200, 240, 300, 400, 500];
export const VOLUMES_BASSIN = [1000, 2000, 3000, 5000, 10000, 20000];

export const slugVolume = (v: number) => `${v}-litres`;
export const volumeDuSlug = (s: string) => {
  const m = /^(\d+)-litres$/.exec(s);
  return m ? Number(m[1]) : null;
};

function milieuxAutorises(volume: number): Milieu[] {
  return volume >= 1000 ? ['bassin'] : ['douce', 'mer'];
}

/** Toutes les combinaisons de réponses pour ce volume (au plus ~12 cas). */
export function scenarios(slug: string, volume: number): Scenario[] {
  const a = ASSISTANTS[slug];
  if (!a) return [];
  const resultat: Scenario[] = [];
  const autorises = milieuxAutorises(volume);

  const explorer = (r: Reponses, conditions: string[]) => {
    if (resultat.length >= 12) return;
    const visibles = a.questions.filter((q) => !q.si || q.si(r));
    const q = visibles.find((x) => !(x.id in r));
    if (!q) {
      resultat.push({ conditions, reco: a.recommandation(r), reponses: r });
      return;
    }
    if (q.type === 'volume') {
      const milieuQ = q.milieu ? q.milieu(r) : (r.milieu as Milieu | undefined) ?? 'douce';
      if (!autorises.includes(milieuQ)) return;
      explorer({ ...r, [q.id]: volume }, conditions);
      return;
    }
    let options = optionsDe(q, r);
    if (q.id === 'milieu') options = options.filter((o) => autorises.includes(o.id as Milieu));
    for (const o of options) explorer({ ...r, [q.id]: o.id }, [...conditions, o.label]);
  };
  explorer({}, []);
  // Une page volume n'a de sens que si l'assistant demande le volume.
  return resultat.filter((s) => Object.values(s.reponses).includes(volume));
}

/** Le volume change-t-il vraiment la recommandation ? (sinon, pas de pages par volume) */
export function dependDuVolume(slug: string, bassin: boolean): boolean {
  const [v1, v2] = bassin ? [1000, 10000] : [60, 300];
  const s1 = scenarios(slug, v1);
  const s2 = scenarios(slug, v2);
  if (!s1.length || !s2.length) return false;
  return JSON.stringify(s1.map((s) => [s.reco.titre, s.reco.chiffre])) !== JSON.stringify(s2.map((s) => [s.reco.titre, s.reco.chiffre]));
}

/** Pages volume à générer : [slug, volume]. */
export function pagesVolume(): { slug: string; volume: number }[] {
  const pages: { slug: string; volume: number }[] = [];
  for (const slug of Object.keys(ASSISTANTS)) {
    if (dependDuVolume(slug, false)) for (const v of VOLUMES_AQUARIUM) if (scenarios(slug, v).length) pages.push({ slug, volume: v });
    if (dependDuVolume(slug, true)) for (const v of VOLUMES_BASSIN) if (scenarios(slug, v).length) pages.push({ slug, volume: v });
  }
  return pages;
}
