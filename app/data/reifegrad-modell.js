/* Modul 3 — Reifegradmodell der Prozessautonomie L0–L5 (DSR-Referenzmodell).
   lanes: Zuordnung der 5 Prozessstationen zu "M" (Mensch) oder "K" (KI).
   KPI-Werte sind illustrative Modellannahmen — empirische Validierung im Living Lab. */

window.REIFEGRAD = {
  stationen: ["Parsen", "Klassifizieren", "Regelwerk", "Lösungsvorschlag", "Entscheidung"],
  stufen: [
    {
      id: "L0", name: "Manuell",
      lanes: ["M", "M", "M", "M", "M"],
      loop: "Kein KI-Einsatz",
      desc: "Sachbearbeiter:innen lesen, recherchieren und entscheiden jeden Klärfall vollständig von Hand — heute noch der Normalfall.",
      dlzSek: 2700, kosten: 18.6, gov: 1, govWort: "minimal"
    },
    {
      id: "L1", name: "Assistiert",
      lanes: ["K", "M", "M", "M", "M"],
      loop: "Human-in-the-loop",
      desc: "KI bereitet die Nachricht auf und markiert Auffälligkeiten — alle Einschätzungen und Entscheidungen bleiben beim Menschen.",
      dlzSek: 2100, kosten: 14.9, gov: 1, govWort: "gering"
    },
    {
      id: "L2", name: "Teilautomatisiert",
      lanes: ["K", "K", "M", "M", "M"],
      loop: "Human-in-the-loop",
      desc: "KI übernimmt Aufbereitung und Klassifikation des Klärfalls; Regelwerks-Recherche und Entscheidung liegen beim Menschen.",
      dlzSek: 1200, kosten: 8.7, gov: 2, govWort: "moderat"
    },
    {
      id: "L3", name: "Bedingt autonom",
      lanes: ["K", "K", "K", "K", "M"],
      loop: "Human-in-the-loop",
      desc: "KI bearbeitet den Fall Ende-zu-Ende und legt eine begründete Entscheidungsvorlage vor — freigegeben wird ausnahmslos von Menschen.",
      dlzSek: 360, kosten: 2.6, gov: 3, govWort: "hoch"
    },
    {
      id: "L4", name: "Hochautonom",
      lanes: ["K", "K", "K", "K", "K"],
      loop: "Human-on-the-loop",
      desc: "Standardfälle laufen vollautomatisch durch; Menschen überwachen Kennzahlen und übernehmen nur Eskalationen unterhalb des Konfidenz-Schwellwerts.",
      dlzSek: 40, kosten: 0.4, gov: 4, govWort: "sehr hoch"
    },
    {
      id: "L5", name: "Vollautonom",
      lanes: ["K", "K", "K", "K", "K"],
      loop: "Human-out-of-the-loop",
      desc: "Lights-out: Der Prozess führt, überwacht und optimiert sich selbst. Menschen definieren Ziele, Richtlinien und Grenzen — Policy statt Sachbearbeitung.",
      dlzSek: 8, kosten: 0.1, gov: 5, govWort: "maximal"
    }
  ]
};
