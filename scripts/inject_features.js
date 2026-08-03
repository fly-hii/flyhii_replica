const fs = require('fs');
const path = require('path');

const map = {
  "aqua-agent": {
    featuresTitle: "Aqua Farming Features",
    featuresSubtitle: "Powerful capabilities to monitor water quality and optimize yields.",
    feature1Title: "Automated Water Testing", feature1Desc: "Extract and log pH, ammonia, and oxygen levels automatically.",
    feature2Title: "AI-Driven Insights", feature2Desc: "Predictive alerts for adverse water conditions.",
    feature3Title: "Yield Optimization", feature3Desc: "Data-driven feeding schedules for maximum harvest."
  },
  "banking": {
    featuresTitle: "Banking Automation Features",
    featuresSubtitle: "Core capabilities that streamline financial operations.",
    feature1Title: "KYC Extraction", feature1Desc: "Instantly pull data from IDs, passports, and utility bills.",
    feature2Title: "Fraud Detection", feature2Desc: "AI algorithms detect anomalies and suspicious patterns.",
    feature3Title: "Loan Processing", feature3Desc: "Automate credit checks and loan application approvals."
  },
  "call-center-voice-agent": {
    featuresTitle: "Voice AI Features",
    featuresSubtitle: "Transform your call center with intelligent automation.",
    feature1Title: "Real-time Transcription", feature1Desc: "Accurately transcribe multi-lingual customer calls on the fly.",
    feature2Title: "Intent Recognition", feature2Desc: "Understand caller requests without confusing phone menus.",
    feature3Title: "Automated Resolution", feature3Desc: "Resolve tier-1 issues without human intervention."
  },
  "edi-agent": {
    featuresTitle: "EDI Processing Features",
    featuresSubtitle: "Advanced capabilities for B2B document exchange.",
    feature1Title: "Universal Translation", feature1Desc: "Parse X12, EDIFACT, and custom flat files effortlessly.",
    feature2Title: "Automated Routing", feature2Desc: "Intelligently route documents based on content rules.",
    feature3Title: "Exception Handling", feature3Desc: "Automatically flag and resolve data discrepancies."
  },
  "energy-intelligence": {
    featuresTitle: "Energy Management Features",
    featuresSubtitle: "Optimize consumption and predict grid demand.",
    feature1Title: "Smart Meter Integration", feature1Desc: "Aggregate data from thousands of endpoints in real-time.",
    feature2Title: "Demand Forecasting", feature2Desc: "Predict peak loads and adjust systems proactively.",
    feature3Title: "Anomaly Detection", feature3Desc: "Identify energy leaks and equipment failures instantly."
  },
  "enterprise-strategy-agent": {
    featuresTitle: "Strategic Planning Features",
    featuresSubtitle: "Data-driven insights for executive decision making.",
    feature1Title: "Market Analysis", feature1Desc: "Synthesize thousands of reports into clear market trends.",
    feature2Title: "Competitor Tracking", feature2Desc: "Monitor competitors' activities and strategic moves.",
    feature3Title: "Scenario Modeling", feature3Desc: "Test business strategies against multiple economic scenarios."
  },
  "fleet-management": {
    featuresTitle: "Fleet Operations Features",
    featuresSubtitle: "Comprehensive tools for modern logistics.",
    feature1Title: "Telematics Integration", feature1Desc: "Real-time tracking of vehicle health and location.",
    feature2Title: "Route Optimization", feature2Desc: "AI-calculated paths to minimize fuel and transit time.",
    feature3Title: "Predictive Maintenance", feature3Desc: "Schedule repairs before critical failures occur."
  },
  "healthcare": {
    featuresTitle: "Healthcare Data Features",
    featuresSubtitle: "Secure and accurate medical record management.",
    feature1Title: "Medical Chart Parsing", feature1Desc: "Extract conditions, vitals, and notes from unstructured text.",
    feature2Title: "Billing Automation", feature2Desc: "Translate clinical notes into accurate ICD/CPT codes.",
    feature3Title: "Compliance Checks", feature3Desc: "Ensure all data handling meets strict HIPAA requirements."
  },
  "insurance": {
    featuresTitle: "Insurance Processing Features",
    featuresSubtitle: "Streamline claims and policy administration.",
    feature1Title: "Damage Assessment", feature1Desc: "Analyze repair estimates and photos for accurate payouts.",
    feature2Title: "Policy Verification", feature2Desc: "Instantly verify coverage details against claim reports.",
    feature3Title: "Automated Settlement", feature3Desc: "Process standard claims without manual adjuster review."
  },
  "law-agent": {
    featuresTitle: "Legal AI Features",
    featuresSubtitle: "Accelerate contract review and legal discovery.",
    feature1Title: "Clause Extraction", feature1Desc: "Identify and categorize critical legal clauses automatically.",
    feature2Title: "Risk Scoring", feature2Desc: "Flag non-standard terms and potential liabilities.",
    feature3Title: "Cross-Referencing", feature3Desc: "Link definitions and related terms across massive documents."
  },
  "ocean-management": {
    featuresTitle: "Ocean Freight Features",
    featuresSubtitle: "End-to-end visibility for maritime logistics.",
    feature1Title: "BOL Processing", feature1Desc: "Extract cargo details from complex Bills of Lading.",
    feature2Title: "Customs Compliance", feature2Desc: "Automate the generation of necessary import/export forms.",
    feature3Title: "Vessel Tracking", feature3Desc: "Monitor shipment progress and predict arrival times."
  },
  "real-estate": {
    featuresTitle: "Real Estate Features",
    featuresSubtitle: "Intelligent property and lease management.",
    feature1Title: "Lease Abstraction", feature1Desc: "Extract critical dates, rent schedules, and clauses.",
    feature2Title: "Tenant Screening", feature2Desc: "Automate background checks and financial verification.",
    feature3Title: "Portfolio Analytics", feature3Desc: "Track occupancy and revenue trends across all properties."
  },
  "rnd": {
    featuresTitle: "R&D Acceleration Features",
    featuresSubtitle: "Tools to speed up scientific discovery.",
    feature1Title: "Literature Review", feature1Desc: "Parse thousands of scientific papers to find relevant data.",
    feature2Title: "Experiment Tracking", feature2Desc: "Extract methodologies and results from lab notebooks.",
    feature3Title: "Data Synthesis", feature3Desc: "Combine insights from disparate studies into cohesive reports."
  },
  "trade-agent": {
    featuresTitle: "Trade Finance Features",
    featuresSubtitle: "Secure and fast international trade processing.",
    feature1Title: "LC Checking", feature1Desc: "Verify documents against Letter of Credit rules instantly.",
    feature2Title: "UCP 600 Compliance", feature2Desc: "Ensure all transactions meet international banking standards.",
    feature3Title: "Discrepancy Flagging", feature3Desc: "Highlight errors in trade documents before submission."
  }
};

const dataPath = path.join(__dirname, 'solution_data.js');
let raw = fs.readFileSync(dataPath, 'utf8');

// Strip out module.exports = and ; to parse as JSON
const jsonStr = raw.replace(/^module\.exports\s*=\s*/, '').replace(/;\s*$/, '');
const pages = eval(`(${jsonStr})`); // Evaluate since there might be unquoted keys etc., but it is pure json stringified.

const updatedPages = pages.map(page => {
  const feats = map[page.id] || {
    featuresTitle: "Core Features",
    featuresSubtitle: "Powerful automation capabilities.",
    feature1Title: "Feature 1", feature1Desc: "Description 1",
    feature2Title: "Feature 2", feature2Desc: "Description 2",
    feature3Title: "Feature 3", feature3Desc: "Description 3"
  };
  return { ...page, ...feats };
});

fs.writeFileSync(dataPath, 'module.exports = ' + JSON.stringify(updatedPages, null, 2) + ';\n');
console.log('solution_data.js updated with features successfully.');
