import { type Assistant, type OptionAssistant, QUESTION_MILIEU, milieuDe, nombre, arrondi } from './types';

type Projet = OptionAssistant & { min: number; ideal: number; format: string; verdict: 'oui' | 'possible'; conseil: string };

const PROJETS: Record<'douce' | 'mer', Projet[]> = {
  douce: [
    {
      id: 'crevettes',
      label: 'Crevettes ou un Betta seul',
      image: '/especes/crevette-red-cherry.webp',
      min: 30,
      ideal: 54,
      format: '40 à 60 cm de long',
      verdict: 'oui',
      conseil: "Un nano de 20 à 30 litres est possible, mais l'eau y change très vite : en débutant, un 54 litres est bien plus facile à tenir.",
    },
    {
      id: 'banc',
      label: 'Petits poissons en groupe',
      image: '/especes/black-neon-tetra.webp',
      min: 54,
      ideal: 100,
      format: '60 à 80 cm de long',
      verdict: 'oui',
      conseil: 'Un bac long offre plus de place de nage et plus de surface pour les échanges avec l’air qu’un bac haut.',
    },
    {
      id: 'cichlides',
      label: 'Scalaires ou cichlidés',
      image: '/especes/cichlide-zebre-du-malawi.webp',
      min: 200,
      ideal: 250,
      format: '120 cm de long, 50 cm de haut pour les Scalaires',
      verdict: 'oui',
      conseil: "Les cichlidés du Malawi demandent environ 120 cm de long, les Scalaires au moins 50 cm de hauteur d'eau.",
    },
    {
      id: 'rouges',
      label: 'Poissons rouges',
      image: '/especes/poisson-rouge-carassin-dore.webp',
      min: 200,
      ideal: 300,
      format: '120 cm de long au moins',
      verdict: 'possible',
      conseil: 'Les poissons rouges communs dépassent 25 cm et salissent beaucoup : un bassin de jardin leur convient mieux qu’un aquarium.',
    },
  ],
  mer: [
    {
      id: 'nano',
      label: 'Crevettes, gobies et coraux mous',
      image: '/especes/gobie-crevette.webp',
      min: 60,
      ideal: 100,
      format: '60 à 80 cm de long',
      verdict: 'possible',
      conseil: "Sous 60 litres, la salinité et la température bougent très vite : un nano récifal est plutôt un deuxième bac qu'un premier.",
    },
    {
      id: 'clowns',
      label: 'Poissons-clowns et coraux',
      image: '/especes/poisson-clown-ocellaris.webp',
      min: 100,
      ideal: 200,
      format: '80 à 120 cm de long',
      verdict: 'oui',
      conseil: 'De 100 à 250 litres, c’est le bon compromis entre stabilité, budget et entretien pour un premier bac récifal.',
    },
    {
      id: 'chirurgiens',
      label: 'Poissons chirurgiens',
      image: '/especes/chirurgien-bleu.webp',
      min: 400,
      ideal: 500,
      format: '150 cm de long au moins',
      verdict: 'possible',
      conseil: 'Les chirurgiens nagent beaucoup et grandissent : la longueur du bac compte autant que le volume.',
    },
  ],
};

export const ASSISTANT: Assistant = {
  titre: 'Quel aquarium pour votre projet ?',
  questions: [
    QUESTION_MILIEU(['douce', 'mer']),
    {
      id: 'projet',
      type: 'cartes',
      libelle: 'Quels habitants voulez-vous accueillir ?',
      options: (r) => PROJETS[milieuDe(r) === 'mer' ? 'mer' : 'douce'],
    },
  ],
  caseACocher: { id: 'debutant', label: "C'est mon premier aquarium" },
  recommandation: (r) => {
    const liste = PROJETS[milieuDe(r) === 'mer' ? 'mer' : 'douce'];
    const p = liste.find((x) => x.id === r.projet) ?? liste[1];
    const debutant = r.debutant === true;
    const conseils: string[] = [p.conseil];
    let verdict: 'oui' | 'possible' | 'non' = p.verdict;
    let volume = p.ideal;

    if (debutant && p.id === 'crevettes') volume = 54;
    if (debutant && (p.id === 'chirurgiens' || p.id === 'nano')) {
      verdict = 'non';
    }
    const poids = nombre(arrondi(volume * 1.3));
    conseils.push(`Rempli et décoré, un bac de ${nombre(volume)} litres pèse environ ${poids} kg : prévoyez un meuble conçu pour l'aquarium.`);
    if (debutant) conseils.push("D'occasion, vérifiez les joints de silicone et faites un test d'étanchéité de 48 heures avant de lancer le cycle.");

    if (verdict === 'non') {
      return {
        verdict,
        verdictTexte: 'Pas idéal pour un premier bac',
        titre: 'Commencez par un récifal de 100 à 250 litres, avec des poissons-clowns',
        chiffre: { label: 'Volume conseillé pour débuter', valeur: '100 à 250 litres' },
        conseils: [p.conseil, 'Un volume plus grand vous laisse le temps de réagir quand un paramètre bouge.'],
      };
    }

    return {
      verdict,
      verdictTexte: verdict === 'oui' ? 'Un aquarium adapté est facile à trouver' : 'Possible, avec un grand volume',
      titre: `Aquarium de ${nombre(volume)} litres environ, ${p.format}`,
      chiffre: { label: 'Volume minimum', valeur: `${nombre(p.min)} litres` },
      conseils: conseils.slice(0, 3),
    };
  },
};
