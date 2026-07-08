# Projektplan: Research Talk „Stadtwerk Autonom" — parallele Arbeitsspuren

> Stand: 2026-07-08. Steuerungsdokument für die Fertigstellung von Präsentation,
> Demo-App und Begleitdokumenten. Konzept: [loesungskonzept-praesentation-demo-app.md](loesungskonzept-praesentation-demo-app.md)

## Spur A — Demo-Applikation „Stadtwerk Autonom · Leitstand" (`app/`)

> **Kurswechsel (08.07.2026):** keine Präsentations-App mehr, sondern eine **echte
> Web-Anwendung mit laufender Simulation** (Leitstand mit Posteingang, Eskalationen,
> Betriebsmodus L0–L5, Audit-Trail). Die Folien-Story läuft separat (z. B. PowerPoint).
> Das frühere Deck liegt archiviert unter `app/deck-archiv.html`.

| Schritt | Inhalt | Status |
|---|---|---|
| A1 | App-Shell: Sidebar-Navigation, Topbar, Views, Routing | **fertig (Prototyp)** |
| A2 | Live-Simulation: Fälle treffen fortlaufend ein, Verarbeitung abhängig vom Betriebsmodus, KPIs & Feed | **fertig (Prototyp)** |
| A3 | ★ Demo-Fälle: EDIFACT (UTILMD) annotiert + Agenten-Pipeline Schritt für Schritt (Auto / Eskalation) | **fertig (Prototyp)** |
| A4 | Betriebsmodus-Seite L0–L5 (wirkt real auf Simulation: Rückstau bei L0, Abarbeitung bei L4) | **fertig (Prototyp)** |
| A5 | Eskalations-Queue + Audit-Trail (Human-in-the-loop, Governance sichtbar) | **fertig (Prototyp)** |
| A6 | Dritter ★ Demo-Fall: Netzanschluss-Antrag (Schmerzpunkt #2) | offen |
| A7 | LLM-Replay-Ansicht (vorab mit Anthropic API generierte Antworten, Streaming-Optik) | offen |
| A8 | Feinschliff: visueller Probelauf, Zahlen-Animation, Timing mit Folien-Story | offen |
| A9 | Folien-Story (PowerPoint o. ä.) mit Umschaltpunkten in die App | offen — gehört jetzt zu Spur B |

## Spur B — Vortragsinhalte (Folien Minuten 18–25)

| Schritt | Inhalt | Status |
|---|---|---|
| B1 | Forschungsprogramm ausarbeiten: WS1–WS5 mit je Leitfrage, Methode, erstem Projekt | offen |
| B2 | Living Lab konkretisieren (Partner-Modell, Appliance-Testbed, Förderlinien) | offen |
| B3 | Publikations- & Wirkungsstrategie (ICIS/ECIS/WI/BISE + Praxis-Transfer) | offen |
| B4 | Kernbotschaften-Folie (3 Sätze) | offen |
| **Abhängig von Spur D** | B-Folien brauchen Personalisierung (Rolle, eigene Forschungsfragen) | — |

## Spur C — Begleitdokumente (Deliverables 2 + 3)

| Schritt | Inhalt | Status |
|---|---|---|
| C1 | Moderationsleitfaden für die 20-Min-Diskussion (Eröffnung, Thesen, Moderationstechniken, Notfall-Szenarien) | **Entwurf durch Agent in Arbeit** |
| C2 | Vorbereitungsdokument 2:1-Fachgespräch (DSR/ADR/Fallstudien/Prozess-Mining-Q&A, ICIS-Begründung, kritische Fragen + Antworten) | **Entwurf durch Agent in Arbeit** |
| C3 | Review + Personalisierung beider Dokumente | offen (nach D) |

## Spur D — Personalisierung (Input erforderlich!)

Ohne diese Angaben bleiben Vortrag und Dokumente generisch — Erfolgskriterium
„persönlich & authentisch" ist sonst nicht erfüllbar:

1. **Werdegang:** Studium, Praxiserfahrung, ggf. bisherige Forschung/Publikationen?
2. **Rollenwunsch:** Promotion, PostDoc, Koordination, Praxis-Brücke?
3. **Eigene Forschungsfrage(n):** Welche der vier Beispiel-Fragen aus der
   Projektbeschreibung (6.6) passt am besten — oder eine eigene?
4. **Bezug zur Institution:** Bezüge zum „FUL" / zu laufenden Projekten der Lehrstühle?
5. **Logistik Vortragstag:** Termin? Eigener Laptop + HDMI? Beamer-Auflösung bekannt?

## Reihenfolge / Abhängigkeiten

```
A1–A3 (Prototyp, heute) ──► A4–A8 (App-Ausbau)
C1–C2 (Entwürfe, heute) ──► C3 (Review)  ──┐
D (Nutzer-Input)         ──► B1–B4         ──┴──► Generalprobe (Timing 25 min)
```
