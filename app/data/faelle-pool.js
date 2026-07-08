/* Fall-Pool für die Live-Simulation: Aus diesen Bausteinen erzeugt die
   Simulations-Engine fortlaufend neue Klärfälle mit streuender Konfidenz. */

window.FALL_POOL = {
  namen: [
    "Krüger, Sabine", "Öztürk, Emre", "Brandt, Jonas", "Wagner, Heike",
    "Nowak, Katarzyna", "Schmitz, Peter", "Ricci, Elena", "Hoffmann, Lars",
    "Demir, Aylin", "Fischer, Ute", "Kowalski, Marek", "Berger, Tim"
  ],
  strassen: [
    "Lindenweg 4", "Gartenstraße 27", "Am Hang 3", "Feldstraße 118",
    "Ringstraße 9", "Birkenallee 15", "Schulstraße 41", "Mühlenweg 6",
    "Kirchplatz 2", "Talstraße 88", "Industriestraße 12", "Hüttenweg 30"
  ],
  orte: ["58095 Hagen", "58097 Hagen", "58099 Hagen", "58119 Hagen"],

  typen: [
    {
      name: "Stammdaten-Inkonsistenz (MaLo/Adresse)",
      konf: [0.88, 0.98],
      protokoll: [
        "Nachricht geparst — UTILMD, Vorfall E01, Syntax valide.",
        "Abweichung zwischen MaLo-ID und gemeldeter Adresse erkannt.",
        "Wissensbasis: Abgleich über Zählernummer und Adressbestand zulässig (GPKE).",
        "Eindeutige MaLo im Systembestand ermittelt.",
        "Entscheidung gemäß Konfidenz und Betriebsmodus."
      ],
      autoAktion: "Zustimmung mit korrigierter MaLo versendet",
      vorlage: "Empfehlung: Zuordnung zur ermittelten MaLo bestätigen und Zustimmung an den Lieferanten senden."
    },
    {
      name: "Konkurrierende Anmeldung (LFW24)",
      konf: [0.5, 0.74],
      protokoll: [
        "Nachricht geparst — UTILMD, Vorfall E01, Syntax valide.",
        "Zweite Anmeldung für dieselbe MaLo mit identischem Lieferbeginn erkannt.",
        "Wissensbasis: Dokumentierter Kundenwunsch entscheidet (Festlegung Lieferantenwechsel).",
        "Zeitstempel-Vergleich uneindeutig — Kundenwunsch nicht zweifelsfrei belegbar.",
        "Entscheidung gemäß Konfidenz und Betriebsmodus."
      ],
      autoAktion: "Frühere Anmeldung bestätigt (Policy P-07: Eingangsreihenfolge)",
      vorlage: "Empfehlung: Frühere Anmeldung bestätigen, spätere ablehnen. Beide Vorgänge und Zeitstempel liegen bei."
    },
    {
      name: "Fehlender Zählerstand (MSCONS)",
      konf: [0.8, 0.95],
      protokoll: [
        "Nachricht geparst — MSCONS, Zählerstandsübermittlung erwartet.",
        "Pflichtwert fehlt: kein Zählerstand zum Stichtag übermittelt.",
        "Wissensbasis: Ersatzwertbildung nach Standardlastprofil zulässig (MaBiS).",
        "Ersatzwert aus Vorjahresverbrauch und Profil gebildet.",
        "Entscheidung gemäß Konfidenz und Betriebsmodus."
      ],
      autoAktion: "Ersatzwert gebildet und bestätigt (Kennzeichnung im Datensatz)",
      vorlage: "Empfehlung: Gebildeten Ersatzwert bestätigen; alternativ Ablesung anfordern."
    },
    {
      name: "Unplausibler Verbrauchswert",
      konf: [0.58, 0.9],
      protokoll: [
        "Nachricht geparst — MSCONS, Verbrauchswerte übermittelt.",
        "Plausibilisierung: Wert weicht um mehr als 300 % vom Vorjahresprofil ab.",
        "Wissensbasis: Prüfkatalog Verbrauchsplausibilisierung, Schwellwerte je Profilklasse.",
        "Mögliche Ursachen ermittelt: Zählerwechsel, Zahlendreher, tatsächlicher Mehrverbrauch.",
        "Entscheidung gemäß Konfidenz und Betriebsmodus."
      ],
      autoAktion: "Wert nach Zählerwechsel-Abgleich akzeptiert",
      vorlage: "Empfehlung: Wert zurückweisen und korrigierte Ablesung anfordern (V-Zahlendreher wahrscheinlich)."
    }
  ]
};
