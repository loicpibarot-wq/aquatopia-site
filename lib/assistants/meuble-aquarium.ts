import { type Assistant, QUESTION_VOLUME, volumeDe, nombre, arrondi } from './types';

export const ASSISTANT: Assistant = {
  titre: 'Quel meuble pour votre aquarium ?',
  questions: [
    { ...QUESTION_VOLUME, libelle: 'Quel est le volume de votre aquarium ?' },
    {
      id: 'rangement',
      type: 'boutons',
      libelle: 'Que rangerez-vous dans le meuble ?',
      options: [
        { id: 'peu', label: 'Peu de chose (produits, nourriture)' },
        { id: 'externe', label: 'Un filtre externe' },
        { id: 'sump', label: 'Une décantation (sump)' },
      ],
    },
    {
      id: 'sol',
      type: 'boutons',
      libelle: 'Sur quel sol sera-t-il posé ?',
      options: [
        { id: 'dalle', label: 'Dalle béton (rez-de-chaussée, carrelage sur dalle)' },
        { id: 'plancher', label: 'Plancher en bois ou étage ancien' },
      ],
      si: (r) => volumeDe(r) >= 150,
    },
  ],
  recommandation: (r) => {
    const volume = volumeDe(r);
    const poids = arrondi(volume * 1.3);
    const chiffre = { label: 'Poids total à supporter', valeur: `environ ${nombre(poids)} kg` };
    const conseils: string[] = [];

    if (r.rangement === 'sump') {
      conseils.push("Choisissez un meuble ouvert à l'arrière ou sans montant central, assez haut à l'intérieur pour sortir l'écumeur, avec un caisson bien protégé de l'humidité.");
    } else if (r.rangement === 'externe') {
      conseils.push('Vérifiez la hauteur intérieure et les passages de tuyaux à l’arrière : le filtre doit pouvoir s’ouvrir sans sortir du meuble.');
    }

    if (volume < 30) {
      return {
        verdict: 'possible',
        verdictTexte: 'Un meuble dédié n’est pas obligatoire',
        titre: 'Un meuble ordinaire, massif et stable, peut suffire',
        chiffre,
        conseils: [
          "Le plateau doit être plan, de niveau et au moins aussi grand que le bac. Évitez les étagères murales.",
          ...conseils,
          'Protégez le dessus du meuble : la moindre éclaboussure fait gonfler l’aggloméré.',
        ].slice(0, 3),
      };
    }

    let titre = "Meuble conçu pour l'aquarium, aux dimensions exactes du bac";
    if (volume >= 400) {
      titre = 'Meuble renforcé ou structure métallique, prévus pour cette charge';
    }
    if (r.sol === 'plancher') {
      conseils.push(`Avec environ ${nombre(poids)} kg, placez le bac contre un mur porteur et demandez l'avis d'un professionnel du bâtiment avant de le remplir.`);
    } else {
      conseils.push('Contrôlez le niveau dans les deux sens et glissez une plaque de mousse fine sous un bac sans cadre.');
    }
    conseils.push('La charge maximale annoncée par le fabricant doit dépasser ce poids.');

    return {
      verdict: r.sol === 'plancher' ? 'possible' : 'oui',
      verdictTexte: r.sol === 'plancher' ? 'Un meuble dédié, et un plancher à vérifier' : 'Un meuble dédié est indispensable',
      titre,
      chiffre,
      conseils: conseils.slice(0, 3),
    };
  },
};
