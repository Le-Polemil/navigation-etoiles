window.LESSON = {
  "id": "1.1.2",
  "title": "Mesurer des degrés avec la main",
  "lead": "Ta main est un rapporteur toujours sur toi : bras bien tendu, chaque partie couvre un angle connu du ciel. C'est l'outil des navigateurs pour mesurer la hauteur d'une étoile.",
  "read": { "title": "Sky measurements: degrees, arcminutes and arcseconds — EarthSky", "url": "https://earthsky.org/astronomy-essentials/sky-measurements-degrees-arc-minutes-arc-seconds/" },
  "blocks": [
    {
      "type": "keyfigure",
      "value": "Poing = 10°",
      "text": "Bras tendu, ton poing fermé couvre environ 10° du ciel, ton petit doigt environ 1°. Pas 30° : c'est trois poings."
    },
    {
      "type": "steps",
      "title": "Ta règle à angles, bras tendu",
      "items": [
        { "icon": "M8 13V4.5a1.5 1.5 0 0 1 3 0V12m0-.5v-2a1.5 1.5 0 1 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12 M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13", "text": "Le petit doigt : environ 1°, deux fois la pleine Lune." },
        { "icon": "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-6.5v-2a1.5 1.5 0 1 1 3 0V12m0-6.5a1.5 1.5 0 0 1 3 0V12 M17 7.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13", "text": "Le poing fermé : environ 10°." },
        { "icon": "M12 5v14m6-8l-6-6m-6 6l6-6", "text": "De l'horizon au zénith : 90°, donc environ 9 poings empilés." }
      ]
    },
    {
      "type": "text",
      "md": "Ces valeurs sont des moyennes : un bras plus long ou une main plus petite les décalent un peu. Elles se vérifient sur le ciel, d'où l'étalonnage ci-dessous. ([NASA Night Sky Network](https://nightsky.jpl.nasa.gov/news/236), [EarthSky](https://earthsky.org/astronomy-essentials/sky-measurements-degrees-arc-minutes-arc-seconds/))"
    },
    {
      "type": "sky",
      "title": "Étalonne ta main sur la Grande Ourse",
      "view": { "lat": 45.75, "lon": 4.85, "time": "2027-01-15T22:00+01:00", "look": "NE", "alt": 40, "fov": 110, "lines": ["UMa"], "marks": [{ "star": "Dubhe", "label": "Dubhe" }, { "star": "Merak", "label": "Merak" }, { "star": "Alkaid", "label": "Alkaid" }], "guides": ["altitude"] },
      "caption": "Lyon, un soir de janvier vers le nord-est. Dubhe–Merak : 5,4°, un demi-poing. Dubhe–Alkaid, toute la casserole : 25,7°, deux poings et demi. Les cercles marquent 15°, 30°, 45° de hauteur."
    },
    {
      "type": "compare",
      "good": { "text": "Bras bien tendu, un œil fermé, le bas du poing posé sur l'horizon." },
      "bad": { "text": "Bras plié : la main couvre plus de ciel, tu comptes trop peu de poings." }
    },
    {
      "type": "steps",
      "title": "Ce soir, dehors (10 minutes)",
      "items": [
        { "icon": "M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0 M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6", "text": "Trouve la Grande Ourse au nord-est, en début de soirée." },
        { "icon": "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-6.5v-2a1.5 1.5 0 1 1 3 0V12m0-6.5a1.5 1.5 0 0 1 3 0V12 M17 7.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13", "text": "Bras tendu, pose ton poing entre Dubhe et Alkaid : combien de poings ?" },
        { "icon": "M12 5v14m6-8l-6-6m-6 6l6-6", "text": "Empile tes poings de l'horizon jusqu'à une étoile brillante, et note sa hauteur." },
        { "icon": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0 M12 7v5l3 3", "text": "Envoie-moi tes deux mesures : je te dirai si ta main est « standard »." }
      ]
    },
    {
      "type": "callout",
      "kind": "tip",
      "text": "Les navigateurs du Hōkūleʻa mesurent ainsi la hauteur des étoiles, main tendue devant les yeux, épaules bien droites, chaque forme de main étalonnée en degrés."
    },
    {
      "type": "quiz",
      "question": "Bras tendu, combien de poings de l'horizon jusqu'au zénith ?",
      "options": ["environ trois poings", "environ neuf poings", "environ vingt poings"],
      "answer": 1,
      "ok": "Oui : 90° ÷ 10° par poing = environ 9 poings.",
      "ko": "Pas tout à fait : le zénith est à 90°, et un poing vaut environ 10°."
    },
    {
      "type": "quiz",
      "question": "Une étoile est à deux poings et un petit doigt au-dessus de l'horizon. Elle est à environ…",
      "options": ["12 degrés", "30 degrés", "21 degrés"],
      "answer": 2,
      "ok": "Oui : 2 × 10° + 1° = 21°.",
      "ko": "Pas tout à fait : un poing vaut environ 10°, un petit doigt environ 1°."
    }
  ]
};
