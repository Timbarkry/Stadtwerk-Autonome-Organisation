# Lösungskonzept: „Stadtwerk Autonom" — Präsentation als interaktive Demo-App

> Arbeitsdokument. Konsolidiert die Lösungsidee für den Research Talk: eine lokale Web-App,
> die Foliendeck und Live-Demo vereint, inkl. Einordnung der DGX-Spark-Appliance.
> Grundlage: [Projektbeschreibung.md](Projektbeschreibung.md),
> [stadtwerke-probleme-analyse.md](stadtwerke-probleme-analyse.md),
> [dgx-spark-agent-plattform-machbarkeit.md](dgx-spark-agent-plattform-machbarkeit.md)

---

## 1. Kernidee: Die Präsentation ist selbst das Artefakt

Design Science Research heißt „Artefakte bauen und evaluieren". Die Präsentation
redet deshalb nicht nur *über* das autonome Stadtwerk — sie **ist ein lauffähiges
Demonstrator-Artefakt**, das live vor der Kommission arbeitet.

Das ist die direkte Antwort auf die Kritik aus Runde 1 („zu alltäglich, zu wenig visionär"):

- Folien hat jeder. Ein Mini-Stadtwerk, das vor den Augen des Publikums autonom Klärfälle
  löst, hat niemand.
- Der Meta-Punkt für das Fachgespräch: *„Diese Demo ist nach DSR-Verständnis ein erstes
  Artefakt — gebaut in kurzer Zeit von einer Person mit agentischer KI. Genau diese
  Arbeitsweise bringe ich in das Forschungsprogramm ein."* Das positioniert authentisch
  als Artefakt-Architekt:in.

**Form:** Eine einzige lokale Web-App („Stadtwerk Autonom"). Die Folien (reveal.js-Basis,
wie in der Projektbeschreibung Punkt 10 angedacht) tragen die Story; an vier Stellen wird
in ein interaktives Demo-Modul „hineingezoomt". Komplett offline-fähig — kein WLAN-Risiko
im Bewerbungsraum.

---

## 2. Die Demo-Module

### Modul 1 — „Der perfekte Sturm" als Live-Dashboard
*Storyline-Punkt 3 · geringer Aufwand, hoher Substanz-Eindruck*

Animierte Kennzahl-Kacheln mit den belegten Zahlen aus der Analyse, jede Kachel mit Quelle,
anklickbar (auch für die Diskussionsphase):

| Zahl | Aussage |
|---|---|
| 346 Mrd. € | Finanzierungslücke Netzausbau & Wärmewende |
| 487.000 | rechnerisch unbesetzbare Stellen (Fachkräftelücke) |
| 720 GW | kumulierte Netzanschlussanfragen Großspeicher |
| 8,2 Mrd. €/Jahr | Bürokratie-Erfüllungsaufwand der Energiewirtschaft |
| 3,1 Mrd. € | Kosten Netzengpassmanagement 2025 |
| 48 % | Stadtwerke mit gutem Geschäftsjahr 2024 (historischer Tiefstand) |

### Modul 2 — Klärfall-Agent Marktkommunikation (Haupt-Demo)
*Storyline-Punkte 4 + 8 · Schmerzpunkt #1 der Analyse, bewusst gewählt weil hochstandardisiert*

Live-Ablauf, als beobachtbare **Agenten-Pipeline** visualisiert:

1. Fehlerhafte GPKE/UTILMD-Nachricht trifft ein
2. Parsen → Klassifizieren des Klärfalls
3. RAG-Abfrage gegen das Regelwerk (BDEW-Festlegungen)
4. Lösungsvorschlag mit Konfidenzwert
5. Automatische Buchung **oder** Eskalation an den Menschen (je nach Autonomiestufe)

Damit ist der Architektur-Blueprint (On-Prem-LLM + RAG + Agenten + Aufsicht) keine
Boxen-Grafik, sondern beobachtbares Verhalten.

### Modul 3 — Reifegrad-Schieberegler L0–L5 (wissenschaftliches Herzstück)
*Storyline-Punkt 6 · das DSR-Referenzmodell zum Anfassen*

Ein Slider von L0 (manuell) bis L5 (lights-out). Bei jeder Stufe ändert sich dieselbe
Prozessvisualisierung aus Modul 2:

- Wo sitzt der Mensch? (in-the-loop → on-the-loop → out-of-the-loop)
- Was übernimmt die KI, was bleibt beim Sachbearbeiter?
- Mitlaufende KPIs: Durchlaufzeit, Kosten/Fall, Restrisiko

Direkte Überleitung zur eigenen Forschungsfrage: *„Wie sieht ein Reifegrad-/Referenzmodell
‚Autonomes Stadtwerk' aus?"* (DSR-Referenzmodell).

### Modul 4 — Souveränes LLM (simuliert, ehrlich gerahmt)
*Storyline-Punkt 9 · macht das KRITIS/Compliance-Argument erlebbar*

**Entscheidung:** Die Modell-Antworten werden nicht live von einem lokalen Modell erzeugt,
sondern **vorab mit der Anthropic API generiert** und im Vortrag als deterministisches
Replay abgespielt (identische Optik wie ein Live-Lauf: Token-Streaming, Latenz).

**Wichtige Konsequenz für die Inszenierung:** Der geplante Moment *„Ich schalte jetzt das
WLAN aus"* entfällt bzw. ändert sich — er wäre mit einer Cloud-API dahinter unehrlich und
im Bewerbungskontext ein Glaubwürdigkeitsrisiko, falls nachgefragt wird. Stattdessen
transparente Rahmung: *„Sie sehen hier eine Simulation des Ablaufs — im Realbetrieb läuft
an dieser Stelle ein lokales Open-Weight-Modell wie Qwen oder Mistral auf einer souveränen
Appliance im Stadtwerk."* Auf Nachfrage ist das souverän vertretbar: Das Artefakt
demonstriert das *Konzept*, die Modellwahl ist austauschbar — genau das ist die
Benchmarking-Forschungsfrage (WS3).

Brücke zur Appliance (siehe Abschnitt 4): *„Was diese Simulation zeigt, läuft im Stadtwerk
auf einer souveränen KI-Appliance."*

Optional daneben: kleine Benchmark-Ansicht lokal vs. Frontier (Kosten/Latenz/Qualität) als
Ausblick auf die Benchmarking-Forschungsfrage (WS3).

*Upgrade-Pfad:* Sollte später doch ein echtes lokales Modell gewünscht sein (stärkster
Effekt), lässt sich Ollama hinter derselben Schnittstelle nachrüsten — dann wird auch die
WLAN-aus-Inszenierung wieder möglich.

### Diskussionsmodul — Thesen-Karten für die 20-Min-Moderation

Vorbereitete Thesen in der App, die zum Diskussionsstart aufgedeckt werden. Bewusst **ohne**
Live-Voting/QR-Codes (keine WLAN-Abhängigkeit). Kandidaten:

1. *„Ein Stadtwerk ohne Sachbearbeiter ist 2035 Realität."*
2. *„Chinesische Modelle in KRITIS-Infrastruktur — verantwortbar?"*
3. *„Souveränität auf US-Hardware — Selbstbetrug oder pragmatischer Zwischenschritt?"*
   (besetzt die Angriffsfläche der Appliance-Idee proaktiv)
4. *„KI im Stadtwerk ist keine Kostenoptimierung, sondern Kapazitätskompensation."*

---

## 3. Dramaturgie (25 Minuten)

| Zeit | Inhalt | Modus |
|---|---|---|
| 0–3 | Hook + Agenda | Folien |
| 3–7 | Perfekter Sturm | **Modul 1** |
| 7–11 | Prozess-Hotspots → Klärfall live | **Modul 2** |
| 11–15 | Von Automatisierung zu Autonomie | **Modul 3** |
| 15–18 | Souveränität & Compliance (inkl. Appliance-These) | **Modul 4** |
| 18–23 | Forschungsprogramm WS1–5, Living Lab, Publikationsstrategie | Folien |
| 23–25 | Persönliche Rolle + Kernbotschaften | Folien |

Danach: Diskussionsmodul (20 Min. moderiert).

---

## 4. Die DGX-Spark-Appliance: Rolle und Rahmung

### Grundsatzentscheidung

**Nicht als Herzstück der Bewerbung, sondern als Beweisstück in der Umsetzungssektion.**
Das Setup selbst (Docker, SSH-Tunnel, NVIDIA Sync) ist eine Deployment-Story ohne
Forschungsfrage — als Hauptidee würde es die Kritik „zu alltäglich" riskieren und die
Frage provozieren: „Wo ist Ihre Forschung?"

Als greifbarer Beleg ist sie dagegen stark: Sie macht das abstrakteste Argument des
Vortrags physisch — *„eine Box für ~5.000 €, die auf den Schreibtisch passt, 200 Watt
zieht, und deren Daten das Haus nie verlassen; Break-even gegenüber Cloud-GPU-Miete nach
~6 Monaten."*

### Der Reframe: drei Forschungsaufhänger statt IT-Setup

1. **Living-Lab-Infrastruktur (WS3 + Methodik).**
   *„Jedes Partner-Stadtwerk im Living Lab erhält eine identische souveräne Appliance als
   Testbed."* Identische Hardware bei allen Partnern → vergleichbare Feldexperimente.
   Macht das Living Lab konkret und förderfähig (BMBF/BMWK-Hardwarebudgets).

2. **Benchmarking + Green IS (WS3 + WS5, zielt auf den Green-IS-/DSR-Schwerpunkt).**
   Forschungsfrage: *Was leisten Open-Weight-Modelle auf einer 200-Watt-Edge-Appliance pro
   Utility-Prozess — Qualität, Kosten und **Energie pro Fall** — verglichen mit
   Frontier-Cloud?* „Energie pro bearbeitetem Klärfall" als Messgröße verbindet souveräne
   Infrastruktur mit Green IS. Für den Utility-Sektor bislang nicht vermessen → Lücke.

3. **Die Demokratisierungs-These (die visionäre Pointe).**
   Von ~800 Stadtwerken sind die meisten klein: kein Rechenzentrum, kaum IT-Personal,
   Cloud compliance-heikel. These: *„Das Appliance-Modell ist der einzige Weg, wie die
   KI-Revolution auch das 40-Personen-Stadtwerk erreicht — nicht nur die RheinEnergie."*
   Der Spark ist nur der heute verfügbare Beleg, dass die These keine Utopie ist.

### Einbau in Präsentation und App

- **Eine Folie** in Storyline-Punkt 9: Foto der Box, drei Zahlen (Preis, Watt, Break-even),
  Demokratisierungs-These. Keine Architekturdiagramme mit Docker-Layern im Hauptteil.
- **Brücke aus Modul 4**: Laptop-Demo bleibt die Live-Komponente — keine
  Hardware-Abhängigkeit am Vortragstag.
- **Diskussionsthese Nr. 3** (US-Hardware-Souveränität) besetzt die Angriffsfläche selbst.
- **Machbarkeitsdokument als Backup** fürs Fachgespräch (zeigt Umsetzungstiefe auf Nachfrage).

### Bekannte Angriffsflächen — und die vorbereiteten Antworten

| Angriff | Antwort |
|---|---|
| „Souveränität auf US-Hardware?" | Hardware-Besitz ≠ Cloud-Abhängigkeit: kein Datenabfluss, kein laufender Vertrag, Betrieb auch bei Vertragsende. Chip-Souveränität bleibt offenes EU-Thema → bewusst als Diskussionsthese aufgenommen. |
| „4–10 Nutzer vs. Millionen EDIFACT-Nachrichten?" | Appliance = Pilot-/Living-Lab-Gerät und Lösung für kleine Stadtwerke (interaktive Nutzung); L4/L5-Autonomie im Großbetrieb skaliert über Cluster bzw. andere Infrastruktur — genau das ist Gegenstand von WS3. |
| „Ist das nicht nur ein NVIDIA-Pitch?" | Die Appliance ist austauschbares Beispiel einer Geräteklasse; der Forschungsgegenstand ist das Betriebs- und Referenzmodell, nicht das Produkt. |

### Sprachliche Präzision (Fachgespräch-fest)

- **Nicht sagen:** „macht den Aufbau KRITIS-/NIS2-/DSGVO-/AI-Act-konform".
  **Sondern:** „compliance-freundlich": On-Prem erleichtert Datenhoheit und Datenschutz;
  NIS2-Compliance ist ein Organisationsthema, der AI Act klassifiziert nach Risiko, nicht
  nach Betriebsort.
- **Nicht sagen:** die Anbieter-Rolle unter dem AI Act „reduziere Pflichten".
  **Sondern:** Wer Open-Weight-Modelle selbst betreibt und bereitstellt, übernimmt *mehr*
  Verantwortung (Testing, Bias, Dokumentation) — das ist ein Argument *für* die
  Governance-Forschung in WS4, kein Compliance-Rabatt.

---

## 5. Technik & Risikoabsicherung

- **Eine lokale Web-App** (reveal.js + eingebettete Demo-Komponenten), komplett offline-fähig.
- **Agenten-Demos laufen standardmäßig als deterministische Simulation** (gescriptete
  Abläufe mit realistischem Timing) — reproduzierbar, kein Live-Risiko. Nur Modul 4 nutzt
  echtes LLM via Ollama auf localhost.
- **Doppelter Fallback:** jedes Modul mit „Replay"-Modus; für Modul 4 vorab aufgezeichnete
  Antworten, falls das Modell ausfällt.
- **Presenter-View** mit Sprechernotizen (deckt Deliverable 1 „Foliendeck inkl.
  Sprechernotizen" mit ab).

---

## 6. Abgleich mit den Erfolgskriterien der Projektbeschreibung

| Kriterium | Wie erfüllt |
|---|---|
| Visionär & groß gedacht | Zielbild wird *gezeigt*, nicht beschrieben (Module 2–4); Demokratisierungs-These |
| Wissenschaftlich anschlussfähig | Demo = DSR-Artefakt; L0–L5-Slider = Referenzmodell; Benchmarking- & Green-IS-Fragen angelegt |
| Praxisrelevant | Echter GPKE-Klärfall, echte Zahlen, realistischer Umsetzungspfad inkl. Kosten |
| Persönlich & authentisch | Selbst gebautes Artefakt als Beleg der eigenen Arbeitsweise und Rolle |
| Diskussions- & gesprächssicher | Thesenmodul für die Moderation; vorbereitete Antworten auf Angriffsflächen |

---

## 7. Getroffene Entscheidungen (Stand: App-Planung)

1. **Scope:** Vertikaler Durchstich mit **Modul 2 + 3 zuerst** (Klärfall-Agent +
   L0–L5-Slider), Deck-Gerüst drumherum; Module 1 und 4 folgen danach.
2. **Modul 4:** **Simulation** — Antworten vorab mit der Anthropic API generiert, im
   Vortrag als Offline-Replay; ehrliche Rahmung statt WLAN-aus-Inszenierung
   (Details in Abschnitt 2, Modul 4).
3. **Detailtiefe Modul 2:** **Echtes EDIFACT (UTILMD), annotiert** — reale Segmente mit
   verständlichen Overlay-Erklärungen.
4. **Container:** **Alles in einer App** — Folien und Demos in einem Werkzeug, ein
   Presenter-View, ein Fallback-Konzept.
5. **Tech-Stack:** reveal.js + Vanilla-JS-Komponenten (leichtgewichtig, offline-fähig,
   kein Build-Zwang); Anthropic API nur als Entwicklungswerkzeug zur Generierung der
   Demo-Inhalte, nicht als Laufzeit-Abhängigkeit im Vortrag.
