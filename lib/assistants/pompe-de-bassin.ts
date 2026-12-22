import { type Assistant, type OptionAssistant, type Recommandation, QUESTION_VOLUME, fourchette, volumeDe } from './types';

const PEUPLEMENTS: (OptionAssistant & { facteur: [number, number] })[] = [
  { id: 'sans', label: 'Sans poissons ou très peu', facteur: [0.3, 0.5], image: '/especes/iris-des-marais.webp' },
  { id: 'rouges', label: 'Poissons rouges', facteur: [0.5, 1], image: '/especes/poisson-rouge-carassin-dore.webp' },
  { id: 'koi', label: 'Carpes koï', facteur: [1, 1.5], image: '/especes/carpe-koi.webp' },
];

/** Le débit annoncé est mesuré sans hauteur : on le majore selon la hauteur à franchir. */
const HAUTEURS: (OptionAssistant & { majoration: number })[] = [
  { id: 'bas', label: 'Filtre posé au bord (moins de 50 cm)', majoration: 1.35 },
  { id: 'moyen', label: 'Filtre ou cascade à 0,5 à 1,5 m', majoration: 1.6 },
  { id: 'haut', label: 'Cascade haute (plus de 1,5 m)', majoration: 2 },
];

export const ASSISTANT: Assistant = {
  titre: 'Quelle pompe pour votre bassin ?',
  questions: [
    {
      id: 'peuplement',
      type: 'cartes',
      libelle: 'Quels habitants ?',
      options: PEUPLEMENTS,
    },
    { id: QUESTION_VOLUME.id, type: 'volume', libelle: QUESTION_VOLUME.libelle, milieu: () => 'bassin' },
    {
      id: 'hauteur',
      type: 'boutons',
      libelle: "Jusqu'où la pompe doit-elle monter l'eau ?",
      options: HAUTEURS,
    },
  ],
  recommandation: (r): Recommandation => {
    const volume = typeof r.volume === 'number' ? r.volume : volumeDe({ milieu: 'bassin' });
    const p = PEUPLEMENTS.find((x) => x.id === r.peuplement) ?? PEUPLEMENTS[1];
    const h = HAUTEURS.find((x) => x.id === r.hauteur) ?? HAUTEURS[0];
    const reel = fourchette(volume, p.facteur[0], p.facteur[1], 'l/h');
    const annonce = fourchette(volume, p.facteur[0] * h.majoration, p.facteur[1] * h.majoration, 'l/h');

    const conseils: string[] = [
      `Débit réel à obtenir : ${reel}. Vérifiez sur la courbe de la pompe le débit à votre hauteur, pas le chiffre maximal.`,
    ];
    if (p.id === 'koi') {
      conseils.push(
        volume < 5000
          ? "Pour des koï, le bassin est trop petit : comptez au moins 5 000 litres, puis environ 1 000 litres de plus par koï adulte."
          : 'Avec des koï, préférez un modèle économe : il tourne jour et nuit, et la différence se voit vite sur la facture.',
      );
    } else if (p.id === 'sans') {
      conseils.push("Sans poissons, une petite pompe suffit pour éviter l'eau stagnante ; ce sont surtout les plantes qui épurent.");
    } else {
      conseils.push('Prenez une pompe un peu forte et bridez-la avec un robinet plutôt qu’une pompe trop juste.');
    }
    conseils.push("Branchez-la sur une prise étanche protégée par un différentiel de 30 mA, et débranchez-la avant toute intervention.");

    if (p.id === 'koi' && volume < 5000) {
      return {
        verdict: 'possible',
        verdictTexte: 'La pompe ne suffira pas à elle seule',
        titre: 'Agrandir le bassin avant de choisir la pompe',
        chiffre: { label: 'Débit annoncé à viser', valeur: annonce },
        conseils,
      };
    }
    return {
      verdict: 'oui',
      verdictTexte: p.id === 'sans' ? 'Une petite pompe suffit' : 'La pompe est indispensable',
      titre: p.id === 'koi' ? 'Pompe de bassin économe, gros débit' : 'Pompe de bassin immergée',
      chiffre: { label: 'Débit annoncé à viser', valeur: annonce },
      conseils,
    };
  },
};
