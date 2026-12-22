import Link from 'next/link';
import type { Espece } from '@/lib/especes';

// « Le matériel pour <espèce> » : 2 à 4 repères calculés depuis la fiche (volume, température,
// lumière, courant), chacun renvoyant vers la fiche matériel correspondante. Mêmes règles que les
// assistants des fiches matériel : chauffage ≈ 1 W par litre, filtre 4 à 6 fois le volume par heure.

type Repere = { titre: string; valeur: string; detail: string; href: string };

const n = (x: number) => Math.round(x).toLocaleString('fr-FR');
const arr = (x: number) => (x >= 1000 ? Math.round(x / 100) * 100 : Math.round(x / 10) * 10);

function reperes(e: Espece): Repere[] {
  const f = e.fiche;
  if (!f) return [];
  const mer = ['Poissons marins', 'Invertébrés marins', 'Coraux et anémones', 'Macroalgues marines'].includes(e.categorie);
  const bassin = e.categorie === 'Bassin' || (f.tempMin !== null && f.tempMin <= 10);
  const v = f.volumeMinLitres;
  const r: Repere[] = [];

  if (bassin) {
    if (v && v >= 300) {
      r.push({ titre: 'Pompe de bassin', valeur: `${n(arr(v / 2))} à ${n(arr(v))} l/h`, detail: `pour brasser ${n(v)} L en 1 à 2 heures`, href: '/materiel/pompe-de-bassin' });
      r.push({ titre: 'Filtre de bassin', valeur: `prévu pour ${n(arr(v * 1.5))} L et plus`, detail: 'un filtre un peu surdimensionné garde l’eau claire', href: '/materiel/filtre-de-bassin' });
    }
    r.push({ titre: 'Stérilisateur UV', valeur: 'contre l’eau verte', detail: 'utile au printemps et en été', href: '/materiel/sterilisateur-uv' });
    return r.slice(0, 3);
  }

  // Chauffage
  if (f.tempMin !== null && f.tempMax !== null && v) {
    if (f.tempMax <= 22) {
      r.push({ titre: 'Chauffage', valeur: 'pas nécessaire', detail: `espèce d’eau fraîche (${f.tempMin} à ${f.tempMax} °C) : un thermomètre suffit`, href: '/materiel/thermometre' });
    } else {
      r.push({ titre: 'Chauffage', valeur: `environ ${n(arr(v))} W`, detail: `pour ${n(v)} L à ${f.tempMin}–${f.tempMax} °C, dans une pièce chauffée`, href: '/materiel/chauffage' });
    }
    if (f.tempMax >= 28 || f.tempMax <= 22) {
      r.push({ titre: 'Ventilateur', valeur: 'à prévoir l’été', detail: `au-delà de ${f.tempMax} °C, l’eau devient trop chaude pour cette espèce`, href: '/materiel/ventilateur-refroidisseur' });
    }
  }

  // Filtration / brassage
  if (v) {
    if (mer) {
      const courant = f.corail?.courant;
      const [a, b] = courant === 'Fort' ? [30, 50] : courant === 'Faible' ? [10, 20] : [20, 30];
      r.push({ titre: 'Brassage', valeur: `${n(arr(v * a))} à ${n(arr(v * b))} l/h`, detail: `courant ${courant ? courant.toLowerCase() : 'modéré'}, réparti sur deux pompes`, href: '/materiel/pompe-de-brassage' });
      r.push({ titre: 'Écumeur', valeur: `prévu pour ${n(arr(v * 1.5))} L et plus`, detail: 'c’est lui qui filtre en eau de mer', href: '/materiel/ecumeur' });
    } else if (e.categorie !== 'Plantes') {
      r.push({
        titre: v >= 60 ? 'Filtre externe' : 'Filtre interne',
        valeur: `${n(arr(v * 4))} à ${n(arr(v * 6))} l/h`,
        detail: /betta|combattant|scalaire|voile/i.test(e.nomCommun)
          ? 'réglé au minimum : cette espèce n’aime pas le courant'
          : `débit à viser pour ${n(v)} L`,
        href: v >= 60 ? '/materiel/filtre-externe' : '/materiel/filtre-interne',
      });
    }
  }

  // Lumière
  const lumiere = f.plante?.lumiere ?? f.corail?.lumiere;
  if (lumiere) {
    if (mer) r.push({ titre: 'Éclairage', valeur: `lumière ${lumiere.toLowerCase()}`, detail: 'une rampe LED récifale adaptée aux coraux', href: '/materiel/eclairage-led-recifal' });
    else {
      r.push({ titre: 'Éclairage', valeur: `lumière ${lumiere.toLowerCase()}`, detail: 'une rampe LED adaptée aux plantes', href: '/materiel/eclairage-led-eau-douce' });
      if (lumiere === 'Forte') r.push({ titre: 'CO2', valeur: 'conseillé', detail: 'les plantes exigeantes poussent bien mieux avec du CO2', href: '/materiel/kit-co2' });
    }
  }
  if (e.categorie === 'Plantes') {
    r.push({ titre: 'Ciseaux', valeur: 'pour la taille', detail: 'des ciseaux longs taillent sans arracher les racines', href: '/materiel/ciseaux-aquascaping' });
  }
  return r.slice(0, 4);
}

export default function MaterielEspece({ espece }: { espece: Espece }) {
  const liste = reperes(espece);
  if (liste.length < 2) return null;
  return (
    <section className="materiel-espece" aria-labelledby="materiel-espece-titre">
      <h2 id="materiel-espece-titre">Le matériel pour {espece.nomCommun}</h2>
      <div className="materiel-espece-grille">
        {liste.map((m) => (
          <Link key={m.titre} href={m.href} className="materiel-espece-carte">
            <span>{m.titre}</span>
            <strong>{m.valeur}</strong>
            <em>{m.detail}</em>
          </Link>
        ))}
      </div>
    </section>
  );
}
