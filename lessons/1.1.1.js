window.LESSON = {
  "id": "1.1.1",
  "title": "Horizon, zénith, méridien : le ciel qui tourne",
  "lead": "Avant de suivre une étoile, il faut savoir où regarder. Trois repères suffisent, et tout le ciel tourne autour d'eux.",
  "read": {
    "title": "The Celestial Sphere — Polynesian Voyaging Society",
    "url": "https://archive.hokulea.com/ike/hookele/celestial_sphere.html"
  },
  "blocks": [
    {
      "type": "steps",
      "title": "Les trois repères",
      "items": [
        {
          "icon": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0 M12 7v5l3 3",
          "text": "L'horizon : le cercle autour de toi, de 0 à 360°, N, E, S, O tous les 90°."
        },
        {
          "icon": "M12 5v14m6-8l-6-6m-6 6l6-6",
          "text": "Le zénith : juste au-dessus de ta tête, à 90° de tout l'horizon."
        },
        {
          "icon": "m7 8l-4 4l4 4m10-8l4 4l-4 4M3 12h18",
          "text": "Le méridien : la ligne du nord au sud qui passe par le zénith."
        }
      ]
    },
    {
      "type": "sky",
      "title": "Le méridien dans le vrai ciel",
      "view": {
        "lat": 45.75,
        "lon": 4.85,
        "time": "2027-01-15T21:00+01:00",
        "look": "S",
        "alt": 50,
        "fov": 170,
        "lines": [
          "Ori",
          "UMa",
          "Cas",
          "Tau",
          "CMa"
        ],
        "guides": [
          "meridian",
          "zenith"
        ],
        "clock": 6
      },
      "caption": "Lyon, janvier, face au sud. La croix : le **zénith**, un point. Les pointillés bleus : le **méridien**, du sud au nord par le zénith. Fais tourner le ciel : les étoiles le traversent."
    },
    {
      "type": "compare",
      "title": "Point ou ligne ?",
      "good": {
        "text": "Le zénith est un point au-dessus de toi ; le méridien, une ligne qui y passe."
      },
      "bad": {
        "text": "Appeler « méridien » le point au-dessus de ta tête : c'est le zénith."
      }
    },
    {
      "type": "text",
      "md": "Les navigateurs voient le ciel comme un dôme posé sur l'océan : la **sphère céleste**. L'horizon est un horizon idéal, celui de la pleine mer, sans relief. ([Science Learning Hub](https://www.sciencelearn.org.nz/resources/623-the-celestial-sphere))"
    },
    {
      "type": "flow",
      "title": "Le ciel qui tourne",
      "nodes": [
        {
          "text": "L'étoile se lève à l'est",
          "icon": "M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0m-5 0h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7l-.7.7m0 11.4l.7.7m-12.1-.7l-.7.7"
        },
        {
          "text": "Elle monte en biais dans le ciel",
          "icon": "M12 5v14m6-8l-6-6m-6 6l6-6"
        },
        {
          "text": "Elle redescend vers l'ouest",
          "icon": "m7 8l-4 4l4 4m10-8l4 4l-4 4M3 12h18"
        },
        {
          "text": "Elle se couche à l'ouest",
          "icon": "M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992zm5 1a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2m2 7h2m-1-1v2"
        }
      ],
      "caption": "Tout le ciel pivote d'est en ouest autour d'un axe qui passe par les pôles célestes. Vu de France, le pôle nord céleste est tout près de l'Étoile polaire."
    },
    {
      "type": "keyfigure",
      "value": "15° / h",
      "text": "Un tour complet en 24 heures : le ciel glisse de 360 ÷ 24 = 15° par heure, à peu près la largeur d'une main ouverte bras tendu."
    },
    {
      "type": "compare",
      "good": {
        "text": "C'est la Terre qui tourne : le ciel semble pivoter d'est en ouest."
      },
      "bad": {
        "text": "Les étoiles se déplacent vraiment chacune de leur côté."
      }
    },
    {
      "type": "callout",
      "kind": "tip",
      "text": "Près du pôle, certaines étoiles tournent sans jamais se coucher : on les dit circumpolaires. Plus on va vers le nord, plus elles sont nombreuses."
    },
    {
      "type": "steps",
      "title": "Ce soir, dehors (10 minutes)",
      "items": [
        {
          "icon": "M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0 M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6",
          "text": "Trouve le nord avec une boussole ou ton téléphone, puis le sud derrière toi."
        },
        {
          "icon": "M8 13V4.5a1.5 1.5 0 0 1 3 0V12m0-.5v-2a1.5 1.5 0 1 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12 M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13",
          "text": "Du doigt, trace le méridien : du nord, par le zénith, jusqu'au sud."
        },
        {
          "icon": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0 M12 7v5l3 3",
          "text": "Choisis une étoile brillante à l'est, au ras d'un toit ou d'un arbre."
        },
        {
          "icon": "M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992zm5 1a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2m2 7h2m-1-1v2",
          "text": "Reviens une heure plus tard, au même endroit : de combien a-t-elle monté ?"
        }
      ]
    },
    {
      "type": "callout",
      "kind": "tip",
      "text": "En hawaïen : Hoʻokuʻi, « là où ça se rejoint », le zénith ; Halawai, « la rencontre », l'horizon ; Ka Lani Paʻa, « le ciel solide », la sphère céleste."
    },
    {
      "type": "quiz",
      "question": "Tu montres du doigt le point juste au-dessus de ta tête. C'est…",
      "options": [
        "le méridien",
        "le zénith",
        "l'horizon est"
      ],
      "answer": 1,
      "ok": "Oui : le zénith est un point. Le méridien est la ligne nord-sud qui passe par lui.",
      "ko": "Pas tout à fait : on cherche un point, pas une ligne."
    },
    {
      "type": "quiz",
      "question": "Une étoile se trouve pile au-dessus de ta tête. Elle est…",
      "options": [
        "sur l'horizon",
        "au zénith",
        "au pôle"
      ],
      "answer": 1,
      "ok": "Oui : le zénith est le point juste au-dessus de toi, à 90° de tout l'horizon.",
      "ko": "Pas tout à fait : cherche le repère qui est juste au-dessus de ta tête."
    },
    {
      "type": "quiz",
      "question": "Tu regardes le sud. Une heure plus tard, une étoile basse s'est déplacée…",
      "options": [
        "vers le haut, droit",
        "vers la gauche (est)",
        "vers la droite (ouest)"
      ],
      "answer": 2,
      "ok": "Oui : le ciel tourne d'est en ouest. Face au sud, l'ouest est à ta droite.",
      "ko": "Pas tout à fait : les étoiles se lèvent à l'est et se couchent à l'ouest. Où est l'ouest quand tu fais face au sud ?"
    }
  ]
};
