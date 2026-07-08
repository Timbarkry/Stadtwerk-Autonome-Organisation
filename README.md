# Stadtwerk Autonom — KI-gestützte Prozessoptimierung im Stadtwerkesektor

Projekt-Repository zur Vorbereitung eines **Research Talks** inklusive **interaktiver Demo-App**
zum Thema *„KI-Revolution zur Prozessoptimierung im Stadtwerkesektor — vom automatisierten
zum autonomen Stadtwerk"*.

> **Hinweis zur Anonymisierung:** Alle personenbezogenen Klarnamen wurden aus diesem
> Repository entfernt. Verweise auf Personen sind durch neutrale Rollen-/Schwerpunkt-
> beschreibungen ersetzt; wissenschaftliche Methoden werden weiterhin über Titel/Venue
> der Arbeiten belegt.

---

## Überblick

Der rote Faden: Die **KI-Revolution** verschiebt den Stadtwerkesektor von punktueller
**Automatisierung** hin zu echter **Prozess-Autonomie** — bis zum Zielbild eines „autonomen
Stadtwerks" (analog zu „Lights-out Finance"). Das Repository bündelt die inhaltliche
Ausarbeitung (Vision, Forschungsprogramm, Methodik) und einen lauffähigen Demonstrator.

Leitgedanken:
- **Reifegradmodell L0–L5** der Prozessautonomie (vom manuellen Prozess bis „lights-out").
- **Souveräne, lokal betreibbare Modelle** (On-Premise Open-Weight-LLMs) als Antwort auf
  KRITIS/DSGVO/EU AI Act — Daten verlassen das Haus nicht.
- **Design Science Research** als methodische Klammer: Artefakte bauen und evaluieren.

---

## Inhalt des Repositorys

| Datei / Ordner | Inhalt |
|---|---|
| [Projektbeschreibung.md](docs/Projektbeschreibung.md) | Projekt-Steckbrief: Kontext, Ziele, Zielgruppe, Storyline, Deliverables |
| [Rechercheanfrage-Branchenprobleme.md](docs/Rechercheanfrage-Branchenprobleme.md) | Copy-paste-fertige KI-Rechercheanfrage zu den Branchenproblemen |
| [stadtwerke-probleme-analyse.md](docs/stadtwerke-probleme-analyse.md) | Branchen-Problemanalyse mit belegten Zahlen und Quellen |
| [loesungskonzept-praesentation-demo-app.md](docs/loesungskonzept-praesentation-demo-app.md) | Lösungskonzept: Präsentation als interaktives Demo-Artefakt |
| [dgx-spark-agent-plattform-machbarkeit.md](docs/dgx-spark-agent-plattform-machbarkeit.md) | Machbarkeit einer souveränen KI-Appliance (Edge-Betrieb) |
| [Fachgespraech-Vorbereitung.md](docs/Fachgespraech-Vorbereitung.md) | Vorbereitung 2:1-Fachgespräch: WI-Forschungsmethoden, ICIS, Motivation |
| [Moderationsleitfaden-Diskussion.md](docs/Moderationsleitfaden-Diskussion.md) | Leitfaden für die moderierte Diskussion nach dem Vortrag |
| [projektplan.md](docs/projektplan.md) | Projektplan / offene Punkte |
| [app/](app/) | Interaktive Demo-App „Stadtwerk Autonom · Leitstand" (offline-fähig) |

---

## Die Demo-App

Eine **echte, offline-fähige Web-Anwendung** (kein Foliendeck): der Leitstand eines
Stadtwerks, in dem KI-Agenten Marktkommunikations-Klärfälle live verarbeiten. Der
Betriebsmodus-Schieber (L0–L5) wirkt unmittelbar auf die Verarbeitung.

**Starten:** [app/index.html](app/index.html) im Browser öffnen (Chrome/Edge empfohlen,
`F11` für Vollbild). Keine Installation, kein Server, keine Internetverbindung nötig.

Details und empfohlener Demo-Ablauf: [app/README.md](app/README.md).

---

## Status & Weiterarbeit

Offene Punkte und geplante Ausbaustufen sind in [projektplan.md](docs/projektplan.md)
dokumentiert.

---

## Hinweise

- Persönliche Angaben in den Unterlagen sind als `[PLATZHALTER: …]` markiert und vor
  einem Termin auszufüllen.
- Der Ordner `graphify-out/` (generierte Wissensgraph-Artefakte) ist nicht Teil des
  Repositorys und wird bei Bedarf lokal neu erzeugt.
