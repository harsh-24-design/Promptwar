# Software Requirements Specification (SRS)
## CM Helpline 181 MP — AI Root-Cause & Preventive Governance Analytics

> [!NOTE]
> **Project Type:** Software-Only AI & Analytics Hackathon Solution (No Hardware Required)  
> **Target Domain:** Madhya Pradesh Public Grievance Redressal (CM Helpline 181)  
> **Primary Language Style:** Hinglish + English (for MP officers & hackathon pitch)

---

## 1. Introduction & Purpose

### 1.1 Background
**CM Helpline 181 (Madhya Pradesh)** receives thousands of citizen grievances daily across Electricity (*Bijli*), Water (*Paani*), Roads & Drains (*Sadak & Naali*), Health (*Swasthya*), Police (*Suraksha*), and Revenue/Ration (*Rajaswa & PDS*).

### 1.2 Problem Statement (Asal Samasya)
- **Symptom-Only Ticket Forwarding:** The existing workflow forwards complaints to line departments where field staff perform temporary fixes and close individual tickets.
- **High Repeat & Reopen Rates:** Because the underlying systemic failure (*asli jad*) is never fixed, citizens keep calling back for the exact same issue (e.g., *54 transformer-tripping calls per week in Kolar Road, Bhopal*).
- **Zero Preventive Visibility:** Department officers and state leadership lack cluster-level root-cause intelligence to prioritize permanent capital/process interventions.

### 1.3 Proposed Solution
A **software-only AI & Analytics Layer** sitting on top of CM Helpline 181 complaint logs that transforms reactive ticket routing into **preventive governance**:
1. **Step A — Recurring Pattern Detection:** Clusters complaints by geo-zone, department, time window, and Hinglish/Hindi signal keywords.
2. **Step B — Root-Cause Intelligence:** Diagnoses *why* service delivery is failing (`Capacity Overload`, `Infrastructure / Material Failure`, `System / Process Bottleneck`, or `Staff / Roster Shortage`) with AI confidence scores and supporting evidence.
3. **Step C — Preventive Interventions:** Generates actionable officer checklists, calculates estimated repeat-drop % and monthly ₹ rework savings, and dispatches SLA-backed Work Orders + WhatsApp/SMS alerts.

---

## 2. What Was Built (Project Deliverables)

| Deliverable | Entry / Location | Description |
| :--- | :--- | :--- |
| **Interactive AI Analytics Dashboard** | [cm-helpline.html](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/cm-helpline.html) (`http://localhost:3000/cm-helpline.html`) | Full working prototype with MP Geo-Cluster Map, 6 KPIs, 3 SVG charts, 3-step officer panel, Work-Order Modal, Live AI Simulator, Batch/CSV ingest, and CSV export. |
| **Animated Explainer Video + Hindi Voiceover** | [cm-helpline-video.html](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/cm-helpline-video.html) (`http://localhost:3000/cm-helpline-video.html`) | 7-scene (`1m 46.5s`, `3,195` frames @ `30fps`, `1920×1080`) Remotion composition with synced neural Hindi voiceover (`hi-IN-MadhurNeural`) and one-click MP4 download. |
| **Rendered Full HD MP4 Video** | [cm-helpline-181-explainer.mp4](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/public/cm-helpline-181-explainer.mp4) | Pre-rendered `10.38 MB` H.264 + AAC (`48kHz`) video ready for presentation/pitch. |
| **Portable Standalone Code ZIP** | [cm-helpline-181-ai-dashboard.zip](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/cm-helpline-181-ai-dashboard.zip) | Cross-platform (`38.79 KB`, 20 files) standalone React + Vite + Tailwind package runnable on Windows/macOS/Linux in any editor. |
| **Hinglish Demo Script & Guide** | [CM_Helpline_181_Hindi_Video_Guide.md](file:///C:/Users/rafta/.gemini/antigravity/brain/20e5d3ee-cda0-45be-9e53-fb3e22027cdc/CM_Helpline_181_Hindi_Video_Guide.md) | Timestamped 3-minute screen-recording script + detailed feature explanation in Hinglish. |

---

## 3. System Architecture

```mermaid
flowchart TD
    A["1. CM Helpline 181 Data Input (Calls, Text, App, WhatsApp, GPS, Reopen History)"] --> B["2A. Pattern Detection Engine (Geo-Spatial + Hinglish Keyword Clustering)"]
    B --> C["2B. Root-Cause Intelligence (Infra/Material vs Overload vs Process vs Staff)"]
    C --> D["2C. Preventive Intervention Generator (Action Checklist + ROI + SLA Risk)"]
    D --> E["3. Officer Actionable Dashboard (MP Map, Charts, Live Simulator, Work-Order Modal)"]
    E --> F["4. Governance Impact (Work Orders Dispatched -> Repeat Complaints Drop)"]
```

### Before vs. After Comparison
- **Purana System (Forwarding Only):** Complaint logged → Forwarded to dept → Temporary patch → Ticket closed → Citizen reopens complaint (67% avg repeat rate in hotspot zones).
- **Hamara AI Analytics Layer:** Complaints clustered → Systemic root cause diagnosed → Permanent preventive work order dispatched with SLA → Repeat calls stop (`-50%+` projected repeat drop, `₹19.1L/mo` estimated rework savings across 6 sample hotspots).

### Live UI Visual Walkthrough

````carousel
![Dashboard KPIs & Analytics Overview](/C:/Users/rafta/.gemini/antigravity/brain/20e5d3ee-cda0-45be-9e53-fb3e22027cdc/srs_dashboard_kpis.png)
<!-- slide -->
![Live 181 AI Simulator & Batch Clustering](/C:/Users/rafta/.gemini/antigravity/brain/20e5d3ee-cda0-45be-9e53-fb3e22027cdc/srs_dashboard_simulator.png)
<!-- slide -->
![Remotion Animated Explainer Video Player (Hinglish Voiceover)](/C:/Users/rafta/.gemini/antigravity/brain/20e5d3ee-cda0-45be-9e53-fb3e22027cdc/srs_video_player.png)
````

### End-to-End Sequence Flow

```mermaid
sequenceDiagram
    participant C as Citizen (181 Call/App)
    participant AI as AI Engine (aiEngine.ts)
    participant D as Officer Dashboard
    participant O as Nodal Officer

    C->>AI: Submits Hinglish Complaint ("Kolar transformer trip")
    AI->>AI: Tokenize + Match District & Keywords
    AI->>D: Merge into Cluster CL-BPL-01 (+1 Repeat, 98% Conf)
    D->>O: Open Work-Order Modal (SLA 24h + WhatsApp Alert)
    O-->>D: Execute Preventive Checklist (250 kVA Upgrade)
    D->>C: Root Cause Fixed -> Repeat Complaints Stop
```

### Hotspot Repeat Volume by Department

```mermaid
xychart-beta
    title "Initial Repeat Grievance Volume Across MP Departments"
    x-axis ["Bijli", "Paani", "PDS", "PWD", "Health", "Police"]
    y-axis "Total Calls" 0 --> 200
    bar [184, 142, 118, 109, 92, 76]
```

---

## 4. Tech Stack & Tools Used

### 4.1 Core Application Stack
| Layer | Technology / Library | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Framework** | React + ReactDOM | `^18.3.1` | Component-based reactive dashboard and video UI |
| **Language** | TypeScript | `^5.8.2` | Type-safe models (`GrievanceCluster`, `PreventiveTask`, `LiveStreamEntry`) |
| **Build & Dev Server** | Vite + `@vitejs/plugin-react` | `^6.2.1` / `^4.3.4` | Fast HMR dev server and multi-page production bundling |
| **Styling** | Tailwind CSS + PostCSS + Autoprefixer | `^3.4.17` | Responsive civic-command UI, dark/light themes, custom utilities |
| **Icons** | `lucide-react` | `^1.16.0` | Clean vector iconography across KPIs, charts, maps, and modals |
| **Client AI Engine** | Custom TypeScript Classifier ([aiEngine.ts](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/aiEngine.ts)) | Custom | Hinglish/English tokenization, department inference, and cluster confidence scoring |
| **Data Visualization** | Native Inline SVG + Tailwind Bars | Custom | Zero-dependency MP Geo-Cluster Map, 6-week trend bars, stacked root-cause bar, and dual-line trend chart |

### 4.2 Explainer Video & Voiceover Pipeline
| Tool | Version / Voice | Purpose |
| :--- | :--- | :--- |
| **Remotion & Player** | `remotion` + `@remotion/player` `^4.0.260` | Programmatic 7-scene `1920×1080 @ 30fps` motion graphics and interactive browser player |
| **Neural TTS** | Python `3.11.9` + `edge-tts` `7.4.2` (`hi-IN-MadhurNeural`) | Natural Indian Hindi/Hinglish voiceover generation (`+6%` rate, `+2Hz` pitch) |
| **Headless Frame Capture** | Google Chrome CDP (`--headless=new`) | Frame-by-frame `1920×1080` rendering of all `3,195` frames |
| **Media Encoding** | FFmpeg (`9.0.2-full_build`) | `H.264` (`libx264`, `yuv420p`, `crf 18`) + `AAC` (`192k`, `48kHz`) audio mixing (`adelay`, `amix`, `loudnorm`) |

---

## 5. Functional Requirements

| Req ID | Requirement Name | Implemented Behavior & Source |
| :--- | :--- | :--- |
| **FR-01** | **Executive KPI Strip** | Displays 6 live metrics (`181 Calls Scanned`, `Active Hotspots`, `Avg Repeat Rate`, `Actions Dispatched`, `Monthly Cost Saved`, `Projected Repeat Drop`) that recalculate dynamically on task completion, dispatch, or simulator ingestion ([CmHelplineApp.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/CmHelplineApp.tsx)). |
| **FR-02** | **Interactive Analytics Strip** | Renders clickable *Department Repeat Volume* bars (click to filter dashboard by dept), *Asli Jad Breakdown* stacked bar, and *Forwarding vs AI Fix* SVG trend curve ([AnalyticsOverviewStrip.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/components/AnalyticsOverviewStrip.tsx)). |
| **FR-03** | **Search, Filter & Sort** | Instant text search across ID, title, ward, root cause, and `#keywords`; District filter (`Bhopal`, `Indore`, `Gwalior`, `Jabalpur`, `Ujjain`); Department pills; Sort (`Highest Repeat %`, `Most Calls`, `Pending Action First`). |
| **FR-04** | **MP Geo-Cluster Hotspot Map** | Stylized SVG map of Madhya Pradesh with pulsing severity pins (`Critical`, `High`, `Resolved`). Clicking any pin selects the cluster in the detail panel ([MpZoneMap.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/components/MpZoneMap.tsx)). |
| **FR-05** | **3-Step Cluster Deep-Dive** | Shows **Step A** (6-week trend bars + keywords), **Step B** (AI Confidence %, Root-Cause Category, diagnosis, evidence points), **Step C** (interactive Preventive Action Checklist + custom `+ Add Task` form), SLA Risk %, Monthly Saving, and Sample Citizen Voices ([ClusterDetailPanel.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/components/ClusterDetailPanel.tsx)). |
| **FR-06** | **Work-Order & Alert Dispatch** | Opens modal showing assigned Nodal Officer, selectable SLA deadline (`24h`, `72h`, `7d`), editable Hinglish remarks, and auto-generated copyable WhatsApp/SMS alert preview; updates status to `dispatched` ([WorkOrderModal.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/components/WorkOrderModal.tsx)). |
| **FR-07** | **Live 181 AI Simulator & Batch** | Classifies single Hinglish/English complaints (`classifyIncomingComplaint`), runs 1-click **Run Batch (8 Calls)**, or parses uploaded `.csv`/`.txt` files (up to 25 lines) and merges matches into clusters ([LiveSimulatorPanel.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/components/LiveSimulatorPanel.tsx)). |
| **FR-08** | **CSV Governance Report Export** | Downloads `CM_Helpline_181_RootCause_Report.csv` containing all currently filtered clusters, root causes, interventions, officers, statuses, and monthly savings. |
| **FR-09** | **System Architecture & Role Views** | Interactive 4-stage pipeline diagram, Before-vs-After comparison, and Target User Role switcher (`Line Departments`, `CM Helpline Team`, `Public Service Mgmt Dept`) ([ArchitectureImpactView.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline/components/ArchitectureImpactView.tsx)). |
| **FR-10** | **Explainer Video & MP4 Export** | Embedded 7-scene Remotion Player with synced Hinglish script, scene jumping, `Copy Hinglish Script`, and 1080p MP4 download ([VideoStudioApp.tsx](file:///c:/Users/rafta/Desktop/video%20by%20antigravity/src/cm-helpline-video/VideoStudioApp.tsx)). |

---

## 6. Core Data Models (`src/cm-helpline/types.ts`)

```mermaid
erDiagram
    GRIEVANCE_CLUSTER ||--|{ PREVENTIVE_TASK : contains
    GRIEVANCE_CLUSTER ||--|{ SAMPLE_COMPLAINT : aggregates
    GRIEVANCE_CLUSTER ||--|| OFFICER_CONTACT : assigned_to
    LIVE_STREAM_ENTRY }o--|| GRIEVANCE_CLUSTER : matched_into

    GRIEVANCE_CLUSTER {
        string id
        string department
        string district
        string wardZone
        int totalComplaints
        int repeatRatePct
        string rootCauseCategory
        int confidencePct
        string status
    }
    PREVENTIVE_TASK {
        string id
        string title
        int etaDays
        int estimatedRepeatDropPct
        boolean completed
    }
    OFFICER_CONTACT {
        string name
        string designation
        string office
        string phoneMasked
    }
    LIVE_STREAM_ENTRY {
        string id
        string district
        string department
        int aiConfidence
        boolean isRepeat
    }
```

- **`GrievanceCluster`**: `id`, `title`, `hinglishSummary`, `department`, `district`, `wardZone`, `mapX`/`mapY`, `severity`, `totalComplaints`, `repeatRatePct`, `weeklyTrend`, `avgReopenCount`, `estimatedMonthlySavingInr`, `slaBreachRiskPct`, `assignedOfficer`, `patternKeywords`, `patternWindow`, `rootCauseCategory`, `rootCauseHeadline`, `rootCauseDetail`, `confidencePct`, `evidencePoints`, `recommendedIntervention`, `expectedImpact`, `status` (`pending | dispatched | resolved`), `dispatchedNote`, `tasks[]`, `sampleComplaints[]`.
- **`PreventiveTask`**: `id`, `title`, `hindiNote`, `ownerDept`, `etaDays`, `estimatedRepeatDropPct`, `completed`.
- **`OfficerContact`**: `name`, `designation`, `office`, `phoneMasked`.
- **`LiveStreamEntry`**: `id`, `timeAgo`, `district`, `wardZone`, `department`, `text`, `matchedClusterId`, `matchedClusterTitle`, `aiConfidence`, `isRepeat`.

---

## 7. Target Users & Stakeholders

1. **Line Department Officers** (*MPMKVVCL Bijli, PHE/IMC Paani, PWD/BMC Sadak, Health, MP Police, Food & PDS*): Receive exact geo-hotspots, technical root-cause justification, and preventive checklists instead of repetitive single-ticket closures.
2. **CM Helpline 181 Operations Team**: Detect superficial ticket closures, auto-link repeat callers to active clusters, and reduce inbound repeat call load.
3. **Public Service Management Department (PSMD) & District Collectors**: Gain district-wide visibility into systemic bottlenecks (*Material vs Process vs Staffing vs Overload*) and allocate budgets based on repeat-reduction ROI.

---

## 8. Prerequisites & Setup Requirements

### 8.1 To Run the Dashboard Prototype (Any OS / Any Editor)
- **Required:** **Node.js `18+`** (tested on `v26.13.0`) and **npm**.
- **Commands:**
  ```bash
  npm install
  npm run dev      # Starts Vite dev server
  npm run build    # Runs TypeScript check + Vite production bundle
  ```

### 8.2 Additional Requirements (Only if Re-Rendering the MP4 Video Locally)
- **Python `3.11+`** with `edge-tts` (`pip install edge-tts`) + internet access for Microsoft Neural TTS voice generation.
- **FFmpeg** on system `PATH` for `H.264` + `AAC` muxing and audio loudness normalization.
- **Google Chrome** (headless CDP) for `1920×1080` frame capture.

---

## 9. Non-Functional Requirements & Production Roadmap

> [!IMPORTANT]
> **Hackathon Prototype vs. Production Deployment:** The current build runs 100% client-side with curated Madhya Pradesh sample data and a deterministic keyword/token classifier (`aiEngine.ts`) for fast, zero-API-key hackathon demos.

To take this system live with the **Government of Madhya Pradesh**, the following production integrations are required:
1. **Data Ingestion & Privacy:** Secure REST/Kafka ETL connector to CM Helpline 181 database with PII masking (caller phone/Aadhaar redaction before analytics).
2. **Production AI/NLP Engine:** Multilingual Hindi/Bundeli/Malwi/Hinglish sentence embeddings (e.g., IndicBERT / Gemini embeddings) + HDBSCAN geo-temporal clustering + LLM-assisted root-cause summarization.
3. **Messaging & Work-Order Gateway:** Integration with MP Govt SMS Gateway / NIC e-Office / WhatsApp Business API for real officer dispatch and SLA escalation.
4. **Security & Governance:** Role-Based Access Control (RBAC), Parichay/NIC SSO login, audit logs for every dispatched work order, and NIC Cloud / State Data Center hosting.
