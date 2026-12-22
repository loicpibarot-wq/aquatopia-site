// Registre des assistants : clé = slug de la fiche matériel.
import type { Assistant } from './types';
import { ASSISTANT_FILTRE_EXTERNE } from './filtre-externe';
import { ASSISTANT as aimantAntiAlgues } from './aimant-anti-algues';
import { ASSISTANT as aquarium } from './aquarium';
import { ASSISTANT as aspirateurDeSol } from './aspirateur-de-sol';
import { ASSISTANT as bacheDeBassin } from './bache-de-bassin';
import { ASSISTANT as chauffage } from './chauffage';
import { ASSISTANT as ciseauxAquascaping } from './ciseaux-aquascaping';
import { ASSISTANT as decantationSump } from './decantation-sump';
import { ASSISTANT as distributeurNourriture } from './distributeur-nourriture';
import { ASSISTANT as eclairageLedEauDouce } from './eclairage-led-eau-douce';
import { ASSISTANT as eclairageLedRecifal } from './eclairage-led-recifal';
import { ASSISTANT as ecumeur } from './ecumeur';
import { ASSISTANT as epuisette } from './epuisette';
import { ASSISTANT as filtreDeBassin } from './filtre-de-bassin';
import { ASSISTANT as filtreDeDos } from './filtre-de-dos';
import { ASSISTANT as filtreEponge } from './filtre-eponge';
import { ASSISTANT as filtreInterne } from './filtre-interne';
import { ASSISTANT as kitCo2 } from './kit-co2';
import { ASSISTANT as kitTestsEau } from './kit-tests-eau';
import { ASSISTANT as meubleAquarium } from './meuble-aquarium';
import { ASSISTANT as osmolateur } from './osmolateur';
import { ASSISTANT as osmoseur } from './osmoseur';
import { ASSISTANT as pincesAquascaping } from './pinces-aquascaping';
import { ASSISTANT as pompeAAir } from './pompe-a-air';
import { ASSISTANT as pompeDeBassin } from './pompe-de-bassin';
import { ASSISTANT as pompeDeBrassage } from './pompe-de-brassage';
import { ASSISTANT as pompeDeRemontee } from './pompe-de-remontee';
import { ASSISTANT as pompeDoseuse } from './pompe-doseuse';
import { ASSISTANT as refractometre } from './refractometre';
import { ASSISTANT as spatuleASable } from './spatule-a-sable';
import { ASSISTANT as sterilisateurUv } from './sterilisateur-uv';
import { ASSISTANT as thermometre } from './thermometre';
import { ASSISTANT as ventilateurRefroidisseur } from './ventilateur-refroidisseur';

export const ASSISTANTS: Record<string, Assistant> = {
  'filtre-externe': ASSISTANT_FILTRE_EXTERNE,
  'aimant-anti-algues': aimantAntiAlgues,
  'aquarium': aquarium,
  'aspirateur-de-sol': aspirateurDeSol,
  'bache-de-bassin': bacheDeBassin,
  'chauffage': chauffage,
  'ciseaux-aquascaping': ciseauxAquascaping,
  'decantation-sump': decantationSump,
  'distributeur-nourriture': distributeurNourriture,
  'eclairage-led-eau-douce': eclairageLedEauDouce,
  'eclairage-led-recifal': eclairageLedRecifal,
  'ecumeur': ecumeur,
  'epuisette': epuisette,
  'filtre-de-bassin': filtreDeBassin,
  'filtre-de-dos': filtreDeDos,
  'filtre-eponge': filtreEponge,
  'filtre-interne': filtreInterne,
  'kit-co2': kitCo2,
  'kit-tests-eau': kitTestsEau,
  'meuble-aquarium': meubleAquarium,
  'osmolateur': osmolateur,
  'osmoseur': osmoseur,
  'pinces-aquascaping': pincesAquascaping,
  'pompe-a-air': pompeAAir,
  'pompe-de-bassin': pompeDeBassin,
  'pompe-de-brassage': pompeDeBrassage,
  'pompe-de-remontee': pompeDeRemontee,
  'pompe-doseuse': pompeDoseuse,
  'refractometre': refractometre,
  'spatule-a-sable': spatuleASable,
  'sterilisateur-uv': sterilisateurUv,
  'thermometre': thermometre,
  'ventilateur-refroidisseur': ventilateurRefroidisseur,
};
