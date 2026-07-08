/* Modul 3 — Reifegrad-Schieberegler L0–L5.
   Dieselben fünf Prozessstationen wie in Modul 2 wandern je Stufe zwischen den
   Schwimmbahnen „Mensch" und „KI"; KPIs und Loop-Badge laufen mit. */
(function () {
  var root = document.getElementById("reifegrad-root");
  if (!root || !window.REIFEGRAD) return;

  var R = window.REIFEGRAD;
  var stufe = 0;
  var animFrame = null;

  function build() {
    root.innerHTML =
      '<div class="rg-levels">' +
        R.stufen.map(function (s, i) {
          return '<button class="rg-level" data-i="' + i + '">' +
            '<div class="l-id">' + s.id + "</div>" +
            '<div class="l-name">' + s.name + "</div>" +
          "</button>";
        }).join("") +
      "</div>" +
      '<div class="rg-desc" id="rg-desc"></div>' +
      '<div class="rg-board">' +
        '<div class="rg-lane mensch"><span class="lane-label"><span class="lane-key"></span>Mensch</span></div>' +
        '<div class="rg-lane ki"><span class="lane-label"><span class="lane-key"></span>KI-Agent</span></div>' +
        '<div class="rg-cols">' +
          R.stationen.map(function (n) {
            return '<div class="rg-col"><div class="rg-chip">' + n + "</div></div>";
          }).join("") +
        "</div>" +
      "</div>" +
      '<div class="rg-bottom">' +
        '<div class="panel rg-badge">' +
          '<span class="b-label">Aufsichtsmodell</span>' +
          '<span class="b-value" id="rg-loop"></span>' +
        "</div>" +
        '<div class="rg-kpis">' +
          '<div class="panel rg-kpi"><div class="t-label">Durchlaufzeit pro Klärfall</div>' +
            '<div class="t-value"><span id="kpi-dlz"></span></div></div>' +
          '<div class="panel rg-kpi"><div class="t-label">Prozesskosten pro Fall</div>' +
            '<div class="t-value"><span id="kpi-kosten"></span><span class="unit">€</span></div></div>' +
          '<div class="panel rg-kpi"><div class="t-label">Anforderung an Governance &amp; Aufsicht</div>' +
            '<div class="meter" id="kpi-gov">' + "<span></span>".repeat(5) + "</div>" +
            '<div class="m-word" id="kpi-gov-wort"></div></div>' +
        "</div>" +
      "</div>" +
      '<div class="rg-foot">KPI-Werte illustrativ (Modellannahmen) — ihre empirische Validierung ist Gegenstand des Living Lab mit Partner-Stadtwerken.</div>';

    root.querySelectorAll(".rg-level").forEach(function (b) {
      b.addEventListener("click", function () { setStufe(parseInt(b.dataset.i, 10)); });
    });

    setStufe(0, true);
  }

  /* Zahlen weich überblenden */
  function animiere(von, nach, dauer, cb) {
    var t0 = performance.now();
    if (animFrame) cancelAnimationFrame(animFrame);
    (function step(t) {
      var p = Math.min(1, (t - t0) / dauer);
      var eased = 1 - Math.pow(1 - p, 3);
      cb(von + (nach - von) * eased);
      if (p < 1) animFrame = requestAnimationFrame(step);
    })(t0);
  }

  function fmtDauer(sek) {
    if (sek >= 60) return Math.round(sek / 60) + " min";
    return Math.round(sek) + " s";
  }

  var letzteDlz = 2700, letzteKosten = 18.6;

  function setStufe(i, sofort) {
    stufe = i;
    var s = R.stufen[i];

    root.querySelectorAll(".rg-level").forEach(function (b, j) {
      b.classList.toggle("active", j === i);
    });

    document.getElementById("rg-desc").innerHTML =
      "<strong>" + s.id + " · " + s.name + ":</strong> " + s.desc;

    root.querySelectorAll(".rg-chip").forEach(function (chip, j) {
      chip.classList.toggle("ki", s.lanes[j] === "K");
    });

    document.getElementById("rg-loop").textContent = s.loop;

    var dlzEl = document.getElementById("kpi-dlz");
    var kostenEl = document.getElementById("kpi-kosten");
    if (sofort) {
      dlzEl.textContent = fmtDauer(s.dlzSek);
      kostenEl.textContent = s.kosten.toFixed(2).replace(".", ",");
    } else {
      var vonD = letzteDlz, vonK = letzteKosten;
      animiere(vonD, s.dlzSek, 600, function (v) { dlzEl.textContent = fmtDauer(v); });
      setTimeout(function () {
        animiere(vonK, s.kosten, 600, function (v) {
          kostenEl.textContent = v.toFixed(2).replace(".", ",");
        });
      }, 0);
    }
    letzteDlz = s.dlzSek;
    letzteKosten = s.kosten;

    var seg = document.querySelectorAll("#kpi-gov span");
    seg.forEach(function (el, j) { el.classList.toggle("on", j < s.gov); });
    document.getElementById("kpi-gov-wort").textContent = s.govWort;
  }

  build();
})();
