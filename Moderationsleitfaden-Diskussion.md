# Moderationsleitfaden: 20-Minuten-Diskussion nach dem Research Talk

> Arbeits- und Lernunterlage. Grundlage: [Projektbeschreibung.md](Projektbeschreibung.md),
> [loesungskonzept-praesentation-demo-app.md](loesungskonzept-praesentation-demo-app.md) (Diskussionsmodul + Angriffsflächen),
> [stadtwerke-probleme-analyse.md](stadtwerke-probleme-analyse.md) (Zahlen/Quellen).
> Alle Zahlen stammen ausschließlich aus der Analyse; Quelle jeweils in Klammern.

---

## 1. Ziel & Haltung: Die Moderation ist Teil der Prüfung

Die Kommission bewertet in diesen 20 Minuten nicht (nur) den Inhalt, sondern **wie** moderiert wird. Eine gelungene Moderation signalisiert genau die Fähigkeiten, die eine Forschungsstelle verlangt:

| Signal | Verhalten, das es erzeugt |
|---|---|
| **Souveränität** | Kritik nicht abwehren, sondern aufnehmen, einordnen, weiterreichen: „Interessanter Punkt — wie sehen das die anderen?" |
| **Zuhören** | Beiträge paraphrasieren, bevor man antwortet. Namen/Rollen aufgreifen, wenn bekannt. |
| **Wissenschaftliche Diskursfähigkeit** | Zwischen Behauptung, Beleg und offener Forschungsfrage unterscheiden — und offene Fragen als solche benennen. |
| **Führung ohne Dominanz** | Struktur vorgeben (Thesen, Zeit), aber inhaltlich das Publikum arbeiten lassen. Der Moderator gewinnt nicht die Debatte — er ermöglicht sie. |
| **Selbstsicherheit unter Angriff** | Angriffe auf die Vision oder Person ruhig in Sachfragen übersetzen. |

**Merksatz:** *Jeder kritische Einwand ist ein Geschenk — er beweist, dass die Thesen tragen, und gibt mir die Bühne, vorbereitete Antworten und offene Forschungsfragen zu zeigen.*

**Grundhaltung in einem Satz:** Ich verteidige keine fertige Wahrheit, ich eröffne ein Forschungsprogramm — Dissens ist Rohstoff, nicht Störung.

---

## 2. Eröffnung (wörtlich vorbereitet — eine Variante wählen, die anderen als Reserve)

**Variante A — Einstieg über die stärkste These (empfohlen):**
> „Vielen Dank für Ihre Aufmerksamkeit. Wir haben jetzt 20 Minuten für die Diskussion, und ich möchte sie bewusst kontrovers eröffnen. Ich habe im Vortrag vier Thesen vorbereitet — beginnen wir mit der provokantesten: *‚Ein Stadtwerk ohne Sachbearbeiter ist 2035 Realität.'* Wer im Raum hält das für ausgeschlossen — und warum?"

**Variante B — Einstieg über eine Zahl:**
> „Bevor wir diskutieren, eine einzige Zahl als Ausgangspunkt: 487.000 — so viele Stellen waren 2024 in Deutschland rechnerisch nicht besetzbar, und die Energiewirtschaft ist die am stärksten betroffene Branche. Meine These lautet: KI im Stadtwerk ist deshalb keine Kostenoptimierung, sondern Kapazitätskompensation. Wer möchte dem widersprechen?"
> *(Quelle für den eigenen Kopf: KOFA/IW Köln 2024; 92 % Besetzungsschwierigkeiten: ManpowerGroup via ZfK 2025)*

**Variante C — Einstieg über die eigene Angriffsfläche (mutig, zeigt Selbstreflexion):**
> „Ich möchte die Diskussion mit dem Punkt eröffnen, an dem meine eigene Argumentation am verwundbarsten ist: Ich habe für souveräne KI auf lokaler Hardware plädiert — aber diese Hardware kommt aus den USA. Ist ‚Souveränität auf US-Hardware' Selbstbetrug oder ein pragmatischer Zwischenschritt? Ich bin ehrlich gespannt auf Ihre Sicht."

**Nach der Eröffnung sofort:** Blickkontakt in den Raum, 5 Sekunden Stille aushalten, ggf. eine Person direkt ansprechen („Herr/Frau …, Sie haben vorhin genickt/den Kopf geschüttelt — mögen Sie anfangen?").

---

## 3. Die vier vorbereiteten Thesen (aus dem Lösungskonzept, Diskussionsmodul)

### These 1: „Ein Stadtwerk ohne Sachbearbeiter ist 2035 Realität."

| | |
|---|---|
| **Erwartbares Pro** | Fachkräftemangel lässt keine Wahl; Marktkommunikation ist hochstandardisiert (EDIFACT/GPKE) und damit voll automatisierbar; „Lights-out Finance" existiert bereits als Referenz in anderen Branchen. |
| **Erwartbares Contra** | Regulatorik (EU AI Act, KRITIS) verlangt menschliche Aufsicht; Ausnahme-/Härtefälle (Sperrungen, Sozialfälle) brauchen Menschen; politische/kommunale Akzeptanz fehlt; 2035 ist unrealistisch angesichts des heutigen Digitalisierungsrückstands. |
| **Zahlen-Anker** | **487.029** rechnerisch unbesetzbare Stellen bundesweit 2024 (KOFA/IW Köln); **92 %** der Energiewirtschaftsunternehmen mit Besetzungsschwierigkeiten — Spitzenwert aller Branchen (ManpowerGroup via ZfK, 2025). |

**Nachfrage-Impulse des Moderators:**
1. „Wenn nicht 2035 — wann? Und was genau ist der limitierende Faktor: Technik, Recht oder Akzeptanz?"
2. „Gilt Ihr Einwand für alle Prozesse — oder würden Sie bei der Marktkommunikation, wo Millionen standardisierter Nachrichten laufen, eine Ausnahme machen?"
3. „Ist ‚ohne Sachbearbeiter' vielleicht die falsche Frage — und die richtige: Welche Stufe meines L0–L5-Modells ist 2035 für welchen Prozess erreichbar?" *(führt elegant zum eigenen Referenzmodell zurück)*

### These 2: „Chinesische Modelle in KRITIS-Infrastruktur — verantwortbar?"

| | |
|---|---|
| **Erwartbares Pro** | Open-Weight-Modelle (Qwen, Hunyuan) laufen lokal — kein Datenabfluss nach China; kosteneffizient; Gewichte sind inspizier- und testbar; Alternative zu US-Vendor-Lock-in. |
| **Erwartbares Contra** | Trainingsdaten und mögliche Bias/Backdoors intransparent; geopolitisches Risiko; Signalwirkung („kritische Infrastruktur auf chinesischer Technologie"); BSI-/Beschaffungsrichtlinien. |
| **Zahlen-Anker** | NIS2 betrifft rund **30.000 Unternehmen** in Deutschland, nur **17 %** hatten ausreichende Maßnahmen umgesetzt (OpenKRITIS) — Sicherheits-Governance ist ohnehin die Baustelle, unabhängig von der Modellherkunft. |

**Nachfrage-Impulse:**
1. „Worin genau liegt das Risiko: im Modell selbst — oder im Betriebsmodell? Ein lokal betriebenes Open-Weight-Modell sendet keine Daten. Was bleibt dann als Restrisiko?"
2. „Wie viel Sicherheit gewinnen wir durch europäische Alternativen wie Mistral oder Teuken — und was kostet uns dieser Aufpreis an Leistung? Genau das ist meine Benchmarking-Frage in WS3."
3. „Wer sollte diese Abwägung treffen: das einzelne Stadtwerk, das BSI, der Gesetzgeber?"

### These 3: „Souveränität auf US-Hardware — Selbstbetrug oder pragmatischer Zwischenschritt?"

*(Besetzt die Angriffsfläche der Appliance-Idee proaktiv — diese These bewusst selbst aufdecken, bevor sie als Angriff kommt.)*

| | |
|---|---|
| **Erwartbares Pro (pragmatischer Zwischenschritt)** | Hardware-Besitz ≠ Cloud-Abhängigkeit: kein Datenabfluss, kein laufender Vertrag, Betrieb auch bei Vertragsende; Souveränität ist ein Spektrum, kein Binärzustand. |
| **Erwartbares Contra (Selbstbetrug)** | Chip-Ebene bleibt abhängig (Export-Kontrollen, Firmware); echte Souveränität bräuchte europäische Chips; „souverän" wird zum Marketing-Begriff entwertet. |
| **Zahlen-Anker** | Das Cloud-vs.-On-Premise-Dilemma ist branchenweit real: Energieversorger müssen zwischen Public-, Private- und Sovereign-Cloud-Modellen abwägen, was Migrationsprojekte verlangsamt — „Sovereign BizTech" gilt als zentrale Marktanforderung 2025/26 (Sopra Steria). |

**Nachfrage-Impulse:**
1. „Welche Souveränitäts-Ebene ist für ein Stadtwerk entscheidend: Daten, Betrieb, Modellgewichte oder Silizium? Und welche davon können wir heute realistisch kontrollieren?"
2. „Wenn wir auf europäische Chips warten — was ist der Preis des Wartens, gemessen am Handlungsdruck der Branche?"
3. „Ist die ehrlichere Formulierung vielleicht ‚Datensouveränität jetzt, Technologiesouveränität als EU-Agenda'?"

### These 4: „KI im Stadtwerk ist keine Kostenoptimierung, sondern Kapazitätskompensation."

| | |
|---|---|
| **Erwartbares Pro** | Stellen sind nicht besetzbar — es gibt niemanden mehr, den man „wegrationalisieren" könnte; Bürokratielast wächst schneller als Personal; ohne KI bleibt Arbeit schlicht liegen (Netzanschluss-Rückstau als Beleg). |
| **Erwartbares Contra** | Das ist ein Euphemismus — am Ende werden doch Stellen abgebaut; Geschäftsführungen werden KI sehr wohl als Kostenhebel verkaufen; Kapazität und Kosten sind ökonomisch zwei Seiten derselben Medaille. |
| **Zahlen-Anker** | **8,2 Mrd. €** jährlicher Bürokratie-Erfüllungsaufwand der Energiewirtschaft; **86 %** der Stadtwerke bewerten die Regulatorik als (sehr) negativ (EY/BDEW Stadtwerkestudie 2025). Dazu: **720 GW** kumulierte Netzanschlussanfragen für Großspeicher bei den ÜNB mit Wartezeiten von mindestens fünf Jahren (BDEW-Auswertung via Logic Energy; pv magazine, 2025) — Arbeit, die heute niemand abarbeiten kann. |

**Nachfrage-Impulse:**
1. „Nur 48 % der Stadtwerke hatten 2024 ein gutes Geschäftsjahr — historischer Tiefstand seit 2005 (EY/BDEW 2025). Ändert wirtschaftlicher Druck die Antwort auf diese These?"
2. „Angenommen, die These stimmt — was folgt daraus für die Workforce-Transformation? Umschulung statt Abbau? Wer gestaltet das?" *(Brücke zu WS4)*
3. „Ist die Unterscheidung Kosten vs. Kapazität für die Belegschaft und den Personalrat relevant — oder nur Rhetorik?"

**Praktischer Hinweis:** In 20 Minuten sind realistisch **2, maximal 3 Thesen** vertieft behandelbar. These 1 oder 4 als Opener (breit anschlussfähig), These 2 oder 3 als kontroverser zweiter Block. Die nicht behandelten Thesen im Abschluss als „offene Forschungsfragen" erwähnen — das wirkt souverän statt unvollständig.

---

## 4. Moderationstechniken für kritische Situationen (mit wörtlichen Beispielsätzen)

| Situation | Technik | Wörtlicher Beispielsatz |
|---|---|---|
| **Schweigen im Raum** | Stille 5–7 Sek. aushalten, dann Frage verkleinern oder polarisieren; notfalls Selbstauskunft anbieten | „Ich mache es einfacher: Handzeichen genügt — wer hält 2035 für realistisch? … Und wer nicht? … Frau/Herr X, Sie haben gezögert — was macht Sie unsicher?" |
| **Vielredner** | Beitrag wertschätzend verdichten, dann aktiv weitergeben; Blickkontakt vom Redner lösen | „Das ist ein starker Punkt — ich fasse ihn als Governance-Frage zusammen. Damit wir mehrere Perspektiven hören: Wie sieht das jemand aus der Praxis / von der anderen Seite des Raums?" |
| **Fundamentalkritik an der Vision** („Das ist alles Hype, in 5 Jahren redet niemand mehr davon") | Nicht verteidigen — die Kritik als Prüfkriterium reframen und ins Forschungsprogramm einbauen | „Genau diese Skepsis ist der Grund, warum ich das als Forschungsprogramm anlege und nicht als Rollout-Plan: Welcher Nutzen bleibt übrig, wenn der Hype abzieht? Das ist eine empirische Frage — und mein Living Lab ist das Instrument, sie zu beantworten. Was wäre für Sie der Beleg, der Sie umstimmen würde?" |
| **Detail-Fachfrage, die den Rahmen sprengt** (z. B. EDIFACT-Segmentstruktur, GPU-Konfiguration) | Kompetenz kurz zeigen, dann bewusst parken („Parkplatz-Technik"), Angebot fürs Nachgespräch | „Kurze Antwort: [1 Satz]. Die lange Antwort würde jetzt den Rahmen sprengen — ich nehme die Frage gern mit ins Fachgespräch bzw. in die Pause, dazu habe ich auch Material dabei. Zurück zur Grundsatzfrage: …" |
| **Direkter Angriff auf die eigene Person/Eignung** („Sie haben das doch nie in einem echten Stadtwerk verantwortet") | Ruhig bleiben, den validen Kern anerkennen, in die eigene Rollendefinition drehen — nie rechtfertigend aufzählen | „Das ist eine faire Frage. Sie beschreibt genau die Rolle, die ich anstrebe: nicht der erfahrenste Praktiker im Raum zu sein, sondern die Brücke — Artefakte bauen, mit Partner-Stadtwerken evaluieren, Wissen zurückspielen. Die Demo, die Sie gesehen haben, ist mein Arbeitsnachweis für diese Arbeitsweise. Und für alles Weitere ist das Living Lab ja genau die Konstruktion, die Praxiserfahrung systematisch einbindet." |

**Universalwerkzeuge (immer verfügbar):**
- **Paraphrase:** „Wenn ich Sie richtig verstehe, sagen Sie …" (kauft Denkzeit, zeigt Zuhören).
- **Weiterreichen:** „Wie sehen das die anderen?" (Moderator muss nicht jede Frage selbst beantworten).
- **Einordnen:** „Das berührt Workstream 4 / die Governance-Frage …" (zeigt, dass die Landkarte trägt).
- **Ehrlichkeit:** „Dazu gibt es meines Wissens noch keine belastbaren Zahlen — das ist eine der Wissenslücken, die das Programm schließen soll." (Stärke, keine Schwäche).

---

## 5. Zeitdramaturgie der 20 Minuten

| Zeit | Phase | Inhalt & Ziel |
|---|---|---|
| **0:00–1:30** | Eröffnung | Dank, Rahmen setzen („20 Minuten, ich habe Thesen vorbereitet, Ihre Themen haben Vorrang"), erste These aufdecken (App-Thesenkarte). |
| **1:30–7:30** | Block 1 | Erste These (Empfehlung: These 1 oder 4 — breit anschlussfähig). 2–3 Wortmeldungen, Nachfrage-Impulse, Zahlen-Anker setzen. |
| **7:30–13:00** | Block 2 | Kontroverse These (2 oder 3 — Souveränität). Bewusst Gegenpositionen einholen: „Wer sieht das anders?" |
| **13:00–17:00** | Offene Runde | Publikumsthemen, die sich angestaut haben; ggf. dritte These nur anreißen. Hier passieren die unvorbereiteten Fragen → Notfall-Karte (Abschnitt 7). |
| **17:00–19:00** | Zuspitzung | Meta-Frage an den Raum: „Was müsste wahr sein, damit das autonome Stadtwerk 2035 Realität ist — und was davon kann Forschung klären?" Bündelt die Diskussion auf das Forschungsprogramm. |
| **19:00–20:00** | Abschluss | Zusammenfassung in 3 Punkten + Dank + Übergabe (Abschnitt 6). |

**Flexibilitätsregeln:**
- Läuft Block 1 heiß, Block 2 kürzen — nie die Zuspitzung und den Abschluss opfern.
- Bei zäher Diskussion: früher in die offene Runde, direkter adressieren, Handzeichen-Votum als Aktivator.
- Uhr sichtbar platzieren (Presenter-View der App zeigt die Zeit); bei 17:00 innerlich „Landeklappen setzen".

---

## 6. Abschluss (wörtlich vorbereitet)

**Variante A — Zusammenfassung entlang der Kontroversen:**
> „Ich fasse zusammen, was ich aus dieser Diskussion mitnehme: Erstens — die Frage ist nicht ob, sondern auf welcher Autonomiestufe und in welchem Prozess; genau dafür braucht es das Referenzmodell. Zweitens — Souveränität ist kein Zustand, sondern eine Abwägung, die wir messbar machen müssen; das ist die Benchmarking-Agenda. Drittens — der eigentliche Engpass ist nicht die Technik, sondern Governance und Menschen; deshalb ist das ein eigener Workstream. Herzlichen Dank für die kritischen Punkte — mehrere davon nehme ich als konkrete Schärfung ins Forschungsprogramm mit. Damit gebe ich zurück an [Gastgeber/Kommission]."

**Variante B — kürzer, mit offener Frage als Schlusspunkt:**
> „Vielen Dank — Sie haben meine Thesen härter geprüft, als ich es allein gekonnt hätte, und genau das war das Ziel. Die für mich wichtigste offene Frage aus dieser Runde: [eine echte Frage aus der Diskussion wörtlich aufgreifen]. Das ist exakt die Art von Frage, die ich in den nächsten Jahren mit Ihnen beantworten möchte. Ich freue mich auf das weitere Gespräch — und übergebe zurück an [Gastgeber/Kommission]."

**Merksatz:** *Der Abschluss zitiert das Publikum, nicht die eigenen Folien — das beweist Zuhören bis zur letzten Minute.*

---

## 7. Notfall-Karte: Die 5 wahrscheinlichsten kritischen Einwände

*(Nr. 1–3 aus der Angriffsflächen-Tabelle des Lösungskonzepts, Nr. 4–5 ergänzt. Vor dem Termin auswendig können.)*

| # | Einwand | Starke Kurzantwort |
|---|---|---|
| 1 | **„Souveränität auf US-Hardware — das ist doch Widerspruch."** | „Hardware-Besitz ist etwas anderes als Cloud-Abhängigkeit: kein Datenabfluss, kein laufender Vertrag, Weiterbetrieb auch bei Vertragsende. Chip-Souveränität bleibt ein offenes EU-Thema — deshalb habe ich es bewusst als Diskussionsthese aufgenommen statt es zu verstecken." |
| 2 | **„Eine kleine Appliance für 4–10 Nutzer gegen Millionen EDIFACT-Nachrichten — das skaliert nie."** | „Richtig — und das behaupte ich auch nicht. Die Appliance ist Pilot- und Living-Lab-Gerät und eine Lösung für kleine Stadtwerke mit interaktiver Nutzung. Hochvolumige L4/L5-Autonomie skaliert über Cluster oder andere Infrastruktur — welche Architektur wofür trägt, ist genau die Forschungsfrage von WS3." |
| 3 | **„Ist das nicht einfach ein NVIDIA-Pitch?"** | „Die Appliance ist ein austauschbares Beispiel einer Geräteklasse. Mein Forschungsgegenstand ist das Betriebs- und Referenzmodell — nicht das Produkt. Sobald es eine europäische Alternative gibt, wird sie Teil des Benchmarks." |
| 4 | **„LLMs halluzinieren — in KRITIS-Prozessen ist das unverantwortlich."** *(eigener Zusatz)* | „Deshalb ist Autonomie bei mir gestuft und nicht binär: Konfidenz-Schwellen, RAG auf das geltende Regelwerk, Eskalation an den Menschen — das haben Sie in der Demo gesehen. Der EU AI Act verlangt für Hochrisiko-KI ohnehin Risikomanagement, Protokollierung und menschliche Aufsicht (Umsetzungsfrist für Hochrisikosysteme: August 2026 — EU-AI-Act-Analyse in meiner Recherche). Das Restrisiko je Autonomiestufe zu quantifizieren ist keine Schwäche des Programms — es ist sein Kern, WS4." |
| 5 | **„Sie rationalisieren Arbeitsplätze weg — das trägt keine Kommune und kein Personalrat mit."** *(eigener Zusatz)* | „Die Ausgangslage ist eine andere: 92 % der Unternehmen der Energiewirtschaft konnten 2024 offene Stellen nicht besetzen — Spitzenwert aller Branchen (ManpowerGroup via ZfK), bundesweit fehlten rechnerisch 487.000 Fachkräfte (KOFA/IW Köln). KI ersetzt hier keine Menschen, sondern unbesetzbare Stellen — Kapazitätskompensation statt Stellenabbau. Und wie die Workforce-Transformation fair gestaltet wird, ist ausdrücklich Forschungsgegenstand in WS4, nicht Kollateralschaden." |

**Letzte Sicherung, wenn gar nichts mehr passt:**
> „Das ist ein Punkt, den ich heute nicht abschließend beantworten kann — und ich halte es für wissenschaftlich redlicher, das zu sagen, als zu improvisieren. Ich nehme ihn mit; gern vertiefen wir das im Anschluss."
