/* ==========================================================================
   Stadtwerk Autonom — Leitstand
   Echte Simulation: Klärfälle treffen fortlaufend ein, der Agent verarbeitet
   sie abhängig vom Betriebsmodus (L0–L5), Eskalationen warten auf Menschen.
   ========================================================================== */
(function () {
  "use strict";

  var R = window.REIFEGRAD;
  var POOL = window.FALL_POOL;
  var SZEN = window.KLAERFALL_SZENARIEN;

  /* ---------- Zustand ---------- */

  var state = {
    level: 4,              // Startmodus L4 (hochautonom)
    schwelle: 0.9,         // Konfidenz-Schwellwert für Auto-Entscheid (L4)
    simOn: false,
    faelle: [],
    audit: [],
    nextNr: 1003,
    refZaehler: 2419
  };

  var view = "leitstand";   // aktuelle Ansicht
  var detailTimeouts = [];  // Animations-Timer der Detailansicht

  /* ---------- Helfer ---------- */

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function zeit(d) {
    d = d || new Date();
    return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2) + ":" + ("0" + d.getSeconds()).slice(-2);
  }
  function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function zw(min, max) { return min + Math.random() * (max - min); }
  function pct(x) { return Math.round(x * 100) + " %"; }
  function el(id) { return document.getElementById(id); }
  function stufe() { return R.stufen[state.level]; }

  /* ---------- Audit & Feed ---------- */

  function audit(fallId, akteur, text, mitRef) {
    var ref = mitRef ? "#A-" + (state.refZaehler++) : "";
    state.audit.unshift({ zeit: zeit(), fallId: fallId, akteur: akteur, text: text, ref: ref });
    if (state.audit.length > 400) state.audit.pop();
  }

  /* ---------- Fälle erzeugen ---------- */

  function neueMalo() {
    var n = "";
    for (var i = 0; i < 4; i++) n += Math.floor(Math.random() * 10);
    return "DE…" + n;
  }

  function spawnFall() {
    var typ = rnd(POOL.typen);
    var fall = {
      id: "KF-" + (state.nextNr++),
      zeit: zeit(),
      typName: typ.name,
      typ: typ,
      kunde: rnd(POOL.namen),
      adresse: rnd(POOL.strassen) + ", " + rnd(POOL.orte),
      malo: neueMalo(),
      konfidenz: Math.round(zw(typ.konf[0], typ.konf[1]) * 100) / 100,
      status: "neu",
      featured: false
    };
    state.faelle.unshift(fall);
    audit(fall.id, "System", "Nachricht eingegangen: " + fall.typName);
    planeVerarbeitung(fall, 900 + Math.random() * 1000);
    refresh();
  }

  /* ---------- Verarbeitung (abhängig vom Betriebsmodus) ---------- */

  function planeVerarbeitung(fall, delay) {
    if (state.level < 3) return; // L0–L2: keine autonome Verarbeitung → Rückstau
    fall.status = "laeuft";
    setTimeout(function () { verarbeite(fall); }, delay);
  }

  function verarbeite(fall) {
    if (fall.status !== "laeuft" && fall.status !== "neu") return;
    var L = state.level;

    if (L < 3) { fall.status = "neu"; refresh(); return; }

    if (L === 3) {
      fall.status = "eskaliert";
      audit(fall.id, "KI-Agent", "Ende-zu-Ende vorbereitet, Entscheidungsvorlage erstellt (L3: jede Entscheidung beim Menschen)", true);
    } else if (L === 4) {
      if (fall.konfidenz >= state.schwelle) {
        fall.status = "auto";
        audit(fall.id, "KI-Agent", fall.typ.autoAktion + " · Konfidenz " + pct(fall.konfidenz), true);
      } else {
        fall.status = "eskaliert";
        audit(fall.id, "KI-Agent", "Konfidenz " + pct(fall.konfidenz) + " unter Schwellwert " + pct(state.schwelle) + " → Eskalation", true);
      }
    } else {
      fall.status = "auto";
      var zusatz = fall.konfidenz < state.schwelle ? " · Policy-Entscheid nach Regelkatalog (L5)" : "";
      audit(fall.id, "KI-Agent", fall.typ.autoAktion + " · Konfidenz " + pct(fall.konfidenz) + zusatz, true);
    }
    refresh();
  }

  function entscheide(fallId, angenommen) {
    var fall = state.faelle.find(function (f) { return f.id === fallId; });
    if (!fall || fall.status !== "eskaliert") return;
    fall.status = "entschieden";
    audit(fall.id, "Mensch",
      angenommen
        ? "Vorlage bestätigt — Antwort versendet (Bearbeitungszeit: Sekunden statt Minuten)"
        : "Abweichend entschieden — Begründung dokumentiert, fließt ins Modell-Monitoring ein",
      true);
    refresh();
  }

  /* ---------- Betriebsmodus wechseln ---------- */

  function setLevel(i) {
    if (i === state.level) return;
    state.level = i;
    audit("—", "System", "Betriebsmodus geändert auf " + stufe().id + " · " + stufe().name);
    if (i >= 3) {
      // Rückstau abarbeiten — gestaffelt, damit man es im Leitstand sieht
      var offene = state.faelle.filter(function (f) { return f.status === "neu" && !f.featured; });
      offene.forEach(function (f, idx) {
        f.status = "laeuft";
        setTimeout(function () { verarbeite(f); }, 350 * (idx + 1));
      });
    }
    refresh(true);
  }

  /* ---------- Simulation ---------- */

  var simTimer = null;
  function simTick() {
    spawnFall();
    simTimer = setTimeout(simTick, 1700 + Math.random() * 1700);
  }
  function toggleSim() {
    state.simOn = !state.simOn;
    if (state.simOn) {
      audit("—", "System", "Simulation gestartet — Marktkommunikations-Eingang aktiv");
      simTick();
    } else {
      clearTimeout(simTimer);
      audit("—", "System", "Simulation angehalten");
    }
    refresh(true);
  }

  /* ---------- Kennzahlen ---------- */

  function kpis() {
    var f = state.faelle;
    var n = function (s) { return f.filter(function (x) { return x.status === s; }).length; };
    var auto = n("auto"), esk = n("eskaliert"), ent = n("entschieden"),
        neu = f.filter(function (x) {
          return (x.status === "neu" || x.status === "laeuft") && !x.featured;
        }).length;
    var verarbeitet = auto + esk + ent;
    return {
      gesamt: f.length,
      auto: auto,
      eskOffen: esk,
      rueckstau: neu,
      quote: verarbeitet ? Math.round((auto / verarbeitet) * 100) : 0,
      dlz: stufe().dlzSek
    };
  }
  function fmtDauer(sek) { return sek >= 60 ? Math.round(sek / 60) + " min" : Math.round(sek) + " s"; }

  /* ---------- Rendering: Rahmen ---------- */

  var TITEL = {
    leitstand: "Leitstand", faelle: "Klärfälle", eskalationen: "Eskalationen",
    betriebsmodus: "Betriebsmodus", audit: "Audit-Trail", fall: "Fall-Detail"
  };

  function refresh(erzwinge) {
    // Nav-Zähler und Topbar immer aktualisieren
    var k = kpis();
    el("nav-count-faelle").textContent = k.rueckstau > 0 ? k.rueckstau : "";
    el("nav-count-faelle").className = "nav-count" + (k.rueckstau > 8 ? " warn" : "");
    el("nav-count-esk").textContent = k.eskOffen > 0 ? k.eskOffen : "";
    el("nav-count-esk").className = "nav-count" + (k.eskOffen > 0 ? " warn" : "");
    el("mode-badge").innerHTML = "Betriebsmodus <strong>" + stufe().id + " · " + stufe().name + "</strong>";
    var simBtn = el("sim-toggle");
    simBtn.textContent = state.simOn ? "■ Simulation anhalten" : "▶ Simulation starten";
    simBtn.className = "btn " + (state.simOn ? "btn-stop" : "btn-primary");
    el("sim-dot").className = "sim-dot" + (state.simOn ? " on" : "");

    // Detailansicht läuft ggf. eine Animation — nicht zerstören
    if (view.indexOf("fall/") === 0 && !erzwinge) return;
    render();
  }

  function render() {
    var basis = view.split("/")[0];
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.classList.toggle("active", a.dataset.view === basis || (basis === "fall" && a.dataset.view === "faelle"));
    });
    el("topbar-title").textContent = TITEL[basis] || "Leitstand";

    detailTimeouts.forEach(clearTimeout);
    detailTimeouts = [];

    if (basis === "leitstand") renderLeitstand();
    else if (basis === "faelle") renderFaelle();
    else if (basis === "fall") renderDetail(view.split("/")[1]);
    else if (basis === "eskalationen") renderEskalationen();
    else if (basis === "betriebsmodus") renderBetriebsmodus();
    else if (basis === "audit") renderAudit();
  }

  function statusChip(s) {
    var map = {
      neu: ["neu", "● wartet"],
      laeuft: ["laeuft", "◌ in Verarbeitung"],
      auto: ["auto", "✔ automatisch gelöst"],
      eskaliert: ["eskaliert", "⚠ Eskalation"],
      entschieden: ["entschieden", "✔ entschieden (Mensch)"]
    };
    var m = map[s] || map.neu;
    return '<span class="status ' + m[0] + '">' + m[1] + "</span>";
  }

  /* ---------- View: Leitstand ---------- */

  function renderLeitstand() {
    var k = kpis();
    var feed = state.audit.slice(0, 10).map(function (a) {
      var kl = a.akteur === "KI-Agent" ? "ki" : (a.akteur === "Mensch" ? "mensch" : "system");
      return '<div class="feed-item"><span class="f-zeit">' + a.zeit + '</span>' +
        '<span class="f-akteur ' + kl + '">' + a.akteur + "</span>" +
        "<span>" + (a.fallId !== "—" ? "<strong>" + a.fallId + "</strong> · " : "") + esc(a.text) + "</span></div>";
    }).join("") || '<div class="feed-empty">Noch keine Ereignisse — Simulation oben rechts starten.</div>';

    var warnung = "";
    if (state.level < 3 && k.rueckstau > 0) {
      warnung = '<div class="backlog-warnung">Betriebsmodus ' + stufe().id +
        ": autonome Verarbeitung inaktiv — der Rückstau wächst (" + k.rueckstau +
        " offene Fälle). Betriebsmodus auf L3+ stellen, um zu sehen, wie das System ihn abarbeitet.</div>";
    }

    el("view").innerHTML =
      '<div class="kpis">' +
        kpi("Eingegangene Fälle", k.gesamt, "", "seit Sitzungsbeginn") +
        kpi("Automatisch gelöst", k.auto, "", "Automatisierungsquote " + k.quote + " %") +
        kpi("Offene Eskalationen", k.eskOffen, "", "warten auf menschliche Entscheidung", k.eskOffen > 0) +
        kpi("Ø Durchlaufzeit", fmtDauer(k.dlz), "", "Modellwert für Modus " + stufe().id, false) +
      "</div>" +
      warnung +
      '<div class="leitstand-grid" style="margin-top:16px">' +
        '<section class="panel"><h3>Live-Aktivität</h3><div class="feed">' + feed + "</div></section>" +
        '<section class="panel"><h3>Demo-Fälle für die Tiefen-Ansicht</h3>' +
          state.faelle.filter(function (f) { return f.featured; }).map(function (f) {
            return '<div class="feed-item"><span class="stern">★</span><span style="flex:1"><strong>' + f.id +
              "</strong> · " + esc(f.typName) + "</span>" + statusChip(f.status) +
              ' <button class="btn btn-sm" data-open="' + f.id + '">Öffnen</button></div>';
          }).join("") +
          '<p class="hint" style="margin-top:12px">Diese beiden Fälle zeigen die Agenten-Pipeline Schritt für Schritt — ' +
          "mit echter EDIFACT-Nachricht, Regelwerks-Zitat und Konfidenz. Alle übrigen Fälle erzeugt die Simulation fortlaufend.</p>" +
        "</section>" +
      "</div>";
    bindOpen();
  }

  function kpi(label, wert, einheit, fuss, warn) {
    return '<div class="panel kpi"><div class="k-label">' + label + "</div>" +
      '<div class="k-value' + (warn ? " warn" : "") + '">' + wert +
      (einheit ? '<span class="unit">' + einheit + "</span>" : "") + "</div>" +
      '<div class="k-foot">' + fuss + "</div></div>";
  }

  function bindOpen() {
    document.querySelectorAll("[data-open]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        location.hash = "#/fall/" + b.dataset.open;
      });
    });
  }

  /* ---------- View: Klärfälle (Tabelle) ---------- */

  function renderFaelle() {
    var zeilen = state.faelle.map(function (f) {
      return '<tr class="klick" data-open="' + f.id + '">' +
        '<td class="mono">' + f.zeit + "</td>" +
        '<td class="mono">' + (f.featured ? '<span class="stern">★</span>' : "") + f.id + "</td>" +
        "<td>" + esc(f.typName) + "</td>" +
        '<td class="mono">' + f.malo + "</td>" +
        "<td>" + esc(f.kunde) + "</td>" +
        '<td class="t-num">' + pct(f.konfidenz) + "</td>" +
        "<td>" + statusChip(f.status) + "</td></tr>";
    }).join("");

    el("view").innerHTML =
      '<div class="view-head"><h2>Klärfälle</h2><span class="vh-sub">' + state.faelle.length +
      ' Fälle · Klick auf eine Zeile öffnet das Detail</span></div>' +
      '<section class="panel" style="padding:0 6px">' +
      '<table class="tbl"><thead><tr><th>Eingang</th><th>Fall</th><th>Typ</th><th>MaLo</th><th>Kunde</th><th>Konfidenz</th><th>Status</th></tr></thead>' +
      "<tbody>" + (zeilen || '<tr><td colspan="7" class="leer-hinweis">Noch keine Fälle — Simulation starten oder Demo-Fälle im Leitstand öffnen.</td></tr>') +
      "</tbody></table></section>";

    document.querySelectorAll("tr[data-open]").forEach(function (tr) {
      tr.addEventListener("click", function () { location.hash = "#/fall/" + tr.dataset.open; });
    });
  }

  /* ---------- View: Eskalationen ---------- */

  function renderEskalationen() {
    var esk = state.faelle.filter(function (f) { return f.status === "eskaliert"; });
    var karten = esk.map(function (f) {
      var vorlage = f.featured ? f.szenario.ergebnis.vorlage.text : f.typ.vorlage;
      return '<section class="panel esk-karte">' +
        '<div class="e-kopf"><span class="e-typ">' + esc(f.typName) + '</span><span class="e-id">' + f.id + "</span></div>" +
        '<div class="e-meta">' + esc(f.kunde) + " · MaLo " + f.malo + " · Konfidenz " + pct(f.konfidenz) + "</div>" +
        '<div class="res-vorlage"><div class="rv-title">Entscheidungsvorlage der KI</div>' +
        '<div class="rv-text">' + esc(vorlage) + "</div>" +
        '<div class="rv-actions">' +
          '<button class="btn btn-primary btn-sm" data-ok="' + f.id + '">Vorschlag bestätigen</button>' +
          '<button class="btn btn-sm" data-nein="' + f.id + '">Anders entscheiden</button>' +
        "</div></div></section>";
    }).join("");

    el("view").innerHTML =
      '<div class="view-head"><h2>Eskalationen</h2><span class="vh-sub">Human-in-the-loop: Hier entscheidet der Mensch — die KI hat vorbereitet.</span></div>' +
      (karten ? '<div class="esk-liste">' + karten + "</div>"
              : '<div class="leer-hinweis panel">Keine offenen Eskalationen. 🎉<br><span class="hint">Bei Betriebsmodus L4 eskalieren nur Fälle unter ' + pct(state.schwelle) + " Konfidenz.</span></div>");

    document.querySelectorAll("[data-ok]").forEach(function (b) {
      b.addEventListener("click", function () { entscheide(b.dataset.ok, true); });
    });
    document.querySelectorAll("[data-nein]").forEach(function (b) {
      b.addEventListener("click", function () { entscheide(b.dataset.nein, false); });
    });
  }

  /* ---------- View: Betriebsmodus (L0–L5) ---------- */

  function renderBetriebsmodus() {
    var s = stufe();
    el("view").innerHTML =
      '<div class="view-head"><h2>Betriebsmodus</h2><span class="vh-sub">Reifegradmodell der Prozessautonomie — die Einstellung wirkt sofort auf die Verarbeitung.</span></div>' +
      '<div class="rg-levels">' +
        R.stufen.map(function (st, i) {
          return '<button class="rg-level' + (i === state.level ? " active" : "") + '" data-lvl="' + i + '">' +
            '<div class="l-id">' + st.id + '</div><div class="l-name">' + st.name + "</div></button>";
        }).join("") +
      "</div>" +
      '<div class="rg-desc"><strong>' + s.id + " · " + s.name + ":</strong> " + s.desc + "</div>" +
      '<div class="rg-board">' +
        '<div class="rg-lane mensch"><span class="lane-label"><span class="lane-key"></span>Mensch</span></div>' +
        '<div class="rg-lane ki"><span class="lane-label"><span class="lane-key"></span>KI-Agent</span></div>' +
        '<div class="rg-cols">' +
          R.stationen.map(function (n, j) {
            return '<div class="rg-col"><div class="rg-chip' + (s.lanes[j] === "K" ? " ki" : "") + '">' + n + "</div></div>";
          }).join("") +
        "</div>" +
      "</div>" +
      '<div class="rg-bottom">' +
        '<div class="panel rg-badge"><span class="b-label">Aufsichtsmodell</span><span class="b-value">' + s.loop + "</span></div>" +
        '<div class="rg-kpis">' +
          '<div class="panel rg-kpi"><div class="t-label">Ø Durchlaufzeit pro Klärfall</div><div class="t-value">' + fmtDauer(s.dlzSek) + "</div></div>" +
          '<div class="panel rg-kpi"><div class="t-label">Prozesskosten pro Fall</div><div class="t-value">' + s.kosten.toFixed(2).replace(".", ",") + '<span class="unit">€</span></div></div>' +
          '<div class="panel rg-kpi"><div class="t-label">Anforderung an Governance &amp; Aufsicht</div>' +
            '<div class="meter">' + R.stufen.map(function (_, j) { return "<span" + (j < s.gov ? ' class="on"' : "") + "></span>"; }).slice(0, 5).join("") + "</div>" +
            '<div class="m-word">' + s.govWort + "</div></div>" +
        "</div>" +
      "</div>" +
      '<div class="mode-hinweis"><strong>Wirkung auf das System:</strong> ' + wirkungsText() + "</div>" +
      '<div class="rg-foot">KPI-Werte illustrativ (Modellannahmen) — ihre empirische Validierung ist Gegenstand des Living Lab mit Partner-Stadtwerken.</div>';

    document.querySelectorAll("[data-lvl]").forEach(function (b) {
      b.addEventListener("click", function () { setLevel(parseInt(b.dataset.lvl, 10)); });
    });
  }

  function wirkungsText() {
    var L = state.level;
    if (L < 3) return "Eingehende Fälle werden NICHT autonom verarbeitet — der Rückstau im Leitstand wächst. Genau so sieht der Alltag ohne Prozessautonomie aus.";
    if (L === 3) return "Die KI bereitet jeden Fall Ende-zu-Ende vor, aber jede einzelne Entscheidung landet als Vorlage in den Eskalationen — der Mensch bleibt in der Schleife.";
    if (L === 4) return "Fälle ab " + pct(state.schwelle) + " Konfidenz werden automatisch entschieden; alles darunter eskaliert mit Entscheidungsvorlage an den Menschen.";
    return "Alle Fälle werden automatisch entschieden — auch unsichere, dann nach hinterlegtem Regelkatalog (Policy). Der Mensch definiert Richtlinien und prüft den Audit-Trail.";
  }

  /* ---------- View: Audit-Trail ---------- */

  function renderAudit() {
    var zeilen = state.audit.map(function (a) {
      var kl = a.akteur === "KI-Agent" ? "ki" : (a.akteur === "Mensch" ? "mensch" : "system");
      return '<tr><td class="mono">' + a.zeit + '</td><td class="mono">' + a.fallId + "</td>" +
        '<td><span class="f-akteur ' + kl + '" style="padding:2px 8px">' + a.akteur + "</span></td>" +
        "<td>" + esc(a.text) + '</td><td class="mono">' + a.ref + "</td></tr>";
    }).join("");
    el("view").innerHTML =
      '<div class="view-head"><h2>Audit-Trail</h2><span class="vh-sub">Jede Aktion — ob KI oder Mensch — ist lückenlos nachvollziehbar (Guardrail-Prinzip).</span></div>' +
      '<section class="panel" style="padding:0 6px"><table class="tbl">' +
      "<thead><tr><th>Zeit</th><th>Fall</th><th>Akteur</th><th>Aktion</th><th>Referenz</th></tr></thead><tbody>" +
      (zeilen || '<tr><td colspan="5" class="leer-hinweis">Noch keine Einträge.</td></tr>') +
      "</tbody></table></section>";
  }

  /* ---------- View: Fall-Detail ---------- */

  function renderDetail(id) {
    var fall = state.faelle.find(function (f) { return f.id === id; });
    if (!fall) { location.hash = "#/faelle"; return; }
    if (fall.featured) renderFeaturedDetail(fall);
    else renderKurzDetail(fall);
  }

  function renderKurzDetail(fall) {
    var inhalt;
    if (fall.status === "neu" || fall.status === "laeuft") {
      inhalt = '<div class="leer-hinweis">Fall wartet auf Verarbeitung (Betriebsmodus ' + stufe().id + ").</div>";
    } else {
      inhalt = '<ul class="proto">' + fall.typ.protokoll.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
    }
    var entscheidung = "";
    if (fall.status === "eskaliert") {
      entscheidung = '<div class="res-vorlage"><div class="rv-title">Entscheidungsvorlage der KI</div>' +
        '<div class="rv-text">' + esc(fall.typ.vorlage) + '</div>' +
        '<div class="rv-actions">' +
          '<button class="btn btn-primary btn-sm" data-ok="' + fall.id + '">Vorschlag bestätigen</button>' +
          '<button class="btn btn-sm" data-nein="' + fall.id + '">Anders entscheiden</button>' +
        "</div></div>";
    }

    el("view").innerHTML =
      '<div class="detail-toolbar"><a class="zurueck" href="#/faelle">← zurück zur Übersicht</a></div>' +
      '<div class="view-head"><h2>' + fall.id + " · " + esc(fall.typName) + "</h2>" + statusChip(fall.status) + "</div>" +
      '<div class="detail-grid">' +
        '<section class="panel"><h3>Falldaten</h3><dl>' +
          '<div class="res-row"><dt>Kunde</dt><dd>' + esc(fall.kunde) + "</dd></div>" +
          '<div class="res-row"><dt>Adresse</dt><dd>' + esc(fall.adresse) + "</dd></div>" +
          '<div class="res-row"><dt>Marktlokation</dt><dd>' + fall.malo + "</dd></div>" +
          '<div class="res-row"><dt>Eingang</dt><dd>' + fall.zeit + "</dd></div>" +
          '<div class="res-row"><dt>Konfidenz</dt><dd>' + pct(fall.konfidenz) + "</dd></div>" +
        "</dl></section>" +
        '<section class="panel"><h3>Verarbeitungsprotokoll</h3>' + inhalt + "</section>" +
        '<section class="panel"><h3>Entscheidung</h3>' +
          (entscheidung || '<div class="res-empty">' + entscheidungsText(fall) + "</div>") +
        "</section>" +
      "</div>";

    document.querySelectorAll("[data-ok]").forEach(function (b) {
      b.addEventListener("click", function () { entscheide(b.dataset.ok, true); render(); });
    });
    document.querySelectorAll("[data-nein]").forEach(function (b) {
      b.addEventListener("click", function () { entscheide(b.dataset.nein, false); render(); });
    });
  }

  function entscheidungsText(fall) {
    if (fall.status === "auto") return "Automatisch entschieden: " + esc(fall.typ.autoAktion) + ".";
    if (fall.status === "entschieden") return "Durch Mensch entschieden — siehe Audit-Trail.";
    return "Noch keine Entscheidung.";
  }

  /* ---------- Featured-Detail: Agenten-Pipeline Schritt für Schritt ---------- */

  var tip = null;

  function renderFeaturedDetail(fall) {
    var sz = fall.szenario;
    el("view").innerHTML =
      '<div class="detail-toolbar"><a class="zurueck" href="#/leitstand">← zurück zum Leitstand</a>' +
        '<span class="vh-sub" style="margin-left:8px">★ Demo-Fall · ' + esc(sz.titel) + "</span>" +
        '<span style="margin-left:auto"></span>' +
        '<button id="fd-start" class="btn btn-primary">▶ Agent starten</button>' +
        '<button id="fd-reset" class="btn">↺ Zurücksetzen</button>' +
      "</div>" +
      '<div class="detail-grid">' +
        '<section class="panel"><h3>' + esc(sz.eingang) + "</h3>" +
          '<div class="ed-wrap" id="fd-inbox"><div class="ed-empty">Warte auf Nachricht … (Agent starten)</div></div>' +
          '<div class="kf-konflikt" id="fd-konflikt"></div>' +
        "</section>" +
        '<section class="panel"><h3>Agenten-Pipeline</h3><div id="fd-pipe">' +
          sz.pipeline.map(function (p) {
            return '<div class="pl-station"><span class="pl-dot"></span>' +
              '<div class="pl-name">' + esc(p.name) + '</div><div class="pl-out"></div>' +
              (p.src ? '<div class="pl-src" hidden>' + esc(p.src) + "</div>" : "") +
              (typeof p.konfidenz === "number"
                ? '<div class="conf" hidden><div class="conf-track"><div class="conf-fill"></div></div><span class="conf-val"></span></div>'
                : "") +
              "</div>";
          }).join("") +
        "</div></section>" +
        '<section class="panel"><h3>Ergebnis</h3><div id="fd-result"><div class="res-empty">Noch kein Ergebnis.</div></div></section>' +
      "</div>";

    el("fd-start").addEventListener("click", function () { starteFeatured(fall); });
    el("fd-reset").addEventListener("click", function () { render(); });
  }

  function later(fn, ms) { detailTimeouts.push(setTimeout(fn, ms)); }

  function starteFeatured(fall) {
    el("fd-start").disabled = true;
    var sz = fall.szenario;
    var inbox = el("fd-inbox");

    inbox.innerHTML = sz.nachricht.map(function (z) {
      return '<div class="ed-line' + (z.k ? " k" : "") + '" data-note="' + esc(z.note) + '">' +
        '<span class="seg-tag">' + esc(z.seg.slice(0, 3)) + "</span>" + esc(z.seg.slice(3)) + "</div>";
    }).join("");
    bindTooltips();

    var zeilen = inbox.querySelectorAll(".ed-line");
    zeilen.forEach(function (elm, i) { later(function () { elm.classList.add("show"); }, 80 * i); });
    audit(fall.id, "System", "Nachricht eingegangen: " + fall.typName);

    later(function () { featuredStation(fall, 0); }, 80 * zeilen.length + 500);
  }

  function featuredStation(fall, i) {
    var sz = fall.szenario;
    var stationen = document.querySelectorAll("#fd-pipe .pl-station");
    if (i >= sz.pipeline.length) { featuredErgebnis(fall); return; }

    var st = stationen[i], p = sz.pipeline[i];
    st.classList.add("active");
    later(function () {
      typeText(st.querySelector(".pl-out"), p.out, function () {
        if (p.src) st.querySelector(".pl-src").hidden = false;
        if (typeof p.konfidenz === "number") {
          var conf = st.querySelector(".conf");
          conf.hidden = false;
          later(function () {
            conf.querySelector(".conf-fill").style.width = Math.round(p.konfidenz * 100) + "%";
            conf.querySelector(".conf-val").textContent = "Konfidenz " + Math.round(p.konfidenz * 100) + " %";
          }, 60);
        }
        if (p.flag) {
          document.querySelectorAll("#fd-inbox .ed-line.k").forEach(function (x) { x.classList.add("flagged"); });
          var box = el("fd-konflikt");
          box.textContent = sz.konflikt;
          box.classList.add("show");
        }
        st.classList.remove("active");
        st.classList.add("done");
        later(function () { featuredStation(fall, i + 1); }, 500);
      });
    }, 650);
  }

  function typeText(elm, text, done) {
    var i = 0;
    (function tick() {
      elm.textContent = text.slice(0, i);
      if (i++ <= text.length) detailTimeouts.push(setTimeout(tick, 12));
      else done();
    })();
  }

  function featuredErgebnis(fall) {
    var e = fall.szenario.ergebnis;
    var auto = e.status === "auto";
    var out = el("fd-result");

    var html = '<div class="res-head ' + (auto ? "auto" : "esk") + '">' +
      '<span class="res-icon">' + (auto ? "✔" : "⚠") + "</span>" + esc(e.titel) + "</div><dl>" +
      e.zeilen.map(function (z) {
        return '<div class="res-row"><dt>' + esc(z[0]) + "</dt><dd>" + esc(z[1]) + "</dd></div>";
      }).join("") + "</dl>";

    if (!auto && e.vorlage) {
      html += '<div class="res-vorlage"><div class="rv-title">Entscheidungsvorlage für Sachbearbeiter:in</div>' +
        '<div class="rv-text">' + esc(e.vorlage.text) + '</div>' +
        '<div class="rv-actions">' +
          '<button class="btn btn-primary btn-sm" id="fd-ok">Vorschlag bestätigen</button>' +
          '<button class="btn btn-sm" id="fd-nein">Anders entscheiden</button>' +
        "</div>" +
        '<div class="res-loop-hint">Human-in-the-loop: Die Entscheidung bleibt beim Menschen — die KI hat vorbereitet.</div></div>';
    }
    out.innerHTML = html;

    // Zustand & Audit nur beim ersten Durchlauf fortschreiben
    if (!fall._verarbeitet) {
      fall._verarbeitet = true;
      fall.status = auto ? "auto" : "eskaliert";
      audit(fall.id, "KI-Agent",
        auto ? fall.szenario.pipeline[4].out : "Eskalation mit Entscheidungsvorlage erstellt", true);
      refresh();
    }

    if (!auto && e.vorlage) {
      el("fd-ok").addEventListener("click", function () {
        featuredEntschieden(fall, e.vorlage.bestaetigt, true);
      });
      el("fd-nein").addEventListener("click", function () {
        featuredEntschieden(fall, "Abweichende Entscheidung erfasst — Begründung wird dokumentiert und fließt ins Modell-Monitoring ein.", false);
      });
    }
  }

  function featuredEntschieden(fall, text, ok) {
    var v = document.querySelector("#fd-result .res-vorlage");
    if (!v) return;
    var actions = v.querySelector(".rv-actions");
    if (actions) actions.remove();
    var done = document.createElement("div");
    done.className = "res-confirmed";
    done.textContent = "✔ " + text;
    v.appendChild(done);
    if (fall.status === "eskaliert") {
      fall.status = "entschieden";
      audit(fall.id, "Mensch", ok ? "Vorlage bestätigt — Antwort versendet" : "Abweichend entschieden — dokumentiert", true);
      refresh();
    }
  }

  function bindTooltips() {
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "kf-tooltip";
      tip.hidden = true;
      document.body.appendChild(tip);
    }
    document.querySelectorAll("#fd-inbox .ed-line").forEach(function (elm) {
      elm.addEventListener("mousemove", function (ev) {
        tip.textContent = elm.dataset.note;
        tip.hidden = false;
        tip.style.left = Math.min(ev.clientX + 18, window.innerWidth - 440) + "px";
        tip.style.top = (ev.clientY + 18) + "px";
      });
      elm.addEventListener("mouseleave", function () { tip.hidden = true; });
    });
  }

  /* ---------- Boot ---------- */

  function seedFeatured() {
    SZEN.forEach(function (sz, i) {
      state.faelle.push({
        id: "KF-" + (1001 + i),
        zeit: zeit(),
        typName: sz.titel,
        szenario: sz,
        kunde: i === 0 ? "Mustermann, Erika" : "Yilmaz, Deniz",
        adresse: i === 0 ? "Hauptstraße 12, 58095 Hagen" : "Bergstraße 3, 58097 Hagen",
        malo: i === 0 ? "DE…3054" : "DE…7121",
        konfidenz: i === 0 ? 0.94 : 0.58,
        status: "neu",
        featured: true,
        typ: { autoAktion: "", vorlage: sz.ergebnis.vorlage ? sz.ergebnis.vorlage.text : "" }
      });
    });
  }

  function routeChange() {
    var h = location.hash.replace(/^#\//, "");
    view = h || "leitstand";
    refresh(true);
  }

  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      location.hash = "#/" + a.dataset.view;
    });
  });
  el("sim-toggle").addEventListener("click", toggleSim);
  el("mode-badge").addEventListener("click", function () { location.hash = "#/betriebsmodus"; });
  window.addEventListener("hashchange", routeChange);

  seedFeatured();
  audit("—", "System", "Leitstand bereit · Betriebsmodus " + stufe().id + " · " + stufe().name);
  routeChange();
})();
