/* Modul 2 — Klärfall-Agent: deterministisch gescriptete Live-Demo.
   Ablauf: „Nachricht empfangen" → EDIFACT trifft ein → Agenten-Pipeline arbeitet
   Station für Station → automatische Buchung oder Eskalation an den Menschen. */
(function () {
  var root = document.getElementById("klaerfall-root");
  if (!root || !window.KLAERFALL_SZENARIEN) return;

  var S = window.KLAERFALL_SZENARIEN;
  var aktiv = 0;          // gewähltes Szenario
  var laufend = false;
  var timeouts = [];

  var TYPE_MS = 13;       // Tipp-Geschwindigkeit (ms/Zeichen)
  var STEP_PAUSE = 550;   // Pause zwischen Stationen

  function later(fn, ms) { timeouts.push(setTimeout(fn, ms)); }
  function stopAll() { timeouts.forEach(clearTimeout); timeouts = []; }

  /* ---------- Aufbau ---------- */

  function build() {
    var sz = S[aktiv];
    root.innerHTML =
      '<div class="kf-toolbar">' +
        '<div class="kf-tabs">' +
          S.map(function (s, i) {
            return '<button class="kf-tab' + (i === aktiv ? " active" : "") + '" data-i="' + i + '">' + s.kurz + "</button>";
          }).join("") +
        "</div>" +
        '<div class="kf-mode">Betriebsmodus <strong>L4 · hochautonom</strong> · Konfidenz-Schwellwert 90 %</div>' +
        '<div class="kf-actions">' +
          '<button id="kf-start" class="btn btn-primary">▶ Nachricht empfangen</button>' +
          '<button id="kf-reset" class="btn">↺ Zurücksetzen</button>' +
        "</div>" +
      "</div>" +
      '<div class="kf-grid">' +
        '<section class="panel"><h3>' + sz.eingang + "</h3>" +
          '<div class="ed-wrap" id="kf-inbox"><div class="ed-empty">Warte auf Nachrichten …</div></div>' +
          '<div class="kf-konflikt" id="kf-konflikt"></div>' +
        "</section>" +
        '<section class="panel"><h3>Agenten-Pipeline</h3><div id="kf-pipe">' +
          sz.pipeline.map(function (p) {
            return '<div class="pl-station"><span class="pl-dot"></span>' +
              '<div class="pl-name">' + p.name + "</div>" +
              '<div class="pl-out"></div>' +
              (p.src ? '<div class="pl-src" hidden>' + p.src + "</div>" : "") +
              (typeof p.konfidenz === "number"
                ? '<div class="conf" hidden><div class="conf-track"><div class="conf-fill"></div></div><span class="conf-val"></span></div>'
                : "") +
            "</div>";
          }).join("") +
        "</div></section>" +
        '<section class="panel"><h3>Ergebnis</h3><div id="kf-result"><div class="res-empty">Noch kein Ergebnis.</div></div></section>' +
      "</div>";

    root.querySelectorAll(".kf-tab").forEach(function (b) {
      b.addEventListener("click", function () {
        aktiv = parseInt(b.dataset.i, 10);
        reset();
      });
    });
    document.getElementById("kf-start").addEventListener("click", start);
    document.getElementById("kf-reset").addEventListener("click", reset);
  }

  function reset() { stopAll(); laufend = false; build(); }

  /* ---------- Tooltip für EDIFACT-Annotationen ---------- */

  var tip = document.createElement("div");
  tip.className = "kf-tooltip";
  tip.hidden = true;
  document.body.appendChild(tip);

  function bindTooltips() {
    root.querySelectorAll(".ed-line").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        tip.textContent = el.dataset.note;
        tip.hidden = false;
        var x = Math.min(e.clientX + 18, window.innerWidth - 440);
        tip.style.left = x + "px";
        tip.style.top = (e.clientY + 18) + "px";
      });
      el.addEventListener("mouseleave", function () { tip.hidden = true; });
    });
  }

  /* ---------- Ablauf ---------- */

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function start() {
    if (laufend) return;
    laufend = true;
    document.getElementById("kf-start").disabled = true;

    var sz = S[aktiv];
    var inbox = document.getElementById("kf-inbox");

    // 1) Nachricht „trifft ein": Zeilen erscheinen nacheinander
    inbox.innerHTML = sz.nachricht.map(function (z) {
      var tag = z.seg.slice(0, 3);
      return '<div class="ed-line' + (z.k ? " k" : "") + '" data-note="' + esc(z.note).replace(/"/g, "&quot;") + '">' +
        '<span class="seg-tag">' + esc(tag) + "</span>" + esc(z.seg.slice(3)) + "</div>";
    }).join("");
    bindTooltips();

    var zeilen = inbox.querySelectorAll(".ed-line");
    zeilen.forEach(function (el, i) { later(function () { el.classList.add("show"); }, 90 * i); });

    // 2) Pipeline startet nach Eingang
    later(function () { runStation(0); }, 90 * zeilen.length + 600);
  }

  function runStation(i) {
    var sz = S[aktiv];
    var stationen = document.querySelectorAll("#kf-pipe .pl-station");
    if (i >= sz.pipeline.length) { zeigeErgebnis(); return; }

    var st = stationen[i];
    var p = sz.pipeline[i];
    st.classList.add("active");

    // kurze „Denkzeit", dann Ausgabe tippen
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
        if (p.flag) markiereKonflikt();
        st.classList.remove("active");
        st.classList.add("done");
        later(function () { runStation(i + 1); }, STEP_PAUSE);
      });
    }, 700);
  }

  function typeText(el, text, done) {
    var i = 0;
    (function tick() {
      el.textContent = text.slice(0, i);
      if (i++ <= text.length) { timeouts.push(setTimeout(tick, TYPE_MS)); }
      else done();
    })();
  }

  function markiereKonflikt() {
    root.querySelectorAll(".ed-line.k").forEach(function (el) { el.classList.add("flagged"); });
    var box = document.getElementById("kf-konflikt");
    box.textContent = S[aktiv].konflikt;
    box.classList.add("show");
  }

  function zeigeErgebnis() {
    var e = S[aktiv].ergebnis;
    var out = document.getElementById("kf-result");
    var auto = e.status === "auto";

    var html =
      '<div class="res-head ' + (auto ? "auto" : "esk") + '">' +
        '<span class="res-icon">' + (auto ? "✔" : "⚠") + "</span>" + e.titel +
      "</div>" +
      '<dl>' + e.zeilen.map(function (z) {
        return '<div class="res-row"><dt>' + z[0] + "</dt><dd>" + z[1] + "</dd></div>";
      }).join("") + "</dl>";

    if (!auto && e.vorlage) {
      html +=
        '<div class="res-vorlage">' +
          '<div class="rv-title">Entscheidungsvorlage für Sachbearbeiter:in</div>' +
          '<div class="rv-text">' + e.vorlage.text + "</div>" +
          '<div class="rv-actions">' +
            '<button class="btn btn-primary" id="rv-ok">Vorschlag bestätigen</button>' +
            '<button class="btn" id="rv-nein">Anders entscheiden</button>' +
          "</div>" +
          '<div class="res-loop-hint">Human-in-the-loop: Die Entscheidung bleibt beim Menschen — die KI hat vorbereitet.</div>' +
        "</div>";
    }

    out.innerHTML = html;
    laufend = false;

    if (!auto && e.vorlage) {
      document.getElementById("rv-ok").addEventListener("click", function () {
        bestaetigt(e.vorlage.bestaetigt);
      });
      document.getElementById("rv-nein").addEventListener("click", function () {
        bestaetigt("Abweichende Entscheidung erfasst — Begründung wird dokumentiert und fließt als Feedback in das Modell-Monitoring ein.");
      });
    }
  }

  function bestaetigt(text) {
    var v = root.querySelector(".res-vorlage");
    var done = document.createElement("div");
    done.className = "res-confirmed";
    done.textContent = "✔ " + text;
    v.querySelector(".rv-actions").remove();
    v.appendChild(done);
  }

  build();
})();
