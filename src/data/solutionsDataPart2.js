export const solutionsData2 = {
  "fleet-management": {
    theme: { primary: "#EAB308", primaryDark: "#CA8A04", primaryLight: "#FDE047" },
    hero: {
      badge: "Fleet Management",
      title: "Route Optimization & Logistics Tracking",
      description: "Minimize fuel costs and maximize delivery speed with real-time AI route optimization and predictive vehicle maintenance.",
      checklist: ["Dynamic Routing", "Predictive Maintenance", "Driver Safety", "Fuel Optimization"]
    },
    process: {
      title: "Fleet Optimization Workflow",
      steps: [
        { t: "Telematics Sync", d: "Pulls real-time GPS and engine data." },
        { t: "Traffic Analysis", d: "Evaluates current congestion and weather." },
        { t: "Route Gen", d: "Recalculates the optimal path for delivery." },
        { t: "Dispatch", d: "Updates driver navigation seamlessly." }
      ]
    },
    capabilities: {
      title: "Fleet Capabilities",
      items: [
        { icon: "bi-truck", title: "Predictive Maintenance", desc: "Fix trucks before they break down.", benefits: ["Uptime", "Safety"] },
        { icon: "bi-geo-alt", title: "Dynamic Routing", desc: "Avoid traffic instantly.", benefits: ["Fuel Savings", "On-time Delivery"] }
      ]
    },
    roi: {
      title: "Calculate Fleet ROI",
      unitLabel: "Vehicles",
      multiplier: 12, baseTime: 10, hourlyRate: 35, softwareCost: 15000
    },
    impact: {
      targets: { docs: 15000, acc: 99.5, saved: 25, clients: 120 },
      labels: [{suffix:""}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Vehicles Tracked", s: "Globally", icon: "bi-truck", c: "#EAB308" },
        { l: "On-Time Rate", s: "Delivery success", icon: "bi-check-circle", c: "#10B981" },
        { l: "Fuel Saved", s: "Annually", icon: "bi-ev-station", c: "#6366F1" },
        { l: "Logistics Cos", s: "Optimized", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "We saved $1.2M in fuel costs alone in the first year of using this dynamic routing AI.", n: "Robert King", t: "VP Operations, FastFreight", i: "https://randomuser.me/api/portraits/men/33.jpg", star: 5 }
    ],
    kpis: [
      { label: "Active Trucks", value: "1,200", delta: "+15%", icon: "bi-truck", color: "#EAB308", up: true },
      { label: "Fuel Saved", value: "120k Gal", delta: "+8%", icon: "bi-ev-station", color: "#10B981", up: true },
      { label: "On-Time", value: "99.2%", delta: "+3%", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Breakdowns", value: "4", delta: "-80%", icon: "bi-tools", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Optimize Your Fleet", subheading: "Get a demo of our Fleet Management solution." }
  },

  "rnd": {
    theme: { primary: "#A855F7", primaryDark: "#9333EA", primaryLight: "#D8B4FE" },
    hero: {
      badge: "Research & Development",
      title: "Data Modeling & Rapid Prototyping",
      description: "Accelerate your R&D cycles by using AI to synthesize research papers, simulate experiments, and model complex systems.",
      checklist: ["Literature Synthesis", "Experiment Simulation", "Pattern Recognition", "Patent Analysis"]
    },
    process: {
      title: "R&D Acceleration Workflow",
      steps: [
        { t: "Literature Ingestion", d: "Reads millions of academic papers instantly." },
        { t: "Hypothesis Gen", d: "Identifies gaps and proposes new approaches." },
        { t: "Simulation", d: "Tests models virtually before physical trials." },
        { t: "Reporting", d: "Compiles findings into actionable insights." }
      ]
    },
    capabilities: {
      title: "R&D Capabilities",
      items: [
        { icon: "bi-journal-text", title: "Semantic Search", desc: "Find exactly what you need in vast databases.", benefits: ["Speed", "Comprehension"] },
        { icon: "bi-cpu", title: "Digital Twins", desc: "Simulate products in virtual environments.", benefits: ["Cost Reduction", "Innovation"] }
      ]
    },
    roi: {
      title: "Calculate R&D ROI",
      unitLabel: "Researchers",
      multiplier: 12, baseTime: 40, hourlyRate: 120, softwareCost: 35000
    },
    impact: {
      targets: { docs: 2000000, acc: 99, saved: 45, clients: 80 },
      labels: [{suffix:"M+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Papers Read", s: "By AI agents", icon: "bi-book", c: "#A855F7" },
        { l: "Relevance", s: "Search accuracy", icon: "bi-bullseye", c: "#10B981" },
        { l: "Time-to-Market", s: "Reduction", icon: "bi-rocket", c: "#6366F1" },
        { l: "Labs", s: "Innovating faster", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Our literature review phase went from 3 months to 3 days. It's a game changer for material science.", n: "Dr. Emily Chen", t: "Lead Scientist, InnovateX", i: "https://randomuser.me/api/portraits/women/18.jpg", star: 5 }
    ],
    kpis: [
      { label: "Papers Read", value: "45K", delta: "+50%", icon: "bi-journal", color: "#A855F7", up: true },
      { label: "Simulations", value: "1,200", delta: "+20%", icon: "bi-cpu", color: "#10B981", up: true },
      { label: "Patents", value: "12", delta: "+2", icon: "bi-award", color: "#6366F1", up: true },
      { label: "Trial Fails", value: "5%", delta: "-40%", icon: "bi-graph-down", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Accelerate Discovery", subheading: "Contact us to deploy AI in your R&D lab." }
  },
  
  "ocean-management": {
    theme: { primary: "#0284C7", primaryDark: "#0369A1", primaryLight: "#38BDF8" },
    hero: {
      badge: "Ocean Management",
      title: "Port Operations & Maritime Analytics",
      description: "Streamline port logistics, optimize vessel routing, and monitor marine conditions with advanced maritime AI systems.",
      checklist: ["Vessel Tracking", "Berth Optimization", "Weather Routing", "Cargo Analytics"]
    },
    process: {
      title: "Maritime Workflow",
      steps: [
        { t: "AIS Ingestion", d: "Tracks vessel locations globally in real-time." },
        { t: "Weather Sync", d: "Integrates oceanic and atmospheric data." },
        { t: "Port Scheduling", d: "Optimizes berth allocation and crane usage." },
        { t: "Execution", d: "Directs vessels to optimal anchorages." }
      ]
    },
    capabilities: {
      title: "Maritime Capabilities",
      items: [
        { icon: "bi-ship", title: "Berth Optimization", desc: "Reduce ship wait times at ports.", benefits: ["Throughput", "Efficiency"] },
        { icon: "bi-cloud-rain", title: "Weather Routing", desc: "Avoid storms and rough seas.", benefits: ["Safety", "Fuel Savings"] }
      ]
    },
    roi: {
      title: "Calculate Port ROI",
      unitLabel: "Vessels / Month",
      multiplier: 12, baseTime: 15, hourlyRate: 80, softwareCost: 45000
    },
    impact: {
      targets: { docs: 5000, acc: 99.8, saved: 30, clients: 40 },
      labels: [{suffix:""}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Ships Tracked", s: "Globally", icon: "bi-geo-alt", c: "#0284C7" },
        { l: "ETA Accuracy", s: "Arrival predictions", icon: "bi-clock-history", c: "#10B981" },
        { l: "Wait Time Reduced", s: "At major ports", icon: "bi-graph-down", c: "#6366F1" },
        { l: "Ports & Lines", s: "Optimized", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "We increased our port throughput by 25% just by letting the AI handle berth scheduling.", n: "Capt. Thomas", t: "Port Director, HarborTech", i: "https://randomuser.me/api/portraits/men/82.jpg", star: 5 }
    ],
    kpis: [
      { label: "Vessels", value: "350", delta: "+10%", icon: "bi-ship", color: "#0284C7", up: true },
      { label: "Throughput", value: "1.2M TEU", delta: "+15%", icon: "bi-box-seam", color: "#10B981", up: true },
      { label: "Wait Time", value: "4 hrs", delta: "-30%", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Demurrage", value: "$50K", delta: "-60%", icon: "bi-cash", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Modernize Your Port", subheading: "Contact us to explore Maritime AI." }
  },

  "real-estate": {
    theme: { primary: "#F97316", primaryDark: "#C2410C", primaryLight: "#FDBA74" },
    hero: {
      badge: "Real Estate",
      title: "Property Valuation & Smart Building Management",
      description: "Automate AVMs (Automated Valuation Models), optimize HVAC energy usage, and predict market trends in commercial real estate.",
      checklist: ["Automated Valuations", "Energy Optimization", "Market Forecasting", "Lease Abstraction"]
    },
    process: {
      title: "Real Estate Workflow",
      steps: [
        { t: "Data Aggregation", d: "Pulls comps, public records, and IoT data." },
        { t: "Valuation", d: "Calculates accurate property values instantly." },
        { t: "IoT Sync", d: "Adjusts building HVAC based on occupancy." },
        { t: "Reporting", d: "Generates investment and sustainability reports." }
      ]
    },
    capabilities: {
      title: "PropTech Capabilities",
      items: [
        { icon: "bi-house", title: "Instant Valuations", desc: "Appraise properties in seconds.", benefits: ["Speed", "Accuracy"] },
        { icon: "bi-lightning", title: "Smart Energy", desc: "Reduce building energy consumption.", benefits: ["Sustainability", "Cost Savings"] }
      ]
    },
    roi: {
      title: "Calculate PropTech ROI",
      unitLabel: "Properties",
      multiplier: 12, baseTime: 8, hourlyRate: 60, softwareCost: 10000
    },
    impact: {
      targets: { docs: 250000, acc: 98.5, saved: 40, clients: 150 },
      labels: [{suffix:"K+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Properties Valued", s: "Automatically", icon: "bi-house-door", c: "#F97316" },
        { l: "AVM Accuracy", s: "Compared to sales", icon: "bi-bullseye", c: "#10B981" },
        { l: "Energy Saved", s: "In smart buildings", icon: "bi-lightning", c: "#6366F1" },
        { l: "Firms", s: "Using our models", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Our energy bills dropped by 30% across our commercial portfolio within 6 months.", n: "Jessica Pearson", t: "Director of Facilities, Skyline Properties", i: "https://randomuser.me/api/portraits/women/55.jpg", star: 5 }
    ],
    kpis: [
      { label: "Valuations", value: "1,200", delta: "+25%", icon: "bi-calculator", color: "#F97316", up: true },
      { label: "Energy Saved", value: "40%", delta: "+10%", icon: "bi-lightning", color: "#10B981", up: true },
      { label: "Leases Read", value: "450", delta: "This Mo", icon: "bi-file-text", color: "#6366F1", up: true },
      { label: "Vacancies", value: "4%", delta: "-2%", icon: "bi-door-open", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Optimize Your Portfolio", subheading: "Contact us for Real Estate AI solutions." }
  },

  "banking": {
    theme: { primary: "#1D4ED8", primaryDark: "#1E3A8A", primaryLight: "#60A5FA" },
    hero: {
      badge: "Banking Management System",
      title: "Secure Transactions & Fraud Detection",
      description: "Detect anomalies in real-time, automate loan underwriting, and ensure AML/KYC compliance with enterprise-grade banking AI.",
      checklist: ["Fraud Detection", "AML/KYC Automation", "Loan Underwriting", "Risk Management"]
    },
    process: {
      title: "Banking Workflow",
      steps: [
        { t: "Transaction Ingestion", d: "Processes thousands of TPS in real-time." },
        { t: "Pattern Matching", d: "Identifies known fraud signatures." },
        { t: "Anomaly Detection", d: "Flags unusual behavior using ML." },
        { t: "Action", d: "Blocks fraudulent transactions instantly." }
      ]
    },
    capabilities: {
      title: "Banking Capabilities",
      items: [
        { icon: "bi-shield-lock", title: "Real-time Fraud", desc: "Stop fraud before the money leaves.", benefits: ["Security", "Loss Prevention"] },
        { icon: "bi-file-person", title: "Auto KYC", desc: "Verify identities in seconds.", benefits: ["Customer Experience", "Compliance"] }
      ]
    },
    roi: {
      title: "Calculate Banking ROI",
      unitLabel: "Transactions / Mo (Millions)",
      multiplier: 12, baseTime: 0.05, hourlyRate: 100, softwareCost: 80000
    },
    impact: {
      targets: { docs: 500, acc: 99.99, saved: 85, clients: 60 },
      labels: [{suffix:"B+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Transactions Scanned", s: "For fraud annually", icon: "bi-credit-card", c: "#1D4ED8" },
        { l: "Uptime", s: "Mission critical", icon: "bi-activity", c: "#10B981" },
        { l: "Fraud Reduced", s: "Compared to rules", icon: "bi-shield-check", c: "#6366F1" },
        { l: "Banks", s: "Secured", icon: "bi-bank", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "The AI caught a $4M synthetic identity fraud ring that our legacy rules engine completely missed.", n: "Richard Hendricks", t: "CISO, GlobalTrust Bank", i: "https://randomuser.me/api/portraits/men/4.jpg", star: 5 }
    ],
    kpis: [
      { label: "Txns Scanned", value: "45M", delta: "+12%", icon: "bi-activity", color: "#1D4ED8", up: true },
      { label: "Fraud Prevented", value: "$12M", delta: "+30%", icon: "bi-shield", color: "#10B981", up: true },
      { label: "KYC Time", value: "3s", delta: "-95%", icon: "bi-person-check", color: "#6366F1", up: true },
      { label: "False Positives", value: "0.1%", delta: "-60%", icon: "bi-graph-down", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Secure Your Bank", subheading: "Contact us for a Banking AI demo." }
  },

  "healthcare": {
    theme: { primary: "#14B8A6", primaryDark: "#0F766E", primaryLight: "#5EEAD4" },
    hero: {
      badge: "Healthcare",
      title: "Drug Discovery & Patient Care Analytics",
      description: "Accelerate clinical trials, automate medical coding, and analyze patient data to improve outcomes and reduce costs.",
      checklist: ["Medical Coding", "Trial Matching", "Predictive Analytics", "Image Recognition"]
    },
    process: {
      title: "Healthcare Workflow",
      steps: [
        { t: "EHR Integration", d: "Securely ingests patient records (HIPAA)." },
        { t: "NLP Analysis", d: "Extracts symptoms, meds, and history." },
        { t: "Coding", d: "Assigns ICD-10 and CPT codes automatically." },
        { t: "Insights", d: "Flags high-risk patients to providers." }
      ]
    },
    capabilities: {
      title: "Healthcare Capabilities",
      items: [
        { icon: "bi-clipboard-heart", title: "Automated Coding", desc: "Eliminate billing errors.", benefits: ["Revenue Realization", "Efficiency"] },
        { icon: "bi-heart-pulse", title: "Predictive Care", desc: "Identify risks before they become critical.", benefits: ["Better Outcomes", "Proactive Care"] }
      ]
    },
    roi: {
      title: "Calculate Healthcare ROI",
      unitLabel: "Patients / Month",
      multiplier: 12, baseTime: 2, hourlyRate: 45, softwareCost: 25000
    },
    impact: {
      targets: { docs: 5000000, acc: 99.5, saved: 40, clients: 200 },
      labels: [{suffix:"M+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Records Analyzed", s: "Securely (HIPAA)", icon: "bi-file-medical", c: "#14B8A6" },
        { l: "Coding Accuracy", s: "ICD-10 / CPT", icon: "bi-check-all", c: "#10B981" },
        { l: "Admin Time Saved", s: "For doctors", icon: "bi-clock-history", c: "#6366F1" },
        { l: "Hospitals", s: "Optimized", icon: "bi-hospital", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Our doctors spend 40% less time on paperwork, allowing them to focus entirely on patient care.", n: "Dr. Meredith Grey", t: "Chief of Surgery, Seattle Grace", i: "https://randomuser.me/api/portraits/women/40.jpg", star: 5 }
    ],
    kpis: [
      { label: "Charts Coded", value: "15,000", delta: "+20%", icon: "bi-clipboard-check", color: "#14B8A6", up: true },
      { label: "Accuracy", value: "99%", delta: "+2%", icon: "bi-bullseye", color: "#10B981", up: true },
      { label: "Doc Time Saved", value: "4 hrs/wk", delta: "This Mo", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Denied Claims", value: "2%", delta: "-50%", icon: "bi-graph-down", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Transform Patient Care", subheading: "Contact us to deploy Healthcare AI." }
  },

  "insurance": {
    theme: { primary: "#059669", primaryDark: "#047857", primaryLight: "#34D399" },
    hero: {
      badge: "Insurance Management",
      title: "Automated Claims & Risk Assessment",
      description: "Process claims in seconds using computer vision, automate underwriting, and detect fraudulent claims with precision.",
      checklist: ["Vision AI Appraisals", "Automated Underwriting", "Fraud Detection", "Policy Administration"]
    },
    process: {
      title: "Claims Workflow",
      steps: [
        { t: "FNOL Submission", d: "Customer uploads photos of damage." },
        { t: "Vision Analysis", d: "AI assesses damage severity and parts needed." },
        { t: "Estimation", d: "Calculates payout based on policy limits." },
        { t: "Approval", d: "Straight-through processing for clear claims." }
      ]
    },
    capabilities: {
      title: "Insurance Capabilities",
      items: [
        { icon: "bi-camera", title: "Damage Estimation", desc: "Assess vehicle/property damage from photos.", benefits: ["Speed", "Reduced Adjuster Costs"] },
        { icon: "bi-shield-exclamation", title: "Fraud Detection", desc: "Flag inconsistent stories or edited images.", benefits: ["Loss Prevention", "Accuracy"] }
      ]
    },
    roi: {
      title: "Calculate Claims ROI",
      unitLabel: "Claims / Month",
      multiplier: 12, baseTime: 3, hourlyRate: 40, softwareCost: 30000
    },
    impact: {
      targets: { docs: 2000000, acc: 98, saved: 70, clients: 90 },
      labels: [{suffix:"M+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Claims Processed", s: "Automatically", icon: "bi-file-earmark-ruled", c: "#059669" },
        { l: "Estimation Accuracy", s: "vs. human adjusters", icon: "bi-bullseye", c: "#10B981" },
        { l: "Time-to-Payout", s: "Reduction", icon: "bi-stopwatch", c: "#6366F1" },
        { l: "Carriers", s: "Using our AI", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "We went from a 14-day average claims settlement to under 3 days. Customer satisfaction is at an all-time high.", n: "Arthur Pendelton", t: "VP Claims, SafeGuard Ins", i: "https://randomuser.me/api/portraits/men/77.jpg", star: 5 }
    ],
    kpis: [
      { label: "Auto-Approved", value: "45%", delta: "+15%", icon: "bi-check-circle", color: "#059669", up: true },
      { label: "Fraud Prevented", value: "$4M", delta: "+25%", icon: "bi-shield", color: "#10B981", up: true },
      { label: "Settle Time", value: "2 Days", delta: "-75%", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Manual Reviews", value: "20%", delta: "-40%", icon: "bi-person", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Modernize Your Claims", subheading: "Contact us for Insurance AI solutions." }
  },

  "energy-intelligence": {
    theme: { primary: "#D97706", primaryDark: "#B45309", primaryLight: "#FBBF24" },
    hero: {
      badge: "Energy Intelligence",
      title: "Grid & Demand Forecasting",
      description: "Balance the smart grid, forecast renewable energy generation, and optimize storage dispatch with predictive AI.",
      checklist: ["Load Forecasting", "Renewable Prediction", "Battery Optimization", "Grid Stability"]
    },
    process: {
      title: "Energy Optimization Workflow",
      steps: [
        { t: "Data Ingestion", d: "Pulls weather, IoT, and smart meter data." },
        { t: "Forecasting", d: "Predicts solar/wind output and demand peaks." },
        { t: "Dispatching", d: "Optimizes when to charge or discharge batteries." },
        { t: "Balancing", d: "Ensures grid stability automatically." }
      ]
    },
    capabilities: {
      title: "Energy Capabilities",
      items: [
        { icon: "bi-sun", title: "Renewable Forecasting", desc: "Predict output with high precision.", benefits: ["Grid Stability", "Efficiency"] },
        { icon: "bi-battery-charging", title: "Storage Optimization", desc: "Buy low, sell high automatically.", benefits: ["Revenue Generation", "Cost Savings"] }
      ]
    },
    roi: {
      title: "Calculate Energy ROI",
      unitLabel: "MWh Managed",
      multiplier: 12, baseTime: 0.1, hourlyRate: 50, softwareCost: 40000
    },
    impact: {
      targets: { docs: 500, acc: 99.1, saved: 15, clients: 50 },
      labels: [{suffix:"TWh"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Energy Managed", s: "Through AI dispatch", icon: "bi-lightning-charge", c: "#D97706" },
        { l: "Forecast Accuracy", s: "Day-ahead predictions", icon: "bi-bullseye", c: "#10B981" },
        { l: "Peak Demand Reduced", s: "Via smart shifting", icon: "bi-graph-down", c: "#6366F1" },
        { l: "Utilities", s: "Optimized", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Our battery dispatch strategy is now fully autonomous, capturing 30% more arbitrage value than manual operation.", n: "Dr. Alan Grant", t: "Director of Grid Ops, EcoPower", i: "https://randomuser.me/api/portraits/men/91.jpg", star: 5 }
    ],
    kpis: [
      { label: "MWh Dispatched", value: "45K", delta: "+20%", icon: "bi-battery", color: "#D97706", up: true },
      { label: "Forecast Acc", value: "99%", delta: "+4%", icon: "bi-bullseye", color: "#10B981", up: true },
      { label: "Arbitrage Rev", value: "$1.2M", delta: "+35%", icon: "bi-currency-dollar", color: "#6366F1", up: true },
      { label: "Grid Outages", value: "0", delta: "Stable", icon: "bi-shield-check", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Optimize Your Grid", subheading: "Contact us to deploy Energy AI." }
  }
};
