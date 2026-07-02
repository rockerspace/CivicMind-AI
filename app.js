/* ═══════════════════════════════════════════════════════════════
   CivicMind AI — Application Engine
   Data simulation · Charts · AI Chat · Navigation · Realtime updates
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── GLOBAL STATE ────────────────────────────────────────────────
const State = {
  currentModule: 'dashboard',
  currentDomain: 'transport',
  forecastHorizon: 7,
  charts: {},
  feedItems: [],
  chatHistory: [],
  isAITyping: false,
  selectedRecommendation: null,
  briefingTyped: false,
};

// ─── DISTRICT DATA ───────────────────────────────────────────────
const DISTRICTS = [
  { name: 'Whitefield',    score: 48, status: 'red',   label: 'Critical' },
  { name: 'Yelahanka',     score: 82, status: 'green',  label: 'Normal' },
  { name: 'Koramangala',   score: 71, status: 'green',  label: 'Normal' },
  { name: 'Jayanagar',     score: 67, status: 'amber',  label: 'Moderate' },
  { name: 'Electronic City', score: 55, status: 'amber', label: 'Moderate' },
  { name: 'Indiranagar',   score: 78, status: 'green',  label: 'Normal' },
  { name: 'Rajajinagar',   score: 63, status: 'amber',  label: 'Moderate' },
  { name: 'Hebbal',        score: 87, status: 'green',  label: 'Normal' },
];

// ─── LIVE FEED DATA ───────────────────────────────────────────────
const FEED_EVENTS = [
  { type: 'env',       emoji: '🌿', text: 'AQI sensor #WF-47 reading 187 PM2.5 — Whitefield industrial zone' },
  { type: 'transport', emoji: '🚌', text: 'BMTC Route 500C delayed 22 min — Majestic to Electronic City' },
  { type: 'health',    emoji: '🏥', text: 'Victoria Hospital ER capacity at 89% — diversion recommended' },
  { type: 'utility',   emoji: '💡', text: 'Load shedding alert: Rajajinagar zone — 4h delay forecast' },
  { type: 'community', emoji: '📞', text: '311 pothole report cluster detected — MG Road, 12 new tickets' },
  { type: 'env',       emoji: '💧', text: 'BWSSB water pressure drop detected — HSR Layout pipeline' },
  { type: 'transport', emoji: '🚦', text: 'Signal optimization applied — Silk Board junction, -18% wait time' },
  { type: 'community', emoji: '😊', text: 'Citizen satisfaction survey completed — 1,247 responses received' },
  { type: 'health',    emoji: '💊', text: 'Medicine inventory alert — PHC Yeshwanthpur: Paracetamol stock low' },
  { type: 'utility',   emoji: '🔌', text: 'Solar grid contribution: 340 MW — 14% of current city demand' },
  { type: 'env',       emoji: '🌳', text: 'Urban heat island detected — Shivajinagar +3.2°C above baseline' },
  { type: 'transport', emoji: '🚇', text: 'Namma Metro Purple Line ridership: 98k passengers today (+12%)' },
  { type: 'community', emoji: '🏗️', text: 'Road repair crew dispatched — Indiranagar 5th Cross, 3 potholes' },
  { type: 'health',    emoji: '🩺', text: 'Dengue case cluster flagged — Bommanahalli ward, 8 new reports' },
];

// ─── AI CHAT RESPONSES ────────────────────────────────────────────
const AI_RESPONSES = {
  'air quality': {
    text: `Based on live sensor data from **142 IoT monitoring stations** across Bengaluru, here's the current air quality situation:

**🔴 Critical Zones:**
- **Whitefield** — AQI 187 (Very Unhealthy) · Primary cause: industrial emissions + traffic congestion on ITPL Main Road
- **Electronic City** — AQI 165 (Unhealthy) · Cause: construction dust + diesel vehicle density

**🟡 Moderate Zones:**
- **Koramangala, Jayanagar, Rajajinagar** — AQI 110–130 · Traffic-induced PM2.5

**🟢 Clean Zones:**
- **Yelahanka, Hebbal** — AQI 52–68 · Benefit from northern wind patterns + lower traffic density

**Root Cause Analysis:**
AI models identify 3 key drivers accounting for 78% of variance:
1. **Heavy vehicle diesel emissions** (42% contribution)
2. **Construction site dust** (24% contribution)
3. **Seasonal wind inversion layer** (12% contribution)

**Recommended Actions:**
→ Deploy 8 mobile air purification units in Whitefield (impact: -15 AQI points)
→ Issue public advisory for sensitive populations
→ Increase road-watering frequency in hotspot zones`,
    sources: ['KSPCB Sensor Network', 'CPCB AQI API', 'Satellite Imagery', 'Traffic Flow Data'],
    confidence: 94
  },
  'healthcare': {
    text: `**7-Day Healthcare Demand Forecast — Bengaluru**

Using an ensemble of **LSTM + XGBoost** models trained on 3 years of hospital data, citizen mobility patterns, and environmental signals:

**📈 Demand Projections:**
| Day | ER Visits | Respiratory Cases | Risk Level |
|-----|-----------|-------------------|------------|
| Thu | +8%  | +22% | Medium |
| Fri | +12% | +31% | High |
| Sat | +18% | +38% | High |
| Sun | +14% | +29% | High |
| Mon | +21% | +44% | **Critical** |

**🔴 High-Risk Zones:**
- **Whitefield** — 340% above baseline respiratory cases (correlated r=0.82 with AQI spike)
- **Electronic City** — Overcrowding risk at Narayana Health & Apollo

**AI Recommendations:**
1. Pre-position 4 additional ambulances in East Bengaluru corridor
2. Activate telemedicine overflow protocols for non-critical cases
3. Alert pharmaceutical supply chain for respiratory medications
4. Issue preventive public health advisory for outdoor activity

**Confidence Interval:** 87.3% at ±12% variance`,
    sources: ['Hospital Telemetry API', 'BBMP Health Records', 'Air Quality Feed', 'Historical Patterns'],
    confidence: 87
  },
  'transit': {
    text: `**Transit Delay Analysis — BMTC & Namma Metro · Week of July 1–7**

Using real-time GPS tracking data from **2,847 active buses** + Metro telemetry:

**🚌 Top 3 Delay Causes:**

**1. Signal Timing Inefficiency (42% of delays)**
- Outdated signal cycles on Outer Ring Road handling 2019 traffic volumes
- Fix: Dynamic signal optimization → estimated -28 min average delay
- Implementation time: 3 weeks · Cost: ₹2.1 Cr

**2. Overcrowding During Peak Hours (31% of delays)**
- Routes 335E, 500C, 600 regularly at 140% capacity during 8–10 AM
- Fix: Add 22 buses to peak fleet on these routes
- Implementation time: 1 week · Cost: ₹4.8 Cr/month

**3. Infrastructure Gaps — Last-Mile Connectivity (27%)**
- 34% of Metro passengers report >20 min walk to nearest station
- Fix: E-bike & auto-rickshaw integration at 12 priority stations

**📊 Projected Impact of All 3 Fixes:**
- Overall on-time rate: 73% → **91%** (+18 pp)
- Citizen satisfaction transport score: 54 → **79/100**
- Daily ridership increase: +67,000 passengers`,
    sources: ['BMTC GPS Fleet API', 'Namma Metro Telemetry', 'Traffic Signal Network', 'Citizen Survey'],
    confidence: 91
  },
  'sentiment': {
    text: `**Citizen Sentiment Analysis — Last 30 Days**
Source: 311 calls · Social media · App ratings · Survey responses · 48,231 data points

**📊 Overall Sentiment Score: 58/100 (Moderate)**

**By Category:**
| Domain | Score | Trend | Key Theme |
|--------|-------|-------|-----------|
| Transportation | 54/100 | ↓ -4 | Bus delays, overcrowding |
| Environment | 49/100 | ↓ -8 | Air quality, dumping |
| Healthcare | 72/100 | ↑ +3 | Improved PHC service |
| Utilities | 61/100 | → 0 | Water supply mixed |
| Green Spaces | 44/100 | ↓ -6 | Park neglect |

**🔥 Emerging Issues (Velocity Rising):**
1. **Road damage** — 4,231 complaints (+34% vs last month) · Rainy season contributor
2. **Garbage collection** — Monday morning spike, 2,978 tickets
3. **Streetlight failures** — 2,344 reports, night safety concern

**😊 Positive Signals:**
- BBMP app satisfaction +18% after recent update
- Tree planting drive received strong community praise
- Health camps in Rajajinagar rated 4.7/5 by 1,200 citizens

**AI Insight:** Improving road quality + transit reliability alone would lift overall satisfaction from 58 to an estimated **72/100**.`,
    sources: ['BBMP 311 Database', 'Twitter/Social Media API', 'Google Play Reviews', 'Citizen Surveys'],
    confidence: 89
  },
  'impact': {
    text: `**Infrastructure Investment Impact Analysis**

Using **causal AI models** and cost-benefit simulation across 12 interventions:

**Top 5 Highest-Impact Investments (ROI-ranked):**

**1. 🚦 Smart Traffic Signal Upgrade — ₹28 Cr**
- Impact: Transit on-time rate +18pp · Fuel savings 340 kL/day
- Citizens benefited: 2.4M daily commuters
- ROI: 4.2x over 5 years · **Impact Score: 94/100**

**2. 💧 Water Pipeline Renewal (12 zones) — ₹142 Cr**
- Impact: Reduces supply disruption by 67% · 89,000 households
- ROI: 3.8x · **Impact Score: 88/100**

**3. 🌿 Urban Air Quality Intervention — ₹19 Cr**
- Mobile purifiers + diesel restriction zones + dust suppression
- Impact: AQI -35 points in target zones · Prevents 12,000 hospital visits/yr
- ROI: 7.1x (healthcare cost savings) · **Impact Score: 91/100**

**4. 🏥 Telemedicine Infrastructure — ₹8 Cr**
- Impact: ER overcrowding -22% · Rural access +340% · 4.2M new citizens served
- ROI: 11.2x · **Impact Score: 96/100**

**5. 🌳 Green Cover Restoration — ₹34 Cr**
- Impact: Urban heat island -1.8°C · Flooding risk -28% · Air quality +12 AQI
- ROI: 5.6x · **Impact Score: 82/100**

**Recommended Priority:** Telemedicine + Air Quality together for maximum citizen well-being per rupee spent.`,
    sources: ['Budget Allocation Data', 'Infrastructure DB', 'Health Economics Model', 'Climate Impact Model'],
    confidence: 83
  }
};

// ─── RECOMMENDATION DATA ──────────────────────────────────────────
const RECOMMENDATIONS = [
  {
    id: 1,
    urgency: 'critical',
    domain: '🌿 Environment',
    title: 'Deploy Emergency Air Quality Response — Whitefield',
    body: 'AQI in Whitefield has exceeded WHO hazardous threshold (187 PM2.5) for 3 consecutive days. AI models predict continued deterioration for 5 more days without intervention. 340,000 residents at risk.',
    impact: 94, confidence: 91, feasibility: 78, population: '340K', resources: '₹2.4 Cr', urgency_days: 1,
    explain: [
      { icon: '📊', text: 'AQI sensor WF-47 recorded 187 PM2.5 — 145% above NAAQS safe limit of 60.' },
      { icon: '🏥', text: 'Correlated 82% spike in respiratory ER visits at Whitefield hospitals over past 72h.' },
      { icon: '🌀', text: 'Atmospheric inversion layer forecast to persist 5 more days — no natural dispersion expected.' },
      { icon: '📍', text: 'Industrial zones on ITPL Road identified as primary source via emission dispersion modeling.' },
    ],
    matrix: { x: 85, y: 75 }
  },
  {
    id: 2,
    urgency: 'critical',
    domain: '⚡ Utilities',
    title: 'Prevent Grid Overload — South Bengaluru',
    body: 'Energy demand at 96% of grid capacity in South Bengaluru. AI forecasts load will exceed safe threshold in 3.8 hours if current consumption growth continues. Risk of cascading failure affecting 180,000 households.',
    impact: 89, confidence: 88, feasibility: 85, population: '180K', resources: '₹0.6 Cr', urgency_days: 0,
    explain: [
      { icon: '⚡', text: 'BESCOM grid sensors show 96% load — 2,380 MW against 2,470 MW safe capacity.' },
      { icon: '📈', text: 'Demand trend model projects 2,520 MW peak in 3h 47m at current growth rate of +18 MW/h.' },
      { icon: '☀️', text: 'Solar contribution dropped 40% at 6 PM — reducing renewable buffer as AC demand peaks.' },
      { icon: '🏭', text: '3 large industrial consumers identified that can voluntarily defer 80 MW — pre-negotiated contracts active.' },
    ],
    matrix: { x: 88, y: 82 }
  },
  {
    id: 3,
    urgency: 'high',
    domain: '🚌 Transportation',
    title: 'Optimize Peak-Hour Bus Fleet Deployment',
    body: 'AI analysis identifies 3 high-demand routes operating at 140% capacity during 7:30–10:00 AM. Redeployment of 22 buses from low-utilization routes can increase on-time performance from 73% to 88%.',
    impact: 82, confidence: 91, feasibility: 92, population: '1.2M', resources: '₹4.8 Cr/mo', urgency_days: 3,
    explain: [
      { icon: '🚌', text: 'GPS data shows Routes 335E, 500C, and 600 running at 143% average capacity during peak window.' },
      { icon: '📉', text: '17 buses on Routes 8A, 22, and 56 average 61% utilization — redeployment candidates.' },
      { icon: '⏱️', text: 'Passenger boarding delay accounts for 34% of schedule variance — overcrowding the root cause.' },
      { icon: '😊', text: 'Citizen survey: transit overcrowding ranks #1 transportation complaint (2,847 mentions last month).' },
    ],
    matrix: { x: 82, y: 90 }
  },
  {
    id: 4,
    urgency: 'high',
    domain: '🏥 Healthcare',
    title: 'Activate Telemedicine Overflow Protocols',
    body: 'Weekend healthcare demand forecast shows 18–21% increase in ER visits. Activating telemedicine triage can redirect 35% of non-critical cases, preventing overcrowding at Victoria and Bowring hospitals.',
    impact: 78, confidence: 85, feasibility: 94, population: '890K', resources: '₹0.2 Cr', urgency_days: 2,
    explain: [
      { icon: '📅', text: 'Historical data: ER visits spike 19% on weekends — consistent pattern over 3 years.' },
      { icon: '🌿', text: 'Ongoing AQI spike increases respiratory cases — AI projects additional 12% surge above normal weekend baseline.' },
      { icon: '💻', text: 'Telemedicine platform has capacity for 2,400 sessions/day — currently at 38% utilization.' },
      { icon: '✅', text: '68% of non-critical ER cases triageable remotely — validated by clinical AI screening model.' },
    ],
    matrix: { x: 78, y: 92 }
  },
  {
    id: 5,
    urgency: 'medium',
    domain: '🏗️ Infrastructure',
    title: 'Prioritize Pothole Repair — Monsoon Season',
    body: 'Machine learning analysis of 311 call density and satellite imagery identifies 847 pothole hotspots. Prioritized repair schedule can clear 93% of critical spots before peak monsoon in 3 weeks.',
    impact: 71, confidence: 87, feasibility: 76, population: '2.1M', resources: '₹8.4 Cr', urgency_days: 14,
    explain: [
      { icon: '📞', text: '4,231 pothole complaints in last 30 days — highest single issue in 311 system.' },
      { icon: '🛰️', text: 'Satellite SAR imagery identified 847 distinct hotspots — 234 classified as critical severity.' },
      { icon: '🌧️', text: 'Monsoon peak forecast for late July — unrepaired potholes will deepen 3–4x with heavy rainfall.' },
      { icon: '🚗', text: 'Vehicle damage claims linked to road quality cost BBMP ₹12 Cr annually in legal settlements.' },
    ],
    matrix: { x: 72, y: 74 }
  },
  {
    id: 6,
    urgency: 'medium',
    domain: '🌳 Environment',
    title: 'Urban Heat Island Mitigation — Shivajinagar',
    body: 'Thermal satellite data shows Shivajinagar 3.2°C above city average. Green cover restoration and cool roof program can reduce temperature by 1.8°C, directly reducing AC energy demand by 14%.',
    impact: 65, confidence: 79, feasibility: 71, population: '420K', resources: '₹34 Cr', urgency_days: 30,
    explain: [
      { icon: '🌡️', text: 'ISRO satellite thermal data confirms +3.2°C heat island effect in Shivajinagar core.' },
      { icon: '🌿', text: 'Green cover in zone is 4.2% — city average is 12%. Target: restore to 10% with 18,000 new trees.' },
      { icon: '⚡', text: 'AC energy demand directly correlated (r=0.91) with ambient temperature — 1°C = 80 MW demand.' },
      { icon: '💧', text: 'Heat island exacerbates urban flooding — impermeable surfaces 87% in zone vs 62% city average.' },
    ],
    matrix: { x: 65, y: 70 }
  },
  {
    id: 7,
    urgency: 'low',
    domain: '💬 Community',
    title: 'Community Engagement Program — Parks Revival',
    body: 'Citizen feedback shows park neglect as top quality-of-life concern (44/100 satisfaction). A structured community co-management program can improve scores by 22 points within 6 months at low cost.',
    impact: 58, confidence: 74, feasibility: 88, population: '3.1M', resources: '₹1.2 Cr', urgency_days: 45,
    explain: [
      { icon: '😞', text: 'Parks & Green Spaces scored 44/100 in sentiment — city\'s lowest satisfaction category.' },
      { icon: '📊', text: '1,759 complaints about park neglect — 3rd fastest growing complaint category (up 28%).' },
      { icon: '🤝', text: 'Pilot program in Jayanagar: community gardening clubs raised park satisfaction from 39 to 74 in 5 months.' },
      { icon: '💡', text: 'Low cost per impact: ₹1.2 Cr investment estimated to benefit 3.1M citizens who use parks weekly.' },
    ],
    matrix: { x: 58, y: 86 }
  },
];

// ─── DATA SOURCES ─────────────────────────────────────────────────
const DATA_SOURCES = [
  {
    name: 'KSPCB Air Sensors',
    type: 'IoT Network',
    icon: 'wind',
    iconBg: 'rgba(16,185,129,0.15)',
    iconColor: '#10b981',
    status: 'live',
    records: '847K',
    frequency: '5 min',
    quality: 94,
  },
  {
    name: 'BMTC Fleet GPS',
    type: 'Transport API',
    icon: 'bus',
    iconBg: 'rgba(59,130,246,0.15)',
    iconColor: '#60a5fa',
    status: 'live',
    records: '2.1M',
    frequency: '30 sec',
    quality: 98,
  },
  {
    name: 'BBMP 311 System',
    type: 'Government Records',
    icon: 'phone-call',
    iconBg: 'rgba(139,92,246,0.15)',
    iconColor: '#a78bfa',
    status: 'live',
    records: '48.2K',
    frequency: 'Real-time',
    quality: 91,
  },
  {
    name: 'Hospital Telemetry',
    type: 'Healthcare API',
    icon: 'heart-pulse',
    iconBg: 'rgba(239,68,68,0.15)',
    iconColor: '#f87171',
    status: 'live',
    records: '12.4K',
    frequency: '1 min',
    quality: 96,
  },
  {
    name: 'BWSSB Water Meters',
    type: 'Utility IoT',
    icon: 'droplets',
    iconBg: 'rgba(6,182,212,0.15)',
    iconColor: '#22d3ee',
    status: 'delay',
    records: '1.2M',
    frequency: '4 hours',
    quality: 82,
  },
  {
    name: 'BESCOM Grid Monitor',
    type: 'Utility API',
    icon: 'zap',
    iconBg: 'rgba(245,158,11,0.15)',
    iconColor: '#fcd34d',
    status: 'live',
    records: '340K',
    frequency: '1 min',
    quality: 99,
  },
  {
    name: 'Social Media Firehose',
    type: 'Social API',
    icon: 'message-circle',
    iconBg: 'rgba(245,158,11,0.15)',
    iconColor: '#f59e0b',
    status: 'live',
    records: '89.4K',
    frequency: 'Real-time',
    quality: 73,
  },
  {
    name: 'Satellite Imagery',
    type: 'Geospatial',
    icon: 'satellite',
    iconBg: 'rgba(37,99,235,0.15)',
    iconColor: '#3b82f6',
    status: 'delay',
    records: '2.8K',
    frequency: 'Daily',
    quality: 88,
  },
  {
    name: 'Weather Station Network',
    type: 'Environmental IoT',
    icon: 'cloud-rain',
    iconBg: 'rgba(16,185,129,0.15)',
    iconColor: '#34d399',
    status: 'live',
    records: '156K',
    frequency: '10 min',
    quality: 97,
  },
];

// ─── REPORTS DATA ─────────────────────────────────────────────────
const REPORTS = [
  { name: 'Weekly City Intelligence Digest', date: 'Jul 1, 2026 · 7:00 AM', size: '2.4 MB', icon: 'bar-chart-3', iconBg: 'rgba(37,99,235,0.15)', iconColor: '#60a5fa', type: 'Weekly' },
  { name: 'Air Quality Emergency Brief', date: 'Jul 2, 2026 · 2:30 PM', size: '890 KB', icon: 'wind', iconBg: 'rgba(239,68,68,0.15)', iconColor: '#f87171', type: 'Alert' },
  { name: 'Transportation Monthly Analysis', date: 'Jun 30, 2026 · 9:00 AM', size: '5.1 MB', icon: 'bus', iconBg: 'rgba(59,130,246,0.15)', iconColor: '#60a5fa', type: 'Monthly' },
  { name: 'Healthcare Demand Forecast', date: 'Jun 28, 2026 · 8:00 AM', size: '1.8 MB', icon: 'heart-pulse', iconBg: 'rgba(16,185,129,0.15)', iconColor: '#34d399', type: 'Forecast' },
  { name: 'Citizen Sentiment Report — June', date: 'Jun 25, 2026 · 10:00 AM', size: '3.2 MB', icon: 'smile', iconBg: 'rgba(139,92,246,0.15)', iconColor: '#a78bfa', type: 'Monthly' },
];

const ALERT_RULES = [
  { emoji: '🌿', name: 'AQI Threshold Alert', cond: 'AQI > 150 in any district', active: true },
  { emoji: '⚡', name: 'Grid Load Warning', cond: 'Energy demand > 92% capacity', active: true },
  { emoji: '🏥', name: 'ER Overcrowding', cond: 'Hospital capacity > 85%', active: true },
  { emoji: '🚌', name: 'Transit Delay Spike', cond: 'On-time rate < 65% for 2h', active: false },
  { emoji: '💧', name: 'Water Pressure Drop', cond: 'Pipeline pressure < 1.2 bar', active: true },
];

// ─── CHART CONFIG ─────────────────────────────────────────────────
Chart.defaults.color = '#8fa3bf';
Chart.defaults.borderColor = 'rgba(99, 154, 255, 0.1)';
Chart.defaults.font.family = 'Inter';

const CHART_DOMAIN_DATA = {
  transport: {
    title: 'Transit Ridership Forecast',
    subtitle: 'Predicted daily ridership with 95% confidence bands',
    labels: generateDateLabels(14),
    actual: [890, 920, 870, 945, 1010, 980, 850, 960, 1030, 1000, 940, 1080, 1120, 1090],
    forecast: [null, null, null, null, null, null, null, null, null, null, null, 1080, 1150, 1200],
    forecastUpper: [null, null, null, null, null, null, null, null, null, null, null, 1140, 1230, 1290],
    forecastLower: [null, null, null, null, null, null, null, null, null, null, null, 1020, 1070, 1110],
    unit: 'K passengers',
    color: '#2563eb',
    metaAlgorithm: 'TimesFM + XGBoost Ensemble',
    metaAccuracy: '4.2%',
    metaLastTrained: '2 hours ago',
    metaDataset: '3 years · 1.2M rows',
    metaFeatures: '18 signals',
  },
  environment: {
    title: 'Air Quality Index Forecast',
    subtitle: 'Predicted AQI across monitoring zones',
    labels: generateDateLabels(14),
    actual: [135, 142, 138, 155, 167, 160, 145, 170, 187, 182, 175, 168, 155, 148],
    forecast: [null, null, null, null, null, null, null, null, null, null, null, 168, 155, 148],
    forecastUpper: [null, null, null, null, null, null, null, null, null, null, null, 185, 172, 165],
    forecastLower: [null, null, null, null, null, null, null, null, null, null, null, 151, 138, 131],
    unit: 'AQI',
    color: '#10b981',
    metaAlgorithm: 'LSTM + Meteorological Model',
    metaAccuracy: '5.8%',
    metaLastTrained: '6 hours ago',
    metaDataset: '5 years · 2.8M readings',
    metaFeatures: '24 signals',
  },
  health: {
    title: 'Healthcare Demand Forecast',
    subtitle: 'Predicted ER visits + outpatient consultations',
    labels: generateDateLabels(14),
    actual: [2100, 2340, 2180, 2420, 2600, 2710, 2490, 2580, 2780, 2850, 2700, 2920, 3100, 3080],
    forecast: [null, null, null, null, null, null, null, null, null, null, null, 2920, 3100, 3080],
    forecastUpper: [null, null, null, null, null, null, null, null, null, null, null, 3150, 3380, 3350],
    forecastLower: [null, null, null, null, null, null, null, null, null, null, null, 2690, 2820, 2810],
    unit: 'Patient visits',
    color: '#ef4444',
    metaAlgorithm: 'Gradient Boosting + SARIMA',
    metaAccuracy: '6.1%',
    metaLastTrained: '12 hours ago',
    metaDataset: '4 years · 890K records',
    metaFeatures: '31 signals',
  },
  utilities: {
    title: 'Energy Demand Forecast',
    subtitle: 'Predicted city-wide electricity demand in MW',
    labels: generateDateLabels(14),
    actual: [1840, 1920, 1780, 2010, 2180, 2340, 2100, 2220, 2400, 2380, 2290, 2450, 2620, 2590],
    forecast: [null, null, null, null, null, null, null, null, null, null, null, 2450, 2620, 2590],
    forecastUpper: [null, null, null, null, null, null, null, null, null, null, null, 2570, 2750, 2720],
    forecastLower: [null, null, null, null, null, null, null, null, null, null, null, 2330, 2490, 2460],
    unit: 'MW',
    color: '#f59e0b',
    metaAlgorithm: 'Prophet + Neural Network',
    metaAccuracy: '3.4%',
    metaLastTrained: '1 hour ago',
    metaDataset: '6 years · 3.1M points',
    metaFeatures: '14 signals',
  },
};

function generateDateLabels(n) {
  const labels = [];
  const today = new Date();
  for (let i = -(n - 4); i <= 3; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    labels.push(d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
  }
  return labels;
}

// ─── INITIALIZATION ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  initNavigation();
  initTopbar();
  initDistrictGrid();
  initLiveFeed();
  initSparklines();
  initKPIUpdater();
  initBriefing();
  initChat();
  initAnalytics();
  initInsights();
  initAdvisor();
  initDataSources();
  initReports();
  initNotifications();
  initExports();
  initAnomalyBanner();
  startLiveClock();

  // Stagger KPI card animations
  document.querySelectorAll('.kpi-card').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.06}s`;
  });
});

// ─── NAVIGATION ───────────────────────────────────────────────────
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const mod = btn.dataset.module;
      switchModule(mod);
    });
  });

  document.getElementById('sidebar-toggle').addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    sidebar.style.width = sidebar.style.width === '60px' ? '' : '60px';
    sidebar.style.minWidth = sidebar.style.minWidth === '60px' ? '' : '60px';
  });

  // Domain pill filter
  document.querySelectorAll('.domain-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.domain-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
}

window.switchModule = function(modId) {
  document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const mod = document.getElementById(`module-${modId}`);
  const nav = document.getElementById(`nav-${modId}`);
  if (mod) mod.classList.add('active');
  if (nav) {
    nav.classList.add('active');
    const indicator = nav.querySelector('.nav-indicator') || document.createElement('div');
    indicator.className = 'nav-indicator';
    nav.appendChild(indicator);
  }

  const breadcrumbs = {
    dashboard: 'Overview Dashboard',
    'ai-chat': 'AI Assistant',
    analytics: 'Predictive Analytics',
    insights: 'Community Insights',
    advisor: 'Decision Advisor',
    datasources: 'Data Sources',
    reports: 'Reports & Alerts'
  };
  document.getElementById('breadcrumb-text').textContent = breadcrumbs[modId] || modId;
  State.currentModule = modId;
};

// ─── TOPBAR ───────────────────────────────────────────────────────
function initTopbar() {
  // Domain tabs in analytics
  document.querySelectorAll('.domain-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.domain-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const domain = tab.dataset.chartDomain;
      updateMainChart(domain);
    });
  });

  // Horizon buttons
  document.querySelectorAll('.horizon-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.horizon-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      State.forecastHorizon = parseInt(btn.dataset.horizon);
      updateMainChart(State.currentDomain);
    });
  });
}

function startLiveClock() {
  const el = document.getElementById('live-time');
  function tick() {
    el.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

// ─── DISTRICT GRID ────────────────────────────────────────────────
function initDistrictGrid() {
  const grid = document.getElementById('district-grid');
  grid.innerHTML = '';
  DISTRICTS.forEach(d => {
    const cell = document.createElement('div');
    cell.className = `district-cell ${d.status}`;
    cell.innerHTML = `
      <div class="district-name">${d.name}</div>
      <div class="district-score">${d.score}</div>
      <div class="district-label">${d.label}</div>
    `;
    cell.addEventListener('click', () => {
      showToast(`${d.name}: Civic Health Score ${d.score}/100 — ${d.label}`, 'info');
    });
    grid.appendChild(cell);
  });
}

// ─── LIVE FEED ────────────────────────────────────────────────────
function initLiveFeed() {
  const feed = document.getElementById('live-feed');
  let index = 0;

  function addFeedItem() {
    const item = FEED_EVENTS[index % FEED_EVENTS.length];
    index++;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    const el = document.createElement('div');
    el.className = `feed-item ${item.type}`;
    el.innerHTML = `
      <span class="feed-emoji">${item.emoji}</span>
      <span class="feed-text">${item.text}</span>
      <span class="feed-time">${timeStr}</span>
    `;
    feed.insertBefore(el, feed.firstChild);

    // Keep only 12 items
    while (feed.children.length > 12) {
      feed.removeChild(feed.lastChild);
    }
  }

  // Initial items
  for (let i = 0; i < 8; i++) addFeedItem();

  // Add new events periodically
  setInterval(addFeedItem, 6000);
}

// ─── SPARKLINES ───────────────────────────────────────────────────
function initSparklines() {
  const sparkData = {
    'spark-aqi':    { data: [120,130,125,138,145,142,148,142], color: '#ef4444' },
    'spark-transit':{ data: [80,78,76,75,74,72,73,73],         color: '#3b82f6' },
    'spark-er':     { data: [50,48,45,42,40,38,36,38],         color: '#f87171' },
    'spark-water':  { data: [88,86,87,85,84,83,84,84],         color: '#22d3ee' },
    'spark-sat':    { data: [62,63,64,65,65,66,67,67],         color: '#a78bfa' },
    'spark-energy': { data: [1.8,2.0,2.1,2.2,2.3,2.4,2.4,2.4],color: '#f59e0b' },
    'spark-311':    { data: [1600,1700,1750,1800,1820,1847,1840,1847],color: '#a78bfa' },
    'spark-crime':  { data: [68,69,70,71,71,72,72,72],         color: '#10b981' },
  };

  Object.entries(sparkData).forEach(([id, cfg]) => {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    new Chart(canvas, {
      type: 'line',
      data: {
        labels: Array(cfg.data.length).fill(''),
        datasets: [{
          data: cfg.data,
          borderColor: cfg.color,
          borderWidth: 1.5,
          pointRadius: 0,
          fill: true,
          backgroundColor: `${cfg.color}18`,
          tension: 0.5,
        }]
      },
      options: {
        responsive: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
        animation: { duration: 0 },
      }
    });
  });
}

// ─── KPI LIVE UPDATER ─────────────────────────────────────────────
function initKPIUpdater() {
  const kpis = [
    { id: 'kpi-aqi-val', base: 142, range: 8, suffix: '' },
    { id: 'kpi-transit-val', base: 73, range: 3, suffix: '%' },
    { id: 'kpi-er-val', base: 38, range: 4, suffix: 'min', html: true },
    { id: 'kpi-water-val', base: 84, range: 2, suffix: '%', html: true },
    { id: 'kpi-sat-val', base: 67, range: 2, suffix: '%' },
    { id: 'kpi-energy-val', base: 2.4, range: 0.1, suffix: 'GW', html: true, float: true },
    { id: 'kpi-311-val', base: 1847, range: 50, suffix: '', format: true },
    { id: 'kpi-crime-val', base: 72, range: 2, suffix: '' },
  ];

  setInterval(() => {
    kpis.forEach(kpi => {
      const el = document.getElementById(kpi.id);
      if (!el) return;
      const delta = (Math.random() - 0.5) * kpi.range;
      let val = kpi.float
        ? (kpi.base + delta).toFixed(1)
        : Math.round(kpi.base + delta);
      if (kpi.format) val = val.toLocaleString();

      if (kpi.html) {
        el.innerHTML = `${val}<span class="kpi-unit">${kpi.suffix}</span>`;
      } else {
        el.textContent = val + kpi.suffix;
      }
    });
  }, 8000);
}

// ─── AI BRIEFING ──────────────────────────────────────────────────
const BRIEFING_TEXT = `Good evening! Here's your AI-generated city intelligence briefing for Bengaluru.

🔴 Critical: Whitefield AQI hit 187 — 3rd consecutive day above hazardous threshold. Correlated 34% spike in respiratory ER visits. Immediate air quality response recommended.

⚡ Alert: South Bengaluru grid at 96% load capacity. Demand forecast exceeds safe threshold in ~4 hours without load balancing intervention.

🚌 Transit: On-time rate 73% — below 80% target. Route 500C and 335E overcrowded. 22 bus redeployment recommended.

😊 Positive: Healthcare satisfaction up 3 points. Jayanagar PHC health camps rated 4.7/5 by 1,200 citizens.

📊 AI Recommendation: Prioritize AQI + grid response today. Transit optimization can follow this week.`;

function initBriefing() {
  const el = document.getElementById('ai-briefing');
  if (!el || State.briefingTyped) return;

  let i = 0;
  const speed = 18;
  State.briefingTyped = true;

  function typeNext() {
    if (i < BRIEFING_TEXT.length) {
      el.innerHTML = `<div class="briefing-typing">${BRIEFING_TEXT.substring(0, i).replace(/\n/g, '<br>')}</div>`;
      i++;
      setTimeout(typeNext, speed + (Math.random() * 10));
    } else {
      el.innerHTML = `<div>${BRIEFING_TEXT.replace(/\n/g, '<br>')}</div>`;
    }
  }

  setTimeout(typeNext, 1200);
}

// ─── AI CHAT ──────────────────────────────────────────────────────
function initChat() {
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const clearBtn = document.getElementById('clear-chat-btn');

  sendBtn.addEventListener('click', sendChatMessage);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  });

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });

  document.querySelectorAll('.prompt-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.prompt;
      sendChatMessage();
    });
  });

  clearBtn.addEventListener('click', () => {
    const msgs = document.getElementById('chat-messages');
    // Keep only first welcome message
    while (msgs.children.length > 1) msgs.removeChild(msgs.lastChild);
    State.chatHistory = [];
  });

  // Adv tabs
  document.querySelectorAll('.adv-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.adv-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || State.isAITyping) return;

  input.value = '';
  input.style.height = 'auto';

  addChatMessage('user', text);
  showThinking();

  const delay = 800 + Math.random() * 1200;
  setTimeout(() => {
    removeThinking();
    const response = getAIResponse(text);
    typeAIMessage(response);
    updateAILatency();
  }, delay);
}

function addChatMessage(role, text, sources = [], confidence = null) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;

  if (role === 'user') {
    div.innerHTML = `
      <div class="msg-avatar user-msg-avatar">SK</div>
      <div class="msg-bubble">${escapeHtml(text)}</div>
    `;
  } else {
    const sourcesHtml = sources.length
      ? `<div class="msg-sources">${sources.map(s => `<span class="source-chip"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>${s}</span>`).join('')}${confidence ? `<span class="source-chip">Confidence: ${confidence}%</span>` : ''}</div>`
      : '';
    div.innerHTML = `
      <div class="msg-avatar ai-avatar"><span>⬡</span></div>
      <div class="msg-bubble">
        <div class="msg-header">
          <span class="msg-sender">CivicMind AI</span>
          <span class="msg-model">Gemini 2.0 Pro</span>
        </div>
        <div class="msg-text" id="typing-target"></div>
        ${sourcesHtml}
      </div>
    `;
  }

  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  lucide.createIcons();
  return div;
}

function showThinking() {
  State.isAITyping = true;
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';
  div.id = 'thinking-msg';
  div.innerHTML = `
    <div class="msg-avatar ai-avatar"><span>⬡</span></div>
    <div class="msg-bubble">
      <div class="msg-thinking">
        <div class="thinking-dot"></div>
        <div class="thinking-dot"></div>
        <div class="thinking-dot"></div>
      </div>
    </div>
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeThinking() {
  const t = document.getElementById('thinking-msg');
  if (t) t.remove();
}

function typeAIMessage(response) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';

  const sourcesHtml = (response.sources || []).map(s =>
    `<span class="source-chip">📌 ${s}</span>`
  ).join('');

  div.innerHTML = `
    <div class="msg-avatar ai-avatar"><span>⬡</span></div>
    <div class="msg-bubble">
      <div class="msg-header">
        <span class="msg-sender">CivicMind AI</span>
        <span class="msg-model">Gemini 2.0 Pro</span>
      </div>
      <div class="msg-body-target"></div>
      <div class="msg-sources" style="margin-top:10px">${sourcesHtml}${response.confidence ? `<span class="source-chip">🎯 Confidence: ${response.confidence}%</span>` : ''}</div>
    </div>
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;

  const target = div.querySelector('.msg-body-target');
  let i = 0;
  const rawText = response.text;
  const chunkSize = 3;

  function typeChunk() {
    if (i < rawText.length) {
      i = Math.min(i + chunkSize, rawText.length);
      const partial = rawText.substring(0, i);
      target.innerHTML = formatMarkdown(partial);
      msgs.scrollTop = msgs.scrollHeight;
      setTimeout(typeChunk, 12);
    } else {
      State.isAITyping = false;
    }
  }
  typeChunk();
}

function formatMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(255,255,255,0.08);padding:1px 5px;border-radius:3px;font-size:12px">$1</code>')
    .replace(/\|(.+)\|/g, match => {
      const cols = match.split('|').filter(c => c.trim());
      return `<div style="font-family:monospace;font-size:11px;padding:2px 0;">${cols.join(' · ')}</div>`;
    })
    .replace(/^\d\. (.+)/gm, '<div style="margin:3px 0">→ $1</div>')
    .replace(/^→ (.+)/gm, '<div style="margin:3px 0;color:#22d3ee">→ $1</div>')
    .replace(/\n/g, '<br>');
}

function getAIResponse(text) {
  const lower = text.toLowerCase();
  if (lower.includes('air') || lower.includes('aqi') || lower.includes('pollution') || lower.includes('quality')) {
    return AI_RESPONSES['air quality'];
  } else if (lower.includes('health') || lower.includes('hospital') || lower.includes('er') || lower.includes('medical')) {
    return AI_RESPONSES['healthcare'];
  } else if (lower.includes('transit') || lower.includes('bus') || lower.includes('delay') || lower.includes('transport')) {
    return AI_RESPONSES['transit'];
  } else if (lower.includes('sentiment') || lower.includes('feedback') || lower.includes('citizen') || lower.includes('complaint')) {
    return AI_RESPONSES['sentiment'];
  } else if (lower.includes('impact') || lower.includes('investment') || lower.includes('infrastructure')) {
    return AI_RESPONSES['impact'];
  } else {
    // Generic response
    return {
      text: `I've analyzed the available data streams for your query: **"${text}"**\n\nBased on cross-domain analysis of Bengaluru's civic data:\n\n**Key Finding:** The city's current civic health score is **68/100** — moderate overall, with critical issues in air quality and energy demand requiring immediate attention.\n\n**Recommended next steps:**\n→ Review the Decision Advisor for prioritized action items\n→ Check Predictive Analytics for trend forecasting\n→ Use Community Insights to see district-level patterns\n\nFor more specific analysis, try asking about a particular domain: transportation, air quality, healthcare, utilities, or citizen sentiment.`,
      sources: ['City Intelligence Database', 'Multi-domain AI Model'],
      confidence: 76
    };
  }
}

function updateAILatency() {
  const latency = (0.8 + Math.random() * 1.2).toFixed(1);
  const el = document.getElementById('ai-latency');
  if (el) el.textContent = `${latency}s avg`;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ─── ANALYTICS CHARTS ─────────────────────────────────────────────
function initAnalytics() {
  // Main chart
  updateMainChart('transport');

  // Secondary charts
  initSecondaryCharts();
}

function updateMainChart(domain) {
  State.currentDomain = domain;
  const d = CHART_DOMAIN_DATA[domain];

  document.getElementById('main-chart-title').textContent = d.title;
  document.getElementById('main-chart-subtitle').textContent = d.subtitle;

  // Update model metadata
  const meta = document.getElementById('model-meta');
  if (meta) {
    meta.innerHTML = `
      <div class="meta-row"><span class="meta-key">Algorithm</span><span class="meta-val">${d.metaAlgorithm}</span></div>
      <div class="meta-row"><span class="meta-key">Accuracy (MAPE)</span><span class="meta-val good">${d.metaAccuracy}</span></div>
      <div class="meta-row"><span class="meta-key">Last Trained</span><span class="meta-val">${d.metaLastTrained}</span></div>
      <div class="meta-row"><span class="meta-key">Training Data</span><span class="meta-val">${d.metaDataset}</span></div>
      <div class="meta-row"><span class="meta-key">Features Used</span><span class="meta-val">${d.metaFeatures}</span></div>
      <div class="meta-row"><span class="meta-key">Deployment</span><span class="meta-val">Cloud Run · Vertex AI</span></div>
    `;
  }

  const ctx = document.getElementById('main-forecast-chart');
  if (!ctx) return;

  if (State.charts.main) {
    State.charts.main.destroy();
  }

  State.charts.main = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Actual',
          data: d.actual,
          borderColor: d.color,
          backgroundColor: `${d.color}18`,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: d.color,
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Forecast',
          data: d.forecast,
          borderColor: '#06b6d4',
          backgroundColor: 'rgba(6,182,212,0.08)',
          borderWidth: 2,
          borderDash: [5, 3],
          pointRadius: 3,
          pointBackgroundColor: '#06b6d4',
          fill: false,
          tension: 0.4,
        },
        {
          label: 'Upper CI',
          data: d.forecastUpper,
          borderColor: 'rgba(6,182,212,0.2)',
          backgroundColor: 'rgba(6,182,212,0.08)',
          borderWidth: 1,
          borderDash: [2, 4],
          pointRadius: 0,
          fill: '+1',
          tension: 0.4,
        },
        {
          label: 'Lower CI',
          data: d.forecastLower,
          borderColor: 'rgba(6,182,212,0.2)',
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderDash: [2, 4],
          pointRadius: 0,
          fill: false,
          tension: 0.4,
        },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: { usePointStyle: true, padding: 16, font: { size: 11 } }
        },
        tooltip: {
          backgroundColor: 'rgba(13,21,41,0.95)',
          borderColor: 'rgba(99,154,255,0.3)',
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: ctx => ctx.parsed.y !== null ? `${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()} ${d.unit}` : null
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(99,154,255,0.06)' },
          ticks: { font: { size: 11 }, maxTicksLimit: 10 }
        },
        y: {
          grid: { color: 'rgba(99,154,255,0.06)' },
          ticks: { font: { size: 11 }, callback: v => v.toLocaleString() }
        }
      }
    }
  });
}

function initSecondaryCharts() {
  // Historical vs Predicted
  const ctx1 = document.getElementById('secondary-chart-1');
  if (ctx1) {
    const labels = generateDateLabels(7);
    new Chart(ctx1, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Actual', data: [890,920,870,945,1010,980,850], backgroundColor: 'rgba(37,99,235,0.6)', borderRadius: 4 },
          { label: 'Predicted', data: [910,905,890,940,1020,970,860], backgroundColor: 'rgba(6,182,212,0.4)', borderRadius: 4 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, labels: { font: { size: 10 }, padding: 8 } }, tooltip: { enabled: true } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 9 } } },
          y: { grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 9 } } }
        }
      }
    });
  }

  // Feature Importance
  const ctx2 = document.getElementById('secondary-chart-2');
  if (ctx2) {
    new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: ['Holiday', 'Weather', 'Prev. day', 'Time of day', 'Route cap.', 'AQI'],
        datasets: [{
          label: 'Importance',
          data: [0.28, 0.22, 0.19, 0.15, 0.10, 0.06],
          backgroundColor: ['#2563eb','#3b82f6','#60a5fa','#06b6d4','#22d3ee','#67e8f9'].map(c => c + 'bb'),
          borderRadius: 4,
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 9 } } },
          y: { grid: { display: false }, ticks: { font: { size: 9 } } }
        }
      }
    });
  }

  // Error Distribution
  const ctx3 = document.getElementById('secondary-chart-3');
  if (ctx3) {
    const errorBins = [-12,-10,-8,-6,-4,-2,0,2,4,6,8,10,12];
    const bellCurve = errorBins.map(x => Math.round(80 * Math.exp(-0.5 * (x/4) ** 2)));
    new Chart(ctx3, {
      type: 'bar',
      data: {
        labels: errorBins.map(v => `${v > 0 ? '+' : ''}${v}%`),
        datasets: [{
          label: 'Frequency',
          data: bellCurve,
          backgroundColor: 'rgba(16,185,129,0.5)',
          borderColor: '#10b981',
          borderWidth: 1,
          borderRadius: 2,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 9 } } },
          y: { grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 9 } } }
        }
      }
    });
  }
}

// ─── INSIGHTS CHARTS ──────────────────────────────────────────────
function initInsights() {
  // Sentiment Radar
  const radarCtx = document.getElementById('sentiment-radar-chart');
  if (radarCtx) {
    new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: ['Transportation', 'Environment', 'Healthcare', 'Utilities', 'Public Safety', 'Green Spaces', 'Digital Services'],
        datasets: [
          {
            label: 'Current Score',
            data: [54, 49, 72, 61, 72, 44, 68],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37,99,235,0.15)',
            borderWidth: 2,
            pointBackgroundColor: '#2563eb',
            pointRadius: 4,
          },
          {
            label: 'Target Score',
            data: [80, 75, 85, 78, 80, 70, 80],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16,185,129,0.08)',
            borderWidth: 1.5,
            borderDash: [4, 3],
            pointBackgroundColor: '#10b981',
            pointRadius: 3,
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, labels: { font: { size: 11 }, padding: 12 } } },
        scales: {
          r: {
            min: 0, max: 100,
            ticks: { stepSize: 25, font: { size: 9 }, color: '#4a6080', backdropColor: 'transparent' },
            grid: { color: 'rgba(99,154,255,0.1)' },
            angleLines: { color: 'rgba(99,154,255,0.1)' },
            pointLabels: { font: { size: 11 }, color: '#8fa3bf' }
          }
        }
      }
    });
  }

  // Sentiment Trend
  const trendCtx = document.getElementById('sentiment-trend-chart');
  if (trendCtx) {
    const months = ['Apr', 'May', 'Jun', 'Jul'];
    new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Transport',   data: [60, 57, 55, 54], borderColor: '#3b82f6', tension: 0.4, pointRadius: 4, borderWidth: 2, fill: false },
          { label: 'Environment', data: [58, 55, 52, 49], borderColor: '#10b981', tension: 0.4, pointRadius: 4, borderWidth: 2, fill: false },
          { label: 'Healthcare',  data: [65, 67, 70, 72], borderColor: '#ef4444', tension: 0.4, pointRadius: 4, borderWidth: 2, fill: false },
          { label: 'Utilities',   data: [62, 61, 62, 61], borderColor: '#f59e0b', tension: 0.4, pointRadius: 4, borderWidth: 2, fill: false },
          { label: 'Safety',      data: [68, 70, 71, 72], borderColor: '#8b5cf6', tension: 0.4, pointRadius: 4, borderWidth: 2, fill: false },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, labels: { usePointStyle: true, font: { size: 11 }, padding: 14 } } },
        scales: {
          x: { grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 11 } } },
          y: { min: 40, max: 100, grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 11 } } }
        }
      }
    });
  }

  // Zone Doughnut
  const doughnutCtx = document.getElementById('zone-doughnut-chart');
  if (doughnutCtx) {
    new Chart(doughnutCtx, {
      type: 'doughnut',
      data: {
        labels: ['Whitefield', 'Electronic City', 'Koramangala', 'Jayanagar', 'Other Zones'],
        datasets: [{
          data: [28, 21, 18, 16, 17],
          backgroundColor: ['#ef4444bb','#f59e0bbb','#3b82f6bb','#8b5cf6bb','#10b981bb'],
          borderWidth: 0,
          hoverOffset: 6,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { display: true, position: 'right', labels: { usePointStyle: true, font: { size: 11 }, padding: 10 } }
        }
      }
    });
  }
}

// ─── DECISION ADVISOR ─────────────────────────────────────────────
function initAdvisor() {
  const list = document.getElementById('recommendation-list');
  list.innerHTML = '';

  RECOMMENDATIONS.forEach(rec => {
    const card = document.createElement('div');
    card.className = 'rec-card';
    card.innerHTML = `
      <div class="rec-header">
        <span class="rec-urgency ${rec.urgency}">${rec.urgency}</span>
        <div class="rec-domain" style="font-size:11px;color:var(--text-muted)">${rec.domain}</div>
        <div class="rec-title">${rec.title}</div>
      </div>
      <div class="rec-body">${rec.body}</div>
      <div class="rec-metrics">
        <div class="rec-metric">
          <span class="rec-metric-label">Impact</span>
          <span class="rec-metric-val" style="color:${rec.impact > 80 ? '#10b981' : rec.impact > 65 ? '#f59e0b' : '#ef4444'}">${rec.impact}/100</span>
        </div>
        <div class="rec-metric">
          <span class="rec-metric-label">Confidence</span>
          <span class="rec-metric-val">${rec.confidence}%</span>
        </div>
        <div class="rec-metric">
          <span class="rec-metric-label">Population</span>
          <span class="rec-metric-val">${rec.population}</span>
        </div>
        <div class="rec-metric">
          <span class="rec-metric-label">Resources</span>
          <span class="rec-metric-val">${rec.resources}</span>
        </div>
        <div class="rec-metric">
          <span class="rec-metric-label">Act by</span>
          <span class="rec-metric-val">${rec.urgency_days === 0 ? 'Now' : rec.urgency_days === 1 ? 'Tomorrow' : `${rec.urgency_days} days`}</span>
        </div>
      </div>
      <div class="rec-actions">
        <button class="btn btn-primary btn-sm">Schedule Action</button>
        <button class="btn btn-ghost btn-sm">Generate Report</button>
        <button class="btn btn-ghost btn-sm explain-btn" data-id="${rec.id}">Why AI? →</button>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('explain-btn') || e.target.closest('.explain-btn')) {
        showExplainability(rec);
      } else {
        selectRecommendation(card, rec);
      }
    });

    list.appendChild(card);
  });

  // Populate impact matrix
  populateImpactMatrix();
}

function selectRecommendation(card, rec) {
  document.querySelectorAll('.rec-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  showExplainability(rec);
}

function showExplainability(rec) {
  const content = document.getElementById('explain-content');
  content.innerHTML = `
    <div style="margin-bottom:12px">
      <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:4px">${rec.title}</div>
      <div style="font-size:11px;color:var(--text-muted)">Feasibility: ${rec.feasibility}/100 · Impact: ${rec.impact}/100</div>
    </div>
    <div style="font-size:11px;color:var(--text-secondary);margin-bottom:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.07em">Data-Driven Rationale</div>
    ${rec.explain.map(f => `
      <div class="explain-fact">
        <div class="explain-fact-icon">${f.icon}</div>
        <div class="explain-fact-text">${f.text}</div>
      </div>
    `).join('')}
  `;
}

function populateImpactMatrix() {
  const plot = document.getElementById('impact-matrix');
  if (!plot) return;

  const colors = {critical:'#ef4444', high:'#f59e0b', medium:'#3b82f6', low:'#10b981'};

  RECOMMENDATIONS.forEach(rec => {
    const dot = document.createElement('div');
    dot.className = 'matrix-dot';
    dot.style.left = `${rec.matrix.x}%`;
    dot.style.top = `${100 - rec.matrix.y}%`;
    dot.style.background = colors[rec.urgency];
    dot.style.boxShadow = `0 0 8px ${colors[rec.urgency]}`;

    const label = document.createElement('div');
    label.className = 'matrix-dot-label';
    label.textContent = rec.domain.split(' ')[1];
    dot.appendChild(label);

    dot.addEventListener('click', () => {
      showExplainability(rec);
      showToast(`Viewing: ${rec.title}`, 'info');
    });

    plot.appendChild(dot);
  });
}

// ─── DATA SOURCES ─────────────────────────────────────────────────
function initDataSources() {
  const grid = document.getElementById('sources-grid');
  grid.innerHTML = '';

  DATA_SOURCES.forEach(src => {
    const card = document.createElement('div');
    card.className = 'source-card';

    const statusClass = src.status === 'live' ? 'status-live' :
                        src.status === 'delay' ? 'status-delay' : 'status-error';
    const statusLabel = src.status === 'live' ? '● Live' :
                        src.status === 'delay' ? '● Delayed' : '● Error';

    card.innerHTML = `
      <div class="source-header">
        <div class="source-icon" style="background:${src.iconBg}; color:${src.iconColor}">
          <i data-lucide="${src.icon}"></i>
        </div>
        <div>
          <div class="source-name">${src.name}</div>
          <div class="source-type">${src.type}</div>
        </div>
      </div>
      <div class="source-status ${statusClass}">
        <div class="source-status-dot"></div>
        ${statusLabel === '● Live' ? 'Live' : statusLabel === '● Delayed' ? 'Delayed' : 'Error'}
      </div>
      <div class="source-stats">
        <div class="source-stat-item">
          <span class="source-stat-label">Records</span>
          <span class="source-stat-val">${src.records}</span>
        </div>
        <div class="source-stat-item">
          <span class="source-stat-label">Frequency</span>
          <span class="source-stat-val" style="font-size:12px">${src.frequency}</span>
        </div>
        <div class="source-stat-item">
          <span class="source-stat-label">Quality</span>
          <span class="source-stat-val">${src.quality}%</span>
        </div>
      </div>
      <div class="quality-bar-track">
        <div class="quality-bar" style="width:${src.quality}%"></div>
      </div>
    `;

    grid.appendChild(card);
  });

  lucide.createIcons();
}

// ─── REPORTS ──────────────────────────────────────────────────────
function initReports() {
  // Reports list
  const list = document.getElementById('reports-list');
  list.innerHTML = '';
  REPORTS.forEach(r => {
    const item = document.createElement('div');
    item.className = 'report-item';
    item.innerHTML = `
      <div class="report-icon" style="background:${r.iconBg}; color:${r.iconColor}">
        <i data-lucide="${r.icon}"></i>
      </div>
      <div class="report-info">
        <div class="report-name">${r.name}</div>
        <div class="report-meta">${r.date} · ${r.type} Report</div>
      </div>
      <div class="report-size">${r.size}</div>
    `;
    item.addEventListener('click', () => showToast(`Opening: ${r.name}`, 'info'));
    list.appendChild(item);
  });

  // Alert rules
  const alertList = document.getElementById('alert-rules');
  alertList.innerHTML = '';
  ALERT_RULES.forEach(rule => {
    const item = document.createElement('div');
    item.className = 'alert-rule';
    item.innerHTML = `
      <div class="alert-rule-icon">${rule.emoji}</div>
      <div class="alert-rule-info">
        <div class="alert-rule-name">${rule.name}</div>
        <div class="alert-rule-cond">${rule.cond}</div>
      </div>
      <div class="alert-rule-toggle ${rule.active ? 'active' : ''}"></div>
    `;
    const toggle = item.querySelector('.alert-rule-toggle');
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      const isActive = toggle.classList.contains('active');
      showToast(`Alert ${isActive ? 'enabled' : 'disabled'}: ${rule.name}`, isActive ? 'success' : 'info');
    });
    alertList.appendChild(item);
  });

  // Schedule toggles
  document.querySelectorAll('.schedule-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
    });
  });

  lucide.createIcons();
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────
function initNotifications() {
  const btn = document.getElementById('notification-btn');
  const panel = document.getElementById('notif-panel');

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== btn) {
      panel.classList.remove('open');
    }
  });

  document.getElementById('mark-all-read').addEventListener('click', () => {
    document.querySelectorAll('.notif-item').forEach(i => i.classList.remove('unread'));
    document.querySelectorAll('.notif-dot').forEach(d => d.style.opacity = '0');
    document.getElementById('notif-count').style.display = 'none';
    panel.classList.remove('open');
    showToast('All notifications marked as read', 'success');
  });
}

// ─── EXPORTS ──────────────────────────────────────────────────────
function initExports() {
  const exportActions = {
    'export-pdf-btn': 'PDF Report generation initiated — report will be ready in ~30 seconds',
    'export-csv-btn': 'CSV data export started — downloading 48,231 records',
    'export-json-btn': 'JSON API endpoint activated — data stream ready at /api/v1/export',
    'export-looker-btn': 'Connecting to Looker Studio — dashboard will open in new tab',
  };

  Object.entries(exportActions).forEach(([id, msg]) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => showToast(msg, 'success'));
  });

  const exportMainBtn = document.getElementById('export-chat-btn');
  if (exportMainBtn) exportMainBtn.addEventListener('click', () => showToast('Chat conversation exported as PDF', 'success'));
}

// ─── ANOMALY BANNER ───────────────────────────────────────────────
function initAnomalyBanner() {
  const closeBtn = document.getElementById('anomaly-close-btn');
  const banner = document.getElementById('anomaly-banner');
  const actionBtn = document.getElementById('anomaly-action-btn');

  closeBtn.addEventListener('click', () => {
    banner.style.display = 'none';
  });

  actionBtn.addEventListener('click', () => {
    switchModule('advisor');
    banner.style.display = 'none';
    showToast('Decision Advisor opened with AQI incident loaded', 'info');
  });

  // Rotate anomaly messages
  const anomalies = [
    'Air quality index spiked 42% above baseline in Whitefield district — automated alert dispatched.',
    'Energy grid demand at 96% capacity in South Bengaluru — load balancing recommended.',
    'ER wait times at Victoria Hospital exceeded 60 minutes — overflow protocol suggested.',
    'Transit on-time rate dropped to 65% on Route 500C — fleet redeployment triggered.',
  ];

  let anomalyIdx = 0;
  setInterval(() => {
    anomalyIdx = (anomalyIdx + 1) % anomalies.length;
    const msg = document.getElementById('anomaly-message');
    if (msg && banner.style.display !== 'none') {
      msg.textContent = anomalies[anomalyIdx];
    }
  }, 18000);
}

// ─── TOAST UTILITY ────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✅', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fade-out 0.3s ease forwards';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
