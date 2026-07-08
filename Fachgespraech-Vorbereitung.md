# Vorbereitung: 2:1-Fachgespräch (30 Min.)

> Arbeits- und Lernunterlage. Themen: Eignung, Motivation, WI-Forschungsmethoden.
> Grundlage: [Projektbeschreibung.md](Projektbeschreibung.md) (Abschnitte 6.5–6.7),
> [loesungskonzept-praesentation-demo-app.md](loesungskonzept-praesentation-demo-app.md),
> [stadtwerke-probleme-analyse.md](stadtwerke-probleme-analyse.md) (Zahlen mit Quellen).
> Persönliche Angaben sind als [PLATZHALTER: …] markiert — vor dem Termin ausfüllen.

---

## 1. Was die beiden Professoren vermutlich prüfen

*(abgeleitet aus den in der Projektbeschreibung genannten Forschungsschwerpunkten)*

| | **Fokus Prozessmanagement & Process Mining** | **Fokus Design Science Research & BPM** |
|---|---|---|
| **Schwerpunkte** | Prozessmanagement, Prozess-Mining, Controlling/RPA | BPM, Design Science Research, Green IS, Prozesswissenschaft |
| **Vermutliche Prüfrichtung** | Praxis- und Prozesstiefe: Verstehen Sie echte Stadtwerke-Prozesse (Meter-to-Cash, Marktkommunikation, Klärfälle)? Können Sie Prozess-Mining technisch sauber erklären? Wo endet RPA, wo beginnt agentische KI? Wie rechnen Sie den Business Case (Kosten/Fall, Durchlaufzeit, ROI)? | Methodische Rigorosität: Ist Ihre Demo wirklich ein DSR-Artefakt oder nur eine Show? Was ist der Wissensbeitrag (Design Knowledge)? Wie evaluieren Sie? Wie akkumuliert Ihr Programm Wissen über Einzelprojekte hinweg? Anschluss an Green IS und internationale Community (ICIS/ECIS)? |
| **Wahrscheinliche Einstiegsfragen** | „Was unterscheidet Ihren Klärfall-Agenten von klassischem RPA?" · „Welche Event-Log-Daten bräuchten Sie konkret aus einem SAP IS-U?" · „Wie messen Sie den Nutzen — welche KPIs?" | „Ordnen Sie Ihre Demo in den DSR-Prozess nach Peffers ein." · „Was ist Ihr theoretischer Beitrag jenseits des Artefakts?" · „Wo ist die Green-IS-Dimension?" |
| **Meine Anker-Antworten** | Prozess-Hotspots mit Zahlen (Schmerzpunkte #1 und #2 der Analyse); L0–L5-KPIs aus Modul 3 (Durchlaufzeit, Kosten/Fall, Restrisiko); Abgrenzung RPA (regelbasiert, UI-Ebene, deterministisch) vs. Agent (zielorientiert, LLM-gestützt, mit Unsicherheit → braucht Governance) | Demo = situiertes Artefakt (Level 1 nach Gregor & Hevner), Ziel: Design-Prinzipien und Referenzmodell (Level 2); Evaluationsstrategie im Living Lab; „Energie pro bearbeitetem Fall" als Green-IS-Messgröße (WS5); Publikationsstrategie ICIS/ECIS/BISE |

**Merksatz:** *Der prozessorientierte Part prüft, ob ich die Maschine verstehe — der methodenorientierte Part prüft, ob ich Wissenschaft daraus mache. Jede Antwort sollte beide Ebenen bedienen: konkreter Prozess + methodischer Rahmen.*

---

## 2. WI-Forschungsmethoden im Q&A-Format (prüfungsfest, kompakt)

### 2.1 Design Science Research (DSR)

**F: Was ist DSR in zwei Sätzen?**
A: DSR erzeugt wissenschaftliche Erkenntnis durch das **Bauen und Evaluieren von Artefakten** (Konstrukte, Modelle, Methoden, Instanziierungen), die ein relevantes Problem lösen. Der Erkenntnisgewinn liegt nicht im Artefakt allein, sondern im daraus abgeleiteten **Design-Wissen** (Design-Prinzipien, Design-Theorie).

**F: Die Hevner-Guidelines?**
A: Hevner, March, Park und Ram (MIS Quarterly, 2004) — sieben Guidelines: (1) Design as an Artifact, (2) Problem Relevance, (3) Design Evaluation, (4) Research Contributions, (5) Research Rigor, (6) Design as a Search Process, (7) Communication of Research. Ergänzend Hevners **Drei-Zyklen-Sicht** (2007): Relevance Cycle (Umwelt/Anforderungen), Rigor Cycle (Wissensbasis), Design Cycle (Bauen–Evaluieren).

**F: Der DSRM-Prozess nach Peffers?**
A: Peffers, Tuunanen, Rothenberger, Chatterjee (Journal of MIS, 2007) — sechs Aktivitäten: (1) Problemidentifikation & Motivation, (2) Ziele der Lösung definieren, (3) Design & Entwicklung, (4) Demonstration, (5) Evaluation, (6) Kommunikation — mit verschiedenen möglichen Einstiegspunkten (problem-, ziel-, design- oder kundeninitiiert).

**F: Aktuelle Beiträge zur Akkumulation von Design-Wissen in der DSR?**
A: U. a. die Arbeit zur **Akkumulation und Evolution von Design-Wissen** (Winter, Hevner, Maedche u. a., JAIS 2020): DSR soll nicht isolierte Einzelartefakte produzieren, sondern Design-Wissen über Projekte hinweg **aufbauen, einordnen und weiterentwickeln** — Design-Wissen ist kontextgebunden und muss hinsichtlich Übertragbarkeit („projectability"/Fitness) reflektiert werden. Ergänzend die Fallsammlung „Design Science Research. Cases". *Anschluss:* Genau so ist mein Programm gebaut — die Workstreams akkumulieren Wissen zu einem Referenzmodell, statt Einzeldemos zu produzieren.

**F: Wie ordnen Sie Ihren Beitrag ein?**
A: Nach Gregor & Hevner (MISQ, 2013): Beitragstypen sind Invention, **Improvement**, Exaptation, Routine Design — mein Programm ist überwiegend Improvement (neue, bessere Lösungen für bekannte Probleme) mit Exaptation-Anteilen (Übertragung agentischer Architekturen in die Utility-Domäne). Beitragsebenen: Level 1 situiertes Artefakt (die Demo), Level 2 Design-Prinzipien/nascent theory (Referenzmodell L0–L5), perspektivisch Level 3 Design-Theorie.

**F: Wie evaluieren Sie?**
A: Gestuft: künstlich-formativ (Testdaten, Benchmarks) → naturalistisch-summativ (Feldeinsatz im Living Lab mit Partner-Stadtwerken); als Orientierungsrahmen dient FEDS (Framework for Evaluation in Design Science, Venable/Pries-Heje/Baskerville). KPIs: Durchlaufzeit, Kosten pro Fall, Fehler-/Eskalationsquote, Energie pro Fall.

**Einsatz im Programm:** Methodik-Klammer des gesamten Programms; konkret WS2 (agentische Artefakte für Marktkommunikation), WS3 (Benchmarking-Artefakte), Referenzmodell „Autonomes Stadtwerk" (L0–L5) als DSR-Referenzmodell.

### 2.2 Action Design Research (ADR)

**F: Kernidee?**
A: Sein, Henfridsson, Purao, Rossi und Lindgren (MISQ, 2011): Artefakte entstehen nicht im Labor und werden dann „ausgerollt", sondern **in der Organisation, durch Intervention, im Wechselspiel mit den Nutzern**. Vier Phasen: (1) Problem Formulation, (2) **Building, Intervention, and Evaluation (BIE)** als verschränkter Kernzyklus, (3) Reflection and Learning (parallel), (4) Formalization of Learning.

**F: Abgrenzung zu klassischem DSR?**
A: Bei DSR (etwa nach Peffers) sind Bauen und Evaluieren **sequenzielle Schritte**; bei ADR sind sie **untrennbar verschränkt** — Evaluation ist „authentic and concurrent", das Artefakt wird durch die Organisation mitgeformt („reciprocal shaping"), Praktiker sind Mitgestalter, nicht Testpersonen. ADR verbindet damit Design Science mit der Tradition der Action Research.

**F: Wann einsetzen?**
A: Wenn das Artefakt ohne organisationalen Kontext nicht sinnvoll gestaltbar ist — typisch bei soziotechnischen Fragen wie Aufsicht, Vertrauen, Arbeitsteilung Mensch–KI.

**Einsatz im Programm:** WS4 — Gestaltung von Governance-/„Human-on-the-loop"-Mechanismen direkt im Partner-Stadtwerk: Welche Eskalationsschwellen, Dashboards und Eingriffsrechte erzeugen Vertrauen? Das lässt sich nur im Feld, mit den Sachbearbeitern, entwickeln.

### 2.3 Fallstudienforschung (Yin vs. Eisenhardt)

**F: Kernidee?**
A: Empirische Untersuchung eines zeitgenössischen Phänomens **in seinem realen Kontext**, besonders wenn die Grenze zwischen Phänomen und Kontext unscharf ist (Yin). Stärke: Tiefe und Kontextverständnis („Wie?"- und „Warum?"-Fragen); keine statistische, sondern **analytische Generalisierung** auf Theorie.

**F: Yin vs. Eisenhardt — der Unterschied?**
A: **Yin** steht für das eher **deduktive, design-orientierte** Vorgehen: vorab formulierte Propositionen, Fallstudien-Designs (Einzel-/Mehrfach-, holistisch/eingebettet), Replikationslogik, Qualitätskriterien (Konstrukt-, interne, externe Validität, Reliabilität). **Eisenhardt** (Academy of Management Review, 1989) steht für **induktive Theoriebildung aus Fällen**: typischerweise 4–10 Fälle, iteratives Pendeln zwischen Daten und entstehender Theorie, Cross-Case-Analyse, theoretisches Sampling. Kurzformel: Yin prüft und präzisiert Theorie, Eisenhardt baut sie.

**F: Wann einsetzen?**
A: Wenn Phänomene neu, kontextabhängig und schlecht quantifizierbar sind — z. B. warum KI-Einführungen in Stadtwerken gelingen oder scheitern.

**Einsatz im Programm:** WS4 — Mehrfachfallstudie über Partner-Stadtwerke unterschiedlicher Größe: Adoptionsfaktoren, Rolle von Personalrat/Kommune, organisationale Voraussetzungen je Autonomiestufe. Ergebnisse fließen als Anforderungen in die DSR-Artefakte zurück (Relevance Cycle).

### 2.4 Prozess-Mining

**F: Kernidee?**
A: Van der Aalst: Analyse realer Prozessabläufe aus **Event-Logs** der IT-Systeme (Minimum je Event: Fall-ID, Aktivität, Zeitstempel). Drei Typen: **Discovery** (Ist-Modell aus dem Log ableiten), **Conformance Checking** (Log gegen Soll-Modell prüfen → Abweichungen), **Enhancement** (Modell mit Log-Daten anreichern/erweitern, z. B. Durchlaufzeiten, Engpässe). Grundlagendokument der Community ist das Process Mining Manifesto der IEEE Task Force.

**F: Wann einsetzen?**
A: Wenn Prozesse in Systemen digital protokolliert werden und das tatsächliche Verhalten vom dokumentierten abweichen könnte — vor jeder Automatisierung: erst verstehen, dann automatisieren.

**Einsatz im Programm:** WS1 ist der empirische Unterbau des Programms: Discovery auf Marktkommunikations- und Klärfallprozessen (SAP IS-U/EDM-Logs), Conformance gegen die GPKE-Soll-Prozesse, Enhancement zur Identifikation der Automatisierungskandidaten. Zusätzlich als **Evaluationsinstrument**: Vorher-nachher-Vergleich der Prozess-KPIs nach Agenten-Einführung. Direkter Anschluss an den Prozess-Mining-Schwerpunkt des Lehrstuhls.

### 2.5 Quantitativ-empirische Methoden

**F: Survey-Forschung in zwei Sätzen?**
A: Standardisierte Befragung größerer Stichproben zur Messung theoretischer Konstrukte und zum Test von Hypothesen; Qualität steht und fällt mit Konstruktvalidität, Reliabilität der Messmodelle und Stichprobenqualität. Einsatz: Verbreitungs- und Akzeptanzfragen über viele Organisationen hinweg.

**F: Experiment?**
A: Kontrollierte Variation einer unabhängigen Variable mit randomisierter Zuordnung — der Königsweg für **Kausalaussagen**; im Feld als Feldexperiment mit realen Nutzern und Prozessen.

**F: PLS-SEM in einem Satz?**
A: Varianzbasierte Strukturgleichungsmodellierung, die komplexe Modelle mit latenten Konstrukten auch bei kleineren Stichproben schätzt und sich besonders für prädiktions- und explorationsorientierte Forschung eignet.

**Einsatz im Programm:** WS3 — Benchmarking als **Design-Experiment**: souveräne Open-Weight-Modelle vs. Frontier-Modelle je Utility-Prozess (Qualität, Kosten, Latenz, Energie pro Fall); WS4 — Survey unter Stadtwerken zu KI-Reifegrad und Adoptionsfaktoren (schließt eine dokumentierte Wissenslücke der eigenen Recherche: belastbare Reifegrad-Zahlen nach Stadtwerksgröße fehlen bislang); Feldexperimente im Living Lab (z. B. Wirkung verschiedener Eskalationsschwellen auf Vertrauen und Bearbeitungsqualität).

### 2.6 Qualitative Methoden

**F: Experteninterviews?**
A: Leitfadengestützte, semistrukturierte Interviews mit Wissensträgern; Auswertung regelgeleitet (z. B. inhaltsanalytisch). Einsatz: Anforderungserhebung, Exploration neuer Themenfelder, Interpretation quantitativer Befunde.

**F: Grounded Theory?**
A: Zurückgehend auf Glaser und Strauss: Theorie **entsteht aus den Daten** durch systematisches, iteratives Kodieren (in der Strauss/Corbin-Linie: offen → axial → selektiv), theoretisches Sampling und Fortsetzung bis zur **theoretischen Sättigung**. Einsatz: wenn es zum Phänomen noch keine tragfähige Theorie gibt.

**F: Qualitative Inhaltsanalyse?**
A: Regelgeleitete, kategorienbasierte Auswertung von Textmaterial (nach Mayring), mit deduktiver und/oder induktiver Kategorienbildung — intersubjektiv nachvollziehbar und gut für größere Interviewmengen.

**Einsatz im Programm:** Querschnittsmethoden: Experteninterviews mit Marktkommunikations-Sachbearbeitern und Führungskräften für die Problemformulierung (DSR Relevance Cycle, ADR Phase 1); Inhaltsanalyse der Interviews zu Vertrauen und Kontrollbedürfnis in WS4; Grounded-Theory-Elemente, falls sich zeigt, dass es zur Mensch-Agent-Arbeitsteilung im Back-Office noch keine tragfähigen Konzepte gibt.

### 2.7 Literaturarbeit / Reviews

**F: Was macht ein rigoroses Literature Review aus?**
A: Nach den etablierten WI-Leitlinien zum rigorosen Literature Review („Reconstructing the Giant", ECIS 2009; sowie „Standing on the Shoulders of Giants", CAIS 2015): Der **Suchprozess muss dokumentiert und reproduzierbar** sein — Scope-Definition (z. B. entlang der Taxonomie von Cooper), begründete Datenbank-/Outlet-Auswahl, Schlagwortsuche plus Rückwärts- und Vorwärtssuche, transparente Ein-/Ausschlusskriterien. Klassische Ergänzung: Webster & Watson (MISQ, 2002) — konzeptzentrierte Aufbereitung mittels **Konzeptmatrix** statt autorenzentrierter Nacherzählung.

**F: Wann einsetzen?**
A: Am Anfang jedes Workstreams (Wissensbasis = Rigor Cycle) und als eigenständiger Beitragstyp, wenn ein Feld fragmentiert ist.

**Einsatz im Programm:** Startpublikation des Programms: strukturiertes Review „KI-gestützte Prozessautomatisierung in der Energiewirtschaft" — ordnet das fragmentierte Feld (RPA, Prozess-Mining, GenAI, agentische Systeme) und leitet die Forschungslücken der Workstreams systematisch her. Zugleich Fundament des Referenzmodells. *Bonus im Gespräch: Das Vorgehen nach den einschlägigen WI-Review-Guidelines (ECIS 2009 / CAIS 2015) skizzieren zu können, ist ein starkes Signal.*

---

## 3. Die ICIS-Frage: 60-Sekunden-Antwort (ausformuliert)

> „Für mich sind ICIS und ECIS aus drei Gründen zentral. Erstens **Qualitätssicherung**: Das Review dort ist hart — wer seine Design-Artefakte und Evaluationen durch dieses Feedback bringt, weiß, dass sie tragen. Diese Rückkopplung mit der internationalen Spitzen-Community kann kein nationales Format ersetzen. Zweitens **Anschlussfähigkeit meiner Agenda**: Meine Themen liegen genau auf etablierten Track-Linien — Design Science, BPM und Prozesswissenschaft, KI in Organisationen, Green IS. Ein Referenzmodell ‚Autonomes Stadtwerk', Benchmarks souveräner Modelle und Governance-Mechanismen für autonome Prozesse sind klassische DSR-Beiträge, wie sie dort erwartet werden. Und drittens **Positionierung**: Die Frage, wie kritische Infrastruktur autonom und zugleich souverän betrieben werden kann, wird international verhandelt — Europa hat hier mit KRITIS, AI Act und der Souveränitätsdebatte einen inhaltlichen Vorsprung, den ich sichtbar machen möchte. Mein Ziel ist, das Thema ‚Autonomous Utility' als erkennbare Forschungslinie zu etablieren — mit Konferenzbeiträgen bei ICIS/ECIS als Taktgeber und Journal-Publikationen, etwa in BISE, als Verdichtung. Kurz: Ich will nicht nur teilnehmen, ich will dort eine Agenda setzen."

*(Timing: ca. 55–60 Sekunden bei ruhigem Sprechtempo. Kernstruktur merken: Qualität → Anschluss → Agenda-Setting.)*

---

## 4. Motivation: Gerüst für eine authentische Antwort

**Struktur (Storyline in 4 Schritten, ca. 90 Sekunden):**

1. **Ausgangspunkt (biografischer Haken):**
   „Mein Weg zu diesem Thema begann [PLATZHALTER: prägende Station/Erfahrung — z. B. Studium, Projekt, Werkstudententätigkeit, Berührung mit Energiewirtschaft oder Prozessarbeit — 1–2 Sätze]."

2. **Erkenntnis / Reibungspunkt:**
   „Dabei habe ich erlebt, dass [PLATZHALTER: konkrete selbst erlebte Prozess-Ineffizienz oder Beobachtung, die den Wunsch nach Forschung statt nur Anwendung ausgelöst hat]. Das hat mir gezeigt: Die spannenden Fragen liegen nicht in der Anwendung einzelner Tools, sondern eine Ebene tiefer — wie man solche Systeme **gestaltet, evaluiert und verallgemeinert**."

3. **Warum Forschung, warum jetzt:**
   „Ich will nicht das fünfte Automatisierungsprojekt umsetzen, sondern das Wissen erzeugen, das solchen Projekten fehlt. Der Zeitpunkt ist einmalig: Agentische KI wird gerade reif, während der Stadtwerkesektor unter maximalem Handlungsdruck steht — diese Lücke zwischen Technologiereife und Gestaltungswissen ist genau das Fenster für die Wirtschaftsinformatik. [PLATZHALTER: optional persönlicher Bezug zur Energiewende/zum öffentlichen Sektor als Sinnstifter.]"

4. **Warum hier, warum diese beiden Lehrstühle:**
   „Diese Stelle verbindet genau die zwei Dinge, die mein Programm braucht: die Prozess- und Mining-Tiefe [Anschluss an den Prozess-/Mining-Schwerpunkt] und die DSR-Methodik samt internationaler Community [Anschluss an den DSR-/BPM-Schwerpunkt]. [PLATZHALTER: angestrebtes Rollenprofil — z. B. Promotion mit Ziel X, Koordinationsrolle, Praxis-Brücke — und ggf. 1 Satz zu persönlichen Rahmenbedingungen/regionalem Bezug.]"

**Regeln für die Antwort:**
- Konkret vor abstrakt: eine echte erlebte Situation schlägt jede Floskel.
- Nichts behaupten, was nicht durch den Lebenslauf gedeckt ist.
- Die Demo als Beleg der eigenen Arbeitsweise erwähnen dürfen — aber die Motivation muss von der Person handeln, nicht vom Artefakt.

---

## 5. Die 10 wahrscheinlichsten kritischen Fragen — mit starken Kurzantworten

| # | Frage | Starke Kurzantwort |
|---|---|---|
| 1 | **„Ist das nicht nur Beratung statt Forschung?"** | „Beratung löst das Problem eines Kunden — Forschung erzeugt übertragbares Design-Wissen. Meine Deliverables sind nicht Implementierungen, sondern ein evaluiertes Referenzmodell, Design-Prinzipien und Benchmarks — publizierbar und über den Einzelfall hinaus gültig. Die Praxisnähe ist dabei kein Makel, sondern der Relevance Cycle nach Hevner." |
| 2 | **„Was ist Ihr theoretischer Beitrag?"** | „Auf drei Ebenen nach Gregor & Hevner: kurzfristig situierte Artefakte (Agent, Benchmark), mittelfristig Design-Prinzipien für vertrauenswürdige autonome Prozesse und das Referenzmodell L0–L5, langfristig ein Beitrag zur Theorie der Mensch-KI-Arbeitsteilung in Kernprozessen — wann welche Autonomiestufe soziotechnisch tragfähig ist. Das ist präskriptives Wissen, der originäre Beitragstyp der gestaltungsorientierten WI." |
| 3 | **„Warum sind Sie für eine Forschungslaufbahn geeignet?"** | „Drei Belege: Erstens habe ich für diese Bewerbung selbst ein DSR-Artefakt gebaut und methodisch eingeordnet — das zeigt, dass ich gestaltungsorientiert arbeiten *und* reflektieren kann. Zweitens [PLATZHALTER: akademischer Beleg — Abschlussarbeit, Note, ggf. Publikation/Projekt]. Drittens [PLATZHALTER: persönliche Eigenschaft mit Beleg — z. B. Ausdauer/Selbstorganisation anhand konkreter Erfahrung]. Und ich weiß, worauf ich mich einlasse: Forschung heißt Reviews, Ablehnungen und lange Zyklen — das schreckt mich nicht, das ist der Preis für Tiefe." |
| 4 | **„Wie messen Sie den Erfolg des Forschungsprogramms?"** | „Auf drei Ebenen mit klaren Indikatoren: wissenschaftlich — Publikationen bei ICIS/ECIS/WI und in Journals wie BISE sowie Zitationen des Referenzmodells; praktisch — produktive Artefakte im Living Lab mit messbaren Prozess-KPIs (Durchlaufzeit, Kosten und Energie pro Fall, Eskalationsquote); strukturell — eingeworbene Drittmittel (BMBF, BMWK, EU Horizon, Industrie-Co-Funding) und ein wachsendes Partnernetz. Jeder Workstream bekommt Meilensteine, die diese drei Ebenen bedienen." |
| 5 | **„Was, wenn Partner-Stadtwerke abspringen?"** | „Dreifache Absicherung: Erstens mehrere Partner unterschiedlicher Größe statt Abhängigkeit von einem — das ist zugleich methodisch gewollt (Replikationslogik). Zweitens sinkt die Einstiegshürde durch das Appliance-Konzept: identische, lokale Testbeds ohne Cloud-Freigabeprozesse. Drittens sind Teile des Programms feldunabhängig — Benchmarking (WS3) und das Referenzmodell laufen auch mit synthetischen bzw. öffentlichen Daten weiter. Und der Leidensdruck der Branche ist dokumentiert hoch: 86 % klagen über Regulatorik, nur 48 % hatten ein gutes Geschäftsjahr (EY/BDEW Stadtwerkestudie 2025) — das Interesse an Entlastung ist strukturell, nicht konjunkturell." |
| 6 | **„Ist ‚autonomes Stadtwerk' angesichts EU AI Act und KRITIS nicht naiv?"** | „Nein — die Regulatorik ist bei mir keine Randnotiz, sondern Designparameter: Der AI Act stuft KI in kritischer Infrastruktur als Hochrisiko ein und verlangt u. a. Risikomanagement, Protokollierung und menschliche Aufsicht (Umsetzungsfrist August 2026; Quelle: EU-AI-Act-Analysen in meiner Recherche). Genau deshalb ist mein Modell gestuft (L0–L5) und Governance ein eigener Workstream. Die Forschungsfrage lautet nicht ‚Wie umgehen wir Aufsicht?', sondern ‚Wie gestalten wir sie so, dass Autonomie und Compliance zusammen skalieren?'" |
| 7 | **„Warum sollte ein Stadtwerk sensible Prozessdaten für Ihre Forschung öffnen?"** | „Weil die Daten das Haus nicht verlassen: On-Premise-Betrieb ist das Kernversprechen des Designs — Analyse und Modelle laufen lokal beim Partner. Das Stadtwerk erhält im Gegenzug unmittelbaren Nutzen: Transparenz über eigene Prozesse durch Mining und pilotierte Entlastung im Klärfallmanagement. Das ist der klassische Living-Lab-Tausch: Datenzugang gegen Erkenntnis plus Werkzeug." |
| 8 | **„Ihre Demo ist doch nur simuliert — wo ist die Substanz?"** | „Bewusst und transparent simuliert: deterministisches Replay statt Live-Risiko, echtes annotiertes EDIFACT/UTILMD als Material. Nach DSR-Logik ist das eine frühe Instanziierung zur Demonstration — Peffers' Schritt 4 —, nicht die Evaluation; die folgt naturalistisch im Living Lab. Dass das Artefakt in kurzer Zeit von einer Person mit agentischer KI gebaut wurde, ist selbst ein Datenpunkt für die These des Vortrags." |
| 9 | **„Ist die Stadtwerke-Nische nicht zu klein — wie generalisieren Sie?"** | „Die Nische ist der Forschungsvorteil, nicht die Grenze: hochstandardisierte Prozesse, dokumentierter Leidensdruck, ein regulatorischer Extremfall (KRITIS). Design-Wissen, das hier trägt — Autonomiestufen, Governance-Mechanismen, souveräne Architektur — überträgt sich auf andere regulierte, prozessintensive Domänen: Versicherungen, Banken, öffentliche Verwaltung. Kontextgebundenheit und Übertragbarkeit von Design-Wissen explizit zu machen, ist genau die Linie der JAIS-2020-Arbeit zur Wissensakkumulation in DSR." |
| 10 | **„Was, wenn der KI-Hype dreht und die Technologie die Erwartungen nicht erfüllt?"** | „Dann ist mein Programm eines der wenigen, das belastbar sagen kann, *was übrig bleibt*: Benchmarks und Feldevaluationen liefern Evidenz statt Anekdoten — auch negative Ergebnisse sind publizierbares Wissen. Zwei Drittel des Programms sind zudem hype-robust: Prozess-Mining, Referenzmodellierung und Governance-Forschung behalten ihren Wert bei jeder Technologiegeneration. Und der Problemdruck — 487.000 unbesetzbare Stellen, 8,2 Mrd. € Bürokratielast (KOFA/IW Köln; EY/BDEW 2025) — verschwindet nicht mit dem Hype." |

---

## 6. Eigene Rückfragen an die Professoren (5 Kandidaten)

*(Zeigen Vorbereitung und echtes Interesse; 2–3 stellen, nach Gesprächsverlauf wählen.)*

1. **Living Lab / Partnerzugang:** „Für das Living-Lab-Konzept bin ich auf Partner-Stadtwerke angewiesen — bestehen an Ihren Lehrstühlen bereits Kontakte oder laufende Kooperationen in der Energiewirtschaft, an die ich andocken könnte, oder wäre der Netzaufbau Teil meiner Aufgabe im ersten Jahr?"
2. **Schnittstelle der beiden Lehrstühle:** „Meine Agenda liegt bewusst auf der Schnittstelle Ihrer Schwerpunkte — Prozess-Mining und Controlling einerseits, DSR und BPM andererseits. Wie stellen Sie sich die Zusammenarbeit über die beiden Lehrstühle hinweg konkret vor, und wo wäre meine Stelle organisatorisch verankert?"
3. **Erwartungen im ersten Jahr:** „Woran würden Sie nach zwölf Monaten festmachen, dass die Besetzung ein Erfolg war — eher an einer ersten Publikation, einem stehenden Praxispiloten oder einem eingereichten Förderantrag?"
4. **Promotionsformat und Publikationsstrategie:** „Welche Promotionskultur leben Sie — kumulativ mit Konferenz-/Journalbeiträgen oder Monographie? Und welche Rolle spielen ICIS/ECIS-Einreichungen im ersten und zweiten Jahr realistischerweise?"
5. **Infrastruktur und Drittmittel:** „Für Benchmarking und Living Lab braucht es lokale KI-Infrastruktur. Gibt es dafür bestehende Ausstattung oder Budgets — und wie stark soll ich mich von Anfang an in die Fördermittel-Akquise (BMBF, BMWK, EU Horizon) einbringen?"

---

## Anhang: Zahlen-Spickzettel fürs Fachgespräch

*(alle aus stadtwerke-probleme-analyse.md — nur diese Zahlen verwenden)*

| Zahl | Aussage | Quelle |
|---|---|---|
| 346 Mrd. € | Finanzierungslücke Netzausbau & Wärmewende bis 2045 | PwC/KfW, 2025 |
| 487.029 | rechnerisch unbesetzbare Stellen bundesweit 2024 | KOFA/IW Köln |
| 92 % | Energiewirtschaftsunternehmen mit Besetzungsschwierigkeiten (Spitzenwert aller Branchen) | ManpowerGroup via ZfK, 2025 |
| 8,2 Mrd. €/Jahr | Bürokratie-Erfüllungsaufwand der Energiewirtschaft | EY/BDEW Stadtwerkestudie 2025 |
| 86 % / 97 % | Stadtwerke mit negativem Regulatorik-Urteil / empfinden Berichtspflichten als besonders belastend | EY/BDEW Stadtwerkestudie 2025 |
| 48 % | Stadtwerke mit gutem Geschäftsjahr 2024 — Tiefstand seit 2005 | EY/BDEW Stadtwerkestudie 2025 |
| 720 GW (+400 GW VNB) | kumulierte Netzanschlussanfragen Großspeicher; Wartezeit für Großspeicher mind. 5 Jahre | BDEW via Logic Energy; pv magazine, 2025 |
| 3,1 Mrd. € | Kosten Netzengpassmanagement 2025 | BNetzA via energie & management |
| 30.000 / 17 % | von NIS2 betroffene Unternehmen / Anteil mit ausreichenden Maßnahmen | OpenKRITIS |
| 4,2 Mio. / 245.000 | Menschen in Haushalten mit Energie-Zahlungsverzug / Stromsperrungen 2024 (+20 %) | Destatis via IWW; BNetzA-Monitoring |
| 15,1 % → 20,2 % | Smart-Meter-Quote Pflichteinbaufälle Q1 → Q3 2025 | FfE München; Bittner+Krull |
| 40.000 | Konversationen eines Stadtwerke-Chatbots 2025 (davon >6.000 Zählerstände) | ZfK, 2026 |
