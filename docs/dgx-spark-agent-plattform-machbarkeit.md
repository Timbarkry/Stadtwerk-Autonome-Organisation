# DGX Spark als lokale Multi-PC Agent-Plattform — Technische Machbarkeitsskizze

## Kurzverdikt

**Ja, das ist technisch machbar — und zwar mit fast ausschließlich offiziellen NVIDIA-Bausteinen.** Der DGX Spark ist explizit als Netzwerk-Appliance für einen oder mehrere Client-Rechner konzipiert. Das Muster „Client-PC verbindet sich → einmalige Freigabe → danach steht auf dem PC eine Agent-Plattform bereit, die auf dem Spark rechnet" entspricht dem von NVIDIA vorgesehenen Standard-Workflow mit **NVIDIA Sync + Docker-Container + SSH-Tunneling**.

Was nicht vollautomatisch geht: „PC anschließen und alles installiert sich von selbst ohne jede Konfiguration". Aber es lässt sich mit ~30–60 Minuten Erstinbetriebnahme und einer eigenen Bootstrap-Prozedur so weit vorbereiten, dass die Nutzer-Erfahrung faktisch **"Sync installieren → Spark hinzufügen → Web-UI öffnet sich"** ist.

---

## 1. Was der DGX Spark hardware-seitig mitbringt

Kernaspekte laut [NVIDIA DGX Spark User Guide](https://docs.nvidia.com/dgx/dgx-spark/dgx-spark.pdf):

- **GB10 Grace-Blackwell-Superchip**: 20-Core ARM CPU + Blackwell GPU, 6.144 CUDA Cores, 1 PFLOP FP4 mit Sparsity
- **128 GB Unified Memory** (LPDDR5X, 273 GB/s Bandbreite) — Modelle bis ca. 200 Mrd. Parameter lauffähig (mit Quantisierung)
- **Netzwerk**: 10 GbE (RJ-45) + Wi-Fi 7 + 2× ConnectX-7 QSFP (je 200 GbE) + Bluetooth 5.4
- **Speicher**: 1 TB oder 4 TB NVMe M.2 mit Self-Encryption
- **DGX OS** (Ubuntu-basiertes NVIDIA-Linux), Docker + NVIDIA Container Toolkit vorinstalliert
- Preis: ca. 4.699 USD Einstiegsvariante ([Spheron Analyse](https://www.spheron.network/blog/nvidia-dgx-spark-gpu-cloud-pipeline/))

**Für das Multi-PC-Szenario relevant**: Der Spark ist explizit für **lokalen Betrieb, Netzwerkzugriff und Hybrid-Nutzung** ausgelegt — Zitat aus dem User Guide: „Access your system from another computer on the same network using SSH, NVIDIA Sync, or remote desktop tools. Mix and match access methods".

---

## 2. Der von Ihnen skizzierte Ablauf — validiert

| Ihr Schritt | Technische Realisierung | Belegbarkeit |
|---|---|---|
| **PC mit Daten wird verbunden** | Client-PC im selben LAN (Ethernet/Wi-Fi/direkt via 10 GbE oder ConnectX-7) | Standard-Setup laut User Guide |
| **Zugriff akzeptieren** | Einmaliger SSH-Key-Exchange über NVIDIA Sync (passwordless danach) | [NVIDIA Sync Setup](https://www.youtube.com/watch?v=4ym5OE17IIU) — genau dieses Modell |
| **Plattform wird auf PC verfügbar** | Sync tunnelt Ports des Sparks (z. B. 12000, 8080) auf `localhost` des Clients — Browser zeigt die Agent-Oberfläche | [Open WebUI Playbook DGX Spark](https://build.nvidia.com/spark/open-webui/sync) — „Port 12000 tunneled to the client machine's localhost:12000" |
| **Automatische Installation nach Anschluss** | Sync „auto-detects" Apps auf dem Spark und startet Container per Klick — Custom-Bootstrap-Skripts möglich | [NVIDIA Sync Anwendung](https://www.youtube.com/watch?v=4ym5OE17IIU) |
| **Mehrere PCs anschließen** | Beliebig viele Clients im LAN, jeder installiert Sync, jeder tunnelt eigene Sitzung. Auf dem Spark läuft der Inference-Server (Ollama/vLLM/NIM) einmal und bedient alle. | [Reddit LocalLLM Analyse](https://www.reddit.com/r/LocalLLM/comments/1r0l7nl/gptoss120b_on_nvidia_dgx_spark_cluser_for/) — realistisch 4–10 Nutzer je nach Modell |

Ergebnis: Ihr mentales Modell stimmt zu ~90 %. Die einzige Präzisierung: Die "Agent-Plattform" wird nicht als Windows/macOS-Programm auf dem Client installiert, sondern öffnet sich als **Web-UI im Browser** — für die Endnutzer aber gefühlt identisch.

---

## 3. Referenzarchitektur

### Komponenten-Stack auf dem DGX Spark

```
┌──────────────────────────────────────────────────────┐
│                     DGX Spark (128 GB UMA)           │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │  Layer 4 — Agent Frontend / UI                 │  │
│  │  • Open WebUI (Chat, RAG, Rollen, MCP-Client)  │  │
│  │  • n8n / Flowise (optional, Workflows)         │  │
│  │  → exponiert HTTP auf Port 12000/8080          │  │
│  └────────────────────────────────────────────────┘  │
│                        ↓                             │
│  ┌────────────────────────────────────────────────┐  │
│  │  Layer 3 — Agent-Framework / Tool-Layer        │  │
│  │  • NVIDIA NeMo Agent Toolkit (NAT)             │  │
│  │  • oder LangGraph / CrewAI / PydanticAI        │  │
│  │  • MCP-Server (Filesystem, DB, HTTP, RAG)      │  │
│  └────────────────────────────────────────────────┘  │
│                        ↓                             │
│  ┌────────────────────────────────────────────────┐  │
│  │  Layer 2 — Inference Server (OpenAI-API-komp.) │  │
│  │  • Ollama    → einfach, single-user optimal    │  │
│  │  • vLLM      → Multi-User, PagedAttention      │  │
│  │  • NVIDIA NIM → Enterprise-Serving             │  │
│  └────────────────────────────────────────────────┘  │
│                        ↓                             │
│  ┌────────────────────────────────────────────────┐  │
│  │  Layer 1 — Modelle & Daten                     │  │
│  │  • Modelle: gpt-oss-20b/120b, Llama 3.3,       │  │
│  │             Qwen 2.5, Nemotron, Mistral        │  │
│  │  • Vektorstore: ChromaDB / Qdrant              │  │
│  │  • Konfigs, Prompts, RAG-Indizes               │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  Infrastruktur: DGX OS + Docker + NVIDIA Container  │
│  Toolkit + OpenSSH + NVIDIA Sync-Server-Agent       │
└──────────────────────────────────────────────────────┘
                        ↕  SSH-Tunnel / LAN
┌─────────────┐   ┌─────────────┐   ┌─────────────┐
│  Client-PC  │   │  Client-PC  │   │  Client-PC  │
│  (Sync-App) │   │  (Sync-App) │   │  (Sync-App) │
│  Browser →  │   │  Browser →  │   │  Browser →  │
│  localhost  │   │  localhost  │   │  localhost  │
│  :12000     │   │  :12000     │   │  :12000     │
└─────────────┘   └─────────────┘   └─────────────┘
```

### Datenfluss beim Erstanschluss eines Client-PCs

1. **Physische Verbindung**: Client-PC und Spark im selben Netz (Kabel, WLAN, oder direkt via 10 GbE-Port bei kleinen Setups)
2. **Sync-Installation** auf dem Client (macOS/Windows/Linux, ~5 min)
3. **Discovery**: Sync findet Spark via mDNS (`spark-XXXX.local`) oder manuelle IP
4. **Handshake**: Beim ersten Connect wird ein ED25519-SSH-Key generiert und auf dem Spark autorisiert — hier erfolgt Ihr „Zugriff akzeptieren"-Schritt
5. **App-Autodetect**: Sync erkennt die auf dem Spark installierten Container (Open WebUI, JupyterLab, DGX Dashboard, Custom Apps)
6. **Ein-Klick-Start**: Nutzer klickt „Open WebUI" → Sync startet den Container, öffnet einen SSH-Tunnel und ruft `http://localhost:12000` im Standard-Browser auf
7. **Nutzung**: Ab hier arbeitet der Anwender in einem lokal aussehenden Interface, die Inferenz läuft aber auf dem Spark

Belegt in [Open WebUI Playbook Sync-Variante](https://build.nvidia.com/spark/open-webui/sync) und [DeepWiki DGX Spark Playbooks](https://deepwiki.com/NVIDIA/dgx-spark-playbooks/4.3-ollama-and-open-webui).

---

## 4. Umsetzung „Auto-Installation nach Anschluss"

Sie hatten explizit erwähnt: „bspw. eine Plattform wird auf dem PC verfügbar oder wird nach Anschluss automatisch installiert". Das lässt sich in drei Reifegraden abbilden:

### Reifegrad 1 — Sync-Bordmittel (out of the box)
Sync erkennt vorinstallierte Container auf dem Spark automatisch und stellt sie im Startmenü der App zur Verfügung. Der Nutzer braucht selbst nichts zu installieren, außer Sync.

### Reifegrad 2 — Kuratiertes Onboarding-Paket (empfohlen für Stadtwerke-Rollout)
Ein Bootstrap-Skript auf dem Spark (einmal beim Ersteinrichten):
- pullt alle relevanten Docker-Images (Open WebUI, Ollama/vLLM, MCP-Server, ChromaDB)
- deployt vordefinierte `docker compose`-Stacks
- registriert Custom-Apps als Sync-Custom-Entries
- lädt Basismodelle vor (gpt-oss-20b, Llama 3.3, ein Embedding-Modell)

Der Client-Rollout beschränkt sich dann auf: **Sync-Installer + eine `.syncconfig`-Datei per E-Mail/USB-Stick verteilen**. Doppelklick → alle Apps sind sichtbar.

### Reifegrad 3 — MDM-integrierter Zero-Touch-Rollout
Über Intune/Jamf/Kandji lässt sich Sync silent installieren und mit vorkonfiguriertem Host/Key ausrollen. Für den Endanwender **wirkt** es dann tatsächlich wie „PC ans Firmennetz → Agent-Plattform ist da". Technisch ist es eine im Hintergrund gesteuerte Automatisierung.

---

## 5. Mehrere PCs am selben Spark — was realistisch geht

| Modellgröße | Backend | Realistische parallele Nutzer | Quelle |
|---|---|---|---|
| gpt-oss-20b / Llama 3.3-8B | Ollama | 4–8 aktive Sitzungen | [DGX Spark Community-Test](https://www.reddit.com/r/LocalLLM/comments/1r0l7nl/gptoss120b_on_nvidia_dgx_spark_cluser_for/) |
| gpt-oss-120b (MXFP4) | vLLM | 4–5 pro Spark, mit RAG bis 10 | [LocalLLM-Analyse](https://www.reddit.com/r/LocalLLM/comments/1r0l7nl/gptoss120b_on_nvidia_dgx_spark_cluser_for/) |
| 70B (Llama 3.3) mit 32k Kontext | vLLM | 2–3 | [Spheron-Vergleich](https://www.spheron.network/blog/nvidia-dgx-spark-gpu-cloud-pipeline/) |
| 405B mit Sparsity | vLLM + Ray auf 2× Spark (Cluster) | 1–2 Power-User | [Corti Two-Spark Cluster](https://corti.com/two-sparks-one-cluster-why-stacking-nvidia-dgx-spark-units-unlocks-local-frontier-scale-inference/) |

Wichtige Präzisierung: Der Engpass ist nicht die Anzahl der SSH-Sessions (davon vertragen ARM/Linux Hunderte), sondern der **KV-Cache im Unified Memory** unter Last. Für 5–10 sporadisch nutzende Sachbearbeiter reicht ein Spark. Für eine ganze Abteilung mit Dauerlast braucht es entweder Cluster oder Modelloptimierung (Quantisierung, Auto-Truncation, Queuing).

### Skalierung nach oben — Spark-Cluster

Zwei oder mehr Sparks lassen sich zusammenschalten. Aktuelle Möglichkeiten laut [NVIDIA Sync Cluster Assistant](https://docs.nvidia.com/sync/latest/cluster-assistant.html):

- **2 Sparks direkt** via ConnectX-7 (1 QSFP-DAC-Kabel, 200 GbE, kein Switch) — offiziell validiert
- **3 Sparks im Ring** (3 Kabel, kein Switch)
- **2–4 Sparks am Switch** (QSFP-Switch nötig, 200-GbE-fähig)

Aktueller Community-Konsens ([NVIDIA Developer Forum](https://forums.developer.nvidia.com/t/any-plans-to-add-a-second-connect-x7-port-to-serial-stack-multiple-dgx-spark-clusters/344395)): mit Switch sind auch mehr Nodes möglich, offizielles Support-Statement bleibt aber „up to 2" direkt bzw. bis 4 mit Cluster Assistant. Über vLLM + Ray läuft dann ein OpenAI-kompatibler Endpunkt über den Cluster hinweg — Clients merken davon nichts.

---

## 6. Sicherheit & Regulatorik (kritisch für Stadtwerke)

Das ist der eigentliche Grund, warum diese Architektur für kommunale Versorger besonders attraktiv ist — und wo sie sich vom Cloud-Modell unterscheidet.

### Vorteile im KRITIS/NIS2/DSGVO-Kontext
- **Daten verlassen das lokale Netz nicht**. Modelle, Prompts, Ergebnisse bleiben on-prem.
- **Self-Encrypting NVMe** ab Werk — Datenschutz auf Ruhedaten physisch abgesichert.
- **SSH mit ED25519-Keys** statt Passwörter — moderne Kryptographie standardmäßig.
- **Auditierbar**: Docker-Logs, SSH-Logs, ggf. mit journald/rsyslog an SIEM anbindbar.
- **EU AI Act**: Bei Betrieb von Open-Weight-Modellen (Llama, Mistral, Nemotron) sind Sie **Anbieter eines KI-Systems** — nicht Nachnutzer einer Cloud-KI. Das reduziert bestimmte Melde- und Sorgfaltspflichten, verlagert aber Verantwortung für Bias/Testing zu Ihnen.

### Grenzen und to-dos
- Sync legt SSH-Keys per Default im Nutzerverzeichnis ab — für regulierte Umgebungen empfiehlt sich zentrale Key-Verwaltung (LDAP/AD-Integration, Yubikey).
- **Kein Managed-SLA**: Der Spark ist Desktop-Hardware. Für 24/7-Betrieb braucht es USV, Monitoring, Ersatzgerät.
- Multi-Tenancy im engen Sinn (harte Isolation zwischen Nutzern) existiert auf einem Einzel-Spark nicht — alle teilen sich denselben Inference-Server. Für strikte Trennung: mehrere Sparks pro Fachbereich.
- **Modell-Governance** (Freigabe welches Modell für welche Daten) ist manuell zu regeln — sinnvoll ist eine `models.yaml`-Policy auf dem Spark.

---

## 7. Konkrete Aufbauempfehlung für ein Stadtwerk-Pilotprojekt

### Minimalvariante (ein Fachbereich, ~5 Nutzer)
- 1× DGX Spark (4 TB SSD-Variante empfohlen wegen Modellgrößen)
- 10-GbE-Anbindung ans lokale LAN
- Bootstrap-Setup: DGX OS-Update, Docker-Compose-Stack mit **Ollama + Open WebUI + ChromaDB + n8n**
- NVIDIA Sync auf jedem Client-PC
- Basismodell: **gpt-oss-20b** (schnell, sicher, deutschsprachfähig) + **nomic-embed-text** für RAG
- Erste MCP-Tools: SharePoint-Reader, Netzanschluss-Formular-Klassifikator, GPKE-Klärfall-Triage

### Ausbaustufe
- 2× DGX Spark im Direkt-Cluster (1 QSFP-DAC-Kabel `Q56-200G-CU0-5`, 0,5 m)
- vLLM + Ray Serving mit **gpt-oss-120b** oder **Llama 3.3-70B**
- Zentraler Reverse-Proxy (Traefik/Nginx) mit AD-Login vor Open WebUI → einheitliches SSO
- Backup-Konzept: NVMe-Snapshots + externe Sicherung der Docker-Volumes
- Anbindung an Fachverfahren (SAP IS-U, Schleupen, kVASy) via MCP-Server oder n8n-Konnektoren

### Realistisches Budget
- Hardware: ca. 5.000–15.000 € (1–2 Sparks + Zubehör)
- Einrichtung + Bootstrap: 2–5 Personentage
- Laufender Betrieb: minimal (Strom ~200 W, Updates)
- Vergleich Cloud-Betrieb 70B-Modell 24/7: ~1.500 €/Monat H100-on-demand → Break-even nach ~6 Monaten ([Spheron-Rechnung](https://www.spheron.network/blog/nvidia-dgx-spark-gpu-cloud-pipeline/))

---

## 8. Ehrliche Grenzen der Architektur

| Aspekt | Realität | Wenn kritisch → |
|---|---|---|
| „Plug & Play, komplett ohne IT" | Nein — Erstinbetriebnahme braucht 1× Sysadmin | Managed-Service-Anbieter oder NVIDIA-Partner einbinden |
| Massen-Concurrency (50+ Nutzer) | Nicht der Sweet-Spot | Cluster oder Hybrid mit Cloud-Burst |
| Höchste Antwortlatenz für Einzel-Requests | Speicherbandbreite 273 GB/s vs. H100 mit 3.35 TB/s — spürbar langsamer bei sehr großen Modellen | Kleinere/quantisierte Modelle bevorzugen |
| Automatische Ausfallsicherheit | Nicht eingebaut | USV, Cold-Standby-Spark, Monitoring (Prometheus + Grafana) |
| Windows-native Apps auf Client-PC | Sync liefert Web-UI, keine nativen Windows-Anwendungen | Für Excel/Word-Integration: Copilot-Style-Plugins gegen den lokalen OpenAI-kompatiblen Endpunkt bauen |

---

## 9. Fazit für Ihren Vortrag

Sie können in der Präsentation mit gutem Gewissen sagen:

> „Ein DGX Spark ist eine desktop-große, souveräne KI-Appliance, an die sich Client-PCs im lokalen Netz einfach andocken. Nach einmaliger Autorisierung öffnet der Nutzer einen Browser und arbeitet mit einer Agent-Plattform, die auf dem Spark rechnet — die Daten verlassen dabei nie das Stadtwerk. Ein Gerät bedient mehrere Arbeitsplätze parallel; für mehr Kapazität lassen sich Sparks direkt verbinden. Damit wird lokale KI-Prozessautomatisierung — auch für kritische Prozesse wie Marktkommunikation, Netzanschluss-Triage oder Kundenservice — in kommunalen Betrieben ohne Cloud-Abhängigkeit realistisch."

Das ist keine Vision, sondern seit Ende 2025 kommerziell verfügbare Technik mit dokumentierten Referenz-Playbooks.

---

## Quellen

- [NVIDIA DGX Spark User Guide (PDF)](https://docs.nvidia.com/dgx/dgx-spark/dgx-spark.pdf) — Hardware, Zugriff, Sync
- [Open WebUI mit Ollama auf DGX Spark (Sync-Variante)](https://build.nvidia.com/spark/open-webui/sync) — offizielles Playbook
- [DGX Spark Playbooks – Ollama & Open WebUI (DeepWiki)](https://deepwiki.com/NVIDIA/dgx-spark-playbooks/4.3-ollama-and-open-webui) — Container-Setup, Multi-Backend-Config
- [NVIDIA Sync Cluster Assistant](https://docs.nvidia.com/sync/latest/cluster-assistant.html) — Multi-Node-Konfigurationen
- [Spark Stacking Guide (NVIDIA Docs)](https://docs.nvidia.com/dgx/dgx-spark/spark-clustering.html) — 2-Node-Cluster
- [Two Sparks One Cluster (Corti)](https://corti.com/two-sparks-one-cluster-why-stacking-nvidia-dgx-spark-units-unlocks-local-frontier-scale-inference/) — Detaillierte Cluster-Anleitung mit vLLM + Ray
- [DGX Spark und GPU-Cloud (Spheron)](https://www.spheron.network/blog/nvidia-dgx-spark-gpu-cloud-pipeline/) — Kosten-, Nutzer- und Vergleichsanalyse
- [NVIDIA Sync Setup mit Video-Walkthrough](https://www.youtube.com/watch?v=4ym5OE17IIU) — Client-Anmeldung Schritt für Schritt
- [Ollama + OpenWebUI auf DGX Spark mit Docker (Dimajix Labs, DE)](https://dimajix-labs.com/articles/ollama-und-openwebui-auf-nvidia-dgx-spark-mit-docker/) — deutschsprachige Multi-User-Konfig
- [NeMo Agent Toolkit auf DGX Spark (Classmethod)](https://dev.classmethod.jp/articles/dgx-spark-nemo-agent-toolkit-local-intro/) — Agent-Framework mit lokalen Tools
- [gpt-oss-120b auf Spark-Cluster für Multi-User (Reddit LocalLLM)](https://www.reddit.com/r/LocalLLM/comments/1r0l7nl/gptoss120b_on_nvidia_dgx_spark_cluser_for/) — realistische Concurrency-Werte
- [ConnectX-7 NIC in DGX Spark (NVIDIA Dev-Forum)](https://forums.developer.nvidia.com/t/connectx-7-nic-in-dgx-spark/350417) — Netzwerk-Details, Bandbreiten-Realität
