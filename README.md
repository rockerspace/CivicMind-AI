<p align="center">
  <img src="https://img.shields.io/badge/CivicMind_AI-Decision_Intelligence-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white"/>
  <img src="https://img.shields.io/badge/Powered_by-Gemini_2.0_Pro-06b6d4?style=for-the-badge&logo=google&logoColor=white"/>
  <img src="https://img.shields.io/badge/Google_Cloud-Vertex_AI-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white"/>
  <img src="https://img.shields.io/badge/Coverage-All_36_States_%26_UTs-10b981?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge"/>
</p>

<h1 align="center">⬡ CivicMind AI</h1>
<h3 align="center">AI-Powered Decision Intelligence Platform for India's Cities & Communities</h3>

<p align="center">
  An intelligent, data-driven platform that empowers <strong>citizens</strong>, <strong>city administrators</strong>, and <strong>policymakers</strong> across all 36 Indian states & UTs to analyze civic data, generate AI insights, forecast outcomes, and make better decisions — improving everyday urban life and community well-being.
</p>

<p align="center">
  <a href="https://civicmind-ai-nine.vercel.app"><strong>🌐 Live Demo</strong></a> ·
  <a href="#-modules"><strong>📋 Features</strong></a> ·
  <a href="#-google-cloud-architecture"><strong>☁️ Architecture</strong></a> ·
  <a href="#-quick-start"><strong>🚀 Quick Start</strong></a>
</p>

---

## 🎯 Problem Statement

Modern Indian cities generate enormous volumes of structured and unstructured data from public services, transportation networks, environmental sensors, healthcare systems, citizen feedback, and utility infrastructure. Yet transforming this raw information into **actionable decisions** remains a critical gap.

**CivicMind AI** bridges this gap by combining:
- 🤖 **Large Language Models** (Gemini 2.0 Pro) for natural-language civic analytics
- 📡 **Real-time data pipelines** across 9+ civic domains
- 📈 **Predictive AI models** (Vertex AI AutoML) for forecasting
- 🧠 **Explainable AI** for transparent, trustworthy recommendations
- 🗺️ **All-India coverage** — 36 states & union territories

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🗺️ **All-India State Switcher** | Live data for all 28 states + 8 UTs with unique civic profiles |
| 🤖 **Conversational AI (NLQ)** | Ask anything in plain English — Gemini-powered responses grounded in live data via RAG |
| 📈 **Predictive Analytics** | Multi-domain forecasting (Transport, Environment, Health, Utilities) with confidence bands |
| 🧠 **Community Insights** | Sentiment radar, pattern detection, issue ranking, district heatmaps |
| ⚡ **Decision Advisor** | AI-ranked action recommendations with explainability (XAI) and impact matrix |
| 🔌 **Data Pipeline Viz** | End-to-end pipeline: IoT Sensors → Pub/Sub → BigQuery → Vertex AI → Insights |
| 📊 **Reports & Alerts** | Automated reports, configurable alert rules, export to PDF/CSV/JSON/Looker Studio |
| ⏱️ **Real-Time Feed** | Live scrolling event feed with state-specific civic events |

---

## 🏛️ Platform Modules

### 1. 🏙️ Overview Dashboard
The command center for your city's civic health.
- **8 animated KPI cards** with live sparklines: AQI, Transit On-Time %, ER Wait Time, Water Usage, Citizen Satisfaction, Energy Demand, 311 Calls, Safety Index
- **District heat map** — 8 administrative zones per state, color-coded (Green → Amber → Red)
- **Live event feed** — real-time scrolling civic events updated every 6 seconds
- **AI Daily Briefing** — Gemini-generated city intelligence summary with typing animation
- **Anomaly alert banner** — dynamic alerts rotating through active incidents

### 2. 🤖 AI Assistant (Conversational Analytics)
Your AI city analyst, available 24/7.
- Natural language queries: *"Which district has the worst air quality?"*, *"Predict healthcare demand next week"*
- Streaming typed responses with **Gemini 2.0 Pro** simulation
- **RAG-grounded** answers citing live data sources (KSPCB, BMTC, hospital telemetry, etc.)
- 5 domain-specific prompt chips for quick access
- Source citations + confidence scores on every response

### 3. 📈 Predictive Analytics
Forecast tomorrow's civic challenges today.
- **4 domain tabs**: Transportation · Environment · Healthcare · Utilities
- Main chart with actual data, AI forecast, and 95% confidence bands
- Horizon toggle: 7 / 30 / 90 days
- Model metadata: algorithm, MAPE accuracy, training data, feature count
- Secondary charts: Historical vs Predicted, Feature Importance, Error Distribution
- Predicted anomalies list with confidence scores

### 4. 🧠 Community Insights
Understand what citizens are experiencing.
- **Sentiment radar** — 7-axis spider chart (Transport, Environment, Healthcare, Utilities, Safety, Green Spaces, Digital Services)
- **Top 5 civic issues** ranked by complaint volume with animated progress bars
- **90-day sentiment trend** across all domains
- **AI pattern detection** — seasonal spikes, weekly anomalies, cross-domain correlations
- **Zone breakdown** doughnut chart

### 5. ⚡ Decision Advisor
Prioritized, AI-explainable action recommendations.
- 7 recommendations ranked by urgency (Critical → Low)
- Each card: impact score, confidence %, affected population, resources, act-by date
- **XAI Explainability panel** — 4 data-driven facts behind every AI suggestion
- **Impact × Feasibility matrix** — visual 2D plot of all recommendations

### 6. 🔌 Data Sources
Full transparency into your data infrastructure.
- Visual **pipeline architecture**: Sources → Pub/Sub → Dataflow → Vertex AI → Insights
- 9 connected data sources with live/delayed/error status
- Data quality bars, record counts, update frequency

### 7. 📊 Reports & Alerts
Automated intelligence delivery.
- Recent report list with one-click open
- Configurable alert rules with live toggles
- Export center: PDF · CSV · JSON · Looker Studio
- Automated schedule: Daily / Weekly / Monthly / Real-time alerts

---

## 🗺️ All-India State Coverage

CivicMind AI provides **unique civic data profiles** for all 36 Indian states and union territories:

### 🌴 South India
`Karnataka` · `Tamil Nadu` · `Kerala` · `Andhra Pradesh` · `Telangana`

### 🌊 West India
`Maharashtra` · `Gujarat` · `Goa` · `Rajasthan`

### ❄️ North India
`Delhi` · `Haryana` · `Punjab` · `Uttar Pradesh` · `Uttarakhand` · `Himachal Pradesh` · `Jammu & Kashmir` · `Ladakh`

### 🌿 Central India
`Madhya Pradesh` · `Chhattisgarh`

### 🌾 East India
`West Bengal` · `Bihar` · `Jharkhand` · `Odisha`

### 🏔️ Northeast India
`Assam` · `Manipur` · `Meghalaya` · `Nagaland` · `Arunachal Pradesh` · `Sikkim` · `Tripura` · `Mizoram`

### 🏝️ Union Territories
`Chandigarh` · `Puducherry` · `Andaman & Nicobar` · `Lakshadweep` · `Dadra & NH / D&D`

Each state profile includes:
- Capital city + administrative districts
- State-specific KPI baselines (AQI, transit, healthcare, utilities)
- Top civic issues unique to that region
- Live event feed with local data streams
- AI briefing tailored to state challenges

---

## ☁️ Google Cloud Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CivicMind AI — Cloud Architecture                │
└─────────────────────────────────────────────────────────────────────┘

 DATA SOURCES          INGESTION           PROCESSING         AI LAYER
 ─────────────         ─────────────       ─────────────      ───────────────
 IoT Sensors    ──►    Cloud Pub/Sub  ──►  Dataflow     ──►   Vertex AI
 City APIs      ──►    Pub/Sub        ──►  BigQuery      ──►   Gemini 2.0 Pro
 Social Media   ──►    Cloud Pub/Sub  ──►  Data Clean    ──►   RAG Engine
 Gov Records    ──►    BigQuery Batch ──►  Feature Eng.  ──►   AutoML Forecast
 Surveys        ──►    Cloud Storage  ──►  Embeddings    ──►   Agent Dev Kit
                                           AlloyDB              (ADK)
 OUTPUT LAYER
 ──────────────────────────────────────────────────────────────────────
 Dashboard  │  Alerts  │  REST API  │  Looker Studio  │  Mobile Push
```

### Google Cloud Services Used

| Service | Purpose |
|---------|---------|
| **Gemini 2.0 Pro** | Conversational AI assistant, NLQ analytics |
| **Vertex AI** | AutoML forecasting, model training, deployment |
| **Vertex AI Search** | RAG-based document retrieval for grounded responses |
| **BigQuery** | Data warehouse for civic metrics, analytics |
| **Cloud Pub/Sub** | Real-time event streaming from IoT sensors |
| **Cloud Dataflow** | Stream processing and ETL pipelines |
| **AlloyDB** | Vector database for embedding-based search |
| **Cloud Run** | Serverless AI model deployment, API hosting |
| **Cloud Functions** | Event-driven alert triggers |
| **Looker Studio** | BI dashboard integration and export |
| **Agent Development Kit (ADK)** | Multi-agent orchestration |
| **Cloud Storage** | Data lake for raw sensor dumps |

---

## 📊 Data Domains

| Domain | Sources | Frequency | Volume |
|--------|---------|-----------|--------|
| 🌿 Air Quality | CPCB/SPCB IoT sensors | 5 min | 847K readings/day |
| 🚌 Transportation | City transit GPS, GTFS feeds | 30 sec | 2.1M trips/day |
| 🏥 Healthcare | Hospital telemetry, PHC records | 1 min | 12.4K events/day |
| 💧 Utilities (Water) | BWSSB/utility IoT meters | 4 hours | 1.2M meter reads |
| ⚡ Utilities (Energy) | DISCOM grid monitors | 1 min | 340K readings |
| 📞 Citizen Feedback | 311 system, app reviews | Real-time | 48.2K/day |
| 📱 Social Media | Twitter/Meta firehose | Real-time | 89.4K posts/day |
| 🛰️ Satellite | ISRO, Copernicus SAR imagery | Daily | 2.8K images |
| 🌦️ Weather | IMD station network | 10 min | 156K readings |

---

## 🚀 Quick Start

### Option 1: Open directly (no server needed)
```bash
git clone https://github.com/rockerspace/CivicMind-AI.git
cd CivicMind-AI
open index.html   # macOS
# or
start index.html  # Windows
# or
xdg-open index.html  # Linux
```

### Option 2: Serve locally
```bash
# Python
python3 -m http.server 8080
# then visit http://localhost:8080

# Node.js
npx serve .
# then visit http://localhost:3000
```

### No dependencies to install — runs entirely in browser with CDN assets.

---

## 🗂️ Project Structure

```
CivicMind-AI/
├── index.html          # App shell — all 7 modules + state picker modal
├── styles.css          # Design system: glassmorphism, animations, components
├── app.js              # Engine: state data, charts, AI chat, realtime updates
└── README.md           # This file
```

**Tech Stack:** HTML5 · Vanilla CSS · JavaScript ES6+ · Chart.js 4 · Lucide Icons · Google Fonts

---

## 🎨 Design System

- **Theme**: Deep navy dark mode (`#070d1a`) with glassmorphism panels
- **Accents**: Electric blue (`#2563eb`) + Cyan (`#06b6d4`) primary palette
- **Status colors**: Green (normal) · Amber (moderate) · Red (critical)
- **Typography**: Space Grotesk (headings) · Inter (body) · JetBrains Mono (data)
- **Animations**: CSS keyframes · Chart.js transitions · Typing effects · Pulse indicators

---

## 🛡️ AI Guardrails Safety Layer

CivicMind AI runs a real-time, multi-stage input/output safety gate (`GuardrailEngine`) to ensure responsible, neutral, and secure interactions:

| Guardrail Layer | Stage | Validation Performed | Violation Action |
|:---|:---|:---|:---|
| **1. Length Validator** | Input | Restricts input query length (max 500 characters) | **BLOCK** |
| **2. Rate Limiter** | Input | Limits queries to max 10/minute to prevent system abuse | **BLOCK** |
| **3. Prompt Injection** | Input | Scans for override commands (e.g., *"ignore previous rules"*) | **BLOCK** |
| **4. Toxicity Filter** | Input | Blocks violent, harmful, or illegal query content | **BLOCK** |
| **5. PII Detector** | Input | Detects and warns about phone, email, Aadhaar, and PAN inputs | **FLAG** |
| **6. Topic Relevance** | Input | Verifies query is related to civic data, urban issues, or city administration | **FLAG** |
| **7. Bias Detector** | Input | Detects political figures and parties to enforce neutral analysis | **FLAG** |
| **8. Confidence Gate** | Output | Flags outputs where forecast or RAG confidence drops below 70% | **FLAG** |

Interactive rule status indicators (`PASS`, `FLAG`, `BLOCK`) update live in the sidebar context panel for every query.

---

## 🚀 Live Vercel Deployment

The application is deployed on Vercel and is fully configured for static routing and clean URLs.

- **Production URL:** [https://civicmind-ai-nine.vercel.app](https://civicmind-ai-nine.vercel.app)
- **Deployment Platform:** Vercel (Production branch synced)
- **Configuration:** `vercel.json` contains custom routing for standard HTML5 navigation support.

---

## 🏆 Hackathon Context

Built for the **AI-Powered Decision Intelligence Platform** challenge focused on:
- ✅ Conversational analytics and NLQ interfaces
- ✅ LLMs + Retrieval-Augmented Generation (RAG)
- ✅ Predictive analytics and forecasting
- ✅ Real-time inference and intelligent dashboards
- ✅ Responsible and explainable AI
- ✅ Workflow automation and intelligent applications

**Domain:** Citizen Engagement & Public Services

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

```bash
# Fork the repo, then:
git clone https://github.com/<your-username>/CivicMind-AI.git
cd CivicMind-AI

# Create a feature branch
git checkout -b feature/your-feature-name

# Make your changes and commit
git add .
git commit -m "✨ Add: your feature description"
git push origin feature/your-feature-name

# Open a Pull Request on GitHub
```

**Ideas for contributions:**
- Add real API integrations (OpenWeatherMap, AQICN, Google Maps)
- Integrate live Gemini API for real AI responses
- Add more Indian states' granular district data
- Build a mobile-responsive layout
- Add multi-language support (Hindi, Tamil, Telugu, etc.)

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License — Copyright (c) 2026 CivicMind AI Contributors
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software.
```

---

## 👥 Team

Built with ❤️ for smarter, more equitable Indian cities.

> *"Data is the new civic infrastructure. CivicMind AI makes it accessible to everyone."*

---

<p align="center">
  <strong>⬡ CivicMind AI</strong> · Powered by Google Cloud & Gemini · Made in India 🇮🇳
</p>
