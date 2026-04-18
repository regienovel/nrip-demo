/**
 * NRIP demo data — deterministic synthetic data with Ghanaian realism.
 * Every record has is_demo = true.
 * No real Ghana Card numbers, no real phone numbers, no real addresses of real people.
 */

export const GHANA_REGIONS = [
  { code: "GA", name: "Greater Accra", population: 5455692, capital: "Accra" },
  { code: "AS", name: "Ashanti", population: 5440463, capital: "Kumasi" },
  { code: "WR", name: "Western", population: 2060585, capital: "Sekondi-Takoradi" },
  { code: "ER", name: "Eastern", population: 2925653, capital: "Koforidua" },
  { code: "CR", name: "Central", population: 2859821, capital: "Cape Coast" },
  { code: "VR", name: "Volta", population: 1659040, capital: "Ho" },
  { code: "OT", name: "Oti", population: 747248, capital: "Dambai" },
  { code: "NR", name: "Northern", population: 2310983, capital: "Tamale" },
  { code: "SR", name: "Savannah", population: 653266, capital: "Damongo" },
  { code: "NE", name: "North East", population: 658946, capital: "Nalerigu" },
  { code: "UE", name: "Upper East", population: 1301226, capital: "Bolgatanga" },
  { code: "UW", name: "Upper West", population: 901502, capital: "Wa" },
  { code: "BO", name: "Bono", population: 1208649, capital: "Sunyani" },
  { code: "BE", name: "Bono East", population: 1203400, capital: "Techiman" },
  { code: "AH", name: "Ahafo", population: 564668, capital: "Goaso" },
  { code: "WN", name: "Western North", population: 880921, capital: "Sefwi Wiawso" },
];

export const TOP_MMDAS = [
  { code: "AMA", name: "Accra Metropolitan", region: "GA" },
  { code: "KMA", name: "Kumasi Metropolitan", region: "AS" },
  { code: "TMA", name: "Tema Metropolitan", region: "GA" },
  { code: "SMA", name: "Sekondi-Takoradi Metropolitan", region: "WR" },
  { code: "CCMA", name: "Cape Coast Metropolitan", region: "CR" },
  { code: "TAM", name: "Tamale Metropolitan", region: "NR" },
  { code: "GAW", name: "Ga West Municipal", region: "GA" },
  { code: "LAD", name: "La Dade-Kotopon Municipal", region: "GA" },
  { code: "ADM", name: "Adentan Municipal", region: "GA" },
  { code: "OBU", name: "Obuasi Municipal", region: "AS" },
  { code: "HOM", name: "Ho Municipal", region: "VR" },
  { code: "KEM", name: "Keta Municipal", region: "VR" },
];

/**
 * Headline revenue figures — reflects a mature NRIP in a steady-state month,
 * sized against Ghana's 2025 revenue context (domestic tax ~GH₵180B/year; NRIP
 * covers the non-customs, non-PAYE streams — so ~GH₵40-60B/year addressable).
 */
export const HEADLINE_REVENUE = {
  fiscalYear: 2026,
  ytdTotal: 18_420_000_000, // GH₵18.42B YTD
  ytdTarget: 16_800_000_000,
  ytdPriorYear: 13_200_000_000,
  yoyGrowthPct: 39.5,
  activeCitizens: 4_218_403,
  activeBusinesses: 612_487,
  paymentsToday: 248_910,
  paymentsValueToday: 62_340_000, // GH₵62.34M today
  complianceCasesOpen: 48_217,
  complianceYieldYTD: 1_842_000_000, // Revenue recovered through AI-flagged cases
  platformUptime: 99.987,
};

/** Revenue by stream — this fiscal year to date */
export const REVENUE_BY_STREAM = [
  { stream: "Electronic tolling", ytd: 3_840_000_000, target: 3_200_000_000, trend: 18.4, colour: "#0A6E4E" },
  { stream: "Property rates", ytd: 4_120_000_000, target: 4_500_000_000, trend: -2.1, colour: "#B8860B" },
  { stream: "Permits & licences", ytd: 2_680_000_000, target: 2_400_000_000, trend: 22.7, colour: "#075985" },
  { stream: "Traffic fines", ytd: 1_240_000_000, target: 980_000_000, trend: 31.2, colour: "#7C2D12" },
  { stream: "Land transactions", ytd: 3_940_000_000, target: 3_200_000_000, trend: 24.8, colour: "#6B21A8" },
  { stream: "Business operating fees", ytd: 2_600_000_000, target: 2_520_000_000, trend: 8.1, colour: "#115E59" },
];

/** 30-day revenue trend (daily) — realistic weekday peaks */
export const REVENUE_30D: { date: string; amount: number }[] = (() => {
  const out: { date: string; amount: number }[] = [];
  const base = new Date("2026-04-17T00:00:00Z").getTime();
  const day = 86_400_000;
  for (let i = 29; i >= 0; i--) {
    const d = new Date(base - i * day);
    const dow = d.getUTCDay(); // 0 Sun … 6 Sat
    const weekend = dow === 0 || dow === 6 ? 0.45 : 1.0;
    const trend = 1 + (29 - i) * 0.012; // slight upward trend
    const noise = 0.88 + ((i * 7919) % 240) / 1000;
    const amount = Math.round(58_000_000 * weekend * trend * noise);
    out.push({ date: d.toISOString().slice(0, 10), amount });
  }
  return out;
})();

/** Regional revenue heatmap — per-region YTD */
export const REGIONAL_REVENUE = GHANA_REGIONS.map((r, i) => {
  // Greater Accra and Ashanti dominate; northern regions contribute less
  const popShare = r.population / 34_000_000;
  const urbanBoost = ["GA", "AS", "WR", "CR"].includes(r.code) ? 1.8 : 0.7;
  const ytd = Math.round(18_420_000_000 * popShare * urbanBoost);
  const target = Math.round(ytd * (0.85 + ((i * 13) % 35) / 100));
  const leakagePct = 3 + ((i * 17) % 18); // 3-21% leakage estimate
  return { ...r, ytd, target, leakagePct, performance: ytd / target };
});

/** District-level revenue leakage — top problem districts for drill-down */
export const LEAKAGE_HOTSPOTS = [
  { mmda: "Adentan Municipal", region: "Greater Accra", estimatedLeakage: 48_200_000, primaryStream: "Property rates", openCases: 1247, rootCause: "Unregistered residential properties in new estates" },
  { mmda: "Kumasi Metropolitan", region: "Ashanti", estimatedLeakage: 72_400_000, primaryStream: "Business operating fees", openCases: 2184, rootCause: "Informal market traders outside the rate register" },
  { mmda: "Ga West Municipal", region: "Greater Accra", estimatedLeakage: 31_800_000, primaryStream: "Land transactions", openCases: 418, rootCause: "Unstamped title transfers detected via deeds registry match" },
  { mmda: "Sekondi-Takoradi Metropolitan", region: "Western", estimatedLeakage: 28_500_000, primaryStream: "Permits & licences", openCases: 612, rootCause: "Expired FDA permits with continued trading signatures on MoMo" },
  { mmda: "Tema Metropolitan", region: "Greater Accra", estimatedLeakage: 41_700_000, primaryStream: "Electronic tolling", openCases: 3821, rootCause: "Cloned RFID plates on Accra-Tema motorway" },
  { mmda: "Obuasi Municipal", region: "Ashanti", estimatedLeakage: 19_200_000, primaryStream: "Property rates", openCases: 284, rootCause: "Commercial mining properties under-assessed" },
];

/** Compliance funnel — cases from detection to resolution */
export const COMPLIANCE_FUNNEL = [
  { stage: "Signals flagged", count: 184_220, pct: 100 },
  { stage: "Cases opened", count: 48_217, pct: 26.2 },
  { stage: "Notice sent", count: 31_842, pct: 17.3 },
  { stage: "Contacted", count: 24_109, pct: 13.1 },
  { stage: "Resolved — paid", count: 18_441, pct: 10.0 },
  { stage: "Resolved — appealed & closed", count: 3_218, pct: 1.7 },
  { stage: "Resolved — written off (officer discretion)", count: 892, pct: 0.5 },
];

/** Alert feed — shown on minister dashboard */
export const ALERT_FEED = [
  { id: "AL-2841", at: "12 min ago", severity: "info", title: "Tema plaza throughput record", body: "Accra-Tema motorway cleared 41,200 vehicles this morning peak — new all-time record." },
  { id: "AL-2840", at: "34 min ago", severity: "warning", title: "Payment provider latency", body: "MTN MoMo p95 latency elevated to 2.4s. Automatic failover to Telecel Cash armed for next hop." },
  { id: "AL-2839", at: "1 hr ago", severity: "info", title: "New compliance cluster", body: "38 under-declarations detected in Madina. Cases auto-opened and assigned to GRA small-tax team." },
  { id: "AL-2837", at: "3 hr ago", severity: "success", title: "Baseline audit signed off", body: "Independent Q1 baseline audit published. Variance < 0.3% from treasury records." },
];

/** Business names used across cases / entities */
export const BUSINESS_NAMES = [
  "Ayensu Agro Ltd", "Boafo & Sons Trading", "Gye Nyame Enterprise", "Sankofa Textiles Ltd",
  "Adinkra Foods Ghana Ltd", "Akwaaba Logistics", "Yaa Asantewaa Fashion House", "Kente Heritage Co",
  "Osu Quickmart", "Madina Poultry", "Takoradi Fisheries Ltd", "Nkrumah Motors",
  "Achimota Furniture", "Legon Tech Hub", "Labadi Hospitality Group", "Obuasi Mining Services Ltd",
];

/** First names (day-name informed) and family names */
export const FIRST_NAMES = [
  "Akua", "Ama", "Adwoa", "Abena", "Yaa", "Afua", "Akosua", "Esi",
  "Kwame", "Kofi", "Kwasi", "Kwadwo", "Yaw", "Kwaku", "Kwabena", "Kojo",
  "Nana", "Efua", "Abla", "Akorfa", "Sena", "Dela", "Selasi", "Mawuli",
];

export const FAMILY_NAMES = [
  "Mensah", "Boateng", "Asante", "Adjei", "Osei", "Owusu", "Nkrumah",
  "Agbeli", "Ankrah", "Ofori", "Darko", "Appiah", "Danquah", "Acheampong",
  "Kuffour", "Gyasi", "Acquah", "Bonsu", "Sarpong", "Addo",
];

export type ComplianceCase = {
  id: string;
  caseNumber: string;
  subject: { name: string; type: "person" | "business"; id: string; ghaMasked?: string; tin?: string };
  agency: string;
  type: string;
  status: "open" | "in_review" | "notice_sent" | "contacted" | "resolved_paid" | "appealed";
  riskScore: number;
  revenueAtRisk: number;
  opened: string;
  lastUpdated: string;
  assignedTo: string;
  aiSummary: string;
  aiRecommendation: string;
  signals: { name: string; source: string; contribution: number; value: string }[];
  timeline: { at: string; actor: string; action: string; detail?: string }[];
};

export const SAMPLE_CASES: ComplianceCase[] = [
  {
    id: "C-20260418-0412",
    caseNumber: "NRIP-CMP-2026-0412",
    subject: {
      name: "Akwaaba Logistics Ltd",
      type: "business",
      id: "b-1047",
      tin: "C0012847193",
    },
    agency: "Ghana Revenue Authority",
    type: "Under-declaration — corporate income tax",
    status: "in_review",
    riskScore: 87,
    revenueAtRisk: 2_840_000,
    opened: "2026-04-09T08:12:00Z",
    lastUpdated: "2026-04-17T16:40:00Z",
    assignedTo: "Akosua Boateng (GRA Large Taxpayer Unit)",
    aiSummary:
      "Observed 18-month MoMo B2B inflow on the registered merchant MSISDN totals GH₵14.2M. Declared turnover for the same period: GH₵6.8M. Six cross-agency signals align (payroll filings, DVLA fleet registrations, port entries, MMDA permits, electricity tariff band, land filings). Confidence high. Recommended action: Issue graduated compliance notice with right-of-reply, 21-day window.",
    aiRecommendation:
      "Issue stage-2 compliance notice in English + request for information. Pre-drafted. Citizen has appeal rights per Act 915 §42. Revenue-at-risk estimate: GH₵2.84M (includes penalties cap).",
    signals: [
      { name: "MoMo B2B inflow", source: "MTN MoMo aggregate (anonymised pattern match)", contribution: 34, value: "GH₵14.2M over 18 months" },
      { name: "Declared turnover", source: "GRA returns", contribution: 22, value: "GH₵6.8M over 18 months" },
      { name: "Fleet size", source: "DVLA", contribution: 14, value: "11 commercial vehicles registered" },
      { name: "Port container entries", source: "GRA Customs mock feed", contribution: 11, value: "42 FCL / 18 months" },
      { name: "Electricity tariff band", source: "ECG industrial", contribution: 10, value: "Band C — industrial" },
      { name: "MMDA business permits", source: "TMA, AMA", contribution: 9, value: "3 active premises" },
    ],
    timeline: [
      { at: "2026-04-09T08:12:00Z", actor: "Compliance engine", action: "Case opened", detail: "Cross-agency signal threshold exceeded" },
      { at: "2026-04-09T08:12:01Z", actor: "Compliance engine", action: "AI summary generated", detail: "Llama 3.3 70B (self-hosted)" },
      { at: "2026-04-10T09:23:00Z", actor: "Akosua Boateng", action: "Case assigned", detail: "From LTU queue" },
      { at: "2026-04-14T14:02:00Z", actor: "Akosua Boateng", action: "Note added", detail: "Requesting fleet utilisation data from DVLA" },
      { at: "2026-04-17T16:40:00Z", actor: "Akosua Boateng", action: "Moved to in_review", detail: "Fleet data received; confirms high utilisation" },
    ],
  },
  {
    id: "C-20260418-0511",
    caseNumber: "NRIP-CMP-2026-0511",
    subject: {
      name: "Kwame Mensah",
      type: "person",
      id: "p-4218",
      ghaMasked: "GHA-****-****12-4",
    },
    agency: "Adentan Municipal Assembly",
    type: "Property rate — unregistered development",
    status: "notice_sent",
    riskScore: 62,
    revenueAtRisk: 18_400,
    opened: "2026-04-02T10:00:00Z",
    lastUpdated: "2026-04-16T11:22:00Z",
    assignedTo: "Yaw Ofori (ADM Revenue)",
    aiSummary:
      "Title transfer for plot at Adentan-Ritz Junction recorded at Lands Commission in 2024-Q2. No corresponding entry on ADM rate roll. Satellite imagery (open Sentinel-2) shows structure footprint 220m² present by 2024-Q4. No rate payments received 2025 or 2026. Estimated owed: GH₵18,400 including 2024 pro-rata.",
    aiRecommendation:
      "Graduated notice already sent via SMS (delivered, read). 21-day response window ends 2026-05-07. Suggest courtesy USSD reminder at day-14.",
    signals: [
      { name: "Lands Commission title transfer", source: "Deeds registry", contribution: 36, value: "2024-07-14, Plot 1142/ADM-B" },
      { name: "ADM rate roll", source: "MMDA rates", contribution: 24, value: "No entry" },
      { name: "Satellite footprint", source: "Sentinel-2 / Ghana Remote Sensing", contribution: 18, value: "220m² detected 2024-Q4" },
      { name: "Electricity connection", source: "ECG", contribution: 12, value: "Residential, active Nov 2024" },
      { name: "Water connection", source: "GWCL", contribution: 10, value: "Active since Dec 2024" },
    ],
    timeline: [
      { at: "2026-04-02T10:00:00Z", actor: "Compliance engine", action: "Case opened" },
      { at: "2026-04-02T10:00:02Z", actor: "Compliance engine", action: "AI notice drafted in English" },
      { at: "2026-04-02T14:18:00Z", actor: "Yaw Ofori", action: "Reviewed and approved notice" },
      { at: "2026-04-02T14:19:00Z", actor: "Notification service", action: "SMS sent", detail: "Delivered 14:19:22, read 15:02" },
      { at: "2026-04-16T11:22:00Z", actor: "System", action: "Approaching response deadline", detail: "Day 14 of 21" },
    ],
  },
  {
    id: "C-20260418-0630",
    caseNumber: "NRIP-CMP-2026-0630",
    subject: {
      name: "Sankofa Textiles Ltd",
      type: "business",
      id: "b-2214",
      tin: "C0041829102",
    },
    agency: "Food and Drugs Authority",
    type: "Expired FDA permit — continued trading signal",
    status: "contacted",
    riskScore: 74,
    revenueAtRisk: 94_000,
    opened: "2026-03-28T09:00:00Z",
    lastUpdated: "2026-04-17T09:12:00Z",
    assignedTo: "Adwoa Sarpong (FDA Inspectorate)",
    aiSummary:
      "FDA permit FDA-FB-2022-8842 expired 2025-12-31. MoMo merchant activity on the premises MSISDN continued unchanged post-expiry (avg GH₵42K/day inbound). 4 customer complaints received via FDA portal between Jan-Mar 2026 mentioning brand name.",
    aiRecommendation:
      "Field inspection scheduled via officer field app. Officer has authority to issue stop-trade if on-site confirms. Appeal route communicated in notice.",
    signals: [
      { name: "FDA permit status", source: "FDA registry", contribution: 30, value: "Expired 2025-12-31" },
      { name: "Merchant MoMo activity", source: "MTN MoMo aggregate pattern", contribution: 28, value: "GH₵42K/day avg Jan-Mar" },
      { name: "Customer complaints", source: "FDA portal", contribution: 18, value: "4 filed" },
      { name: "Business operating fee", source: "AMA MMDA", contribution: 14, value: "Paid 2026 — inconsistent with permit status" },
      { name: "Import declarations", source: "GRA Customs", contribution: 10, value: "3 in 2026" },
    ],
    timeline: [
      { at: "2026-03-28T09:00:00Z", actor: "Compliance engine", action: "Case opened" },
      { at: "2026-03-29T14:00:00Z", actor: "Adwoa Sarpong", action: "Case assigned and reviewed" },
      { at: "2026-04-01T10:00:00Z", actor: "Adwoa Sarpong", action: "Notice sent", detail: "Via SMS + WhatsApp" },
      { at: "2026-04-09T15:30:00Z", actor: "Adwoa Sarpong", action: "Phone call logged", detail: "Spoke with owner, disputes signals" },
      { at: "2026-04-17T09:12:00Z", actor: "Adwoa Sarpong", action: "Field inspection scheduled", detail: "Dispatch via field-mobile" },
    ],
  },
  {
    id: "C-20260418-0701",
    caseNumber: "NRIP-CMP-2026-0701",
    subject: {
      name: "Yaw Appiah",
      type: "person",
      id: "p-9182",
      ghaMasked: "GHA-****-****07-2",
    },
    agency: "Ghana Highways Authority",
    type: "Toll evasion — repeat offender",
    status: "open",
    riskScore: 58,
    revenueAtRisk: 1_240,
    opened: "2026-04-18T06:14:00Z",
    lastUpdated: "2026-04-18T06:14:00Z",
    assignedTo: "— Unassigned (auto-queue)",
    aiSummary:
      "ANPR captured plate GT-1847-23 passing through Accra-Tema motorway 42 times in April 2026. Linked RFID wallet has been empty for 30+ days with failed top-up attempts. Vehicle registered to subject; subject has 3 prior evasion fines, 2 paid late.",
    aiRecommendation:
      "Standard cascade: (1) send SMS reminder, (2) place DVLA hold on next road-use certificate renewal if unpaid in 14 days. No field action required.",
    signals: [
      { name: "ANPR transits", source: "Tema Plaza ANPR", contribution: 42, value: "42 transits / April" },
      { name: "RFID wallet status", source: "Tolling service", contribution: 26, value: "Empty 30+ days" },
      { name: "Prior evasion history", source: "Traffic fines", contribution: 18, value: "3 priors" },
      { name: "Failed top-up attempts", source: "MTN MoMo push failures", contribution: 14, value: "8 failed Apr" },
    ],
    timeline: [
      { at: "2026-04-18T06:14:00Z", actor: "Compliance engine", action: "Case opened" },
    ],
  },
  {
    id: "C-20260418-0855",
    caseNumber: "NRIP-CMP-2026-0855",
    subject: {
      name: "Madina Poultry",
      type: "business",
      id: "b-3387",
      tin: "C0019284751",
    },
    agency: "La Nkwantanang-Madina Municipal",
    type: "Ghost asset — unregistered commercial premises",
    status: "open",
    riskScore: 71,
    revenueAtRisk: 32_000,
    opened: "2026-04-16T13:02:00Z",
    lastUpdated: "2026-04-17T08:45:00Z",
    assignedTo: "Kwabena Osei (LaNMMA Revenue)",
    aiSummary:
      "Business name appears on 12 MoMo merchant payment patterns totalling GH₵4.2M over 12 months, EPA air-quality filing as poultry farm at Madina Zongo (GPS GQ-238-0492), but no MMDA business operating permit and no property rate entry for that GPS. Likely informal-commercial outside the rate register.",
    aiRecommendation:
      "Field assessment visit via field-mobile app. Courtesy pathway — gentle on-ramp per F-092. Goal: register, not penalise immediately.",
    signals: [
      { name: "EPA filing", source: "EPA registry", contribution: 28, value: "Poultry farm, GQ-238-0492" },
      { name: "MoMo merchant pattern", source: "MTN MoMo aggregate", contribution: 32, value: "GH₵4.2M / 12 months" },
      { name: "MMDA permit", source: "LaNMMA", contribution: 20, value: "No active permit" },
      { name: "Property rate entry", source: "LaNMMA", contribution: 20, value: "No entry for GPS" },
    ],
    timeline: [
      { at: "2026-04-16T13:02:00Z", actor: "Compliance engine", action: "Case opened" },
      { at: "2026-04-17T08:45:00Z", actor: "Kwabena Osei", action: "Case assigned and reviewed" },
    ],
  },
];

/** Sample natural-language queries and their canned "answers" for demo */
export const SAMPLE_NL_QUERIES = [
  {
    prompt: "Show me top 10 businesses under-declaring in Kumasi Metropolitan this quarter",
    generatedSql:
      "SELECT b.name, b.tin, cc.revenue_at_risk\nFROM compliance_cases cc\nJOIN businesses b ON b.id = cc.subject_business_id\nWHERE cc.type = 'under_declaration'\n  AND cc.agency_mmda_code = 'KMA'\n  AND cc.opened_at >= '2026-01-01'\nORDER BY cc.revenue_at_risk DESC\nLIMIT 10;",
    explanation:
      "This finds compliance cases of type 'under_declaration' opened in 2026 Q1/Q2, scoped to Kumasi Metropolitan Assembly (KMA), joined to the business table to show names, ordered by estimated revenue at risk.",
    rowCount: 10,
    citations: ["compliance_cases", "businesses"],
    authzOutcome: "allowed",
    results: [
      { name: "Asante Timber Trading Ltd", tin: "C00384****", revenueAtRisk: "GH₵6,820,000" },
      { name: "Kejetia Wholesale Ventures", tin: "C00128****", revenueAtRisk: "GH₵4,140,000" },
      { name: "Adum Electronics Hub", tin: "C00294****", revenueAtRisk: "GH₵3,890,000" },
      { name: "Obuasi Hardware & Supplies", tin: "C00412****", revenueAtRisk: "GH₵3,210,000" },
      { name: "Amakom Foods Ghana", tin: "C00109****", revenueAtRisk: "GH₵2,770,000" },
      { name: "Suame Magazine Auto Parts", tin: "C00521****", revenueAtRisk: "GH₵2,410,000" },
      { name: "Bantama Textiles Exchange", tin: "C00247****", revenueAtRisk: "GH₵1,980,000" },
      { name: "Manhyia Trading Co", tin: "C00318****", revenueAtRisk: "GH₵1,640,000" },
      { name: "Oforikrom Construction Ltd", tin: "C00492****", revenueAtRisk: "GH₵1,520,000" },
      { name: "Asokwa Logistics", tin: "C00374****", revenueAtRisk: "GH₵1,410,000" },
    ],
  },
  {
    prompt: "What's the revenue impact if we closed the property rate gap in Adentan?",
    generatedSql:
      "WITH gap AS (\n  SELECT SUM(estimated_owed) AS total\n  FROM property_rate_gaps\n  WHERE mmda_code = 'ADM' AND status IN ('unregistered', 'underassessed')\n)\nSELECT total, total * 0.74 AS realistic_collection_12m\nFROM gap;",
    explanation:
      "Sums the estimated owed amount for Adentan property rate gaps flagged as unregistered or underassessed, then applies a realistic 74% collection factor based on comparable MMDA recovery rates.",
    rowCount: 1,
    citations: ["property_rate_gaps"],
    authzOutcome: "allowed",
    results: [
      { totalGap: "GH₵48,200,000", realistic12m: "GH₵35,668,000", notes: "74% factor per MMDA benchmarks" },
    ],
  },
  {
    prompt: "Which districts saw the biggest jump in MoMo merchant volume last quarter?",
    generatedSql:
      "-- Aggregate district-level MoMo patterns (anonymised)\nSELECT district, momo_merchant_volume_q1_2026, momo_merchant_volume_q4_2025,\n       (momo_merchant_volume_q1_2026 - momo_merchant_volume_q4_2025) / momo_merchant_volume_q4_2025 AS growth\nFROM momo_district_aggregates\nORDER BY growth DESC\nLIMIT 8;",
    explanation:
      "Pulls anonymised district-level MoMo merchant aggregates (no individual MSISDN exposure) and computes quarter-on-quarter growth. This feeds the MoMo-Revenue Bridge analysis for informal-economy signal.",
    rowCount: 8,
    citations: ["momo_district_aggregates"],
    authzOutcome: "allowed",
    results: [
      { district: "Madina (LaNMMA)", q1_2026: "GH₵412M", q4_2025: "GH₵298M", growth: "+38.2%" },
      { district: "Kasoa (AM)", q1_2026: "GH₵384M", q4_2025: "GH₵284M", growth: "+35.2%" },
      { district: "Sunyani Municipal", q1_2026: "GH₵218M", q4_2025: "GH₵165M", growth: "+32.1%" },
      { district: "Tamale Metropolitan", q1_2026: "GH₵294M", q4_2025: "GH₵228M", growth: "+28.9%" },
      { district: "Sekondi-Takoradi Metro", q1_2026: "GH₵348M", q4_2025: "GH₵278M", growth: "+25.2%" },
      { district: "Cape Coast Metro", q1_2026: "GH₵182M", q4_2025: "GH₵147M", growth: "+23.8%" },
      { district: "Ho Municipal", q1_2026: "GH₵128M", q4_2025: "GH₵104M", growth: "+23.1%" },
      { district: "Koforidua Municipal", q1_2026: "GH₵164M", q4_2025: "GH₵134M", growth: "+22.4%" },
    ],
  },
];

/** Citizen-side data for the Akua Asante persona (demo default) */
export const CITIZEN_DEMO_USER = {
  displayName: "Akua Asante",
  firstName: "Akua",
  ghaMasked: "GHA-****-****42-8",
  phoneMasked: "+233 24 *** 4782",
  emailMasked: "a****a@demo.nrip.gov.gh",
  vehicles: [
    { id: "v-1", plate: "GR-4218-22", model: "Toyota Corolla 2019", rfidActive: true, walletBalanceGHS: 84.50 },
  ],
  properties: [
    { id: "prop-1", address: "House No. 14, Ritz Junction, Adentan", gpsCode: "GL-028-5731", mmda: "Adentan Municipal" },
    { id: "prop-2", address: "Plot 22, Oyarifa Phase 2", gpsCode: "GL-128-2049", mmda: "Ga East Municipal" },
  ],
  obligations: [
    {
      id: "ob-1",
      type: "Property rate 2026",
      subject: "House No. 14, Ritz Junction, Adentan",
      amountGHS: 1_240,
      dueDate: "2026-05-31",
      status: "due" as const,
      agency: "Adentan Municipal Assembly",
      breakdown: [
        { label: "Basic rate (residential)", amount: 980 },
        { label: "Sanitation levy", amount: 120 },
        { label: "Drainage levy", amount: 80 },
        { label: "Service charge", amount: 60 },
      ],
    },
    {
      id: "ob-2",
      type: "Vehicle roadworthiness renewal",
      subject: "GR-4218-22 — Toyota Corolla 2019",
      amountGHS: 480,
      dueDate: "2026-06-15",
      status: "upcoming" as const,
      agency: "DVLA",
    },
  ],
  recentPayments: [
    { id: "pay-1", date: "2026-03-12", amount: 84, method: "MTN MoMo", for: "Toll wallet top-up" },
    { id: "pay-2", date: "2026-02-28", amount: 380, method: "MTN MoMo", for: "FDA permit renewal — demo" },
    { id: "pay-3", date: "2026-01-18", amount: 84, method: "MTN MoMo", for: "Toll wallet top-up" },
  ],
};

/** Transparency — published performance */
export const PUBLISHED_PERFORMANCE = {
  auditedBaseline: {
    period: "2025 calendar year",
    signedBy: "Office of the Auditor-General",
    date: "2026-02-14",
    total: 13_200_000_000,
  },
  ytdActual: 18_420_000_000,
  ytdLift: 5_220_000_000,
  upliftPct: 39.5,
  integrityMetrics: [
    { label: "Platform uptime (90d)", value: "99.987%" },
    { label: "Payments reconciled T+0", value: "99.94%" },
    { label: "Officer overrides of AI recommendations", value: "14.2%", note: "By design — AI augments, officer decides" },
    { label: "Appeals upheld (citizen side)", value: "8.1%", note: "Due process working" },
    { label: "Audit log tamper detections", value: "0" },
    { label: "Independent baseline variance", value: "0.31%" },
  ],
  integrations: [
    { partner: "MTN MoMo", status: "Live", scope: "Aggregated merchant patterns (anonymised), payment rails" },
    { partner: "Telecel Cash", status: "Live", scope: "Payment rails" },
    { partner: "AirtelTigo Money", status: "Live", scope: "Payment rails" },
    { partner: "GhIPSS", status: "Live", scope: "Bank transfer + card settlement" },
    { partner: "DVLA", status: "Live", scope: "Vehicle registry, roadworthy, driver licence" },
    { partner: "Lands Commission", status: "Live", scope: "Deeds registry, title search" },
    { partner: "GRA", status: "Live", scope: "TIN verification, returns signal (read-only)" },
    { partner: "NIA", status: "Live", scope: "Ghana Card verification" },
    { partner: "ECG / NEDCo", status: "Pilot", scope: "Tariff-band signal (aggregate)" },
    { partner: "GRIDCo", status: "Pilot", scope: "High-value connection signal (aggregate)" },
    { partner: "FDA", status: "Live", scope: "Permit status, complaint feeds" },
    { partner: "EPA", status: "Live", scope: "Environmental filings" },
  ],
};

/** Format helpers */
export function formatGHS(amount: number, opts?: { compact?: boolean }) {
  if (opts?.compact) {
    if (amount >= 1_000_000_000) return `GH₵${(amount / 1_000_000_000).toFixed(2)}B`;
    if (amount >= 1_000_000) return `GH₵${(amount / 1_000_000).toFixed(2)}M`;
    if (amount >= 1_000) return `GH₵${(amount / 1_000).toFixed(1)}K`;
    return `GH₵${amount.toFixed(0)}`;
  }
  return `GH₵${amount.toLocaleString("en-GH", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatPct(value: number, fractionDigits = 1) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(fractionDigits)}%`;
}

export function relativeTime(iso: string) {
  const ms = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(ms / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  return new Date(iso).toLocaleDateString("en-GB");
}
