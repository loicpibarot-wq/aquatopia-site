import { type Assistant, QUESTION_MILIEU, QUESTION_VOLUME, fourchette, milieuDe, volumeDe } from './types';

export const ASSISTANT: Assistant = {
  titre: 'Un filtre de dos pour votre bac ?',
  questions: [QUESTION_MILIEU(['douce', 'mer']), QUESTION_VOLUME],
  recommandation: (r) => {
    const mer = milieuDe(r) === 'mer';
    const volume = volumeDe(r);
    const chiffre = { label: 'Débit de la pompe de retour', valeur: fourchette(volume, 4, 6, 'l/h') };

    if (mer) {
      if (volume > 250) {
        return {
          verdict: 'non',
          verdictTexte: "Le filtre de dos n'est pas le bon choix ici",
          titre: 'Décantation (sump) sous le meuble',
          chiffre: { label: 'Pompe de remontée', valeur: fourchette(volume, 3, 5, 'l/h') },
          conseils: [
            'À ce volume, le compartiment arrière manque de place pour un écumeur adapté et les réacteurs.',
            'La décantation ajoute du volume d’eau et rend les paramètres plus stables.',
          ],
        };
      }
      return {
        verdict: volume > 200 ? 'possible' : 'oui',
        verdictTexte: volume > 200 ? 'Le filtre de dos est possible' : 'Le filtre de dos est un bon choix',
        titre: volume < 60 ? 'Nano-récifal tout-en-un avec filtre de dos' : 'Bac récifal tout-en-un avec filtre de dos',
        chiffre,
        conseils: [
          'Vérifiez qu’un écumeur adapté à votre volume tient dans le compartiment.',
          'Ajoutez une ou deux pompes de brassage : le retour seul ne suffit pas à brasser le bac.',
          volume < 60
            ? "Un osmolateur est très utile : dans un petit volume, l'évaporation fait vite varier la salinité."
            : "Complétez l'évaporation chaque jour, ou installez un osmolateur dans le dernier compartiment.",
        ],
      };
    }

    if (volume > 200) {
      return {
        verdict: 'non',
        verdictTexte: "Le filtre de dos n'est pas le bon choix ici",
        titre: 'Filtre externe, ou décantation',
        chiffre: { label: 'Débit à viser', valeur: fourchette(volume, 4, 6, 'l/h') },
        conseils: ['À ce volume, un compartiment arrière manque de place pour les masses filtrantes.'],
      };
    }
    return {
      verdict: volume > 150 ? 'possible' : 'oui',
      verdictTexte: volume > 150 ? 'Le filtre de dos est possible' : 'Le filtre de dos est un bon choix',
      titre: 'Filtre de dos avec pompe de retour réglable',
      chiffre,
      conseils: [
        'Garnissez les compartiments dans l’ordre : mousse, ouate, puis masses biologiques.',
        volume > 150
          ? 'Pour un bac bien peuplé, un filtre externe offrira plus de place pour les masses filtrantes.'
          : 'Le prélèvement en surface par le peigne garde une eau claire et sans film gras.',
      ],
    };
  },
};
