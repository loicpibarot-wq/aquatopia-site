// Aire de répartition naturelle des espèces, pour la carte « D'où vient cette espèce ? »
// des fiches. Pays : codes numériques ISO 3166 (ceux de lib/carte-pays.json).
// Seule l'aire d'origine compte, jamais les pays où l'espèce a été introduite.
// Données établies espèce par espèce d'après FishBase, SeaLifeBase, POWO (Kew),
// AlgaeBase, WoRMS et l'UICN (décembre 2026).

export interface OrigineEspece {
  pays: string[];
  // Cœur de l'aire, déjà projeté sur la carte (x, y) : centre d'un lac, île…
  repere?: number[];
  texte: string;
  milieu: string;
  source: string;
}

export const ORIGINES_ESPECES: Record<string, OrigineEspece> = {
  "guppy": {
    "pays": [
      "862",
      "780",
      "328",
      "740",
      "076"
    ],
    "texte": "Nord de l'Amérique du Sud : Venezuela, Trinité, Guyana, Suriname et nord du Brésil (aussi la Barbade et la Guyane). Les guppys d'aquarium sont des formes d'élevage de cette espèce sauvage.",
    "milieu": "Petits cours d'eau, fossés, mares et bords de rivières à l'eau chaude, souvent peu profonde et envahie de végétation, parfois légèrement saumâtre.",
    "source": "FishBase",
    "repere": [
      329,
      230
    ]
  },
  "molly-voile-noir": {
    "pays": [
      "484",
      "320",
      "084",
      "222",
      "340",
      "558",
      "188",
      "591",
      "170"
    ],
    "texte": "Amérique centrale, du Mexique à la Colombie : Mexique, Guatemala, Belize, Salvador, Honduras, Nicaragua, Costa Rica, Panama et Colombie. Le molly noir à voile est une forme d'élevage (souvent croisée avec d'autres mollys) de cette espèce sauvage.",
    "milieu": "Rivières, lagunes côtières et estuaires chauds, en eau douce dure ou légèrement saumâtre, riches en algues.",
    "source": "FishBase",
    "repere": [
      252,
      209
    ]
  },
  "platy": {
    "pays": [
      "484",
      "320",
      "084"
    ],
    "texte": "Amérique centrale, versant atlantique : du sud du Mexique (Veracruz) au nord du Belize, en passant par le Guatemala.",
    "milieu": "Sources chaudes, canaux, fossés et marais à eau lente, fond vaseux et berges très végétalisées.",
    "source": "FishBase",
    "repere": [
      246,
      197
    ]
  },
  "xipho-porte-epee": {
    "pays": [
      "484",
      "320",
      "084",
      "340"
    ],
    "texte": "Amérique centrale, versant atlantique : du Mexique (Veracruz) au Guatemala, au Belize et au Honduras. Les xiphos de couleur vendus en animalerie sont des formes d'élevage de cette espèce sauvage.",
    "milieu": "Rivières, ruisseaux et sources à courant modéré, souvent bien végétalisés, ainsi que les marais et canaux.",
    "source": "FishBase",
    "repere": [
      250,
      201
    ]
  },
  "tetra-neon": {
    "pays": [
      "604",
      "170",
      "076"
    ],
    "texte": "Haut Amazone : Pérou, Colombie et Brésil (bassins du Putumayo, du haut Solimões et affluents).",
    "milieu": "Petits ruisseaux forestiers aux eaux noires ou claires, acides et très douces, à l'ombre de la forêt.",
    "source": "FishBase",
    "repere": [
      302,
      267
    ]
  },
  "tetra-cardinal": {
    "pays": [
      "862",
      "170",
      "076"
    ],
    "texte": "Amérique du Sud, haut Orénoque et bassin du rio Negro : Venezuela, Colombie et Brésil.",
    "milieu": "Ruisseaux et zones inondées de forêt, à l'eau noire très douce, acide et ombragée.",
    "source": "FishBase",
    "repere": [
      315,
      251
    ]
  },
  "tetra-citron": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : bassin du rio Tapajós, au Brésil (Amazonie).",
    "milieu": "Rivières et ruisseaux forestiers à l'eau douce, chaude et calme, le long des berges riches en végétation et en bois immergé.",
    "source": "FishBase",
    "repere": [
      345,
      273
    ]
  },
  "tetra-rouge-minor": {
    "pays": [
      "076",
      "068",
      "600",
      "032",
      "604"
    ],
    "texte": "Amérique du Sud, bassins de l'Amazone, du Guaporé et du Paraguay : Brésil, Bolivie, Paraguay, Argentine et Pérou.",
    "milieu": "Eaux calmes ou stagnantes, près de la surface entre les tiges des plantes émergées des bras morts et des marais.",
    "source": "FishBase",
    "repere": [
      340,
      302
    ]
  },
  "tetra-empereur": {
    "pays": [
      "170"
    ],
    "texte": "Amérique du Sud, ouest de la Colombie : bassins des rios Atrato et San Juan, sur le versant Pacifique.",
    "milieu": "Petits cours d'eau forestiers calmes, à l'eau douce et légèrement acide, riches en végétation et en bois morts.",
    "source": "FishBase",
    "repere": [
      286,
      239
    ]
  },
  "corydoras-de-sterba": {
    "pays": [
      "076",
      "068"
    ],
    "texte": "Amérique du Sud, bassin du rio Guaporé (haut Madeira) : Brésil et Bolivie.",
    "milieu": "Petits cours d'eau et bras de rivière à fond sableux ou limoneux, eau chaude, souvent sous le couvert de la forêt.",
    "source": "FishBase",
    "repere": [
      326,
      299
    ]
  },
  "corydoras-bronze": {
    "pays": [
      "780",
      "862",
      "170",
      "328",
      "740",
      "076",
      "604",
      "218",
      "068",
      "600",
      "032"
    ],
    "texte": "Amérique du Sud, de la Colombie et Trinité jusqu'au bassin du Río de la Plata (Brésil, Pérou, Paraguay, Argentine…) ; espèce probablement composée de plusieurs formes proches.",
    "milieu": "Ruisseaux, bras morts et zones calmes à fond sableux ou vaseux, souvent peu profonds.",
    "source": "FishBase",
    "repere": [
      334,
      296
    ]
  },
  "corydoras-panda": {
    "pays": [
      "604"
    ],
    "texte": "Amérique du Sud, haut Amazone : Pérou (bassins de l'Ucayali et de la Pachitea).",
    "milieu": "Petits cours d'eau claire et assez fraîche au pied des Andes, sur fond de sable fin.",
    "source": "FishBase",
    "repere": [
      292,
      288
    ]
  },
  "corydoras-pygmee": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : bassin du rio Madeira, affluent de l'Amazone, au Brésil.",
    "milieu": "Bords calmes des rivières et bras morts, en petits groupes près du fond et entre les plantes, en eau chaude et douce.",
    "source": "FishBase",
    "repere": [
      328,
      283
    ]
  },
  "combattant-betta": {
    "pays": [
      "764",
      "116",
      "418",
      "704"
    ],
    "texte": "Asie du Sud-Est, bassins du Mékong et de la Chao Phraya : Thaïlande, Cambodge, Laos et Vietnam. Les bettas à grandes nageoires sont des formes d'élevage de cette espèce sauvage.",
    "milieu": "Rizières, marais, fossés et mares peu profonds, à l'eau chaude, calme et très végétalisée.",
    "source": "FishBase",
    "repere": [
      780,
      210
    ]
  },
  "scalaire": {
    "pays": [
      "604",
      "170",
      "076",
      "328"
    ],
    "texte": "Amérique du Sud, bassin de l'Amazone (Pérou, Colombie, Brésil : Ucayali, Solimões, Amazone), rivières de l'Amapá, rio Oyapock (Guyane) et rivière Essequibo (Guyana). Les formes voile et colorées sont issues de cette espèce sauvage.",
    "milieu": "Marécages et zones inondées à la végétation aquatique et riveraine dense, eau chaude et calme.",
    "source": "FishBase",
    "repere": [
      327,
      268
    ]
  },
  "discus": {
    "pays": [
      "076",
      "604",
      "170"
    ],
    "texte": "Amérique du Sud, bassin de l'Amazone : Brésil, Pérou et Colombie. Les discus colorés du commerce sont des formes d'élevage issues de cette espèce.",
    "milieu": "Bras morts, lacs de plaine inondée et berges encombrées de racines et de branches, à l'eau chaude, douce et acide, peu courante.",
    "source": "FishBase",
    "repere": [
      333,
      268
    ]
  },
  "gourami-nain": {
    "pays": [
      "586",
      "356",
      "050"
    ],
    "texte": "Sous-continent indien : Pakistan, nord de l'Inde et Bangladesh (plaines du Gange et du Brahmapoutre).",
    "milieu": "Eaux calmes et très végétalisées : étangs, rizières, fossés et cours d'eau lents.",
    "source": "FishBase",
    "repere": [
      739,
      179
    ]
  },
  "gourami-perle": {
    "pays": [
      "764",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : sud de la Thaïlande, Malaisie péninsulaire, Sumatra et Bornéo (Indonésie).",
    "milieu": "Marais et tourbières de plaine à l'eau acide et calme, riches en végétation.",
    "source": "FishBase",
    "repere": [
      790,
      252
    ]
  },
  "gourami-miel": {
    "pays": [
      "356",
      "050"
    ],
    "texte": "Asie du Sud : nord-est de l'Inde (Assam, Bengale-Occidental) et Bangladesh, dans les bassins du Gange et du Brahmapoutre.",
    "milieu": "Étangs, mares, fossés et plaines inondées à l'eau calme, chaude et très végétalisée.",
    "source": "FishBase",
    "repere": [
      744,
      178
    ]
  },
  "danio-zebre": {
    "pays": [
      "356",
      "050",
      "524",
      "586",
      "104"
    ],
    "texte": "Asie du Sud : Inde, Bangladesh, Népal, Pakistan et Myanmar, surtout dans les bassins du Gange et du Brahmapoutre.",
    "milieu": "Ruisseaux lents, rizières, mares et bordures de rivières peu profondes, en eau claire et végétalisée.",
    "source": "FishBase",
    "repere": [
      733,
      179
    ]
  },
  "danio-leopard": {
    "pays": [
      "586",
      "356",
      "050",
      "524",
      "104"
    ],
    "texte": "Asie du Sud : Pakistan, Inde, Bangladesh, Népal et Myanmar (signalé au Bhoutan). Le danio léopard est une forme d'élevage du danio zébré (Danio rerio).",
    "milieu": "Ruisseaux, canaux, fossés, mares et rizières, à l'eau lente ou stagnante et peu profonde.",
    "source": "FishBase",
    "repere": [
      728,
      179
    ]
  },
  "barbus-de-sumatra": {
    "pays": [
      "360",
      "458"
    ],
    "texte": "Asie du Sud-Est : Indonésie (Sumatra et Bornéo), présence signalée aussi dans la partie malaisienne de Bornéo.",
    "milieu": "Ruisseaux et rivières claires ou teintées de forêt, à courant faible à modéré, avec végétation et bois immergé.",
    "source": "FishBase",
    "repere": [
      790,
      259
    ]
  },
  "barbus-cerise": {
    "pays": [
      "144"
    ],
    "texte": "Endémique du Sri Lanka, dans la zone humide du sud-ouest (bassins de la Kelani à la Nilwala).",
    "milieu": "Petits cours d'eau ombragés et peu profonds de forêt, à fond de vase et de feuilles mortes, au courant faible.",
    "source": "FishBase",
    "repere": [
      723,
      235
    ]
  },
  "barbus-rose": {
    "pays": [
      "356",
      "524",
      "050",
      "586"
    ],
    "texte": "Asie du Sud : nord de l'Inde, Népal, Bangladesh et Pakistan.",
    "milieu": "Cours d'eau, lacs et étangs de plaine, eaux calmes à faible courant et bien végétalisées.",
    "source": "FishBase",
    "repere": [
      724,
      173
    ]
  },
  "loche-clown": {
    "pays": [
      "360"
    ],
    "texte": "Asie du Sud-Est : îles de Sumatra et de Bornéo, en Indonésie.",
    "milieu": "Rivières de plaine à l'eau claire ou noire, avec des migrations saisonnières vers les zones inondées ; se cache entre les racines et les pierres.",
    "source": "FishBase",
    "repere": [
      798,
      260
    ]
  },
  "loche-kuhli": {
    "pays": [
      "360"
    ],
    "texte": "Asie du Sud-Est : île de Java (Indonésie), au sens strict. Les « kuhli » vendus en aquarium sont souvent Pangio semicincta, une espèce proche de Malaisie, Sumatra et Bornéo.",
    "milieu": "Ruisseaux de collines et canaux de forêt de plaine et de tourbières, eau douce acide, fond de feuilles mortes et de sable.",
    "source": "FishBase / Catalog of Fishes (Kottelat & Widjanarti 2005)",
    "repere": [
      806,
      280
    ]
  },
  "ancistrus-plecos-commun": {
    "pays": [
      "591",
      "170",
      "862",
      "328",
      "740",
      "218",
      "604",
      "068",
      "076",
      "600",
      "032"
    ],
    "texte": "Les Ancistrus vivent en Amérique du Sud tropicale, du Panama au nord de l'Argentine, surtout dans le bassin amazonien. L'ancistrus « commun » d'aquarium est une forme d'élevage dont l'espèce d'origine exacte n'est pas établie.",
    "milieu": "Rivières et ruisseaux souvent courants, où ils broutent les algues sur les pierres et les bois immergés.",
    "source": "FishBase",
    "repere": [
      333,
      283
    ]
  },
  "pleco-commun": {
    "pays": [
      "328",
      "740"
    ],
    "texte": "Amérique du Sud, rivières côtières des Guyanes : Guyana, Suriname et Guyane française.",
    "milieu": "Rivières et cours inférieurs à fond rocheux ou sableux, jusque dans les eaux légèrement saumâtres des estuaires.",
    "source": "FishBase",
    "repere": [
      343,
      241
    ]
  },
  "kribensis": {
    "pays": [
      "566",
      "120"
    ],
    "texte": "Afrique de l'Ouest : basses terres côtières du sud du Nigeria (delta du Niger) et de l'extrême ouest du Cameroun.",
    "milieu": "Cours d'eau lents et bras de delta végétalisés, parfois légèrement saumâtres, aux eaux douces et chaudes.",
    "source": "FishBase",
    "repere": [
      520,
      242
    ]
  },
  "apistogramma-cacatuoides": {
    "pays": [
      "604",
      "170",
      "076"
    ],
    "texte": "Amérique du Sud, haut Amazone : Pérou, Colombie et ouest du Brésil (bassins de l'Ucayali et de l'Amazone).",
    "milieu": "Petits affluents, bras morts et rives calmes, sur fond de feuilles mortes et de bois.",
    "source": "FishBase",
    "repere": [
      299,
      272
    ]
  },
  "poisson-arc-en-ciel": {
    "pays": [
      "360"
    ],
    "texte": "Nouvelle-Guinée : lacs Ajamaru et leurs affluents, péninsule du Vogelkop (Papouasie occidentale, Indonésie). Aire très restreinte.",
    "milieu": "Lacs et ruisseaux à l'eau claire, dure et chaude, riches en plantes aquatiques.",
    "source": "FishBase",
    "repere": [
      869,
      261
    ]
  },
  "killie-nothobranchius": {
    "pays": [
      "508"
    ],
    "texte": "Afrique australe : Mozambique, plaines inondables du bas Pungwe et du bas Zambèze.",
    "milieu": "Mares et marais temporaires des plaines inondables, qui s'assèchent complètement à la saison sèche (les œufs survivent dans la boue).",
    "source": "FishBase",
    "repere": [
      596,
      317
    ]
  },
  "otocinclus": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : sud-est du Brésil, région de Rio de Janeiro. Attention, les otocinclus vendus sous ce nom appartiennent souvent à d'autres espèces (O. vittatus, O. macrospilus…).",
    "milieu": "Petits cours d'eau côtiers clairs et végétalisés, où il broute les algues sur les plantes et les pierres.",
    "source": "FishBase",
    "repere": [
      382,
      331
    ]
  },
  "rasbora-arlequin": {
    "pays": [
      "764",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : sud de la Thaïlande, Malaisie péninsulaire, Singapour et Sumatra (Indonésie).",
    "milieu": "Ruisseaux et marais de forêt tourbeuse, à l'eau très douce, acide et sombre, riche en feuilles mortes et végétation.",
    "source": "FishBase",
    "repere": [
      786,
      247
    ]
  },
  "rasbora-tete-de-cuivre": {
    "pays": [
      "586",
      "356",
      "050",
      "104",
      "764"
    ],
    "texte": "Asie du Sud et du Sud-Est : Pakistan, Inde, Bangladesh, Myanmar et Thaïlande (rasbora du Gange).",
    "milieu": "Rivières, canaux et étangs de plaine, en eau douce et parfois légèrement saumâtre, chaude et calme.",
    "source": "FishBase",
    "repere": [
      739,
      183
    ]
  },
  "poisson-chat-de-verre": {
    "pays": [
      "764"
    ],
    "texte": "Asie du Sud-Est : Thaïlande péninsulaire et du sud-est (absent du centre du pays) ; une mention à Penang (Malaisie) reste à confirmer.",
    "milieu": "Rivières claires à courant modéré, en bancs près des berges et des plantes.",
    "source": "FishBase",
    "repere": [
      779,
      226
    ]
  },
  "poisson-archer": {
    "pays": [
      "356",
      "050",
      "104",
      "764",
      "116",
      "704",
      "458",
      "096",
      "360",
      "608",
      "626",
      "598",
      "036",
      "090",
      "548"
    ],
    "texte": "Indo-Pacifique ouest : de l'Inde aux Philippines, jusqu'au nord de l'Australie, aux îles Salomon et au Vanuatu.",
    "milieu": "Mangroves et estuaires à l'eau saumâtre, remonte aussi les cours d'eau douce ; chasse les insectes sur la végétation des berges en crachant un jet d'eau.",
    "source": "FishBase",
    "repere": [
      821,
      257
    ]
  },
  "ram-papiliochromis": {
    "pays": [
      "862",
      "170"
    ],
    "texte": "Amérique du Sud, llanos du bassin de l'Orénoque : Venezuela et Colombie.",
    "milieu": "Mares, lagunes et bras calmes des savanes inondables, eau chaude, douce et acide, fond sableux et végétation dense.",
    "source": "FishBase",
    "repere": [
      311,
      233
    ]
  },
  "poisson-chat-pictus": {
    "pays": [
      "170",
      "862",
      "604",
      "076",
      "218"
    ],
    "texte": "Amérique du Sud : bassins de l'Amazone et de l'Orénoque (Colombie, Venezuela, Pérou, Brésil, Équateur).",
    "milieu": "Grands fleuves et leurs affluents, sur fonds sableux, en eau chaude et plutôt courante.",
    "source": "FishBase",
    "repere": [
      316,
      263
    ]
  },
  "requin-arc-en-ciel": {
    "pays": [
      "764",
      "418",
      "116",
      "704"
    ],
    "texte": "Asie du Sud-Est, bassins du Mékong, de la Chao Phraya et de la Mae Klong : Thaïlande, Laos, Cambodge et Vietnam.",
    "milieu": "Rivières à fond sablonneux ou rocheux ; descend dans les plaines inondées à la saison des pluies.",
    "source": "FishBase",
    "repere": [
      784,
      209
    ]
  },
  "requin-a-queue-rouge": {
    "pays": [
      "764"
    ],
    "texte": "Asie du Sud-Est : bassin de la Chao Phraya, Thaïlande ; quasiment éteint à l'état sauvage.",
    "milieu": "Rivières et plaines inondées à fond rocheux ou sableux, eau chaude courante.",
    "source": "FishBase",
    "repere": [
      777,
      207
    ]
  },
  "poisson-lune-metynnis": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : bassin du rio Tapajós, au Brésil (Amazonie).",
    "milieu": "Bras latéraux herbeux des rivières, en eau douce, chaude et acide, souvent en bancs.",
    "source": "FishBase",
    "repere": [
      345,
      273
    ]
  },
  "poisson-hachette": {
    "pays": [
      "076",
      "604",
      "170",
      "218"
    ],
    "texte": "Amérique du Sud, bassin de l'Amazone (bas, moyen et haut cours) et rivière Caquetá : Brésil, Pérou, Colombie et Équateur.",
    "milieu": "Juste sous la surface des petits cours d'eau forestiers et zones inondées, en eau douce acide et ombragée.",
    "source": "FishBase",
    "repere": [
      319,
      267
    ]
  },
  "anableps-poisson-a-quatre-yeux": {
    "pays": [
      "780",
      "862",
      "328",
      "740",
      "076"
    ],
    "texte": "Côte nord de l'Amérique du Sud : de Trinidad et du Venezuela jusqu'au delta de l'Amazone au Brésil (Guyana, Suriname, Guyane).",
    "milieu": "Estuaires, lagunes et mangroves, surtout en eau douce mais aussi saumâtre, nageant en bancs à la surface des vasières.",
    "source": "FishBase",
    "repere": [
      344,
      239
    ]
  },
  "poisson-couteau": {
    "pays": [
      "862",
      "170",
      "218",
      "604",
      "068",
      "076",
      "600",
      "328",
      "740"
    ],
    "texte": "Amérique du Sud, de l'Orénoque au bassin Paraná-Paraguay en passant par toute l'Amazonie : Venezuela, Colombie, Équateur, Pérou, Bolivie, Brésil, Paraguay et Guyanes.",
    "milieu": "Rivières à courant, souvent près du fond et parmi les racines et la végétation des berges, actif la nuit.",
    "source": "FishBase",
    "repere": [
      333,
      276
    ]
  },
  "poisson-elephant-mormyridae": {
    "pays": [
      "566",
      "204",
      "562",
      "148",
      "120",
      "140",
      "178",
      "180"
    ],
    "texte": "Afrique de l'Ouest et centrale : bassins du Niger, de l'Ogun, du lac Tchad, du Cameroun et du Congo.",
    "milieu": "Rivières troubles et lentes au fond vaseux, riches en racines et en cachettes ; surtout actif la nuit.",
    "source": "FishBase",
    "repere": [
      545,
      244
    ]
  },
  "raie-d-eau-douce-potamotrygon-motoro": {
    "pays": [
      "076",
      "170",
      "862",
      "604",
      "068",
      "218",
      "600",
      "032",
      "858",
      "740"
    ],
    "texte": "Amérique du Sud, bassins de l'Amazone, de l'Orénoque et du Paraná-Paraguay : Brésil, Colombie, Venezuela, Pérou, Bolivie, Équateur, Paraguay, Argentine et Uruguay.",
    "milieu": "Fonds sableux ou vaseux des rivières et des lagunes, où elle s'enfouit à l'affût.",
    "source": "FishBase",
    "repere": [
      339,
      289
    ]
  },
  "arowana-asiatique": {
    "pays": [
      "116",
      "704",
      "764",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : péninsule Malaise, Sumatra et Bornéo ; présence ancienne dans le bassin du Mékong (Thaïlande, Cambodge, Vietnam) incertaine. Les variétés de couleur correspondent à des populations différentes.",
    "milieu": "Rivières lentes, lacs et marais forestiers à l'eau noire, en surface près des berges couvertes de végétation.",
    "source": "FishBase",
    "repere": [
      801,
      254
    ]
  },
  "esturgeon-nain": {
    "pays": [
      "643",
      "804",
      "642",
      "100",
      "688",
      "348",
      "703",
      "040",
      "191",
      "498",
      "398",
      "276"
    ],
    "texte": "Europe de l'Est et Sibérie : bassins du Danube, de la mer Noire, de la mer d'Azov et de la Caspienne, et grands fleuves sibériens (Ob, Ienisseï) ; Russie, Ukraine, Roumanie, Bulgarie, Serbie, Hongrie, Slovaquie, Autriche, Croatie, Moldavie, Kazakhstan, Allemagne (haut Danube, très rare).",
    "milieu": "Grands fleuves au courant soutenu, près du fond, sur graviers et sable.",
    "source": "FishBase",
    "repere": [
      598,
      96
    ]
  },
  "carpe-koi": {
    "pays": [
      "156",
      "704",
      "418"
    ],
    "texte": "Asie de l'Est : Chine, Vietnam et Laos, du bassin de l'Amour à celui du fleuve Rouge. La koï est une forme d'élevage japonaise de cette carpe sauvage.",
    "milieu": "Grands fleuves lents, lacs et plaines inondables, eau douce parfois un peu saumâtre, fonds vaseux.",
    "source": "FishBase",
    "repere": [
      795,
      166
    ]
  },
  "poisson-rouge-carassin-dore": {
    "pays": [
      "156"
    ],
    "texte": "Asie de l'Est : Chine (bassins du Yangtsé et voisins), d'où vient la forme sauvage grise. Le poisson rouge est une forme domestique sélectionnée en Chine depuis plus de mille ans.",
    "milieu": "Eaux calmes et tièdes : étangs, lacs de plaine, bras morts et canaux riches en végétation, à fond vaseux.",
    "source": "FishBase",
    "repere": [
      802,
      160
    ]
  },
  "tanche": {
    "pays": [
      "250",
      "276",
      "528",
      "056",
      "756",
      "040",
      "380",
      "616",
      "203",
      "703",
      "348",
      "642",
      "100",
      "688",
      "191",
      "804",
      "112",
      "440",
      "428",
      "233",
      "208",
      "752",
      "246",
      "643",
      "398"
    ],
    "texte": "Europe et Asie occidentale, jusqu'en Sibérie occidentale ; indigène en France. Sa présence est plus ancienne mais d'origine discutée dans la péninsule Ibérique et les îles Britanniques.",
    "milieu": "Étangs, lacs et bras morts aux eaux calmes, chaudes en été, au fond vaseux et riche en végétation.",
    "source": "FishBase",
    "repere": [
      560,
      90
    ]
  },
  "vairon": {
    "pays": [
      "250",
      "276",
      "826",
      "752",
      "578",
      "246",
      "616",
      "040",
      "756",
      "203",
      "056",
      "528",
      "208",
      "643"
    ],
    "texte": "Europe tempérée, de la France à la Russie : espèce indigène en France ; « Phoxinus phoxinus » a été scindé en plusieurs espèces proches, l'aire exacte selon la révision est donc à prendre au sens large.",
    "milieu": "Ruisseaux et rivières d'eau fraîche, claire et bien oxygénée, sur graviers ; aussi lacs froids.",
    "source": "FishBase",
    "repere": [
      536,
      90
    ]
  },
  "loche-de-bassin": {
    "pays": [
      "156",
      "158",
      "410",
      "408",
      "392",
      "643",
      "704"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan, Corée, Japon, extrême-est de la Russie, jusqu'au nord du Vietnam.",
    "milieu": "Rizières, étangs, fossés et rivières lentes à fond vaseux, où elle s'enfouit ; supporte une eau pauvre en oxygène.",
    "source": "FishBase",
    "repere": [
      804,
      150
    ]
  },
  "ide-melanote": {
    "pays": [
      "250",
      "056",
      "528",
      "276",
      "208",
      "578",
      "752",
      "246",
      "616",
      "203",
      "040",
      "348",
      "703",
      "642",
      "804",
      "112",
      "440",
      "428",
      "233",
      "643",
      "398",
      "688"
    ],
    "texte": "Europe du Nord et de l'Est jusqu'en Sibérie, au nord des Alpes et des Pyrénées : du nord-est de la France et du bassin du Rhin jusqu'à la Russie. L'ide mélanote (dorée) est une forme d'élevage de cette espèce sauvage, présente naturellement en France.",
    "milieu": "Grandes rivières lentes, fleuves, lacs et estuaires peu salés, en eau fraîche.",
    "source": "FishBase",
    "repere": [
      571,
      80
    ]
  },
  "amour-blanc": {
    "pays": [
      "156",
      "643"
    ],
    "texte": "Asie de l'Est : est de la Chine et extrême-orient russe (bassin de l'Amour). Introduit dans le monde entier, il ne se reproduit pas en France.",
    "milieu": "Lacs, étangs, bras morts et grands fleuves lents riches en végétation, dont il broute les plantes.",
    "source": "FishBase",
    "repere": [
      807,
      150
    ]
  },
  "poisson-clown-ocellaris": {
    "pays": [
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "036"
    ],
    "texte": "Indo-Pacifique oriental : mer d'Andaman, Thaïlande, Malaisie, Singapour, Indonésie, Philippines, Taïwan, îles Ryukyu (Japon) et nord de l'Australie.",
    "milieu": "Récifs coralliens et lagons peu profonds, vivant en couple ou en petit groupe dans une anémone hôte.",
    "source": "FishBase",
    "repere": [
      821,
      251
    ]
  },
  "poisson-clown-percula": {
    "pays": [
      "036",
      "598",
      "090",
      "548"
    ],
    "texte": "Pacifique ouest : nord-est de l'Australie (Queensland) et Mélanésie (Nouvelle-Guinée, Nouvelle-Bretagne, îles Salomon, Vanuatu).",
    "milieu": "Lagons et récifs coralliens peu profonds, toujours associé à une anémone de mer hôte.",
    "source": "FishBase",
    "repere": [
      917,
      280
    ]
  },
  "chirurgien-bleu": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de l'Afrique de l'Est aux Kiribati et aux Samoa, du sud du Japon à la Nouvelle-Calédonie.",
    "milieu": "Récifs coralliens extérieurs clairs à courant, en petits groupes près des coraux branchus Pocillopora.",
    "source": "FishBase",
    "repere": [
      863,
      257
    ]
  },
  "chirurgien-voile-jaune": {
    "pays": [
      "392"
    ],
    "texte": "Pacifique nord et central : surtout archipel d'Hawaï, mais aussi îles Ryukyu (Japon), Mariannes, Marshall, Wake et Marcus.",
    "milieu": "Récifs coralliens peu profonds (2 à 45 m), sur les pentes et platiers riches en algues qu'il broute.",
    "source": "FishBase",
    "repere": [
      69,
      191
    ]
  },
  "demoiselle-bleue": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "392",
      "158",
      "626",
      "096",
      "704"
    ],
    "texte": "Océan Indien oriental et Pacifique ouest tropical : Indonésie, Philippines, Malaisie, Papouasie-Nouvelle-Guinée, nord de l'Australie, Mélanésie, sud du Japon (Ryukyu), Taïwan, jusqu'à la Micronésie.",
    "milieu": "Récifs coralliens peu profonds, lagons et platiers, parmi les débris de corail.",
    "source": "FishBase",
    "repere": [
      849,
      257
    ]
  },
  "demoiselle-verte": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux îles de la Ligne, du sud du Japon à l'Australie.",
    "milieu": "Lagons et récifs abrités, en bancs au-dessus des coraux branchus (Acropora) où elle se réfugie.",
    "source": "FishBase",
    "repere": [
      849,
      257
    ]
  },
  "labre-nettoyeur": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est au Pacifique central (Polynésie), du sud du Japon à l'Australie.",
    "milieu": "Récifs coralliens et lagons, où il tient des « stations de nettoyage » pour débarrasser les autres poissons de leurs parasites.",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "poisson-ange-nain": {
    "pays": [],
    "texte": "Pacifique central et ouest, surtout autour des îles océaniques : Palau, Micronésie, îles Marshall et de la Ligne, Hawaï, Polynésie.",
    "milieu": "Récifs coralliens extérieurs et lagons clairs, entre quelques mètres et plus de 50 m, près des abris de corail.",
    "source": "FishBase",
    "repere": [
      54,
      241
    ]
  },
  "poisson-perroquet": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Les Scarus vivent dans toutes les mers tropicales (Atlantique compris) ; la plupart des espèces sont de l'Indo-Pacifique et de la mer Rouge.",
    "milieu": "Récifs coralliens et herbiers peu profonds, où ils broutent les algues sur le corail mort.",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "gobie-crevette": {
    "pays": [
      "360",
      "608",
      "458",
      "392",
      "158",
      "598",
      "036",
      "090"
    ],
    "texte": "Pacifique ouest : de Singapour aux Philippines, des îles Ryukyu (Japon) au nord-ouest de l'Australie, jusqu'à Palau et aux îles Salomon.",
    "milieu": "Fonds de sable ou de vase des lagons et baies abritées, peu profonds ; partage son terrier avec une crevette pistolet (Alpheus).",
    "source": "FishBase",
    "repere": [
      840,
      241
    ]
  },
  "blennie-leopard": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "818",
      "682",
      "887",
      "232",
      "729",
      "404",
      "834",
      "508",
      "450",
      "706"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux Samoa, du sud du Japon à la Grande Barrière de corail.",
    "milieu": "Platiers récifaux et lagons très peu profonds, sur roche et débris couverts d'algues qu'elle broute.",
    "source": "FishBase",
    "repere": [
      807,
      257
    ]
  },
  "poisson-lion-volant": {
    "pays": [
      "458",
      "360",
      "608",
      "598",
      "036",
      "392",
      "158",
      "090",
      "540",
      "242",
      "548",
      "626",
      "096"
    ],
    "texte": "Pacifique ouest et central : de la Malaisie et de l'Indonésie jusqu'aux Marquises, du sud du Japon à l'Australie (et ouest de l'Australie). Il est envahissant dans l'Atlantique ouest et les Caraïbes, où il a été introduit.",
    "milieu": "Récifs coralliens et rocheux, lagons et tombants, de la surface à une cinquantaine de mètres, souvent à l'abri des surplombs le jour.",
    "source": "FishBase",
    "repere": [
      876,
      263
    ]
  },
  "benitier-tridacna": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'à la Polynésie : c'est le bénitier à la plus vaste répartition.",
    "milieu": "Platiers et récifs coralliens peu profonds et bien éclairés, incrusté dans le corail.",
    "source": "SeaLifeBase",
    "repere": [
      834,
      273
    ]
  },
  "corail-dur-sps-lps-genre-acropora": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Les Acropora sont surtout indo-pacifiques (mer Rouge, océan Indien, Pacifique), avec quelques espèces dans les Caraïbes.",
    "milieu": "Récifs peu profonds bien éclairés et brassés, souvent dominants sur les platiers et pentes externes.",
    "source": "WoRMS",
    "repere": [
      862,
      273
    ]
  },
  "corail-marteau": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "392",
      "158",
      "704"
    ],
    "texte": "Indo-Pacifique ouest, avec le cœur de l'aire dans le « Triangle de corail » : Indonésie, Philippines, Malaisie, Papouasie-Nouvelle-Guinée, nord de l'Australie, jusqu'au sud du Japon.",
    "milieu": "Récifs coralliens, sur les pentes et lagons à l'abri des fortes vagues, de 2 à 40 m de profondeur.",
    "source": "WoRMS",
    "repere": [
      849,
      263
    ]
  },
  "corail-mou-genre-sarcophyton": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "818",
      "682",
      "887",
      "232",
      "729",
      "404",
      "834",
      "508",
      "450",
      "706"
    ],
    "texte": "Les Sarcophyton vivent dans tout l'Indo-Pacifique tropical et en mer Rouge, de l'Afrique de l'Est au Pacifique central.",
    "milieu": "Récifs coralliens et lagons peu profonds, bien éclairés, souvent dans un courant modéré.",
    "source": "WoRMS",
    "repere": [
      807,
      257
    ]
  },
  "anemone-bulbe": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux îles du Pacifique, du sud du Japon à l'Australie.",
    "milieu": "Récifs coralliens peu profonds, fixée dans les crevasses et entre les rochers, souvent en colonies, hôte de plusieurs poissons-clowns.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "anemone-a-tapis": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Les anémones à tapis (Stichodactyla) vivent dans l'Indo-Pacifique tropical, de la mer Rouge et de l'Afrique de l'Est au Pacifique ouest, du Japon à l'Australie.",
    "milieu": "Platiers et lagons peu profonds, à fond sableux ou sur le récif, souvent associées à des poissons-clowns.",
    "source": "WoRMS",
    "repere": [
      835,
      263
    ]
  },
  "crevette-nettoyeuse": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'océan Indien jusqu'au Pacifique ouest et central.",
    "milieu": "Récifs coralliens, dans les crevasses et « stations de nettoyage » où elle déparasite les poissons.",
    "source": "SeaLifeBase",
    "repere": [
      834,
      273
    ]
  },
  "crevette-pistolet": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Les Alpheus vivent dans toutes les mers chaudes et tempérées ; les espèces vendues en aquarium viennent surtout de l'Indo-Pacifique.",
    "milieu": "Terriers dans le sable et les débris des lagons et récifs, souvent associées à un gobie.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "etoile-de-mer-bleue": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "356",
      "144",
      "404",
      "834",
      "508",
      "450"
    ],
    "texte": "Indo-Pacifique tropical, de l'Afrique de l'Est au Pacifique central, très commune dans le Pacifique ouest (Indonésie, Philippines, Grande Barrière de corail…).",
    "milieu": "Platiers et pentes externes des récifs coralliens, en eau claire, sur sable et débris coralliens.",
    "source": "SeaLifeBase",
    "repere": [
      848,
      273
    ]
  },
  "escargot-turbo": {
    "pays": [
      "484",
      "320",
      "222",
      "340",
      "558",
      "188",
      "591",
      "170",
      "218",
      "604"
    ],
    "texte": "Pacifique oriental : de la Basse-Californie (Mexique) au Pérou, le long des côtes d'Amérique centrale, de Colombie et d'Équateur.",
    "milieu": "Côtes rocheuses, de la zone de balancement des marées aux fonds peu profonds, où il broute les algues sur les rochers.",
    "source": "SeaLifeBase",
    "repere": [
      255,
      231
    ]
  },
  "cone-conus-textile": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'à Hawaï et la Polynésie.",
    "milieu": "Fonds sableux et débris coralliens des récifs et lagons, de la zone intertidale à quelques dizaines de mètres.",
    "source": "SeaLifeBase",
    "repere": [
      834,
      273
    ]
  },
  "crevette-red-cherry": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan et Corée ; la Red Cherry est une forme d'élevage de cette espèce sauvage, de couleur brune à l'état naturel.",
    "milieu": "Ruisseaux, étangs et rizières à l'eau douce calme et riche en végétation.",
    "source": "WoRMS / littérature",
    "repere": [
      807,
      170
    ]
  },
  "crevette-crystal-red": {
    "pays": [
      "156"
    ],
    "texte": "Sud de la Chine : provinces du Guangdong, du Guangxi et du Hunan, et Hong Kong (peut-être nord du Vietnam). La Crystal Red est une forme d'élevage de cette crevette sauvage.",
    "milieu": "Ruisseaux de montagne à l'eau claire, fraîche, douce et bien oxygénée, entre les pierres et les feuilles mortes.",
    "source": "SeaLifeBase",
    "repere": [
      809,
      183
    ]
  },
  "crevette-amano": {
    "pays": [
      "392",
      "158"
    ],
    "texte": "Asie de l'Est : Japon (dont les îles Ogasawara et Ryukyu) et Taïwan. Des signalements plus lointains (Fidji, Madagascar) sont d'identification incertaine.",
    "milieu": "Cours inférieurs des rivières et ruisseaux côtiers, sur fonds de galets ; les larves se développent en eau saumâtre ou en mer.",
    "source": "UICN",
    "repere": [
      844,
      166
    ]
  },
  "crevette-fantome": {
    "pays": [
      "840"
    ],
    "texte": "Sud-est des États-Unis : plaines côtières de l'Atlantique et du golfe du Mexique.",
    "milieu": "Mares, marais, fossés et bords de rivières lentes riches en plantes, en eau douce.",
    "source": "SeaLifeBase",
    "repere": [
      276,
      157
    ]
  },
  "escargot-mystere": {
    "pays": [
      "076",
      "068",
      "604"
    ],
    "texte": "Amérique du Sud, bassin de l'Amazone : Brésil, Bolivie et Pérou.",
    "milieu": "Mares, marais, fossés et bras calmes de rivières, à l'eau chaude et riche en végétation.",
    "source": "SeaLifeBase",
    "repere": [
      328,
      283
    ]
  },
  "neritine": {
    "pays": [
      "404",
      "834",
      "508",
      "710"
    ],
    "texte": "Côte est de l'Afrique : Kenya, Tanzanie, Mozambique et Afrique du Sud (KwaZulu-Natal).",
    "milieu": "Cours inférieurs des rivières côtières, estuaires et mangroves, sur les pierres et le bois ; les larves ont besoin d'eau saumâtre.",
    "source": "SeaLifeBase",
    "repere": [
      605,
      305
    ]
  },
  "planorbe-rouge": {
    "pays": [
      "840"
    ],
    "texte": "Amérique du Nord : Floride (États-Unis) ; la forme rouge est une variété d'élevage.",
    "milieu": "Mares, fossés, marais et canaux à l'eau calme et végétalisée.",
    "source": "WoRMS",
    "repere": [
      281,
      168
    ]
  },
  "planorbe": {
    "pays": [
      "250",
      "276",
      "056",
      "528",
      "442",
      "826",
      "040",
      "756",
      "380",
      "203",
      "703",
      "616",
      "348",
      "642",
      "100",
      "688",
      "191",
      "705",
      "804",
      "112",
      "440",
      "428",
      "233",
      "643",
      "752",
      "208",
      "246"
    ],
    "texte": "Europe, de la France et des îles Britanniques jusqu'à l'ouest de la Russie et à la Scandinavie du Sud ; espèce sauvage en France.",
    "milieu": "Mares, étangs, fossés et bras morts à l'eau calme, riches en végétation aquatique.",
    "source": "MolluscaBase",
    "repere": [
      548,
      90
    ]
  },
  "physe": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Amérique du Nord (aire d'origine la plus probable) : États-Unis et Canada. Elle a depuis été introduite et s'est répandue dans le monde entier, France comprise.",
    "milieu": "Mares, fossés, étangs et rivières lentes, même pollués ou pauvres en oxygène, sur la végétation et les fonds vaseux.",
    "source": "SeaLifeBase",
    "repere": [
      268,
      128
    ]
  },
  "escargot-trompette-de-malaisie": {
    "pays": [
      "818",
      "729",
      "231",
      "404",
      "834",
      "508",
      "450",
      "376",
      "760",
      "368",
      "364",
      "682",
      "586",
      "356",
      "144",
      "050",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "036"
    ],
    "texte": "Très vaste aire naturelle : Afrique (nord et est), Moyen-Orient, Asie du Sud et du Sud-Est jusqu'au nord de l'Australie. Introduit sur tous les autres continents.",
    "milieu": "Rivières, lacs, canaux et mares, enfoui dans les fonds sableux ou vaseux, en eau douce ou légèrement saumâtre.",
    "source": "SeaLifeBase",
    "repere": [
      708,
      225
    ]
  },
  "mousse-de-java": {
    "pays": [
      "704"
    ],
    "texte": "Asie du Sud-Est : décrite du Vietnam (région de Vinh), seul endroit où les botanistes l'ont récoltée à l'état sauvage ; son aire exacte reste mal connue.",
    "milieu": "Berges humides de cours d'eau, sur les rochers, les racines et le bois, à l'ombre et dans les embruns.",
    "source": "Flowgrow / description originale",
    "repere": [
      790,
      197
    ]
  },
  "anubias-nana": {
    "pays": [
      "120"
    ],
    "texte": "Afrique de l'Ouest : Cameroun, région du mont Cameroun ; la variété nana est connue uniquement de cette zone.",
    "milieu": "Berges ombragées de ruisseaux forestiers, fixée sur les pierres et les racines, souvent émergée ou en partie immergée.",
    "source": "POWO",
    "repere": [
      526,
      243
    ]
  },
  "cryptocoryne-wendtii": {
    "pays": [
      "144"
    ],
    "texte": "Asie du Sud : endémique du Sri Lanka.",
    "milieu": "Berges et lits de ruisseaux et rivières de plaine, en partie émergée selon la saison.",
    "source": "POWO",
    "repere": [
      724,
      233
    ]
  },
  "echinodorus-epee-d-amazone": {
    "pays": [
      "192",
      "340",
      "558",
      "188",
      "170",
      "862",
      "740",
      "076",
      "604",
      "068",
      "218"
    ],
    "texte": "Amérique tropicale : Cuba, Amérique centrale (Honduras, Nicaragua, Costa Rica) et Amérique du Sud (Colombie, Venezuela, Guyanes, Équateur, Pérou, Bolivie, Brésil). E. bleherae est aujourd'hui considéré comme un synonyme d'E. grisebachii ; la forme « bleherae » a été décrite près de Belém (Pará, Brésil).",
    "milieu": "Berges de rivières, marais et zones inondées, en partie émergée en saison sèche et immergée en saison des pluies.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      333,
      267
    ]
  },
  "vallisneria-spiralis": {
    "pays": [
      "724",
      "250",
      "380",
      "300",
      "792",
      "012",
      "818",
      "376",
      "760",
      "368",
      "364",
      "004",
      "398",
      "417",
      "356",
      "050",
      "072",
      "100",
      "108",
      "120",
      "516",
      "140",
      "148",
      "178",
      "180",
      "226",
      "231",
      "288",
      "404",
      "710",
      "422",
      "454",
      "466",
      "508",
      "104",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "566",
      "643",
      "586",
      "620",
      "642",
      "646",
      "686",
      "694",
      "144",
      "729",
      "728",
      "756",
      "762",
      "834",
      "764",
      "795",
      "800",
      "804",
      "860",
      "894",
      "716"
    ],
    "texte": "Très large aire dans l'Ancien Monde : sud et centre de l'Europe (présente à l'état sauvage en France), Afrique du Nord (Algérie, Égypte), Afrique tropicale et australe, Proche-Orient, Asie centrale et sous-continent indien jusqu'à la Birmanie et la Thaïlande. Les anciens signalements australiens appartiennent à une autre espèce.",
    "milieu": "Eaux douces calmes ou lentes, claires et plutôt dures : rivières, canaux, lacs, sur fond sableux ou vaseux.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      618,
      144
    ]
  },
  "fougere-de-java": {
    "pays": [
      "356",
      "156",
      "104",
      "764",
      "418",
      "116",
      "704",
      "458",
      "360",
      "608"
    ],
    "texte": "Asie tropicale : nord-est de l'Inde, sud de la Chine et Asie du Sud-Est (Thaïlande, Malaisie, Indonésie, Philippines…). Nom révisé récemment en Leptochilus pteropus.",
    "milieu": "Berges et lits de ruisseaux forestiers, fixée sur les rochers et les racines, souvent à moitié émergée dans les embruns.",
    "source": "POWO (Kew)",
    "repere": [
      791,
      225
    ]
  },
  "hygrophila-polysperma": {
    "pays": [
      "356",
      "524",
      "064",
      "050",
      "104",
      "764",
      "156",
      "704",
      "458",
      "004",
      "586",
      "144",
      "158"
    ],
    "texte": "Asie tropicale et subtropicale : Afghanistan, Pakistan, Inde, Népal, Bhoutan, Bangladesh, Sri Lanka, Birmanie, Thaïlande, Malaisie, Vietnam, sud de la Chine et Taïwan.",
    "milieu": "Berges boueuses, rizières, fossés et bords d'étangs, partiellement ou totalement immergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      751,
      186
    ]
  },
  "rotala-rotundifolia": {
    "pays": [
      "356",
      "524",
      "064",
      "050",
      "104",
      "764",
      "418",
      "704",
      "156",
      "158",
      "392"
    ],
    "texte": "Asie du Sud et de l'Est : Inde, Népal, Bangladesh, Myanmar, Thaïlande, Indochine, sud de la Chine, Taïwan et sud du Japon.",
    "milieu": "Rizières, fossés humides et bords de cours d'eau, souvent en forme émergée sur sol détrempé.",
    "source": "POWO",
    "repere": [
      773,
      186
    ]
  },
  "ludwigia-repens": {
    "pays": [
      "840",
      "484",
      "192",
      "044",
      "214",
      "222",
      "332",
      "388",
      "630"
    ],
    "texte": "Amérique du Nord et centrale : sud des États-Unis, Mexique, El Salvador et Antilles (Cuba, Bahamas, Hispaniola, Jamaïque, Porto Rico, Bermudes).",
    "milieu": "Berges, marais et eaux peu profondes calmes ou faiblement courantes, souvent en partie émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      254,
      160
    ]
  },
  "cichlide-zebre-du-malawi": {
    "pays": [
      "454",
      "508",
      "834"
    ],
    "texte": "Afrique de l'Est, endémique du lac Malawi : Malawi, Mozambique et Tanzanie. Nom valide actuel : Maylandia zebra.",
    "milieu": "Zones rocheuses littorales du lac, entre 3 et 40 m, où il broute le tapis d'algues sur les rochers.",
    "source": "FishBase",
    "repere": [
      596,
      296
    ]
  },
  "cichlide-frontosa-tanganyika": {
    "pays": [
      "108",
      "180",
      "834"
    ],
    "texte": "Afrique de l'Est : endémique de la moitié nord du lac Tanganyika (Burundi, RD Congo, Tanzanie).",
    "milieu": "Zones rocheuses du lac, en groupes, souvent en profondeur (plus de 10 à 30 m), dans une eau dure et alcaline.",
    "source": "FishBase",
    "repere": [
      582,
      273
    ]
  },
  "cichlide-paon-aulonocara": {
    "pays": [
      "454"
    ],
    "texte": "Afrique de l'Est : endémique du lac Malawi (lac partagé entre Malawi, Mozambique et Tanzanie). L'espèce n'est connue que par son spécimen type ; les poissons vendus sous ce nom sont souvent d'autres Aulonocara.",
    "milieu": "Zones intermédiaires du lac, entre rochers et sable, souvent près de grottes, dans une eau dure, alcaline et limpide.",
    "source": "FishBase",
    "repere": [
      596,
      296
    ]
  },
  "oscar": {
    "pays": [
      "604",
      "170",
      "076"
    ],
    "texte": "Bassin de l'Amazone : Pérou, Colombie et Brésil (cité aussi en Guyane française).",
    "milieu": "Rivières lentes, bras morts et forêts inondées, aux eaux chaudes, avec bois morts et racines.",
    "source": "FishBase",
    "repere": [
      319,
      270
    ]
  },
  "poisson-perroquet-nain-convict": {
    "pays": [
      "320",
      "222",
      "340"
    ],
    "texte": "Amérique centrale : versant pacifique du Guatemala et du Salvador, versant atlantique du Guatemala et du Honduras.",
    "milieu": "Rivières et ruisseaux à courant variable, sur fond rocheux avec abris entre les pierres.",
    "source": "FishBase",
    "repere": [
      256,
      210
    ]
  },
  "gourami-geant": {
    "pays": [
      "360",
      "458",
      "764",
      "116",
      "704"
    ],
    "texte": "Asie du Sud-Est : Sumatra, Java et Bornéo (Indonésie), péninsule Malaise, Thaïlande et bassin du Mékong. Son aire d'origine exacte est floue car il est élevé et déplacé par l'homme depuis des siècles (introduit au Sabah).",
    "milieu": "Rivières lentes, marais et lacs de plaine à l'eau chaude et végétalisée.",
    "source": "FishBase",
    "repere": [
      801,
      257
    ]
  },
  "poisson-chat-requin-pangasius": {
    "pays": [
      "764",
      "116",
      "418",
      "704"
    ],
    "texte": "Asie du Sud-Est, bassins du Mékong et de la Chao Phraya : Thaïlande, Cambodge, Laos et Vietnam.",
    "milieu": "Grands fleuves et leurs plaines inondables, en pleine eau ; grand migrateur qui peut dépasser 1 m.",
    "source": "FishBase",
    "repere": [
      789,
      215
    ]
  },
  "tetra-rouge-du-congo": {
    "pays": [
      "180"
    ],
    "texte": "Afrique centrale : cours inférieur et moyen du fleuve Congo, en République démocratique du Congo.",
    "milieu": "Ruisseaux et rivières de forêt à l'eau légèrement acide, souvent troublée et ombragée.",
    "source": "FishBase",
    "repere": [
      547,
      267
    ]
  },
  "tetra-glowlight": {
    "pays": [
      "328"
    ],
    "texte": "Amérique du Sud, endémique du bassin de l'Essequibo au Guyana.",
    "milieu": "Petits affluents forestiers à l'eau claire ou teintée, douce et acide, peu courante et ombragée.",
    "source": "FishBase",
    "repere": [
      337,
      239
    ]
  },
  "tetra-a-queue-rouge": {
    "pays": [
      "170",
      "862",
      "076"
    ],
    "texte": "Amérique du Sud : bassins du rio Negro et du rio Meta, en Colombie, au Venezuela et au Brésil.",
    "milieu": "Ruisseaux forestiers aux eaux claires ou noires, très douces et acides, riches en feuilles mortes.",
    "source": "FishBase",
    "repere": [
      313,
      254
    ]
  },
  "poisson-arlequin-cuivre": {
    "pays": [
      "764",
      "116"
    ],
    "texte": "Asie du Sud-Est : sud-est de la Thaïlande et Cambodge.",
    "milieu": "Ruisseaux et marais de forêt à l'eau douce, acide et calme, riches en plantes.",
    "source": "FishBase",
    "repere": [
      782,
      217
    ]
  },
  "poisson-clown-loche-yoyo": {
    "pays": [
      "356",
      "524"
    ],
    "texte": "Asie du Sud : nord de l'Inde (Uttar Pradesh, Uttarakhand) et Népal, dans les affluents du Gange.",
    "milieu": "Rivières et torrents de piémont à fond de galets et de sable, à l'eau claire et courante.",
    "source": "FishBase",
    "repere": [
      716,
      165
    ]
  },
  "xenotoca-poisson-a-queue-rouge": {
    "pays": [
      "484"
    ],
    "texte": "Mexique, côte pacifique de l'ouest : région de Nayarit et Jalisco.",
    "milieu": "Petites rivières, sources et mares claires, en eau dure, souvent végétalisées.",
    "source": "FishBase",
    "repere": [
      215,
      188
    ]
  },
  "molly-voile-de-lyre": {
    "pays": [
      "840",
      "484"
    ],
    "texte": "Amérique du Nord : côtes du golfe du Mexique et de l'Atlantique, de la Caroline du Nord (États-Unis) à Veracruz (Mexique). La forme voile de lyre est une sélection d'élevage.",
    "milieu": "Ruisseaux, mares, marais et fossés de marée à l'eau calme et végétalisée, en eau douce, saumâtre ou même côtière.",
    "source": "FishBase",
    "repere": [
      258,
      166
    ]
  },
  "endler": {
    "pays": [
      "862"
    ],
    "texte": "Amérique du Sud, nord-est du Venezuela : lagunes et ruisseaux de la région de Cumaná (lagune de los Patos, péninsule de Paria).",
    "milieu": "Lagunes côtières et petits cours d'eau chauds, peu profonds, à l'eau dure et riche en algues.",
    "source": "FishBase",
    "repere": [
      324,
      223
    ]
  },
  "bristlenose-ancistrus-nain": {
    "pays": [
      "032",
      "600",
      "076",
      "068"
    ],
    "texte": "Ancistrus cirrhosus vit dans le bassin du Paraná (Argentine, Paraguay, sud du Brésil, Bolivie) ; l'ancistrus vendu en animalerie est une forme d'élevage dont l'espèce exacte est incertaine.",
    "milieu": "Ruisseaux et rivières, de l'eau stagnante et trouble jusqu'aux courants clairs sur graviers, collé au bois et aux pierres.",
    "source": "FishBase",
    "repere": [
      343,
      338
    ]
  },
  "poisson-chat-synodontis": {
    "pays": [
      "180",
      "178"
    ],
    "texte": "Afrique centrale : bassin moyen du Congo (Pool Malebo, Kasaï, Oubangui), République démocratique du Congo et République du Congo.",
    "milieu": "Rivières calmes à végétation et bois immergé, nageant souvent sur le dos sous les abris.",
    "source": "FishBase",
    "repere": [
      550,
      260
    ]
  },
  "poisson-chat-corydoras-venezuela": {
    "pays": [
      "862"
    ],
    "texte": "Nord du Venezuela : bassins du bas rio Tuy et du lac de Valencia (États de Miranda, Aragua et Carabobo).",
    "milieu": "Ruisseaux et rivières de piémont à fond sableux, à l'eau plutôt fraîche, calme ou courante.",
    "source": "Littérature spécialisée",
    "repere": [
      313,
      224
    ]
  },
  "poisson-roseau": {
    "pays": [
      "204",
      "566",
      "120"
    ],
    "texte": "Afrique de l'Ouest et centrale, rivières côtières du fleuve Ouémé (Bénin) au fleuve Sanaga (Cameroun) : Bénin, Nigeria et Cameroun.",
    "milieu": "Rivières lentes, marais et estuaires peu salés, dans les roselières et la végétation dense.",
    "source": "FishBase",
    "repere": [
      518,
      241
    ]
  },
  "anguille-serpent-mastacembelus": {
    "pays": [
      "586",
      "356",
      "524",
      "050",
      "144",
      "104",
      "764",
      "418",
      "116",
      "704",
      "458",
      "360",
      "156"
    ],
    "texte": "Asie du Sud et du Sud-Est : du Pakistan au Vietnam et à l'Indonésie (Inde, Bangladesh, Thaïlande, Malaisie, sud de la Chine…).",
    "milieu": "Ruisseaux de montagne comme zones humides de plaine, sur le fond, souvent enfouie dans le sable ou la vase le jour.",
    "source": "FishBase",
    "repere": [
      761,
      199
    ]
  },
  "perche-soleil-naine-decorative": {
    "pays": [
      "840"
    ],
    "texte": "Amérique du Nord, plaine côtière atlantique des États-Unis, du New Jersey à la Floride.",
    "milieu": "Étangs, marais et ruisseaux lents à l'eau acide et teintée, riches en végétation dense.",
    "source": "FishBase",
    "repere": [
      302,
      137
    ]
  },
  "poisson-papillon": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'à Hawaï et la Polynésie.",
    "milieu": "Platiers, lagons et pentes récifales, des zones peu profondes jusqu'à une trentaine de mètres.",
    "source": "FishBase",
    "repere": [
      807,
      257
    ]
  },
  "poisson-ange-royal": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et l'Afrique de l'Est aux Tuamotu, du sud du Japon à la Nouvelle-Calédonie.",
    "milieu": "Récifs riches en coraux et en grottes, de la surface à environ 50 m.",
    "source": "FishBase",
    "repere": [
      807,
      257
    ]
  },
  "cardinalis-de-banggai": {
    "pays": [
      "360"
    ],
    "texte": "Indonésie : archipel de Banggai, à l'est de Sulawesi, où il est endémique (introduit ailleurs, comme à Lembeh).",
    "milieu": "Herbiers et récifs peu profonds (0 à 5 m) des baies calmes, abrité entre les piquants des oursins diadèmes et les anémones.",
    "source": "FishBase",
    "repere": [
      844,
      262
    ]
  },
  "poisson-mandarin": {
    "pays": [
      "392",
      "158",
      "608",
      "360",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548"
    ],
    "texte": "Pacifique ouest tropical : des îles Ryukyu (Japon) à l'Australie, Philippines, Indonésie, Papouasie-Nouvelle-Guinée, Mélanésie et Micronésie.",
    "milieu": "Lagons et récifs abrités peu profonds, parmi les débris de corail et les coraux branchus où il chasse de minuscules crustacés.",
    "source": "FishBase",
    "repere": [
      857,
      257
    ]
  },
  "gobie-nemateleotris": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de l'Afrique de l'Est jusqu'aux Marquises, à Pitcairn et à Hawaï, des Ryukyu (Japon) à la Nouvelle-Calédonie ; absent de la mer Rouge.",
    "milieu": "Pentes externes des récifs, sur fonds de sable et de débris, planant près de son terrier entre 6 et 60 m.",
    "source": "FishBase",
    "repere": [
      863,
      257
    ]
  },
  "demoiselle-a-trois-bandes": {
    "pays": [
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Pacifique : de l'est du détroit de Lombok (Indonésie) aux îles de la Ligne, aux Marquises et aux Tuamotu, du sud du Japon à la Nouvelle-Calédonie. La population de l'océan Indien et de la mer Rouge est une espèce distincte (Dascyllus abudafur).",
    "milieu": "Lagons et platiers peu profonds, en groupes autour d'une tête de corail branchu (Acropora, Pocillopora) où ils se réfugient.",
    "source": "FishBase",
    "repere": [
      890,
      257
    ]
  },
  "crevette-harlequin": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'au Pacifique central.",
    "milieu": "Récifs coralliens, en couple dans les anfractuosités ; se nourrit exclusivement d'étoiles de mer.",
    "source": "SeaLifeBase",
    "repere": [
      834,
      273
    ]
  },
  "crabe-porcelaine": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique ouest, de l'Afrique de l'Est au Pacifique ouest (Indonésie, Philippines, Australie).",
    "milieu": "Récifs peu profonds, toujours vivant dans une anémone de mer hôte.",
    "source": "SeaLifeBase",
    "repere": [
      849,
      257
    ]
  },
  "corail-cuir-sinularia": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Les Sinularia vivent dans tout l'Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'au Pacifique central.",
    "milieu": "Récifs coralliens peu profonds, platiers et pentes bien éclairés, souvent en larges colonies.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "zoanthaire": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "840",
      "044",
      "192",
      "484",
      "084",
      "320",
      "340",
      "558"
    ],
    "texte": "Les Zoanthus vivent dans toutes les mers tropicales : Indo-Pacifique, mer Rouge, Caraïbes et Atlantique tropical.",
    "milieu": "Platiers et zones intertidales des récifs, roches éclairées et battues par les vagues, en colonies tapissantes.",
    "source": "WoRMS",
    "repere": [
      918,
      257
    ]
  },
  "requin-taupe-requin-de-recif-aquarium-geant": {
    "pays": [
      "356",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "096",
      "116"
    ],
    "texte": "Indo-Pacifique ouest : des îles Andaman et de l'Inde jusqu'aux Philippines, du Japon au nord de l'Australie.",
    "milieu": "Récifs coralliens côtiers, fonds sableux et cuvettes de marée, jusqu'à 85 m.",
    "source": "FishBase",
    "repere": [
      820,
      241
    ]
  },
  "crevette-blue-dream": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan et Corée. La Blue Dream est une forme colorée sélectionnée en élevage à partir de cette espèce sauvage, brun-gris dans la nature.",
    "milieu": "Ruisseaux, étangs, rizières et canaux à eau calme et végétalisée.",
    "source": "SeaLifeBase",
    "repere": [
      809,
      166
    ]
  },
  "crevette-tigre": {
    "pays": [
      "156"
    ],
    "texte": "Forme d'élevage ; l'espèce sauvage (groupe Caridina cantonensis/serrata) vit dans le sud de la Chine (Guangdong, Hong Kong). Taxonomie encore discutée.",
    "milieu": "Petits ruisseaux de colline aux eaux fraîches, claires et bien oxygénées, sur graviers et feuilles.",
    "source": "SeaLifeBase",
    "repere": [
      809,
      183
    ]
  },
  "escargot-tylomelania": {
    "pays": [
      "360"
    ],
    "texte": "Asie du Sud-Est : endémiques de Sulawesi (Indonésie), surtout des lacs Poso et Malili (Matano, Towuti).",
    "milieu": "Lacs anciens et rivières à eau très claire, chaude et dure, sur roches ou substrat meuble.",
    "source": "WoRMS",
    "repere": [
      837,
      265
    ]
  },
  "bacopa-caroliniana": {
    "pays": [
      "840",
      "192"
    ],
    "texte": "Sud-est des États-Unis (de la Virginie à la Floride et au Texas) et Cuba.",
    "milieu": "Bords de mares, marais, fossés et rives de cours d'eau lents, en partie émergée.",
    "source": "POWO",
    "repere": [
      276,
      157
    ]
  },
  "limnophila-sessiliflora": {
    "pays": [
      "356",
      "144",
      "524",
      "050",
      "104",
      "764",
      "704",
      "156",
      "158",
      "392",
      "410",
      "360",
      "458",
      "408"
    ],
    "texte": "Asie tropicale et tempérée : Inde, Sri Lanka, Népal, Bangladesh, Birmanie, Thaïlande, Vietnam, Malaisie, Java, Chine, Taïwan, Corée et Japon. Invasive aux États-Unis.",
    "milieu": "Mares, rizières, fossés et bords de rivières lentes, en eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      801,
      192
    ]
  },
  "cryptocoryne-parva": {
    "pays": [
      "144"
    ],
    "texte": "Asie du Sud, endémique du Sri Lanka (régions centrales).",
    "milieu": "Berges de petits cours d'eau et zones marécageuses, souvent émergée à la saison sèche.",
    "source": "POWO",
    "repere": [
      724,
      233
    ]
  },
  "hydrocotyle-leucocephala-trefle-d-eau": {
    "pays": [
      "484",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "218",
      "604",
      "068",
      "076",
      "600",
      "032",
      "858",
      "222",
      "780"
    ],
    "texte": "Amérique tropicale, du sud du Mexique et de l'Amérique centrale jusqu'au nord de l'Argentine et à l'Uruguay, Brésil, Pérou, Bolivie, Colombie, Venezuela et Trinité compris.",
    "milieu": "Berges marécageuses, fossés et eaux calmes, rampant sur la vase ou flottant à la surface.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      339,
      296
    ]
  },
  "eleocharis-herbe-aiguille": {
    "pays": [
      "250",
      "276",
      "826",
      "752",
      "578",
      "246",
      "616",
      "643",
      "124",
      "840",
      "004",
      "040",
      "233",
      "428",
      "440",
      "112",
      "056",
      "068",
      "100",
      "170",
      "188",
      "203",
      "703",
      "208",
      "218",
      "222",
      "300",
      "304",
      "320",
      "332",
      "340",
      "348",
      "352",
      "364",
      "372",
      "380",
      "398",
      "484",
      "496",
      "504",
      "104",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "528",
      "591",
      "608",
      "620",
      "642",
      "724",
      "360",
      "756",
      "158",
      "051",
      "031",
      "268",
      "792",
      "804",
      "862",
      "704"
    ],
    "texte": "Hémisphère Nord tempéré et froid : toute l'Europe (dont la France, à l'état sauvage), Afrique du Nord (Maroc), Asie occidentale et centrale jusqu'à la Sibérie et la Mongolie, Amérique du Nord jusqu'au Groenland, et montagnes d'Amérique centrale et des Andes ; aussi quelques stations en Asie du Sud-Est (Birmanie, Vietnam, Philippines, Sumatra, Taïwan). En Chine, en Corée et au Japon, la liste de Kew rattache les plantes à des espèces voisines.",
    "milieu": "Rives d'étangs et de lacs, vases humides et eaux peu profondes, souvent submergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      598,
      96
    ]
  },
  "pogostemon-helferi": {
    "pays": [
      "356",
      "104",
      "764"
    ],
    "texte": "Du nord-est de l'Inde à l'Indochine : Inde, Myanmar et ouest de la Thaïlande.",
    "milieu": "Bords de ruisseaux et rochers inondés en saison des pluies, émergée en saison sèche.",
    "source": "POWO",
    "repere": [
      772,
      209
    ]
  },
  "gourami-dore": {
    "pays": [
      "156",
      "764",
      "418",
      "116",
      "704",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : bassin du Mékong (Laos, Yunnan, Thaïlande, Cambodge, Vietnam), jusqu'en Malaisie et en Indonésie. Le gourami doré est une forme d'élevage du gourami bleu.",
    "milieu": "Marais, plaines inondées et canaux à l'eau peu profonde, calme et très végétalisée.",
    "source": "FishBase",
    "repere": [
      788,
      215
    ]
  },
  "apistogramma-viejita": {
    "pays": [
      "170"
    ],
    "texte": "Amérique du Sud, Colombie : haut bassin du río Meta (bassin de l'Orénoque).",
    "milieu": "Petits cours d'eau et marais de savane (llanos), à l'eau douce, acide et chaude, parmi la litière de feuilles.",
    "source": "FishBase",
    "repere": [
      297,
      244
    ]
  },
  "hypancistrus-zebra-l046": {
    "pays": [
      "076"
    ],
    "texte": "Endémique du Brésil : rio Xingu, dans la région de la Volta Grande près d'Altamira (État du Pará).",
    "milieu": "Rapides aux eaux chaudes, claires et très oxygénées, dans les fissures des roches au fort courant.",
    "source": "FishBase",
    "repere": [
      355,
      268
    ]
  },
  "ecrevisse-americaine": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Amérique du Nord : est des États-Unis et sud-est du Canada ; invasive en France et en Europe.",
    "milieu": "Rivières lentes, canaux et étangs, tolérant les eaux troubles et polluées.",
    "source": "SeaLifeBase",
    "repere": [
      305,
      126
    ]
  },
  "ecrevisse-calico": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Amérique du Nord : Midwest et nord-est des États-Unis, sud de l'Ontario, du Québec et du Manitoba (Canada).",
    "milieu": "Mares, fossés, marais et cours d'eau lents à fond vaseux et végétalisé ; creuse des terriers pour survivre à l'assèchement.",
    "source": "USGS",
    "repere": [
      282,
      118
    ]
  },
  "ecrevisse-commune-australie": {
    "pays": [
      "036"
    ],
    "texte": "Sud-est de l'Australie : bassin Murray-Darling et régions intérieures voisines (Nouvelle-Galles du Sud, Victoria, Queensland, Australie-Méridionale).",
    "milieu": "Rivières lentes, billabongs, lacs et réservoirs boueux, capable de s'enfouir pour survivre aux sécheresses.",
    "source": "SeaLifeBase",
    "repere": [
      885,
      361
    ]
  },
  "myriophylle-du-bresil": {
    "pays": [
      "076",
      "032",
      "858",
      "600",
      "068",
      "604",
      "152",
      "218",
      "170"
    ],
    "texte": "Amérique du Sud : Brésil, Argentine, Uruguay, Paraguay, Bolivie et pays andins. Espèce exotique envahissante en Europe (liste de l'Union).",
    "milieu": "Mares, fossés, bords de lacs et cours d'eau lents, enracinée dans la vase avec des tiges émergées.",
    "source": "POWO (Kew)",
    "repere": [
      341,
      322
    ]
  },
  "salvinie-geante": {
    "pays": [
      "076",
      "032"
    ],
    "texte": "Amérique du Sud : sud-est et sud du Brésil et nord-est de l'Argentine. Remarque : plante très envahissante ailleurs dans le monde.",
    "milieu": "Plante flottante des eaux calmes : étangs, marais, fossés et bras morts de rivières.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      372,
      328
    ]
  },
  "faux-hygrophile": {
    "pays": [
      "076",
      "032",
      "600",
      "858",
      "068",
      "604"
    ],
    "texte": "Amérique du Sud : Brésil, Argentine, Paraguay, Uruguay, Bolivie et Pérou (le Mexique est cité par une seule source).",
    "milieu": "Berges de rivières, marais et fossés, en partie émergée sur sol inondé.",
    "source": "GBIF / EPPO",
    "repere": [
      343,
      338
    ]
  },
  "gambusie": {
    "pays": [
      "840",
      "484"
    ],
    "texte": "Amérique du Nord : bassin du Mississippi et côtes du golfe du Mexique (États-Unis) jusqu'au nord-est du Mexique ; introduite dans le monde entier.",
    "milieu": "Eaux calmes et peu profondes, mares, fossés et bords de rivières, très tolérante.",
    "source": "FishBase",
    "repere": [
      256,
      153
    ]
  },
  "escargot-pomme": {
    "pays": [
      "032",
      "076",
      "858",
      "600",
      "068"
    ],
    "texte": "Amérique du Sud : bassins du Paraná, du Río de la Plata et de l'Amazone, en Argentine, au Brésil, en Uruguay, au Paraguay et probablement en Bolivie.",
    "milieu": "Marais, étangs, canaux et rivières lentes riches en végétation, à l'eau chaude.",
    "source": "EPPO",
    "repere": [
      346,
      338
    ]
  },
  "pseudorasbora-goujon-asiatique": {
    "pays": [
      "156",
      "392",
      "410",
      "408",
      "158",
      "643"
    ],
    "texte": "Asie de l'Est : Chine, Japon, Corée, Taïwan et bassin de l'Amour (Extrême-Orient russe). Espèce exotique envahissante préoccupante pour l'UE.",
    "milieu": "Étangs, canaux, rivières lentes et lacs très végétalisés, très tolérant à la pollution.",
    "source": "FishBase",
    "repere": [
      814,
      140
    ]
  },
  "escargot-pomme-2": {
    "pays": [
      "032",
      "858",
      "600",
      "068",
      "076"
    ],
    "texte": "Amérique du Sud tempérée et subtropicale : bassin du Río de la Plata (Argentine, Uruguay, Paraguay, Bolivie, sud du Brésil). Espèce interdite dans l'Union européenne.",
    "milieu": "Marais, étangs, canaux et rivières lentes riches en plantes, en eau douce chaude.",
    "source": "SeaLifeBase",
    "repere": [
      345,
      354
    ]
  },
  "choquemort": {
    "pays": [
      "124",
      "840"
    ],
    "texte": "Amérique du Nord, côte atlantique : du golfe du Saint-Laurent (Canada) au nord-est de la Floride (États-Unis).",
    "milieu": "Marais salés, estuaires et lagunes côtières, très tolérant aux variations de salinité et de température.",
    "source": "FishBase",
    "repere": [
      315,
      128
    ]
  },
  "jussie-rampante": {
    "pays": [
      "840",
      "484",
      "320",
      "188",
      "192",
      "170",
      "862",
      "218",
      "604",
      "068",
      "076",
      "600",
      "858",
      "032",
      "152",
      "084",
      "156",
      "214",
      "332",
      "340",
      "388",
      "392",
      "036",
      "558",
      "630"
    ],
    "texte": "Espèce à plusieurs sous-espèces indigènes : Amériques, du sud des États-Unis à l'Argentine et au Chili (Antilles et Galápagos comprises), est de l'Australie, et Asie de l'Est (sud-est de la Chine, sud du Japon). Invasive en France, où elle n'est pas indigène.",
    "milieu": "Bords d'étangs, fossés et rivières lentes, en tapis flottants ou rampants à la surface de l'eau.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      338,
      338
    ]
  },
  "vivipare-chinoise": {
    "pays": [
      "156",
      "392",
      "410",
      "158",
      "704"
    ],
    "texte": "Asie de l'Est : Chine, Japon, Corée, Taïwan et Vietnam ; invasive en Amérique du Nord et en Europe.",
    "milieu": "Étangs, lacs, rizières et rivières lentes sur fond vaseux.",
    "source": "WoRMS",
    "repere": [
      807,
      160
    ]
  },
  "crabe-chinois": {
    "pays": [
      "156",
      "410",
      "408"
    ],
    "texte": "Asie de l'Est : côtes et fleuves de Chine (mer Jaune et mer de Chine orientale) et de la péninsule coréenne.",
    "milieu": "Fleuves et rivières en eau douce, qu'il descend vers les estuaires saumâtres pour se reproduire.",
    "source": "SeaLifeBase",
    "repere": [
      817,
      150
    ]
  },
  "ecrevisse-a-pinces-bleues": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Amérique du Nord : centre et nord des États-Unis et sud du Canada (Grands Lacs, haut Mississippi). Espèce exotique envahissante préoccupante pour l'UE.",
    "milieu": "Rivières, lacs et étangs à fond de galets, de roche ou de sable, sous les pierres.",
    "source": "SeaLifeBase",
    "repere": [
      269,
      111
    ]
  },
  "ecrevisse-de-californie-ecrevisse-signal": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Nord-ouest de l'Amérique du Nord : Colombie-Britannique (Canada), États de Washington, Oregon, Idaho et nord de la Californie (États-Unis). Envahissante en Europe.",
    "milieu": "Rivières, ruisseaux et lacs à l'eau fraîche et oxygénée, sur fonds de galets et de rochers.",
    "source": "SeaLifeBase",
    "repere": [
      196,
      111
    ]
  },
  "jacinthe-d-eau": {
    "pays": [
      "076",
      "862",
      "170",
      "604",
      "068",
      "600",
      "032",
      "858",
      "328",
      "740"
    ],
    "texte": "Amérique du Sud tropicale, bassin de l'Amazone et du Paraná : Brésil, Venezuela, Guyanes, Colombie, Pérou, Bolivie, Paraguay, nord de l'Argentine et Uruguay (nom actuel : Pontederia crassipes). Remarque : l'une des plantes les plus envahissantes au monde.",
    "milieu": "Plante flottante des eaux calmes et chaudes : lacs de plaine inondée, marais, bras morts et rivières lentes.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      339,
      289
    ]
  },
  "ecrevisse-de-louisiane": {
    "pays": [
      "840",
      "484"
    ],
    "texte": "Sud-centre des États-Unis (bassin du Mississippi, Louisiane, côte du golfe du Mexique) et nord-est du Mexique.",
    "milieu": "Marais, bayous, fossés et rizières aux eaux chaudes et calmes ; supporte l'assèchement en creusant des terriers.",
    "source": "SeaLifeBase",
    "repere": [
      254,
      160
    ]
  },
  "hydrocotyle-fausse-renoncule": {
    "pays": [
      "840",
      "484",
      "320",
      "558",
      "188",
      "591",
      "170",
      "862",
      "218",
      "604",
      "076",
      "068",
      "600",
      "032",
      "858",
      "152",
      "192"
    ],
    "texte": "Amériques, du sud et de l'est des États-Unis à l'Argentine et au Chili, Cuba comprise ; espèce exotique envahissante en Europe (interdite dans l'UE).",
    "milieu": "Bords d'étangs, fossés et rivières lentes, en tapis flottants ou enracinés dans la vase.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      320,
      289
    ]
  },
  "poisson-meteo-raye": {
    "pays": [
      "156"
    ],
    "texte": "Nord de la Chine (bassins au nord du fleuve Jaune) ; sa présence en Mongolie, en Corée et dans le bassin de l'Amour est discutée, à cause de confusions avec des espèces proches.",
    "milieu": "Rivières lentes, étangs et fossés à fond vaseux, où il s'enfouit ; supporte une eau froide en hiver.",
    "source": "Littérature scientifique",
    "repere": [
      804,
      128
    ]
  },
  "crassule-de-helms": {
    "pays": [
      "036",
      "554"
    ],
    "texte": "Océanie : sud-est de l'Australie (dont la Tasmanie) et Nouvelle-Zélande. Espèce exotique envahissante en Europe.",
    "milieu": "Bords d'étangs, mares et zones humides peu profondes, immergée ou sur la vase exondée.",
    "source": "POWO (Kew)",
    "repere": [
      882,
      374
    ]
  },
  "escargot-geant": {
    "pays": [
      "862",
      "170",
      "328",
      "740",
      "076"
    ],
    "texte": "Nord de l'Amérique du Sud : Venezuela, Colombie, Guyanes et nord du Brésil.",
    "milieu": "Mares, marais, fossés et lacs à eau calme et chaude, riches en végétation.",
    "source": "SeaLifeBase",
    "repere": [
      333,
      241
    ]
  },
  "cabomba-eventail-de-caroline": {
    "pays": [
      "840",
      "484",
      "076",
      "600",
      "858",
      "032",
      "068"
    ],
    "texte": "Deux zones : centre et est des États-Unis jusqu'au nord-est du Mexique, et sud-est de l'Amérique du Sud (sud du Brésil, Bolivie, Paraguay, Uruguay, nord-est de l'Argentine).",
    "milieu": "Étangs, lacs et cours d'eau lents aux eaux claires, enracinée dans la vase jusqu'à quelques mètres de profondeur.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      305,
      257
    ]
  },
  "myriophylle-heterophylle": {
    "pays": [
      "840",
      "124",
      "192",
      "320",
      "484"
    ],
    "texte": "Amérique du Nord : centre et est des États-Unis et sud-est du Canada, jusqu'au Mexique, au Guatemala et à Cuba ; espèce exotique envahissante en Europe (interdite dans l'UE).",
    "milieu": "Lacs, étangs et rivières lentes, en eau claire peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      279,
      134
    ]
  },
  "perche-soleil": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Est de l'Amérique du Nord : sud-est du Canada et nord-est et centre des États-Unis (Grands Lacs, haut Mississippi, versant atlantique).",
    "milieu": "Lacs, étangs et rivières lentes à l'eau claire et riche en végétation, près des berges peu profondes.",
    "source": "FishBase",
    "repere": [
      296,
      121
    ]
  },
  "goujon-de-l-amour": {
    "pays": [
      "643",
      "156",
      "408"
    ],
    "texte": "Extrême-Orient : bassin de l'Amour et rivières voisines, Russie, nord-est de la Chine et Corée du Nord. Espèce exotique envahissante préoccupante pour l'UE.",
    "milieu": "Mares, étangs, marais et bras morts très végétalisés, eau calme pouvant geler l'hiver.",
    "source": "FishBase",
    "repere": [
      825,
      108
    ]
  },
  "jussie-a-grandes-fleurs": {
    "pays": [
      "076",
      "032",
      "858",
      "600",
      "068",
      "192",
      "320",
      "840"
    ],
    "texte": "Amérique du Sud (Brésil, Argentine, Uruguay, Paraguay, Bolivie), Amérique centrale et Cuba ; sud-est des États-Unis (indigénat parfois discuté). Espèce exotique envahissante en Europe.",
    "milieu": "Berges de cours d'eau lents, étangs et marais, avec des tiges flottantes et dressées hors de l'eau.",
    "source": "POWO (Kew)",
    "repere": [
      343,
      338
    ]
  },
  "poisson-chat-noir-americain": {
    "pays": [
      "124",
      "840",
      "484"
    ],
    "texte": "Amérique du Nord : sud du Canada, centre et est des États-Unis et nord du Mexique.",
    "milieu": "Étangs, lacs, bras morts et rivières lentes à fond vaseux, très tolérant aux eaux troubles et pauvres en oxygène.",
    "source": "FishBase",
    "repere": [
      266,
      134
    ]
  },
  "ecrevisse-a-taches-rouges": {
    "pays": [
      "840"
    ],
    "texte": "États-Unis : bassin de la rivière Ohio (Ohio, Kentucky, Indiana, Tennessee).",
    "milieu": "Rivières, ruisseaux et lacs à fond de pierres et de graviers, aux eaux fraîches.",
    "source": "SeaLifeBase",
    "repere": [
      282,
      131
    ]
  },
  "moule-pygmee": {
    "pays": [
      "156",
      "704",
      "418",
      "116",
      "764",
      "410"
    ],
    "texte": "Asie de l'Est et du Sud-Est : Chine, Corée, Vietnam, Laos, Cambodge et Thaïlande ; très invasive en Amérique du Sud.",
    "milieu": "Rivières et lacs, fixée en masse sur les pierres, le bois et les ouvrages immergés.",
    "source": "WoRMS",
    "repere": [
      798,
      176
    ]
  },
  "poisson-tete-de-serpent-du-nord": {
    "pays": [
      "156",
      "410",
      "408",
      "643"
    ],
    "texte": "Asie de l'Est : Chine, péninsule coréenne et bassin de l'Amour (extrême-est de la Russie).",
    "milieu": "Étangs, marais, canaux et rivières lentes à fond vaseux et très végétalisés ; respire l'air et supporte une eau pauvre en oxygène.",
    "source": "FishBase",
    "repere": [
      817,
      134
    ]
  },
  "elodee-de-nuttall": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Amérique du Nord tempérée : États-Unis et sud du Canada. Espèce exotique envahissante préoccupante pour l'UE.",
    "milieu": "Lacs, étangs, canaux et rivières lentes, en eau claire et souvent riche en nutriments.",
    "source": "POWO",
    "repere": [
      283,
      121
    ]
  },
  "gambusie-2": {
    "pays": [
      "840"
    ],
    "texte": "Est des États-Unis : bassins versants de l'Atlantique et du golfe du Mexique, du New Jersey à l'Alabama. Introduite dans le sud de l'Europe, dont la France.",
    "milieu": "Mares, étangs et lacs végétalisés à l'eau calme, en bancs près des berges, parfois en eau saumâtre.",
    "source": "FishBase",
    "repere": [
      287,
      147
    ]
  },
  "grand-lagarosiphon": {
    "pays": [
      "710",
      "426",
      "072",
      "716"
    ],
    "texte": "Afrique australe : Afrique du Sud, Lesotho, Botswana et Zimbabwe.",
    "milieu": "Plante immergée des ruisseaux et étangs d'altitude, à eau claire et fraîche.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      576,
      338
    ]
  },
  "alternanthera-rosanervig": {
    "pays": [
      "076",
      "600",
      "032",
      "068",
      "858"
    ],
    "texte": "Amérique du Sud : Brésil, Paraguay, Argentine, Bolivie et Uruguay ; « Rosanervig » est une sélection d'élevage de cette espèce.",
    "milieu": "Berges humides et eaux peu profondes des rivières et marais, souvent en partie émergée.",
    "source": "POWO",
    "repere": [
      348,
      335
    ]
  },
  "ammannia-gracilis": {
    "pays": [
      "854",
      "140",
      "266",
      "324",
      "624",
      "466",
      "562",
      "686"
    ],
    "texte": "Afrique de l'Ouest et du Centre-Ouest : Sénégal, Guinée, Guinée-Bissau, Mali, Burkina Faso, Niger, Centrafrique et Gabon.",
    "milieu": "Marais et zones inondées saisonnièrement, en savane tropicale à saison sèche marquée.",
    "source": "POWO",
    "repere": [
      486,
      218
    ]
  },
  "cardamine-lyrata": {
    "pays": [
      "156",
      "392",
      "410",
      "408",
      "643"
    ],
    "texte": "Asie de l'Est : Chine, Japon, péninsule coréenne et extrême-orient russe.",
    "milieu": "Berges humides de ruisseaux, sources et marais, dans une eau fraîche.",
    "source": "POWO (Kew)",
    "repere": [
      824,
      134
    ]
  },
  "fougere-aquatique-ceratopteris": {
    "pays": [
      "356",
      "144",
      "050",
      "104",
      "764",
      "418",
      "116",
      "704",
      "458",
      "360",
      "608",
      "156",
      "158",
      "392",
      "598",
      "036",
      "024",
      "076",
      "840",
      "170",
      "188",
      "218",
      "222",
      "231",
      "320",
      "328",
      "340",
      "388",
      "404",
      "410",
      "408",
      "450",
      "484",
      "508",
      "524",
      "558",
      "591",
      "630",
      "090",
      "706",
      "729",
      "728",
      "740",
      "834",
      "800",
      "862",
      "894",
      "716"
    ],
    "texte": "Pantropicale : Asie tropicale jusqu'au Japon, à la Corée, à la Nouvelle-Guinée et au nord de l'Australie, Afrique tropicale et Madagascar, et Amérique tropicale, du sud des États-Unis au Brésil (le genre est en cours de révision, certaines populations pourraient être séparées).",
    "milieu": "Rizières, fossés, marais et berges boueuses, en eau peu profonde, flottante ou enracinée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      791,
      225
    ]
  },
  "didiplis-diandra": {
    "pays": [
      "840",
      "484"
    ],
    "texte": "Amérique du Nord : est et centre des États-Unis et nord-est du Mexique.",
    "milieu": "Mares, bords d'étangs et marais aux eaux peu profondes, émergée ou immergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      270,
      140
    ]
  },
  "heteranthera-zosterifolia": {
    "pays": [
      "076",
      "068",
      "600",
      "032",
      "858"
    ],
    "texte": "Amérique du Sud : Brésil, Bolivie, Paraguay, nord de l'Argentine et Uruguay (bassin du Paraguay, Pantanal).",
    "milieu": "Marais, mares et eaux calmes peu profondes, submergée ou émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      343,
      315
    ]
  },
  "heteranthera-reniformis": {
    "pays": [
      "840",
      "484",
      "192",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "076",
      "604",
      "068",
      "600",
      "032"
    ],
    "texte": "Amériques : du centre et de l'est des États-Unis au Mexique, aux Antilles, à l'Amérique centrale et à l'Amérique du Sud jusqu'à l'Argentine.",
    "milieu": "Vases et bords de mares, fossés et rives boueuses, souvent émergée, parfois immergée en eau peu profonde.",
    "source": "POWO",
    "repere": [
      292,
      225
    ]
  },
  "hemianthus-callitrichoides-cuba": {
    "pays": [
      "192",
      "044",
      "214",
      "332",
      "388",
      "630"
    ],
    "texte": "Caraïbes : Cuba, Bahamas, Hispaniola (Haïti et République dominicaine), Jamaïque et Porto Rico.",
    "milieu": "Berges humides et fonds peu profonds de ruisseaux et de mares, sur roche ou sable, émergée ou immergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      282,
      184
    ]
  },
  "micranthemum-umbrosum": {
    "pays": [
      "840",
      "484",
      "192",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "076"
    ],
    "texte": "Amériques : sud-est des États-Unis, Caraïbes, Amérique centrale et nord de l'Amérique du Sud.",
    "milieu": "Berges marécageuses, bords d'étangs et ruisseaux ombragés, souvent émergée sur la vase humide.",
    "source": "POWO (Kew)",
    "repere": [
      279,
      209
    ]
  },
  "micranthemum-monte-carlo": {
    "pays": [
      "032",
      "858",
      "076"
    ],
    "texte": "Amérique du Sud : nord-est de l'Argentine, Uruguay et sud du Brésil. Introduite en aquariophilie depuis l'Argentine.",
    "milieu": "Berges humides et bords de cours d'eau, en tapis sur la vase ou le sable, émergée ou partiellement immergée.",
    "source": "Flowgrow / herbier",
    "repere": [
      350,
      351
    ]
  },
  "hydrocotyle-verticillata": {
    "pays": [
      "840",
      "484",
      "320",
      "188",
      "192",
      "170",
      "604",
      "068",
      "076",
      "600",
      "858",
      "032",
      "706",
      "834",
      "508",
      "710",
      "450",
      "268",
      "031",
      "364",
      "024",
      "044",
      "084",
      "072",
      "108",
      "516",
      "152",
      "180",
      "214",
      "222",
      "332",
      "388",
      "558",
      "630",
      "646",
      "800",
      "894",
      "716"
    ],
    "texte": "Très large aire : Amériques (des États-Unis au Chili et à l'Argentine, Antilles comprises), Afrique de l'Est, centrale et australe, Madagascar, et Caucase jusqu'au nord de l'Iran.",
    "milieu": "Berges humides, marais et prairies inondées, rampant sur la vase ou en eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      333,
      273
    ]
  },
  "hydrocotyle-tripartita": {
    "pays": [
      "036",
      "554"
    ],
    "texte": "Océanie : est de l'Australie (Queensland, Nouvelle-Galles du Sud, Victoria) et Nouvelle-Zélande ; la plante vendue en aquarium sous ce nom (« Japan ») n'est pas forcément cette espèce.",
    "milieu": "Sols humides, prairies mouillées et bords d'eau ombragés.",
    "source": "Wikipedia",
    "repere": [
      898,
      361
    ]
  },
  "hygrophila-corymbosa": {
    "pays": [
      "116",
      "418",
      "104",
      "608",
      "764"
    ],
    "texte": "Asie du Sud-Est : Indochine (Thaïlande, Myanmar, Laos, Cambodge) et Philippines.",
    "milieu": "Berges de rivières, marais et zones inondées, émergée une partie de l'année.",
    "source": "POWO",
    "repere": [
      782,
      209
    ]
  },
  "hygrophila-difformis": {
    "pays": [
      "356",
      "050",
      "524",
      "064",
      "104",
      "036",
      "144"
    ],
    "texte": "Sous-continent indien : Inde, Népal, Bhoutan, Bangladesh, Sri Lanka et Birmanie ; la liste de Kew la cite aussi dans le nord de l'Australie.",
    "milieu": "Bords de mares, rizières et cours d'eau lents, en eau peu profonde, souvent émergée à la saison sèche.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      760,
      192
    ]
  },
  "hygrophila-pinnatifida": {
    "pays": [
      "356"
    ],
    "texte": "Inde : endémique des Ghâts occidentaux (Karnataka, Kerala, Tamil Nadu).",
    "milieu": "Ruisseaux et rivières de collines, souvent fixée sur les rochers dans le courant.",
    "source": "POWO (Kew)",
    "repere": [
      711,
      218
    ]
  },
  "limnophila-aromatica": {
    "pays": [
      "356",
      "104",
      "764",
      "418",
      "116",
      "704",
      "156",
      "392",
      "458",
      "360",
      "608",
      "036",
      "050",
      "598",
      "410",
      "408",
      "144",
      "158"
    ],
    "texte": "Asie tropicale et orientale : Inde, Sri Lanka, Bangladesh, Asie du Sud-Est, sud de la Chine, Taïwan, Corée et Japon, jusqu'à la Nouvelle-Guinée et au nord de l'Australie.",
    "milieu": "Rizières, mares et fossés peu profonds ; cultivée aussi comme herbe aromatique en Asie du Sud-Est.",
    "source": "WCVP (Kew) via GBIF, Flora of Thailand",
    "repere": [
      790,
      209
    ]
  },
  "lindernia-rotundifolia": {
    "pays": [
      "356",
      "144",
      "450",
      "050"
    ],
    "texte": "Océan Indien : Inde, Sri Lanka, Bangladesh, Madagascar, Comores, Maurice et La Réunion.",
    "milieu": "Bords de rizières, fossés et sols détrempés, en petite plante rampante émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      695,
      263
    ]
  },
  "ludwigia-arcuata": {
    "pays": [
      "840"
    ],
    "texte": "Amérique du Nord : sud-est des États-Unis (de la Virginie à la Floride et l'Alabama).",
    "milieu": "Marais, bords d'étangs et fossés, en eau peu profonde ou sur sol détrempé.",
    "source": "POWO",
    "repere": [
      279,
      157
    ]
  },
  "ludwigia-glandulosa": {
    "pays": [
      "840"
    ],
    "texte": "Centre et est des États-Unis, du Maryland à la Floride et au Texas.",
    "milieu": "Marais, fossés, bords d'étangs et forêts inondées, en eau peu profonde.",
    "source": "POWO",
    "repere": [
      268,
      147
    ]
  },
  "ludwigia-sedioides": {
    "pays": [
      "591",
      "170",
      "862",
      "076"
    ],
    "texte": "Amérique centrale et du Sud : Panama, Colombie, Venezuela et Brésil.",
    "milieu": "Mares, marais et eaux stagnantes, avec ses rosettes de feuilles flottant en surface.",
    "source": "POWO (Kew)",
    "repere": [
      324,
      257
    ]
  },
  "lobelia-cardinale": {
    "pays": [
      "124",
      "840",
      "484",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "084",
      "222"
    ],
    "texte": "Amériques : du sud-est du Canada et des États-Unis jusqu'au Mexique, à l'Amérique centrale et au nord de la Colombie.",
    "milieu": "Berges de ruisseaux, marais et prairies humides, les pieds dans l'eau ou sur sol détrempé.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      260,
      160
    ]
  },
  "mayaca-fluviatilis": {
    "pays": [
      "840",
      "484",
      "320",
      "340",
      "558",
      "188",
      "591",
      "192",
      "388",
      "780",
      "170",
      "862",
      "328",
      "740",
      "218",
      "604",
      "068",
      "076",
      "600",
      "032",
      "084",
      "858"
    ],
    "texte": "Du sud-est des États-Unis à l'Argentine et à l'Uruguay, Amérique centrale et Antilles comprises (Cuba, Jamaïque, Trinité) ; certains auteurs découpent ce groupe en plusieurs espèces.",
    "milieu": "Ruisseaux clairs, marais et bords d'étangs aux eaux douces et acides, souvent sur sable.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      333,
      273
    ]
  },
  "myriophylle-du-mato-grosso": {
    "pays": [
      "076",
      "068",
      "600",
      "604",
      "218",
      "170",
      "862",
      "328",
      "740"
    ],
    "texte": "Amérique du Sud tropicale : Brésil (Mato Grosso), Bolivie, Paraguay, Pérou, Équateur, Colombie, Venezuela et Guyanes.",
    "milieu": "Eaux calmes et peu profondes des marais, lagunes et bras morts.",
    "source": "POWO",
    "repere": [
      339,
      296
    ]
  },
  "naiade-de-guadalupe": {
    "pays": [
      "124",
      "840",
      "484",
      "192",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "218",
      "604",
      "076",
      "068",
      "600",
      "032"
    ],
    "texte": "Amériques : du sud du Canada et des États-Unis au Mexique, aux Antilles, à l'Amérique centrale et à l'Amérique du Sud (et aux Galápagos).",
    "milieu": "Lacs, étangs, canaux et rivières lentes, entièrement immergée, en eau claire.",
    "source": "POWO",
    "repere": [
      279,
      209
    ]
  },
  "nesaea-crassicaulis": {
    "pays": [
      "686",
      "324",
      "624",
      "562",
      "148",
      "140",
      "024",
      "072",
      "516",
      "710",
      "716",
      "894",
      "508",
      "834",
      "404",
      "800",
      "120",
      "180",
      "384",
      "450",
      "478"
    ],
    "texte": "Afrique tropicale et australe et Madagascar : de la Mauritanie, du Sénégal et de la Côte d'Ivoire au Tchad et au Cameroun, puis jusqu'à l'Afrique de l'Est et au nord de l'Afrique du Sud. Nom valide actuel : Ammannia crassicaulis.",
    "milieu": "Marais, bords de rivières et plaines inondables, dans l'eau stagnante ou courante peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      561,
      273
    ]
  },
  "pogostemon-erectus": {
    "pays": [
      "356"
    ],
    "texte": "Inde : Ghâts occidentaux (Maharashtra, Karnataka).",
    "milieu": "Zones humides saisonnières et bords de ruisseaux, émergée ou temporairement inondée.",
    "source": "POWO (Kew)",
    "repere": [
      705,
      205
    ]
  },
  "pogostemon-stellatus": {
    "pays": [
      "356",
      "050",
      "064",
      "524",
      "144",
      "104",
      "764",
      "418",
      "116",
      "704",
      "156",
      "458",
      "360",
      "598",
      "036",
      "392",
      "410",
      "408",
      "608",
      "158"
    ],
    "texte": "De l'Inde et du Sri Lanka à l'Asie du Sud-Est, à la Chine, à Taïwan, à la Corée et au Japon, jusqu'en Nouvelle-Guinée et au nord de l'Australie.",
    "milieu": "Marais, rizières, berges boueuses et lits de rivières temporairement inondés.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      778,
      225
    ]
  },
  "proserpinaca-palustris": {
    "pays": [
      "124",
      "840",
      "484",
      "320",
      "192",
      "388",
      "170",
      "044",
      "076",
      "222",
      "858"
    ],
    "texte": "Amérique du Nord (est du Canada et des États-Unis) jusqu'au Mexique, à l'Amérique centrale, aux Antilles et à la Colombie ; aussi dans le sud du Brésil et en Uruguay.",
    "milieu": "Marais, mares, fossés et rives humides, en eau peu profonde ou émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      273,
      160
    ]
  },
  "rotala-macrandra": {
    "pays": [
      "356"
    ],
    "texte": "Asie du Sud : sud de l'Inde.",
    "milieu": "Rizières, marais et bords de cours d'eau, en eau peu profonde et ensoleillée.",
    "source": "POWO",
    "repere": [
      712,
      222
    ]
  },
  "rotala-wallichii": {
    "pays": [
      "050",
      "156",
      "356",
      "418",
      "458",
      "104",
      "158",
      "764",
      "704"
    ],
    "texte": "Asie du Sud et du Sud-Est : du nord du Bengale-Occidental (Inde) au Bangladesh, au Myanmar, à l'Indochine, à la Malaisie péninsulaire, au sud-est de la Chine et à Taïwan.",
    "milieu": "Rizières, marais et bords de mares, en eau peu profonde, émergée ou immergée selon la saison.",
    "source": "POWO",
    "repere": [
      774,
      192
    ]
  },
  "rotala-indica": {
    "pays": [
      "356",
      "144",
      "050",
      "104",
      "764",
      "418",
      "116",
      "704",
      "156",
      "158",
      "392",
      "410",
      "608",
      "360",
      "458",
      "004",
      "364",
      "408",
      "524",
      "586",
      "762",
      "860"
    ],
    "texte": "Asie tropicale et tempérée chaude : de l'Iran, de l'Afghanistan et de l'Asie centrale à l'Inde, au Sri Lanka, à l'Asie du Sud-Est, à la Chine, à la Corée et au Japon. En aquariophilie, la plante vendue sous ce nom est très souvent Rotala rotundifolia.",
    "milieu": "Rizières, mares et terrains humides, en eau très peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      787,
      192
    ]
  },
  "staurogyne-repens": {
    "pays": [
      "076",
      "328"
    ],
    "texte": "Amérique du Sud : Brésil et Guyana.",
    "milieu": "Berges humides et ruisseaux, où elle pousse rampante, souvent émergée.",
    "source": "POWO (Kew)",
    "repere": [
      345,
      296
    ]
  },
  "tonina-fluviatilis": {
    "pays": [
      "484",
      "084",
      "340",
      "558",
      "188",
      "591",
      "192",
      "780",
      "170",
      "862",
      "218",
      "604",
      "068",
      "076",
      "328",
      "740"
    ],
    "texte": "Amériques tropicales : sud-est du Mexique, Amérique centrale (du Belize au Panama), Cuba, Trinité, et nord de l'Amérique du Sud (Colombie, Venezuela, Guyanes, Équateur, Pérou, Bolivie, Brésil).",
    "milieu": "Ruisseaux et rivières à eau noire, très douce et acide, ainsi que les marais de savane.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      327,
      251
    ]
  },
  "cabomba-rouge": {
    "pays": [
      "170",
      "862",
      "328",
      "740",
      "218",
      "604",
      "068",
      "076",
      "188",
      "591",
      "340",
      "192",
      "780"
    ],
    "texte": "Amérique tropicale : Cuba, Amérique centrale (Honduras, Costa Rica, Panama) et nord de l'Amérique du Sud jusqu'au Brésil et à la Bolivie.",
    "milieu": "Eaux calmes et claires, lacs et cours d'eau lents, enracinée dans la vase.",
    "source": "POWO",
    "repere": [
      327,
      273
    ]
  },
  "egeria-dense": {
    "pays": [
      "076",
      "858",
      "032",
      "068"
    ],
    "texte": "Amérique du Sud : sud-est du Brésil, Bolivie, Uruguay et nord-est de l'Argentine ; invasive en France et dans de nombreux pays.",
    "milieu": "Lacs, étangs et rivières lentes, en herbiers submergés denses.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      360,
      348
    ]
  },
  "elodee-du-canada": {
    "pays": [
      "124",
      "840"
    ],
    "texte": "Amérique du Nord : Canada et États-Unis. Introduite en Europe au XIXe siècle, elle est naturalisée en France mais n'y est pas indigène.",
    "milieu": "Lacs, étangs, canaux et rivières lentes à l'eau claire et fraîche, entièrement immergée.",
    "source": "POWO",
    "repere": [
      274,
      111
    ]
  },
  "phyllanthus-flottant": {
    "pays": [
      "076",
      "604",
      "218",
      "170",
      "068",
      "862",
      "600",
      "032",
      "484"
    ],
    "texte": "Amérique du Sud, surtout le bassin de l'Amazone (Brésil, Pérou, Équateur, Colombie, Bolivie, Venezuela, Paraguay, nord de l'Argentine), et sud-est du Mexique.",
    "milieu": "Surface des eaux calmes : bras morts, lacs de plaine inondable et bordures de rivières lentes.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      327,
      276
    ]
  },
  "azolla-fausse-fougere": {
    "pays": [
      "840",
      "484",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "218",
      "604",
      "068",
      "076",
      "152",
      "032",
      "858",
      "600",
      "124",
      "214",
      "222",
      "328"
    ],
    "texte": "Amériques : de l'ouest du Canada et des États-Unis au Chili et à l'Argentine, Amérique centrale comprise. Remarque : naturalisée en Europe, y compris en France.",
    "milieu": "Petite fougère flottante des eaux calmes : mares, fossés, étangs et canaux riches en nutriments.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      291,
      257
    ]
  },
  "faux-nenuphar-hydrocleys": {
    "pays": [
      "320",
      "591",
      "780",
      "170",
      "862",
      "328",
      "740",
      "218",
      "068",
      "076",
      "600",
      "032",
      "630"
    ],
    "texte": "Amérique tropicale : du Guatemala, de Porto Rico et de Trinité jusqu'à l'Argentine, Brésil compris.",
    "milieu": "Mares, étangs et bras morts aux eaux calmes, feuilles flottantes à la surface.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      333,
      289
    ]
  },
  "nymphoides-aquatica": {
    "pays": [
      "840"
    ],
    "texte": "Amérique du Nord : sud-est des États-Unis (plaine côtière, de la Floride au New Jersey et au Texas).",
    "milieu": "Étangs, lacs et marais à l'eau calme et acide, feuilles flottantes en surface.",
    "source": "POWO",
    "repere": [
      282,
      157
    ]
  },
  "nymphoides-hydrophylla": {
    "pays": [
      "364",
      "586",
      "356",
      "524",
      "050",
      "144",
      "104",
      "764",
      "418",
      "116",
      "704",
      "458",
      "156",
      "158",
      "410"
    ],
    "texte": "Asie tropicale et subtropicale : de l'Iran et du Pakistan à l'Inde, au Sri Lanka, à l'Asie du Sud-Est, au sud de la Chine, à Taïwan et à la Corée (île de Jeju). Nom accepté par Kew : Nymphoides hydrophyllum.",
    "milieu": "Mares, étangs, rizières et fossés en eau calme, feuilles flottantes à la surface.",
    "source": "POWO",
    "repere": [
      760,
      192
    ]
  },
  "mousse-de-singapour": {
    "pays": [
      "764",
      "458",
      "360",
      "608",
      "704",
      "116"
    ],
    "texte": "Asie du Sud-Est tropicale : Thaïlande, Malaisie, Singapour, Indonésie, Philippines, Vietnam et Cambodge. L'identité exacte des mousses vendues sous ce nom est souvent incertaine.",
    "milieu": "Rochers, racines et berges humides au bord des ruisseaux forestiers, souvent éclaboussés ou immergés.",
    "source": "Tropicos",
    "repere": [
      793,
      241
    ]
  },
  "mousse-de-noel": {
    "pays": [
      "764",
      "458",
      "360",
      "608",
      "704"
    ],
    "texte": "Asie du Sud-Est (Thaïlande, Malaisie, Indonésie, Philippines, Vietnam). L'identité des mousses vendues sous ce nom reste discutée.",
    "milieu": "Rochers et bois humides au bord des ruisseaux forestiers, souvent dans les embruns.",
    "source": "POWO (Kew)",
    "repere": [
      806,
      241
    ]
  },
  "mousse-pleureuse": {
    "pays": [
      "392",
      "156"
    ],
    "texte": "Asie de l'Est : Japon et probablement Chine ; son aire naturelle exacte est mal documentée.",
    "milieu": "Rochers et bois humides au bord des ruisseaux, dans les zones éclaboussées et ombragées.",
    "source": "Herbier / Flowgrow",
    "repere": [
      834,
      160
    ]
  },
  "fissidens-mousse-phoenix": {
    "pays": [
      "840",
      "124",
      "250",
      "276",
      "826",
      "156",
      "392"
    ],
    "texte": "Hémisphère Nord : Amérique du Nord, Europe (dont la France) et Asie ; espèce de mousse dont la répartition précise est mal connue.",
    "milieu": "Pierres et bois immergés dans les sources, ruisseaux et lacs à eau claire.",
    "source": "AlgaeBase / bryologie",
    "repere": [
      266,
      134
    ]
  },
  "riccardia-mousse-corail": {
    "pays": [
      "250",
      "276",
      "056",
      "528",
      "826",
      "372",
      "040",
      "756",
      "380",
      "724",
      "620",
      "203",
      "616",
      "752",
      "578",
      "208",
      "246",
      "643",
      "392",
      "124",
      "840"
    ],
    "texte": "Hémisphère nord (holarctique) : l'Europe, dont la France, une partie de l'Asie (Russie, Japon) et l'Amérique du Nord. Attention : les plantes vendues sous ce nom en aquariophilie viennent souvent d'Asie et pourraient être une autre espèce de Riccardia.",
    "milieu": "Rochers, bois et sol humides au bord des ruisseaux et des sources, souvent à l'ombre.",
    "source": "Littérature bryologique",
    "repere": [
      524,
      96
    ]
  },
  "pellia-monosolenium": {
    "pays": [
      "356",
      "524",
      "156",
      "158",
      "392",
      "704"
    ],
    "texte": "Asie : Inde (Himalaya), Népal, Chine (Sichuan, Guangdong), Taïwan, Japon (Ryukyu) et nord du Vietnam, ainsi qu'à Hawaï.",
    "milieu": "Sols humides, bords de rizières, de fossés et de ruisseaux, à basse et moyenne altitude.",
    "source": "Plants (MDPI, 2025)",
    "repere": [
      784,
      176
    ]
  },
  "mousse-de-source": {
    "pays": [
      "250",
      "724",
      "620",
      "826",
      "372",
      "276",
      "380",
      "616",
      "752",
      "578",
      "246",
      "756",
      "040",
      "643",
      "792",
      "504",
      "012",
      "392",
      "156",
      "124",
      "840",
      "352"
    ],
    "texte": "Hémisphère nord tempéré : Europe (dont la France, où elle est indigène), Afrique du Nord, Asie du Nord et Amérique du Nord.",
    "milieu": "Ruisseaux, sources et rivières à l'eau fraîche et courante, fixée sur les pierres et les racines.",
    "source": "POWO (Kew)",
    "repere": [
      524,
      96
    ]
  },
  "glossostigma": {
    "pays": [
      "036",
      "554"
    ],
    "texte": "Océanie : sud-est de l'Australie (dont la Tasmanie) et Nouvelle-Zélande.",
    "milieu": "Bords vaseux de lacs, d'étangs et de ruisseaux, en tapis ras sur les rives régulièrement inondées.",
    "source": "POWO",
    "repere": [
      907,
      370
    ]
  },
  "lilaeopsis-du-bresil": {
    "pays": [
      "076",
      "600",
      "858",
      "032"
    ],
    "texte": "Sud-est et sud du Brésil, Paraguay, Uruguay et nord-est de l'Argentine (classée aujourd'hui sous Lilaeopsis minor par POWO).",
    "milieu": "Berges vaseuses et sableuses de cours d'eau, souvent submergée lors des crues.",
    "source": "POWO",
    "repere": [
      355,
      348
    ]
  },
  "lilaeopsis-de-nouvelle-zelande": {
    "pays": [
      "554",
      "036"
    ],
    "texte": "Océanie : île du Sud de la Nouvelle-Zélande et Tasmanie (Australie).",
    "milieu": "Vasières humides, bords de lacs et estuaires, souvent submergée par intermittence.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      941,
      391
    ]
  },
  "utriculaire-gazon": {
    "pays": [
      "050",
      "156",
      "356",
      "104",
      "144",
      "764"
    ],
    "texte": "Asie du Sud et du Sud-Est : Sri Lanka, Inde, Bangladesh, Myanmar, Thaïlande et sud de la Chine (Yunnan, Guangdong, Fujian).",
    "milieu": "Sols détrempés, tourbières et bords de mares en climat tropical humide ; plante carnivore qui capture de minuscules proies.",
    "source": "POWO",
    "repere": [
      752,
      192
    ]
  },
  "eleocharis-vivipara": {
    "pays": [
      "840"
    ],
    "texte": "Sud-est des États-Unis : de l'est du Texas à l'est de la Virginie, surtout en Floride.",
    "milieu": "Bords d'étangs, marais et fossés, dans l'eau ou sur la vase humide.",
    "source": "POWO (Kew)",
    "repere": [
      276,
      158
    ]
  },
  "cyperus-helferi": {
    "pays": [
      "764",
      "104",
      "116"
    ],
    "texte": "Asie du Sud-Est : Thaïlande, Birmanie et Cambodge, ainsi que les îles Andaman (Inde).",
    "milieu": "Ruisseaux et rivières à eau lente ou stagnante, en partie immergé.",
    "source": "POWO (via Wikipédia)",
    "repere": [
      774,
      215
    ]
  },
  "fougere-trefle-marsilea": {
    "pays": [
      "036"
    ],
    "texte": "Endémique d'Australie, présente dans tous les États continentaux.",
    "milieu": "Mares temporaires, marais, billabongs et lits de rivières qui s'assèchent, sur la vase.",
    "source": "Florabase / VicFlora",
    "repere": [
      863,
      338
    ]
  },
  "blyxa-japonica": {
    "pays": [
      "392",
      "156",
      "158",
      "410",
      "356",
      "764",
      "704",
      "360",
      "524",
      "050",
      "458",
      "116",
      "408",
      "104",
      "598"
    ],
    "texte": "Asie de l'Est, du Sud et du Sud-Est : Japon, Chine, Taïwan, Corée, Inde, Népal, Bangladesh, Birmanie, Thaïlande, Cambodge, Vietnam, Malaisie, Indonésie et Nouvelle-Guinée.",
    "milieu": "Rizières, fossés et bords d'étangs, en eau peu profonde et calme.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      811,
      176
    ]
  },
  "sagittaire-naine": {
    "pays": [
      "840",
      "170",
      "862"
    ],
    "texte": "Est des États-Unis (côte atlantique et golfe du Mexique, du Massachusetts à la Floride et à l'Alabama), avec des stations en Colombie et au nord-ouest du Venezuela.",
    "milieu": "Rives vaseuses ou sableuses des estuaires et cours d'eau soumis à la marée, en eau douce ou légèrement saumâtre.",
    "source": "POWO",
    "repere": [
      299,
      137
    ]
  },
  "sagittaria-platyphylla": {
    "pays": [
      "840",
      "484",
      "591"
    ],
    "texte": "Sud-est et centre-sud des États-Unis (du Texas à la Floride, jusqu'au sud de l'Illinois), avec des populations au Mexique et au Panama. Invasive en Australie, Afrique du Sud et Chine.",
    "milieu": "Marais, bords d'étangs et de rivières lentes, en eau peu profonde, partiellement émergée.",
    "source": "POWO",
    "repere": [
      261,
      153
    ]
  },
  "helanthium-bolivianum": {
    "pays": [
      "484",
      "320",
      "340",
      "558",
      "188",
      "591",
      "192",
      "170",
      "862",
      "218",
      "604",
      "068",
      "076",
      "600",
      "032"
    ],
    "texte": "Amériques tropicales : sud du Mexique, Amérique centrale, Antilles et Amérique du Sud.",
    "milieu": "Berges marécageuses, mares et ruisseaux peu profonds, sur fonds sableux.",
    "source": "POWO (Kew)",
    "repere": [
      328,
      289
    ]
  },
  "echinodorus-tenellus": {
    "pays": [
      "840",
      "484",
      "320",
      "340",
      "558",
      "188",
      "591",
      "192",
      "388",
      "332",
      "214",
      "862",
      "170",
      "218",
      "068",
      "328",
      "076",
      "600",
      "032",
      "222",
      "740"
    ],
    "texte": "Amériques : est et centre des États-Unis, sud-est du Mexique, Amérique centrale, Antilles et Amérique du Sud jusqu'au Paraguay et au nord de l'Argentine.",
    "milieu": "Berges sableuses ou vaseuses de lacs, d'étangs et de cours d'eau, souvent immergée en eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      333,
      273
    ]
  },
  "vallisneria-americana": {
    "pays": [
      "124",
      "840"
    ],
    "texte": "Est de l'Amérique du Nord : sud-est du Canada et États-Unis. Les signalements au Mexique, en Amérique centrale et aux Antilles ne sont pas retenus par la liste de Kew ; taxonomie discutée avec les espèces proches.",
    "milieu": "Lacs, rivières et estuaires d'eau douce, enracinée sur fond sableux ou vaseux, souvent en grands herbiers.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      287,
      134
    ]
  },
  "vallisneria-gigantea": {
    "pays": [
      "608",
      "598",
      "036",
      "116",
      "540"
    ],
    "texte": "Asie du Sud-Est et Océanie : Philippines, Cambodge, Nouvelle-Guinée, Nouvelle-Calédonie et nord de l'Australie. La liste de Kew range aujourd'hui ce nom sous Vallisneria nana.",
    "milieu": "Rivières et lacs à eau claire, en longues feuilles rubanées sur fond sableux.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      848,
      267
    ]
  },
  "vallisneria-nana": {
    "pays": [
      "036"
    ],
    "texte": "Nord de l'Australie : Kimberley (Australie-Occidentale), Territoire du Nord et Queensland.",
    "milieu": "Rivières, billabongs et lagunes à l'eau claire, sur fond sableux ou vaseux.",
    "source": "Littérature botanique",
    "repere": [
      867,
      305
    ]
  },
  "cryptocoryne-balansae": {
    "pays": [
      "764",
      "704",
      "418",
      "104",
      "156"
    ],
    "texte": "Asie du Sud-Est : Thaïlande, Vietnam, Laos, Myanmar et sud de la Chine (Guangxi). Nom valide actuel : Cryptocoryne crispatula var. balansae.",
    "milieu": "Rivières et ruisseaux au courant modéré sur substrat calcaire, généralement immergée.",
    "source": "POWO",
    "repere": [
      783,
      199
    ]
  },
  "cryptocoryne-beckettii": {
    "pays": [
      "144"
    ],
    "texte": "Sri Lanka, endémique.",
    "milieu": "Rivières et ruisseaux de plaine, parfois au courant soutenu, inondée une partie de l'année.",
    "source": "POWO (Kew)",
    "repere": [
      724,
      233
    ]
  },
  "cryptocoryne-undulata": {
    "pays": [
      "144"
    ],
    "texte": "Asie du Sud, endémique du Sri Lanka.",
    "milieu": "Ruisseaux et petites rivières de plaine, sur fond sableux ou argileux, immergée ou émergée selon les saisons.",
    "source": "POWO",
    "repere": [
      724,
      234
    ]
  },
  "cryptocoryne-lutea": {
    "pays": [
      "144"
    ],
    "texte": "Endémique du Sri Lanka (aujourd'hui souvent rattachée à Cryptocoryne walkeri).",
    "milieu": "Berges de ruisseaux et petites rivières, sur sol sableux ou caillouteux, émergée ou immergée selon les saisons.",
    "source": "POWO",
    "repere": [
      724,
      233
    ]
  },
  "cryptocoryne-pontederiifolia": {
    "pays": [
      "360"
    ],
    "texte": "Asie du Sud-Est : Indonésie (Sumatra et Bornéo).",
    "milieu": "Ruisseaux de forêt ombragés à l'eau courante, sur fond argileux.",
    "source": "POWO",
    "repere": [
      782,
      260
    ]
  },
  "cryptocoryne-spiralis": {
    "pays": [
      "356",
      "050"
    ],
    "texte": "Asie du Sud : sud et est de l'Inde et Bangladesh.",
    "milieu": "Berges de rivières, rizières et zones marécageuses, inondées en saison des pluies et souvent à sec en saison sèche.",
    "source": "POWO",
    "repere": [
      720,
      202
    ]
  },
  "cryptocoryne-usteriana": {
    "pays": [
      "608"
    ],
    "texte": "Philippines : îles de Guimaras et de Panay (Cebu selon certaines sources). Espèce menacée par la cueillette pour l'aquariophilie.",
    "milieu": "Affluents rocheux de rivières de plaine au courant modéré et mares inondées en saison des pluies.",
    "source": "POWO",
    "repere": [
      840,
      223
    ]
  },
  "cryptocoryne-affinis": {
    "pays": [
      "458"
    ],
    "texte": "Malaisie péninsulaire : surtout l'État de Pahang, plus rarement le Perak.",
    "milieu": "Ruisseaux forestiers ombragés à l'eau claire et courante, sur fond sableux.",
    "source": "POWO (Kew)",
    "repere": [
      786,
      245
    ]
  },
  "cryptocoryne-cordata": {
    "pays": [
      "764",
      "458",
      "360",
      "096"
    ],
    "texte": "Asie du Sud-Est : sud de la Thaïlande, Malaisie, Sumatra et Bornéo (Indonésie, Malaisie, Brunei).",
    "milieu": "Ruisseaux de forêt et marais tourbeux à l'eau douce, acide et ombragée.",
    "source": "POWO",
    "repere": [
      801,
      254
    ]
  },
  "echinodorus-amazonicus": {
    "pays": [
      "076",
      "068",
      "170",
      "188",
      "192",
      "218",
      "340",
      "558",
      "604",
      "740",
      "862"
    ],
    "texte": "Amérique tropicale : Cuba, Amérique centrale (Honduras, Nicaragua, Costa Rica) et Amérique du Sud (Colombie, Venezuela, Guyanes, Équateur, Pérou, Bolivie, Brésil). Nom aujourd'hui rangé sous Echinodorus grisebachii (Aquarius grisebachii).",
    "milieu": "Berges inondées et marais de forêt, en eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      319,
      267
    ]
  },
  "echinodorus-cordifolius": {
    "pays": [
      "840",
      "484",
      "192",
      "170",
      "862",
      "214",
      "332"
    ],
    "texte": "Amériques : centre et sud-est des États-Unis, est du Mexique, Antilles (Cuba, Hispaniola, Petites Antilles), Colombie et Venezuela. Les plantes plus au sud sont rattachées à des espèces voisines.",
    "milieu": "Marais, fossés et bords d'étangs, enracinée dans la vase, souvent émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      263,
      170
    ]
  },
  "echinodorus-major": {
    "pays": [
      "076"
    ],
    "texte": "Brésil, dans l'est et le centre du pays (sa répartition précise est mal connue).",
    "milieu": "Petits ruisseaux peu profonds et bords de cours d'eau, le plus souvent immergée.",
    "source": "Littérature aquariophile",
    "repere": [
      370,
      305
    ]
  },
  "echinodorus-osiris": {
    "pays": [
      "076",
      "858",
      "032",
      "600"
    ],
    "texte": "Amérique du Sud : sud du Brésil, Uruguay, nord de l'Argentine et Paraguay. Nom considéré comme synonyme d'Echinodorus uruguayensis ; les plantes du commerce sont décrites d'après des cultures.",
    "milieu": "Rivières et ruisseaux au courant faible, berges inondées, souvent immergée sur fond sableux.",
    "source": "NYBG / World Flora Online",
    "repere": [
      358,
      348
    ]
  },
  "echinodorus-parviflorus": {
    "pays": [
      "192",
      "170",
      "862",
      "218",
      "604",
      "068",
      "076",
      "188",
      "340",
      "558",
      "740"
    ],
    "texte": "Amérique tropicale. Le nom est aujourd'hui rangé sous Echinodorus grisebachii (Cuba, Amérique centrale et Amérique du Sud jusqu'au Brésil et à la Bolivie) ; la plante d'aquarium a été décrite du Pérou et de Bolivie (haut Amazone).",
    "milieu": "Mares, marais et bords de cours d'eau lents, souvent en partie émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      306,
      289
    ]
  },
  "echinodorus-uruguayensis": {
    "pays": [
      "076",
      "032",
      "600",
      "858"
    ],
    "texte": "Amérique du Sud : sud du Brésil, nord-est de l'Argentine, Paraguay et Uruguay.",
    "milieu": "Cours d'eau et marais subtropicaux à eau fraîche, enracinée sur fond sableux ou vaseux.",
    "source": "POWO (via Wikipédia)",
    "repere": [
      353,
      351
    ]
  },
  "echinodorus-horizontalis": {
    "pays": [
      "076",
      "604",
      "218",
      "170",
      "862",
      "328"
    ],
    "texte": "Nord de l'Amérique du Sud, bassin amazonien : Brésil, Pérou, Équateur, Colombie, Venezuela et Guyana (nommée aujourd'hui Aquarius horizontalis).",
    "milieu": "Forêts inondées et berges de cours d'eau, émergée à la saison sèche et submergée lors des crues.",
    "source": "USFWS / GBIF",
    "repere": [
      319,
      267
    ]
  },
  "anubias-barteri": {
    "pays": [
      "566",
      "120",
      "226"
    ],
    "texte": "Afrique de l'Ouest et centrale : sud-est du Nigeria, Cameroun et île de Bioko (Guinée équatoriale).",
    "milieu": "Berges ombragées de rivières et de ruisseaux forestiers, fixée sur les rochers et les racines, souvent émergée.",
    "source": "POWO",
    "repere": [
      526,
      241
    ]
  },
  "anubias-gracilis": {
    "pays": [
      "324",
      "694",
      "430"
    ],
    "texte": "Afrique de l'Ouest : Guinée, Sierra Leone et Liberia.",
    "milieu": "Berges marécageuses et forêts humides au bord des cours d'eau, le plus souvent émergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      467,
      228
    ]
  },
  "anubias-heterophylla": {
    "pays": [
      "120",
      "226",
      "266",
      "178",
      "180",
      "024"
    ],
    "texte": "Afrique centrale : Cameroun, Guinée équatoriale, Gabon, Congo, RD Congo et Angola (dont Cabinda).",
    "milieu": "Rochers au bord des cours d'eau et berges humides, en forêt.",
    "source": "POWO (Kew)",
    "repere": [
      539,
      263
    ]
  },
  "anubias-hastifolia": {
    "pays": [
      "120",
      "266",
      "178",
      "180",
      "024",
      "288",
      "384",
      "430",
      "566",
      "768"
    ],
    "texte": "Afrique de l'Ouest et centrale : du Liberia et de la Côte d'Ivoire au Ghana, au Togo, au Nigeria, puis Cameroun, Gabon, Congo, République démocratique du Congo et Angola.",
    "milieu": "Berges ombragées de ruisseaux et rivières de forêt tropicale, sur sol humide ou en partie immergée.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      536,
      260
    ]
  },
  "anubias-coffeefolia": {
    "pays": [
      "566",
      "120",
      "226"
    ],
    "texte": "Forme cultivée d'Anubias barteri var. barteri, espèce d'Afrique de l'Ouest et centrale (golfe de Guinée : Nigeria, Cameroun, Bioko).",
    "milieu": "Berges ombragées de ruisseaux forestiers, fixée sur les pierres et les racines.",
    "source": "POWO",
    "repere": [
      526,
      244
    ]
  },
  "bucephalandra": {
    "pays": [
      "360",
      "458",
      "096"
    ],
    "texte": "Les Bucephalandra sont endémiques de Bornéo : Indonésie (Kalimantan), Malaisie (Sarawak, Sabah) et Brunei.",
    "milieu": "Rochers des ruisseaux et rivières de forêt à courant rapide, souvent éclaboussés ou submergés.",
    "source": "POWO",
    "repere": [
      818,
      254
    ]
  },
  "bolbitis-heudelotii": {
    "pays": [
      "024",
      "204",
      "108",
      "120",
      "140",
      "180",
      "231",
      "266",
      "270",
      "288",
      "324",
      "384",
      "404",
      "430",
      "454",
      "466",
      "508",
      "566",
      "710",
      "686",
      "694",
      "729",
      "728",
      "834",
      "768",
      "800",
      "894",
      "716"
    ],
    "texte": "Afrique tropicale et australe, du Sénégal à l'Éthiopie et jusqu'au nord de l'Afrique du Sud.",
    "milieu": "Rochers des rivières à courant rapide, rapides et zones d'éclaboussures, souvent à l'ombre de la forêt.",
    "source": "POWO",
    "repere": [
      542,
      251
    ]
  },
  "lagenandra-meeboldii": {
    "pays": [
      "356"
    ],
    "texte": "Sud-ouest de l'Inde, Ghâts occidentaux : Kerala et Karnataka.",
    "milieu": "Ruisseaux et berges de rivières de forêt, souvent émergée à la saison sèche.",
    "source": "POWO",
    "repere": [
      711,
      222
    ]
  },
  "barclaya-longifolia": {
    "pays": [
      "104",
      "764",
      "116",
      "418",
      "704",
      "458"
    ],
    "texte": "Asie du Sud-Est : Indochine (Myanmar, Thaïlande, Cambodge, Laos, Vietnam) jusqu'au nord-ouest de la Malaisie péninsulaire.",
    "milieu": "Rivières et ruisseaux au courant rapide, mais aussi mares stagnantes, entièrement immergée.",
    "source": "POWO (Kew)",
    "repere": [
      777,
      215
    ]
  },
  "crinum-thaianum": {
    "pays": [
      "764"
    ],
    "texte": "Asie du Sud-Est, endémique du sud de la Thaïlande : plaine côtière des provinces de Ranong et Phang Nga. Remarque : espèce menacée dans la nature.",
    "milieu": "Ruisseaux à courant moyen à fort en forêt, immergée sur fond sableux, à basse altitude.",
    "source": "POWO",
    "repere": [
      773,
      227
    ]
  },
  "crinum-calamistratum": {
    "pays": [
      "120"
    ],
    "texte": "Endémique du Cameroun, région de Kumba (seul pays documenté).",
    "milieu": "Rivières à courant, parfois temporaires, enracinée dans le sable et le gravier.",
    "source": "TFH / Bogner & Heine",
    "repere": [
      526,
      242
    ]
  },
  "aponogeton-crispus": {
    "pays": [
      "144",
      "050",
      "356"
    ],
    "texte": "Asie du Sud : Sri Lanka, Inde et Bangladesh selon la liste de Kew. Les plantes du commerce vendues sous ce nom sont souvent des hybrides.",
    "milieu": "Mares, rizières et ruisseaux qui s'assèchent en partie à la saison sèche (repos du bulbe).",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      724,
      233
    ]
  },
  "aponogeton-ulvaceus": {
    "pays": [
      "450"
    ],
    "texte": "Madagascar, où il est endémique.",
    "milieu": "Rivières et ruisseaux à l'eau claire, courante ou calme, en zone tropicale à saisons marquées (repos en saison sèche).",
    "source": "Littérature botanique",
    "repere": [
      629,
      318
    ]
  },
  "aponogeton-madagascariensis": {
    "pays": [
      "450"
    ],
    "texte": "Madagascar.",
    "milieu": "Ruisseaux et rivières au courant modéré, en eau fraîche et claire, ombragée.",
    "source": "POWO",
    "repere": [
      629,
      318
    ]
  },
  "aponogeton-undulatus": {
    "pays": [
      "356",
      "050",
      "104",
      "144"
    ],
    "texte": "Asie du Sud : Inde, Bangladesh, Myanmar et Sri Lanka.",
    "milieu": "Zones profondément inondées, mares et rivières lentes, entièrement immergée.",
    "source": "POWO (Kew)",
    "repere": [
      745,
      186
    ]
  },
  "aponogeton-boivinianus": {
    "pays": [
      "450"
    ],
    "texte": "Afrique, nord de Madagascar, dont l'île de Nosy Be.",
    "milieu": "Cours d'eau de la zone tropicale humide, plante à tubercule immergée.",
    "source": "POWO",
    "repere": [
      635,
      301
    ]
  },
  "aponogeton-distachyos": {
    "pays": [
      "710"
    ],
    "texte": "Afrique du Sud : provinces du Cap (sud-ouest du pays).",
    "milieu": "Mares, étangs et fossés peu profonds, souvent temporaires, aux eaux fraîches ; feuilles flottantes.",
    "source": "POWO",
    "repere": [
      551,
      367
    ]
  },
  "lotus-tigre": {
    "pays": [
      "818",
      "729",
      "231",
      "566",
      "120",
      "180",
      "404",
      "834",
      "508",
      "454",
      "894",
      "716",
      "450",
      "686",
      "288",
      "710",
      "024",
      "204",
      "072",
      "854",
      "108",
      "140",
      "148",
      "178",
      "748",
      "266",
      "270",
      "624",
      "324",
      "384",
      "430",
      "466",
      "478",
      "562",
      "646",
      "694",
      "706",
      "728",
      "768",
      "800"
    ],
    "texte": "Afrique tropicale et australe, de l'Égypte et du Sénégal à l'Afrique du Sud, et Madagascar. Les populations d'Asie sont rattachées à une espèce voisine ; celle des eaux thermales de Roumanie est considérée comme introduite.",
    "milieu": "Lacs, étangs et marais d'eau chaude et calme, feuilles flottantes et fleurs nocturnes.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      556,
      257
    ]
  },
  "nymphaea-micrantha": {
    "pays": [
      "854",
      "120",
      "140",
      "148",
      "266",
      "270",
      "324",
      "624",
      "384",
      "430",
      "466",
      "562",
      "566",
      "694",
      "768"
    ],
    "texte": "Afrique de l'Ouest tropicale jusqu'au Tchad : Gambie, Guinée, Sierra Leone, Côte d'Ivoire, Togo, Nigeria, Cameroun, Mali, Niger, etc.",
    "milieu": "Mares, étangs et marais à l'eau calme et chaude, feuilles flottantes.",
    "source": "POWO",
    "repere": [
      494,
      225
    ]
  },
  "lotus-sacre": {
    "pays": [
      "356",
      "144",
      "050",
      "524",
      "104",
      "764",
      "116",
      "418",
      "704",
      "458",
      "360",
      "608",
      "598",
      "156",
      "643",
      "364",
      "031",
      "036"
    ],
    "texte": "Asie et Océanie : de l'Iran et de la mer Caspienne à l'Inde, l'Asie du Sud-Est, la Chine, l'extrême-orient russe et le nord de l'Australie.",
    "milieu": "Étangs, lacs peu profonds et plaines inondées à l'eau calme et chaude, enraciné dans la vase.",
    "source": "POWO (Kew)",
    "repere": [
      774,
      192
    ]
  },
  "pontederie-a-feuilles-en-coeur": {
    "pays": [
      "124",
      "840",
      "484",
      "340",
      "192",
      "862",
      "170",
      "076",
      "600",
      "032",
      "858",
      "084",
      "068"
    ],
    "texte": "Amériques : du sud-est du Canada et de l'est des États-Unis au Mexique, au Belize, au Honduras et à Cuba, puis en Amérique du Sud (Venezuela, Colombie, Brésil, Bolivie, Paraguay, Uruguay, Argentine).",
    "milieu": "Bords d'étangs, de lacs et de marais, les pieds dans l'eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      292,
      225
    ]
  },
  "iris-des-marais": {
    "pays": [
      "250",
      "724",
      "620",
      "826",
      "372",
      "056",
      "528",
      "276",
      "756",
      "380",
      "040",
      "616",
      "203",
      "348",
      "642",
      "100",
      "300",
      "804",
      "752",
      "578",
      "246",
      "643",
      "792",
      "012",
      "504",
      "008",
      "233",
      "428",
      "440",
      "112",
      "703",
      "208",
      "364",
      "398",
      "422",
      "760",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "376",
      "051",
      "031",
      "268",
      "788"
    ],
    "texte": "Europe (indigène en France), Afrique du Nord (Maroc, Algérie, Tunisie) et Asie occidentale jusqu'au Caucase, à l'Iran et à la Sibérie occidentale.",
    "milieu": "Berges d'étangs et de rivières, marais et fossés, les pieds dans l'eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      525,
      102
    ]
  },
  "populage-des-marais": {
    "pays": [
      "250",
      "276",
      "826",
      "752",
      "578",
      "246",
      "616",
      "643",
      "156",
      "392",
      "124",
      "840",
      "792",
      "004",
      "008",
      "356",
      "040",
      "724",
      "233",
      "428",
      "440",
      "112",
      "056",
      "100",
      "203",
      "703",
      "208",
      "300",
      "348",
      "352",
      "364",
      "368",
      "372",
      "380",
      "398",
      "410",
      "408",
      "804",
      "496",
      "104",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "524",
      "528",
      "586",
      "620",
      "642",
      "756",
      "051",
      "031",
      "268"
    ],
    "texte": "Hémisphère Nord tempéré et froid : toute l'Europe (dont la France, à l'état sauvage), Asie occidentale et centrale, Himalaya, Sibérie, Chine, Corée, Japon et Amérique du Nord.",
    "milieu": "Marais, prairies humides, bords de ruisseaux et d'étangs, sur sol détrempé.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      595,
      80
    ]
  },
  "menthe-aquatique": {
    "pays": [
      "250",
      "276",
      "056",
      "528",
      "442",
      "826",
      "040",
      "756",
      "380",
      "203",
      "703",
      "616",
      "348",
      "642",
      "100",
      "688",
      "191",
      "705",
      "804",
      "112",
      "440",
      "428",
      "233",
      "643",
      "752",
      "208",
      "246",
      "724",
      "620",
      "300",
      "372",
      "504",
      "012",
      "788",
      "792",
      "268",
      "364"
    ],
    "texte": "Europe (dont la France, où elle est sauvage), Afrique du Nord et Asie de l'Ouest.",
    "milieu": "Bords de mares, fossés, marais et rives de cours d'eau, les pieds dans l'eau ou en sol détrempé.",
    "source": "POWO",
    "repere": [
      537,
      105
    ]
  },
  "salicaire-commune": {
    "pays": [
      "250",
      "724",
      "620",
      "826",
      "372",
      "276",
      "380",
      "616",
      "752",
      "578",
      "246",
      "792",
      "643",
      "398",
      "156",
      "392",
      "504",
      "012",
      "788"
    ],
    "texte": "Europe (dont la France, où elle est indigène), Asie tempérée et Afrique du Nord. Envahissante en Amérique du Nord.",
    "milieu": "Berges de rivières, fossés, prairies humides et marais, les pieds dans l'eau ou la terre détrempée.",
    "source": "POWO (Kew)",
    "repere": [
      574,
      102
    ]
  },
  "plantain-d-eau": {
    "pays": [
      "250",
      "724",
      "620",
      "826",
      "372",
      "276",
      "380",
      "616",
      "752",
      "578",
      "246",
      "643",
      "792",
      "364",
      "156",
      "392",
      "504",
      "012",
      "356",
      "004",
      "008",
      "040",
      "233",
      "428",
      "440",
      "050",
      "112",
      "056",
      "100",
      "108",
      "203",
      "703",
      "180",
      "208",
      "300",
      "818",
      "232",
      "231",
      "348",
      "368",
      "398",
      "404",
      "417",
      "410",
      "408",
      "804",
      "422",
      "760",
      "496",
      "104",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "524",
      "528",
      "586",
      "376",
      "642",
      "646",
      "729",
      "728",
      "756",
      "762",
      "834",
      "764",
      "051",
      "031",
      "268",
      "800",
      "860",
      "704"
    ],
    "texte": "Europe (dont la France, où elle est indigène), Afrique du Nord, Asie tempérée jusqu'au Japon, Himalaya et Indochine, ainsi que les montagnes d'Afrique de l'Est.",
    "milieu": "Bords d'étangs, de mares, de fossés et de rivières lentes, sur vase, en eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      598,
      96
    ]
  },
  "acore-odorant": {
    "pays": [
      "643",
      "398",
      "496",
      "156",
      "392",
      "410",
      "408",
      "356",
      "524",
      "104"
    ],
    "texte": "Asie tempérée et tropicale (Sibérie, Chine, Japon, Corée, Himalaya, Inde) ; en France et en Europe, il a été introduit au XVIe siècle et s'y est naturalisé.",
    "milieu": "Bords d'étangs, roselières et marais, les pieds dans l'eau peu profonde.",
    "source": "POWO",
    "repere": [
      757,
      128
    ]
  },
  "acore-nain": {
    "pays": [
      "156",
      "392",
      "410",
      "158",
      "704",
      "418",
      "764",
      "104",
      "356",
      "050",
      "116",
      "408",
      "608",
      "643"
    ],
    "texte": "Asie de l'Est et du Sud-Est : Chine, Japon, Corée, Taïwan, Philippines, Indochine, Myanmar, Bangladesh et nord-est de l'Inde.",
    "milieu": "Bords de ruisseaux de montagne et rochers humides, au courant, souvent émergé.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      795,
      166
    ]
  },
  "fleche-d-eau": {
    "pays": [
      "250",
      "276",
      "056",
      "528",
      "442",
      "826",
      "040",
      "756",
      "380",
      "203",
      "703",
      "616",
      "348",
      "642",
      "100",
      "688",
      "191",
      "705",
      "804",
      "112",
      "440",
      "428",
      "233",
      "643",
      "752",
      "208",
      "246",
      "398"
    ],
    "texte": "Europe (dont la France, où elle est sauvage) jusqu'à l'Asie tempérée occidentale.",
    "milieu": "Bords des étangs, canaux et rivières lentes, en eau peu profonde, avec des feuilles en flèche hors de l'eau.",
    "source": "POWO",
    "repere": [
      560,
      90
    ]
  },
  "papyrus": {
    "pays": [
      "729",
      "728",
      "231",
      "800",
      "404",
      "834",
      "646",
      "108",
      "180",
      "894",
      "454",
      "508",
      "072",
      "024",
      "148",
      "818",
      "376",
      "204",
      "710",
      "516",
      "140",
      "178",
      "266",
      "270",
      "324",
      "384",
      "430",
      "450",
      "566",
      "686",
      "716"
    ],
    "texte": "Afrique tropicale et australe, de la vallée du Nil (Soudan, Égypte où il est devenu rare) et de l'Afrique de l'Ouest aux grands lacs et marais d'Afrique de l'Est et australe (Ouganda, Kenya, Okavango…), Madagascar, ainsi que le nord d'Israël.",
    "milieu": "Grands marais et rives des lacs et fleuves, les pieds dans l'eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      584,
      257
    ]
  },
  "houttuynia-cordata": {
    "pays": [
      "156",
      "392",
      "410",
      "158",
      "524",
      "064",
      "356",
      "104",
      "764",
      "418",
      "704"
    ],
    "texte": "Asie de l'Est et du Sud-Est : Chine, Japon, Corée, Taïwan, Himalaya (Népal, Bhoutan, nord-est de l'Inde) et Indochine.",
    "milieu": "Lieux humides et ombragés : bords de ruisseaux, fossés, rizières et lisières de forêts.",
    "source": "POWO (Kew)",
    "repere": [
      795,
      166
    ]
  },
  "arum-d-ethiopie": {
    "pays": [
      "710",
      "426",
      "748"
    ],
    "texte": "Afrique australe : Afrique du Sud, Lesotho et Eswatini (malgré son nom, elle ne vient pas d'Éthiopie).",
    "milieu": "Marécages, bords de ruisseaux et prairies humides, souvent en sol gorgé d'eau.",
    "source": "POWO",
    "repere": [
      575,
      351
    ]
  },
  "myosotis-des-marais": {
    "pays": [
      "250",
      "826",
      "372",
      "056",
      "528",
      "276",
      "756",
      "380",
      "040",
      "616",
      "203",
      "348",
      "642",
      "100",
      "804",
      "752",
      "578",
      "246",
      "643",
      "208",
      "112",
      "004",
      "008",
      "233",
      "428",
      "440",
      "703",
      "352",
      "364",
      "368",
      "398",
      "417",
      "496",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "586",
      "051",
      "031",
      "268",
      "356"
    ],
    "texte": "Europe centrale et du Nord (indigène en France), Italie et Balkans, Asie occidentale et centrale jusqu'à la Sibérie, à la Mongolie et à l'Himalaya occidental.",
    "milieu": "Bords de ruisseaux, fossés, prairies humides et marais, en eau peu profonde.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      537,
      96
    ]
  },
  "callitriche-des-etangs": {
    "pays": [
      "250",
      "276",
      "826",
      "372",
      "724",
      "620",
      "380",
      "056",
      "528",
      "752",
      "578",
      "504",
      "008",
      "012",
      "040",
      "233",
      "428",
      "440",
      "112",
      "100",
      "203",
      "703",
      "208",
      "300",
      "246",
      "348",
      "352",
      "804",
      "705",
      "191",
      "070",
      "688",
      "499",
      "807",
      "643",
      "616",
      "642",
      "756",
      "051",
      "031",
      "268",
      "788",
      "792"
    ],
    "texte": "Europe (dont la France, à l'état sauvage), Afrique du Nord et Asie occidentale (Turquie, Caucase, Sibérie occidentale).",
    "milieu": "Étangs, mares, fossés et ruisseaux lents, submergée ou en rosettes flottantes.",
    "source": "WCVP (Kew) via GBIF",
    "repere": [
      505,
      102
    ]
  },
  "herbe-a-alligators": {
    "pays": [
      "032",
      "068",
      "076",
      "170",
      "328",
      "600",
      "604",
      "740",
      "780",
      "858",
      "862"
    ],
    "texte": "Amérique du Sud, de Trinité au nord de l'Argentine, avec le cœur de l'aire dans le bassin du Paraná (Argentine, Brésil, Paraguay, Uruguay).",
    "milieu": "Bords de rivières, marais et canaux, en tapis flottants ou enracinée sur les berges.",
    "source": "POWO",
    "repere": [
      343,
      338
    ]
  },
  "faux-arum-lysichiton": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Ouest de l'Amérique du Nord, de l'Alaska à la Californie : États-Unis (côte pacifique, Idaho, Montana) et Canada (Colombie-Britannique). Espèce exotique envahissante préoccupante pour l'UE.",
    "milieu": "Marais, tourbières et sous-bois détrempés au bord des ruisseaux.",
    "source": "POWO",
    "repere": [
      196,
      102
    ]
  },
  "poisson-clown-tomate": {
    "pays": [
      "764",
      "116",
      "704",
      "458",
      "360",
      "608",
      "156",
      "158",
      "392"
    ],
    "texte": "Pacifique ouest : du golfe de Thaïlande au sud-ouest de Palau, du sud du Japon à Java (Indonésie).",
    "milieu": "Lagons et baies peu profonds (1 à 12 m), associé à l'anémone bulbe Entacmaea quadricolor.",
    "source": "FishBase",
    "repere": [
      819,
      225
    ]
  },
  "poisson-clown-de-clark": {
    "pays": [
      "364",
      "512",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique : du golfe Persique à l'ouest de l'Australie et au Pacifique ouest (Mélanésie, Micronésie, Taïwan, sud du Japon). C'est le poisson-clown à la plus vaste répartition.",
    "milieu": "Récifs coralliens et lagons, associé à de nombreuses espèces d'anémones.",
    "source": "FishBase",
    "repere": [
      820,
      241
    ]
  },
  "poisson-clown-skunk": {
    "pays": [
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548"
    ],
    "texte": "Pacifique ouest : golfe de Thaïlande, Malaisie, Indonésie, Philippines, sud du Japon, Mélanésie, nord de l'Australie, jusqu'aux Samoa et aux Tonga.",
    "milieu": "Lagons et récifs coralliens, toujours dans une anémone hôte (surtout Heteractis magnifica).",
    "source": "FishBase",
    "repere": [
      849,
      263
    ]
  },
  "poisson-clown-a-dos-rouge": {
    "pays": [
      "360",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Pacifique ouest et central : est de l'Indonésie, Grande Barrière (Australie), Mélanésie et Micronésie.",
    "milieu": "Lagons et récifs peu profonds, vivant dans une anémone hôte (surtout Entacmaea quadricolor).",
    "source": "FishBase",
    "repere": [
      917,
      283
    ]
  },
  "poisson-clown-marron": {
    "pays": [
      "356",
      "104",
      "764",
      "458",
      "360",
      "608",
      "158",
      "704",
      "598",
      "036",
      "090",
      "548"
    ],
    "texte": "Indo-Pacifique ouest : des îles Andaman (Inde) à l'Indonésie, aux Philippines, à Taïwan, à la Papouasie-Nouvelle-Guinée, au nord de l'Australie et au Vanuatu.",
    "milieu": "Lagons et récifs côtiers peu profonds, en association avec l'anémone à bulles (Entacmaea quadricolor).",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "demoiselle-azur": {
    "pays": [
      "360",
      "036"
    ],
    "texte": "Océan Indien oriental et Indonésie : récifs du nord-ouest de l'Australie (Rowley Shoals, Scott Reef, Ashmore Reef) et Indonésie.",
    "milieu": "Lagons et récifs côtiers, entre 1 et 38 m, en petits groupes parmi les coraux branchus (Acropora).",
    "source": "FishBase",
    "repere": [
      836,
      286
    ]
  },
  "demoiselle-a-trois-points": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux îles Pitcairn, du sud du Japon à l'Australie.",
    "milieu": "Lagons et récifs, les jeunes vivant dans les anémones ou entre les coraux, les adultes en groupes au-dessus du récif.",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "demoiselle-jaune-et-bleue": {
    "pays": [
      "608",
      "598",
      "090",
      "392",
      "360"
    ],
    "texte": "Pacifique ouest : Philippines, Papouasie-Nouvelle-Guinée, îles Salomon, îles Ryukyu (Japon) et est de l'Indonésie.",
    "milieu": "Lagons et récifs abrités, près des coraux branchus, en eau peu profonde.",
    "source": "FishBase",
    "repere": [
      877,
      257
    ]
  },
  "pseudochromis-de-fridman": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "400",
      "376"
    ],
    "texte": "Endémique de la mer Rouge (Égypte, Arabie saoudite, Soudan, Érythrée, golfe d'Aqaba).",
    "milieu": "Récifs coralliens, sous les surplombs et dans les failles des tombants, de 1 à environ 60 m.",
    "source": "FishBase",
    "repere": [
      601,
      186
    ]
  },
  "pseudochromis-royal": {
    "pays": [
      "360",
      "598",
      "090",
      "548"
    ],
    "texte": "Pacifique ouest : de Java et Sulawesi (Indonésie) à la Papouasie-Nouvelle-Guinée, aux Salomon et au Vanuatu, Palau compris.",
    "milieu": "Tombants et pentes récifales, près des fissures et des surplombs, de 5 à 70 m.",
    "source": "FishBase",
    "repere": [
      876,
      270
    ]
  },
  "gramma-royal": {
    "pays": [
      "044",
      "192",
      "388",
      "332",
      "214",
      "630",
      "484",
      "084",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862"
    ],
    "texte": "Atlantique ouest tropical : Bermudes, Bahamas, mer des Caraïbes, Amérique centrale jusqu'au nord de l'Amérique du Sud.",
    "milieu": "Surplombs et grottes des récifs coralliens (1 à 60 m), où il nage souvent la tête en bas.",
    "source": "FishBase",
    "repere": [
      294,
      199
    ]
  },
  "assessor-bleu": {
    "pays": [
      "036",
      "540"
    ],
    "texte": "Pacifique sud-ouest : Grande Barrière de corail (Australie) et Nouvelle-Calédonie.",
    "milieu": "Grottes, surplombs et failles des récifs coralliens, souvent nageant à l'envers sous les plafonds rocheux.",
    "source": "FishBase",
    "repere": [
      925,
      318
    ]
  },
  "blennie-bicolore": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "392",
      "158",
      "090",
      "540",
      "626"
    ],
    "texte": "Indo-Pacifique : des Maldives aux îles Phoenix, des Ryukyu (Japon) au sud de la Grande Barrière de corail, dans toute la Micronésie.",
    "milieu": "Lagons clairs et récifs externes, entre coraux et rochers couverts d'algues, de 1 à 25 m.",
    "source": "FishBase",
    "repere": [
      877,
      257
    ]
  },
  "blennie-a-queue-fourchue": {
    "pays": [
      "360",
      "608",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242",
      "392"
    ],
    "texte": "Pacifique ouest : de Bali et des Philippines aux îles Samoa, du sud du Japon à la Grande Barrière (Australie).",
    "milieu": "Pentes de récifs et lagons clairs, nageant librement au-dessus des coraux ; sa morsure est venimeuse.",
    "source": "FishBase",
    "repere": [
      917,
      283
    ]
  },
  "gobie-clown": {
    "pays": [
      "392",
      "158",
      "608",
      "360",
      "598",
      "036"
    ],
    "texte": "Pacifique ouest : du sud du Japon à la Grande Barrière de corail.",
    "milieu": "Récifs coralliens abrités, vivant entre les branches des coraux Acropora.",
    "source": "FishBase",
    "repere": [
      875,
      225
    ]
  },
  "gobie-neon": {
    "pays": [
      "840",
      "484",
      "084"
    ],
    "texte": "Atlantique ouest : sud de la Floride et Texas (États-Unis), golfe du Mexique, jusqu'au Belize.",
    "milieu": "Récifs coralliens peu profonds, en stations de nettoyage sur les coraux cerveaux.",
    "source": "FishBase",
    "repere": [
      272,
      179
    ]
  },
  "gobie-nettoyeur-de-sable": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de l'Afrique de l'Est aux Tuamotu, du sud du Japon à l'île Lord Howe.",
    "milieu": "Fonds de sable et de débris coralliens des lagons clairs et des pentes externes, en couple dans un terrier.",
    "source": "FishBase",
    "repere": [
      862,
      273
    ]
  },
  "gobie-sifteur-de-sable": {
    "pays": [
      "608",
      "392",
      "158",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "360"
    ],
    "texte": "Pacifique : des Philippines aux îles de la Société, du sud du Japon (Ryukyu) au sud de l'Australie (dont Lord Howe) et dans toute la Micronésie.",
    "milieu": "Lagons et récifs côtiers, sur sable et débris en bordure des récifs, parfois près des herbiers, entre 2 et 20 m.",
    "source": "FishBase",
    "repere": [
      918,
      273
    ]
  },
  "gobie-a-longs-filaments": {
    "pays": [
      "608",
      "360"
    ],
    "texte": "Indo-Pacifique ouest : Philippines et Bali (Indonésie) ; signalé aux Seychelles.",
    "milieu": "Pentes côtières et étendues de sable sombre, en général au-delà de 10 m, en couple avec une crevette pistolet dont il partage le terrier.",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "anthias-a-ecailles-carrees": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique du Sud au Pacifique ouest, du Japon à l'Australie.",
    "milieu": "Tombants et pinacles récifaux, en bancs nombreux au-dessus des coraux, jusqu'à 35 m environ.",
    "source": "FishBase",
    "repere": [
      806,
      273
    ]
  },
  "cardinal-pyjama": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242",
      "392",
      "158"
    ],
    "texte": "Indo-Pacifique ouest : de Java aux Fidji, au nord jusqu'aux Ryukyu, au sud jusqu'à la Grande Barrière.",
    "milieu": "Lagons et baies calmes, en petits groupes parmi les coraux branchus.",
    "source": "FishBase",
    "repere": [
      863,
      263
    ]
  },
  "poisson-ange-bicolore": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de l'Afrique de l'Est aux Samoa, du sud du Japon à la Grande Barrière et à la Nouvelle-Calédonie.",
    "milieu": "Lagons et pentes récifales riches en débris coralliens, de 10 à 25 m environ.",
    "source": "FishBase",
    "repere": [
      876,
      273
    ]
  },
  "poisson-ange-citron": {
    "pays": [
      "036",
      "598",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Pacifique ouest et central : de la Grande Barrière aux îles de Micronésie, de Mélanésie et de Polynésie, avec des populations isolées aux îles Cocos-Keeling et Christmas (océan Indien).",
    "milieu": "Récifs coralliens et lagons, entre 3 et 25 m, près des abris dans le corail et les débris.",
    "source": "FishBase",
    "repere": [
      985,
      296
    ]
  },
  "poisson-ange-cherub": {
    "pays": [
      "840",
      "044",
      "192",
      "484",
      "084",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "388",
      "332",
      "214",
      "630",
      "780"
    ],
    "texte": "Atlantique ouest tropical : Bermudes, Floride, golfe du Mexique et Caraïbes jusqu'aux côtes nord de l'Amérique du Sud.",
    "milieu": "Récifs coralliens et zones de débris, généralement entre 5 et 60 m, près des abris.",
    "source": "FishBase",
    "repere": [
      287,
      192
    ]
  },
  "poisson-ange-de-bellus": {
    "pays": [
      "608"
    ],
    "texte": "Indo-Pacifique, récifs profonds : îles Cocos-Keeling, Philippines, Palau, Guam, îles Cook, îles de la Société et Tonga.",
    "milieu": "Tombants externes balayés par le courant, en profondeur (en général 50 à 100 m), en petits harems.",
    "source": "FishBase",
    "repere": [
      863,
      257
    ]
  },
  "chirurgien-pourpre": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "729",
      "262",
      "706",
      "512",
      "784",
      "364",
      "634",
      "414"
    ],
    "texte": "Océan Indien nord-ouest : mer Rouge, golfe d'Aden, mer d'Arabie et golfe Persique.",
    "milieu": "Récifs coralliens et rocheux peu profonds, broutant les algues.",
    "source": "FishBase",
    "repere": [
      623,
      192
    ]
  },
  "chirurgien-voile": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704"
    ],
    "texte": "Pacifique et est de l'océan Indien : de l'Indonésie à Hawaï, aux Tuamotu et à Pitcairn, du sud du Japon à la Nouvelle-Calédonie.",
    "milieu": "Lagons et pentes récifales, jusqu'à environ 45 m, broutant les algues.",
    "source": "FishBase",
    "repere": [
      918,
      273
    ]
  },
  "chirurgien-kole": {
    "pays": [],
    "texte": "Pacifique central : endémique de l'archipel d'Hawaï et de l'atoll Johnston.",
    "milieu": "Récifs peu profonds, broutant le film d'algues sur les rochers et le corail mort.",
    "source": "FishBase",
    "repere": [
      69,
      191
    ]
  },
  "chirurgien-bleu-poudre": {
    "pays": [
      "706",
      "404",
      "834",
      "508",
      "710",
      "450",
      "356",
      "144",
      "104",
      "764",
      "360"
    ],
    "texte": "Océan Indien : de l'Afrique de l'Est et de l'Afrique du Sud aux Maldives, aux Seychelles, au Sri Lanka, jusqu'à la mer d'Andaman et à l'île Christmas.",
    "milieu": "Platiers et pentes récifales peu profonds (0 à 25 m), aux eaux claires, souvent en groupes qui broutent les algues.",
    "source": "FishBase",
    "repere": [
      704,
      257
    ]
  },
  "nason-a-licorne": {
    "pays": [
      "392",
      "158",
      "608",
      "360",
      "458",
      "598",
      "036",
      "540",
      "090",
      "548",
      "242"
    ],
    "texte": "Pacifique : du sud du Japon à la Grande Barrière de corail et à la Nouvelle-Calédonie, jusqu'à Hawaï, la Polynésie française et Pitcairn, plus l'est de l'océan Indien (île Christmas). La population de l'océan Indien est désormais une espèce distincte (Naso elegans).",
    "milieu": "Récifs coralliens, rocheux et zones de débris des lagons et pentes externes, entre 5 et 30 m, en petits groupes.",
    "source": "FishBase",
    "repere": [
      918,
      257
    ]
  },
  "labre-fee-de-scott": {
    "pays": [
      "036",
      "540",
      "242",
      "548"
    ],
    "texte": "Pacifique sud-ouest et central : de la Grande Barrière de corail (Australie) aux îles Pitcairn.",
    "milieu": "Récifs externes plus que lagons, en petits groupes au-dessus du fond, de 3 à 40 m.",
    "source": "FishBase",
    "repere": [
      967,
      315
    ]
  },
  "labre-de-carpenter": {
    "pays": [
      "608",
      "360",
      "158",
      "392"
    ],
    "texte": "Pacifique ouest : Philippines, Indonésie, Taïwan et îles Ryukyu (Japon).",
    "milieu": "Pentes récifales à fond de débris coralliens, en groupes de harem, entre 10 et 40 m environ.",
    "source": "FishBase",
    "repere": [
      841,
      225
    ]
  },
  "labre-a-six-lignes": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'aux Tuamotu.",
    "milieu": "Récifs coralliens, très discret entre les branches de corail.",
    "source": "FishBase",
    "repere": [
      834,
      273
    ]
  },
  "labre-jaune": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242",
      "392",
      "158"
    ],
    "texte": "Indo-Pacifique ouest : de l'est de l'océan Indien (île Christmas) au Pacifique ouest, du sud du Japon à l'Australie.",
    "milieu": "Récifs et lagons, sur fonds de sable et débris où il s'enfouit la nuit.",
    "source": "FishBase",
    "repere": [
      862,
      273
    ]
  },
  "labre-leopard": {
    "pays": [
      "360",
      "608",
      "458",
      "392",
      "158",
      "704",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Pacifique ouest et est de l'océan Indien : des îles Cocos-Keeling aux Samoa, du sud du Japon à l'Australie.",
    "milieu": "Récifs et lagons aux fonds mêlés de sable, de débris et de corail, en eau peu profonde.",
    "source": "FishBase",
    "repere": [
      876,
      273
    ]
  },
  "mandarin-psychedelique": {
    "pays": [
      "608",
      "360",
      "036"
    ],
    "texte": "Indo-Pacifique ouest : Philippines, est de l'Indonésie et nord-ouest de l'Australie.",
    "milieu": "Fonds sableux et débris coralliens des récifs abrités peu profonds, caché sous les coraux vivants.",
    "source": "FishBase",
    "repere": [
      848,
      273
    ]
  },
  "poisson-comete": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux Tonga et aux îles de la Ligne.",
    "milieu": "Grottes, crevasses et surplombs des tombants récifaux, de 3 à 45 m ; nocturne, caché le jour.",
    "source": "FishBase",
    "repere": [
      821,
      257
    ]
  },
  "poisson-cocher": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est aux îles de la Société, du sud du Japon à l'Australie.",
    "milieu": "Lagons profonds et pentes récifales, seul, en couple ou en bancs.",
    "source": "FishBase",
    "repere": [
      821,
      257
    ]
  },
  "baliste-picasso": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'à Hawaï ; présent aussi dans l'Atlantique est (Sénégal à l'Afrique du Sud).",
    "milieu": "Platiers sableux et lagons peu profonds près des récifs.",
    "source": "FishBase",
    "repere": [
      807,
      257
    ]
  },
  "baliste-clown": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de l'Afrique de l'Est aux Samoa, du sud du Japon à la Nouvelle-Calédonie.",
    "milieu": "Pentes récifales externes claires, près des tombants, de 1 à 75 m.",
    "source": "FishBase",
    "repere": [
      863,
      257
    ]
  },
  "baliste-noir-a-dents-rouges": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est aux Marquises et à la Société, du sud du Japon à l'Australie.",
    "milieu": "Pentes externes des récifs exposées au courant (5 à 40 m), en groupes, se réfugiant dans les trous du récif.",
    "source": "FishBase",
    "repere": [
      807,
      257
    ]
  },
  "poisson-coffre-jaune": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "818",
      "682",
      "887",
      "232",
      "729",
      "404",
      "834",
      "508",
      "450",
      "706"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'à Hawaï et aux Tuamotu, du sud du Japon à l'Australie.",
    "milieu": "Récifs coralliens et rocheux, lagons et herbiers ; les juvéniles se cachent parmi les coraux branchus.",
    "source": "FishBase",
    "repere": [
      806,
      273
    ]
  },
  "canthigaster-de-valentin": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux Tuamotu, du sud du Japon à l'Australie.",
    "milieu": "Lagons et récifs coralliens, entre les coraux, de la surface à une cinquantaine de mètres.",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "poisson-rasoir": {
    "pays": [
      "404",
      "834",
      "508",
      "710",
      "356",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "548"
    ],
    "texte": "Indo-Pacifique ouest : Tanzanie et Seychelles, puis du sud du Japon à la Nouvelle-Galles du Sud (Australie) et au Vanuatu.",
    "milieu": "Lagons et récifs abrités, en bancs tête en bas, souvent parmi les épines d'oursins ou les coraux branchus.",
    "source": "FishBase",
    "repere": [
      834,
      273
    ]
  },
  "hippocampe-kuda": {
    "pays": [
      "586",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "116",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090"
    ],
    "texte": "Indo-Pacifique : du Pakistan et de l'Inde au sud du Japon, à Hawaï et aux îles de la Société.",
    "milieu": "Baies abritées, estuaires, herbiers et mangroves, souvent en eau trouble et peu profonde.",
    "source": "FishBase",
    "repere": [
      820,
      241
    ]
  },
  "poisson-pipe-a-bandes": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est aux Samoa, du sud du Japon à l'Australie.",
    "milieu": "Grottes, surplombs et crevasses des récifs et lagons, souvent tête en bas sous les abris.",
    "source": "FishBase",
    "repere": [
      863,
      257
    ]
  },
  "opistognathe-a-front-jaune": {
    "pays": [
      "044",
      "192",
      "388",
      "332",
      "214",
      "630",
      "484",
      "084",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862"
    ],
    "texte": "Atlantique ouest tropical : sud de la Floride, Bahamas, mer des Caraïbes jusqu'au nord de l'Amérique du Sud.",
    "milieu": "Fonds de sable et de débris coralliens près des récifs (3 à 40 m), où il creuse un terrier vertical qu'il tapisse de petits cailloux.",
    "source": "FishBase",
    "repere": [
      294,
      199
    ]
  },
  "poisson-lapin-renard": {
    "pays": [
      "608",
      "360",
      "598",
      "036",
      "548",
      "540"
    ],
    "texte": "Pacifique ouest : Philippines, Indonésie, Nouvelle-Guinée, Grande Barrière de corail, Nouvelle-Calédonie, Vanuatu, jusqu'aux îles Carolines, Marshall et Tonga.",
    "milieu": "Zones riches en coraux des lagons et pentes externes, souvent parmi les Acropora branchus, entre 1 et 30 m.",
    "source": "FishBase",
    "repere": [
      890,
      273
    ]
  },
  "idole-des-maures": {
    "pays": [
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique et Pacifique est : de l'Afrique de l'Est à Hawaï et jusqu'aux côtes d'Amérique (golfe de Californie au Pérou).",
    "milieu": "Lagons, platiers et récifs externes, de 1 à plus de 100 m, souvent en petits groupes.",
    "source": "FishBase",
    "repere": [
      849,
      257
    ]
  },
  "anguille-ruban": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Indo-Pacifique : de l'Afrique de l'Est aux Tuamotu (Polynésie), du sud du Japon à l'Australie et la Nouvelle-Calédonie ; absente de la mer Rouge.",
    "milieu": "Lagons et récifs, le corps enfoui dans un terrier de sable ou de débris, seule la tête dépassant.",
    "source": "FishBase",
    "repere": [
      862,
      273
    ]
  },
  "napoleon": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'aux Tuamotu, du sud du Japon à la Nouvelle-Calédonie.",
    "milieu": "Pentes et tombants récifaux, chenaux et lagons, jusqu'à une centaine de mètres.",
    "source": "FishBase",
    "repere": [
      821,
      257
    ]
  },
  "poisson-pierre-marin": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est à la Polynésie française.",
    "milieu": "Platiers et lagons peu profonds, immobile et camouflé parmi les rochers et les débris.",
    "source": "FishBase",
    "repere": [
      835,
      257
    ]
  },
  "corail-plaque": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "392",
      "158",
      "704",
      "764"
    ],
    "texte": "Indo-Pacifique ouest, surtout le « Triangle de corail » : Indonésie, Philippines, Malaisie, Papouasie-Nouvelle-Guinée, jusqu'à l'Australie et au sud du Japon.",
    "milieu": "Pentes récifales et lagons, souvent en eau un peu profonde ou à l'abri, en lames horizontales qui captent la lumière.",
    "source": "WoRMS",
    "repere": [
      849,
      257
    ]
  },
  "montipora-digite": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "818",
      "682",
      "887",
      "232",
      "729",
      "404",
      "834",
      "508",
      "450",
      "706"
    ],
    "texte": "Indo-Pacifique tropical, de l'Afrique de l'Est et de Madagascar au Pacifique ouest et central.",
    "milieu": "Platiers et lagons peu profonds, très éclairés, souvent en grands peuplements.",
    "source": "UICN",
    "repere": [
      820,
      273
    ]
  },
  "corail-a-epingles": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'océan Indien au Pacifique ouest et central.",
    "milieu": "Récifs peu profonds, lagons et pentes abritées, souvent dans des eaux claires et bien éclairées.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "stylophora": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'océan Indien au Pacifique central.",
    "milieu": "Récifs peu profonds bien éclairés, lagons et platiers, souvent dans un courant modéré.",
    "source": "WoRMS / UICN",
    "repere": [
      807,
      257
    ]
  },
  "pocillopora": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge jusqu'au Pacifique oriental (côtes de l'Amérique centrale).",
    "milieu": "Récifs peu profonds bien éclairés, platiers et lagons, en petites colonies branchues.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "acropora-millepora": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "764",
      "704"
    ],
    "texte": "Pacifique ouest et est de l'océan Indien : de l'Indonésie et des Philippines à la Grande Barrière et aux îles du Pacifique.",
    "milieu": "Platiers et pentes récifales peu profonds, très éclairés et brassés.",
    "source": "WoRMS",
    "repere": [
      875,
      283
    ]
  },
  "corail-torche": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux Samoa, du sud du Japon à l'Australie.",
    "milieu": "Récifs coralliens abrités, pentes et lagons à l'eau calme, de 1 à 40 m.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "corail-frogspawn": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "090"
    ],
    "texte": "Pacifique ouest, surtout le Triangle de corail : Indonésie, Philippines, Malaisie, Papouasie-Nouvelle-Guinée et îles Salomon (signalé jusqu'aux Samoa). Liste de pays précise non confirmée.",
    "milieu": "Fonds meubles des lagons et pentes récifales abritées, entre 2 et 25 m.",
    "source": "Wikipedia / UICN (non confirmé)",
    "repere": [
      849,
      257
    ]
  },
  "corail-trompette": {
    "pays": [
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : océan Indien et Pacifique occidental, du Japon à l'Australie.",
    "milieu": "Récifs abrités, lagons et pentes turbides, sur fonds sableux ou entre les rochers.",
    "source": "WoRMS",
    "repere": [
      849,
      257
    ]
  },
  "corail-cerveau-ouvert": {
    "pays": [
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique ouest : de l'océan Indien au Pacifique ouest, du Japon à l'Australie.",
    "milieu": "Fonds meubles (sable, vase) entre les récifs et en lagon, posé librement, souvent en eau un peu trouble.",
    "source": "UICN",
    "repere": [
      834,
      273
    ]
  },
  "acanthastrea": {
    "pays": [
      "036",
      "540"
    ],
    "texte": "Pacifique sud-ouest : Australie orientale (de la Grande Barrière à l'île Lord Howe et aux Solitary Islands), Nouvelle-Calédonie ; décrite de l'île Lord Howe. Aire exacte encore mal documentée.",
    "milieu": "Récifs subtropicaux et pentes rocheuses, jusqu'à environ 30 m.",
    "source": "AFD / Wikipedia",
    "repere": [
      916,
      348
    ]
  },
  "lobophyllia": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est au Pacifique central.",
    "milieu": "Pentes récifales et lagons, à éclairage et courant modérés.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "blastomussa": {
    "pays": [
      "818",
      "682",
      "360",
      "608",
      "458",
      "598",
      "036",
      "392",
      "158",
      "540",
      "090"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge à l'Indonésie, aux Philippines, à l'Australie, au sud du Japon et à la Nouvelle-Calédonie.",
    "milieu": "Zones récifales abritées et ombragées, sur les pentes et sous les surplombs.",
    "source": "WoRMS",
    "repere": [
      849,
      263
    ]
  },
  "favia": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "818",
      "682",
      "887",
      "232",
      "729",
      "404",
      "834",
      "508",
      "450",
      "706"
    ],
    "texte": "Indo-Pacifique tropical, de la mer Rouge et de l'Afrique de l'Est au Pacifique central.",
    "milieu": "Récifs coralliens peu profonds, sur la plupart des milieux récifaux bien éclairés.",
    "source": "UICN",
    "repere": [
      806,
      273
    ]
  },
  "goniopora": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est au Pacifique ouest.",
    "milieu": "Lagons et zones abritées, souvent en eau un peu turbide, sur fonds sableux ou vaseux.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "alveopora": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Les Alveopora vivent dans l'Indo-Pacifique tropical, de la mer Rouge au Pacifique ouest.",
    "milieu": "Lagons et zones récifales abritées, souvent en eau un peu trouble.",
    "source": "WoRMS / UICN",
    "repere": [
      820,
      273
    ]
  },
  "corail-champignon-dur": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique et mer Rouge, jusqu'au Pacifique central.",
    "milieu": "Corail libre posé sur le sable et les débris des pentes récifales et des lagons.",
    "source": "WoRMS",
    "repere": [
      834,
      273
    ]
  },
  "corail-bulle": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est au Pacifique.",
    "milieu": "Zones abritées des récifs, surplombs et pentes à lumière tamisée et faible courant.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "galaxea": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'au Pacifique central, du sud du Japon à l'Australie.",
    "milieu": "Récifs coralliens peu profonds, platiers et pentes, souvent en eau un peu trouble.",
    "source": "WoRMS",
    "repere": [
      807,
      257
    ]
  },
  "turbinaria": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096",
      "818",
      "682",
      "887",
      "232",
      "729",
      "404",
      "834",
      "508",
      "450",
      "706"
    ],
    "texte": "Indo-Pacifique tropical, de la mer Rouge et de l'Afrique de l'Est au Pacifique ouest. Espèce longtemps nommée Turbinaria peltata.",
    "milieu": "Pentes récifales et fonds turbides, souvent dans des eaux un peu troubles, entre 5 et 20 m.",
    "source": "UICN",
    "repere": [
      806,
      273
    ]
  },
  "corail-duncan": {
    "pays": [
      "036"
    ],
    "texte": "Nord et ouest de l'Australie ; aussi signalé en mer de Chine méridionale.",
    "milieu": "Fonds sableux et rocheux au pied des récifs, jusqu'à 30 m environ, souvent dans des eaux turbides.",
    "source": "WoRMS",
    "repere": [
      845,
      302
    ]
  },
  "corail-elegance": {
    "pays": [
      "360",
      "036",
      "598",
      "608",
      "704",
      "090",
      "540",
      "392"
    ],
    "texte": "Pacifique ouest : Indonésie, Australie, Mélanésie (Papouasie-Nouvelle-Guinée, Salomon, Nouvelle-Calédonie), Philippines, Vietnam et sud du Japon.",
    "milieu": "Fonds sableux ou vaseux de lagons et baies abrités, posé librement, souvent en eau peu claire.",
    "source": "UICN",
    "repere": [
      862,
      273
    ]
  },
  "corail-bleu": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de l'océan Indien occidental au Pacifique central, surtout dans le Triangle de corail.",
    "milieu": "Platiers et pentes récifales peu profonds, bien éclairés.",
    "source": "WoRMS",
    "repere": [
      849,
      257
    ]
  },
  "corail-tuyaux-d-orgue": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est au Pacifique central.",
    "milieu": "Platiers et pentes récifales peu profonds bien éclairés.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "xenia": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Les Xenia vivent dans tout l'Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'au Pacifique ouest.",
    "milieu": "Récifs peu profonds et bien éclairés, sur les rochers et débris coralliens, souvent en larges tapis.",
    "source": "WoRMS",
    "repere": [
      807,
      257
    ]
  },
  "clavularia": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096"
    ],
    "texte": "Indo-Pacifique tropical, surtout le Pacifique ouest (Indonésie, Philippines, Australie, Japon…).",
    "milieu": "Roches et débris des récifs et lagons peu profonds, bien éclairés.",
    "source": "WoRMS",
    "repere": [
      849,
      257
    ]
  },
  "corallimorphe-champignon": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "840",
      "192",
      "044"
    ],
    "texte": "Les Discosoma vivent dans les mers tropicales : surtout l'Indo-Pacifique, mais aussi les Caraïbes.",
    "milieu": "Récifs peu profonds, zones ombragées et abritées, en tapis sur les rochers.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "ricordea": {
    "pays": [
      "840",
      "044",
      "192",
      "388",
      "332",
      "214",
      "630",
      "484",
      "084",
      "340",
      "591",
      "170",
      "862",
      "780"
    ],
    "texte": "Atlantique ouest tropical : Floride, Bahamas, Caraïbes et Bermudes.",
    "milieu": "Récifs peu profonds et platiers rocheux, en colonies sur la roche.",
    "source": "WoRMS",
    "repere": [
      295,
      192
    ]
  },
  "corail-kenya": {
    "pays": [
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Indo-Pacifique : océan Indien et Pacifique ouest (l'identité exacte du « corail Kenya » du commerce reste incertaine).",
    "milieu": "Récifs peu profonds à courant modéré, fixé sur les roches.",
    "source": "WoRMS",
    "repere": [
      806,
      273
    ]
  },
  "lobophytum": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Les Lobophytum vivent dans tout l'Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'au Pacifique ouest.",
    "milieu": "Platiers et pentes récifales peu profonds et bien éclairés.",
    "source": "WoRMS",
    "repere": [
      807,
      257
    ]
  },
  "etoile-verte": {
    "pays": [
      "360",
      "608",
      "458",
      "598",
      "036",
      "090",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704",
      "764",
      "626",
      "096"
    ],
    "texte": "Indo-Pacifique tropical, surtout le Pacifique ouest (Indonésie, Philippines, Australie…).",
    "milieu": "Platiers et roches des récifs peu profonds, en tapis sur les substrats durs bien éclairés.",
    "source": "WoRMS",
    "repere": [
      849,
      257
    ]
  },
  "gorgone": {
    "pays": [
      "840",
      "044",
      "192",
      "484",
      "084",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "214",
      "332",
      "388",
      "630",
      "780"
    ],
    "texte": "Les Antillogorgia vivent dans l'Atlantique ouest tropical : Caraïbes, Bahamas, Floride, golfe du Mexique et Bermudes.",
    "milieu": "Récifs et fonds rocheux peu profonds, souvent exposés au courant.",
    "source": "WoRMS",
    "repere": [
      292,
      196
    ]
  },
  "anemone-de-haddon": {
    "pays": [
      "404",
      "834",
      "508",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de l'Afrique de l'Est au Pacifique ouest (Fidji), du sud du Japon à l'Australie.",
    "milieu": "Fonds sableux de lagons et herbiers peu profonds, le disque à plat et le pied enfoui ; hôte de plusieurs poissons-clowns.",
    "source": "WoRMS",
    "repere": [
      834,
      273
    ]
  },
  "anemone-des-caraibes": {
    "pays": [
      "840",
      "044",
      "192",
      "388",
      "332",
      "214",
      "630",
      "484",
      "084",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "780"
    ],
    "texte": "Atlantique tropical ouest : Floride, Bahamas, golfe du Mexique et mer des Caraïbes (Bermudes comprises).",
    "milieu": "Lagons, herbiers et fonds de récif peu profonds, ancrée dans les crevasses ou le sable.",
    "source": "WoRMS",
    "repere": [
      294,
      199
    ]
  },
  "crevette-de-feu": {
    "pays": [
      "144",
      "360",
      "608",
      "458",
      "392",
      "598"
    ],
    "texte": "Indo-Pacifique : des Maldives et du Sri Lanka à l'Indonésie, aux Philippines et jusqu'au Pacifique (signalée jusqu'en Polynésie).",
    "milieu": "Grottes, crevasses et surplombs des récifs, généralement entre 20 et 40 m, souvent en couple avec des murènes.",
    "source": "SeaLifeBase",
    "repere": [
      807,
      257
    ]
  },
  "crevette-menthe": {
    "pays": [
      "840",
      "484",
      "076"
    ],
    "texte": "Atlantique ouest : côte est des États-Unis, Floride et golfe du Mexique, et Brésil. Beaucoup de signalements des Caraïbes concernent des espèces proches (Lysmata boggessi, L. ankeri).",
    "milieu": "Fonds rocheux, jetées et récifs peu profonds, souvent parmi les éponges et les algues.",
    "source": "WoRMS / Rhyne & Lin 2006",
    "repere": [
      270,
      173
    ]
  },
  "crevette-bandee": {
    "pays": [
      "360",
      "608",
      "036",
      "598",
      "392",
      "158",
      "458",
      "356",
      "144",
      "404",
      "834",
      "508",
      "450",
      "818",
      "682",
      "242",
      "540",
      "840",
      "484",
      "044",
      "192",
      "076",
      "862",
      "170",
      "710"
    ],
    "texte": "Mers tropicales du monde entier : Indo-Pacifique (de la mer Rouge à Hawaï) et Atlantique tropical (Floride, Caraïbes, Brésil).",
    "milieu": "Crevasses et surplombs des récifs, en couple, souvent comme station de nettoyage.",
    "source": "SeaLifeBase",
    "repere": [
      835,
      257
    ]
  },
  "crevette-sexy": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "710",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Mers tropicales du globe, surtout dans l'Indo-Pacifique, mais aussi dans l'Atlantique ouest (Caraïbes) et oriental.",
    "milieu": "Récifs peu profonds, vivant en petits groupes sur des anémones, coraux ou oursins.",
    "source": "SeaLifeBase",
    "repere": [
      821,
      257
    ]
  },
  "crevette-d-anemone": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est au Pacifique ouest.",
    "milieu": "Récifs coralliens, vivant sur des anémones de mer.",
    "source": "WoRMS",
    "repere": [
      834,
      273
    ]
  },
  "bernard-l-ermite-a-pattes-bleues": {
    "pays": [
      "840",
      "044",
      "192",
      "388",
      "214",
      "332",
      "630",
      "484",
      "084",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "780"
    ],
    "texte": "Atlantique ouest tropical : Floride, Bahamas, Caraïbes et golfe du Mexique.",
    "milieu": "Zones intertidales et eaux peu profondes rocheuses ou sableuses, herbiers.",
    "source": "SeaLifeBase",
    "repere": [
      295,
      192
    ]
  },
  "crabe-emeraude": {
    "pays": [
      "044",
      "192",
      "388",
      "332",
      "214",
      "630",
      "484",
      "084",
      "320",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "076"
    ],
    "texte": "Atlantique ouest tropical : de la Floride et des Bahamas aux Caraïbes, jusqu'au Brésil.",
    "milieu": "Récifs peu profonds, débris coralliens et herbiers, caché entre les branches de corail.",
    "source": "SeaLifeBase",
    "repere": [
      294,
      199
    ]
  },
  "etoile-fromia": {
    "pays": [
      "356",
      "144",
      "360",
      "608",
      "458",
      "036",
      "598",
      "764"
    ],
    "texte": "Indo-Pacifique ouest : océan Indien (dont Sri Lanka et Maldives), Indonésie, Philippines et Australie.",
    "milieu": "Récifs coralliens et rocheux peu profonds, sur roches et débris.",
    "source": "SeaLifeBase",
    "repere": [
      806,
      273
    ]
  },
  "etoile-sablier": {
    "pays": [
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de la baie du Bengale au Pacifique ouest, du Japon à l'Australie et aux Fidji.",
    "milieu": "Fonds sableux calmes, lagons et herbiers peu profonds, souvent enfouie dans le sable.",
    "source": "SeaLifeBase",
    "repere": [
      849,
      257
    ]
  },
  "etoile-a-cornes": {
    "pays": [
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Indo-Pacifique ouest : de l'océan Indien oriental au Pacifique ouest, du sud du Japon au nord de l'Australie.",
    "milieu": "Herbiers et fonds sableux de lagons peu profonds.",
    "source": "SeaLifeBase",
    "repere": [
      848,
      273
    ]
  },
  "oursin-tuxedo": {
    "pays": [
      "356",
      "144",
      "360",
      "608",
      "458",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242",
      "392",
      "158",
      "704"
    ],
    "texte": "Indo-Pacifique ouest, de l'océan Indien oriental au Pacifique ouest (Indonésie, Philippines, Japon, Australie…).",
    "milieu": "Récifs et herbiers peu profonds, souvent recouvert de débris pour se protéger.",
    "source": "WoRMS",
    "repere": [
      849,
      257
    ]
  },
  "oursin-crayon": {
    "pays": [
      "840",
      "044",
      "192",
      "388",
      "214",
      "332",
      "630",
      "484",
      "084",
      "340",
      "558",
      "188",
      "591",
      "170",
      "862",
      "780",
      "076"
    ],
    "texte": "Atlantique ouest tropical, des Carolines (États-Unis) au Brésil, Caraïbes et golfe du Mexique ; aussi signalé dans l'Atlantique est (Cap-Vert, Afrique de l'Ouest).",
    "milieu": "Récifs et fonds rocheux, caché dans les crevasses le jour.",
    "source": "SeaLifeBase",
    "repere": [
      301,
      209
    ]
  },
  "diademe": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est au Japon, à l'Australie et au Pacifique ouest (arrivé récemment en Méditerranée orientale par le canal de Suez).",
    "milieu": "Platiers récifaux, lagons et herbiers peu profonds, abrité le jour dans les crevasses.",
    "source": "WoRMS",
    "repere": [
      807,
      257
    ]
  },
  "ophiure-verte": {
    "pays": [
      "360",
      "608",
      "036",
      "392",
      "598",
      "458",
      "158",
      "540"
    ],
    "texte": "Indo-Pacifique ouest : Indonésie, Philippines, Australie, sud du Japon, Papouasie-Nouvelle-Guinée et Mélanésie.",
    "milieu": "Crevasses et dessous de coraux des récifs peu profonds, sortant la nuit pour chasser.",
    "source": "SeaLifeBase",
    "repere": [
      849,
      257
    ]
  },
  "benitier-crocea": {
    "pays": [
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "626"
    ],
    "texte": "Indo-Pacifique ouest : de la Thaïlande au Pacifique ouest, des Ryukyu (Japon) au nord de l'Australie. Espèce inscrite à l'annexe II de la CITES.",
    "milieu": "Platiers et récifs peu profonds bien éclairés, enfoncé dans les blocs de corail.",
    "source": "SeaLifeBase",
    "repere": [
      849,
      257
    ]
  },
  "benitier-geant-derasa": {
    "pays": [
      "036",
      "598",
      "608",
      "360",
      "090",
      "540",
      "242",
      "548"
    ],
    "texte": "Pacifique ouest : Australie (Grande Barrière), Papouasie-Nouvelle-Guinée, Philippines, Indonésie orientale, Mélanésie et îles du Pacifique (Palaos, Tonga…). Espèce CITES annexe II.",
    "milieu": "Récifs et lagons clairs, posé sur le sable ou le corail, généralement au-delà de 4 m.",
    "source": "SeaLifeBase / UICN",
    "repere": [
      916,
      296
    ]
  },
  "benitier-squamosa": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'Afrique de l'Est jusqu'aux Tonga, du sud du Japon à l'Australie.",
    "milieu": "Récifs et lagons peu profonds, posé librement sur le fond, souvent près des coraux branchus.",
    "source": "SeaLifeBase",
    "repere": [
      834,
      273
    ]
  },
  "escargot-trochus": {
    "pays": [
      "818",
      "682",
      "887",
      "232",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "036",
      "090",
      "242",
      "548",
      "540"
    ],
    "texte": "Les Trochus vivent dans l'Indo-Pacifique, de la mer Rouge et de l'océan Indien au Pacifique.",
    "milieu": "Platiers rocheux et récifs peu profonds, broutant les algues.",
    "source": "WoRMS",
    "repere": [
      862,
      273
    ]
  },
  "escargot-astraea": {
    "pays": [
      "840",
      "044",
      "192",
      "388",
      "332",
      "214",
      "630",
      "484",
      "084",
      "340",
      "862",
      "170"
    ],
    "texte": "Caraïbes, Floride, Bahamas et golfe du Mexique.",
    "milieu": "Roches et récifs peu profonds couverts d'algues, dans les herbiers et les zones agitées.",
    "source": "SeaLifeBase",
    "repere": [
      295,
      192
    ]
  },
  "lievre-de-mer": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'à Hawaï.",
    "milieu": "Platiers, herbiers et lagons peu profonds, où il broute les algues.",
    "source": "SeaLifeBase",
    "repere": [
      835,
      257
    ]
  },
  "ver-arbre-de-noel": {
    "pays": [
      "840",
      "044",
      "192",
      "484",
      "170",
      "862",
      "360",
      "608",
      "458",
      "764",
      "158",
      "392",
      "598",
      "036",
      "540",
      "242",
      "404",
      "834",
      "818",
      "682"
    ],
    "texte": "Mers tropicales du globe : Indo-Pacifique et Caraïbes (le groupe d'espèces est en cours de révision).",
    "milieu": "Enfoncé dans les têtes de coraux vivants (Porites notamment), en eau peu profonde des récifs.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "ver-plumeau": {
    "pays": [
      "818",
      "682",
      "729",
      "232",
      "887",
      "512",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "704",
      "158",
      "392",
      "598",
      "090",
      "036",
      "540",
      "548",
      "242"
    ],
    "texte": "Indo-Pacifique, de la mer Rouge et de l'océan Indien au Pacifique.",
    "milieu": "Récifs et fonds durs peu profonds, dans un tube fixé aux roches ou aux crevasses.",
    "source": "WoRMS",
    "repere": [
      751,
      257
    ]
  },
  "seiche-naine": {
    "pays": [
      "360",
      "608",
      "598",
      "458"
    ],
    "texte": "Pacifique ouest : Indonésie, Philippines, Papouasie-Nouvelle-Guinée et Malaisie.",
    "milieu": "Fonds sableux et vaseux peu profonds, herbiers et débris près des récifs.",
    "source": "SeaLifeBase",
    "repere": [
      848,
      267
    ]
  },
  "pieuvre-a-anneaux-bleus": {
    "pays": [
      "036",
      "598",
      "090",
      "608",
      "360",
      "548",
      "540"
    ],
    "texte": "Pacifique ouest tropical : nord de l'Australie, Papouasie-Nouvelle-Guinée, îles Salomon, Vanuatu, Nouvelle-Calédonie, Philippines et Indonésie.",
    "milieu": "Récifs peu profonds, flaques de marée et fonds de sable et de débris, cachée dans les coquilles et les crevasses.",
    "source": "SeaLifeBase",
    "repere": [
      876,
      273
    ]
  },
  "caulerpa-prolifera": {
    "pays": [
      "724",
      "250",
      "380",
      "300",
      "792",
      "012",
      "504",
      "788",
      "434",
      "818",
      "376",
      "620",
      "840",
      "192",
      "044",
      "484"
    ],
    "texte": "Méditerranée (dont les côtes françaises) et Atlantique chaud : Portugal, Canaries, Afrique de l'Ouest, Floride, golfe du Mexique et Caraïbes.",
    "milieu": "Fonds sableux et vaseux abrités, souvent en prairies, de la surface à quelques dizaines de mètres.",
    "source": "AlgaeBase",
    "repere": [
      447,
      160
    ]
  },
  "caulerpa-brachypus": {
    "pays": [
      "392",
      "158",
      "156",
      "608",
      "360",
      "458",
      "764",
      "704",
      "036",
      "356",
      "144"
    ],
    "texte": "Indo-Pacifique ouest : Japon, Taïwan, Philippines, Asie du Sud-Est, Australie et océan Indien. Envahissante en Floride.",
    "milieu": "Fonds rocheux et récifs peu profonds, fixée par des stolons.",
    "source": "AlgaeBase",
    "repere": [
      847,
      225
    ]
  },
  "caulerpa-taxifolia": {
    "pays": [
      "840",
      "044",
      "192",
      "484",
      "076",
      "360",
      "608",
      "458",
      "764",
      "704",
      "158",
      "392",
      "598",
      "036",
      "540",
      "404",
      "834",
      "818"
    ],
    "texte": "Mers tropicales et subtropicales du globe (Indo-Pacifique, Caraïbes). Remarque : une souche d'aquarium est devenue invasive en Méditerranée à partir de 1984.",
    "milieu": "Fonds sableux et rocheux abrités des lagons et récifs tropicaux, en eau peu profonde.",
    "source": "AlgaeBase",
    "repere": [
      835,
      257
    ]
  },
  "caulerpa-cylindracea": {
    "pays": [
      "036"
    ],
    "texte": "Océanie : sud-ouest de l'Australie ; espèce invasive en Méditerranée, dont les côtes françaises.",
    "milieu": "Fonds rocheux et sableux de 0 à plus de 60 m, en tapis de stolons.",
    "source": "AlgaeBase",
    "repere": [
      806,
      366
    ]
  },
  "balibot-raye": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "764",
      "458",
      "360",
      "608",
      "158",
      "392",
      "598",
      "036",
      "090",
      "548",
      "540",
      "242"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est aux Samoa, du sud du Japon à l'Australie (introduit en Méditerranée orientale).",
    "milieu": "Récifs, herbiers, lagons et estuaires ; les jeunes vivent en boules serrées, les adultes plutôt seuls.",
    "source": "FishBase",
    "repere": [
      807,
      257
    ]
  },
  "algue-brune-du-detroit-de-gibraltar": {
    "pays": [
      "392",
      "410",
      "156"
    ],
    "texte": "Pacifique nord-ouest : Japon, Corée et Chine. Introduite en Méditerranée et en Atlantique nord-est, c'est une espèce exotique envahissante préoccupante pour l'UE.",
    "milieu": "Fonds rocheux côtiers de la zone subtidale peu profonde, en eau tempérée.",
    "source": "AlgaeBase",
    "repere": [
      841,
      144
    ]
  },
  "crevette-yellow-neon": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan et Corée. La Yellow Neon est une forme d'élevage de Neocaridina davidi.",
    "milieu": "Ruisseaux, mares et rizières riches en plantes, à l'eau douce et calme.",
    "source": "SeaLifeBase",
    "repere": [
      814,
      166
    ]
  },
  "crevette-green-jade": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan et Corée. La Green Jade est une forme colorée sélectionnée en élevage à partir de cette espèce sauvage, brun-gris dans la nature.",
    "milieu": "Ruisseaux, étangs, rizières et canaux à eau calme et végétalisée.",
    "source": "SeaLifeBase",
    "repere": [
      809,
      166
    ]
  },
  "crevette-orange-sunkist": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Forme d'élevage ; l'espèce sauvage Neocaridina davidi vit en Asie de l'Est (Chine, Taïwan, Corée). Taxonomie encore discutée.",
    "milieu": "Ruisseaux, étangs et rizières aux eaux calmes et végétalisées.",
    "source": "SeaLifeBase",
    "repere": [
      809,
      166
    ]
  },
  "crevette-black-sakura": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan et Corée ; la Black Sakura est une forme d'élevage de Neocaridina davidi, brune à l'état sauvage.",
    "milieu": "Ruisseaux, étangs et rizières à l'eau douce calme et riche en végétation.",
    "source": "WoRMS / littérature",
    "repere": [
      807,
      170
    ]
  },
  "crevette-rili": {
    "pays": [
      "156",
      "158",
      "410"
    ],
    "texte": "Asie de l'Est : Chine, Taïwan et Corée. La Rili est une forme d'élevage de cette crevette sauvage.",
    "milieu": "Ruisseaux, étangs, rizières et canaux riches en végétation, à l'eau calme.",
    "source": "WoRMS / littérature",
    "repere": [
      809,
      166
    ]
  },
  "crevette-blue-bolt": {
    "pays": [
      "156"
    ],
    "texte": "Sud de la Chine (région de Canton et Hong Kong) pour les espèces sauvages d'origine (complexe Caridina cantonensis / logemanni). La Blue Bolt est une forme sélectionnée en élevage.",
    "milieu": "Petits ruisseaux de colline frais et clairs, en eau douce et acide, parmi les feuilles mortes et les pierres.",
    "source": "SeaLifeBase",
    "repere": [
      809,
      183
    ]
  },
  "poisson-rouge-bubble-eye": {
    "pays": [
      "156"
    ],
    "texte": "Asie de l'Est : Chine. Le Bubble Eye est une forme d'élevage du poisson rouge, issu du carassin doré sauvage.",
    "milieu": "Étangs, lacs et rivières lentes à fond vaseux et végétalisé.",
    "source": "FishBase",
    "repere": [
      802,
      160
    ]
  },
  "shubunkin": {
    "pays": [
      "156"
    ],
    "texte": "Asie de l'Est : Chine, d'où vient le carassin doré sauvage. Le shubunkin est une forme d'élevage du poisson rouge, créée au Japon.",
    "milieu": "Eaux calmes et tièdes : étangs, lacs de plaine, bras morts et canaux riches en végétation, à fond vaseux.",
    "source": "FishBase",
    "repere": [
      802,
      160
    ]
  },
  "ryukin": {
    "pays": [
      "156"
    ],
    "texte": "Forme d'élevage (sélectionnée au Japon) ; l'espèce sauvage, le carassin doré, est originaire de Chine et d'Asie de l'Est.",
    "milieu": "Étangs, lacs et rivières lentes aux eaux calmes et végétalisées.",
    "source": "FishBase",
    "repere": [
      804,
      160
    ]
  },
  "scalaire-manacapuru": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : Amazonie brésilienne ; la forme « Manacapuru » vient de la région du lac Manacapuru, près de Manaus. L'espèce P. scalare vit dans tout le bassin de l'Amazone.",
    "milieu": "Bras morts, lacs de plaine inondée et rives calmes envahies de végétation et de racines.",
    "source": "FishBase",
    "repere": [
      331,
      268
    ]
  },
  "tetra-buenos-aires-albinos": {
    "pays": [
      "032",
      "600",
      "076",
      "858"
    ],
    "texte": "Amérique du Sud : bassin du Paraná et du Río de la Plata (Argentine, Paraguay, sud du Brésil, Uruguay). La forme albinos est une forme d'élevage.",
    "milieu": "Rivières, lacs et étangs à l'eau tempérée à chaude, souvent riches en végétation.",
    "source": "FishBase",
    "repere": [
      344,
      348
    ]
  },
  "blue-gourami": {
    "pays": [
      "764",
      "116",
      "418",
      "704",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : bassin du Mékong (Laos, Thaïlande, Cambodge, Vietnam, Yunnan) et plus largement la région (Malaisie, Indonésie). Le gourami bleu est une forme d'élevage de cette espèce sauvage.",
    "milieu": "Marais, mares, canaux et forêts inondées, eau peu profonde, calme et très végétalisée.",
    "source": "FishBase",
    "repere": [
      786,
      225
    ]
  },
  "medaka": {
    "pays": [
      "392",
      "410"
    ],
    "texte": "Asie de l'Est : Japon (sud et ouest) et Corée. Depuis une révision récente, les populations de Chine et de l'ouest de la Corée sont rangées dans une espèce voisine (Oryzias sinensis).",
    "milieu": "Rizières, mares, marais et ruisseaux lents de plaine, parfois en eau saumâtre.",
    "source": "FishBase / Asai et al. 2011",
    "repere": [
      853,
      147
    ]
  },
  "triops": {
    "pays": [
      "840",
      "484",
      "218",
      "032"
    ],
    "texte": "Amériques : sud-ouest des États-Unis et Mexique, et Amérique du Sud (dont les Galápagos et l'Argentine). Espèce en réalité composée de plusieurs lignées ; introduite au Japon, à Hawaï et en Espagne.",
    "milieu": "Mares temporaires de pluie et rizières, qui s'assèchent chaque année ; les œufs résistent à la sécheresse.",
    "source": "Catalogue of Life / GBIF",
    "repere": [
      250,
      225
    ]
  },
  "spotted-talking-catfish": {
    "pays": [
      "076",
      "604",
      "218",
      "170",
      "068"
    ],
    "texte": "Bassin de l'Amazone : Brésil, Pérou, Équateur, Colombie et Bolivie.",
    "milieu": "Rivières et lacs de plaine, caché le jour dans le bois mort et la litière, actif la nuit.",
    "source": "Catalog of Fishes / Scotcat",
    "repere": [
      319,
      273
    ]
  },
  "sajica": {
    "pays": [
      "188"
    ],
    "texte": "Amérique centrale : versant pacifique du Costa Rica.",
    "milieu": "Rivières et ruisseaux à courant faible à modéré, sur fond de pierres et de bois.",
    "source": "FishBase",
    "repere": [
      265,
      225
    ]
  },
  "axolotl": {
    "pays": [
      "484"
    ],
    "texte": "Mexique : lac de Xochimilco (et autrefois lac de Chalco), dans la vallée de Mexico. Espèce en danger critique d'extinction dans la nature.",
    "milieu": "Canaux et lacs d'altitude (environ 2 240 m), à l'eau fraîche, calme et riche en végétation.",
    "source": "UICN",
    "repere": [
      228,
      195
    ]
  },
  "escargot-assassin": {
    "pays": [
      "764",
      "116",
      "418",
      "704",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : Indonésie (localité type à Java), Malaisie, Thaïlande et Indochine (Laos, Cambodge, Vietnam). Les populations d'Indochine pourraient appartenir à des espèces proches.",
    "milieu": "Cours inférieurs des rivières, lacs et étangs, sur fonds sableux ou vaseux.",
    "source": "Littérature scientifique",
    "repere": [
      789,
      231
    ]
  },
  "killi-bitaeniatum": {
    "pays": [
      "768",
      "204",
      "566"
    ],
    "texte": "Afrique de l'Ouest : sud du Togo, sud du Bénin et sud du Nigeria.",
    "milieu": "Ruisseaux et petits cours d'eau de la forêt côtière, à l'eau douce et légèrement acide.",
    "source": "FishBase",
    "repere": [
      510,
      235
    ]
  },
  "pistogramma-agassizii-fire-red": {
    "pays": [
      "076",
      "604",
      "068"
    ],
    "texte": "Amérique du Sud, bassin de l'Amazone : Brésil, Pérou et Bolivie. La Fire Red est une forme d'élevage aux couleurs renforcées.",
    "milieu": "Petits cours d'eau et bras calmes en forêt, parmi la litière de feuilles, à l'eau douce, acide et chaude.",
    "source": "FishBase",
    "repere": [
      327,
      273
    ]
  },
  "apistogramma-a-trois-bandes": {
    "pays": [
      "076",
      "600",
      "068",
      "032"
    ],
    "texte": "Amérique du Sud : bassins du Guaporé, du Paraguay et du moyen Paraná (Brésil, Paraguay, Bolivie, Argentine).",
    "milieu": "Bords végétalisés de cours d'eau et marais du Pantanal, aux eaux calmes et chaudes.",
    "source": "Seriously Fish / Aquatic Republic",
    "repere": [
      341,
      315
    ]
  },
  "escargot-zebre": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : est et sud-est du Brésil (selon certaines sources jusqu'en Uruguay et Argentine).",
    "milieu": "Étangs, marais et rivières lentes à végétation abondante, enfoui dans le substrat le jour.",
    "source": "WoRMS",
    "repere": [
      377,
      322
    ]
  },
  "red-dragon": {
    "pays": [
      "454",
      "508",
      "834"
    ],
    "texte": "Lac Malawi (Afrique de l'Est), dont l'espèce est endémique. « Red Dragon » est une forme d'élevage, parfois issue de croisements.",
    "milieu": "Zones rocheuses et grottes du lac, souvent entre 5 et 30 m, à l'eau dure et chaude.",
    "source": "FishBase",
    "repere": [
      596,
      296
    ]
  },
  "requin-argente": {
    "pays": [
      "764",
      "116",
      "418",
      "704",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : bassins du Mékong et de la Chao Phraya, péninsule Malaise, Sumatra et Bornéo. Devenu rare ou disparu dans de nombreux bassins.",
    "milieu": "Pleine eau des grandes et moyennes rivières et des lacs.",
    "source": "FishBase",
    "repere": [
      795,
      241
    ]
  },
  "barbu-dore": {
    "pays": [
      "156",
      "704"
    ],
    "texte": "Asie : bassin du fleuve Rouge (nord du Vietnam), sud-ouest de la Chine et île de Hainan. Le barbu doré est une forme d'élevage de ce barbeau.",
    "milieu": "Cours d'eau et mares peu profonds (moins de 5 m) en climat subtropical.",
    "source": "FishBase",
    "repere": [
      789,
      188
    ]
  },
  "barbeau-aluminium-a-queue-rouge": {
    "pays": [
      "764",
      "418",
      "116",
      "704"
    ],
    "texte": "Asie du Sud-Est, bassins du Mékong et du Chao Phraya : Thaïlande, Laos, Cambodge et Vietnam.",
    "milieu": "Grandes rivières, plaines inondées et réservoirs, en bancs, dans une eau calme à modérément courante.",
    "source": "FishBase",
    "repere": [
      785,
      212
    ]
  },
  "betta-d-edith": {
    "pays": [
      "360"
    ],
    "texte": "Endémique d'Indonésie : Bornéo (Kalimantan), Sumatra et îles Bangka-Belitung.",
    "milieu": "Ruisseaux et marais de forêt aux eaux acides et sombres, riches en feuilles mortes.",
    "source": "FishBase",
    "repere": [
      812,
      263
    ]
  },
  "reticulate-loach": {
    "pays": [
      "586",
      "356",
      "050",
      "524"
    ],
    "texte": "Asie du Sud : Pakistan, Inde, Bangladesh et Népal (bassins du Gange et de l'Indus).",
    "milieu": "Rivières à courant modéré sur fond de sable et de galets.",
    "source": "FishBase",
    "repere": [
      721,
      173
    ]
  },
  "poisson-a-tete-de-serpent": {
    "pays": [
      "156",
      "158",
      "704"
    ],
    "texte": "Asie de l'Est : sud de la Chine (du bassin du Yangtsé à Hainan), Taïwan et bassin du fleuve Rouge au nord du Vietnam.",
    "milieu": "Ruisseaux et petites rivières ombragés des régions de forêt humide ; respire l'air en surface.",
    "source": "FishBase",
    "repere": [
      804,
      179
    ]
  },
  "pulchra-snakehead": {
    "pays": [
      "104"
    ],
    "texte": "Myanmar : têtes de bassin de la rivière Kyeinthali, dans l'État de Rakhine.",
    "milieu": "Ruisseaux de collines à l'eau fraîche (pas plus de 23 °C), respirant l'air en surface.",
    "source": "FishBase",
    "repere": [
      759,
      197
    ]
  },
  "demasoni": {
    "pays": [
      "834"
    ],
    "texte": "Afrique de l'Est, endémique du lac Malawi : côte tanzanienne (Pombo Rocks, Ndumbi Reef).",
    "milieu": "Zones rocheuses peu profondes du lac, entre les éboulis, dans une eau dure, alcaline et limpide.",
    "source": "FishBase",
    "repere": [
      596,
      291
    ]
  },
  "yellowfin-mbuna": {
    "pays": [
      "454"
    ],
    "texte": "Endémique du lac Malawi : uniquement autour de l'île de Chinyankwazi (sud-est du lac, Malawi).",
    "milieu": "Zone rocheuse peu profonde, parmi les blocs couverts d'algues.",
    "source": "FishBase",
    "repere": [
      597,
      303
    ]
  },
  "saulosi": {
    "pays": [
      "454"
    ],
    "texte": "Afrique de l'Est : lac Malawi, endémique du récif de Taiwanee près de l'île de Chizumulu (Malawi).",
    "milieu": "Éboulis rocheux du lac, à faible profondeur, broutant les algues sur les pierres.",
    "source": "FishBase",
    "repere": [
      595,
      301
    ]
  },
  "duplicareus-cory": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : haut rio Negro, au Brésil (Amazonie).",
    "milieu": "Ruisseaux et rivières à l'eau douce et acide, sur fond de sable, en groupes.",
    "source": "FishBase",
    "repere": [
      313,
      258
    ]
  },
  "corydoras-poivre": {
    "pays": [
      "032",
      "858",
      "076",
      "600"
    ],
    "texte": "Amérique du Sud : bassin du Rio de la Plata (Paraná, Uruguay) et rivières côtières du sud du Brésil ; Argentine, Uruguay, Brésil et Paraguay.",
    "milieu": "Ruisseaux, rivières lentes et étangs à fond sableux ou vaseux, en eau plutôt fraîche.",
    "source": "FishBase",
    "repere": [
      348,
      357
    ]
  },
  "crossocheilus-siamensis": {
    "pays": [
      "764",
      "116",
      "418",
      "704",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : de la Thaïlande à l'Indonésie (Cambodge, Laos, Vietnam, Malaisie).",
    "milieu": "Ruisseaux de collines et rapides, à l'eau claire et courante, près du fond.",
    "source": "FishBase",
    "repere": [
      786,
      231
    ]
  },
  "white-top-hara": {
    "pays": [
      "454",
      "508",
      "834"
    ],
    "texte": "Afrique de l'Est, endémique du lac Malawi (Malawi, Mozambique, Tanzanie). La variante White Top Hara vient de l'île de Hara, côté tanzanien.",
    "milieu": "Côtes rocheuses du lac, près de la surface, broutant les algues sur les rochers, eau dure et alcaline.",
    "source": "FishBase",
    "repere": [
      596,
      294
    ]
  },
  "galaxy-rasbora": {
    "pays": [
      "104"
    ],
    "texte": "Asie du Sud-Est : plateau Shan au Myanmar (bassin de la Salouen) ; une présence à l'extrême nord-ouest de la Thaïlande est signalée mais non retenue par FishBase.",
    "milieu": "Petites mares et étangs peu profonds, très végétalisés, alimentés par des sources.",
    "source": "FishBase",
    "repere": [
      767,
      191
    ]
  },
  "barbus-de-denison": {
    "pays": [
      "356"
    ],
    "texte": "Sud de l'Inde : Ghâts occidentaux, au Kerala et au Karnataka.",
    "milieu": "Rivières et torrents de montagne à l'eau claire, rapide et bien oxygénée, sur fond de galets et de rochers.",
    "source": "FishBase",
    "repere": [
      711,
      220
    ]
  },
  "puntius-pentazona": {
    "pays": [
      "458",
      "360",
      "096"
    ],
    "texte": "Asie du Sud-Est : péninsule Malaise, Singapour, Sumatra et Bornéo (Malaisie, Indonésie, Brunei).",
    "milieu": "Ruisseaux et marais de forêt tourbeuse, en eau noire très douce et acide.",
    "source": "FishBase",
    "repere": [
      801,
      254
    ]
  },
  "blennie-de-midas": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Indo-Pacifique : de la mer Rouge et de l'Afrique de l'Est jusqu'aux îles Marquises.",
    "milieu": "Tombants et récifs externes, souvent en pleine eau avec les bancs d'anthias, de 2 à 30 m.",
    "source": "FishBase",
    "repere": [
      779,
      257
    ]
  },
  "clown-killi": {
    "pays": [
      "324",
      "694",
      "430"
    ],
    "texte": "Afrique de l'Ouest : Guinée, Sierra Leone et Liberia.",
    "milieu": "Marais côtiers et eaux peu profondes de plaine, à l'eau douce, légèrement acide et calme, en surface.",
    "source": "FishBase",
    "repere": [
      468,
      231
    ]
  },
  "alawi-sand-diver": {
    "pays": [
      "454",
      "508",
      "834"
    ],
    "texte": "Endémique du lac Malawi (Malawi, Mozambique, Tanzanie).",
    "milieu": "Fonds sableux peu profonds du lac, où il s'enfouit dans le sable en cas de danger.",
    "source": "FishBase",
    "repere": [
      596,
      296
    ]
  },
  "garra-rufa": {
    "pays": [
      "792",
      "760",
      "368",
      "364",
      "400",
      "376",
      "422"
    ],
    "texte": "Moyen-Orient : bassins du Tigre-Euphrate, du Jourdain et de l'Oronte, et rivières côtières du sud de la Turquie et du nord de la Syrie.",
    "milieu": "Rivières et ruisseaux à courant, sur fond rocheux ; aussi sources chaudes.",
    "source": "FishBase",
    "repere": [
      605,
      142
    ]
  },
  "geophagus-red-head": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud : bas rio Tapajós, dans l'État du Pará, au Brésil. Espèce décrite en 2022, longtemps vendue comme « Geophagus sp. Tapajós red head ».",
    "milieu": "Lit principal des rivières à l'eau claire, sur de grandes étendues de sable avec rochers et bois immergé.",
    "source": "Description originale (2022)",
    "repere": [
      346,
      267
    ]
  },
  "veuve-noire": {
    "pays": [
      "076",
      "068",
      "600",
      "032"
    ],
    "texte": "Amérique du Sud, bassins du Paraguay et du Guaporé : Brésil, Bolivie, Paraguay et Argentine.",
    "milieu": "Petits cours d'eau et bras calmes ombragés, souvent sous la végétation des berges.",
    "source": "FishBase",
    "repere": [
      341,
      315
    ]
  },
  "gourami-embrasseur": {
    "pays": [
      "764",
      "116",
      "704",
      "458",
      "360"
    ],
    "texte": "Asie du Sud-Est : de la Thaïlande à l'Indonésie (Cambodge, Malaisie, Sumatra, Bornéo, Java).",
    "milieu": "Lacs, rivières et marais à l'eau lente et très végétalisée.",
    "source": "FishBase",
    "repere": [
      793,
      247
    ]
  },
  "l106": {
    "pays": [
      "862"
    ],
    "texte": "Amérique du Sud, Venezuela : bassin de l'Orénoque.",
    "milieu": "Rivières à fond rocheux et courant marqué, parmi les blocs et les crevasses.",
    "source": "FishBase",
    "repere": [
      315,
      243
    ]
  },
  "rummy-nose-tetra": {
    "pays": [
      "076"
    ],
    "texte": "Bas Amazone, au Brésil (État du Pará).",
    "milieu": "Ruisseaux et petites rivières aux eaux douces et acides, claires ou noires.",
    "source": "FishBase",
    "repere": [
      361,
      262
    ]
  },
  "zebra-tilapia": {
    "pays": [
      "624",
      "324",
      "694",
      "430"
    ],
    "texte": "Afrique de l'Ouest : cours inférieur des fleuves côtiers de Guinée-Bissau, Guinée, Sierra Leone et ouest du Liberia.",
    "milieu": "Rivières côtières de forêt à courant lent, près des rochers et des racines.",
    "source": "FishBase",
    "repere": [
      467,
      226
    ]
  },
  "bandit-cory": {
    "pays": [
      "170"
    ],
    "texte": "Amérique du Sud : bassin du rio Meta, en Colombie.",
    "milieu": "Petits ruisseaux clairs et peu profonds, sur fond de sable.",
    "source": "FishBase",
    "repere": [
      299,
      243
    ]
  },
  "three-stripe-corydoras": {
    "pays": [
      "076",
      "604",
      "740"
    ],
    "texte": "Amérique du Sud : centre du bassin de l'Amazone (Brésil), Amazonie péruvienne et rivières côtières du Suriname.",
    "milieu": "Fonds sableux et vaseux des petites rivières et ruisseaux, en groupes.",
    "source": "FishBase",
    "repere": [
      327,
      270
    ]
  },
  "rainbow-shiner": {
    "pays": [
      "840"
    ],
    "texte": "Sud-est des États-Unis : bassin de la Mobile (rivières Coosa, Cahaba, Alabama), nord-ouest de la Géorgie, Alabama et sud-est du Tennessee.",
    "milieu": "Radiers de graviers et vasques de ruisseaux clairs, sources et petites rivières.",
    "source": "FishBase",
    "repere": [
      273,
      149
    ]
  },
  "king-tiger-pleco": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud, Brésil : moyen et bas Xingu (affluent de l'Amazone).",
    "milieu": "Fonds rocheux du fleuve, des rapides à fort courant de la Volta Grande aux eaux calmes de l'embouchure, de moins d'1 m à 40 m de profondeur.",
    "source": "FishBase",
    "repere": [
      354,
      267
    ]
  },
  "l471": {
    "pays": [
      "862"
    ],
    "texte": "Venezuela : rio Ventuari, affluent de l'Orénoque (espèce non encore décrite scientifiquement).",
    "milieu": "Rivières rocheuses au courant vif et aux eaux chaudes et oxygénées, caché dans les fissures.",
    "source": "Planet Catfish / Scotcat",
    "repere": [
      316,
      243
    ]
  },
  "bleeding-heart-tetra": {
    "pays": [
      "604",
      "170",
      "076"
    ],
    "texte": "Amérique du Sud, haut Amazone : Pérou, Colombie et ouest du Brésil.",
    "milieu": "Petits cours d'eau et lacs de forêt à l'eau douce et acide, très ombragés.",
    "source": "FishBase",
    "repere": [
      299,
      270
    ]
  },
  "flame-tetra": {
    "pays": [
      "076"
    ],
    "texte": "Sud-est du Brésil : cours d'eau côtiers de l'État de Rio de Janeiro (baie de Guanabara, rio Paraíba do Sul, rio Guandu) et haut rio Tietê (São Paulo).",
    "milieu": "Petits ruisseaux lents, à l'eau claire ou brune, ombragés par la forêt.",
    "source": "FishBase",
    "repere": [
      382,
      330
    ]
  },
  "black-neon-tetra": {
    "pays": [
      "076"
    ],
    "texte": "Brésil, Mato Grosso do Sul : bassin du rio Taquari, dans le Pantanal (bassin du Paraguay).",
    "milieu": "Ruisseaux et bras calmes très végétalisés, en eau douce, légèrement acide et sombre.",
    "source": "FishBase",
    "repere": [
      348,
      317
    ]
  },
  "tetra-royal": {
    "pays": [
      "076"
    ],
    "texte": "Brésil : rivière Aripuanã, haut bassin du rio Madeira (Mato Grosso), en Amazonie.",
    "milieu": "Petits cours d'eau forestiers à l'eau claire et légèrement acide.",
    "source": "FishBase",
    "repere": [
      335,
      291
    ]
  },
  "scratched-inpa-tetra": {
    "pays": [
      "076"
    ],
    "texte": "Amérique du Sud, Brésil (Mato Grosso) : un petit affluent du rio Canamã, dans le bassin du rio Aripuanã (haut Madeira). Connu d'un seul site.",
    "milieu": "Ruisseau étroit et peu profond à l'eau claire, au courant lent à modéré, sur fond de sable avec beaucoup de plantes aquatiques.",
    "source": "Description originale (Ferreira et al. 2024, Neotropical Ichthyology)",
    "repere": [
      337,
      291
    ]
  },
  "zebra-acara": {
    "pays": [
      "076"
    ],
    "texte": "Brésil : moyen rio Negro et ses affluents (Uaupés, Preto, Atauí), État d'Amazonas.",
    "milieu": "Petits ruisseaux aux eaux noires, très douces et acides, riches en feuilles mortes.",
    "source": "FishBase",
    "repere": [
      316,
      257
    ]
  },
  "scrapermouth-mbuna": {
    "pays": [
      "454",
      "508",
      "834"
    ],
    "texte": "Afrique de l'Est : endémique du lac Malawi (Malawi, Mozambique, Tanzanie).",
    "milieu": "Côtes rocheuses du lac, en eau peu profonde, raclant les algues sur les rochers.",
    "source": "FishBase",
    "repere": [
      596,
      296
    ]
  },
  "yellow-lab": {
    "pays": [
      "454"
    ],
    "texte": "Lac Malawi, au Malawi : côte nord-ouest du lac (vers Nkhata Bay et Lion's Cove).",
    "milieu": "Côtes rocheuses du lac, entre 10 et 30 m, à l'eau dure et chaude.",
    "source": "FishBase",
    "repere": [
      595,
      293
    ]
  },
  "curviceps": {
    "pays": [
      "076"
    ],
    "texte": "Brésil : cours inférieurs des affluents de l'Amazone.",
    "milieu": "Bras calmes et bordures végétalisées des rivières, en eau douce et acide.",
    "source": "FishBase",
    "repere": [
      344,
      265
    ]
  },
  "lepisoste-tachete": {
    "pays": [
      "840",
      "124"
    ],
    "texte": "Amérique du Nord : du lac Érié et du sud du lac Michigan à tout le bassin du Mississippi et aux côtes du golfe du Mexique (Floride à Texas) ; marginalement au Canada (Ontario).",
    "milieu": "Vasques calmes, bras morts, marais et rivières lentes de plaine, à l'eau claire et végétalisée.",
    "source": "FishBase",
    "repere": [
      262,
      150
    ]
  },
  "crevette-annelee": {
    "pays": [
      "356",
      "050"
    ],
    "texte": "Asie du Sud : Inde (notamment l'Assam et le Meghalaya) et Bangladesh ; la taxonomie de l'espèce est encore discutée.",
    "milieu": "Ruisseaux et rivières de basse altitude, parmi les pierres et la végétation des berges.",
    "source": "Plazi / littérature",
    "repere": [
      746,
      176
    ]
  },
  "poisson-paradis": {
    "pays": [
      "156",
      "158",
      "704"
    ],
    "texte": "Asie de l'Est : sud et est de la Chine, Taïwan et nord du Vietnam.",
    "milieu": "Mares, rizières, fossés et eaux lentes très végétalisées, supporte des eaux fraîches.",
    "source": "FishBase",
    "repere": [
      803,
      176
    ]
  },
  "red-zebra": {
    "pays": [
      "508"
    ],
    "texte": "Afrique de l'Est : lac Malawi, côte mozambicaine (récif de Minos).",
    "milieu": "Zones de transition roches-sable du lac, en eau peu profonde.",
    "source": "FishBase",
    "repere": [
      596,
      298
    ]
  },
  "maylandia-pyrsonotos": {
    "pays": [
      "454"
    ],
    "texte": "Lac Malawi, au Malawi : connu autour de l'île Nakantenga, près de Senga Bay.",
    "milieu": "Côtes rocheuses du lac, à l'eau claire, dure et chaude.",
    "source": "FishBase",
    "repere": [
      596,
      301
    ]
  },
  "dwarf-rainbowfish": {
    "pays": [
      "360"
    ],
    "texte": "Indonésie, Nouvelle-Guinée occidentale (Papouasie) : bassin du fleuve Mamberamo.",
    "milieu": "Petits affluents et ruisseaux de forêt clairs et végétalisés, au courant faible.",
    "source": "FishBase",
    "repere": [
      885,
      265
    ]
  },
  "montipora-plateau": {
    "pays": [
      "818",
      "682",
      "887",
      "404",
      "834",
      "508",
      "450",
      "356",
      "144",
      "104",
      "764",
      "458",
      "360",
      "608",
      "704",
      "156",
      "158",
      "392",
      "598",
      "036",
      "090",
      "540",
      "242",
      "548",
      "626"
    ],
    "texte": "Les Montipora vivent dans tout l'Indo-Pacifique, de la mer Rouge au Pacifique central.",
    "milieu": "Récifs peu profonds bien éclairés, pentes et lagons, en plaques ou en coupes.",
    "source": "WoRMS",
    "repere": [
      835,
      257
    ]
  },
  "princess-cichlid": {
    "pays": [
      "108",
      "180",
      "834"
    ],
    "texte": "Afrique de l'Est, endémique du lac Tanganyika, partie nord : Burundi, République démocratique du Congo et Tanzanie.",
    "milieu": "Côtes et éboulis rocheux du lac, en colonies, dans une eau dure, alcaline et limpide.",
    "source": "FishBase",
    "repere": [
      582,
      272
    ]
  },
  "multies": {
    "pays": [
      "834",
      "180",
      "108",
      "894"
    ],
    "texte": "Endémique du lac Tanganyika (Tanzanie, RD Congo, Burundi, Zambie).",
    "milieu": "Fonds de coquilles vides d'escargots (Neothauma) dans lesquelles il se réfugie et se reproduit, entre 10 et 40 m.",
    "source": "FishBase",
    "repere": [
      582,
      278
    ]
  },
  "neolamprologus-prochilus": {
    "pays": [
      "894",
      "834"
    ],
    "texte": "Afrique de l'Est : endémique de l'extrémité sud du lac Tanganyika (Zambie et Tanzanie).",
    "milieu": "Fonds rocheux du lac, à l'abri dans les crevasses.",
    "source": "FishBase",
    "repere": [
      586,
      284
    ]
  },
  "tanganyika-tilapia": {
    "pays": [
      "108",
      "180",
      "834",
      "894"
    ],
    "texte": "Lac Tanganyika, dont il est endémique (Burundi, RD Congo, Tanzanie, Zambie).",
    "milieu": "Zones côtières et embouchures de rivières du lac ; les mâles défendent des territoires sur fond sableux ou vaseux peu profond.",
    "source": "FishBase",
    "repere": [
      582,
      277
    ]
  },
  "alenquer-tiger-pleco": {
    "pays": [
      "076"
    ],
    "texte": "Brésil, État du Pará : région d'Alenquer, rio Curuá (bas Amazone). Forme non encore décrite scientifiquement (numéro L).",
    "milieu": "Rivières claires au courant modéré, parmi le bois mort et les racines dont il râpe la surface.",
    "source": "Littérature aquariophile",
    "repere": [
      347,
      263
    ]
  },
  "iridescent-toothcarp": {
    "pays": [
      "792",
      "760",
      "422",
      "376",
      "400",
      "368",
      "364"
    ],
    "texte": "Moyen-Orient : Turquie, Syrie, Liban, Israël, Jordanie, Irak et Iran.",
    "milieu": "Eaux peu profondes et végétalisées : sources, ruisseaux et marais, en eau douce.",
    "source": "FishBase",
    "repere": [
      600,
      147
    ]
  },
  "worm-line-peckoltia": {
    "pays": [
      "328",
      "076"
    ],
    "texte": "Amérique du Sud : Guyana (Essequibo, Rupununi) et nord du Brésil (rio Branco).",
    "milieu": "Rapides à fort courant parmi de très gros rochers.",
    "source": "FishBase",
    "repere": [
      334,
      247
    ]
  },
  "spotted-tilapia": {
    "pays": [
      "384",
      "288",
      "566",
      "120"
    ],
    "texte": "Afrique de l'Ouest côtière : de la Côte d'Ivoire au Cameroun (Ghana, Nigeria), par zones discontinues.",
    "milieu": "Lagunes côtières et cours inférieurs des rivières, près des racines et du bois immergé.",
    "source": "FishBase",
    "repere": [
      511,
      239
    ]
  },
  "odessa-barb": {
    "pays": [
      "104"
    ],
    "texte": "Asie du Sud-Est : Myanmar, région de Pyin Oo Lwin et bassin inférieur de la Chindwin.",
    "milieu": "Étangs et cours d'eau calmes, végétalisés.",
    "source": "FishBase",
    "repere": [
      759,
      186
    ]
  },
  "polyptere-de-delhez": {
    "pays": [
      "180",
      "178"
    ],
    "texte": "Afrique centrale : bassin moyen du fleuve Congo (RD Congo et République du Congo).",
    "milieu": "Rivières, lacs et zones inondées, près du fond et de la végétation.",
    "source": "FishBase",
    "repere": [
      553,
      260
    ]
  },
  "dascille-a-ventre-dore": {
    "pays": [
      "360",
      "608"
    ],
    "texte": "Pacifique centre-ouest : de l'Indonésie et des Philippines à la Micronésie, et signalée à l'île Christmas.",
    "milieu": "Pentes récifales internes à fond mixte de débris, coraux et algues, entre 0 et 35 m, en petits groupes près du fond.",
    "source": "FishBase",
    "repere": [
      863,
      257
    ]
  },
  "maingano": {
    "pays": [
      "454"
    ],
    "texte": "Afrique de l'Est : endémique du lac Malawi (côté Malawi, île de Mbowe).",
    "milieu": "Zones rocheuses du lac, entre petits et moyens blocs, vers 5 à 10 m de profondeur.",
    "source": "FishBase",
    "repere": [
      596,
      297
    ]
  },
  "elongate-mbuna": {
    "pays": [
      "454",
      "834",
      "508"
    ],
    "texte": "Afrique de l'Est, endémique du lac Malawi (Malawi, Tanzanie, Mozambique).",
    "milieu": "Zones rocheuses du lac, entre les blocs, broutant les algues, eau dure et alcaline.",
    "source": "FishBase",
    "repere": [
      596,
      294
    ]
  },
  "jack-dempsey": {
    "pays": [
      "484",
      "084",
      "320",
      "340"
    ],
    "texte": "Amérique centrale, versant atlantique : sud du Mexique, Belize, Guatemala et Honduras.",
    "milieu": "Rivières lentes, lacs et marais aux eaux chaudes et troubles, fond vaseux ou sableux.",
    "source": "FishBase",
    "repere": [
      255,
      202
    ]
  },
  "joyau": {
    "pays": [
      "694",
      "430",
      "384",
      "288",
      "768",
      "204",
      "566",
      "120"
    ],
    "texte": "Afrique de l'Ouest et centrale : fleuves côtiers de la Sierra Leone au Cameroun (sauf le bas Volta).",
    "milieu": "Rivières et ruisseaux de forêt, près des berges végétalisées et du bois immergé.",
    "source": "FishBase",
    "repere": [
      494,
      234
    ]
  },
  "blood-red-jewel-cichlid": {
    "pays": [
      "140",
      "178",
      "180"
    ],
    "texte": "Afrique centrale : bassin du fleuve Congo (Centrafrique, République du Congo, RD Congo), sauf le Katanga et le Kasaï.",
    "milieu": "Cours d'eau forestiers ou de savane boisée, à l'eau calme ; absent des rapides et des marais.",
    "source": "FishBase",
    "repere": [
      556,
      257
    ]
  },
  "electric-blue-hap": {
    "pays": [
      "454",
      "508",
      "834"
    ],
    "texte": "Afrique de l'Est, endémique du lac Malawi : Malawi, Mozambique et Tanzanie.",
    "milieu": "Zones rocheuses et intermédiaires du lac, où il chasse de petits poissons parmi les rochers.",
    "source": "FishBase",
    "repere": [
      596,
      296
    ]
  },
  "loche-leopard": {
    "pays": [
      "704"
    ],
    "texte": "Asie du Sud-Est : centre du Vietnam (rivières côtières et affluents vietnamiens du Mékong). Des mentions au Cambodge et en Chine restent à confirmer.",
    "milieu": "Petits cours d'eau à rapides et radiers, très oxygénés, collée aux pierres dans le courant.",
    "source": "FishBase / Freyhof & Serov 2000",
    "repere": [
      798,
      209
    ]
  },
  "white-cloud-mountain-minnow": {
    "pays": [
      "156",
      "704"
    ],
    "texte": "Asie de l'Est : sud de la Chine (Guangdong, monts du Nuage blanc près de Canton, Hainan) et nord du Vietnam. Très rare à l'état sauvage.",
    "milieu": "Petits ruisseaux de montagne clairs et frais, à courant faible et riches en végétation.",
    "source": "FishBase",
    "repere": [
      808,
      182
    ]
  },
  "tetra-pingouin": {
    "pays": [
      "604",
      "076"
    ],
    "texte": "Bassin de l'Amazone : Pérou et Brésil (dont le rio Araguaia).",
    "milieu": "Bords calmes des rivières et ruisseaux, près de la surface, sous la végétation.",
    "source": "FishBase",
    "repere": [
      327,
      276
    ]
  },
  "ellioti-s-cichlid": {
    "pays": [
      "484"
    ],
    "texte": "Amérique centrale : bassin du Papaloapan, versant atlantique du Mexique (Veracruz, Oaxaca).",
    "milieu": "Rivières à courant faible sur fond de sable et de graviers.",
    "source": "FishBase",
    "repere": [
      236,
      199
    ]
  }
};
