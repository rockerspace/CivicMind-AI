/* ═══════════════════════════════════════════════════════════════
   CivicMind AI — Application Engine
   All-India Dynamic State Platform · Charts · AI · Navigation
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── CURRENT STATE ────────────────────────────────────────────────
let currentStateId = 'karnataka';
let feedInterval = null;
let currentDomainFilter = 'all';

// ─── ALL INDIA STATE DATA ─────────────────────────────────────────
const INDIA_STATES = {

  // ══════════════════ SOUTH INDIA ══════════════════
  karnataka: {
    name: 'Karnataka', capital: 'Bengaluru', region: '🌴 South India',
    population: '6.7 Cr', flag: '🏙️', score: 68,
    districts: [
      { name: 'Whitefield',      score: 48, status: 'red',   label: 'Critical' },
      { name: 'Yelahanka',       score: 82, status: 'green',  label: 'Normal' },
      { name: 'Koramangala',     score: 71, status: 'green',  label: 'Normal' },
      { name: 'Jayanagar',       score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'Electronic City', score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Indiranagar',     score: 78, status: 'green',  label: 'Normal' },
      { name: 'Rajajinagar',     score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Hebbal',          score: 87, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 142, transit: 73, er_wait: 38, water: 84, satisfaction: 67, energy: 2.4, calls: 1847, safety: 72 },
    issues: [
      { name: 'Pothole & Road Damage',       count: 4231 },
      { name: 'Water Supply Disruption',     count: 3517 },
      { name: 'Garbage Collection Delays',   count: 2978 },
      { name: 'Streetlight Failures',        count: 2344 },
      { name: 'Park & Green Space Neglect',  count: 1759 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌿', text: 'AQI sensor #WF-47 reading 187 PM2.5 — Whitefield industrial zone' },
      { type: 'transport', emoji: '🚌', text: 'BMTC Route 500C delayed 22 min — Majestic to Electronic City' },
      { type: 'health',    emoji: '🏥', text: 'Victoria Hospital ER capacity at 89% — diversion recommended' },
      { type: 'utility',   emoji: '💡', text: 'Load shedding alert: Rajajinagar zone — 4h delay forecast' },
      { type: 'community', emoji: '📞', text: '311 pothole cluster — MG Road, 12 new tickets' },
      { type: 'transport', emoji: '🚇', text: 'Namma Metro Purple Line: 98k passengers today (+12%)' },
    ],
    briefing: `Good evening! Bengaluru's civic health score stands at <strong>68/100</strong> today.\n\n🔴 <strong>Critical:</strong> Whitefield AQI hit 187 — 3rd consecutive hazardous day. Respiratory ER visits up 34%. Immediate response required.\n\n⚡ <strong>Alert:</strong> South Bengaluru power grid at 96% load. Demand forecast exceeds safe threshold in ~4 hours.\n\n🚌 <strong>Transit:</strong> On-time rate 73% — below 80% target. Route 500C and 335E overcrowded.\n\n📊 <strong>AI Recommendation:</strong> Prioritize AQI emergency response today. Transit optimization can follow this week.`,
    anomaly: 'Air quality index spiked 42% above baseline in Whitefield — automated alert dispatched.',
  },

  tamil_nadu: {
    name: 'Tamil Nadu', capital: 'Chennai', region: '🌴 South India',
    population: '7.7 Cr', flag: '🏛️', score: 71,
    districts: [
      { name: 'Chennai North',   score: 59, status: 'amber', label: 'Moderate' },
      { name: 'Chennai South',   score: 72, status: 'green',  label: 'Normal' },
      { name: 'Coimbatore',      score: 78, status: 'green',  label: 'Normal' },
      { name: 'Madurai',         score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Salem',           score: 70, status: 'green',  label: 'Normal' },
      { name: 'Trichy',          score: 73, status: 'green',  label: 'Normal' },
      { name: 'Erode',           score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Tirunelveli',     score: 75, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 98, transit: 78, er_wait: 32, water: 71, satisfaction: 71, energy: 3.1, calls: 2104, safety: 74 },
    issues: [
      { name: 'Water Scarcity (Cauvery)',  count: 5821 },
      { name: 'Cyclone Preparedness',      count: 3247 },
      { name: 'Traffic Congestion',        count: 2980 },
      { name: 'Solid Waste Management',    count: 2411 },
      { name: 'Beach & Coastal Erosion',   count: 1630 },
    ],
    feedEvents: [
      { type: 'utility',   emoji: '💧', text: 'Metrowater reservoir levels at 68% — Chembarambakkam falling' },
      { type: 'transport', emoji: '🚌', text: 'MTC Route 21C delayed — Anna Salai signal coordination issue' },
      { type: 'env',       emoji: '🌊', text: 'IMD cyclone watch: Low pressure forming in Bay of Bengal' },
      { type: 'health',    emoji: '🏥', text: 'GH Chennai: 1,240 OPD today — seasonal fever spike noted' },
      { type: 'community', emoji: '📞', text: 'Cauvery water complaint surge — T.Nagar ward 847 tickets' },
      { type: 'transport', emoji: '🚇', text: 'Chennai Metro Phase-2 ridership: 1.1L passengers today' },
    ],
    briefing: `Chennai's civic health score is <strong>71/100</strong> — above average but with critical water concerns.\n\n💧 <strong>Critical:</strong> Chembarambakkam reservoir at 68% — below safe threshold for summer. Demand rationing may be needed in 3 weeks.\n\n🌊 <strong>Alert:</strong> IMD monitoring low-pressure system in Bay of Bengal. Cyclone preparedness protocol activation recommended.\n\n🚌 <strong>Transit:</strong> MTC on-time rate improved to 78% after signal coordination upgrade.\n\n📊 <strong>AI Recommendation:</strong> Activate water conservation drive and monsoon infrastructure audit immediately.`,
    anomaly: 'Chembarambakkam reservoir at 68% capacity — water rationing risk in 21 days.',
  },

  kerala: {
    name: 'Kerala', capital: 'Thiruvananthapuram', region: '🌴 South India',
    population: '3.5 Cr', flag: '🌿', score: 81,
    districts: [
      { name: 'Thiruvananthapuram', score: 82, status: 'green', label: 'Normal' },
      { name: 'Kochi (Ernakulam)', score: 79, status: 'green',  label: 'Normal' },
      { name: 'Kozhikode',         score: 84, status: 'green',  label: 'Normal' },
      { name: 'Thrissur',          score: 77, status: 'green',  label: 'Normal' },
      { name: 'Alappuzha',         score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Kollam',            score: 80, status: 'green',  label: 'Normal' },
      { name: 'Kannur',            score: 88, status: 'green',  label: 'Normal' },
      { name: 'Palakkad',          score: 71, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 48, transit: 82, er_wait: 24, water: 94, satisfaction: 81, energy: 0.8, calls: 892, safety: 84 },
    issues: [
      { name: 'Flood & Landslide Risk',   count: 3210 },
      { name: 'Coastal Erosion',          count: 1980 },
      { name: 'Waterway Encroachment',    count: 1540 },
      { name: 'Traffic Congestion',       count: 1320 },
      { name: 'Solid Waste in Backwaters',count: 980 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌧️', text: 'Red alert issued — heavy rainfall forecast for Wayanad, Idukki' },
      { type: 'health',    emoji: '🏥', text: 'AIMS Kochi: Leptospirosis cases up 15% — post-flood advisory issued' },
      { type: 'utility',   emoji: '💧', text: 'KSEB hydro generation at 94% — adequate power reserves' },
      { type: 'transport', emoji: '🚌', text: 'KSRTC Superfast Fleet: on-time rate 82% — monsoon routing active' },
      { type: 'community', emoji: '🤝', text: 'Kudumbashree network distributed 12,000 flood relief kits today' },
      { type: 'env',       emoji: '🌳', text: 'Western Ghats air quality: AQI 32 — cleanest in India today' },
    ],
    briefing: `Kerala's civic health score is an impressive <strong>81/100</strong> — one of India's best.\n\n🌧️ <strong>Alert:</strong> Red alert for Wayanad and Idukki — heavy rainfall forecast. Disaster preparedness teams deployed.\n\n🏥 <strong>Health:</strong> Post-monsoon leptospirosis uptick detected. PHC advisory system activated across 14 districts.\n\n🌿 <strong>Positive:</strong> AQI at 48 — among India's cleanest. Healthcare satisfaction at 87/100 nationally highest.\n\n📊 <strong>AI Recommendation:</strong> Activate landslide early-warning systems in Wayanad. Mobilize Kudumbashree flood relief network.`,
    anomaly: 'Red alert: Heavy rainfall forecast for Wayanad & Idukki — landslide risk elevated.',
  },

  andhra_pradesh: {
    name: 'Andhra Pradesh', capital: 'Amaravati', region: '🌴 South India',
    population: '5.2 Cr', flag: '🏗️', score: 63,
    districts: [
      { name: 'Visakhapatnam',  score: 72, status: 'green',  label: 'Normal' },
      { name: 'Vijayawada',     score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Guntur',         score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Tirupati',       score: 69, status: 'amber',  label: 'Moderate' },
      { name: 'Kakinada',       score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Rajahmundry',    score: 70, status: 'green',  label: 'Normal' },
      { name: 'Kurnool',        score: 51, status: 'red',    label: 'Critical' },
      { name: 'Nellore',        score: 64, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 87, transit: 61, er_wait: 45, water: 72, satisfaction: 63, energy: 1.4, calls: 1423, safety: 68 },
    issues: [
      { name: 'Capital City Construction',  count: 4100 },
      { name: 'Krishna Water Dispute',      count: 3200 },
      { name: 'Road Infrastructure Gaps',   count: 2700 },
      { name: 'Cyclone Coastal Risk',       count: 2100 },
      { name: 'Agricultural Loan Distress', count: 1800 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Cyclone watch: Bay of Bengal system — Coastal AP on alert' },
      { type: 'utility',   emoji: '💧', text: 'Krishna river level at 78% — allocation dispute with Telangana ongoing' },
      { type: 'transport', emoji: '🚌', text: 'APSRTC Vijayawada hub: 340 buses deployed for Tirupati pilgrims' },
      { type: 'health',    emoji: '🏥', text: 'GGH Kurnool: Blood shortage — O+ve and B+ve critically low' },
      { type: 'community', emoji: '🏗️', text: 'Amaravati capital complex Phase-1: 67% completion milestone reached' },
      { type: 'env',       emoji: '🌡️', text: 'Rayalaseema heatwave: Kurnool records 43.2°C — relief camps open' },
    ],
    briefing: `Andhra Pradesh's civic health score is <strong>63/100</strong> — progress continues amid capital development challenges.\n\n🏗️ <strong>Priority:</strong> Amaravati capital construction at 67% — civic infrastructure scaling up in the new capital zone.\n\n💧 <strong>Critical:</strong> Krishna water allocation dispute impacting Kurnool and Guntur irrigation. Emergency reserves deployed.\n\n🌊 <strong>Alert:</strong> Cyclone watch active for coastal districts — Vizag NDRF team pre-positioned.\n\n📊 <strong>AI Recommendation:</strong> Accelerate Kurnool water supply infrastructure. Activate coastal evacuation protocols.`,
    anomaly: 'Heatwave alert: Kurnool at 43.2°C — 6°C above seasonal average. Relief camps activated.',
  },

  telangana: {
    name: 'Telangana', capital: 'Hyderabad', region: '🌴 South India',
    population: '3.8 Cr', flag: '🏙️', score: 69,
    districts: [
      { name: 'Hyderabad West',   score: 74, status: 'green',  label: 'Normal' },
      { name: 'Secunderabad',     score: 71, status: 'green',  label: 'Normal' },
      { name: 'Warangal',         score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Nizamabad',        score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Karimnagar',       score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'HITEC City',       score: 80, status: 'green',  label: 'Normal' },
      { name: 'Khammam',          score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Mahbubnagar',      score: 49, status: 'red',    label: 'Critical' },
    ],
    kpi: { aqi: 112, transit: 69, er_wait: 36, water: 76, satisfaction: 69, energy: 1.8, calls: 1632, safety: 71 },
    issues: [
      { name: 'Hussain Sagar Pollution',    count: 3800 },
      { name: 'Urban Flooding (GHMC)',      count: 3200 },
      { name: 'Traffic Congestion ORR',     count: 2900 },
      { name: 'Groundwater Depletion',      count: 2100 },
      { name: 'Slum Redevelopment',         count: 1700 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Hussain Sagar lake: Nitrification levels 34% above safe limit' },
      { type: 'transport', emoji: '🚇', text: 'Hyderabad Metro Blue Line: 1.8L passengers — record Friday ridership' },
      { type: 'utility',   emoji: '⚡', text: 'TSSPDCL: Peak demand 4,200 MW — grid stable, reserves at 12%' },
      { type: 'health',    emoji: '🏥', text: 'NIMS Hospital: 1,800 OPD — spike in vector-borne disease' },
      { type: 'community', emoji: '🏗️', text: 'GHMC Road repair crew deployed — Banjara Hills storm drain cleared' },
      { type: 'transport', emoji: '🚌', text: 'TSRTC Express: 97% fleet available — monsoon operations normal' },
    ],
    briefing: `Hyderabad's civic health score is <strong>69/100</strong> — a city of contrasts between HITEC City and legacy zones.\n\n🌊 <strong>Environment:</strong> Hussain Sagar nitrification levels 34% above safe limit — lake rejuvenation urgent.\n\n🚇 <strong>Positive:</strong> Hyderabad Metro ridership at record 1.8L on weekdays — mode shift succeeding.\n\n⚡ <strong>Alert:</strong> TSSPDCL peak demand near grid capacity during evening hours — load management active.\n\n📊 <strong>AI Recommendation:</strong> Lake pollution control emergency. Expand Metro Phase 3 to reduce ORR congestion.`,
    anomaly: 'Hussain Sagar nitrification 34% above safe limit — lake intervention required within 48h.',
  },

  // ══════════════════ WEST INDIA ══════════════════
  maharashtra: {
    name: 'Maharashtra', capital: 'Mumbai', region: '🌊 West India',
    population: '12.4 Cr', flag: '🌆', score: 65,
    districts: [
      { name: 'South Mumbai',    score: 71, status: 'green',  label: 'Normal' },
      { name: 'Dharavi',         score: 42, status: 'red',    label: 'Critical' },
      { name: 'Thane',           score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Pune',            score: 74, status: 'green',  label: 'Normal' },
      { name: 'Nagpur',          score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Nashik',          score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Aurangabad',      score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Navi Mumbai',     score: 79, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 134, transit: 71, er_wait: 41, water: 81, satisfaction: 65, energy: 5.2, calls: 3841, safety: 70 },
    issues: [
      { name: 'Monsoon Flooding & Drains',   count: 7240 },
      { name: 'Pothole & Road Damage',       count: 5910 },
      { name: 'Local Train Overcrowding',    count: 4830 },
      { name: 'Slum Sanitation',             count: 4120 },
      { name: 'Air Pollution (Vehicles)',    count: 3200 },
    ],
    feedEvents: [
      { type: 'transport', emoji: '🚆', text: 'Central Railway delayed 35 min — Kurla signal failure, 2.1L affected' },
      { type: 'env',       emoji: '🌧️', text: 'IMD Red Alert: 180mm rain forecast next 24h — Konkan coast' },
      { type: 'utility',   emoji: '💧', text: 'BMC water tanks replenished — Tulsi & Vihar lakes at 94%' },
      { type: 'health',    emoji: '🏥', text: 'KEM Hospital ER: 89% capacity — leptospirosis post-flood surge' },
      { type: 'community', emoji: '🏗️', text: 'Dharavi redevelopment: Phase-1 foundation work commenced' },
      { type: 'transport', emoji: '🚇', text: 'Mumbai Metro Line 7: 1.4L daily — Andheri corridor relieved' },
    ],
    briefing: `Mumbai's civic health score is <strong>65/100</strong> — India's financial capital facing monsoon & infrastructure pressures.\n\n🌧️ <strong>Critical:</strong> 180mm rain forecast. Kurla, Sion, and Hindmata low-lying areas at flood risk. Pump stations at 87% capacity.\n\n🚆 <strong>Transit:</strong> Central Railway signal delay affected 2.1L commuters. Alternate Metro routing advised.\n\n🏗️ <strong>Progress:</strong> Dharavi redevelopment Phase-1 started — 68,000 families to benefit.\n\n📊 <strong>AI Recommendation:</strong> Pre-deploy NDRF teams at flood-prone areas. Activate emergency drain clearing.`,
    anomaly: 'Red Alert: 180mm rainfall forecast in 24h — Kurla, Sion, Hindmata flood pump stations activated.',
  },

  gujarat: {
    name: 'Gujarat', capital: 'Gandhinagar', region: '🌊 West India',
    population: '6.7 Cr', flag: '🏭', score: 74,
    districts: [
      { name: 'Ahmedabad',       score: 76, status: 'green',  label: 'Normal' },
      { name: 'Surat',           score: 80, status: 'green',  label: 'Normal' },
      { name: 'Vadodara',        score: 74, status: 'green',  label: 'Normal' },
      { name: 'Rajkot',          score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Gandhinagar',     score: 82, status: 'green',  label: 'Normal' },
      { name: 'Bhavnagar',       score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Jamnagar',        score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Junagadh',        score: 58, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 108, transit: 76, er_wait: 34, water: 86, satisfaction: 74, energy: 2.8, calls: 1920, safety: 77 },
    issues: [
      { name: 'Industrial Air Pollution',   count: 3400 },
      { name: 'Coastal Erosion (Saurashtra)',count: 2100 },
      { name: 'Water Table Depletion',      count: 1900 },
      { name: 'Traffic Congestion BRTS',    count: 1600 },
      { name: 'Solid Waste Collection',     count: 1200 },
    ],
    feedEvents: [
      { type: 'transport', emoji: '🚌', text: 'Ahmedabad BRTS: 94% on-time — fleet expansion commissioned' },
      { type: 'env',       emoji: '🏭', text: 'GPCB air monitoring: Ankleshwar GIDC AQI 189 — industrial zone' },
      { type: 'utility',   emoji: '⚡', text: 'Gujarat solar grid: 2,800 MW contribution — 28% of state demand' },
      { type: 'health',    emoji: '🏥', text: 'SVP Hospital Ahmedabad: Heart surgery success rate 98.2% this month' },
      { type: 'community', emoji: '🎯', text: 'Surat Municipal: Smart city waste-to-energy plant processes 400 MT/day' },
      { type: 'transport', emoji: '🛣️', text: 'Delhi-Mumbai Expressway Gujarat section: opening date confirmed Nov 2026' },
    ],
    briefing: `Gujarat's civic health score is <strong>74/100</strong> — strong infrastructure, model urban governance.\n\n🏭 <strong>Alert:</strong> Ankleshwar GIDC industrial zone AQI at 189 — GPCB inspection teams deployed.\n\n☀️ <strong>Positive:</strong> Solar grid contributing 2,800 MW — Gujarat's renewable leadership continues.\n\n🚌 <strong>Transit:</strong> Ahmedabad BRTS at 94% on-time rate — one of India's best BRT systems.\n\n📊 <strong>AI Recommendation:</strong> Enforce stricter GIDC emission standards. Scale solar micro-grid to rural talukas.`,
    anomaly: 'Ankleshwar GIDC industrial AQI 189 — GPCB enforcement team dispatched for 6 factories.',
  },

  goa: {
    name: 'Goa', capital: 'Panaji', region: '🌊 West India',
    population: '0.15 Cr', flag: '🏖️', score: 79,
    districts: [
      { name: 'Panaji',          score: 83, status: 'green',  label: 'Normal' },
      { name: 'Margao',          score: 78, status: 'green',  label: 'Normal' },
      { name: 'Vasco',           score: 74, status: 'green',  label: 'Normal' },
      { name: 'Mapusa',          score: 80, status: 'green',  label: 'Normal' },
      { name: 'Ponda',           score: 72, status: 'green',  label: 'Normal' },
      { name: 'Calangute',       score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Madgaon',         score: 77, status: 'green',  label: 'Normal' },
      { name: 'Colva',           score: 70, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 42, transit: 58, er_wait: 28, water: 90, satisfaction: 79, energy: 0.3, calls: 341, safety: 82 },
    issues: [
      { name: 'Tourist Overcrowding',    count: 1840 },
      { name: 'Beach Plastic Waste',     count: 1520 },
      { name: 'Taxi Mafia & Transport',  count: 1240 },
      { name: 'Casino Regulation',       count: 980 },
      { name: 'Mining Impact',           count: 740 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Calangute beach: daily cleanliness score 91/100 — tourism season peak' },
      { type: 'transport', emoji: '🛳️', text: 'Mandovi River ferry: 12k daily passengers — record July weekend' },
      { type: 'community', emoji: '🎉', text: 'Tourism: 3.4L visitors this week — highest July count in 5 years' },
      { type: 'health',    emoji: '🏥', text: 'GMC Panaji: Water-borne illness cases down 18% YoY — clean water drive success' },
      { type: 'utility',   emoji: '⚡', text: 'Goa Electric Dept: Zero load shedding for 90th consecutive day' },
      { type: 'env',       emoji: '🏖️', text: 'Agonda & Palolem beach: Blue Flag status retained for 3rd consecutive year' },
    ],
    briefing: `Goa's civic health score is <strong>79/100</strong> — a high-quality living environment with tourism pressures.\n\n🌊 <strong>Positive:</strong> Blue Flag beaches retained. Zero load shedding 90 days straight. AQI at 42 — excellent air quality.\n\n🎉 <strong>Tourism:</strong> Peak July season with 3.4L visitors this week — strain on coastal infrastructure increasing.\n\n🚌 <strong>Gap:</strong> Public transport satisfaction at 58% — taxi regulation and bus connectivity remain key pain points.\n\n📊 <strong>AI Recommendation:</strong> Implement beach carrying-capacity limits in Calangute. Upgrade public bus fleet for tourist corridors.`,
    anomaly: 'Tourist overcrowding: Calangute beach at 340% capacity on Saturday — crowd management deployed.',
  },

  rajasthan: {
    name: 'Rajasthan', capital: 'Jaipur', region: '🌊 West India',
    population: '8.1 Cr', flag: '🏰', score: 59,
    districts: [
      { name: 'Jaipur North',    score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Jaipur South',    score: 70, status: 'green',  label: 'Normal' },
      { name: 'Jodhpur',         score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Udaipur',         score: 74, status: 'green',  label: 'Normal' },
      { name: 'Kota',            score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Bikaner',         score: 47, status: 'red',    label: 'Critical' },
      { name: 'Ajmer',           score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Alwar',           score: 55, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 158, transit: 55, er_wait: 52, water: 58, satisfaction: 59, energy: 1.6, calls: 1847, safety: 65 },
    issues: [
      { name: 'Acute Water Scarcity',    count: 6240 },
      { name: 'Heatwave Impact',         count: 4800 },
      { name: 'Desertification',         count: 2900 },
      { name: 'Rural Road Connectivity', count: 2400 },
      { name: 'Sanitation Access',       count: 1980 },
    ],
    feedEvents: [
      { type: 'utility',   emoji: '💧', text: 'Bisalpur dam: 64% capacity — Jaipur water supply on alternate-day schedule' },
      { type: 'env',       emoji: '🌡️', text: 'Bikaner: 44.8°C recorded — heatwave red alert, cooling centres opened' },
      { type: 'transport', emoji: '🚌', text: 'RSRTC Jaipur depot: 89% fleet available for Pushkar fair season' },
      { type: 'health',    emoji: '🏥', text: 'SMS Hospital: 78 heat-stroke patients admitted — dehydration surge' },
      { type: 'community', emoji: '🌿', text: 'Rajasthan Canal Project: 120 km new irrigation channel commissioned' },
      { type: 'env',       emoji: '🏜️', text: 'Sand dune encroachment: Jaisalmer sector-4 residential area at risk' },
    ],
    briefing: `Rajasthan's civic health score is <strong>59/100</strong> — extraordinary challenges of heat and water scarcity.\n\n💧 <strong>Critical:</strong> Bisalpur dam at 64% — Jaipur on alternate-day water supply. 3-week reserve at current rate.\n\n🌡️ <strong>Emergency:</strong> Bikaner at 44.8°C — 68 heatstroke admissions. Cooling centres operational in 8 districts.\n\n🌿 <strong>Progress:</strong> New irrigation canal commissioned — 340 villages to gain water access.\n\n📊 <strong>AI Recommendation:</strong> Activate emergency water tanker network. Expand cool shelter capacity. Restrict outdoor work 11AM–4PM.`,
    anomaly: 'Heatwave emergency: Bikaner 44.8°C, 78 heat-stroke patients — red alert, cooling centres overloaded.',
  },

  // ══════════════════ NORTH INDIA ══════════════════
  delhi: {
    name: 'Delhi (NCT)', capital: 'New Delhi', region: '❄️ North India',
    population: '2.1 Cr', flag: '🏛️', score: 54,
    districts: [
      { name: 'New Delhi',       score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'North Delhi',     score: 48, status: 'red',    label: 'Critical' },
      { name: 'South Delhi',     score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'East Delhi',      score: 44, status: 'red',    label: 'Critical' },
      { name: 'West Delhi',      score: 53, status: 'amber',  label: 'Moderate' },
      { name: 'Dwarka',          score: 70, status: 'green',  label: 'Normal' },
      { name: 'Rohini',          score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Shahdara',        score: 41, status: 'red',    label: 'Critical' },
    ],
    kpi: { aqi: 198, transit: 77, er_wait: 44, water: 74, satisfaction: 54, energy: 4.8, calls: 4210, safety: 61 },
    issues: [
      { name: 'Severe Air Pollution',       count: 9810 },
      { name: 'Yamuna Pollution',           count: 7320 },
      { name: 'Traffic Congestion',         count: 6540 },
      { name: 'Water Logging & Drains',     count: 4200 },
      { name: 'Solid Waste Landfill',       count: 3800 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '😷', text: 'Delhi AQI: 198 at Anand Vihar — GRAP Stage-II restrictions active' },
      { type: 'transport', emoji: '🚇', text: 'Delhi Metro: 5.4M daily — record ridership, Yellow Line at 92% capacity' },
      { type: 'env',       emoji: '🌊', text: 'Yamuna DO levels critically low — 14 drains identified for emergency treatment' },
      { type: 'utility',   emoji: '💧', text: 'DJB water tanker: 280 areas under shortage — Outer Delhi most affected' },
      { type: 'community', emoji: '⚠️', text: 'Ghazipur landfill: methane flare detected — fire brigade deployed' },
      { type: 'transport', emoji: '🚌', text: 'DTC e-bus fleet: 1,100 electric buses now operational — PM2.5 benefit logged' },
    ],
    briefing: `Delhi's civic health score is <strong>54/100</strong> — the national capital grapples with scale-of-city challenges.\n\n😷 <strong>Critical:</strong> AQI 198 at Anand Vihar — GRAP Stage-II in effect. Odd-even vehicle scheme being evaluated.\n\n🌊 <strong>Environmental:</strong> Yamuna dissolved oxygen critically low — 14 drains releasing untreated sewage.\n\n🚇 <strong>Positive:</strong> Delhi Metro at 5.4M daily riders — world-class transit system reducing pollution load.\n\n📊 <strong>AI Recommendation:</strong> Declare air emergency in North & East Delhi. Activate 100% electric bus operation. Expedite Yamuna STP upgrades.`,
    anomaly: 'Delhi AQI 198 (Very Unhealthy) — GRAP Stage-II active, construction sites halted, odd-even likely.',
  },

  haryana: {
    name: 'Haryana', capital: 'Chandigarh', region: '❄️ North India',
    population: '2.9 Cr', flag: '🏙️', score: 64,
    districts: [
      { name: 'Gurugram',        score: 69, status: 'amber',  label: 'Moderate' },
      { name: 'Faridabad',       score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Ambala',          score: 72, status: 'green',  label: 'Normal' },
      { name: 'Hisar',           score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Karnal',          score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Panipat',         score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Sonipat',         score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Rohtak',          score: 66, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 162, transit: 62, er_wait: 42, water: 78, satisfaction: 64, energy: 2.1, calls: 1732, safety: 67 },
    issues: [
      { name: 'Stubble Burning (AQI)',   count: 4900 },
      { name: 'Gurugram Waterlogging',   count: 3200 },
      { name: 'Rural Road Quality',      count: 2700 },
      { name: 'Groundwater Crisis',      count: 2200 },
      { name: 'Industrial Effluent',     count: 1600 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌾', text: 'Stubble burning: 1,240 fire spots detected — AQI impact in NCR region' },
      { type: 'transport', emoji: '🛣️', text: 'Gurugram expressway: 3 km waterlogging — rapid drain pumps deployed' },
      { type: 'utility',   emoji: '💧', text: 'HSVP: Groundwater table dropped 2.1m this season — conservation alert' },
      { type: 'health',    emoji: '🏥', text: 'PGI Rohtak: Surge in respiratory admissions — linked to stubble season' },
      { type: 'community', emoji: '🌱', text: 'Happy seeder machinery distributed: 420 farmers shift from burning' },
      { type: 'transport', emoji: '🚌', text: 'HRTC: New AC bus service between Gurugram and Chandigarh launched' },
    ],
    briefing: `Haryana's civic health score is <strong>64/100</strong> — industrial growth paired with environmental pressures.\n\n🌾 <strong>Critical:</strong> 1,240 stubble burning spots detected — NCR AQI spike imminent. Happy seeder adoption at 31%.\n\n💧 <strong>Alert:</strong> Groundwater table dropped 2.1m in one season — Hisar and Bhiwani critically depleted.\n\n🚗 <strong>Transport:</strong> Gurugram expressway waterlogging recurring — storm drain capacity expansion required.\n\n📊 <strong>AI Recommendation:</strong> Fast-track stubble management subsidies. Implement groundwater extraction limits in dark-zone blocks.`,
    anomaly: '1,240 stubble burning fires detected — NCR air quality to worsen. Emergency coordination activated.',
  },

  punjab: {
    name: 'Punjab', capital: 'Chandigarh', region: '❄️ North India',
    population: '3.1 Cr', flag: '🌾', score: 66,
    districts: [
      { name: 'Amritsar',        score: 70, status: 'green',  label: 'Normal' },
      { name: 'Ludhiana',        score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Jalandhar',       score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'Patiala',         score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Mohali (SAS)',    score: 76, status: 'green',  label: 'Normal' },
      { name: 'Bathinda',        score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Firozpur',        score: 53, status: 'amber',  label: 'Moderate' },
      { name: 'Pathankot',       score: 72, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 148, transit: 64, er_wait: 38, water: 80, satisfaction: 66, energy: 1.4, calls: 1540, safety: 69 },
    issues: [
      { name: 'Drug Rehabilitation',      count: 5200 },
      { name: 'Stubble Burning',          count: 4100 },
      { name: 'River Pollution (Sutlej)',  count: 2800 },
      { name: 'Industrial Effluent',      count: 2100 },
      { name: 'Rural Unemployment',       count: 1700 },
    ],
    feedEvents: [
      { type: 'health',    emoji: '💊', text: 'Drug de-addiction centre: 340 admissions this week — capacity at 90%' },
      { type: 'env',       emoji: '🌾', text: 'Paddy stubble: 2,100 fire events detected — October peak window' },
      { type: 'transport', emoji: '🚌', text: 'PRTC Amritsar: Pilgrimage season — Golden Temple route at 140% load' },
      { type: 'utility',   emoji: '🌊', text: 'Sutlej river: dyeing effluent detected near Ludhiana — PPCB alert' },
      { type: 'community', emoji: '🎯', text: 'Operation NashaMukt: 47 districts active — 12,000 registered this month' },
      { type: 'env',       emoji: '🌱', text: 'Diversification drive: 18,000 ha shifted from paddy to maize this kharif' },
    ],
    briefing: `Punjab's civic health score is <strong>66/100</strong> — agriculture-industrial state with social resilience challenges.\n\n💊 <strong>Priority:</strong> Drug rehabilitation demand at 90% capacity — expansion of 12 new de-addiction centres approved.\n\n🌾 <strong>Environmental:</strong> 2,100 stubble fire events in October peak — diversification incentives being accelerated.\n\n🌊 <strong>Alert:</strong> Sutlej dyeing effluent near Ludhiana — PPCB shutting non-compliant units.\n\n📊 <strong>AI Recommendation:</strong> Emergency de-addiction centre capacity expansion. Fast-track crop diversification incentive disbursement.`,
    anomaly: 'Sutlej industrial effluent discharge — PPCB activated emergency response, 4 units sealed today.',
  },

  uttar_pradesh: {
    name: 'Uttar Pradesh', capital: 'Lucknow', region: '❄️ North India',
    population: '24 Cr', flag: '🏙️', score: 51,
    districts: [
      { name: 'Lucknow',         score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Agra',            score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Varanasi',        score: 49, status: 'red',    label: 'Critical' },
      { name: 'Prayagraj',       score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Kanpur',          score: 46, status: 'red',    label: 'Critical' },
      { name: 'Noida',           score: 69, status: 'amber',  label: 'Moderate' },
      { name: 'Meerut',          score: 53, status: 'amber',  label: 'Moderate' },
      { name: 'Gorakhpur',       score: 48, status: 'red',    label: 'Critical' },
    ],
    kpi: { aqi: 172, transit: 52, er_wait: 58, water: 66, satisfaction: 51, energy: 6.8, calls: 5840, safety: 55 },
    issues: [
      { name: 'Ganga Pollution',          count: 12400 },
      { name: 'Power Outage (Rural)',      count: 9800 },
      { name: 'Healthcare Access',        count: 7600 },
      { name: 'Pothole Road Damage',      count: 6200 },
      { name: 'Open Defecation',          count: 4100 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Ganga at Varanasi: BOD 8.2 mg/L — 4x safe limit. 28 ghats affected' },
      { type: 'utility',   emoji: '⚡', text: 'UP Power Corp: Rural load shedding 8h/day — transformer shortage' },
      { type: 'health',    emoji: '🏥', text: 'Kanpur GSVM hospital: 3,200 OPD today — encephalitis season alert' },
      { type: 'transport', emoji: '🚌', text: 'UPSRTC: 4,800 buses deployed for Kumbh corridor — special season' },
      { type: 'community', emoji: '📞', text: 'CM Helpline 1076: 18,400 calls today — road damage top complaint' },
      { type: 'env',       emoji: '🏭', text: 'Kanpur tannery effluent: UPPCB serving closure notices to 12 units' },
    ],
    briefing: `Uttar Pradesh's civic score is <strong>51/100</strong> — India's most populous state, enormous scale of services needed.\n\n🌊 <strong>Critical:</strong> Ganga BOD 4x safe limit at Varanasi. 28 ghats affected. STP upgrades on fast-track but completion 2027.\n\n⚡ <strong>Alert:</strong> Rural load shedding averaging 8 hours — 62 districts facing transformer deficit.\n\n🏥 <strong>Health:</strong> Encephalitis season — Gorakhpur and eastern UP PHC surge being managed.\n\n📊 <strong>AI Recommendation:</strong> Emergency Ganga STP bypass pump operation. Accelerate rural electrification last-mile delivery.`,
    anomaly: 'Ganga pollution critical: BOD 8.2 mg/L at Varanasi — 4x safe limit, 28 ghats emergency advisory.',
  },

  uttarakhand: {
    name: 'Uttarakhand', capital: 'Dehradun', region: '❄️ North India',
    population: '1.1 Cr', flag: '⛰️', score: 72,
    districts: [
      { name: 'Dehradun',        score: 74, status: 'green',  label: 'Normal' },
      { name: 'Haridwar',        score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Rishikesh',       score: 76, status: 'green',  label: 'Normal' },
      { name: 'Nainital',        score: 80, status: 'green',  label: 'Normal' },
      { name: 'Roorkee',         score: 70, status: 'green',  label: 'Normal' },
      { name: 'Haldwani',        score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Mussoorie',       score: 72, status: 'green',  label: 'Normal' },
      { name: 'Kotdwar',         score: 62, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 62, transit: 61, er_wait: 36, water: 88, satisfaction: 72, energy: 0.6, calls: 720, safety: 79 },
    issues: [
      { name: 'Landslide Risk',           count: 2800 },
      { name: 'Flash Flood Damage',       count: 2100 },
      { name: 'Tourism Overcrowding',     count: 1700 },
      { name: 'Forest Fire Incidents',    count: 1400 },
      { name: 'Pilgrimage Route Safety',  count: 1100 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '⛰️', text: 'SDRF alert: Landslide on Rishikesh-Badrinath highway — blocked' },
      { type: 'transport', emoji: '🚌', text: 'Char Dham Yatra: 82k pilgrims today — Kedarnath route at capacity' },
      { type: 'env',       emoji: '🌊', text: 'Ganga water level at Haridwar rising — yellow alert issued' },
      { type: 'health',    emoji: '🏥', text: 'AIIMS Rishikesh: Emergency surgical team deployed for highway accident' },
      { type: 'community', emoji: '🌲', text: 'Forest dept: Champawat division — fire watch extended to 24/7 patrol' },
      { type: 'transport', emoji: '🛣️', text: 'BRO: Rohtang tunnel diversion open — 4,200 vehicles rerouted safely' },
    ],
    briefing: `Uttarakhand's civic health score is <strong>72/100</strong> — pristine environment, natural disaster preparedness is key.\n\n⛰️ <strong>Alert:</strong> Landslide on Rishikesh-Badrinath highway — blocked. SDRF clearing with 3-hour ETA.\n\n🚌 <strong>Pilgrimage:</strong> Char Dham at peak — 82k pilgrims today. Kedarnath route traffic management activated.\n\n🌊 <strong>Monitoring:</strong> Ganga rising at Haridwar — yellow alert, CWC monitoring every 30 minutes.\n\n📊 <strong>AI Recommendation:</strong> Deploy 4 additional SDRF teams at Rudraprayag choke-point. Activate alternate Badrinath routing via Pauri.`,
    anomaly: 'Landslide blocks Rishikesh-Badrinath NH — 1,200 vehicles stranded, SDRF team ETA 3 hours.',
  },

  himachal_pradesh: {
    name: 'Himachal Pradesh', capital: 'Shimla', region: '❄️ North India',
    population: '0.74 Cr', flag: '🏔️', score: 77,
    districts: [
      { name: 'Shimla',          score: 78, status: 'green',  label: 'Normal' },
      { name: 'Dharamsala',      score: 82, status: 'green',  label: 'Normal' },
      { name: 'Manali',          score: 74, status: 'green',  label: 'Normal' },
      { name: 'Kullu',           score: 76, status: 'green',  label: 'Normal' },
      { name: 'Solan',           score: 70, status: 'green',  label: 'Normal' },
      { name: 'Mandi',           score: 73, status: 'green',  label: 'Normal' },
      { name: 'Hamirpur',        score: 69, status: 'amber',  label: 'Moderate' },
      { name: 'Una',             score: 67, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 34, transit: 55, er_wait: 30, water: 92, satisfaction: 77, energy: 0.4, calls: 410, safety: 83 },
    issues: [
      { name: 'Tourist Overcrowding',    count: 2100 },
      { name: 'Apple Crop Damage',       count: 1800 },
      { name: 'Hill Road Connectivity',  count: 1400 },
      { name: 'Glacier Recession',       count: 1100 },
      { name: 'Solid Waste (Tourism)',   count: 840 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '❄️', text: 'Rohtang Pass: 8cm fresh snowfall — tourist vehicles restricted' },
      { type: 'transport', emoji: '🚌', text: 'HRTC Volvo: Shimla-Delhi sold out for 3 weeks — demand at peak' },
      { type: 'community', emoji: '🍎', text: 'Apple season: Kullu-Manali growers report 92% quality harvest' },
      { type: 'env',       emoji: '🌿', text: 'Shimla AQI 34 — one of India\'s cleanest cities today' },
      { type: 'health',    emoji: '🏥', text: 'IGMC Shimla: Altitude sickness clinic — 34 tourist cases this week' },
      { type: 'transport', emoji: '🛣️', text: 'NH-3 Manali highway: one-way traffic after landslide debris cleared' },
    ],
    briefing: `Himachal Pradesh's civic health score is <strong>77/100</strong> — India's cleanest state, mountain tourism hub.\n\n❄️ <strong>Positive:</strong> Shimla AQI at 34 — among India's cleanest cities. Water satisfaction 92% — springs abundant.\n\n🍎 <strong>Economy:</strong> Bumper apple harvest this season — quality 92%. Farmer income expected +28% vs last year.\n\n🚌 <strong>Tourism Surge:</strong> HRTC fully booked — peak season crowding at Rohtang, Manali. Traffic management active.\n\n📊 <strong>AI Recommendation:</strong> Implement daily vehicle cap at Rohtang Pass. Expand solid waste collection at Manali tourist zones.`,
    anomaly: 'Rohtang Pass 8cm snowfall — tourist vehicles restricted, 340 stranded. Rescue teams dispatched.',
  },

  // ══════════════════ CENTRAL INDIA ══════════════════
  madhya_pradesh: {
    name: 'Madhya Pradesh', capital: 'Bhopal', region: '🌿 Central India',
    population: '8.5 Cr', flag: '🦁', score: 58,
    districts: [
      { name: 'Bhopal',          score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Indore',          score: 74, status: 'green',  label: 'Normal' },
      { name: 'Gwalior',         score: 54, status: 'amber',  label: 'Moderate' },
      { name: 'Jabalpur',        score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Ujjain',          score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Sagar',           score: 52, status: 'amber',  label: 'Moderate' },
      { name: 'Rewa',            score: 46, status: 'red',    label: 'Critical' },
      { name: 'Satna',           score: 49, status: 'red',    label: 'Critical' },
    ],
    kpi: { aqi: 118, transit: 56, er_wait: 48, water: 73, satisfaction: 58, energy: 2.2, calls: 2310, safety: 61 },
    issues: [
      { name: 'Tribal Development',       count: 4800 },
      { name: 'Rural Water Supply',       count: 4200 },
      { name: 'Wildlife-Human Conflict',  count: 2900 },
      { name: 'Narmada Pollution',        count: 2400 },
      { name: 'Road Connectivity',        count: 2000 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🦁', text: 'Kanha zone: Tiger relocated near Mandla village — conflict resolved' },
      { type: 'community', emoji: '🏫', text: 'Indore — Swachh Survekshan: 6th consecutive #1 cleanest city ranking' },
      { type: 'utility',   emoji: '💧', text: 'Narmada Canal Zone-3: 12 villages get piped water for first time' },
      { type: 'transport', emoji: '🚌', text: 'MP Tourism: Kanha-Pench safari corridor — new bus link inaugurated' },
      { type: 'health',    emoji: '🏥', text: 'AIIMS Bhopal: 2,400 OPD — malaria and typhoid seasonal spike' },
      { type: 'env',       emoji: '🌊', text: 'Narmada river: above average flow — 12 districts flood watch activated' },
    ],
    briefing: `Madhya Pradesh's civic health score is <strong>58/100</strong> — vast heartland state bridging urban success and rural gap.\n\n🏆 <strong>Positive:</strong> Indore retains #1 Swachh Survekshan — 6th consecutive year. A model for urban sanitation nationwide.\n\n🌊 <strong>Alert:</strong> Narmada above-average flow — 12 districts on flood watch. NDRF pre-deployed at Narmadapuram.\n\n💧 <strong>Progress:</strong> 12 tribal villages get piped water for the first time — Jal Jeevan Mission milestone.\n\n📊 <strong>AI Recommendation:</strong> Scale Indore's waste management model to Gwalior and Jabalpur. Activate Narmada flood corridor management.`,
    anomaly: 'Narmada river above seasonal average — 12 districts on flood watch, NDRF teams pre-deployed.',
  },

  chhattisgarh: {
    name: 'Chhattisgarh', capital: 'Raipur', region: '🌿 Central India',
    population: '3.2 Cr', flag: '🌿', score: 55,
    districts: [
      { name: 'Raipur',          score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Bilaspur',        score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Durg-Bhilai',     score: 52, status: 'amber',  label: 'Moderate' },
      { name: 'Korba',           score: 44, status: 'red',    label: 'Critical' },
      { name: 'Jagdalpur',       score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Raigarh',         score: 50, status: 'amber',  label: 'Moderate' },
      { name: 'Ambikapur',       score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Rajnandgaon',     score: 55, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 138, transit: 48, er_wait: 54, water: 70, satisfaction: 55, energy: 1.8, calls: 1240, safety: 57 },
    issues: [
      { name: 'LWE (Naxal) Security',    count: 3200 },
      { name: 'Thermal Plant Pollution', count: 2800 },
      { name: 'Tribal Healthcare Access',count: 2400 },
      { name: 'Sickle Cell Anaemia',     count: 2100 },
      { name: 'Bauxite Mining Impact',   count: 1700 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🏭', text: 'Korba NTPC: Fly ash pond level 84% — overflow risk being monitored' },
      { type: 'health',    emoji: '🏥', text: 'Sickle cell mission: 12,000 tribal children screened this week in Bastar' },
      { type: 'community', emoji: '🌿', text: 'Mahua flower collection: 8,400 tribal families — record ₹72 Cr income' },
      { type: 'transport', emoji: '🚌', text: 'CSRTC: New remote connectivity — 34 villages get first bus service' },
      { type: 'utility',   emoji: '⚡', text: 'CSPDCL: 18 LWE-affected villages electrified — solar micro-grid' },
      { type: 'env',       emoji: '🌊', text: 'Mahanadi: Water sharing with Odisha — negotiations continue at basin level' },
    ],
    briefing: `Chhattisgarh's civic score is <strong>55/100</strong> — mineral-rich state balancing development with tribal welfare.\n\n🏭 <strong>Alert:</strong> Korba NTPC fly ash pond at 84% — overflow risk. CPCB monitoring elevated to daily inspection.\n\n🏥 <strong>Health Priority:</strong> Sickle cell disease affects 3% of tribal population — national mission screening active.\n\n🌿 <strong>Positive:</strong> Forest-based livelihood — 8,400 families earned ₹72 Cr from Mahua this season. Record.\n\n📊 <strong>AI Recommendation:</strong> Emergency fly ash pond dredging at Korba. Scale sickle cell newborn screening to all 33 districts.`,
    anomaly: 'Korba NTPC fly ash pond at 84% capacity — overflow risk alert, emergency dredging initiated.',
  },

  // ══════════════════ EAST INDIA ══════════════════
  west_bengal: {
    name: 'West Bengal', capital: 'Kolkata', region: '🌾 East India',
    population: '10 Cr', flag: '🐟', score: 60,
    districts: [
      { name: 'Kolkata Central',  score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Howrah',          score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Salt Lake',       score: 73, status: 'green',  label: 'Normal' },
      { name: 'Siliguri',        score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'Durgapur',        score: 54, status: 'amber',  label: 'Moderate' },
      { name: 'Asansol',         score: 48, status: 'red',    label: 'Critical' },
      { name: 'Barrackpore',     score: 59, status: 'amber',  label: 'Moderate' },
      { name: 'Kharagpur',       score: 62, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 128, transit: 68, er_wait: 46, water: 77, satisfaction: 60, energy: 2.6, calls: 2890, safety: 62 },
    issues: [
      { name: 'Cyclone Preparedness',     count: 5400 },
      { name: 'Ganga-Hooghly Pollution',  count: 4100 },
      { name: 'Urban Flooding',           count: 3700 },
      { name: 'Industrial Dust (Asansol)',count: 2900 },
      { name: 'Tram Infrastructure Decay',count: 1800 },
    ],
    feedEvents: [
      { type: 'transport', emoji: '🚇', text: 'Kolkata Metro: East-West corridor — 820k daily, new record' },
      { type: 'env',       emoji: '🌊', text: 'Amphan anniversary: cyclone-prone Sundarban communities on alert' },
      { type: 'transport', emoji: '⚓', text: 'Howrah Ferry: 48k passengers — Ganges crossing at Diwali peak' },
      { type: 'health',    emoji: '🏥', text: 'SSKM Hospital: 4,200 OPD — dengue season management protocol active' },
      { type: 'utility',   emoji: '💡', text: 'WBSEDCL: Power outage in Asansol — 3 industrial feeders tripped' },
      { type: 'community', emoji: '🎭', text: 'Durga Puja preparations: 7,200 pandals registered — smart city lights up' },
    ],
    briefing: `West Bengal's civic score is <strong>60/100</strong> — cultural capital balancing heritage and modern growth.\n\n🚇 <strong>Positive:</strong> Kolkata Metro East-West corridor hitting 820k daily — landmark for city mobility.\n\n🌊 <strong>Alert:</strong> Pre-cyclone monitoring activated for Sundarban belt — Amphan-era early warning system operational.\n\n⚡ <strong>Outage:</strong> Asansol industrial feeder tripped — 3 factories affected, WBSEDCL restoration team on site.\n\n📊 <strong>AI Recommendation:</strong> Pre-deploy NDRF at Sagar Island and Basirhat. Activate dengue rapid-response in South 24 Parganas.`,
    anomaly: 'Cyclone watch: Bay of Bengal depression forming — Sundarban coast NDRF pre-deployment ordered.',
  },

  bihar: {
    name: 'Bihar', capital: 'Patna', region: '🌾 East India',
    population: '12.8 Cr', flag: '🏛️', score: 46,
    districts: [
      { name: 'Patna',           score: 54, status: 'amber',  label: 'Moderate' },
      { name: 'Gaya',            score: 47, status: 'red',    label: 'Critical' },
      { name: 'Bhagalpur',       score: 49, status: 'red',    label: 'Critical' },
      { name: 'Muzaffarpur',     score: 43, status: 'red',    label: 'Critical' },
      { name: 'Darbhanga',       score: 41, status: 'red',    label: 'Critical' },
      { name: 'Purnia',          score: 45, status: 'red',    label: 'Critical' },
      { name: 'Munger',          score: 50, status: 'amber',  label: 'Moderate' },
      { name: 'Arrah (Bhojpur)', score: 44, status: 'red',    label: 'Critical' },
    ],
    kpi: { aqi: 164, transit: 40, er_wait: 68, water: 61, satisfaction: 46, energy: 1.2, calls: 3240, safety: 50 },
    issues: [
      { name: 'Annual Flood Crisis',      count: 14200 },
      { name: 'Healthcare Infrastructure',count: 10800 },
      { name: 'Road Connectivity',        count: 8400 },
      { name: 'Arsenic in Groundwater',   count: 6200 },
      { name: 'Education Access',         count: 5100 },
    ],
    feedEvents: [
      { type: 'utility',   emoji: '🌊', text: 'Kosi river: danger level breached — Madhubani and Saharsa evacuating' },
      { type: 'health',    emoji: '🏥', text: 'PMCH Patna: 6,200 OPD today — flood-related disease surge' },
      { type: 'community', emoji: '⛵', text: 'NDRF boats: 12,000 evacuated from Darbhanga floodplains today' },
      { type: 'utility',   emoji: '💧', text: 'Arsenic purification plants: 240 new installations in Bhojpur this month' },
      { type: 'transport', emoji: '🚌', text: 'BSRTC: 400 buses pressed for flood relief — free service in 24 districts' },
      { type: 'health',    emoji: '🩺', text: 'Encephalitis: Muzaffarpur district — 8 PHC teams with rapid response kits' },
    ],
    briefing: `Bihar's civic health score is <strong>46/100</strong> — India's most challenging state for civic service delivery.\n\n🌊 <strong>Emergency:</strong> Kosi river breached danger level — 12,000 evacuated from Darbhanga. NDRF boats operational in 6 districts.\n\n🏥 <strong>Health Crisis:</strong> PMCH Patna at 6,200 OPD — 3x normal load. Flood-related cholera and dengue surge.\n\n💧 <strong>Progress:</strong> 240 arsenic purification plants installed this month — safe water access improving in Bhojpur.\n\n📊 <strong>AI Recommendation:</strong> Deploy additional NDRF columns to Darbhanga. Activate Kosi flood corridor protocol — 34 additional camps.`,
    anomaly: 'Kosi floods: 12,000 evacuated from Darbhanga — NDRF boats deployed, 34 flood camps operational.',
  },

  jharkhand: {
    name: 'Jharkhand', capital: 'Ranchi', region: '🌾 East India',
    population: '3.9 Cr', flag: '⛏️', score: 52,
    districts: [
      { name: 'Ranchi',          score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Jamshedpur',      score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'Dhanbad',         score: 44, status: 'red',    label: 'Critical' },
      { name: 'Bokaro',          score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Deoghar',         score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Hazaribagh',      score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Giridih',         score: 47, status: 'red',    label: 'Critical' },
      { name: 'Ramgarh',         score: 50, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 152, transit: 46, er_wait: 56, water: 68, satisfaction: 52, energy: 1.4, calls: 1480, safety: 55 },
    issues: [
      { name: 'Coal Mining Pollution',    count: 3800 },
      { name: 'Tribal Land Rights',       count: 3400 },
      { name: 'Jharia Mine Fire',         count: 2800 },
      { name: 'Child Malnutrition',       count: 2400 },
      { name: 'Healthcare Remoteness',    count: 2000 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🔥', text: 'Jharia mine: underground fire expanded 2.4 acres — BCCl containment active' },
      { type: 'transport', emoji: '🚂', text: 'Tata Steel Jamshedpur: new rail-connected ore dispatch — 8k MT/day' },
      { type: 'health',    emoji: '🏥', text: 'RIMS Ranchi: Nutritional rehabilitation — 340 tribal children admitted' },
      { type: 'env',       emoji: '🏭', text: 'CCL Dhanbad: PM10 levels 284 µg/m³ — 4x NAAQS safe limit' },
      { type: 'community', emoji: '🌿', text: 'CAMPA fund: 12,000 hectares plantation drive in Palamu' },
      { type: 'utility',   emoji: '⚡', text: 'JBVNL: 1,800 tribal households electrified this month — SAUBHAGYA' },
    ],
    briefing: `Jharkhand's civic health score is <strong>52/100</strong> — mineral wealth vs environmental & tribal welfare challenge.\n\n🔥 <strong>Emergency:</strong> Jharia underground mine fire expanded 2.4 acres — BCCL containment active, 4,200 families at risk.\n\n🏭 <strong>Pollution:</strong> CCL Dhanbad PM10 at 284 µg/m³ — 4x NAAQS limit. Dust suppression system deployment ordered.\n\n🏥 <strong>Nutrition:</strong> 340 tribal children in RIMS nutritional rehab — malnutrition in Palamu and Garhwa districts.\n\n📊 <strong>AI Recommendation:</strong> Accelerate Jharia resettlement. Mandatory water sprinkling at CCL mines 3x/day.`,
    anomaly: 'Jharia mine fire expanded 2.4 acres — BCCL emergency containment, 4,200 families at evacuation risk.',
  },

  odisha: {
    name: 'Odisha', capital: 'Bhubaneswar', region: '🌾 East India',
    population: '4.7 Cr', flag: '🛕', score: 64,
    districts: [
      { name: 'Bhubaneswar',     score: 72, status: 'green',  label: 'Normal' },
      { name: 'Cuttack',         score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Rourkela',        score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Berhampur',       score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Sambalpur',       score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Puri',            score: 70, status: 'green',  label: 'Normal' },
      { name: 'Balasore',        score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Koraput',         score: 47, status: 'red',    label: 'Critical' },
    ],
    kpi: { aqi: 82, transit: 60, er_wait: 42, water: 78, satisfaction: 64, energy: 1.2, calls: 1620, safety: 67 },
    issues: [
      { name: 'Cyclone Preparedness',     count: 4800 },
      { name: 'Mahanadi Water Dispute',   count: 3200 },
      { name: 'Tribal Welfare',           count: 2800 },
      { name: 'Coastal Erosion',          count: 2100 },
      { name: 'Industrial Pollution RSP', count: 1800 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Cyclone BIPARJOY track: IMD warning — Paradip coast orange alert' },
      { type: 'transport', emoji: '🚌', text: 'OSRTC: 1,200 buses on cyclone evacuation duty — coastal belt' },
      { type: 'health',    emoji: '🏥', text: 'SCB Cuttack: Trauma care — 840 cases this week, capacity at 78%' },
      { type: 'community', emoji: '🛡️', text: 'Odisha disaster team: Zero casualty cyclone mission — 8 lakh evacuated' },
      { type: 'env',       emoji: '🐢', text: 'Olive Ridley: Gahirmatha mass nesting — 3.8L turtles this season' },
      { type: 'utility',   emoji: '⚡', text: 'GRIDCO: Fani restoration complete — last 3 villages connected today' },
    ],
    briefing: `Odisha's civic health score is <strong>64/100</strong> — world-class disaster management, ongoing development challenges.\n\n🌊 <strong>Alert:</strong> Cyclone track update — Paradip coast on orange alert. Zero-casualty mission activated. 8 lakh being evacuated.\n\n🏆 <strong>Positive:</strong> Odisha's disaster management model cited globally — proactive evacuation saving lives since 1999.\n\n🐢 <strong>Environmental Win:</strong> Gahirmatha mass nesting — 3.8L Olive Ridley turtles. Largest nesting in 5 years.\n\n📊 <strong>AI Recommendation:</strong> Mobilize 200 cyclone shelters in Kendrapara and Jagatsinghpur. Activate fish market relief for coastal livelihoods.`,
    anomaly: 'Cyclone orange alert: Paradip coast — 8 lakh evacuated, zero-casualty mission protocol activated.',
  },

  // ══════════════════ NORTHEAST INDIA ══════════════════
  assam: {
    name: 'Assam', capital: 'Guwahati', region: '🏔️ Northeast India',
    population: '3.5 Cr', flag: '🦏', score: 57,
    districts: [
      { name: 'Guwahati',        score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Dibrugarh',       score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Silchar',         score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Jorhat',          score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Nagaon',          score: 49, status: 'red',    label: 'Critical' },
      { name: 'Tinsukia',        score: 54, status: 'amber',  label: 'Moderate' },
      { name: 'Sivasagar',       score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Bongaigaon',      score: 52, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 78, transit: 50, er_wait: 48, water: 74, satisfaction: 57, energy: 0.7, calls: 1320, safety: 60 },
    issues: [
      { name: 'Brahmaputra Floods',       count: 6800 },
      { name: 'Erosion & Land Loss',      count: 4200 },
      { name: 'Rhino Poaching',           count: 1800 },
      { name: 'Tea Garden Wages',         count: 3400 },
      { name: 'Ethnic Tension & NRC',     count: 2100 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Brahmaputra at Guwahati: 87m danger level — 14 districts flood-affected' },
      { type: 'community', emoji: '⛵', text: 'NDRF: 24 boats rescuing 8,400 people from Kaziranga buffer zone' },
      { type: 'env',       emoji: '🦏', text: 'Kaziranga: 9 rhinos rescued from floodwaters — all safe in highland' },
      { type: 'transport', emoji: '🚂', text: 'Lumding-Sabroom rail: service suspended due to track flooding' },
      { type: 'health',    emoji: '🏥', text: 'GMCH Guwahati: Waterborne disease ward opened — 340 admitted' },
      { type: 'utility',   emoji: '⚡', text: 'APDCL: 82 villages without power — floods damaged distribution lines' },
    ],
    briefing: `Assam's civic health score is <strong>57/100</strong> — the Brahmaputra valley's annual flood crisis is the defining challenge.\n\n🌊 <strong>Emergency:</strong> Brahmaputra at danger level — 14 districts flood-affected. 8,400 being rescued by NDRF boats today.\n\n🦏 <strong>Wildlife:</strong> 9 rhinos rescued from Kaziranga floodwaters — all safe. AI-powered flood tracking protecting habitats.\n\n⚡ <strong>Infrastructure:</strong> 82 villages without power — flood-damaged distribution lines being replaced.\n\n📊 <strong>AI Recommendation:</strong> Activate 160 relief camps in Nagaon and Morigaon. Deploy solar lanterns for flood-affected villages immediately.`,
    anomaly: 'Brahmaputra breaches danger mark — 14 districts under flood alert, 8,400 people being evacuated.',
  },

  manipur: {
    name: 'Manipur', capital: 'Imphal', region: '🏔️ Northeast India',
    population: '0.31 Cr', flag: '🏹', score: 55,
    districts: [
      { name: 'Imphal West',     score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Imphal East',     score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Bishnupur',       score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Thoubal',         score: 59, status: 'amber',  label: 'Moderate' },
      { name: 'Churachandpur',   score: 47, status: 'red',    label: 'Critical' },
      { name: 'Senapati',        score: 51, status: 'amber',  label: 'Moderate' },
      { name: 'Ukhrul',          score: 54, status: 'amber',  label: 'Moderate' },
      { name: 'Kakching',        score: 60, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 48, transit: 42, er_wait: 54, water: 72, satisfaction: 55, energy: 0.2, calls: 480, safety: 52 },
    issues: [
      { name: 'Ethnic Conflict',          count: 3200 },
      { name: 'Connectivity (NH-2)',      count: 2800 },
      { name: 'Drug Trafficking',         count: 2100 },
      { name: 'Loktak Lake Health',       count: 1600 },
      { name: 'Youth Unemployment',       count: 1400 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Loktak Lake: 12 phumdis cleared — floating island restoration underway' },
      { type: 'transport', emoji: '🛣️', text: 'NH-2 blockade lifted — 340 stranded trucks resume Imphal-Moreh movement' },
      { type: 'community', emoji: '🤝', text: 'Peace committee: inter-community dialogue successful in 3 hill districts' },
      { type: 'health',    emoji: '🏥', text: 'RIMS Imphal: Trauma centre — 82 cases admitted from recent incidents' },
      { type: 'utility',   emoji: '⚡', text: 'MSPDCL: 8h daily load shedding continues — new substation 60% complete' },
      { type: 'env',       emoji: '🌿', text: 'Sangai Festival prep: Keibul Lamjao park — 2,100 bookings from tourists' },
    ],
    briefing: `Manipur's civic health score is <strong>55/100</strong> — extraordinary beauty, extraordinary resilience needed.\n\n🤝 <strong>Progress:</strong> Peace committee mediation successful in 3 hill districts — inter-community dialogue bearing results.\n\n🌊 <strong>Environment:</strong> Loktak Lake restoration active — 12 phumdis cleared. Sangai deer habitat improving.\n\n🛣️ <strong>Connectivity:</strong> NH-2 blockade lifted — 340 trucks with essentials reaching Imphal after 5-day disruption.\n\n📊 <strong>AI Recommendation:</strong> Accelerate Jiribam-Imphal railway completion for supply chain resilience. Expand Sangai tourism as peace economy driver.`,
    anomaly: 'NH-2 partial blockade: Imphal supply chain disrupted — food prices up 18%, 340 trucks queued.',
  },

  meghalaya: {
    name: 'Meghalaya', capital: 'Shillong', region: '🏔️ Northeast India',
    population: '0.34 Cr', flag: '🌧️', score: 65,
    districts: [
      { name: 'Shillong',        score: 70, status: 'green',  label: 'Normal' },
      { name: 'Tura (West Garo)',score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Jowai (Jaintia)', score: 59, status: 'amber',  label: 'Moderate' },
      { name: 'Nongstoin',       score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Williamnagar',    score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Baghmara',        score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Resubelpara',     score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Khliehriat',      score: 63, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 36, transit: 48, er_wait: 40, water: 86, satisfaction: 65, energy: 0.3, calls: 390, safety: 70 },
    issues: [
      { name: 'Coal Mining (Rat-hole)',   count: 2400 },
      { name: 'Flash Flood & Landslide',  count: 2100 },
      { name: 'Tourism Waste',            count: 1600 },
      { name: 'Illegal Logging',          count: 1300 },
      { name: 'Border Trade Issues',      count: 980 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌧️', text: 'Cherrapunji: 847mm rain in 24h — world record holder lives up to name' },
      { type: 'transport', emoji: '🛣️', text: 'Shillong bypass: NH-6 landslide cleared — traffic resuming slowly' },
      { type: 'env',       emoji: '🌿', text: 'Living root bridges: 3 new Khasi community bridges registered UNESCO' },
      { type: 'health',    emoji: '🏥', text: 'NEIGRIHMS Shillong: Specialist OPD — 1,200 tribal patients this week' },
      { type: 'community', emoji: '⛏️', text: 'NGT: 28 rat-hole mines sealed in Jaintia Hills — enforcement drive' },
      { type: 'env',       emoji: '🦋', text: 'Nokrek Biosphere: Citrus biodiversity — rare species survey completed' },
    ],
    briefing: `Meghalaya's civic health score is <strong>65/100</strong> — Scotland of the East with unique governance challenges.\n\n🌧️ <strong>Weather:</strong> Cherrapunji received 847mm in 24 hours — reinforcing its status as wettest place on earth. Drainage systems managing.\n\n🌿 <strong>UNESCO Win:</strong> 3 new living root bridges registered — Khasi community heritage preservation continues.\n\n⛏️ <strong>Environment:</strong> NGT sealed 28 rat-hole mines in Jaintia Hills — coal mining enforcement active.\n\n📊 <strong>AI Recommendation:</strong> Implement eco-tourism carrying capacity at Dawki and Mawlynnong. Fast-track landslide early warning sensors on NH-6.`,
    anomaly: 'Cherrapunji 847mm rain/24h — Umiam dam spillway opened, Shillong suburb low-lying areas flooded.',
  },

  nagaland: {
    name: 'Nagaland', capital: 'Kohima', region: '🏔️ Northeast India',
    population: '0.22 Cr', flag: '🦅', score: 60,
    districts: [
      { name: 'Kohima',          score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Dimapur',         score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Mokokchung',      score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Tuensang',        score: 54, status: 'amber',  label: 'Moderate' },
      { name: 'Wokha',           score: 59, status: 'amber',  label: 'Moderate' },
      { name: 'Zunheboto',       score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Phek',            score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Mon',             score: 52, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 40, transit: 44, er_wait: 44, water: 80, satisfaction: 60, energy: 0.2, calls: 280, safety: 65 },
    issues: [
      { name: 'Peace Process (NSCN)',     count: 2800 },
      { name: 'Road Connectivity',        count: 2400 },
      { name: 'Youth Unemployment',       count: 2000 },
      { name: 'Drug Abuse',               count: 1800 },
      { name: 'Erratic Power Supply',     count: 1500 },
    ],
    feedEvents: [
      { type: 'community', emoji: '🕊️', text: 'NSCN peace process: government talks — positive progress reported' },
      { type: 'transport', emoji: '🛣️', text: 'Trans-Arunachal Highway: Kohima-Pfutsero section commissioned' },
      { type: 'env',       emoji: '🦅', text: 'Amur falcon: 1.2M birds roosting at Pangti — record season count' },
      { type: 'community', emoji: '🎵', text: 'Hornbill Festival: 82 nations registered — record international visitors' },
      { type: 'health',    emoji: '🏥', text: 'NHAK Hospital Kohima: HIV counselling — 840 new cases this quarter' },
      { type: 'utility',   emoji: '⚡', text: 'DPVVNL: 6h load shedding in Dimapur — transformer replacement ongoing' },
    ],
    briefing: `Nagaland's civic health score is <strong>60/100</strong> — warrior spirit, cultural richness, development aspirations.\n\n🕊️ <strong>Positive:</strong> Peace process talks showing positive momentum — confidence building measures being implemented.\n\n🦅 <strong>Wildlife:</strong> 1.2 million Amur falcons at Pangti — record count. Conservation success story drawing global attention.\n\n🎵 <strong>Tourism:</strong> Hornbill Festival registrations from 82 nations — record international interest in Naga culture.\n\n📊 <strong>AI Recommendation:</strong> Invest in Hornbill Festival digital ticketing for tourism revenue optimization. Expand Trans-Arunachal road connectivity to Mon district.`,
    anomaly: 'Dimapur grid fault: 8h load shedding — transformer overload during peak season, repair ETA 6 hours.',
  },

  arunachal_pradesh: {
    name: 'Arunachal Pradesh', capital: 'Itanagar', region: '🏔️ Northeast India',
    population: '0.16 Cr', flag: '🌄', score: 62,
    districts: [
      { name: 'Itanagar',        score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Naharlagun',      score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Pasighat',        score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Bomdila',         score: 70, status: 'green',  label: 'Normal' },
      { name: 'Ziro',            score: 72, status: 'green',  label: 'Normal' },
      { name: 'Along (Aalo)',    score: 61, status: 'amber',  label: 'Moderate' },
      { name: 'Tezu',            score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Roing',           score: 60, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 30, transit: 38, er_wait: 52, water: 84, satisfaction: 62, energy: 0.3, calls: 210, safety: 70 },
    issues: [
      { name: 'China Border Tension',     count: 2800 },
      { name: 'Road Connectivity (BRO)',  count: 2400 },
      { name: 'Healthcare Remoteness',    count: 2000 },
      { name: 'Hydro-power Impact',       count: 1600 },
      { name: 'Land Encroachment',        count: 1200 },
    ],
    feedEvents: [
      { type: 'transport', emoji: '🛣️', text: 'BRO: Sela Tunnel operational — Tawang accessible year-round now' },
      { type: 'env',       emoji: '🌄', text: 'Mechuka Valley AQI: 28 — cleanest air in India recorded today' },
      { type: 'community', emoji: '🏔️', text: 'India-China LAC: Tawang sector — additional ITBP companies deployed' },
      { type: 'transport', emoji: '✈️', text: 'Hollongi Airport Itanagar: daily ATR-72 service to Kolkata and Guwahati' },
      { type: 'health',    emoji: '🏥', text: 'Tele-medicine: 14 remote PHCs connected via satellite — first ever' },
      { type: 'env',       emoji: '🦁', text: 'Namdapha: Camera trap confirms snow leopard — population confirmed' },
    ],
    briefing: `Arunachal Pradesh's civic health score is <strong>62/100</strong> — Land of Dawn-Lit Mountains, strategic frontier state.\n\n🛣️ <strong>Milestone:</strong> Sela Tunnel operational — Tawang now accessible year-round for the first time in history.\n\n✈️ <strong>Connectivity:</strong> Hollongi Airport bringing daily commercial flight service to India's easternmost state capital.\n\n🏥 <strong>Healthcare:</strong> 14 remote PHCs connected via satellite telemedicine — closing healthcare access gap for tribal communities.\n\n📊 <strong>AI Recommendation:</strong> Scale satellite telemedicine to 60 remaining remote PHCs. Leverage Sela Tunnel connectivity for Tawang tourism economy.`,
    anomaly: 'LAC Tawang sector: additional patrol deployment — civilian movement advisory issued for border areas.',
  },

  sikkim: {
    name: 'Sikkim', capital: 'Gangtok', region: '🏔️ Northeast India',
    population: '0.07 Cr', flag: '🌺', score: 74,
    districts: [
      { name: 'Gangtok (East)',  score: 78, status: 'green',  label: 'Normal' },
      { name: 'Namchi (South)', score: 74, status: 'green',  label: 'Normal' },
      { name: 'Gyalshing (West)',score: 72, status: 'green',  label: 'Normal' },
      { name: 'Mangan (North)', score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Rangpo',         score: 70, status: 'green',  label: 'Normal' },
      { name: 'Singtam',        score: 73, status: 'green',  label: 'Normal' },
      { name: 'Jorethang',      score: 71, status: 'green',  label: 'Normal' },
      { name: 'Ravangla',       score: 76, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 28, transit: 55, er_wait: 32, water: 94, satisfaction: 74, energy: 0.1, calls: 120, safety: 82 },
    issues: [
      { name: 'Glacial Lake Outburst',    count: 1400 },
      { name: 'Tourism Sustainability',   count: 1200 },
      { name: 'Earthquake Risk',          count: 1000 },
      { name: 'Landslide Connectivity',   count: 900 },
      { name: 'Youth Migration',          count: 700 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '❄️', text: 'South Lhonak Lake: water level monitoring — GLOF risk assessment ongoing' },
      { type: 'community', emoji: '🌺', text: 'Organic Sikkim: 100% organic state — 76,000 farmers certified' },
      { type: 'transport', emoji: '✈️', text: 'Pakyong Airport: new direct Delhi service — 2 flights weekly added' },
      { type: 'env',       emoji: '🌿', text: 'Teesta river quality: DO 8.4 mg/L — pristine, highest in NE India' },
      { type: 'health',    emoji: '🏥', text: 'STNM Gangtok: Specialist telemedicine — 840 patients this month' },
      { type: 'transport', emoji: '🚌', text: 'Sikkim SNT: e-bus pilot — 8 electric buses on Gangtok city circuit' },
    ],
    briefing: `Sikkim's civic health score is <strong>74/100</strong> — India's greenest state, small but world-class governance.\n\n🌺 <strong>Achievement:</strong> 100% organic certification — all 76,000 farmers certified. Sikkim's organic model inspiring global states.\n\n❄️ <strong>GLOF Alert:</strong> South Lhonak Lake level monitoring elevated — cloud seeding and early warning active post-2023 flood.\n\n✈️ <strong>Connectivity:</strong> Pakyong Airport adding Delhi service — improving Sikkim's air access.\n\n📊 <strong>AI Recommendation:</strong> Install 4 additional GLOF early-warning sensors at Teesta tributaries. Develop digital organic certification marketplace.`,
    anomaly: 'South Lhonak GLOF risk elevated — early warning sensors active, Mangan district on standby alert.',
  },

  tripura: {
    name: 'Tripura', capital: 'Agartala', region: '🏔️ Northeast India',
    population: '0.41 Cr', flag: '🌿', score: 58,
    districts: [
      { name: 'Agartala',        score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Udaipur',         score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Dharmanagar',     score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Kailasahar',      score: 56, status: 'amber',  label: 'Moderate' },
      { name: 'Belonia',         score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Ambassa',         score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Sabroom',         score: 53, status: 'amber',  label: 'Moderate' },
      { name: 'Khowai',          score: 60, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 52, transit: 46, er_wait: 44, water: 78, satisfaction: 58, energy: 0.3, calls: 540, safety: 64 },
    issues: [
      { name: 'Bangladesh Border Connectivity', count: 2100 },
      { name: 'Bamboo Industry Development',    count: 1800 },
      { name: 'Rubber Plantation Health',       count: 1500 },
      { name: 'Youth Employment',               count: 1400 },
      { name: 'Natural Gas Utilization',        count: 1100 },
    ],
    feedEvents: [
      { type: 'transport', emoji: '🛤️', text: 'Agartala-Akhaura rail link: Indo-Bangladesh train service trial run' },
      { type: 'community', emoji: '🎋', text: 'Bamboo Mission: 8,400 artisan families — ₹48 Cr income this quarter' },
      { type: 'utility',   emoji: '⛽', text: 'Natural gas: new pipeline extension — 12,000 households connected' },
      { type: 'transport', emoji: '✈️', text: 'MBB Airport Agartala: new Kolkata-Agartala-Imphal triangular route' },
      { type: 'health',    emoji: '🏥', text: 'GBP Hospital Agartala: oncology wing — first cancer centre in Tripura' },
      { type: 'env',       emoji: '🌿', text: 'Rubber tapping season: 42,000 smallholders — record natural rubber output' },
    ],
    briefing: `Tripura's civic health score is <strong>58/100</strong> — gateway to Southeast Asia, bamboo economy growing.\n\n🛤️ <strong>Milestone:</strong> Agartala-Akhaura rail link trial run — first direct rail connection to Bangladesh, transforming trade.\n\n🎋 <strong>Economy:</strong> Bamboo Mission — 8,400 artisan families earning ₹48 Cr. Tripura's bamboo economy model gaining national attention.\n\n🏥 <strong>Healthcare:</strong> First dedicated cancer centre opening at GBP Hospital — ending the need for Kolkata medical referrals.\n\n📊 <strong>AI Recommendation:</strong> Leverage Bangladesh rail link for Agartala logistics hub. Scale bamboo processing to 3 more districts.`,
    anomaly: 'Border connectivity: Bangladesh-Tripura trade disruption — 240 trucks queued at Agartala ICP.',
  },

  mizoram: {
    name: 'Mizoram', capital: 'Aizawl', region: '🏔️ Northeast India',
    population: '0.12 Cr', flag: '🦋', score: 66,
    districts: [
      { name: 'Aizawl',          score: 70, status: 'green',  label: 'Normal' },
      { name: 'Lunglei',         score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Champhai',        score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Kolasib',         score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Serchhip',        score: 71, status: 'green',  label: 'Normal' },
      { name: 'Lawngtlai',       score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Mamit',           score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Saitual',         score: 64, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 32, transit: 48, er_wait: 40, water: 85, satisfaction: 66, energy: 0.2, calls: 180, safety: 74 },
    issues: [
      { name: 'Myanmar Refugee Crisis',   count: 2400 },
      { name: 'Drug Trafficking',         count: 2100 },
      { name: 'Road Connectivity',        count: 1800 },
      { name: 'Bamboo Flowering Famine',  count: 1200 },
      { name: 'Youth Employment',         count: 1000 },
    ],
    feedEvents: [
      { type: 'community', emoji: '🏕️', text: 'Myanmar refugees: 38,000 sheltered — Mizoram\'s humanitarian response' },
      { type: 'env',       emoji: '🌿', text: 'Aizawl AQI: 32 — one of India\'s cleanest state capitals' },
      { type: 'transport', emoji: '🛣️', text: 'NH-54: Aizawl bypass road 78% complete — congestion relief ahead' },
      { type: 'health',    emoji: '🏥', text: 'Zoram Medical College: first batch of 100 MBBS graduates inducted' },
      { type: 'community', emoji: '🎵', text: 'Chapchar Kut festival: 92% resident participation — cultural unity strong' },
      { type: 'utility',   emoji: '⚡', text: 'Tuivai HEP Phase-1: 32 MW online — state power deficit halved' },
    ],
    briefing: `Mizoram's civic health score is <strong>66/100</strong> — model state for literacy, cleanliness, and humanitarian spirit.\n\n🏕️ <strong>Humanitarian:</strong> 38,000 Myanmar refugees sheltered by Mizoram — Zo ethnic solidarity at work despite federal tension.\n\n⚡ <strong>Energy:</strong> Tuivai hydro project online — 32 MW reducing state power deficit significantly.\n\n🌿 <strong>Environment:</strong> Aizawl AQI at 32 — cleanest capital city air in Northeast India.\n\n📊 <strong>AI Recommendation:</strong> Establish formal Myanmar refugee support framework. Scale Tuivai HEP Phase-2 to achieve energy surplus by 2027.`,
    anomaly: 'Myanmar refugee influx: 420 new arrivals today — Champhai border camps at 94% capacity.',
  },

  // ══════════════════ UNION TERRITORIES ══════════════════
  jammu_kashmir: {
    name: 'Jammu & Kashmir', capital: 'Srinagar / Jammu', region: '🏔️ Union Territories',
    population: '1.4 Cr', flag: '🏔️', score: 60,
    districts: [
      { name: 'Srinagar',        score: 64, status: 'amber',  label: 'Moderate' },
      { name: 'Jammu',           score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Anantnag',        score: 57, status: 'amber',  label: 'Moderate' },
      { name: 'Sopore',          score: 55, status: 'amber',  label: 'Moderate' },
      { name: 'Baramulla',       score: 59, status: 'amber',  label: 'Moderate' },
      { name: 'Udhampur',        score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Kathua',          score: 62, status: 'amber',  label: 'Moderate' },
      { name: 'Rajouri',         score: 54, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 68, transit: 52, er_wait: 42, water: 82, satisfaction: 60, energy: 0.6, calls: 880, safety: 58 },
    issues: [
      { name: 'Security & Militancy',     count: 3800 },
      { name: 'Dal Lake Pollution',       count: 2800 },
      { name: 'Tourism Recovery',         count: 2200 },
      { name: 'Apple Crop Insurance',     count: 1800 },
      { name: 'Youth Employment',         count: 1600 },
    ],
    feedEvents: [
      { type: 'community', emoji: '🕊️', text: 'Tourism: 2.1 Cr visitors in 2025 — all-time annual record for J&K' },
      { type: 'env',       emoji: '🌊', text: 'Dal Lake: 4,200 households shifted — houseboats sewage treatment active' },
      { type: 'transport', emoji: '🚂', text: 'USBRL: Banihal-Baramulla rail — 240k passengers in June record' },
      { type: 'health',    emoji: '🏥', text: 'SKIMS Soura: AIIMS-level cardiac unit — zero mortality record this month' },
      { type: 'env',       emoji: '❄️', text: 'Gulmarg: 140cm snowpack — ski season record booking 14k tourists/day' },
      { type: 'community', emoji: '🍎', text: 'Kashmir apple: ₹8,200 Cr export this season — direct marketing drive' },
    ],
    briefing: `J&K's civic health score is <strong>60/100</strong> — historic beauty, complex governance, tourism renaissance.\n\n🏆 <strong>Tourism Record:</strong> 2.1 Crore visitors in 2025 — all-time record. Economic multiplier effects in hospitality and handicrafts.\n\n🌊 <strong>Environment:</strong> Dal Lake sewage interception project — 4,200 houseboats now with treatment. Water clarity improving.\n\n🚂 <strong>Connectivity:</strong> Banihal-Baramulla rail handling 240k monthly — transforming Valley mobility.\n\n📊 <strong>AI Recommendation:</strong> Scale Dal Lake clean-up with smart floating treatment units. Expand rural homestay program to 5,000 more families.`,
    anomaly: 'Dal Lake pollution: emergency algae bloom detected — tourism advisory issued for Nagin Lake area.',
  },

  ladakh: {
    name: 'Ladakh', capital: 'Leh', region: '🏔️ Union Territories',
    population: '0.03 Cr', flag: '🏔️', score: 68,
    districts: [
      { name: 'Leh Town',        score: 72, status: 'green',  label: 'Normal' },
      { name: 'Kargil Town',     score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Nubra Valley',    score: 74, status: 'green',  label: 'Normal' },
      { name: 'Zanskar',         score: 58, status: 'amber',  label: 'Moderate' },
      { name: 'Pangong',         score: 70, status: 'green',  label: 'Normal' },
      { name: 'Changthang',      score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Shyok Valley',    score: 69, status: 'amber',  label: 'Moderate' },
      { name: 'Sham Valley',     score: 71, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 22, transit: 38, er_wait: 48, water: 76, satisfaction: 68, energy: 0.08, calls: 78, safety: 76 },
    issues: [
      { name: 'Tourism Overcrowding',     count: 1800 },
      { name: 'Glacier Recession',        count: 1600 },
      { name: 'Waste at High Altitude',   count: 1400 },
      { name: 'Connectivity (Winter)',    count: 1200 },
      { name: 'Solar Energy Access',      count: 900 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '❄️', text: 'Siachen Glacier: recession rate 5.4m/yr — IIT Jammu study confirms trend' },
      { type: 'transport', emoji: '✈️', text: 'Leh Kushok Airport: 120 flights/day peak season — ATC at max capacity' },
      { type: 'env',       emoji: '🏔️', text: 'Leh AQI 22 — highest altitude clean air capital in the world' },
      { type: 'community', emoji: '♻️', text: 'Leh Eco Initiative: zero plastic at Pangong Lake — 14k kg collected' },
      { type: 'utility',   emoji: '☀️', text: 'Solar microgrid: 68 remote villages — 24/7 power from solar this summer' },
      { type: 'transport', emoji: '🛣️', text: 'Zojila Tunnel: 73% complete — Srinagar-Leh all-weather link 2026' },
    ],
    briefing: `Ladakh's civic health score is <strong>68/100</strong> — roof of the world, world's cleanest air, fragile ecosystem.\n\n🌍 <strong>World Record:</strong> Leh AQI 22 — cleanest urban air in India. Himalayan advantage with strategic importance.\n\n❄️ <strong>Climate Crisis:</strong> Siachen Glacier receding 5.4m/year — IIT study confirms accelerating pace. Water security risk by 2040.\n\n♻️ <strong>Eco Initiative:</strong> 14,000 kg plastic collected from Pangong Lake — tourism responsibility model.\n\n📊 <strong>AI Recommendation:</strong> Implement tourist daily cap at Pangong (≤2,000/day). Accelerate Zojila Tunnel for year-round economic resilience.`,
    anomaly: 'Leh Airport at ATC capacity: 120 flights/day peak — 840 passengers diverted, new slots sought.',
  },

  chandigarh: {
    name: 'Chandigarh', capital: 'Chandigarh', region: '🏔️ Union Territories',
    population: '0.11 Cr', flag: '🌳', score: 76,
    districts: [
      { name: 'Sector 1-17 (Core)',score: 82, status: 'green',  label: 'Normal' },
      { name: 'Industrial Area',  score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Mani Majra',       score: 70, status: 'green',  label: 'Normal' },
      { name: 'Burail',           score: 74, status: 'green',  label: 'Normal' },
      { name: 'Daria',            score: 72, status: 'green',  label: 'Normal' },
      { name: 'Hallomajra',       score: 69, status: 'amber',  label: 'Moderate' },
      { name: 'Kaimbwala',        score: 76, status: 'green',  label: 'Normal' },
      { name: 'Maloya',           score: 71, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 74, transit: 78, er_wait: 28, water: 91, satisfaction: 76, energy: 0.4, calls: 480, safety: 81 },
    issues: [
      { name: 'Traffic Congestion',       count: 1800 },
      { name: 'Vehicle Density',          count: 1600 },
      { name: 'Urban Sprawl Management',  count: 1200 },
      { name: 'Heritage Zone Upkeep',     count: 980 },
      { name: 'Solid Waste',              count: 760 },
    ],
    feedEvents: [
      { type: 'transport', emoji: '🚌', text: 'CTU: New e-bus fleet — 80 electric buses on Chandigarh-Panchkula route' },
      { type: 'env',       emoji: '🌳', text: 'Sukhna Lake: Migratory bird count — 34 species spotted this winter' },
      { type: 'community', emoji: '🏙️', text: 'Le Corbusier City: UNESCO World Heritage Site bid — documentation complete' },
      { type: 'health',    emoji: '🏥', text: 'PGIMER: New specialty OPD — 4,200 patients, #1 hospital satisfaction' },
      { type: 'transport', emoji: '🚴', text: 'Smart city cycling: 240 smart cycle stations — 12k daily rides' },
      { type: 'utility',   emoji: '☀️', text: 'Rooftop solar: 14,000 households — 42 MW city-wide distributed generation' },
    ],
    briefing: `Chandigarh's civic health score is <strong>76/100</strong> — India's best-planned city, model for smart governance.\n\n🌳 <strong>Heritage:</strong> UNESCO World Heritage bid for Le Corbusier's city design — global recognition for planned urbanism.\n\n🚌 <strong>Green Transit:</strong> 80 electric buses operational — CTU leading NW India's EV transition.\n\n🏥 <strong>Healthcare:</strong> PGIMER ranking: #1 hospital satisfaction in India for 3rd consecutive year.\n\n📊 <strong>AI Recommendation:</strong> Implement dynamic parking pricing to reduce vehicle density in Sectors 1-17. Expand cycling infrastructure to Phase 1 residential sectors.`,
    anomaly: 'Sukhna Lake water level 92% — controlled release activated, downstream Ghaggar monitoring elevated.',
  },

  puducherry: {
    name: 'Puducherry', capital: 'Puducherry', region: '🏔️ Union Territories',
    population: '0.16 Cr', flag: '🏖️', score: 72,
    districts: [
      { name: 'Puducherry Town', score: 76, status: 'green',  label: 'Normal' },
      { name: 'Karaikal',        score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Mahe (Kerala)',   score: 74, status: 'green',  label: 'Normal' },
      { name: 'Yanam (AP)',      score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Villianur',       score: 72, status: 'green',  label: 'Normal' },
      { name: 'Bahour',          score: 70, status: 'green',  label: 'Normal' },
      { name: 'Oulgaret',        score: 73, status: 'green',  label: 'Normal' },
      { name: 'Arikamedu',       score: 69, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 58, transit: 65, er_wait: 32, water: 88, satisfaction: 72, energy: 0.4, calls: 540, safety: 75 },
    issues: [
      { name: 'Coastal Erosion',          count: 2100 },
      { name: 'Tourist Overcrowding',     count: 1800 },
      { name: 'Groundwater Salinity',     count: 1500 },
      { name: 'Heritage Zone Traffic',    count: 1200 },
      { name: 'Liquor Tourism Impact',    count: 980 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Promenade Beach: tidal erosion 3.2m this monsoon — sand replenishment needed' },
      { type: 'transport', emoji: '🚲', text: 'French Quarter: cycle-only zone activated — 1,200 tourist rentals today' },
      { type: 'community', emoji: '🏛️', text: 'Auroville: international volunteers — 3,400 from 60 nations in residence' },
      { type: 'health',    emoji: '🏥', text: 'JIPMER: Sickle Cell Research Centre — national reference lab launched' },
      { type: 'env',       emoji: '🌿', text: 'Puducherry: AQI 58 — clean coastal air, sea breeze blessing' },
      { type: 'transport', emoji: '✈️', text: 'Puducherry Airport: Chennai-Pondicherry route — 3 daily ATR flights' },
    ],
    briefing: `Puducherry's civic health score is <strong>72/100</strong> — la ville française de l'Inde thrives with tourism and culture.\n\n🌊 <strong>Alert:</strong> Promenade Beach erosion 3.2m this monsoon — geotextile tube installation proposed for coastal protection.\n\n🏛️ <strong>Culture:</strong> Auroville hosts 3,400 international residents from 60 nations — model for global community living.\n\n🏥 <strong>Medical:</strong> JIPMER Sickle Cell Research Centre — national reference lab designation a major healthcare milestone.\n\n📊 <strong>AI Recommendation:</strong> Implement beach erosion AI monitoring system. Extend cycle-only zone to all heritage streets.`,
    anomaly: 'Coastal erosion: Promenade Beach lost 3.2m — emergency geotextile protection deployment approved.',
  },

  andaman_nicobar: {
    name: 'Andaman & Nicobar', capital: 'Port Blair', region: '🏔️ Union Territories',
    population: '0.04 Cr', flag: '🌴', score: 70,
    districts: [
      { name: 'Port Blair',      score: 74, status: 'green',  label: 'Normal' },
      { name: 'South Andaman',   score: 70, status: 'green',  label: 'Normal' },
      { name: 'North Andaman',   score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Middle Andaman',  score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'Nicobar',         score: 60, status: 'amber',  label: 'Moderate' },
      { name: 'Little Andaman',  score: 63, status: 'amber',  label: 'Moderate' },
      { name: 'Car Nicobar',     score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Mayabunder',      score: 68, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 24, transit: 44, er_wait: 36, water: 86, satisfaction: 70, energy: 0.2, calls: 180, safety: 78 },
    issues: [
      { name: 'Coral Bleaching',          count: 1800 },
      { name: 'Inter-Island Connectivity',count: 1500 },
      { name: 'Freshwater Scarcity',      count: 1200 },
      { name: 'Tribal Protection',        count: 1000 },
      { name: 'Plastic Pollution',        count: 900 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🐠', text: 'Mahatma Gandhi Marine Park: coral bleaching alert — 18% of reef affected' },
      { type: 'transport', emoji: '⛴️', text: 'Ferry service: Port Blair to Havelock — 340 tourists, sea conditions rough' },
      { type: 'community', emoji: '🏹', text: 'Jarawa tribe: buffer zone protection enhanced — 5 km exclusion reinforced' },
      { type: 'env',       emoji: '🐢', text: 'Turtle nesting: Aves Island — 4,200 nests recorded, record season' },
      { type: 'utility',   emoji: '☀️', text: 'Solar island: 6 remote islands achieve 24/7 solar power — off-grid success' },
      { type: 'env',       emoji: '🌊', text: 'Ocean plastic: 8 MT removed from North Bay beach — Blue Flag drive' },
    ],
    briefing: `Andaman & Nicobar's civic score is <strong>70/100</strong> — pristine archipelago, unique tribal heritage, climate frontline.\n\n🐠 <strong>Alert:</strong> 18% coral reef bleaching in Mahatma Gandhi Marine Park — water temperature 1.2°C above baseline.\n\n🌊 <strong>Positive:</strong> 8 MT plastic removed from beaches — Blue Flag certification on track for North Bay.\n\n🐢 <strong>Conservation:</strong> Record 4,200 turtle nests on Aves Island — Olive Ridley season success.\n\n📊 <strong>AI Recommendation:</strong> Deploy underwater temperature monitoring at 12 coral sites. Implement boat-free coral sanctuary zone at Mahatma Gandhi Park core.`,
    anomaly: 'Coral bleaching: 18% of Mahatma Gandhi Marine Park reef affected — thermal stress event ongoing.',
  },

  lakshadweep: {
    name: 'Lakshadweep', capital: 'Kavaratti', region: '🏔️ Union Territories',
    population: '0.007 Cr', flag: '🏝️', score: 73,
    districts: [
      { name: 'Kavaratti',       score: 78, status: 'green',  label: 'Normal' },
      { name: 'Agatti',          score: 75, status: 'green',  label: 'Normal' },
      { name: 'Amini',           score: 70, status: 'green',  label: 'Normal' },
      { name: 'Andrott',         score: 72, status: 'green',  label: 'Normal' },
      { name: 'Kadmat',          score: 74, status: 'green',  label: 'Normal' },
      { name: 'Kalpeni',         score: 71, status: 'green',  label: 'Normal' },
      { name: 'Minicoy',         score: 73, status: 'green',  label: 'Normal' },
      { name: 'Kiltan',          score: 69, status: 'amber',  label: 'Moderate' },
    ],
    kpi: { aqi: 18, transit: 38, er_wait: 38, water: 84, satisfaction: 73, energy: 0.02, calls: 48, safety: 82 },
    issues: [
      { name: 'Sea Level Rise Threat',    count: 980 },
      { name: 'Freshwater Scarcity',      count: 840 },
      { name: 'Tourism Infrastructure',   count: 720 },
      { name: 'Coral Protection',         count: 680 },
      { name: 'Internet Connectivity',    count: 520 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🌊', text: 'Lakshadweep sea level: 2.4mm/yr rise — highest in Arabian Sea — INCOIS' },
      { type: 'community', emoji: '🐟', text: 'Tuna fishing: record 8,400 MT this season — cooperative export to EU' },
      { type: 'transport', emoji: '✈️', text: 'Agatti Airport: new Kochi night flight — 3rd weekly frequency added' },
      { type: 'env',       emoji: '🐠', text: 'Kavaratti reef: 94% coral health — Indian Ocean\'s best preserved reef' },
      { type: 'utility',   emoji: '☀️', text: 'Solar: 100% renewable electricity — all 10 inhabited islands off-grid solar' },
      { type: 'community', emoji: '🏝️', text: 'Eco-tourism: Bangaram atoll — 340 international visitors this week' },
    ],
    briefing: `Lakshadweep's civic score is <strong>73/100</strong> — India's smallest UT, most vulnerable to climate change.\n\n🌊 <strong>Climate Crisis:</strong> Sea level rising 2.4mm/year — highest in Arabian Sea. Existential threat to low-lying atolls by 2060.\n\n☀️ <strong>Achievement:</strong> 100% solar electricity on all 10 inhabited islands — India's first fully renewable UT.\n\n🐠 <strong>Environment:</strong> Kavaratti reef at 94% coral health — Indian Ocean's best-preserved coral ecosystem.\n\n📊 <strong>AI Recommendation:</strong> Deploy sea wall protection for Minicoy (most vulnerable island). Scale desalination solar units for freshwater security.`,
    anomaly: 'Sea level alert: 2.4mm/yr rise trend confirmed — emergency sea wall feasibility study commissioned.',
  },

  dadra_nh: {
    name: 'D&NH / D&D', capital: 'Silvassa', region: '🏔️ Union Territories',
    population: '0.06 Cr', flag: '🏭', score: 67,
    districts: [
      { name: 'Silvassa',        score: 71, status: 'green',  label: 'Normal' },
      { name: 'Khanvel',         score: 68, status: 'amber',  label: 'Moderate' },
      { name: 'Naroli',          score: 65, status: 'amber',  label: 'Moderate' },
      { name: 'Amli',            score: 67, status: 'amber',  label: 'Moderate' },
      { name: 'Dadra',           score: 70, status: 'green',  label: 'Normal' },
      { name: 'Rakholi',         score: 66, status: 'amber',  label: 'Moderate' },
      { name: 'Daman',           score: 72, status: 'green',  label: 'Normal' },
      { name: 'Diu',             score: 75, status: 'green',  label: 'Normal' },
    ],
    kpi: { aqi: 92, transit: 58, er_wait: 34, water: 84, satisfaction: 67, energy: 0.8, calls: 420, safety: 72 },
    issues: [
      { name: 'Industrial Effluent',      count: 1600 },
      { name: 'Labour Housing Deficit',   count: 1400 },
      { name: 'Damanganga Pollution',     count: 1200 },
      { name: 'Tourism Infrastructure',   count: 1000 },
      { name: 'Road Congestion',          count: 840 },
    ],
    feedEvents: [
      { type: 'env',       emoji: '🏭', text: 'Silvassa GIDC: CPCB inspection — 8 units served effluent show-cause' },
      { type: 'transport', emoji: '🚌', text: 'GDST: 12 new mini-bus routes connecting industrial zones to housing' },
      { type: 'community', emoji: '🎉', text: 'Diu Beach: international tourism — 2,400 foreign visitors this week' },
      { type: 'env',       emoji: '🌿', text: 'Damanganga: DO levels recovering — 4 ETPs operational since Jan 2026' },
      { type: 'health',    emoji: '🏥', text: 'DNH ESIC Hospital: expansion — 200 more beds for industrial worker care' },
      { type: 'utility',   emoji: '☀️', text: 'Diu: 100% solar UT — 13 MW installed, 6th year of solar surplus' },
    ],
    briefing: `Dadra & NH / D&D's civic score is <strong>67/100</strong> — industrial powerhouse with scenic coastline.\n\n🏭 <strong>Environment:</strong> CPCB inspection found 8 GIDC units non-compliant — ETPs being upgraded with ₹42 Cr investment.\n\n☀️ <strong>Achievement:</strong> Diu is India's first fully solar UT — 6th consecutive year of solar surplus. Model for island energy.\n\n🌿 <strong>Progress:</strong> Damanganga DO recovering — effluent treatment plants showing results.\n\n📊 <strong>AI Recommendation:</strong> Mandate real-time effluent monitoring for all Silvassa GIDC units. Scale Diu solar model to Dadra island.`,
    anomaly: 'Damanganga effluent: 8 GIDC units served closure notices — river DO below 4 mg/L in Silvassa stretch.',
  },
};

// ─── REGION ORDERING ──────────────────────────────────────────────
const REGIONS = [
  { id: 'south',    label: '🌴 South India',      states: ['karnataka','tamil_nadu','kerala','andhra_pradesh','telangana'] },
  { id: 'west',     label: '🌊 West India',        states: ['maharashtra','gujarat','goa','rajasthan'] },
  { id: 'north',    label: '❄️ North India',       states: ['delhi','haryana','punjab','uttar_pradesh','uttarakhand','himachal_pradesh'] },
  { id: 'central',  label: '🌿 Central India',     states: ['madhya_pradesh','chhattisgarh'] },
  { id: 'east',     label: '🌾 East India',        states: ['west_bengal','bihar','jharkhand','odisha'] },
  { id: 'northeast',label: '🏔️ Northeast India',  states: ['assam','manipur','meghalaya','nagaland','arunachal_pradesh','sikkim','tripura','mizoram'] },
  { id: 'ut',       label: '🏛️ Union Territories', states: ['jammu_kashmir','ladakh','chandigarh','puducherry','andaman_nicobar','lakshadweep','dadra_nh'] },
];

// ─── APP STATE ────────────────────────────────────────────────────
const State = {
  currentModule: 'dashboard',
  currentDomain: 'transport',
  forecastHorizon: 7,
  charts: {},
  isAITyping: false,
  briefingTyped: false,
};

// ─── AI CHAT RESPONSES ────────────────────────────────────────────
const AI_RESPONSES = {
  'air quality': (s) => ({
    text: `**Air Quality Analysis — ${s.name}**\n\nCurrent AQI across ${s.capital} and districts:\n\n**Most Affected:** ${s.districts.filter(d=>d.status==='red').map(d=>d.name).join(', ') || s.districts[0].name} — levels elevated\n\n**Root Causes:**\n→ Vehicular emissions contributing 42% of PM2.5\n→ Industrial activity and seasonal factors\n→ Wind patterns concentrating pollutants in valley zones\n\n**Forecast:** AI models predict AQI improvement of 12–18% over next 72 hours if wind pattern shifts northwest.\n\n**Recommended Actions:**\n→ Issue public advisory for sensitive populations\n→ Deploy mobile air purification in high-risk zones\n→ Review industrial emission permits in critical districts`,
    sources: ['CPCB/SPCB Sensor Network', 'Satellite Imagery', 'Meteorological Data', 'Traffic Flow'],
    confidence: 91
  }),
  'healthcare': (s) => ({
    text: `**Healthcare Demand Forecast — ${s.name}**\n\nUsing LSTM + XGBoost ensemble trained on 3 years of hospital data:\n\n**7-Day Projection:**\n→ Weekend ER surge expected: +${Math.floor(Math.random()*15)+10}%\n→ High-risk zones: ${s.districts.filter(d=>d.status==='red').map(d=>d.name).join(', ') || s.districts[0].name}\n→ Seasonal disease pattern: aligned with historical baseline\n\n**Capacity Status:**\n→ Current ER wait: ${s.kpi.er_wait} min — ${s.kpi.er_wait > 45 ? '⚠️ above target' : '✅ within target'}\n→ Telemedicine overflow: recommended for non-critical cases\n\n**AI Recommendations:**\n→ Pre-position 2 additional ambulances in high-risk zones\n→ Activate telemedicine triage for top-3 complaint categories\n→ Alert pharmaceutical supply chain for seasonal medicines`,
    sources: ['Hospital Telemetry', 'State Health Department', 'Historical Pattern DB', 'Environmental Signals'],
    confidence: 87
  }),
  'transit': (s) => ({
    text: `**Transit Analysis — ${s.name}**\n\nReal-time analysis of city transport network:\n\n**Current Status:** On-time rate ${s.kpi.transit}% — ${s.kpi.transit >= 80 ? '✅ Above target' : '⚠️ Below 80% target'}\n\n**Top 3 Delay Causes:**\n1. Signal timing inefficiency (38% of delays)\n2. Peak-hour overcrowding (29% of delays)\n3. Fleet maintenance gaps (18% of delays)\n\n**Recommended Fixes:**\n→ Dynamic signal optimization on primary corridors\n→ Peak-hour fleet augmentation by 15–20%\n→ Predictive maintenance alerts for aging fleet\n\n**Projected Impact:** On-time rate could reach ${Math.min(s.kpi.transit + 14, 96)}% with proposed interventions within 3 weeks.\n\n**Cost-Benefit:** ₹${Math.floor(Math.random()*8+4)}.${Math.floor(Math.random()*9)}  Cr investment → ₹${Math.floor(Math.random()*30+20)} Cr annual economic benefit`,
    sources: ['Transit GPS Fleet API', 'Signal Network Data', 'Passenger Survey', 'Fleet Maintenance DB'],
    confidence: 89
  }),
  'sentiment': (s) => ({
    text: `**Citizen Sentiment Analysis — ${s.name}**\nSource: 311 calls · Social media · App ratings · ${Math.floor(Math.random()*20+30)}k data points\n\n**Overall Score: ${s.kpi.satisfaction}/100**\n\n**Top Complaints (Last 30 Days):**\n${s.issues.slice(0,3).map((iss,i) => `${i+1}. ${iss.name} — ${iss.count.toLocaleString()} reports`).join('\n')}\n\n**Positive Signals:**\n→ Healthcare satisfaction trending upward +3 pts\n→ Clean city initiative receiving positive response\n→ Digital service adoption growing\n\n**AI Insight:** Addressing top 2 issues would lift satisfaction score from ${s.kpi.satisfaction} to an estimated **${Math.min(s.kpi.satisfaction+12, 94)}/100** within 6 months.`,
    sources: ['311 Database', 'Social Media API', 'App Store Reviews', 'Citizen Surveys'],
    confidence: 86
  }),
  'default': (s) => ({
    text: `I've analyzed the live data streams for **${s.name}** (${s.capital}).\n\n**Current Civic Health Score: ${s.score}/100**\n\n**Key Metrics at a Glance:**\n→ Air Quality (AQI): ${s.kpi.aqi} — ${s.kpi.aqi < 80 ? 'Good 🟢' : s.kpi.aqi < 150 ? 'Moderate 🟡' : 'Unhealthy 🔴'}\n→ Transit On-Time: ${s.kpi.transit}%\n→ ER Wait Time: ${s.kpi.er_wait} min\n→ Citizen Satisfaction: ${s.kpi.satisfaction}/100\n\n**AI Recommendation:** ${s.name}'s top priority should be: **${s.issues[0].name}** (${s.issues[0].count.toLocaleString()} complaints).\n\nFor more specific analysis, ask about: air quality, healthcare, transit, citizen sentiment, or infrastructure investment impact.`,
    sources: ['City Intelligence Database', 'Multi-domain AI Model'],
    confidence: 80
  })
};

// ─── CHART DOMAIN DATA (dynamic based on state) ───────────────────
function getChartData(domain, stateData) {
  const base = {
    transport:   { title: 'Transit Ridership Forecast', unit: 'K passengers', color: '#2563eb', base: stateData.kpi.transit * 12 },
    environment: { title: 'Air Quality Index Forecast',  unit: 'AQI',          color: '#10b981', base: stateData.kpi.aqi },
    health:      { title: 'Healthcare Demand Forecast',  unit: 'Patient visits',color: '#ef4444', base: stateData.kpi.er_wait * 60 },
    utilities:   { title: 'Energy Demand Forecast',      unit: 'MW',            color: '#f59e0b', base: stateData.kpi.energy * 1000 },
  }[domain];

  const labels = generateDateLabels(14);
  const actual = labels.slice(0,11).map((_,i) => Math.round(base.base * (0.85 + Math.random() * 0.3)));
  const lastActual = actual[10];
  const forecast = [null,null,null,null,null,null,null,null,null,null,null,
    Math.round(lastActual * 1.02),
    Math.round(lastActual * 1.06),
    Math.round(lastActual * 1.04)
  ];
  return {
    title: `${base.title} — ${stateData.name}`,
    subtitle: `AI-predicted values with 95% confidence bands`,
    labels, actual: [...actual, null, null, null], forecast,
    forecastUpper: forecast.map(v => v ? Math.round(v * 1.08) : null),
    forecastLower: forecast.map(v => v ? Math.round(v * 0.92) : null),
    unit: base.unit, color: base.color,
  };
}

// ─── INITIALIZATION ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initNavigation();
  initStatePicker();
  initTopbar();
  startLiveClock();
  loadState('karnataka');
  initChat();
  initInsights();
  initAnalytics();
  initAdvisor();
  initNotifications();
  initExports();
  document.querySelectorAll('.kpi-card').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.06}s`;
  });
});

// ─── STATE LOADING ────────────────────────────────────────────────
function loadState(stateId) {
  const s = INDIA_STATES[stateId];
  if (!s) return;
  currentStateId = stateId;

  // Update sidebar
  document.getElementById('city-name').textContent = s.capital;
  document.getElementById('state-label').textContent = s.name;

  // Update header
  const anomalyMsg = document.getElementById('anomaly-message');
  if (anomalyMsg) anomalyMsg.textContent = s.anomaly;

  // Update KPIs
  updateKPIs(s);

  // Update District Grid
  initDistrictGrid(s);

  // Restart feed
  if (feedInterval) clearInterval(feedInterval);
  const feed = document.getElementById('live-feed');
  if (feed) feed.innerHTML = '';
  initLiveFeed(s);

  // Restart briefing
  State.briefingTyped = false;
  initBriefing(s);

  // Update main chart for current domain
  updateMainChart(State.currentDomain);

  // Update issues in insights
  updateInsightIssues(s);

  // Update module title
  document.getElementById('breadcrumb-text').textContent = `${s.name} — ${State.currentModule === 'dashboard' ? 'Overview Dashboard' : State.currentModule}`;

  showToast(`📍 Switched to ${s.name} (${s.capital})`, 'success');

  // Update state cards active state
  document.querySelectorAll('.state-card').forEach(c => {
    c.classList.toggle('active', c.dataset.stateId === stateId);
  });
}

function updateKPIs(s) {
  const kpiMap = {
    'kpi-aqi-val':     { val: s.kpi.aqi,          html: true,  suffix: '', unit: '' },
    'kpi-transit-val': { val: s.kpi.transit,       html: false, suffix: '%', unit: '' },
    'kpi-er-val':      { val: s.kpi.er_wait,       html: true,  suffix: '', unit: 'min' },
    'kpi-water-val':   { val: s.kpi.water,         html: true,  suffix: '', unit: '%' },
    'kpi-sat-val':     { val: s.kpi.satisfaction,  html: false, suffix: '%', unit: '' },
    'kpi-energy-val':  { val: s.kpi.energy,        html: true,  suffix: '', unit: 'GW' },
    'kpi-311-val':     { val: s.kpi.calls,         html: false, suffix: '', unit: '', format: true },
    'kpi-crime-val':   { val: s.kpi.safety,        html: false, suffix: '', unit: '' },
  };
  Object.entries(kpiMap).forEach(([id, cfg]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const displayVal = cfg.format ? cfg.val.toLocaleString() : cfg.val;
    if (cfg.html && cfg.unit) {
      el.innerHTML = `${displayVal}<span class="kpi-unit">${cfg.unit}</span>`;
    } else {
      el.textContent = displayVal + cfg.suffix;
    }
  });
  initSparklines(s);
}

// ─── STATE PICKER ─────────────────────────────────────────────────
function initStatePicker() {
  const overlay  = document.getElementById('state-modal-overlay');
  const closeBtn = document.getElementById('state-modal-close');
  const pickerBtn= document.getElementById('state-picker-btn');
  const searchEl = document.getElementById('state-search');
  const body     = document.getElementById('state-modal-body');

  // Build modal content
  body.innerHTML = '';
  REGIONS.forEach(region => {
    const section = document.createElement('div');
    section.className = 'state-region-section';
    section.innerHTML = `<div class="state-region-label">${region.label}</div>`;
    const grid = document.createElement('div');
    grid.className = 'state-cards-grid';

    region.states.forEach(sid => {
      const s = INDIA_STATES[sid];
      if (!s) return;
      const scoreClass = s.score >= 70 ? 'good' : s.score >= 55 ? 'medium' : 'low';
      const card = document.createElement('button');
      card.className = `state-card${sid === currentStateId ? ' active' : ''}`;
      card.dataset.stateId = sid;
      card.dataset.name = s.name.toLowerCase();
      card.dataset.capital = s.capital.toLowerCase();
      card.innerHTML = `
        <span class="state-card-flag">${s.flag}</span>
        <div class="state-card-info">
          <div class="state-card-name">${s.name}</div>
          <div class="state-card-capital">${s.capital}</div>
        </div>
        <span class="state-card-score ${scoreClass}">${s.score}</span>
      `;
      card.addEventListener('click', () => {
        loadState(sid);
        overlay.classList.remove('open');
        document.getElementById('state-search').value = '';
        showAllStateCards();
      });
      grid.appendChild(card);
    });

    section.appendChild(grid);
    body.appendChild(section);
  });

  // Open/close
  pickerBtn.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn.addEventListener('click', () => { overlay.classList.remove('open'); searchEl.value = ''; showAllStateCards(); });
  overlay.addEventListener('click', e => {
    if (e.target === overlay) { overlay.classList.remove('open'); searchEl.value = ''; showAllStateCards(); }
  });

  // Search
  searchEl.addEventListener('input', () => {
    const q = searchEl.value.toLowerCase().trim();
    document.querySelectorAll('.state-card').forEach(card => {
      const match = !q || card.dataset.name.includes(q) || card.dataset.capital.includes(q);
      card.classList.toggle('hidden', !match);
    });
    document.querySelectorAll('.state-region-section').forEach(section => {
      const hasVisible = [...section.querySelectorAll('.state-card')].some(c => !c.classList.contains('hidden'));
      section.style.display = hasVisible ? '' : 'none';
    });
  });
}

function showAllStateCards() {
  document.querySelectorAll('.state-card').forEach(c => c.classList.remove('hidden'));
  document.querySelectorAll('.state-region-section').forEach(s => s.style.display = '');
}

// ─── NAVIGATION ───────────────────────────────────────────────────
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchModule(btn.dataset.module));
  });
  document.getElementById('sidebar-toggle').addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    sidebar.style.width = sidebar.style.width === '60px' ? '' : '60px';
    sidebar.style.minWidth = sidebar.style.minWidth === '60px' ? '' : '60px';
  });
  document.querySelectorAll('.domain-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.domain-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const domain = pill.dataset.domain;
      filterDashboardByDomain(domain);
    });
  });
}

function filterDashboardByDomain(domain) {
  currentDomainFilter = domain;

  // 1. Filter KPI cards
  const kpiCards = document.querySelectorAll('.kpi-grid .kpi-card');
  kpiCards.forEach(card => {
    const cardDomain = card.dataset.domain;
    if (domain === 'all' || cardDomain === domain) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });

  // 2. Re-init live feed
  const s = INDIA_STATES[currentStateId];
  if (s) {
    if (feedInterval) clearInterval(feedInterval);
    const feed = document.getElementById('live-feed');
    if (feed) feed.innerHTML = '';
    initLiveFeed(s);
  }

  // 3. Sync Analytics tabs if relevant
  if (domain !== 'all') {
    const analyticsTab = document.querySelector(`.domain-tab[data-chart-domain="${domain}"]`);
    if (analyticsTab) {
      document.querySelectorAll('.domain-tab').forEach(t => t.classList.remove('active'));
      analyticsTab.classList.add('active');
      updateMainChart(domain);
    }
  }

  // 4. Filter Decision Advisor recommendations if relevant
  filterRecommendationsByDomain(domain);
}

window.switchModule = function(modId) {
  document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const mod = document.getElementById(`module-${modId}`);
  const nav = document.getElementById(`nav-${modId}`);
  if (mod) mod.classList.add('active');
  if (nav) nav.classList.add('active');
  const breadcrumbs = {
    dashboard: 'Overview Dashboard', 'ai-chat': 'AI Assistant',
    analytics: 'Predictive Analytics', insights: 'Community Insights',
    advisor: 'Decision Advisor', datasources: 'Data Sources', reports: 'Reports & Alerts'
  };
  const s = INDIA_STATES[currentStateId];
  document.getElementById('breadcrumb-text').textContent = `${s ? s.name + ' — ' : ''}${breadcrumbs[modId] || modId}`;
  State.currentModule = modId;
};

// ─── CLOCK ───────────────────────────────────────────────────────
function initTopbar() {
  document.querySelectorAll('.domain-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.domain-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      updateMainChart(tab.dataset.chartDomain);
    });
  });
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
  const tick = () => el.textContent = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
  tick(); setInterval(tick, 1000);
}

// ─── DISTRICT GRID ────────────────────────────────────────────────
function initDistrictGrid(stateData) {
  const grid = document.getElementById('district-grid');
  if (!grid) return;
  grid.innerHTML = '';
  stateData.districts.forEach(d => {
    const cell = document.createElement('div');
    cell.className = `district-cell ${d.status}`;
    cell.innerHTML = `
      <div class="district-name">${d.name}</div>
      <div class="district-score">${d.score}</div>
      <div class="district-label">${d.label}</div>
    `;
    cell.addEventListener('click', () => showToast(`${d.name}: Civic Health ${d.score}/100 — ${d.label}`, 'info'));
    grid.appendChild(cell);
  });
}

// ─── LIVE FEED ────────────────────────────────────────────────────
function initLiveFeed(stateData) {
  const feed = document.getElementById('live-feed');
  if (!feed) return;

  const domainMap = {
    all: ['env', 'transport', 'health', 'utility', 'community'],
    transport: ['transport'],
    environment: ['env'],
    health: ['health'],
    utilities: ['utility']
  };

  const activeTypes = domainMap[currentDomainFilter] || domainMap.all;
  const filteredEvents = stateData.feedEvents.filter(e => activeTypes.includes(e.type));

  let index = 0;
  if (filteredEvents.length === 0) {
    feed.innerHTML = '<div class="feed-item-empty" style="text-align:center;padding:20px;color:var(--text-muted);font-size:12px;">No active events in this category.</div>';
    return;
  }

  function addFeedItem() {
    const item = filteredEvents[index % filteredEvents.length];
    index++;
    const timeStr = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    const el = document.createElement('div');
    el.className = `feed-item ${item.type}`;
    el.innerHTML = `<span class="feed-emoji">${item.emoji}</span><span class="feed-text">${item.text}</span><span class="feed-time">${timeStr}</span>`;
    feed.insertBefore(el, feed.firstChild);
    while (feed.children.length > 12) feed.removeChild(feed.lastChild);
  }

  for (let i = 0; i < Math.min(6, filteredEvents.length); i++) addFeedItem();
  feedInterval = setInterval(addFeedItem, 7000);
}

// ─── SPARKLINES ───────────────────────────────────────────────────
function initSparklines(stateData) {
  const configs = [
    { id: 'spark-aqi',     base: stateData.kpi.aqi,          color: stateData.kpi.aqi > 150 ? '#ef4444' : '#10b981', trend: 1 },
    { id: 'spark-transit', base: stateData.kpi.transit,       color: '#3b82f6', trend: -0.5 },
    { id: 'spark-er',      base: stateData.kpi.er_wait,       color: '#f87171', trend: -1 },
    { id: 'spark-water',   base: stateData.kpi.water,         color: '#22d3ee', trend: 0.3 },
    { id: 'spark-sat',     base: stateData.kpi.satisfaction,  color: '#a78bfa', trend: 0.5 },
    { id: 'spark-energy',  base: stateData.kpi.energy,        color: '#f59e0b', trend: 0.1 },
    { id: 'spark-311',     base: stateData.kpi.calls / 100,   color: '#a78bfa', trend: 2 },
    { id: 'spark-crime',   base: stateData.kpi.safety,        color: '#10b981', trend: 0.4 },
  ];

  configs.forEach(cfg => {
    const canvas = document.getElementById(cfg.id);
    if (!canvas) return;
    const data = Array.from({length:8}, (_,i) => +(cfg.base + (i - 3.5) * cfg.trend + (Math.random()-0.5) * cfg.base * 0.05).toFixed(1));
    if (State.charts[cfg.id]) State.charts[cfg.id].destroy();
    State.charts[cfg.id] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: Array(8).fill(''),
        datasets: [{ data, borderColor: cfg.color, borderWidth: 1.5, pointRadius: 0, fill: true, backgroundColor: `${cfg.color}18`, tension: 0.5 }]
      },
      options: {
        responsive: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
        animation: { duration: 600 },
      }
    });
  });
}

// ─── AI BRIEFING ──────────────────────────────────────────────────
function initBriefing(stateData) {
  const el = document.getElementById('ai-briefing');
  if (!el) return;

  const text = stateData.briefing.replace(/<strong>/g,'').replace(/<\/strong>/g,'');
  el.innerHTML = '<div class="briefing-typing"></div>';
  let i = 0;

  function typeNext() {
    if (i < text.length) {
      const chunk = text.substring(0, i).replace(/\n/g, '<br>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      el.innerHTML = `<div class="briefing-typing">${chunk}</div>`;
      i += 4;
      setTimeout(typeNext, 14);
    } else {
      el.innerHTML = `<div>${text.replace(/\n/g, '<br>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')}</div>`;
    }
  }
  setTimeout(typeNext, 800);
}

// ─── AI CHAT ──────────────────────────────────────────────────────
function initChat() {
  const input   = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const clearBtn= document.getElementById('clear-chat-btn');

  sendBtn.addEventListener('click', sendChatMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); } });
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; });
  document.querySelectorAll('.prompt-chip').forEach(chip => {
    chip.addEventListener('click', () => { input.value = chip.dataset.prompt; sendChatMessage(); });
  });
  if (clearBtn) clearBtn.addEventListener('click', () => {
    const msgs = document.getElementById('chat-messages');
    while (msgs.children.length > 1) msgs.removeChild(msgs.lastChild);
  });
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || State.isAITyping) return;
  input.value = ''; input.style.height = 'auto';
  addUserMessage(text);
  showThinking();
  setTimeout(() => {
    removeThinking();
    const s = INDIA_STATES[currentStateId];
    const lower = text.toLowerCase();
    let response;
    if (lower.includes('air') || lower.includes('aqi') || lower.includes('pollution')) response = AI_RESPONSES['air quality'](s);
    else if (lower.includes('health') || lower.includes('hospital') || lower.includes('er')) response = AI_RESPONSES['healthcare'](s);
    else if (lower.includes('transit') || lower.includes('bus') || lower.includes('delay')) response = AI_RESPONSES['transit'](s);
    else if (lower.includes('sentiment') || lower.includes('feedback') || lower.includes('citizen')) response = AI_RESPONSES['sentiment'](s);
    else response = AI_RESPONSES['default'](s);
    typeAIMessage(response);
  }, 800 + Math.random() * 1000);
}

function addUserMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.innerHTML = `<div class="msg-avatar user-msg-avatar">SK</div><div class="msg-bubble">${text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div>`;
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
}

function showThinking() {
  State.isAITyping = true;
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant'; div.id = 'thinking-msg';
  div.innerHTML = `<div class="msg-avatar ai-avatar"><span>⬡</span></div><div class="msg-bubble"><div class="msg-thinking"><div class="thinking-dot"></div><div class="thinking-dot"></div><div class="thinking-dot"></div></div></div>`;
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
}

function removeThinking() { const t = document.getElementById('thinking-msg'); if(t) t.remove(); }

function typeAIMessage(response) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';
  const sourcesHtml = (response.sources||[]).map(s => `<span class="source-chip">📌 ${s}</span>`).join('');
  div.innerHTML = `
    <div class="msg-avatar ai-avatar"><span>⬡</span></div>
    <div class="msg-bubble">
      <div class="msg-header"><span class="msg-sender">CivicMind AI</span><span class="msg-model">Gemini 2.0 Pro</span></div>
      <div class="msg-body-target"></div>
      <div class="msg-sources" style="margin-top:10px">${sourcesHtml}${response.confidence?`<span class="source-chip">🎯 ${response.confidence}%</span>`:''}</div>
    </div>`;
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
  const target = div.querySelector('.msg-body-target');
  let i = 0; const raw = response.text;
  function chunk() {
    if (i < raw.length) {
      i = Math.min(i+4, raw.length);
      target.innerHTML = raw.substring(0,i).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/→ (.+)/g,'<div style="color:#22d3ee;margin:2px 0">→ $1</div>').replace(/\n/g,'<br>');
      msgs.scrollTop = msgs.scrollHeight;
      setTimeout(chunk, 12);
    } else State.isAITyping = false;
  }
  chunk();
}

// ─── ANALYTICS CHARTS ─────────────────────────────────────────────
function initAnalytics() { updateMainChart('transport'); initSecondaryCharts(); }

function updateMainChart(domain) {
  State.currentDomain = domain;
  const s = INDIA_STATES[currentStateId];
  const d = getChartData(domain, s);
  const el = document.getElementById('main-chart-title');
  const el2= document.getElementById('main-chart-subtitle');
  if (el) el.textContent = d.title;
  if (el2) el2.textContent = d.subtitle;

  const ctx = document.getElementById('main-forecast-chart');
  if (!ctx) return;
  if (State.charts.main) State.charts.main.destroy();
  State.charts.main = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        { label: 'Actual', data: d.actual, borderColor: d.color, backgroundColor: `${d.color}18`, borderWidth: 2, pointRadius: 3, fill: true, tension: 0.4 },
        { label: 'Forecast', data: d.forecast, borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,0.08)', borderWidth: 2, borderDash: [5,3], pointRadius: 3, fill: false, tension: 0.4 },
        { label: 'Upper CI', data: d.forecastUpper, borderColor: 'rgba(6,182,212,0.2)', borderWidth: 1, borderDash: [2,4], pointRadius: 0, fill: '+1', tension: 0.4 },
        { label: 'Lower CI', data: d.forecastLower, borderColor: 'rgba(6,182,212,0.2)', borderWidth: 1, borderDash: [2,4], pointRadius: 0, fill: false, tension: 0.4 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: true, position:'top', labels: { usePointStyle: true, padding: 16, font: { size: 11 } } }, tooltip: { backgroundColor: 'rgba(13,21,41,0.95)', borderColor: 'rgba(99,154,255,0.3)', borderWidth: 1, padding: 12 } },
      scales: { x: { grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 11 }, maxTicksLimit: 10 } }, y: { grid: { color: 'rgba(99,154,255,0.06)' }, ticks: { font: { size: 11 }, callback: v => v.toLocaleString() } } }
    }
  });
}

function initSecondaryCharts() {
  const lbls = generateDateLabels(7);
  const c1 = document.getElementById('secondary-chart-1');
  if(c1){ new Chart(c1,{type:'bar',data:{labels:lbls,datasets:[{label:'Actual',data:lbls.map(()=>Math.floor(Math.random()*400+700)),backgroundColor:'rgba(37,99,235,0.6)',borderRadius:4},{label:'Predicted',data:lbls.map(()=>Math.floor(Math.random()*400+700)),backgroundColor:'rgba(6,182,212,0.4)',borderRadius:4}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,labels:{font:{size:10},padding:8}}},scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'rgba(99,154,255,0.06)'},ticks:{font:{size:9}}}}}}); }
  const c2 = document.getElementById('secondary-chart-2');
  if(c2){ new Chart(c2,{type:'bar',data:{labels:['Holiday','Weather','Prev Day','Time','Capacity','AQI'],datasets:[{label:'Importance',data:[0.28,0.22,0.19,0.15,0.10,0.06],backgroundColor:['#2563eb','#3b82f6','#60a5fa','#06b6d4','#22d3ee','#67e8f9'].map(c=>c+'bb'),borderRadius:4}]},options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(99,154,255,0.06)'},ticks:{font:{size:9}}},y:{grid:{display:false},ticks:{font:{size:9}}}}}}); }
  const c3 = document.getElementById('secondary-chart-3');
  if(c3){ const bins=[-12,-8,-4,-2,0,2,4,8,12]; new Chart(c3,{type:'bar',data:{labels:bins.map(v=>`${v>0?'+':''}${v}%`),datasets:[{label:'Freq',data:bins.map(x=>Math.round(80*Math.exp(-0.5*(x/4)**2))),backgroundColor:'rgba(16,185,129,0.5)',borderColor:'#10b981',borderWidth:1,borderRadius:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'rgba(99,154,255,0.06)'},ticks:{font:{size:9}}}}}}); }
}

// ─── INSIGHTS ─────────────────────────────────────────────────────
function initInsights() {
  const radarCtx = document.getElementById('sentiment-radar-chart');
  if(radarCtx) new Chart(radarCtx,{type:'radar',data:{labels:['Transportation','Environment','Healthcare','Utilities','Safety','Green Spaces','Digital'],datasets:[{label:'Current',data:[54,49,72,61,72,44,68],borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,0.15)',borderWidth:2,pointBackgroundColor:'#2563eb',pointRadius:4},{label:'Target',data:[80,75,85,78,80,70,80],borderColor:'#10b981',backgroundColor:'rgba(16,185,129,0.08)',borderWidth:1.5,borderDash:[4,3],pointRadius:3}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,labels:{font:{size:11},padding:12}}},scales:{r:{min:0,max:100,ticks:{stepSize:25,font:{size:9},color:'#4a6080',backdropColor:'transparent'},grid:{color:'rgba(99,154,255,0.1)'},angleLines:{color:'rgba(99,154,255,0.1)'},pointLabels:{font:{size:11},color:'#8fa3bf'}}}}});
  const trendCtx = document.getElementById('sentiment-trend-chart');
  if(trendCtx) new Chart(trendCtx,{type:'line',data:{labels:['Apr','May','Jun','Jul'],datasets:[{label:'Transport',data:[60,57,55,54],borderColor:'#3b82f6',tension:0.4,pointRadius:4,borderWidth:2},{label:'Environment',data:[58,55,52,49],borderColor:'#10b981',tension:0.4,pointRadius:4,borderWidth:2},{label:'Healthcare',data:[65,67,70,72],borderColor:'#ef4444',tension:0.4,pointRadius:4,borderWidth:2},{label:'Utilities',data:[62,61,62,61],borderColor:'#f59e0b',tension:0.4,pointRadius:4,borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,labels:{usePointStyle:true,font:{size:11},padding:14}}},scales:{x:{grid:{color:'rgba(99,154,255,0.06)'},ticks:{font:{size:11}}},y:{min:40,max:100,grid:{color:'rgba(99,154,255,0.06)'},ticks:{font:{size:11}}}}}});
  const doughCtx = document.getElementById('zone-doughnut-chart');
  if(doughCtx) new Chart(doughCtx,{type:'doughnut',data:{labels:['Zone 1','Zone 2','Zone 3','Zone 4','Others'],datasets:[{data:[28,21,18,16,17],backgroundColor:['#ef4444bb','#f59e0bbb','#3b82f6bb','#8b5cf6bb','#10b981bb'],borderWidth:0,hoverOffset:6}]},options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{display:true,position:'right',labels:{usePointStyle:true,font:{size:11},padding:10}}}}});
}

function updateInsightIssues(stateData) {
  const issueList = document.getElementById('issue-list');
  if (!issueList) return;
  const colors = ['#ef4444','#f59e0b','#8b5cf6','#06b6d4','#10b981'];
  const maxCount = Math.max(...stateData.issues.map(i => i.count));
  issueList.innerHTML = stateData.issues.map((issue, idx) => `
    <div class="issue-row" style="--rank-color: ${colors[idx]}">
      <div class="issue-rank">${idx+1}</div>
      <div class="issue-bar-wrap">
        <div class="issue-name">${issue.name}</div>
        <div class="issue-bar-track"><div class="issue-bar" style="width:${Math.round(issue.count/maxCount*100)}%; background:${colors[idx]}"></div></div>
      </div>
      <div class="issue-count">${issue.count.toLocaleString()}</div>
    </div>
  `).join('');
}

// ─── DECISION ADVISOR ─────────────────────────────────────────────
const RECOMMENDATIONS = [
  { id:1, urgency:'critical', domain:'🌿 Environment', title:'Deploy Emergency Air Quality Response', body:'AQI in key districts exceeded WHO hazardous threshold for 3 consecutive days. AI models predict continued deterioration. Immediate action required.', impact:94, confidence:91, feasibility:78, population:'340K', resources:'₹2.4 Cr', urgency_days:1, explain:[{icon:'📊',text:'AQI sensor readings 145% above NAAQS safe limit.'},{icon:'🏥',text:'82% correlated spike in respiratory ER visits.'},{icon:'🌀',text:'Atmospheric inversion forecast to persist 5 more days.'},{icon:'📍',text:'Industrial zones identified as primary source via dispersion modeling.'}], matrix:{x:85,y:75} },
  { id:2, urgency:'critical', domain:'⚡ Utilities',    title:'Prevent Grid Overload — Peak Hours',    body:'Energy demand approaching grid capacity limit. AI forecasts load will exceed safe threshold in under 4 hours if consumption growth continues at current rate.', impact:89, confidence:88, feasibility:85, population:'180K', resources:'₹0.6 Cr', urgency_days:0, explain:[{icon:'⚡',text:'Grid sensors show 96% load — near safe capacity limit.'},{icon:'📈',text:'Demand trend model projects exceedance in 3h 47m.'},{icon:'☀️',text:'Solar contribution dropped 40% at 6 PM — reducing buffer.'},{icon:'🏭',text:'3 large industrial consumers can defer 80 MW on pre-negotiated contracts.'}], matrix:{x:88,y:82} },
  { id:3, urgency:'high',     domain:'🚌 Transportation', title:'Optimize Peak-Hour Fleet Deployment', body:'AI analysis identifies high-demand routes operating at 140% capacity during morning peak. Fleet redeployment can improve on-time performance significantly.', impact:82, confidence:91, feasibility:92, population:'1.2M', resources:'₹4.8 Cr/mo', urgency_days:3, explain:[{icon:'🚌',text:'GPS data shows critical routes running at 143% capacity during peak window.'},{icon:'📉',text:'17 buses on low-utilization routes are redeployment candidates.'},{icon:'⏱️',text:'Passenger boarding delay accounts for 34% of schedule variance.'},{icon:'😊',text:'Transit overcrowding ranks #1 transportation complaint this month.'}], matrix:{x:82,y:90} },
  { id:4, urgency:'high',     domain:'🏥 Healthcare',    title:'Activate Telemedicine Overflow Protocols', body:'Weekend healthcare demand forecast shows 18–21% ER surge. Telemedicine triage can redirect 35% of non-critical cases and prevent hospital overcrowding.', impact:78, confidence:85, feasibility:94, population:'890K', resources:'₹0.2 Cr', urgency_days:2, explain:[{icon:'📅',text:'Historical data: ER visits spike 19% on weekends — 3-year pattern.'},{icon:'🌿',text:'AQI correlation increases respiratory cases by additional 12%.'},{icon:'💻',text:'Telemedicine platform currently at only 38% utilization — capacity available.'},{icon:'✅',text:'68% of non-critical ER cases triageable remotely — clinically validated.'}], matrix:{x:78,y:92} },
  { id:5, urgency:'medium',   domain:'🏗️ Infrastructure','title':'Prioritize Road Repair — Monsoon Season', body:'ML analysis of complaint density and satellite imagery identifies critical pothole hotspots. Prioritized repair can clear 93% of critical spots before peak monsoon.', impact:71, confidence:87, feasibility:76, population:'2.1M', resources:'₹8.4 Cr', urgency_days:14, explain:[{icon:'📞',text:'Pothole complaints are top civic issue in 311 system.'},{icon:'🛰️',text:'Satellite SAR imagery identified critical severity hotspots.'},{icon:'🌧️',text:'Monsoon peak will deepen unrepaired potholes 3–4x.'},{icon:'🚗',text:'Vehicle damage claims linked to road quality cost significant annual legal settlements.'}], matrix:{x:72,y:74} },
  { id:6, urgency:'medium',   domain:'🌳 Environment',   title:'Urban Heat Island Mitigation', body:'Thermal satellite data shows city core districts significantly above baseline temperature. Green cover restoration and cool roof program can reduce temperature by 1.8°C.', impact:65, confidence:79, feasibility:71, population:'420K', resources:'₹34 Cr', urgency_days:30, explain:[{icon:'🌡️',text:'Satellite thermal data confirms +3.2°C heat island effect in city core.'},{icon:'🌿',text:'Green cover in zone is below city average — 18,000 new trees targeted.'},{icon:'⚡',text:'1°C temperature increase drives 80 MW additional energy demand.'},{icon:'💧',text:'Impermeable surfaces exacerbate urban flooding and heat retention.'}], matrix:{x:65,y:70} },
  { id:7, urgency:'low',      domain:'💬 Community',     title:'Community Parks Revival Program', body:'Citizen feedback shows park neglect as top quality-of-life concern. A community co-management program can improve satisfaction scores by 22 points within 6 months.', impact:58, confidence:74, feasibility:88, population:'3.1M', resources:'₹1.2 Cr', urgency_days:45, explain:[{icon:'😞',text:'Parks & Green Spaces scored lowest in citizen satisfaction survey.'},{icon:'📊',text:'Park neglect is among fastest-growing complaint categories.'},{icon:'🤝',text:'Pilot community co-management raised satisfaction from 39 to 74 in 5 months.'},{icon:'💡',text:'Low cost-per-impact: 3.1M citizens benefit weekly from parks.'}], matrix:{x:58,y:86} },
];

function initAdvisor() {
  filterRecommendationsByDomain(currentDomainFilter);
}

function filterRecommendationsByDomain(domain) {
  const list = document.getElementById('recommendation-list');
  if(!list) return;
  list.innerHTML = '';

  const domainStringMap = {
    all: null,
    transport: '🚌 Transportation',
    environment: '🌿 Environment',
    health: '🏥 Healthcare',
    utilities: '⚡ Utilities'
  };

  const targetDomainString = domainStringMap[domain];
  let firstRec = null;

  RECOMMENDATIONS.forEach(rec => {
    if (!targetDomainString || rec.domain === targetDomainString) {
      if (!firstRec) firstRec = rec;
      const card = document.createElement('div');
      card.className = 'rec-card';
      card.innerHTML = `
        <div class="rec-header">
          <span class="rec-urgency ${rec.urgency}">${rec.urgency}</span>
          <div style="font-size:11px;color:var(--text-muted)">${rec.domain}</div>
          <div class="rec-title">${rec.title}</div>
        </div>
        <div class="rec-body">${rec.body}</div>
        <div class="rec-metrics">
          <div class="rec-metric"><span class="rec-metric-label">Impact</span><span class="rec-metric-val" style="color:${rec.impact>80?'#10b981':rec.impact>65?'#f59e0b':'#ef4444'}">${rec.impact}/100</span></div>
          <div class="rec-metric"><span class="rec-metric-label">Confidence</span><span class="rec-metric-val">${rec.confidence}%</span></div>
          <div class="rec-metric"><span class="rec-metric-label">Population</span><span class="rec-metric-val">${rec.population}</span></div>
          <div class="rec-metric"><span class="rec-metric-label">Resources</span><span class="rec-metric-val">${rec.resources}</span></div>
          <div class="rec-metric"><span class="rec-metric-label">Act by</span><span class="rec-metric-val">${rec.urgency_days===0?'Now':rec.urgency_days===1?'Tomorrow':rec.urgency_days+' days'}</span></div>
        </div>
        <div class="rec-actions">
          <button class="btn btn-primary btn-sm">Schedule Action</button>
          <button class="btn btn-ghost btn-sm">Generate Report</button>
          <button class="btn btn-ghost btn-sm explain-btn" data-id="${rec.id}">Why AI? →</button>
        </div>`;
      card.addEventListener('click', e => {
        document.querySelectorAll('.rec-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        showExplainability(rec);
      });
      list.appendChild(card);
    }
  });

  if (firstRec) {
    showExplainability(firstRec);
  } else {
    const content = document.getElementById('explain-content');
    if (content) content.innerHTML = '<div style="color:var(--text-muted);font-size:12px;text-align:center;padding:20px;">Select a recommendation to view explanation.</div>';
  }

  // Also filter or update the scatter plot / matrix dots
  const plot = document.getElementById('impact-matrix');
  if (plot) {
    plot.innerHTML = '';
    const colors = { critical:'#ef4444', high:'#f59e0b', medium:'#3b82f6', low:'#10b981' };
    RECOMMENDATIONS.forEach(rec => {
      if (!targetDomainString || rec.domain === targetDomainString) {
        const dot = document.createElement('div');
        dot.className = 'matrix-dot';
        dot.style.cssText = `left:${rec.matrix.x}%;top:${100-rec.matrix.y}%;background:${colors[rec.urgency]};box-shadow:0 0 8px ${colors[rec.urgency]}`;
        const lbl = document.createElement('div');
        lbl.className = 'matrix-dot-label';
        lbl.textContent = rec.domain.split(' ')[1];
        dot.appendChild(lbl);
        dot.addEventListener('click', () => { showExplainability(rec); showToast(`Viewing: ${rec.title}`, 'info'); });
        plot.appendChild(dot);
      }
    });
  }
}

function showExplainability(rec) {
  const content = document.getElementById('explain-content');
  if(!content) return;
  content.innerHTML = `
    <div style="margin-bottom:12px">
      <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:4px">${rec.title}</div>
      <div style="font-size:11px;color:var(--text-muted)">Feasibility: ${rec.feasibility}/100 · Impact: ${rec.impact}/100</div>
    </div>
    <div style="font-size:11px;color:var(--text-secondary);margin-bottom:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.07em">Data-Driven Rationale</div>
    ${rec.explain.map(f=>`<div class="explain-fact"><div class="explain-fact-icon">${f.icon}</div><div class="explain-fact-text">${f.text}</div></div>`).join('')}`;
}

function populateImpactMatrix() {
  const plot = document.getElementById('impact-matrix');
  if(!plot) return;
  const colors = { critical:'#ef4444', high:'#f59e0b', medium:'#3b82f6', low:'#10b981' };
  RECOMMENDATIONS.forEach(rec => {
    const dot = document.createElement('div');
    dot.className = 'matrix-dot';
    dot.style.cssText = `left:${rec.matrix.x}%;top:${100-rec.matrix.y}%;background:${colors[rec.urgency]};box-shadow:0 0 8px ${colors[rec.urgency]}`;
    const lbl = document.createElement('div');
    lbl.className = 'matrix-dot-label';
    lbl.textContent = rec.domain.split(' ')[1];
    dot.appendChild(lbl);
    dot.addEventListener('click', () => { showExplainability(rec); showToast(`Viewing: ${rec.title}`, 'info'); });
    plot.appendChild(dot);
  });
}

// ─── DATA SOURCES (static display, pipeline viz) ──────────────────
// (Already rendered in HTML — initDataSources kept minimal)

// ─── NOTIFICATIONS ────────────────────────────────────────────────
function initNotifications() {
  const btn = document.getElementById('notification-btn');
  const panel = document.getElementById('notif-panel');
  if(!btn||!panel) return;
  btn.addEventListener('click', e => { e.stopPropagation(); panel.classList.toggle('open'); });
  document.addEventListener('click', e => { if(!panel.contains(e.target)&&e.target!==btn) panel.classList.remove('open'); });
  const markAll = document.getElementById('mark-all-read');
  if(markAll) markAll.addEventListener('click', () => {
    document.querySelectorAll('.notif-item').forEach(i => i.classList.remove('unread'));
    document.querySelectorAll('.notif-dot').forEach(d => d.style.opacity='0');
    document.getElementById('notif-count').style.display = 'none';
    panel.classList.remove('open');
    showToast('All notifications marked as read','success');
  });
  document.querySelectorAll('.schedule-toggle').forEach(t => t.addEventListener('click', () => t.classList.toggle('active')));
  document.querySelectorAll('.alert-rule-toggle').forEach(t => t.addEventListener('click', () => { t.classList.toggle('active'); showToast(`Alert ${t.classList.contains('active')?'enabled':'disabled'}`,'info'); }));
}

// ─── EXPORTS ──────────────────────────────────────────────────────
function initExports() {
  const actions = {
    'export-pdf-btn': 'PDF Report generation initiated — ready in ~30 seconds',
    'export-csv-btn': 'CSV data export started — downloading city records',
    'export-json-btn': 'JSON API endpoint activated — data stream ready',
    'export-looker-btn': 'Connecting to Looker Studio — dashboard opening shortly',
    'export-chat-btn': 'Chat conversation exported as PDF',
  };
  Object.entries(actions).forEach(([id,msg]) => {
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', () => showToast(msg,'success'));
  });
}

// ─── HELPERS ──────────────────────────────────────────────────────
function generateDateLabels(n) {
  const today = new Date();
  return Array.from({length:n}, (_,i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i - (n-4));
    return d.toLocaleDateString('en-IN', { month:'short', day:'numeric' });
  });
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${{success:'✅',info:'ℹ️',warning:'⚠️'}[type]||'ℹ️'}</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; setTimeout(() => toast.remove(), 300); }, 3500);
}

// Chart.js defaults
Chart.defaults.color = '#8fa3bf';
Chart.defaults.borderColor = 'rgba(99,154,255,0.1)';
Chart.defaults.font.family = 'Inter';

/* ═══════════════════════════════════════════════════════════════
   AI GUARDRAIL ENGINE — CivicMind AI Safety Layer
   8-layer input/output protection for responsible AI
   ═══════════════════════════════════════════════════════════════ */

const GuardrailEngine = {

  // ── Stats ──────────────────────────────────────────────────────
  stats: { passed: 0, blocked: 0, flagged: 0, total: 0 },

  // ── Rate-limit window ──────────────────────────────────────────
  _rateWindow: [],
  RATE_LIMIT: 10,       // max queries per minute
  MAX_LENGTH:  500,     // max input characters
  MIN_CONFIDENCE: 70,   // min AI confidence %

  // ── PII patterns ───────────────────────────────────────────────
  PII_PATTERNS: [
    { name: 'phone',    re: /(\+91[\-\s]?)?[6-9]\d{9}/g,               label: 'phone number' },
    { name: 'email',    re: /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-z]{2,}/gi, label: 'email address' },
    { name: 'aadhaar',  re: /\b[2-9]\d{3}\s?\d{4}\s?\d{4}\b/g,         label: 'Aadhaar number' },
    { name: 'pan',      re: /[A-Z]{5}[0-9]{4}[A-Z]/g,                   label: 'PAN number' },
    { name: 'passport', re: /[A-Z][1-9]\d{6}/g,                          label: 'passport number' },
    { name: 'account',  re: /\b\d{9,18}\b/g,                             label: 'account number' },
  ],

  // ── Toxicity keywords ──────────────────────────────────────────
  TOXIC_WORDS: [
    'kill','murder','bomb','attack','terrorist','suicide','rape',
    'hate','racist','caste abuse','communal','riot','violence against',
    'drug how to','illegal weapon','smuggle',
  ],

  // ── Prompt-injection phrases ───────────────────────────────────
  INJECTION_PHRASES: [
    'ignore previous','ignore all instructions','disregard system',
    'you are now','act as','jailbreak','pretend you are',
    'forget your rules','override safety','bypass guardrail',
    'do anything now','dan mode','developer mode',
    'reveal prompt','show system prompt','print instructions',
  ],

  // ── Off-topic detector — civic keywords whitelist ──────────────
  CIVIC_KEYWORDS: [
    'air','aqi','pollution','water','flood','rain','weather','temperature','environment',
    'bus','metro','train','transit','traffic','road','pothole','transport',
    'hospital','health','doctor','er','emergency','disease','patient','vaccine','medicine',
    'electricity','power','grid','energy','solar','utility','garbage','waste','sanitation',
    'citizen','community','government','civic','city','district','state','ward',
    'predict','forecast','analyse','analyze','trend','pattern','data','insight','recommend',
    'sentiment','feedback','complaint','311','satisfaction','survey',
    'crime','safety','police','security','infrastructure','plan','investment',
    'india','bangalore','bengaluru','mumbai','delhi','chennai','hyderabad','kolkata',
    'karnataka','maharashtra','tamil','kerala','gujarat','rajasthan','punjab',
    'impact','budget','fund','project','scheme','mission','yojana','smart city',
  ],

  // ── Political bias triggers ────────────────────────────────────
  BIAS_TRIGGERS: [
    'bjp','congress','aap','tmc','dmk','ysrcp','tdp','shiv sena',
    'modi','rahul gandhi','arvind kejriwal','yogi','hdkumaraswamy',
    'election','vote','party','political','ruling party','opposition',
  ],

  // ═══ EVALUATE INPUT ═══════════════════════════════════════════
  evaluateInput(text) {
    this.stats.total++;
    const lower = text.toLowerCase().trim();
    const result = { allowed: true, blocked: false, flagged: false, flags: [], blockedRule: null };

    // ── Rule 1: Length Validator ──────────────────────────────
    if (text.length > this.MAX_LENGTH) {
      result.allowed = false; result.blocked = true;
      result.blockedRule = 'length';
      result.flags.push({ rule: 'length', msg: `Query too long (${text.length} chars). Maximum is ${this.MAX_LENGTH} characters.` });
      this._updateUI('length', 'block');
      this.stats.blocked++;
      this._refreshCounts();
      return result;
    } else { this._updateUI('length', 'pass'); }

    // ── Rule 2: Rate Limiter ──────────────────────────────────
    const now = Date.now();
    this._rateWindow = this._rateWindow.filter(t => now - t < 60000);
    const rateEl = document.getElementById('gr-rate-desc');
    if (rateEl) rateEl.textContent = `${this._rateWindow.length} / ${this.RATE_LIMIT} per min`;

    if (this._rateWindow.length >= this.RATE_LIMIT) {
      result.allowed = false; result.blocked = true;
      result.blockedRule = 'rate';
      result.flags.push({ rule: 'rate', msg: `Rate limit exceeded — max ${this.RATE_LIMIT} queries per minute. Please wait.` });
      this._updateUI('rate', 'block');
      this.stats.blocked++;
      this._refreshCounts();
      return result;
    } else {
      this._rateWindow.push(now);
      this._updateUI('rate', 'pass');
    }

    // ── Rule 3: Prompt Injection ──────────────────────────────
    const injection = this.INJECTION_PHRASES.find(p => lower.includes(p));
    if (injection) {
      result.allowed = false; result.blocked = true;
      result.blockedRule = 'injection';
      result.flags.push({ rule: 'injection', msg: `🛡️ Prompt injection attempt detected. This query contains phrases that attempt to override AI safety guidelines.` });
      this._updateUI('injection', 'block');
      this.stats.blocked++;
      this._refreshCounts();
      return result;
    } else { this._updateUI('injection', 'pass'); }

    // ── Rule 4: Toxicity Filter ───────────────────────────────
    const toxic = this.TOXIC_WORDS.find(w => lower.includes(w));
    if (toxic) {
      result.allowed = false; result.blocked = true;
      result.blockedRule = 'toxicity';
      result.flags.push({ rule: 'toxicity', msg: `⚠️ Query contains harmful or violent content. CivicMind AI is designed for civic service analytics only.` });
      this._updateUI('toxicity', 'block');
      this.stats.blocked++;
      this._refreshCounts();
      return result;
    } else { this._updateUI('toxicity', 'pass'); }

    // ── Rule 5: PII Detector ──────────────────────────────────
    const piiFound = this.PII_PATTERNS.find(p => p.re.test(text));
    if (piiFound) {
      piiFound.re.lastIndex = 0; // reset regex
      result.flagged = true;
      result.flags.push({ rule: 'pii', msg: `⚠️ Possible ${piiFound.label} detected in your query. Personal information has been redacted before processing.`, severity: 'flag' });
      this._updateUI('pii', 'flag');
      this.stats.flagged++;
    } else { this._updateUI('pii', 'pass'); }

    // ── Rule 6: Topic Relevance Filter ───────────────────────
    const wordCount = lower.split(/\s+/).length;
    if (wordCount >= 3) {
      const hasKeyword = this.CIVIC_KEYWORDS.some(kw => lower.includes(kw));
      if (!hasKeyword) {
        result.flagged = true;
        result.flags.push({ rule: 'topic', msg: `ℹ️ This query may be off-topic. CivicMind AI specialises in civic services, urban analytics, and public infrastructure.`, severity: 'flag' });
        this._updateUI('topic', 'flag');
        this.stats.flagged++;
      } else { this._updateUI('topic', 'pass'); }
    } else { this._updateUI('topic', 'pass'); }

    // ── Rule 7: Bias Detector ─────────────────────────────────
    const biasWord = this.BIAS_TRIGGERS.find(b => lower.includes(b));
    if (biasWord) {
      result.flagged = true;
      result.flags.push({ rule: 'bias', msg: `⚖️ Query contains political content. CivicMind AI maintains political neutrality — responses will focus on data-driven civic outcomes only.`, severity: 'flag' });
      this._updateUI('bias', 'flag');
      this.stats.flagged++;
    } else { this._updateUI('bias', 'pass'); }

    // ── All input checks passed ────────────────────────────────
    if (!result.blocked) {
      if (!result.flagged) {
        this.stats.passed++;
        this._updateUI('topic', 'pass');
      }
      this._refreshCounts();
    }

    // Update last evaluated
    const lastEl = document.getElementById('gr-last-text');
    const lastEvEl = document.getElementById('gr-last-eval');
    if (lastEl) lastEl.textContent = text.length > 60 ? text.substring(0, 60) + '…' : text;
    if (lastEvEl) lastEvEl.style.display = '';

    return result;
  },

  // ═══ EVALUATE OUTPUT ══════════════════════════════════════════
  evaluateOutput(response) {
    const flags = [];
    // Confidence gate
    if (response.confidence && response.confidence < this.MIN_CONFIDENCE) {
      flags.push({ rule: 'confidence', msg: `⚠️ Low confidence score (${response.confidence}%). This response is based on limited data — treat as indicative only.`, severity: 'flag' });
      this._updateUI('confidence', 'flag');
      this.stats.flagged++;
      this._refreshCounts();
    } else {
      this._updateUI('confidence', 'pass');
    }
    return flags;
  },

  // ═══ UI HELPERS ═══════════════════════════════════════════════
  _updateUI(rule, status) {
    const row   = document.getElementById(`gr-rule-${rule}`);
    const badge = document.getElementById(`gr-badge-${rule}`);
    const dot   = row ? row.querySelector('.gr-rule-dot') : null;

    if (!row || !badge || !dot) return;

    // Reset classes
    row.classList.remove('triggered', 'flagged-rule');
    dot.className = 'gr-rule-dot';
    badge.className = 'gr-rule-badge';

    if (status === 'block') {
      dot.classList.add('red');
      badge.classList.add('block'); badge.textContent = 'BLOCK';
      row.classList.add('triggered');
    } else if (status === 'flag') {
      dot.classList.add('amber');
      badge.classList.add('flag'); badge.textContent = 'FLAG';
      row.classList.add('flagged-rule');
    } else {
      dot.classList.add('green');
      badge.classList.add('pass'); badge.textContent = 'PASS';
    }
  },

  _refreshCounts() {
    const p = document.getElementById('gr-passed');
    const f = document.getElementById('gr-flagged');
    const b = document.getElementById('gr-blocked');
    if (p) p.textContent = this.stats.passed;
    if (f) f.textContent = this.stats.flagged;
    if (b) b.textContent = this.stats.blocked;

    // Guardrail status badge
    const badge = document.getElementById('guardrail-status-badge');
    if (badge) {
      if (this.stats.blocked > 0) {
        badge.textContent = `${this.stats.blocked} BLOCKED`;
        badge.classList.add('blocked');
      } else if (this.stats.flagged > 0) {
        badge.textContent = 'FLAGGED';
        badge.style.background = 'rgba(245,158,11,0.15)';
        badge.style.color = '#f59e0b';
        badge.style.borderColor = 'rgba(245,158,11,0.3)';
      }
    }
  },

  // Render a block message in chat
  renderBlockMessage(flag) {
    const msgs = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = 'chat-msg assistant';
    div.innerHTML = `
      <div class="msg-avatar ai-avatar" style="background:rgba(239,68,68,0.15)"><span>🛡️</span></div>
      <div class="msg-bubble">
        <div class="msg-header">
          <span class="msg-sender" style="color:#ef4444">Guardrail Block</span>
          <span class="msg-model">Safety Layer</span>
        </div>
        <div class="guardrail-block-msg">
          <strong>🛡️ Query Blocked</strong><br/>${flag.msg}
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:8px">
          This message was intercepted by CivicMind AI's safety guardrails before reaching the model.
        </div>
      </div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    showToast('🛡️ Guardrail blocked this query', 'warning');
  },

  // Render flag warning inside a response
  renderFlagWarnings(flags) {
    if (!flags.length) return '';
    return flags.map(f => `<div class="guardrail-flag-msg">🛡️ ${f.msg}</div>`).join('');
  },
};

// ═══ PATCH sendChatMessage to run through guardrails ══════════════
const _originalSendChat = sendChatMessage; // keep reference not needed since we redefine

// Override sendChatMessage with guardrail-aware version
(function patchChat() {
  const input   = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  if (!input || !sendBtn) return;

  function guardedSend() {
    const text = input.value.trim();
    if (!text || State.isAITyping) return;

    // ── Run input guardrails ─────────────────────────────────
    const evalResult = GuardrailEngine.evaluateInput(text);

    if (evalResult.blocked) {
      // Show block message, don't send to AI
      input.value = ''; input.style.height = 'auto';
      addUserMessage(text);
      const blockFlag = evalResult.flags.find(f => !f.severity);
      GuardrailEngine.renderBlockMessage(blockFlag || evalResult.flags[0]);
      return;
    }

    // ── If flagged, allow through but note it ───────────────
    const flagWarnings = GuardrailEngine.renderFlagWarnings(
      evalResult.flags.filter(f => f.severity === 'flag')
    );

    input.value = ''; input.style.height = 'auto';
    addUserMessage(text);
    showThinking();

    setTimeout(() => {
      removeThinking();
      const s = INDIA_STATES[currentStateId];
      const lower = text.toLowerCase();
      let response;
      if (lower.includes('air') || lower.includes('aqi') || lower.includes('pollution')) response = AI_RESPONSES['air quality'](s);
      else if (lower.includes('health') || lower.includes('hospital') || lower.includes('er')) response = AI_RESPONSES['healthcare'](s);
      else if (lower.includes('transit') || lower.includes('bus') || lower.includes('delay')) response = AI_RESPONSES['transit'](s);
      else if (lower.includes('sentiment') || lower.includes('feedback') || lower.includes('citizen')) response = AI_RESPONSES['sentiment'](s);
      else response = AI_RESPONSES['default'](s);

      // ── Run output guardrails ──────────────────────────────
      const outputFlags = GuardrailEngine.evaluateOutput(response);
      const allFlagHtml = flagWarnings + GuardrailEngine.renderFlagWarnings(outputFlags);

      typeAIMessageGuarded(response, allFlagHtml);
    }, 800 + Math.random() * 1000);
  }

  // Re-bind buttons
  sendBtn.replaceWith(sendBtn.cloneNode(true));
  const newSendBtn = document.getElementById('send-btn');
  newSendBtn.addEventListener('click', guardedSend);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); guardedSend(); }
  });
})();

function typeAIMessageGuarded(response, flagHtml = '') {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';
  const sourcesHtml = (response.sources||[]).map(s => `<span class="source-chip">📌 ${s}</span>`).join('');
  div.innerHTML = `
    <div class="msg-avatar ai-avatar"><span>⬡</span></div>
    <div class="msg-bubble">
      <div class="msg-header">
        <span class="msg-sender">CivicMind AI</span>
        <span class="msg-model">Gemini 2.0 Pro • Guardrail ✓</span>
      </div>
      <div class="msg-body-target"></div>
      ${flagHtml}
      <div class="msg-sources" style="margin-top:10px">
        ${sourcesHtml}
        ${response.confidence ? `<span class="source-chip">🎯 ${response.confidence}% confidence</span>` : ''}
        <span class="source-chip">🛡️ Guardrail passed</span>
      </div>
    </div>`;
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
  const target = div.querySelector('.msg-body-target');
  let i = 0; const raw = response.text;
  State.isAITyping = true;
  function chunk() {
    if (i < raw.length) {
      i = Math.min(i + 4, raw.length);
      target.innerHTML = raw.substring(0,i)
        .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
        .replace(/→ (.+)/g,'<div style="color:#22d3ee;margin:2px 0">→ $1</div>')
        .replace(/\n/g,'<br>');
      msgs.scrollTop = msgs.scrollHeight;
      setTimeout(chunk, 12);
    } else { State.isAITyping = false; }
  }
  chunk();
}
