/* Modul 2 — Klärfall-Agent: gescriptete Szenarien (deterministische Simulation).
   EDIFACT-Segmente sind didaktisch vereinfachte, realitätsnahe UTILMD-Beispiele;
   die Annotationen (note) erscheinen als Tooltip beim Überfahren.
   Typografische Anführungszeichen als „ … “ (eindeutig, ASCII-sicher). */

window.KLAERFALL_SZENARIEN = [
  {
    kurz: "Szenario 1 · Stammdaten",
    titel: "Anmeldung Lieferbeginn — Stammdaten-Inkonsistenz",
    eingang: "Posteingang Netzbetreiber · EDIFACT UTILMD",
    nachricht: [
      { seg: "UNB+UNOC:3+9904843000007:500+9900204000002:500+250619:1042+MK4711'",
        note: "Umschlag: Absender ist der Lieferant (MP-ID 9904…), Empfänger der Netzbetreiber (MP-ID 9900…)." },
      { seg: "UNH+1+UTILMD:D:11A:UN:S1.1'",
        note: "Nachrichtentyp UTILMD — Stammdaten, An- und Abmeldungen in der Marktkommunikation." },
      { seg: "BGM+E01+DOC2506190001'",
        note: "Geschäftsvorfall E01: Anmeldung zum Lieferbeginn (GPKE-Prozess „Lieferbeginn“)." },
      { seg: "DTM+137:202506191042?+00:303'",
        note: "Erstellungszeitpunkt der Nachricht." },
      { seg: "IDE+24+VORGANG0001'",
        note: "Vorgangsnummer des Lieferanten — darauf beziehen sich alle Antworten." },
      { seg: "DTM+92:20250801:102'",
        note: "Gewünschter Lieferbeginn: 01.08.2025." },
      { seg: "LOC+172+DE00014545768S0000000000000003054'",
        note: "Marktlokations-ID (MaLo) — identifiziert die Lieferstelle eindeutig im Netzgebiet.", k: true },
      { seg: "RFF+Z13:11016'",
        note: "Prüfidentifikator: Anmeldung Netznutzung." },
      { seg: "NAD+UD+++Mustermann?, Erika+Hauptstraße 12+Hagen++58095+DE'",
        note: "Anschlussnutzerin und Adresse der Lieferstelle laut Lieferant.", k: true },
      { seg: "UNT+9+1'",
        note: "Ende der Nachricht mit Segmentzähler." }
    ],
    konflikt: "Klärfall: Die MaLo-ID ist im Systembestand mit „Musterweg 12“ verknüpft — die Nachricht nennt „Hauptstraße 12“. Ohne Klärung keine Marktkommunikations-Antwort möglich.",
    pipeline: [
      { name: "Parsen",
        out: "UTILMD D.11A · Vorfall E01 (Anmeldung Lieferbeginn) · 10 Segmente · Syntax valide." },
      { name: "Klassifizieren", flag: true,
        out: "Klärfall erkannt: Stammdaten-Inkonsistenz — MaLo DE…3054 passt nicht zur gemeldeten Adresse (Bestand: „Musterweg 12“, Nachricht: „Hauptstraße 12“)." },
      { name: "Regelwerk (RAG)",
        out: "Identifizierung der Marktlokation: Bei Abweichung ist der Abgleich über Zählernummer und Adressbestand zulässig; bei eindeutiger Zuordnung wird der Vorgang korrigiert bestätigt.",
        src: "Wissensbasis: GPKE-Prozessbeschreibung · Abschnitt „Identifizierung der Marktlokation“" },
      { name: "Lösungsvorschlag", konfidenz: 0.94,
        out: "Für „Hauptstraße 12, 58095 Hagen“ existiert MaLo DE…3055 (Zähler 1EMH0004711). Vorschlag: Anmeldung auf MaLo …3055 beziehen und Zustimmung an den Lieferanten senden." },
      { name: "Entscheidung",
        out: "Konfidenz 94 % ≥ Schwellwert 90 % → Zustimmung automatisch versendet, Vorgang im Audit-Trail dokumentiert (#A-2419)." }
    ],
    ergebnis: {
      status: "auto",
      titel: "Automatisch gelöst",
      zeilen: [
        ["Klärfall-Typ", "Stammdaten-Inkonsistenz"],
        ["Aktion", "Zustimmung versendet (MaLo korrigiert)"],
        ["Durchlaufzeit", "8,4 Sekunden"],
        ["Menschliches Zutun", "keins — Modus L4"],
        ["Audit-Trail", "#A-2419 · vollständig nachvollziehbar"]
      ]
    }
  },

  {
    kurz: "Szenario 2 · LFW24-Konflikt",
    titel: "24-h-Lieferantenwechsel — konkurrierende Anmeldung",
    eingang: "Posteingang Netzbetreiber · EDIFACT UTILMD",
    nachricht: [
      { seg: "UNB+UNOC:3+9911223000005:500+9900204000002:500+250707:2358+MK9313'",
        note: "Umschlag: anderer Lieferant (MP-ID 9911…) an denselben Netzbetreiber — eingegangen 23:58 Uhr." },
      { seg: "UNH+1+UTILMD:D:11A:UN:S1.1'",
        note: "Nachrichtentyp UTILMD." },
      { seg: "BGM+E01+DOC2507072241'",
        note: "Geschäftsvorfall E01: Anmeldung zum Lieferbeginn." },
      { seg: "IDE+24+VORGANG7742'",
        note: "Vorgangsnummer des Lieferanten." },
      { seg: "DTM+92:20250709:102'",
        note: "Gewünschter Lieferbeginn: 09.07. — der 24-Stunden-Lieferantenwechsel (LFW24) macht solche kurzfristigen Termine zum Regelfall.", k: true },
      { seg: "LOC+172+DE00014545768S0000000000000007121'",
        note: "Marktlokations-ID — für genau diese MaLo liegt bereits eine zweite Anmeldung vor.", k: true },
      { seg: "RFF+Z13:11016'",
        note: "Prüfidentifikator: Anmeldung Netznutzung." },
      { seg: "NAD+UD+++Yilmaz?, Deniz+Bergstraße 3+Hagen++58097+DE'",
        note: "Anschlussnutzer:in und Adresse laut anmeldendem Lieferanten." },
      { seg: "UNT+8+1'",
        note: "Ende der Nachricht." }
    ],
    konflikt: "Klärfall: Für MaLo …7121 liegen zwei konkurrierende Anmeldungen unterschiedlicher Lieferanten mit identischem Lieferbeginn vor. Die LFW24-Antwortfrist läuft in 14 Stunden ab.",
    pipeline: [
      { name: "Parsen",
        out: "UTILMD D.11A · Vorfall E01 · 9 Segmente · Syntax valide." },
      { name: "Klassifizieren", flag: true,
        out: "Klärfall erkannt: Konkurrierende Anmeldung — zweiter Lieferant meldet dieselbe MaLo zum selben Termin an (Eingangsdifferenz: 71 Sekunden)." },
      { name: "Regelwerk (RAG)",
        out: "Bei konkurrierenden Anmeldungen entscheidet der dokumentierte Kundenwunsch; die später eingegangene Anmeldung wird nur bei belegbarem Widerspruch abgelehnt.",
        src: "Wissensbasis: Festlegung Lieferantenwechsel · Abschnitt „Konkurrierende Anmeldungen“" },
      { name: "Lösungsvorschlag", konfidenz: 0.58,
        out: "Zeitstempel-Differenz von 71 s ist kein belastbarer Beleg für den Kundenwunsch; Vollmachten liegen keinem Vorgang bei. Vorschlag: frühere Anmeldung bestätigen, spätere ablehnen — Unsicherheit hoch." },
      { name: "Entscheidung",
        out: "Konfidenz 58 % < Schwellwert 90 % → Eskalation an Sachbearbeiter:in. Entscheidungsvorlage mit beiden Vorgängen, Fristen und Empfehlung ist vorbereitet." }
    ],
    ergebnis: {
      status: "eskalation",
      titel: "Eskalation an den Menschen",
      zeilen: [
        ["Klärfall-Typ", "Konkurrierende Anmeldung (LFW24)"],
        ["Konfidenz", "58 % — unter Schwellwert"],
        ["Frist", "Antwort in 14 h fällig"],
        ["Vorarbeit der KI", "Vorgänge konsolidiert, Regelwerk zitiert, Empfehlung formuliert"]
      ],
      vorlage: {
        text: "Empfehlung: Anmeldung VORGANG0001 (früherer Eingang) bestätigen, VORGANG7742 ablehnen. Beide Vorgänge, Zeitstempel und die zitierte Festlegung liegen der Vorlage bei.",
        bestaetigt: "Entscheidung übernommen · Antwort versendet · dokumentiert im Audit-Trail (#A-2420) — der Mensch hat 20 Sekunden gebraucht, nicht 45 Minuten."
      }
    }
  }
];
