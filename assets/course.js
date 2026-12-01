/* learn course template — renderer. Fixed: skills never edit this file, they write data only.
   Reads window.COURSE (course-data.js) and, on a lesson page, window.LESSON (lessons/<id>.js).
   One page, routed by hash: #/unit/2, #/lesson/2.1.3, #/test/<id> (unit.html#2 and friends still work).
   Published as a claude.ai Artifact, it lights up runtime capabilities when the viewer grants them
   (db: test answers and questions; assets: practice photos; sample: correction and "ask your
   teacher"; comments: "Pas compris"). Opened from the folder, none of that exists and nothing changes.
   Every piece of text is escaped; icons are SVG path data checked against a whitelist pattern. */
(function () {
  "use strict";

  var UI = {
    check: "m5 12l5 5L20 7",
    play: "M7 4v16l13-8z",
    half: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9-9v18",
    circle: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0",
    right: "m9 6l6 6l-6 6",
    left: "m15 6l-6 6l6 6",
    book: "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6v13m9-13v13m9-13v13",
    quiz: "M3.5 5.5L5 7l2.5-2.5m-4 7L5 13l2.5-2.5m-4 7L5 19l2.5-2.5M11 6h9m-9 6h9m-9 6h9",
    award: "M6 9a6 6 0 1 0 12 0A6 6 0 1 0 6 9 m12 15l3.4 5.89l1.598-3.233l3.598.232l-3.4-5.889M6.802 12l-3.4 5.89L7 17.657l1.598 3.232l3.4-5.889",
    x: "M18 6L6 18M6 6l12 12",
    bulb: "M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6",
    alert: "M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0zM12 16h.01",
    chat: "M8 9h8m-8 4h6m4-9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z",
    copy: "M7 9.667A2.667 2.667 0 0 1 9.667 7h8.666A2.667 2.667 0 0 1 21 9.667v8.666A2.667 2.667 0 0 1 18.333 21H9.667A2.667 2.667 0 0 1 7 18.333z M4.012 16.737A2 2 0 0 1 3 15V5c0-1.1.9-2 2-2h10c.75 0 1.158.385 1.5 1"
  };
  var STATUS = {
    acquired: { icon: UI.check, cls: "st-acquired", word: "acquise" },
    covered: { icon: UI.half, cls: "st-covered", word: "vue" },
    current: { icon: UI.play, cls: "st-current", word: "en cours" },
    todo: { icon: UI.circle, cls: "st-todo", word: "à faire" }
  };
  var PATH_OK = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function ico(d, extra) {
    var p = PATH_OK.test(d || "") ? d : UI.book;
    return '<svg class="ico' + (extra ? " " + extra : "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"></path></svg>';
  }
  function safeUrl(u) {
    u = String(u || "");
    return /^(https?:\/\/|\.?\.?\/|[\w-]+\/|[\w-]+\.[a-z0-9]+$)/i.test(u) && !/^javascript:/i.test(u) ? u : "#";
  }
  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/\*([^*]+)\*/g, "<i>$1</i>")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) { u = safeUrl(u); return '<a href="' + esc(u) + '"' + (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>"; });
  }
  function md(src) {
    return String(src || "").split(/\n\s*\n/).map(function (para) {
      var lines = para.split("\n");
      if (lines.every(function (l) { return /^\s*- /.test(l); })) {
        return "<ul>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\s*- /, "")) + "</li>"; }).join("") + "</ul>";
      }
      return "<p>" + inline(lines.join(" ")) + "</p>";
    }).join("");
  }
  function rosette() {
    var pts = [];
    for (var k = 0; k < 24; k++) {
      var a = Math.PI * 2 * k / 24 - Math.PI / 2, r = k % 2 ? 43 : 47;
      pts.push((50 + r * Math.cos(a)).toFixed(2) + "," + (50 + r * Math.sin(a)).toFixed(2));
    }
    return pts.join(" ");
  }
  var ROSETTE = rosette();
  function badge(unit, big) {
    var d = PATH_OK.test(unit.icon || "") ? unit.icon : UI.book;
    return '<svg class="badge' + (big ? " big" : "") + '" viewBox="0 0 100 100" role="img" aria-label="Badge de l\'unité ' + esc(unit.n) + '">' +
      '<polygon points="' + ROSETTE + '" fill="var(--tint)" stroke="var(--tint)" stroke-width="3" stroke-linejoin="round"></polygon>' +
      '<circle cx="50" cy="50" r="31" fill="none" stroke="var(--band)" stroke-width="1.4" stroke-dasharray="3 3" opacity=".55"></circle>' +
      '<g transform="translate(26 26) scale(2)" fill="none" stroke="var(--band)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"></path></g></svg>';
  }

  /* ---- Course model ---- */
  var C = window.COURSE;
  if (!C || !Array.isArray(C.units)) {
    document.getElementById("app").innerHTML = '<div class="wrap"><p class="missing">course-data.js est absent ou illisible. Lancez /learn:plan dans ce dossier.</p></div>';
    return;
  }
  if (C.theme === "light" || C.theme === "dark") document.documentElement.setAttribute("data-theme", C.theme);
  var ORDER = [];
  C.units.forEach(function (u) {
    (u.chapters || []).forEach(function (ch) {
      (ch.lessons || []).forEach(function (l) { ORDER.push({ unit: u, chapter: ch, lesson: l }); });
    });
  });
  function lessonStatus(l) { return l.id === C.current && l.status !== "acquired" ? "current" : (STATUS[l.status] ? l.status : "todo"); }
  function byId(id) { for (var i = 0; i < ORDER.length; i++) if (ORDER[i].lesson.id === id) return i; return -1; }
  function acquired(id) { var i = byId(id); return i >= 0 && ORDER[i].lesson.status === "acquired"; }
  function unlocked(l) { return (l.requires || []).every(acquired); }
  function resumeIndex() {
    var i = C.current ? byId(C.current) : -1;
    if (i >= 0) return i;
    for (var k = 0; k < ORDER.length; k++) {
      var o = ORDER[k];
      if (o.unit.tier !== "further" && o.lesson.status !== "acquired" && unlocked(o.lesson)) return k;
    }
    return ORDER.length ? 0 : -1;
  }
  function unitLessons(u) { return ORDER.filter(function (o) { return o.unit === u; }).map(function (o) { return o.lesson; }); }
  function unitState(u) {
    var ls = unitLessons(u), acq = ls.filter(function (l) { return l.status === "acquired"; }).length;
    var started = ls.some(function (l) { return l.status === "acquired" || l.status === "covered" || l.id === C.current; });
    if (ls.length && acq === ls.length) return { key: "done", text: "Terminée", icon: UI.check, acq: acq, total: ls.length };
    if (started) return { key: "current", text: "En cours", icon: UI.play, acq: acq, total: ls.length };
    return { key: "todo", text: u.tier === "further" ? "Après le socle" : "À venir", icon: UI.circle, acq: acq, total: ls.length };
  }
  function chapterState(ch) {
    var ls = ch.lessons || [];
    if (ls.some(function (l) { return l.id === C.current; })) return "current";
    if (ls.length && ls.every(function (l) { return l.status === "acquired"; })) return "acquired";
    if (ls.some(function (l) { return l.status === "acquired" || l.status === "covered"; })) return "covered";
    return "todo";
  }
  function pal(u) { var p = parseInt(u.palette, 10); return "pal-" + (p >= 0 && p <= 5 ? p : (u.n - 1) % 6); }
  function lessonHref(id) { return "#/lesson/" + encodeURIComponent(id); }
  function unitHref(u) { return "#/unit/" + encodeURIComponent(u.n); }
  var HOME = "#/";
  function plural(n, one, many) { return n + " " + (n > 1 ? many : one); }
  function testHref(id) { return "#/test/" + encodeURIComponent(id); }
  /* #/kind/arg on any page; a plain #arg keeps the meaning of the page it is on (lesson.html#2.1.3). */
  function route() {
    var h = location.hash || "";
    if (h.indexOf("#/") === 0) {
      var parts = h.slice(2).split("/");
      return { page: parts[0] || "course", arg: decodeURIComponent(parts.slice(1).join("/")) };
    }
    return { page: document.body.getAttribute("data-page") || "course", arg: decodeURIComponent(h.slice(1)) };
  }

  /* Runtime capabilities: null when the page is not opened as a claude.ai Artifact, or not granted. */
  var CAPS = {};
  function use(name) {
    if (!CAPS[name]) {
      var c = window.claude;
      CAPS[name] = c && typeof c.use === "function" ? Promise.resolve(c.use(name)).catch(function () { return null; }) : Promise.resolve(null);
    }
    return CAPS[name];
  }
  var MODE = { placement: "Test de positionnement", check: "Vérification", review: "Révision" };
  function testUnits(t) {
    var sc = t.scope, ids = Array.isArray(sc) ? sc : (sc == null ? [] : [String(sc)]);
    if (ids.indexOf("course") >= 0) return "course";
    var units = {};
    ids.forEach(function (x) { units[String(x).split(".")[0]] = true; });
    return Object.keys(units);
  }
  function testCards(list) {
    return list.map(function (t) {
      var done = t.status === "done";
      return '<a class="note test-card" href="' + testHref(t.id) + '"><span class="' + (done ? "st-acquired" : "st-current") + '">' + ico(done ? UI.check : UI.quiz) +
        '</span><span class="grow"><b>' + esc(t.title) + "</b><br><span class=\"muted\">" + esc(MODE[t.mode] || "Test") + (done && t.date ? " · fait le " + esc(t.date) : "") + (done && t.result ? " · " + esc(t.result) : "") + "</span></span>" +
        '<span class="go">' + (done ? "Revoir" : "Me tester") + ico(UI.right) + "</span></a>";
    }).join("");
  }
  function testsForUnit(u) {
    return (C.tests || []).filter(function (t) { var us = testUnits(t); return us !== "course" && us.indexOf(String(u.n)) >= 0; });
  }

  /* ---- Units page ---- */
  function renderCourse() {
    document.title = C.title;
    var base = ORDER.filter(function (o) { return o.unit.tier !== "further"; });
    var acq = base.filter(function (o) { return o.lesson.status === "acquired"; }).length;
    var r = resumeIndex(), resume = r >= 0 ? ORDER[r] : null;
    function card(u) {
      var s = unitState(u);
      var chapters = (u.chapters || []).map(function (ch) {
        var st = STATUS[chapterState(ch)];
        return '<li><span class="' + st.cls + '">' + ico(st.icon) + "</span>" + esc(ch.title) + "</li>";
      }).join("");
      return '<a class="card ' + pal(u) + '" href="' + unitHref(u) + '">' +
        '<div class="band">' + badge(u) + '<span class="pill ' + s.key + '">' + ico(s.icon) + esc(s.text) + "</span></div>" +
        '<div class="body"><span class="eyebrow">Unité ' + esc(u.n) + "</span><h3>" + esc(u.title) + "</h3>" +
        '<span class="meta">' + plural(s.total, "leçon", "leçons") + (u.quiz ? " · 1 quiz" : "") + " · " + s.acq + " / " + s.total + " acquises</span>" +
        (u.tier !== "further" ? '<div class="bar thin" aria-hidden="true"><i style="width:' + (s.total ? Math.round(s.acq / s.total * 100) : 0) + '%"></i></div>' : "") +
        '<ul class="chapters">' + chapters + "</ul></div></a>";
    }
    var units = C.units.filter(function (u) { return u.tier !== "further"; }).map(card).join("");
    var further = C.units.filter(function (u) { return u.tier === "further"; }).map(card).join("");
    return '<div class="wrap">' +
      '<header class="course-head"><div><span class="eyebrow">Mon parcours</span><h1 class="display">' + esc(C.title) + "</h1>" +
      (C.mission ? '<p class="lead">' + esc(C.mission) + "</p>" : "") + "</div>" +
      '<div class="progress-card"><div class="top"><span>Le socle</span><span class="num">' + acq + " / " + base.length + "</span></div>" +
      '<div class="bar" role="progressbar" aria-label="Leçons du socle acquises" aria-valuenow="' + acq + '" aria-valuemin="0" aria-valuemax="' + base.length + '"><i style="width:' + (base.length ? Math.round(acq / base.length * 100) : 0) + '%"></i></div>' +
      (resume ? '<a class="btn" href="' + lessonHref(resume.lesson.id) + '">Reprendre : ' + esc(resume.lesson.title) + ico(UI.right) + "</a>" : "") +
      "</div></header>" +
      (function () {
        var ts = (C.tests || []).filter(function (t) { return testUnits(t) === "course"; });
        return ts.length ? '<section class="block"><div class="row-head"><h2 class="section">Se tester</h2><span>Pour savoir ce que vous savez déjà, ou ce qui est resté.</span></div>' + testCards(ts) + "</section>" : "";
      })() +
      '<section class="block"><div class="row-head"><h2 class="section">Le socle</h2><span>' + esc(C.baseLine || "Ce qu'il faut savoir faire pour être autonome.") + "</span></div>" +
      '<div class="grid">' + units + "</div></section>" +
      (further ? '<section class="block"><div class="row-head"><h2 class="section">Pour aller plus loin</h2><span>' + esc(C.furtherLine || "Une fois le socle acquis.") + "</span></div>" +
        '<div class="grid">' + further + "</div></section>" : "") +
      "</div>";
  }

  /* ---- Unit page ---- */
  function renderUnit() {
    var n = route().arg || String(C.units[0].n);
    var u = C.units.filter(function (x) { return String(x.n) === n; })[0] || C.units[0];
    document.title = "Unité " + u.n + " · " + u.title;
    var s = unitState(u);
    var next = unitLessons(u).filter(function (l) { return l.status !== "acquired"; })[0];
    var goals = (u.goals || []).map(function (g) {
      return '<div class="tile"><span class="sq">' + ico(g.icon) + "</span><span>" + esc(g.text) + "</span></div>";
    }).join("");
    var before = (u.before || []).map(function (b) {
      return '<div class="note"><span class="' + (b.done ? "st-acquired" : "st-todo") + '">' + ico(b.done ? UI.check : (b.icon || UI.circle)) + "</span><span>" + inline(b.text) + "</span></div>";
    }).join("");
    var outline = (u.chapters || []).map(function (ch) {
      return '<div class="chap"><span class="eyebrow">' + esc(ch.n) + " " + esc(ch.title) + "</span>" +
        (ch.lessons || []).map(function (l) {
          var st = lessonStatus(l), S = STATUS[st];
          return '<a href="' + lessonHref(l.id) + '"' + (st === "current" ? ' class="current" aria-current="step"' : "") + '><span class="' + S.cls + '">' + ico(S.icon) +
            '</span><span class="id">' + esc(l.id) + "</span><span>" + esc(l.title) + '</span><span class="sr">' + S.word + "</span></a>";
        }).join("") + "</div>";
    }).join("");
    return '<div class="' + pal(u) + '">' +
      '<div class="hero"><div class="inner"><div class="text">' +
      '<a class="back" href="' + HOME + '">' + ico(UI.left) + "Toutes les unités</a>" +
      '<span class="eyebrow">Unité ' + esc(u.n) + " · " + (u.tier === "further" ? "Pour aller plus loin" : "Socle") + "</span>" +
      '<h1 class="display">' + esc(u.title) + "</h1>" + (u.why ? "<p>" + esc(u.why) + "</p>" : "") +
      '<div class="chips"><span>' + ico(UI.book) + plural(s.total, "leçon", "leçons") + "</span>" + (u.quiz ? "<span>" + ico(UI.quiz) + "1 quiz</span>" : "") +
      "<span>" + ico(UI.check) + s.acq + " / " + s.total + " acquises</span><span>" + ico(UI.award) + "Badge à la fin</span></div>" +
      (next ? '<a class="btn" href="' + lessonHref(next.id) + '">' + (s.acq ? "Continuer : " : "Commencer : ") + esc(next.id) + " · " + esc(next.title) + ico(UI.right) + "</a>" : "") +
      "</div>" + badge(u, true) + "</div></div>" +
      '<div class="wrap"><div class="split"><main>' +
      (goals ? '<section class="block"><h2 class="section">À la fin de l\'unité, vous saurez</h2><div class="tiles">' + goals + "</div></section>" : "") +
      (testsForUnit(u).length ? '<section class="block"><h2 class="section">Se tester</h2>' + testCards(testsForUnit(u)) + "</section>" : "") +
      (before ? '<section class="block"><h2 class="section">Avant de commencer</h2>' + before + "</section>" : "") +
      '</main><aside class="outline"><h2>Programme de l\'unité</h2>' + outline +
      (u.quiz ? '<div class="foot">' + ico(UI.quiz) + "Quiz de l'unité" + (typeof u.quiz === "string" ? " · " + esc(u.quiz) : "") + "</div>" : "") +
      "</aside></div></div></div>";
  }

  /* ---- Lesson page ---- */
  var BLOCKS = {
    text: function (b) { return '<div class="prose">' + md(b.md) + "</div>"; },
    steps: function (b) {
      return '<ol class="steps">' + (b.items || []).map(function (it, i) {
        return '<li><div class="h"><span class="sq">' + ico(it.icon) + '</span><span class="n">' + (i + 1) + "</span></div><span>" + inline(it.text) + "</span></li>";
      }).join("") + "</ol>";
    },
    compare: function (b) {
      function side(x, good) {
        if (!x) return "";
        return "<figure>" + (x.image ? '<img src="' + esc(safeUrl(x.image)) + '" alt="' + esc(x.alt || "") + '">' : "") +
          '<figcaption><span class="mark ' + (good ? "good" : "bad") + '">' + ico(good ? UI.check : UI.x) + "</span><span><b>" + (good ? "Bien" : "À éviter") + "</b> : " + inline(x.text) + "</span></figcaption></figure>";
      }
      return '<div class="compare">' + side(b.good, true) + side(b.bad, false) + "</div>";
    },
    keyfigure: function (b) { return '<div class="keyfig"><b>' + esc(b.value) + "</b><span>" + inline(b.text) + "</span></div>"; },
    callout: function (b) {
      var warn = b.kind === "warning";
      return '<div class="callout' + (warn ? " warning" : "") + '">' + ico(warn ? UI.alert : UI.bulb) + "<span>" + inline(b.text) + "</span></div>";
    },
    figure: function (b) {
      var labels = (b.labels || []).map(function (l) {
        var x = Math.max(0, Math.min(100, +l.x || 0)), y = Math.max(0, Math.min(100, +l.y || 0));
        return '<span class="pin" style="left:' + x + "%;top:" + y + '%"></span><span class="lab' + (x > 60 ? " left" : "") + '" style="left:' + x + "%;top:" + y + '%">' + esc(l.text) + "</span>";
      }).join("");
      return '<figure class="panel" style="display:flex;flex-direction:column;gap:10px"><div class="annot"><img src="' + esc(safeUrl(b.image)) + '" alt="' + esc(b.alt || "") + '">' + labels + "</div>" +
        (b.caption ? "<figcaption>" + inline(b.caption) + "</figcaption>" : "") + (b.credit ? '<span class="credit">' + inline(b.credit) + "</span>" : "") + "</figure>";
    },
    flow: function (b) {
      var nodes = (b.nodes || []).map(function (n) { return '<div class="node">' + (n.icon ? ico(n.icon) : "") + "<span>" + esc(n.text) + "</span></div>"; });
      var column = b.direction === "column" || nodes.length > 4;
      var cols = nodes.map(function () { return "minmax(0, 1fr)"; }).join(" auto ");
      return '<div class="panel"><div class="flow' + (column ? " column" : "") + '"' + (column ? "" : ' style="grid-template-columns:' + cols + '"') + ">" +
        nodes.join('<span class="arrow">' + ico(UI.right) + "</span>") + "</div>" +
        (b.caption ? '<p style="margin-top:14px;color:var(--ink-2)">' + inline(b.caption) + "</p>" : "") + "</div>";
    },
    quiz: function (b, i) {
      return '<div class="panel quiz" data-quiz="' + i + '"><span class="eyebrow">Vérifiez</span><h2>' + esc(b.question) + '</h2><div class="opts">' +
        (b.options || []).map(function (o, k) { return '<button type="button" class="opt" data-k="' + k + '">' + esc(o) + "</button>"; }).join("") +
        '</div><p class="fb" aria-live="polite"></p></div>';
    }
  };
  var TITLES = { steps: "Les gestes", compare: "Bien ou pas", figure: "En image", flow: "En un schéma" };

  function renderLessonShell(i) {
    var o = ORDER[i], u = o.unit, ch = o.chapter, l = o.lesson;
    var siblings = ch.lessons || [], pos = siblings.indexOf(l);
    var dots = siblings.map(function (x) {
      var st = x === l ? "here" : (x.status === "acquired" || x.status === "covered" ? x.status : "");
      return '<i class="' + st + '"></i>';
    }).join("");
    return '<div class="' + pal(u) + '"><div class="wrap narrow">' +
      '<header class="block"><div class="lesson-top"><a class="back" href="' + unitHref(u) + '">' + ico(UI.left) + "Unité " + esc(u.n) + " · " + esc(u.title) + "</a>" +
      '<div class="dots" aria-label="Leçon ' + (pos + 1) + " sur " + siblings.length + ' du chapitre">' + dots + "<span>" + esc(ch.n) + " " + esc(ch.title) + " · " + (pos + 1) + " / " + siblings.length + "</span></div></div>" +
      '<h1 class="display" style="font-size:clamp(32px,4.4vw,44px);line-height:1.05">' + esc(l.title) + '</h1><div id="lead"></div></header>' +
      '<div id="blocks" class="block" style="gap:36px"></div>' +
      '<div class="pager">' + (i > 0 ? '<a class="btn ghost" href="' + lessonHref(ORDER[i - 1].lesson.id) + '">' + ico(UI.left) + esc(ORDER[i - 1].lesson.id) + " · " + esc(ORDER[i - 1].lesson.title) + "</a>" : "<span></span>") +
      (i < ORDER.length - 1 ? '<a class="btn" href="' + lessonHref(ORDER[i + 1].lesson.id) + '">Leçon suivante · ' + esc(ORDER[i + 1].lesson.id) + " " + esc(ORDER[i + 1].lesson.title) + ico(UI.right) + "</a>" : "") +
      "</div></div></div>";
  }
  function fillLesson(L) {
    document.getElementById("lead").innerHTML = L.lead ? '<p class="lead" style="font-size:20px">' + esc(L.lead) + "</p>" : "";
    var html = (L.blocks || []).map(function (b, i) {
      var fn = BLOCKS[b.type];
      if (!fn) return "";
      var title = b.title || TITLES[b.type];
      return '<section class="block">' + (title && b.type !== "quiz" ? "<h2>" + esc(title) + "</h2>" : "") + fn(b, i) + "</section>";
    }).join("");
    html += '<div class="aside-row">' + (L.read ? "<span>" + ico(UI.book) + 'À lire : <a href="' + esc(safeUrl(L.read.url)) + '">' + esc(L.read.title) + "</a></span>" : "<span></span>") +
      "<span class=\"ask-hint\">" + ico(UI.chat) + "Une question ? Demandez à votre professeur dans le terminal.</span></div>";
    var root = document.getElementById("blocks");
    root.innerHTML = html;
    root.addEventListener("click", function (e) {
      var btn = e.target.closest(".opt"); if (!btn) return;
      var box = btn.closest("[data-quiz]"), b = L.blocks[+box.getAttribute("data-quiz")];
      var ok = +btn.getAttribute("data-k") === +b.answer;
      box.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("ok", "ko"); });
      btn.classList.add(ok ? "ok" : "ko");
      var fb = box.querySelector(".fb"); fb.className = "fb " + (ok ? "ok" : "ko"); fb.textContent = ok ? (b.ok || "Oui.") : (b.ko || "Pas tout à fait.");
    });
    enhanceLesson(L, root);
  }
  /* Published course only: "Pas compris" on each block (comments) and "ask your teacher" (sample). */
  function enhanceLesson(L, root) {
    use("comments").then(function (cm) {
      if (!cm || typeof cm.openComposer !== "function") return;
      root.querySelectorAll(":scope > section.block").forEach(function (sec) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "notclear"; b.innerHTML = ico(UI.chat) + "Pas compris";
        b.addEventListener("click", function () { Promise.resolve(cm.openComposer({ element: sec })).catch(function () {}); });
        sec.appendChild(b);
      });
    });
    use("sample").then(function (sample) {
      if (!sample) return;
      var hint = root.querySelector(".ask-hint"); if (hint) hint.hidden = true;
      var box = document.createElement("section");
      box.className = "panel ask";
      box.innerHTML = '<h2 class="section">Une question sur cette leçon ?</h2>' +
        '<textarea rows="3" maxlength="600" placeholder="Ce que vous n\'avez pas compris, un cas à vous…"></textarea>' +
        '<div class="pager"><span class="muted">La réponse utilise votre usage Claude ; votre professeur verra la question.</span><button type="button" class="btn">Demander</button></div>' +
        '<p class="answer" hidden></p>';
      root.appendChild(box);
      var ta = box.querySelector("textarea"), go = box.querySelector("button"), out = box.querySelector(".answer");
      go.addEventListener("click", function () {
        var q = ta.value.trim();
        if (!q || go.disabled) return;
        go.disabled = true; out.hidden = false; out.textContent = "…";
        var prompt = "Tu es le professeur d'un cours intitulé « " + (C.title || "") + " ». Voici la leçon " + L.id + " que l'apprenant lit, en JSON :\n" +
          JSON.stringify(L) + "\n\nSa question :\n" + q + "\n\nRéponds en français, en vouvoyant, en 120 mots au plus, en texte simple sans markdown. " +
          "Appuie-toi sur la leçon et ses exemples. Si la question sort de la leçon, réponds en deux phrases et dis que le professeur y reviendra.";
        sample(prompt, { cache: false, onText: function (e) { out.textContent = e.text || "…"; } }).then(function (res) {
          out.textContent = res.text;
          logQuestion(L.id, q, res.text);
        }, function (e) {
          var code = e && e.code;
          out.textContent = code === "not_granted" ? "Les réponses dans la page sont désactivées : posez la question à votre professeur dans le terminal." :
            code === "rate_limited" ? "Trop de questions d'un coup : réessayez dans un moment." : "La réponse n'a pas pu venir : posez la question dans le terminal.";
          logQuestion(L.id, q, "");
        }).then(function () { go.disabled = false; });
      });
    });
  }
  function logQuestion(lesson, q, answer) {
    use("db").then(function (db) {
      if (!db) return;
      db.collection("questions").add({ lesson: lesson, q: q, answer: answer, at: new Date().toISOString() }).catch(function () { /* not kept: the teacher still sees nothing broken */ });
    });
  }
  /* A missing lesson or test: the command to run, with a copy button (works in file://, on a web host and on claude.ai). */
  function missingCmd(text, cmd) {
    return '<div class="missing"><p>' + esc(text) + '</p><div class="cmd"><code class="code" data-cmd>' + esc(cmd) +
      '</code><button type="button" class="btn" data-copy-cmd>' + ico(UI.copy) + "Copier la commande</button></div></div>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy-cmd]");
    if (!b) return;
    var code = b.parentNode.querySelector("[data-cmd]");
    var done = function () { b.lastChild.textContent = "Copié"; };
    var select = function () { var r = document.createRange(); r.selectNodeContents(code); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); b.lastChild.textContent = "Sélectionné : ⌘C / Ctrl+C"; };
    if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done, select);
    else select();
  });
  function renderLesson(app) {
    var id = route().arg;
    var i = byId(id); if (i < 0) i = resumeIndex(); if (i < 0) { app.innerHTML = '<div class="wrap"><p class="missing">Aucune leçon dans ce cours.</p></div>'; return; }
    var l = ORDER[i].lesson;
    document.title = l.id + " · " + l.title;
    app.innerHTML = renderLessonShell(i);
    window.LESSON = null;
    var s = document.createElement("script");
    s.src = "lessons/" + encodeURIComponent(l.id) + ".js";
    s.onload = function () {
      if (window.LESSON && window.LESSON.id === l.id) fillLesson(window.LESSON);
      else document.getElementById("blocks").innerHTML = '<p class="missing">Le fichier de cette leçon ne correspond pas (id attendu : ' + esc(l.id) + ").</p>";
    };
    s.onerror = function () { document.getElementById("blocks").innerHTML = missingCmd("Cette leçon n'est pas encore écrite. Lancez cette commande dans Claude Code, depuis le dossier du cours, pour la recevoir :", "/learn:teach " + l.id); };
    document.body.appendChild(s);
  }

  /* ---- Test page ---- */
  var VERDICT = {
    acquired: { text: "Acquise", icon: UI.check, cls: "st-acquired" },
    proof: { text: "Acquise si la preuve suit", icon: UI.half, cls: "st-current" },
    review: { text: "À revoir", icon: UI.half, cls: "st-covered" },
    learn: { text: "À apprendre", icon: UI.circle, cls: "st-todo" }
  };
  /* Same rule as scripts/test_result.py: keep both in step. */
  function verdicts(T, A) {
    var per = {}, order = [];
    (T.items || []).forEach(function (it, i) {
      if (!per[it.lesson]) { per[it.lesson] = { ok: 0, total: 0, practice: [], proven: [] }; order.push(it.lesson); }
      var p = per[it.lesson], a = A[i];
      if (it.type === "practice") {
        var crit = (it.criteria || []).length, ticked = a && a.c ? a.c.filter(Boolean).length : 0;
        var proven = !!(a && a.ev && a.rv && a.rv.ok === true && a.rv.ev === a.ev);
        p.proven.push(proven);
        p.practice.push(proven ? "full" : !a ? "none" : a.s === "done" && ticked === crit ? "full" : a.s === "no" ? "none" : "partial");
      } else { p.total++; if (a === it.answer) p.ok++; }
    });
    return order.map(function (id) {
      var p = per[id], v;
      var prFull = p.practice.length && p.practice.every(function (x) { return x === "full"; });
      var prNone = !p.practice.length || p.practice.every(function (x) { return x === "none"; });
      var allOk = p.total === 0 || p.ok === p.total;
      if (p.total > 0 && p.ok === 0 && prNone) v = "learn";
      else if (allOk && (p.total >= 2 || p.practice.length) && (!p.practice.length || prFull)) v = p.practice.length ? "proof" : "acquired";
      else v = "review";
      if (v === "proof" && p.proven.every(Boolean)) v = "acquired";
      return { lesson: id, verdict: v, ok: p.ok, total: p.total };
    });
  }
  function encodeResult(T, A) {
    return "LEARN-TEST " + btoa(JSON.stringify({ v: 1, id: T.id, a: A }));
  }
  function renderTest(app) {
    var id = route().arg;
    var meta = (C.tests || []).filter(function (t) { return t.id === id; })[0];
    var us = meta ? testUnits(meta) : "course";
    var unit = Array.isArray(us) && us.length === 1 ? C.units.filter(function (u) { return String(u.n) === us[0]; })[0] : null;
    app.innerHTML = '<div class="' + (unit ? pal(unit) : "pal-0") + '"><div class="wrap narrow"><header class="block">' +
      '<a class="back" href="' + (unit ? unitHref(unit) : HOME) + '">' + ico(UI.left) + (unit ? "Unité " + esc(unit.n) + " · " + esc(unit.title) : "Toutes les unités") + "</a>" +
      '<span class="eyebrow">' + esc(meta ? MODE[meta.mode] || "Test" : "Test") + '</span><h1 class="display" id="ttitle" style="font-size:clamp(32px,4.4vw,44px);line-height:1.05">' +
      esc(meta ? meta.title : "Test") + '</h1><div id="tintro"></div></header><div id="titems" class="block" style="gap:18px"></div><div id="tfoot" class="block"></div></div></div>';
    if (!id) { document.getElementById("titems").innerHTML = '<p class="missing">Aucun test indiqué.</p>'; return; }
    window.TEST = null;
    var s = document.createElement("script");
    s.src = "tests/" + encodeURIComponent(id) + ".js";
    s.onload = function () {
      if (window.TEST && window.TEST.id === id) fillTest(window.TEST);
      else document.getElementById("titems").innerHTML = '<p class="missing">Le fichier de ce test ne correspond pas (id attendu : ' + esc(id) + ").</p>";
    };
    s.onerror = function () { document.getElementById("titems").innerHTML = missingCmd("Ce test n'existe pas encore. Lancez cette commande dans Claude Code, depuis le dossier du cours, pour en créer un :", "/learn:test-me"); };
    document.body.appendChild(s);
  }
  function fillTest(T) {
    var key = "learn-test-" + T.id, A = [], submitted = false, at = "";
    try { var saved = JSON.parse(localStorage.getItem(key) || "null"); if (saved && Array.isArray(saved.a)) { A = saved.a; submitted = !!saved.done; at = saved.at || ""; } } catch (e) { /* storage unavailable */ }
    /* Published course: answers also live in db `answers/<test id>` (same shape as the LEARN-TEST code),
       so /learn:test-me reads them without a pasted code; photos go to assets, sample checks them. */
    var CAP = { db: null, assets: null, sample: null, images: null }, ref = null, writing = false, again = false, timer = null;
    var BLOBS = {}, BUSY = {}, MSG = {};
    function plain() { var out = []; for (var k = 0; k < (T.items || []).length; k++) out.push(A[k] == null ? null : A[k]); return out; }
    function push() {
      if (!ref) return;
      if (writing) { again = true; return; }
      writing = true;
      ref.set({ v: 1, id: T.id, a: plain(), done: submitted, at: at, verdicts: submitted ? verdicts(T, A) : [] }).catch(function () { /* the code below stays the fallback */ })
        .then(function () { writing = false; if (again) { again = false; push(); } });
    }
    function save() {
      at = new Date().toISOString();
      try { localStorage.setItem(key, JSON.stringify({ a: A, done: submitted, at: at })); } catch (e) { /* storage unavailable */ }
      if (ref) { clearTimeout(timer); timer = setTimeout(push, 700); }
    }
    document.title = T.title;
    document.getElementById("ttitle").textContent = T.title;
    var n = (T.items || []).length;
    document.getElementById("tintro").innerHTML = (T.intro ? '<p class="lead">' + esc(T.intro) + "</p>" : "") +
      '<p class="muted" style="margin-top:8px">' + (function () {
        var p = (T.items || []).filter(function (it) { return it.type === "practice"; }).length;
        return plural(n - p, "question", "questions") + (p ? " et " + plural(p, "épreuve pratique", "épreuves pratiques") : "");
      })() + " · « Je ne sais pas » est une bonne réponse quand c'est vrai : le test sert à trier, pas à noter.</p>";
    var lessonTitle = {};
    ORDER.forEach(function (o) { lessonTitle[o.lesson.id] = o.lesson.title; });
    function draw() {
      var html = (T.items || []).map(function (it, i) {
        var a = A[i], body;
        if (it.type === "practice") {
          var st = a || { s: null, c: [] };
          body = '<p class="prose">' + inline(it.task) + "</p>" +
            (it.criteria || []).map(function (c, k) {
              return '<label class="crit"><input type="checkbox" data-i="' + i + '" data-c="' + k + '"' + (st.c && st.c[k] ? " checked" : "") + (submitted ? " disabled" : "") + "><span>" + inline(c) + "</span></label>";
            }).join("") +
            '<div class="pstate">' + [["done", "Je l'ai fait"], ["unsure", "Pas sûr"], ["no", "Pas fait"]].map(function (o) {
              return '<button type="button" class="opt' + (st.s === o[0] ? " picked" : "") + '" data-i="' + i + '" data-s="' + o[0] + '"' + (submitted ? " disabled" : "") + ">" + o[1] + "</button>";
            }).join("") + "</div>" +
            (it.evidence ? '<p class="muted">' + ico(UI.chat) + (CAP.assets ? " Preuve : " : " Preuve à envoyer à votre professeur : ") + esc(it.evidence) + "</p>" : "") +
            proofBox(it, i, st);
        } else {
          var opts = (it.options || []).map(function (o, k) {
            var cls = "opt";
            if (submitted) cls += k === it.answer ? " ok" : a === k ? " ko" : "";
            else if (a === k) cls += " picked";
            return '<button type="button" class="' + cls + '" data-i="' + i + '" data-k="' + k + '"' + (submitted ? " disabled" : "") + ">" + esc(o) + "</button>";
          }).join("") + '<button type="button" class="opt dk' + (a === -1 ? (submitted ? " ko" : " picked") : "") + '" data-i="' + i + '" data-k="-1"' + (submitted ? " disabled" : "") + ">Je ne sais pas</button>";
          body = (it.image ? '<img src="' + esc(safeUrl(it.image)) + '" alt="' + esc(it.alt || "") + '" style="border-radius:12px">' : "") + '<div class="opts">' + opts + "</div>" +
            (submitted && it.explain ? '<p class="fb ' + (a === it.answer ? "ok" : a === -1 ? "dk" : "ko") + '">' + inline(it.explain) + "</p>" : "");
        }
        return '<section class="panel q"><div class="qhead"><span class="qnum">' + (i + 1) + "</span><h2>" + esc(it.type === "practice" ? (it.title || "Épreuve pratique") : it.question) + "</h2></div>" + body +
          (submitted ? '<span class="qtag">Leçon ' + esc(it.lesson) + (lessonTitle[it.lesson] ? " · " + esc(lessonTitle[it.lesson]) : "") + "</span>" : "") + "</section>";
      }).join("");
      document.getElementById("titems").innerHTML = html;
      var answered = A.filter(function (x, i) { return x != null && (T.items[i].type !== "practice" || x.s); }).length;
      var foot;
      if (!submitted) {
        foot = '<div class="pager"><span class="muted">' + answered + " / " + n + " répondues</span>" +
          '<button type="button" class="btn" id="tsubmit"' + (answered < n ? " disabled" : "") + ">Voir mon bilan" + ico(UI.right) + "</button></div>";
      } else {
        var vs = verdicts(T, A), code = encodeResult(T, A);
        foot = '<section class="panel"><h2 class="section" style="margin-bottom:12px">Votre bilan</h2><ul class="verdicts">' + vs.map(function (v) {
          var V = VERDICT[v.verdict];
          return '<li><span class="' + V.cls + '">' + ico(V.icon) + '</span><span class="id">' + esc(v.lesson) + "</span><span class=\"grow\">" + esc(lessonTitle[v.lesson] || "") +
            "</span><b>" + V.text + "</b></li>";
        }).join("") + "</ul></section>" +
          (ref ? '<section class="panel"><h2 class="section">Résultat enregistré</h2><p class="muted" style="margin:8px 0 12px">Votre professeur le lit dans le cours : dites-lui simplement « j\'ai fini le test ' + esc(T.id) + ' ».' +
            (vs.some(function (v) { return v.verdict === "proof"; }) ? " Pour une épreuve pratique, envoyez la photo ci-dessus et faites-la vérifier." : "") + "</p>" +
            '<details><summary class="muted">Code de secours, si le professeur ne trouve pas le résultat</summary><pre class="code" id="tcode">' + esc(code) + "</pre></details>" +
            '<div class="pager" style="margin-top:12px"><button type="button" class="btn ghost" id="treset">Recommencer</button><span></span></div></section>'
          : '<section class="panel"><h2 class="section">Envoyez le résultat à votre professeur</h2><p class="muted" style="margin:8px 0 12px">Copiez ce code et collez-le dans la conversation : le programme sera mis à jour d\'après vos réponses' +
          (vs.some(function (v) { return v.verdict === "proof"; }) ? ", et votre professeur vous demandera la preuve des épreuves pratiques" : "") + '.</p>' +
          '<pre class="code" id="tcode">' + esc(code) + '</pre><div class="pager" style="margin-top:12px"><button type="button" class="btn ghost" id="treset">Recommencer</button><button type="button" class="btn" id="tcopy">Copier le code</button></div></section>');
      }
      document.getElementById("tfoot").innerHTML = foot;
    }
    var root = document.getElementById("titems").parentNode;
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.disabled) return;
      if (b.id === "tsubmit") { submitted = true; save(); draw(); window.scrollTo(0, 0); return; }
      if (b.id === "treset") { A = []; submitted = false; save(); draw(); window.scrollTo(0, 0); return; }
      if (b.id === "tcopy") {
        var txt = document.getElementById("tcode").textContent;
        var done = function () { b.textContent = "Copié"; };
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { selectCode(); });
        else selectCode();
        return;
      }
      if (b.hasAttribute("data-rv")) { checkProof(+b.getAttribute("data-rv")); return; }
      var i = b.getAttribute("data-i");
      if (i == null) return;
      i = +i;
      if (b.hasAttribute("data-s")) { A[i] = A[i] || { s: null, c: [] }; A[i].s = b.getAttribute("data-s"); }
      else A[i] = +b.getAttribute("data-k");
      save(); draw();
    });
    root.addEventListener("change", function (e) {
      var c = e.target;
      if (c.matches && c.matches("input[data-up]")) { if (c.files && c.files[0]) upload(+c.getAttribute("data-up"), c.files[0]); return; }
      if (!c.matches || !c.matches("input[data-c]")) return;
      var i = +c.getAttribute("data-i"), k = +c.getAttribute("data-c");
      A[i] = A[i] || { s: null, c: [] };
      A[i].c = A[i].c || [];
      A[i].c[k] = c.checked ? 1 : 0;
      save();
    });
    function selectCode() {
      var r = document.createRange(); r.selectNodeContents(document.getElementById("tcode"));
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
    function proofBox(it, i, st) {
      if (!CAP.assets) return "";
      var h = '<div class="proof">';
      if (st.ev) h += '<img src="/_blob/' + esc(st.ev) + '" alt="Votre photo de preuve">';
      h += '<div class="proof-act"><label class="btn ghost">' + (st.ev ? "Changer la photo" : "Envoyer la photo") +
        '<input type="file" accept="image/jpeg,image/png,image/webp" data-up="' + i + '" hidden></label>';
      if (st.ev && CAP.images) h += '<button type="button" class="btn" data-rv="' + i + '"' + (BUSY[i] ? " disabled" : "") + ">" + (BUSY[i] ? "Vérification…" : st.rv && st.rv.ev === st.ev ? "Vérifier à nouveau" : "Faire vérifier") + "</button>";
      h += "</div>";
      if (MSG[i]) h += '<p class="fb ko">' + esc(MSG[i]) + "</p>";
      else if (st.rv && st.rv.ev === st.ev) h += '<p class="fb ' + (st.rv.ok ? "ok" : "ko") + '">' + (st.rv.ok ? "Preuve validée. " : "Pas encore : ") + esc(st.rv.text || "") + "</p>";
      return h + "</div>";
    }
    function upload(i, file) {
      MSG[i] = "";
      CAP.assets.upload(file).then(function (res) {
        A[i] = A[i] || { s: null, c: [] };
        A[i].ev = res.id; delete A[i].rv;
        BLOBS[i] = file;
        save(); draw();
      }, function (e) {
        var code = e && e.code;
        MSG[i] = code === "too_large" ? "Photo trop lourde (20 Mo au plus)." : code === "unsupported_type" ? "Format non pris en charge : JPEG, PNG ou WebP." :
          code === "quota_or_state" ? "Le cours ne peut plus recevoir de fichiers." : "La photo n'a pas pu être envoyée. Réessayez, ou montrez-la à votre professeur dans le terminal.";
        draw();
      });
    }
    function checkProof(i) {
      var it = T.items[i], a = A[i];
      if (!a || !a.ev || BUSY[i] || !CAP.sample) return;
      BUSY[i] = true; MSG[i] = ""; draw();
      var ev = a.ev, crit = it.criteria || [];
      var blob = BLOBS[i] ? Promise.resolve(BLOBS[i]) : fetch("/_blob/" + ev).then(function (r) { return r.blob(); });
      blob.then(function (img) {
        var prompt = "Tu vérifies une épreuve pratique d'un cours, d'après la photo jointe.\nTâche demandée : " + it.task + "\nCritères :\n" +
          crit.map(function (c, k) { return (k + 1) + ". " + c; }).join("\n") + "\nPreuve attendue : " + (it.evidence || "une photo") +
          "\n\nPour chaque critère, dis s'il est visiblement rempli sur la photo ; s'il ne peut pas être jugé sur la photo, il ne l'est pas. " +
          "Réponds uniquement en JSON : {\"criteria\": [true ou false par critère, dans l'ordre], \"feedback\": \"deux phrases au plus, en français, en vouvoyant : ce qui est réussi, ce qui manque ou quoi photographier\"}";
        return CAP.sample.json(prompt, { images: [img], cache: false });
      }).then(function (res) {
        var cs = res && Array.isArray(res.criteria) ? res.criteria : [];
        var ok = cs.length === crit.length && cs.every(function (x) { return x === true; });
        if (A[i] && A[i].ev === ev) {
          A[i].rv = { ok: ok, c: cs.map(function (x) { return x === true; }), text: String((res && res.feedback) || "").slice(0, 400), ev: ev, at: new Date().toISOString() };
          save();
        }
      }, function (e) {
        var code = e && e.code;
        MSG[i] = code === "not_granted" ? "Vérification refusée : montrez la photo à votre professeur dans le terminal." :
          code === "rate_limited" ? "Trop de demandes d'un coup : réessayez dans un moment." : "La vérification n'a pas abouti. Réessayez, ou montrez la photo à votre professeur.";
      }).then(function () { BUSY[i] = false; draw(); });
    }

    draw();
    Promise.all([use("db"), use("assets"), use("sample")]).then(function (got) {
      CAP.assets = got[1]; CAP.sample = got[2];
      var limits = CAP.sample && typeof CAP.sample.limits === "function" ? Promise.resolve(CAP.sample.limits()).catch(function () { return null; }) : Promise.resolve(null);
      var remote = Promise.resolve(null);
      if (got[0]) {
        try { ref = got[0].doc("answers/" + T.id); remote = ref.get().catch(function () { return null; }); } catch (e) { ref = null; }
      }
      return Promise.all([limits, remote]).then(function (r) {
        CAP.images = r[0] && r[0].images ? r[0].images : null;
        var d = r[1] && r[1].exists ? r[1].data() : null;
        if (d && Array.isArray(d.a) && String(d.at || "") > at) {
          A = JSON.parse(JSON.stringify(d.a)); submitted = !!d.done; at = d.at || "";
          try { localStorage.setItem(key, JSON.stringify({ a: A, done: submitted, at: at })); } catch (e) { /* storage unavailable */ }
        } else if (ref && at && (!d || String(d.at || "") < at)) push();
        if (ref || CAP.assets) draw();
      });
    });
  }

  /* ---- Boot ---- */
  var app = document.getElementById("app");
  function draw() {
    var page = route().page;
    if (page === "unit") app.innerHTML = renderUnit();
    else if (page === "lesson") renderLesson(app);
    else if (page === "test") renderTest(app);
    else app.innerHTML = renderCourse();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", draw);
  draw();
})();
