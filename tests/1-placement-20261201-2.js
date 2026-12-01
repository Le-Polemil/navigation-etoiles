window.TEST = {
 "id": "1-placement-20261201-2",
 "title": "Où en es-tu sur « Le ciel à l'œil nu » ?",
 "intro": "Une dizaine de minutes, une question par écran : écris, estime, place, touche le ciel. On n'enseignera que ce que tu ne sais pas encore.",
 "items": [
  {
   "type": "short",
   "lesson": "1.1.1",
   "question": "Comment s'appelle le point du ciel juste au-dessus de ta tête ?",
   "accept": [
    "zénith",
    "zenith"
   ],
   "explain": "Le zénith, à 90° de n'importe quel point de l'horizon."
  },
  {
   "type": "cloze",
   "lesson": "1.1.1",
   "question": "Complète.",
   "text": "Le ciel semble tourner d'[[]] en [[]] : un tour en 24 heures, soit [[]] degrés par heure.",
   "blanks": [
    [
     "est"
    ],
    [
     "ouest"
    ],
    [
     "15",
     "quinze"
    ]
   ],
   "explain": "La Terre tourne : le ciel pivote d'est en ouest, 360 ÷ 24 = 15° par heure."
  },
  {
   "type": "range",
   "lesson": "1.1.2",
   "question": "Bras tendu, combien de degrés couvre ton poing fermé ?",
   "min": 0,
   "max": 45,
   "step": 1,
   "answer": 10,
   "tol": 3,
   "unit": "°",
   "explain": "Environ 10° ; la main ouverte (pouce–auriculaire) environ 20 à 25°, le petit doigt environ 1°."
  },
  {
   "type": "number",
   "lesson": "1.1.2",
   "question": "Bras tendu, une étoile est à trois poings au-dessus de l'horizon. Sa hauteur ?",
   "answer": 30,
   "tol": 5,
   "unit": "°",
   "explain": "Trois poings de 10° : environ 30°."
  },
  {
   "type": "sky",
   "lesson": "1.2.1",
   "question": "Ce soir de janvier à Lyon, vers le nord : touche l'Étoile polaire.",
   "view": {
    "lat": 45.75,
    "lon": 4.85,
    "time": "2027-01-15T22:00+01:00",
    "look": "N",
    "alt": 35,
    "fov": 110,
    "lines": [
     "UMa",
     "UMi",
     "Cas"
    ],
    "clock": 6
   },
   "answer": "Polaris",
   "explain": "Le bord de la casserole opposé au manche pointe vers elle ; fais tourner le ciel : elle ne bouge presque pas."
  },
  {
   "type": "order",
   "lesson": "1.2.1",
   "question": "Remets les étapes dans l'ordre pour trouver la Polaire.",
   "items": [
    "Repère la casserole de la Grande Ourse",
    "Prends les deux étoiles du bord opposé au manche",
    "Prolonge leur alignement d'environ cinq fois leur écart",
    "Tu tombes sur une étoile seule, moyennement brillante"
   ],
   "explain": "Les deux étoiles du bord de la casserole opposé au manche pointent vers la Polaire, à environ cinq fois leur écart."
  },
  {
   "type": "angle",
   "lesson": "1.2.2",
   "question": "Depuis Lyon (46° N), montre la hauteur de la Polaire au-dessus de l'horizon nord.",
   "answer": 46,
   "tol": 4,
   "ref": "horizon",
   "explain": "Sa hauteur au-dessus de l'horizon nord égale ta latitude : environ 46° à Lyon."
  },
  {
   "type": "axis",
   "lesson": "1.2.2",
   "question": "À Hawaï (21° N), à quelle hauteur vois-tu la Polaire ? Place-la sur l'échelle.",
   "min": 0,
   "max": 90,
   "step": 1,
   "answer": 21,
   "tol": 3,
   "unit": "°",
   "marks": [
    0,
    30,
    60,
    90
   ],
   "explain": "Sa hauteur au-dessus de l'horizon nord égale la latitude : environ 21° à Hawaï, un peu moins de la moitié de ce que tu vois à Lyon."
  },
  {
   "type": "sky",
   "lesson": "1.2.3",
   "question": "Même soir, vers le sud : touche Bételgeuse.",
   "view": {
    "lat": 45.75,
    "lon": 4.85,
    "time": "2027-01-15T22:00+01:00",
    "look": "S",
    "alt": 35,
    "fov": 110,
    "lines": [
     "Ori",
     "CMa",
     "Tau"
    ]
   },
   "answer": "Betelgeuse",
   "explain": "L'épaule rouge d'Orion, en haut à gauche de la constellation vue de France."
  },
  {
   "type": "match",
   "lesson": "1.2.3",
   "question": "Associe chaque étoile à sa constellation.",
   "pairs": [
    [
     "Bételgeuse",
     "Orion"
    ],
    [
     "Véga",
     "la Lyre"
    ],
    [
     "Dubhe",
     "la Grande Ourse"
    ],
    [
     "Altaïr",
     "l'Aigle"
    ]
   ],
   "explain": "Véga, Deneb et Altaïr forment le Triangle d'été ; Bételgeuse est l'épaule rouge d'Orion."
  },
  {
   "type": "spot",
   "lesson": "1.2.4",
   "question": "Une affirmation sur la Croix du Sud est fausse. Laquelle ?",
   "lines": [
    "On la voit depuis Auckland.",
    "Son grand axe prolongé indique le sud.",
    "On la voit l'hiver depuis Lyon.",
    "Elle est proche du pôle sud céleste."
   ],
   "answer": 2,
   "explain": "Depuis la France, elle reste toujours sous l'horizon sud."
  },
  {
   "type": "sky",
   "lesson": "1.2.4",
   "question": "Depuis Auckland, touche l'horizon là où se trouve le sud.",
   "view": {
    "lat": -36.85,
    "lon": 174.76,
    "time": "2027-05-15T21:00+12:00",
    "look": "S",
    "alt": 42,
    "fov": 150,
    "lines": [
     "Cru",
     "Cen"
    ],
    "cardinals": false
   },
   "pick": "direction",
   "answer": 180,
   "tol": 15,
   "explain": "Gacrux et Acrux, l'axe de la Croix du Sud, pointent vers le pôle sud céleste, au-dessus du sud."
  },
  {
   "type": "practice",
   "lesson": "1.2.4",
   "title": "Le ciel d'Auckland dans Stellarium",
   "task": "Dans Stellarium, règle ton lieu sur Auckland (Nouvelle-Zélande), choisis une nuit, et trouve la Croix du Sud. Fais une capture d'écran où on la voit avec l'horizon.",
   "criteria": [
    "Le lieu affiché en bas de l'écran est Auckland",
    "La Croix du Sud est au-dessus de l'horizon",
    "Son grand axe prolongé descend vers le point cardinal S"
   ],
   "evidence": "la capture d'écran Stellarium, avec le lieu et l'horizon visibles"
  }
 ]
};
