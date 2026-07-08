# Stadtwerk Autonom · Leitstand — Demo-Applikation

Eine **echte Web-Anwendung** (kein Foliendeck): der Leitstand eines Stadtwerks,
in dem KI-Agenten Marktkommunikations-Klärfälle live verarbeiten. Dient im
Research Talk als Live-Demo — die Folien-Story läuft separat (z. B. PowerPoint).

Komplett offline-fähig: kein Server, keine Installation, keine Internetverbindung.

## Starten

**Doppelklick auf [index.html](index.html)** → öffnet im Browser (Chrome/Edge empfohlen, `F11` Vollbild).

## Was die App kann

| Bereich | Inhalt |
|---|---|
| **Leitstand** | Live-KPIs (Fälle, Automatisierungsquote, Eskalationen, Durchlaufzeit), Aktivitäts-Feed, Zugriff auf die beiden ★ Demo-Fälle |
| **Klärfälle** | Alle Fälle als Tabelle — Klick öffnet das Detail mit Verarbeitungsprotokoll |
| **Eskalationen** | Warteschlange der Fälle unter Konfidenz-Schwellwert — hier entscheidet der Mensch (Vorlage bestätigen / anders entscheiden) |
| **Betriebsmodus** | Reifegradmodell L0–L5 — **wirkt sofort auf die Verarbeitung** (siehe unten) |
| **Audit-Trail** | Lückenloses Protokoll jeder KI- und Mensch-Aktion mit Referenznummern |

## Die Simulation (Kern der Demo)

**„▶ Simulation starten"** (oben rechts): Ab jetzt treffen fortlaufend neue
Klärfälle ein (4 Typen, streuende Konfidenz). Was mit ihnen passiert, hängt vom
**Betriebsmodus** ab:

- **L0–L2:** keine autonome Verarbeitung → der **Rückstau wächst sichtbar** (der heutige Alltag)
- **L3:** KI bereitet alles vor, aber **jede** Entscheidung landet in den Eskalationen
- **L4:** Konfidenz ≥ 90 % → automatisch entschieden; darunter → Eskalation an den Menschen
- **L5:** alles automatisch, unsichere Fälle per Policy — der Mensch prüft nur den Audit-Trail

## Empfohlener Demo-Ablauf im Vortrag (≈ 5–6 Min)

1. **Leitstand** zeigen, Simulation starten — Fälle laufen ein, Quote steigt.
2. ★ **Demo-Fall 1 öffnen** → „Agent starten": EDIFACT trifft ein (Zeilen per Maus
   erklärbar), Pipeline arbeitet sichtbar, Fall wird automatisch gelöst.
3. ★ **Demo-Fall 2** → Konfidenz 58 % → **Eskalation**: Vorlage bestätigen — der
   Human-in-the-loop-Moment („20 Sekunden statt 45 Minuten").
4. **Betriebsmodus** öffnen: auf **L0** stellen → zurück zum Leitstand: der Rückstau
   explodiert. Dann **L4** → das System arbeitet ihn ab. *Das* ist das Reifegradmodell.
5. **Audit-Trail** kurz zeigen: Governance ist eingebaut, nicht behauptet.

## Struktur

```
app/
├─ index.html            App-Shell (Sidebar, Topbar, View-Container)
├─ css/app.css           Kontrollraum-UI (validierte Palette)
├─ js/app.js             Zustand, Simulation, Views, Routing (Vanilla JS)
├─ data/
│  ├─ klaerfall-szenario.js   die 2 ★ Demo-Fälle (EDIFACT + Pipeline im Detail)
│  ├─ faelle-pool.js          Falltypen & Bausteine für die Simulation
│  └─ reifegrad-modell.js     Stufen L0–L5 (Lanes, Aufsichtsmodell, KPIs)
├─ deck-archiv.html      das frühere Foliendeck (archiviert, wird nicht benötigt)
└─ vendor/reveal/        nur noch vom Archiv-Deck genutzt
```

Inhalte anpassen = nur `data/*.js` bearbeiten.

## Noch offen (siehe ../docs/projektplan.md)

- Szenario Netzanschluss-Antrag als dritter ★ Demo-Fall (Schmerzpunkt #2)
- Modul 4: LLM-Replay (vorab mit Anthropic API generierte Antworten, Streaming-Optik)
- Feinschliff: Zahlen-Animationen, Konfidenz-Verteilung als Mini-Chart
