// Supabase renvoie au plus 1 000 lignes par requête, même avec `.limit(5000)` :
// au-delà, les annonces les plus anciennes disparaissaient sans erreur du plan
// du site et des pages locales. On lit donc par tranches, jusqu'à la dernière.
const TAILLE = 1000;
const MAX_TRANCHES = 50;

type Reponse = { data: unknown[] | null; error: unknown };

// `requete` doit avoir un tri stable (terminer par l'id). Une annonce publiée ou
// retirée entre deux tranches peut décaler la lecture : on écarte les doublons par id.
export async function lireTout<T extends { id: number }>(requete: (de: number, a: number) => PromiseLike<Reponse>): Promise<T[]> {
  const res: T[] = [];
  const vus = new Set<number>();
  for (let i = 0; i < MAX_TRANCHES; i++) {
    const { data, error } = await requete(i * TAILLE, (i + 1) * TAILLE - 1);
    if (error) throw error;
    const lot = (data ?? []) as T[];
    for (const x of lot) if (!vus.has(x.id)) { vus.add(x.id); res.push(x); }
    if (lot.length < TAILLE) break;
  }
  return res;
}
