import { type Assistant, type OptionAssistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe } from './types';

const USAGES: Record<string, OptionAssistant[]> = {
  douce: [
    { id: 'aerer', label: 'Aérer le bac (chaleur, bac très peuplé)' },
    { id: 'filtre', label: 'Faire tourner un filtre à mousse' },
    { id: 'secours', label: 'Avoir une aération de secours en cas de coupure' },
  ],
  mer: [
    { id: 'principal', label: 'Aérer le bac principal' },
    { id: 'quarantaine', label: 'Bac de quarantaine ou bac hôpital' },
    { id: 'secours', label: 'Avoir une aération de secours en cas de coupure' },
  ],
  bassin: [
    { id: 'hiver', label: 'Garder un trou dans la glace en hiver' },
    { id: 'ete', label: "Oxygéner l'eau en été" },
  ],
};

const SECURITE = "Placez la pompe au-dessus du niveau de l'eau, ou ajoutez un clapet anti-retour, pour que l'eau ne redescende pas dedans en cas de coupure.";

export const ASSISTANT: Assistant = {
  titre: 'Quelle pompe à air pour votre bac ?',
  questions: [
    QUESTION_MILIEU(),
    QUESTION_VOLUME,
    {
      id: 'usage',
      type: 'boutons',
      libelle: 'À quoi va-t-elle servir ?',
      options: (r) => USAGES[milieuDe(r)],
    },
  ],
  caseACocher: { id: 'co2', label: "J'injecte du CO2 pour mes plantes", si: (r) => milieuDe(r) === 'douce' && r.usage !== 'secours' },
  recommandation: (r) => {
    const milieu = milieuDe(r);
    const volume = volumeDe(r);

    if (milieu === 'bassin') {
      const debit = fourchette(volume, 0.1, 0.2, 'l/h');
      const electrique = 'Branchez-la sur une prise extérieure étanche protégée par un différentiel de 30 mA, et gardez la pompe au sec, à l’abri.';
      if (r.usage === 'hiver') {
        return {
          verdict: 'oui',
          verdictTexte: 'La pompe à air est un bon choix',
          titre: 'Petite pompe à air, diffuseur à mi-profondeur',
          chiffre: { label: "Débit d'air suffisant", valeur: '100 à 300 l/h' },
          conseils: [
            "Il s'agit seulement de garder une ouverture dans la glace : inutile de prendre une grosse pompe.",
            "Placez le diffuseur à mi-profondeur, jamais au fond : les poissons se reposent dans l'eau plus chaude du fond.",
            electrique,
          ],
        };
      }
      return {
        verdict: 'oui',
        verdictTexte: 'La pompe à air est un bon choix',
        titre: 'Pompe à air de bassin avec plusieurs diffuseurs',
        chiffre: { label: "Débit d'air à viser", valeur: debit },
        conseils: [
          "Faites-la tourner surtout la nuit et par temps orageux : c'est au petit matin que l'oxygène est au plus bas.",
          'Répartissez deux ou trois diffuseurs plutôt qu’un seul gros.',
          electrique,
        ],
      };
    }

    const debit = fourchette(volume, 1, 2, 'l/h');

    if (r.usage === 'secours') {
      return {
        verdict: 'oui',
        verdictTexte: 'Une pompe de secours est une bonne idée',
        titre: 'Petite pompe à air à piles ou rechargeable',
        chiffre: { label: "Débit d'air à viser", valeur: debit },
        conseils: [
          "Une coupure arrête le filtre et l'aération : une pompe à piles permet de tenir plusieurs heures.",
          'Testez-la deux fois par an et gardez des piles neuves à côté.',
        ],
      };
    }

    if (milieu === 'mer') {
      if (r.usage === 'quarantaine') {
        return {
          verdict: 'oui',
          verdictTexte: 'La pompe à air est un bon choix',
          titre: 'Pompe à air avec diffuseur, ou filtre à mousse',
          chiffre: { label: "Débit d'air à viser", valeur: debit },
          conseils: [
            "Un bac de quarantaine n'a souvent pas d'écumeur : le bulleur assure l'oxygénation, surtout pendant un traitement.",
            SECURITE,
          ],
        };
      }
      return {
        verdict: 'non',
        verdictTexte: 'Pas besoin de bulleur ici',
        titre: 'Écumeur et brassage orienté vers la surface',
        conseils: [
          "L'écumeur injecte déjà beaucoup d'air, et le brassage renouvelle la surface : c'est suffisant.",
          'Les bulles projettent des embruns salés sur le couvercle et la rampe LED.',
          "Si l'oxygène manque, orientez une pompe de brassage vers la surface.",
        ],
      };
    }

    const conseils: string[] = [];
    let verdict: 'oui' | 'possible' | 'non' = 'oui';
    let verdictTexte = 'La pompe à air est un bon choix';
    let titre = 'Pompe à air avec diffuseur';
    let chiffre = { label: "Débit d'air à viser", valeur: debit };

    if (r.usage === 'filtre') {
      if (volume > 150) {
        verdict = 'possible';
        verdictTexte = 'Possible, en complément';
        titre = 'Filtre classique, avec un filtre à mousse en appoint';
        conseils.push("Au-delà de 150 litres, un filtre à mousse seul ne suffit plus : gardez-le en appoint, à côté d'un filtre externe.");
      } else {
        const filtres = volume > 80 ? 2 : 1;
        titre = filtres === 2 ? 'Pompe à air à deux sorties et deux filtres à mousse' : 'Pompe à air et un filtre à mousse';
        chiffre = { label: "Débit d'air à viser", valeur: filtres === 2 ? '100 à 200 l/h' : '50 à 100 l/h' };
        conseils.push("Son aspiration douce est idéale pour les alevins et les crevettes ; un robinet de réglage permet d'ajuster le courant.");
      }
    } else {
      verdict = 'possible';
      verdictTexte = 'Utile, mais pas toujours indispensable';
      conseils.push("Si le rejet du filtre agite déjà bien la surface, le bulleur apporte peu. Il devient utile au-dessus de 28 °C, dans un bac très peuplé ou pendant un traitement.");
    }
    if (r.co2 === true) conseils.push("Avec du CO2, faites tourner le bulleur seulement la nuit (avec une minuterie) : le jour, il chasserait le CO2 utile aux plantes.");
    conseils.push(SECURITE);
    return { verdict, verdictTexte, titre, chiffre, conseils: conseils.slice(0, 3) };
  },
};
