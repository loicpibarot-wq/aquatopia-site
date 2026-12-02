// Page « Combien coûte un aquarium ? » (/budget-aquarium).
// Les prix du matériel viennent du simulateur (genererSetup) : une seule source
// de prix pour tout le site. Ce module ajoute le coût mensuel et la FAQ de la page.
import { genererSetup, type Budget, type TypeBac, type VolumeBac } from '@/lib/configurateur';

export const GAMMES: { id: Budget; label: string; desc: string }[] = [
  { id: 'eco', label: 'Économique', desc: 'Entrée de gamme, le strict nécessaire' },
  { id: 'moyen', label: 'Équilibré', desc: 'Bon rapport qualité-prix' },
  { id: 'haut', label: 'Haut de gamme', desc: 'Matériel de marque, le meilleur' },
];

/**
 * Coût mensuel indicatif (électricité, nourriture, produits d'entretien, sel en eau de mer),
 * hors achat d'animaux et hors panne. Ordres de grandeur avec un kWh autour de 0,20 €.
 */
export const COUT_MENSUEL: Record<TypeBac, Record<VolumeBac, [number, number]>> = {
  'douce-plante': { nano: [5, 10], moyen: [10, 20], grand: [20, 40], 'tres-grand': [40, 80] },
  'douce-biotope': { nano: [5, 10], moyen: [8, 18], grand: [18, 35], 'tres-grand': [35, 70] },
  marin: { nano: [20, 40], moyen: [40, 80], grand: [80, 150], 'tres-grand': [150, 300] },
  bassin: { nano: [10, 20], moyen: [20, 45], grand: [45, 100], 'tres-grand': [100, 250] },
};

/** Même calcul que le simulateur : l'occasion revient à environ 45 à 55 % du prix neuf. */
export function prixOccasion(min: number, max: number): [number, number] {
  return [Math.round((min * 0.45) / 10) * 10, Math.round((max * 0.55) / 10) * 10];
}

export interface EstimationBudget {
  neuf: [number, number];
  occasion: [number, number];
  mensuel: [number, number];
  lignes: { categorie: string; item: string }[];
}

export function estimerBudget(typeBac: TypeBac, volume: VolumeBac, gamme: Budget): EstimationBudget {
  const setup = genererSetup('Debutant', typeBac, volume, gamme);
  return {
    neuf: [setup.budgetMin, setup.budgetMax],
    occasion: prixOccasion(setup.budgetMin, setup.budgetMax),
    mensuel: COUT_MENSUEL[typeBac][volume],
    lignes: setup.lignes.map((l) => ({ categorie: l.categorie, item: l.item })),
  };
}

export const FAQ_BUDGET: { question: string; reponse: string }[] = [
  {
    question: 'Combien coûte un aquarium pour débuter ?',
    reponse:
      "Pour un premier aquarium d'eau douce de 60 à 100 litres bien équipé (cuve, filtre, chauffage, éclairage, sol), comptez environ 260 à 600 € en neuf. En achetant le matériel d'occasion entre particuliers, le même projet revient souvent à moitié prix. Ajoutez ensuite les poissons et les plantes, qui coûtent de quelques euros à quelques dizaines d'euros pièce.",
  },
  {
    question: 'Combien coûte un aquarium d’eau de mer ?',
    reponse:
      "Un aquarium récifal coûte nettement plus cher qu'un aquarium d'eau douce : comptez environ 450 à 1 100 € pour un nano, et 1 100 à 3 000 € pour un bac de 80 à 300 litres, bien plus en haut de gamme. L'écumeur, l'éclairage adapté aux coraux, le brassage et l'osmoseur représentent l'essentiel du budget.",
  },
  {
    question: 'Combien coûte un aquarium par mois ?',
    reponse:
      "En eau douce, l'électricité, la nourriture et les produits d'entretien coûtent en général 5 à 20 € par mois pour un bac de moins de 200 litres. En eau de mer, il faut plutôt compter 40 à 80 € par mois pour un bac moyen, à cause de l'éclairage, du brassage et du sel.",
  },
  {
    question: 'Quelle consommation électrique pour un aquarium ?',
    reponse:
      "Le chauffage consomme le plus, surtout en hiver, suivi de l'éclairage et de la filtration. Un aquarium tropical de 100 litres consomme en moyenne 15 à 30 kWh par mois, soit environ 3 à 6 € d'électricité. Un couvercle bien fermé et une pièce chauffée réduisent nettement la facture.",
  },
  {
    question: 'Acheter son matériel d’aquarium d’occasion, est-ce une bonne idée ?',
    reponse:
      "Oui pour la cuve, le meuble, l'éclairage, le filtre et le décor, qui durent des années : on économise souvent 40 à 60 %. Vérifiez l'étanchéité de la cuve (remplissez-la avant de payer si possible) et faites tourner le filtre et le chauffage devant vous. Le sol nutritif et les produits d'entretien s'achètent plutôt neufs.",
  },
  {
    question: 'Combien coûte un bassin de jardin ?',
    reponse:
      "Un petit bassin de terrasse (moins de 1 000 litres) revient à environ 300 à 900 € avec la pompe, le filtre et l'UV. Un bassin pour carpes koï, qui demande au moins 5 000 litres et 1,30 m de profondeur, dépasse vite 3 000 €, hors creusement.",
  },
];
