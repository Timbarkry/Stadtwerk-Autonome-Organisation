/* Modul 1 — Kennzahl-Kacheln „Der perfekte Sturm" (Prototyp: statisch, Animation folgt) */
(function () {
  var root = document.getElementById("sturm-root");
  if (!root || !window.STURM_KENNZAHLEN) return;

  root.innerHTML = window.STURM_KENNZAHLEN.map(function (k) {
    return (
      '<div class="tile panel">' +
      '<div class="t-label">' + k.label + "</div>" +
      '<div class="t-value">' + k.wert +
      (k.einheit ? '<span class="unit">' + k.einheit + "</span>" : "") +
      "</div>" +
      '<div class="t-source">' + k.quelle + "</div>" +
      "</div>"
    );
  }).join("");
})();
