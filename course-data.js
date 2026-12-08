window.COURSE = {
  "title": "Naviguer aux étoiles comme les Māori",
  "mission": "Lire le ciel à l'œil nu pour tenir un cap et estimer sa position, comme les navigateurs māori et polynésiens.",
  "theme": "auto",
  "iconSet": "tabler@3.54.0",
  "baseLine": "Ce qu'il faut pour tenir un cap et estimer sa latitude à l'œil nu.",
  "furtherLine": "Une fois le socle acquis : les autres signes du navigateur, et l'histoire.",
  "units": [
    {
      "n": 1,
      "title": "Le ciel à l'œil nu",
      "tier": "base",
      "palette": 0,
      "icon": "M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992zm5 1a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2m2 7h2m-1-1v2",
      "why": "Savoir où regarder et mesurer le ciel : sans ça, aucune étoile ne peut servir de guide.",
      "goals": [
        {
          "icon": "M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0 M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6",
          "text": "Nommer horizon, zénith et méridien"
        },
        {
          "icon": "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-6.5v-2a1.5 1.5 0 1 1 3 0V12m0-6.5a1.5 1.5 0 0 1 3 0V12 M17 7.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13",
          "text": "Mesurer une hauteur en degrés avec la main"
        },
        {
          "icon": "M3 12h18m-9 9V3M7.5 7.5l9 9m-9 0l9-9",
          "text": "Trouver la Polaire et en tirer sa latitude"
        },
        {
          "icon": "m6 21l6-5l6 5m-6-8v8m-8.706-7.322l.166.281c.52.88 1.624 1.265 2.605.91l14.242-5.165a1.023 1.023 0 0 0 .565-1.456l-2.62-4.705a1.087 1.087 0 0 0-1.447-.42l-.056.032l-12.694 7.618c-1.02.613-1.357 1.897-.76 2.905zM14 5l3 5.5",
          "text": "Afficher le ciel d'Aotearoa dans Stellarium"
        }
      ],
      "before": [
        {
          "text": "[**Stellarium**](https://stellarium.org) installé (logiciel gratuit)"
        },
        {
          "text": "Une nuit claire, loin des lumières si possible"
        }
      ],
      "chapters": [
        {
          "n": "1.1",
          "title": "La sphère céleste",
          "lessons": [
            {
              "id": "1.1.1",
              "title": "Horizon, zénith, méridien : le ciel qui tourne",
              "status": "covered"
            },
            {
              "id": "1.1.2",
              "title": "Mesurer des degrés avec la main",
              "status": "covered",
              "requires": [
                "1.1.1"
              ]
            }
          ]
        },
        {
          "n": "1.2",
          "title": "Se repérer",
          "lessons": [
            {
              "id": "1.2.1",
              "title": "De la Grande Ourse à la Polaire : trouver le nord",
              "status": "todo",
              "requires": [
                "1.1.1"
              ]
            },
            {
              "id": "1.2.2",
              "title": "La hauteur de la Polaire donne la latitude",
              "status": "todo",
              "requires": [
                "1.1.2",
                "1.2.1"
              ]
            },
            {
              "id": "1.2.3",
              "title": "Orion, le Triangle d'été et les étoiles brillantes",
              "status": "todo",
              "requires": [
                "1.2.1"
              ]
            },
            {
              "id": "1.2.4",
              "title": "Stellarium : le ciel austral et la Croix du Sud",
              "status": "todo",
              "requires": [
                "1.1.1"
              ]
            }
          ]
        }
      ]
    },
    {
      "n": 2,
      "title": "La boussole stellaire",
      "tier": "base",
      "palette": 1,
      "icon": "m8 16l2-6l6-2l-2 6z M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9-9v2m0 14v2m-9-9h2m14 0h2",
      "why": "La kāpehu whetū transforme les levers et couchers d'étoiles en directions : c'est le cœur de la méthode.",
      "goals": [
        {
          "icon": "m8 16l2-6l6-2l-2 6z M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9-9v2m0 14v2m-9-9h2m14 0h2",
          "text": "Réciter les 32 maisons et les quatre quarts"
        },
        {
          "icon": "m7 8l-4 4l4 4m10-8l4 4l-4 4M3 12h18",
          "text": "Prédire où une étoile se couchera"
        },
        {
          "icon": "M9.718 17.359L9 17l-6 3V7l6-3l6 3l6-3v7.5M9 4v13m6-10v4m2.8 9.817l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411z",
          "text": "Dessiner sa boussole pour la France"
        },
        {
          "icon": "m17.8 19.817l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411zm-11.6 0l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411zm5.8-10l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411z",
          "text": "Reconnaître une ligne d'étoiles"
        }
      ],
      "before": [
        {
          "text": "**Unité 1** terminée"
        },
        {
          "text": "Papier, crayon, rapporteur"
        }
      ],
      "chapters": [
        {
          "n": "2.1",
          "title": "Les maisons des étoiles",
          "lessons": [
            {
              "id": "2.1.1",
              "title": "Les 32 maisons et les quatre quarts",
              "status": "todo",
              "requires": [
                "1.1.1"
              ]
            },
            {
              "id": "2.1.2",
              "title": "Une étoile se couche dans la maison où elle s'est levée",
              "status": "todo",
              "requires": [
                "2.1.1"
              ]
            }
          ]
        },
        {
          "n": "2.2",
          "title": "Sa boussole à soi",
          "lessons": [
            {
              "id": "2.2.1",
              "title": "Où se lèvent les étoiles vues de France",
              "status": "todo",
              "requires": [
                "2.1.2",
                "1.2.3"
              ]
            },
            {
              "id": "2.2.2",
              "title": "Dessiner sa boussole stellaire pour 46° N",
              "status": "todo",
              "requires": [
                "2.2.1"
              ]
            },
            {
              "id": "2.2.3",
              "title": "Les lignes d'étoiles : des familles qui se lèvent ensemble",
              "status": "todo",
              "requires": [
                "2.2.1",
                "1.2.4"
              ]
            }
          ]
        }
      ]
    },
    {
      "n": 3,
      "title": "Tenir un cap la nuit",
      "tier": "base",
      "palette": 2,
      "icon": "M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1M4 18l-1-3h18l-1 3m-9-6h7l-7-9zM8 7l-2 5",
      "why": "Garder une direction toute une nuit en passant d'une étoile à l'autre, comme à bord d'une pirogue.",
      "goals": [
        {
          "icon": "m9 10l3-3l3 3m-6 4l3 3l3-3",
          "text": "Choisir une étoile guide encore utilisable"
        },
        {
          "icon": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0 M12 7v5l3 3",
          "text": "Enchaîner les étoiles au fil de la nuit"
        },
        {
          "icon": "M3 12h18m-9 9V3M7.5 7.5l9 9m-9 0l9-9",
          "text": "Trouver le nord ou le sud par les méridiens"
        },
        {
          "icon": "M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13",
          "text": "Tenir un cap une heure dehors"
        }
      ],
      "before": [
        {
          "text": "**Unité 2** terminée"
        },
        {
          "text": "Une boussole pour vérifier"
        }
      ],
      "chapters": [
        {
          "n": "3.1",
          "title": "Suivre les étoiles",
          "lessons": [
            {
              "id": "3.1.1",
              "title": "Une étoile guide ne sert que près de l'horizon",
              "status": "todo",
              "requires": [
                "2.1.2"
              ]
            },
            {
              "id": "3.1.2",
              "title": "Passer le relais : la suite d'étoiles d'une nuit",
              "status": "todo",
              "requires": [
                "3.1.1"
              ]
            },
            {
              "id": "3.1.3",
              "title": "Regarder derrière et sur le côté",
              "status": "todo",
              "requires": [
                "3.1.1"
              ]
            }
          ]
        },
        {
          "n": "3.2",
          "title": "Le nord et le sud sans voir le pôle",
          "lessons": [
            {
              "id": "3.2.1",
              "title": "Les pointeurs méridiens",
              "status": "todo",
              "requires": [
                "1.2.4",
                "3.1.1"
              ]
            }
          ]
        },
        {
          "n": "3.3",
          "title": "Dehors",
          "lessons": [
            {
              "id": "3.3.1",
              "title": "Sortie : tenir un cap pendant une heure",
              "status": "todo",
              "requires": [
                "3.1.2",
                "3.1.3"
              ]
            }
          ]
        }
      ]
    },
    {
      "n": 4,
      "title": "Latitude et atterrissage",
      "tier": "base",
      "palette": 3,
      "icon": "M9 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0 M17.657 16.657L13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0",
      "why": "Savoir à quelle hauteur on est sur l'océan et comment viser une île qu'on ne voit pas encore.",
      "goals": [
        {
          "icon": "M3 12h18m-9 9V3M7.5 7.5l9 9m-9 0l9-9",
          "text": "Utiliser une étoile zénithale"
        },
        {
          "icon": "m17.8 19.817l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411zm-11.6 0l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411zm5.8-10l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411z",
          "text": "Lire une paire d'étoiles au méridien"
        },
        {
          "icon": "M19.875 12c.621 0 1.125.512 1.125 1.143v5.714c0 .631-.504 1.143-1.125 1.143H4a1 1 0 0 1-1-1v-5.857C3 12.512 3.504 12 4.125 12zM9 12v2m-3-2v3m6-3v3m6-3v3m-3-3v2M3 3v4m0-2h18m0-2v4",
          "text": "Faire le point à l'estime"
        },
        {
          "icon": "M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M12 7a5 5 0 1 0 5 5 M13 3.055A9 9 0 1 0 20.941 11 M15 6v3h3l3-3h-3V3zm0 3l-3 3",
          "text": "Expliquer comment on élargit la cible"
        }
      ],
      "before": [
        {
          "text": "**Unité 3** terminée"
        }
      ],
      "chapters": [
        {
          "n": "4.1",
          "title": "Où suis-je au nord-sud ?",
          "lessons": [
            {
              "id": "4.1.1",
              "title": "Les étoiles zénithales : l'étoile de ton île",
              "status": "todo",
              "requires": [
                "1.2.2"
              ]
            },
            {
              "id": "4.1.2",
              "title": "Les paires d'étoiles qui culminent ensemble",
              "status": "todo",
              "requires": [
                "3.2.1",
                "4.1.1"
              ]
            }
          ]
        },
        {
          "n": "4.2",
          "title": "Trouver l'île",
          "lessons": [
            {
              "id": "4.2.1",
              "title": "L'estime : vitesse, temps, direction",
              "status": "todo",
              "requires": [
                "3.1.2"
              ]
            },
            {
              "id": "4.2.2",
              "title": "Viser au vent et élargir la cible",
              "status": "todo",
              "requires": [
                "4.2.1",
                "4.1.1"
              ]
            }
          ]
        }
      ]
    },
    {
      "n": 5,
      "title": "Les autres signes",
      "tier": "further",
      "palette": 4,
      "icon": "M3 7q4.5-3 9 0c4.5 3 6 2 9 0M3 17q4.5-3 9 0c4.5 3 6 2 9 0M3 12q4.5-3 9 0c4.5 3 6 2 9 0",
      "why": "Le jour et sous les nuages, les navigateurs lisent le soleil, la houle, les nuages et les oiseaux.",
      "goals": [
        {
          "icon": "M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0m-5 0h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7l-.7.7m0 11.4l.7.7m-12.1-.7l-.7.7",
          "text": "Se diriger au lever du soleil"
        },
        {
          "icon": "m7 8l-4 4l4 4m10-8l4 4l-4 4M3 12h18",
          "text": "Reconnaître une houle et tenir son angle"
        },
        {
          "icon": "M6.657 18C4.085 18 2 15.993 2 13.517s2.085-4.482 4.657-4.482c.393-1.762 1.794-3.2 3.675-3.773c1.88-.572 3.956-.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486s-1.551 3.487-3.465 3.487H6.657",
          "text": "Lire les signes de terre dans le ciel"
        }
      ],
      "before": [
        {
          "text": "**Unité 3** terminée"
        }
      ],
      "chapters": [
        {
          "n": "5.1",
          "title": "Soleil et lune",
          "lessons": [
            {
              "id": "5.1.1",
              "title": "Se diriger au lever et au coucher du soleil",
              "status": "todo"
            }
          ]
        },
        {
          "n": "5.2",
          "title": "La mer",
          "lessons": [
            {
              "id": "5.2.1",
              "title": "Lire la houle",
              "status": "todo"
            }
          ]
        },
        {
          "n": "5.3",
          "title": "Nuages et oiseaux",
          "lessons": [
            {
              "id": "5.3.1",
              "title": "Les signes qui annoncent la terre",
              "status": "todo"
            }
          ]
        }
      ]
    },
    {
      "n": 6,
      "title": "Histoire et culture",
      "tier": "further",
      "palette": 5,
      "icon": "m3 7l6-3l6 3l6-3v13l-6 3l-6-3l-6 3zm6 5v.01M6 13v.01M17 15l-4-4m0 4l4-4",
      "why": "Situer la technique dans les voyages et les savoirs māori qui l'ont portée et fait renaître.",
      "goals": [
        {
          "icon": "M7 9a4 4 0 1 0 8 0a4 4 0 0 0-8 0 M5.75 15A8.015 8.015 0 1 0 15 2m-4 15v4m-4 0h8",
          "text": "Raconter le peuplement de la Polynésie"
        },
        {
          "icon": "M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1M4 18l-1-3h18l-1 3m-9-6h7l-7-9zM8 7l-2 5",
          "text": "Situer Hōkūleʻa et le renouveau"
        },
        {
          "icon": "M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992zm5 1a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2m2 7h2m-1-1v2",
          "text": "Expliquer Matariki et le maramataka"
        }
      ],
      "chapters": [
        {
          "n": "6.1",
          "title": "Les voyages",
          "lessons": [
            {
              "id": "6.1.1",
              "title": "Kupe et l'arrivée en Aotearoa",
              "status": "todo"
            },
            {
              "id": "6.1.2",
              "title": "Hōkūleʻa et le renouveau de 1976",
              "status": "todo"
            }
          ]
        },
        {
          "n": "6.2",
          "title": "Le ciel māori",
          "lessons": [
            {
              "id": "6.2.1",
              "title": "Matariki et le maramataka",
              "status": "todo"
            },
            {
              "id": "6.2.2",
              "title": "Les noms māori de la kāpehu whetū",
              "status": "todo"
            }
          ]
        }
      ]
    }
  ],
  "tests": [
    {
      "id": "1-placement-20261201-2",
      "title": "Où en es-tu sur « Le ciel à l'œil nu » ?",
      "scope": "1",
      "mode": "placement",
      "status": "done",
      "date": "2026-12-01",
      "result": "0 acquise, 2 à revoir, 4 à apprendre"
    }
  ],
  "current": "1.1.2"
};
