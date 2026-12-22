// Fiches matériel : un type de matériel par fiche, sans marque. Une fiche = un fichier dans lib/fiches-materiel/.
// Angle propre à Aquatopia : à quoi ça sert, quelle taille, et ce qu'il faut vérifier pour l'acheter d'occasion.
// `offresNeuf` est prévu pour plus tard (liens marchands) : vide pour l'instant.
export type { FicheMateriel, OffreNeuf } from './fiches-materiel/types';
import type { FicheMateriel } from './fiches-materiel/types';
import { FICHE as aimantAntiAlgues } from './fiches-materiel/aimant-anti-algues';
import { FICHE as aquarium } from './fiches-materiel/aquarium';
import { FICHE as aspirateurDeSol } from './fiches-materiel/aspirateur-de-sol';
import { FICHE as bacheDeBassin } from './fiches-materiel/bache-de-bassin';
import { FICHE as chauffage } from './fiches-materiel/chauffage';
import { FICHE as ciseauxAquascaping } from './fiches-materiel/ciseaux-aquascaping';
import { FICHE as decantationSump } from './fiches-materiel/decantation-sump';
import { FICHE as distributeurNourriture } from './fiches-materiel/distributeur-nourriture';
import { FICHE as eclairageLedEauDouce } from './fiches-materiel/eclairage-led-eau-douce';
import { FICHE as eclairageLedRecifal } from './fiches-materiel/eclairage-led-recifal';
import { FICHE as ecumeur } from './fiches-materiel/ecumeur';
import { FICHE as epuisette } from './fiches-materiel/epuisette';
import { FICHE as filtreDeBassin } from './fiches-materiel/filtre-de-bassin';
import { FICHE as filtreDeDos } from './fiches-materiel/filtre-de-dos';
import { FICHE as filtreEponge } from './fiches-materiel/filtre-eponge';
import { FICHE as filtreExterne } from './fiches-materiel/filtre-externe';
import { FICHE as filtreInterne } from './fiches-materiel/filtre-interne';
import { FICHE as kitCo2 } from './fiches-materiel/kit-co2';
import { FICHE as kitTestsEau } from './fiches-materiel/kit-tests-eau';
import { FICHE as meubleAquarium } from './fiches-materiel/meuble-aquarium';
import { FICHE as osmolateur } from './fiches-materiel/osmolateur';
import { FICHE as osmoseur } from './fiches-materiel/osmoseur';
import { FICHE as pincesAquascaping } from './fiches-materiel/pinces-aquascaping';
import { FICHE as pompeAAir } from './fiches-materiel/pompe-a-air';
import { FICHE as pompeDeBassin } from './fiches-materiel/pompe-de-bassin';
import { FICHE as pompeDeBrassage } from './fiches-materiel/pompe-de-brassage';
import { FICHE as pompeDeRemontee } from './fiches-materiel/pompe-de-remontee';
import { FICHE as pompeDoseuse } from './fiches-materiel/pompe-doseuse';
import { FICHE as refractometre } from './fiches-materiel/refractometre';
import { FICHE as spatuleASable } from './fiches-materiel/spatule-a-sable';
import { FICHE as sterilisateurUv } from './fiches-materiel/sterilisateur-uv';
import { FICHE as thermometre } from './fiches-materiel/thermometre';
import { FICHE as ventilateurRefroidisseur } from './fiches-materiel/ventilateur-refroidisseur';

export const FICHES_MATERIEL: FicheMateriel[] = [
  aimantAntiAlgues,
  aquarium,
  aspirateurDeSol,
  bacheDeBassin,
  chauffage,
  ciseauxAquascaping,
  decantationSump,
  distributeurNourriture,
  eclairageLedEauDouce,
  eclairageLedRecifal,
  ecumeur,
  epuisette,
  filtreDeBassin,
  filtreDeDos,
  filtreEponge,
  filtreExterne,
  filtreInterne,
  kitCo2,
  kitTestsEau,
  meubleAquarium,
  osmolateur,
  osmoseur,
  pincesAquascaping,
  pompeAAir,
  pompeDeBassin,
  pompeDeBrassage,
  pompeDeRemontee,
  pompeDoseuse,
  refractometre,
  spatuleASable,
  sterilisateurUv,
  thermometre,
  ventilateurRefroidisseur,
];

export const RUBRIQUES_MATERIEL = [
  'Aquarium et meuble', 'Filtration', 'Chauffage et température', 'Éclairage', 'Air et brassage',
  'Plantes et aquascaping', 'Eau', 'Eau de mer', 'Entretien', 'Bassin',
];

export function ficheMaterielParSlug(slug: string): FicheMateriel | undefined {
  return FICHES_MATERIEL.find((f) => f.slug === slug);
}
