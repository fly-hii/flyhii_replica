export const solutionsData = {
  "enterprise-strategy-agent": {
    theme: { primary: "#8B5CF6", primaryDark: "#7C3AED", primaryLight: "#A78BFA" },
    hero: {
      badge: "Enterprise Strategy Agent",
      title: "Decision Intelligence for PE, VC & Corporate Strategy",
      description: "Analyze market trends, financial statements, and competitor data instantly. Make data-driven investment and expansion decisions with AI-powered forecasting.",
      checklist: ["Market Sizing", "Competitor Analysis", "Financial Forecasting", "Risk Assessment"]
    },
    process: {
      title: "Strategic Analysis Workflow",
      steps: [
        { t: "Data Ingestion", d: "Aggregates market reports, SEC filings, and news streams." },
        { t: "Semantic Analysis", d: "NLP extracts key financial metrics and strategic shifts." },
        { t: "Predictive Modeling", d: "Runs Monte Carlo simulations on potential outcomes." },
        { t: "Actionable Insights", d: "Generates investment memos and strategy briefs." }
      ]
    },
    capabilities: {
      title: "Strategic Capabilities",
      items: [
        { icon: "bi-graph-up-arrow", title: "Market Forecasting", desc: "Predict market trends using historical data and current events.", benefits: ["Higher Returns", "Early Mover Advantage"] },
        { icon: "bi-pie-chart", title: "Portfolio Optimization", desc: "Balance risk and reward across diverse asset classes automatically.", benefits: ["Risk Mitigation", "Capital Efficiency"] }
      ]
    },
    roi: {
      title: "Calculate Strategy ROI",
      unitLabel: "Analyses / Month",
      multiplier: 12, baseTime: 12, hourlyRate: 150, softwareCost: 15000
    },
    impact: {
      targets: { docs: 5000, acc: 98.5, saved: 75, clients: 120 },
      labels: [{suffix:"+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Reports Analyzed", s: "Across all sectors", icon: "bi-file-bar-graph", c: "#8B5CF6" },
        { l: "Forecast Accuracy", s: "Validated vs actuals", icon: "bi-bullseye", c: "#10B981" },
        { l: "Time Savings", s: "vs. manual research", icon: "bi-clock-history", c: "#6366F1" },
        { l: "Firms", s: "Using our models", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Our due diligence process used to take 3 weeks. Now we get a comprehensive market and risk analysis in hours.", n: "Michael Scott", t: "Partner, Apex Capital", i: "https://randomuser.me/api/portraits/men/44.jpg", star: 5 },
      { q: "The predictive modeling accurately foresaw the supply chain crunch, allowing us to pivot our strategy early.", n: "Sarah Connor", t: "VP Strategy, Global Corp", i: "https://randomuser.me/api/portraits/women/32.jpg", star: 5 }
    ],
    kpis: [
      { label: "Reports Read", value: "850", delta: "+15%", icon: "bi-file-text", color: "#8B5CF6", up: true },
      { label: "Accuracy", value: "98%", delta: "+1%", icon: "bi-bullseye", color: "#10B981", up: true },
      { label: "Time Saved", value: "400 hrs", delta: "This Mo", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Risk Flags", value: "12", delta: "-20%", icon: "bi-shield", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Elevate Your Strategy", subheading: "Contact us for a tailored demo of the Enterprise Strategy Agent." }
  },

  "recruitment-agent": {
    theme: { primary: "#EC4899", primaryDark: "#DB2777", primaryLight: "#F472B6" },
    hero: {
      badge: "Recruitment Agent",
      title: "Source, Screen, and Schedule at Scale",
      description: "Automate your entire talent acquisition pipeline. AI agents screen resumes, conduct initial interviews, and schedule top candidates seamlessly.",
      checklist: ["Resume Parsing", "Automated Outreach", "AI Screening Calls", "Calendar Integration"]
    },

    walkthrough: {
      title: "End Endless Screening",
      subtitle: "See how Flyhii Recruitment Agent automates sourcing and screening so your team only talks to the best.",
      items: [
        { step: "01", title: "The Problem", icon: "bi-file-earmark-x", color: "#EF4444", desc: "Recruiters spend 80% of their time reading unstructured resumes and sending scheduling emails, leaving no time for building relationships." },
        { step: "02", title: "Our Solution", icon: "bi-cpu", color: "#6366F1", desc: "Our AI agents instantly parse resumes, assess skills against the job description, and even conduct automated initial screening calls." },
        { step: "03", title: "The Result", icon: "bi-calendar-check", color: "#10B981", desc: "Qualified candidates are automatically scored and scheduled directly on your hiring manager's calendar." }
      ]
    },
    demo: {
      title: "Watch AI Extract Profiles from Resumes",
      subtitle: "Select a role below to see how our AI parses unstructured CVs and matches candidates instantly.",
      tabs: {
        swe: {
          label: "Software Engineer", icon: "bi-code-slash",
          document: {
            type: "resume",
            name: "Alex Mercer",
            contact: "San Francisco, CA • alex.mercer@email.com • github.com/alexm",
            summary: "Full-stack software engineer with 5+ years of experience building scalable microservices and dynamic user interfaces.",
            experience: [
              { title: "Senior Developer", dates: "2021 - Present", company: "TechFlow Inc.", bullets: ["Architected Node.js microservices", "Improved database query performance by 40%"] },
              { title: "Frontend Engineer", dates: "2018 - 2021", company: "WebWorks LLC", bullets: ["Built React SPA for 100k+ MAU", "Implemented responsive design system"] }
            ],
            education: { degree: "B.S. Computer Science", school: "University of California, Berkeley" },
            skills: ["JavaScript", "React", "Node.js", "PostgreSQL", "AWS"],
            fields: [
              { label: "Candidate Name", value: "Alex Mercer" },
              { label: "Role Match", value: "Full-Stack Engineer" },
              { label: "Years Exp", value: "5+ Years" },
              { label: "Key Skills", value: "React, Node.js, AWS" },
              { label: "Score", value: "94/100" }
            ]
          },
          tableHeaders: ["Candidate", "Role", "Score", "Experience", "Status", "Action"],
          tableRows: [
            ["Alex Mercer", "Software Engineer", "94", "5 Years", "Screened", "Schedule"],
            ["Jordan Lee", "Software Engineer", "88", "4 Years", "Screened", "Schedule"],
            ["Taylor Swift", "Frontend Developer", "72", "2 Years", "Rejected", "Archive"]
          ],
          chartBars: [45, 60, 55, 80, 95, 110, 85, 120, 105, 90, 75, 130],
          chartTitle: "Candidates Screened Automatically"
        },
        sales: {
          label: "Sales Executive", icon: "bi-briefcase",
          document: {
            type: "resume",
            name: "Samantha Carter",
            contact: "Austin, TX • samantha.c@email.com • linkedin.com/in/samcarter",
            summary: "Results-driven Enterprise Account Executive with a track record of exceeding $2M annual quotas.",
            experience: [
              { title: "Enterprise AE", dates: "2020 - Present", company: "CloudNet Solutions", bullets: ["Closed $2.4M in ARR in 2023", "Managed full sales cycle for Fortune 500"] },
              { title: "SDR", dates: "2018 - 2020", company: "SaaSCorp", bullets: ["Exceeded quota by 150% for 4 consecutive quarters"] }
            ],
            education: { degree: "B.A. Business Admin", school: "University of Texas" },
            skills: ["B2B Sales", "Salesforce", "Cold Calling", "Negotiation"],
            fields: [
              { label: "Candidate Name", value: "Samantha Carter" },
              { label: "Role Match", value: "Enterprise AE" },
              { label: "Quota Hit", value: "$2.4M ARR" },
              { label: "Key Skills", value: "B2B Sales, Salesforce" },
              { label: "Score", value: "98/100" }
            ]
          },
          tableHeaders: ["Candidate", "Role", "Score", "Experience", "Status", "Action"],
          tableRows: [
            ["Samantha Carter", "Enterprise AE", "98", "6 Years", "Screened", "Schedule"],
            ["Michael Scott", "Regional Manager", "65", "10 Years", "Rejected", "Archive"]
          ],
          chartBars: [20, 25, 35, 30, 45, 50, 40, 60, 55, 70, 65, 80],
          chartTitle: "Sales Candidates Screened"
        }
      }
    },

    process: {
      title: "Automated Hiring Workflow",
      steps: [
        { t: "Sourcing", d: "Scans job boards and LinkedIn for perfect matches." },
        { t: "Screening", d: "Parses resumes and ranks candidates based on requirements." },
        { t: "Engagement", d: "Conversational AI conducts initial Q&A via chat/voice." },
        { t: "Scheduling", d: "Coordinates calendars and books interviews." }
      ]
    },
    capabilities: {
      title: "Hiring Capabilities",
      items: [
        { icon: "bi-person-check", title: "Unbiased Screening", desc: "Evaluate candidates strictly on skills and experience.", benefits: ["Diversity", "Fairness"] },
        { icon: "bi-calendar-event", title: "Smart Scheduling", desc: "Eliminate back-and-forth emails for interview times.", benefits: ["Faster Hiring", "Better Candidate Experience"] }
      ]
    },
    roi: {
      title: "Calculate Recruitment ROI",
      unitLabel: "Hires / Month",
      multiplier: 12, baseTime: 20, hourlyRate: 50, softwareCost: 8000
    },
    impact: {
      targets: { docs: 50000, acc: 99, saved: 80, clients: 250 },
      labels: [{suffix:"+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Resumes Screened", s: "Automatically processed", icon: "bi-file-person", c: "#EC4899" },
        { l: "Screening Accuracy", s: "Match precision", icon: "bi-bullseye", c: "#10B981" },
        { l: "Time-to-Hire Reduced", s: "vs. traditional", icon: "bi-clock-history", c: "#6366F1" },
        { l: "Companies", s: "Scaling teams", icon: "bi-building", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "We hired 50 engineers in a month without increasing our recruiting team size.", n: "Alice Wonderland", t: "Head of Talent, TechStart", i: "https://randomuser.me/api/portraits/women/45.jpg", star: 5 }
    ],
    kpis: [
      { label: "Candidates", value: "5,000", delta: "+25%", icon: "bi-people", color: "#EC4899", up: true },
      { label: "Match Rate", value: "95%", delta: "+5%", icon: "bi-bullseye", color: "#10B981", up: true },
      { label: "Time Saved", value: "800 hrs", delta: "This Mo", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Drop-off", value: "10%", delta: "-15%", icon: "bi-graph-down", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Transform Your Hiring", subheading: "Get a demo of the Recruitment Agent." }
  },
  
  "call-center-voice-agent": {
    theme: { primary: "#3B82F6", primaryDark: "#2563EB", primaryLight: "#60A5FA" },
    hero: {
      badge: "Call Center Voice Agent",
      title: "Omnichannel Voice & Chat at Scale",
      description: "Deploy human-like conversational AI that handles customer support, sales, and troubleshooting 24/7 without hold times.",
      checklist: ["Natural Language Voice", "Multi-lingual Support", "CRM Integration", "Emotion Detection"]
    },
    process: {
      title: "Voice Interaction Workflow",
      steps: [
        { t: "Call Routing", d: "Instantly answers and greets the customer." },
        { t: "Intent Recognition", d: "Understands the exact issue using NLU." },
        { t: "Resolution", d: "Fetches data from CRM to resolve the query." },
        { t: "Handoff", d: "Transfers to human agents with full context if needed." }
      ]
    },
    capabilities: {
      title: "Voice Capabilities",
      items: [
        { icon: "bi-mic", title: "Human-like TTS", desc: "Ultra-realistic voices that sound empathetic.", benefits: ["Customer Satisfaction", "Brand Loyalty"] },
        { icon: "bi-headset", title: "Zero Wait Time", desc: "Handle infinite concurrent calls.", benefits: ["Scalability", "Cost Reduction"] }
      ]
    },
    roi: {
      title: "Calculate Support ROI",
      unitLabel: "Calls / Month",
      multiplier: 12, baseTime: 0.1, hourlyRate: 25, softwareCost: 10000
    },
    impact: {
      targets: { docs: 1000000, acc: 98, saved: 60, clients: 500 },
      labels: [{suffix:"M+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Calls Handled", s: "Globally", icon: "bi-telephone", c: "#3B82F6" },
        { l: "First Call Resolution", s: "Without human aid", icon: "bi-check-circle", c: "#10B981" },
        { l: "Cost Savings", s: "vs. human agents", icon: "bi-piggy-bank", c: "#6366F1" },
        { l: "Call Centers", s: "Powered by AI", icon: "bi-headset", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Our CSAT scores went UP after deploying the AI voice agent because customers no longer wait on hold.", n: "John Smith", t: "Director of Support, RetailMax", i: "https://randomuser.me/api/portraits/men/22.jpg", star: 5 }
    ],
    kpis: [
      { label: "Calls Handled", value: "15,000", delta: "+40%", icon: "bi-telephone", color: "#3B82F6", up: true },
      { label: "FCR", value: "92%", delta: "+8%", icon: "bi-check-circle", color: "#10B981", up: true },
      { label: "Wait Time", value: "0s", delta: "-100%", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Escalations", value: "8%", delta: "-25%", icon: "bi-person-up", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Modernize Your Support", subheading: "Contact us to hear the Voice Agent in action." }
  },

  "law-agent": {
    theme: { primary: "#4F46E5", primaryDark: "#4338CA", primaryLight: "#818CF8" },
    hero: {
      badge: "Law Agent",
      title: "Automated Legal Research & Compliance",
      description: "Draft contracts, analyze legal precedents, and ensure compliance in seconds with an AI trained on vast legal corpora.",
      checklist: ["Contract Analysis", "Precedent Search", "Redlining", "Compliance Checks"]
    },
    process: {
      title: "Legal Workflow",
      steps: [
        { t: "Document Upload", d: "Ingest briefs, contracts, and case files." },
        { t: "Analysis", d: "Identifies risks, missing clauses, and deviations." },
        { t: "Precedent Matching", d: "Finds relevant case law automatically." },
        { t: "Drafting", d: "Generates redlined documents and summaries." }
      ]
    },
    capabilities: {
      title: "Legal Capabilities",
      items: [
        { icon: "bi-file-earmark-ruled", title: "Automated Redlining", desc: "Compare contracts against standard templates.", benefits: ["Speed", "Risk Reduction"] },
        { icon: "bi-bank", title: "Case Law Research", desc: "Synthesize millions of cases into actionable arguments.", benefits: ["Comprehensive", "Accurate"] }
      ]
    },
    roi: {
      title: "Calculate Legal ROI",
      unitLabel: "Contracts / Month",
      multiplier: 12, baseTime: 4, hourlyRate: 300, softwareCost: 20000
    },
    impact: {
      targets: { docs: 50000, acc: 99.9, saved: 85, clients: 150 },
      labels: [{suffix:"+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Contracts Reviewed", s: "Flawlessly", icon: "bi-file-text", c: "#4F46E5" },
        { l: "Clause Accuracy", s: "No missed risks", icon: "bi-shield-check", c: "#10B981" },
        { l: "Billable Hours Saved", s: "On routine tasks", icon: "bi-clock", c: "#6366F1" },
        { l: "Firms", s: "Using Law Agent", icon: "bi-briefcase", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "What used to take our paralegals days is now completed with higher accuracy in minutes.", n: "Harvey Specter", t: "Senior Partner, Pearson Hardman", i: "https://randomuser.me/api/portraits/men/7.jpg", star: 5 }
    ],
    kpis: [
      { label: "Contracts", value: "320", delta: "+15%", icon: "bi-file-text", color: "#4F46E5", up: true },
      { label: "Risks Found", value: "45", delta: "+10%", icon: "bi-exclamation-triangle", color: "#10B981", up: true },
      { label: "Hours Saved", value: "1,200", delta: "This Mo", icon: "bi-clock", color: "#6366F1", up: true },
      { label: "Errors", value: "0", delta: "-100%", icon: "bi-check-circle", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Automate Legal Tasks", subheading: "Contact us to deploy the Law Agent at your firm." }
  },

  "edi-agent": {
    theme: { primary: "#0EA5E9", primaryDark: "#0284C7", primaryLight: "#38BDF8" },
    hero: {
      badge: "EDI Agent",
      title: "Seamless Electronic Data Interchange",
      description: "Modernize B2B communication. Automatically translate, map, and process X12, EDIFACT, and custom APIs without manual mapping.",
      checklist: ["Format Translation", "Automated Mapping", "Error Handling", "ERP Integration"]
    },
    process: {
      title: "EDI Processing",
      steps: [
        { t: "Receipt", d: "Receives raw EDI payloads from partners." },
        { t: "AI Mapping", d: "Intelligently maps fields to your ERP schema." },
        { t: "Validation", d: "Checks for compliance and business rules." },
        { t: "Ingestion", d: "Pushes structured data into your backend." }
      ]
    },
    capabilities: {
      title: "EDI Capabilities",
      items: [
        { icon: "bi-code-slash", title: "No-Code Mapping", desc: "AI learns mapping rules automatically.", benefits: ["Fast Onboarding", "Zero Dev Work"] },
        { icon: "bi-diagram-3", title: "Format Agnostic", desc: "Handles EDI, JSON, XML, and CSV fluidly.", benefits: ["Flexibility", "Universal Compatibility"] }
      ]
    },
    roi: {
      title: "Calculate EDI ROI",
      unitLabel: "Transactions / Month",
      multiplier: 12, baseTime: 0.2, hourlyRate: 45, softwareCost: 12000
    },
    impact: {
      targets: { docs: 5000000, acc: 99.99, saved: 95, clients: 600 },
      labels: [{suffix:"M+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Transactions", s: "Processed monthly", icon: "bi-arrow-left-right", c: "#0EA5E9" },
        { l: "Mapping Accuracy", s: "Zero data loss", icon: "bi-check2-all", c: "#10B981" },
        { l: "Mapping Time Saved", s: "vs. manual configuration", icon: "bi-stopwatch", c: "#6366F1" },
        { l: "Supply Chains", s: "Connected", icon: "bi-link", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "Onboarding a new trading partner used to take 6 weeks of IT work. Now the AI maps it in 10 minutes.", n: "David Chen", t: "VP IT, Global Logistics", i: "https://randomuser.me/api/portraits/men/55.jpg", star: 5 }
    ],
    kpis: [
      { label: "Transactions", value: "850K", delta: "+22%", icon: "bi-activity", color: "#0EA5E9", up: true },
      { label: "Errors", value: "0.01%", delta: "-90%", icon: "bi-shield-check", color: "#10B981", up: true },
      { label: "Partner Setup", value: "15 min", delta: "-98%", icon: "bi-clock-fast", color: "#6366F1", up: true },
      { label: "Downtime", value: "0s", delta: "Stable", icon: "bi-server", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Upgrade Your EDI", subheading: "Contact us to simplify partner onboarding." }
  },
  
  "aqua-agent": {
    theme: { primary: "#06B6D4", primaryDark: "#0891B2", primaryLight: "#22D3EE" },
    hero: {
      badge: "Aqua Agent",
      title: "Water & Resource Management Analytics",
      description: "Optimize water distribution, detect leaks, and forecast demand using IoT data and AI predictive modeling.",
      checklist: ["Leak Detection", "Demand Forecasting", "Quality Monitoring", "IoT Integration"]
    },
    process: {
      title: "Resource Optimization",
      steps: [
        { t: "IoT Ingestion", d: "Collects data from flow sensors and meters." },
        { t: "Anomaly Detection", d: "AI flags unusual pressure drops or usage spikes." },
        { t: "Optimization", d: "Calculates ideal routing and pressure levels." },
        { t: "Alerting", d: "Dispatches maintenance crews automatically." }
      ]
    },
    capabilities: {
      title: "Water Management Capabilities",
      items: [
        { icon: "bi-droplet", title: "Smart Leak Detection", desc: "Identify micro-leaks before they become bursts.", benefits: ["Conservation", "Cost Savings"] },
        { icon: "bi-graph-up", title: "Demand Forecasting", desc: "Predict usage based on weather and historical data.", benefits: ["Efficiency", "Sustainability"] }
      ]
    },
    roi: {
      title: "Calculate Aqua ROI",
      unitLabel: "Gallons Managed / Month",
      multiplier: 12, baseTime: 0.001, hourlyRate: 10, softwareCost: 15000
    },
    impact: {
      targets: { docs: 100, acc: 98, saved: 30, clients: 45 },
      labels: [{suffix:"B+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Gallons Optimized", s: "Saved from waste", icon: "bi-water", c: "#06B6D4" },
        { l: "Detection Accuracy", s: "For leaks", icon: "bi-search", c: "#10B981" },
        { l: "Water Saved", s: "Annually", icon: "bi-droplet-half", c: "#6366F1" },
        { l: "Municipalities", s: "Protected", icon: "bi-geo-alt", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "We reduced our non-revenue water loss by 40% in the first year of deployment.", n: "James Miller", t: "City Engineer, Metro Water", i: "https://randomuser.me/api/portraits/men/62.jpg", star: 5 }
    ],
    kpis: [
      { label: "Leaks Found", value: "142", delta: "+30%", icon: "bi-droplet", color: "#06B6D4", up: true },
      { label: "Water Saved", value: "2M Gal", delta: "+15%", icon: "bi-bucket", color: "#10B981", up: true },
      { label: "Response Time", value: "12 mins", delta: "-50%", icon: "bi-stopwatch", color: "#6366F1", up: true },
      { label: "Pipe Failures", value: "2", delta: "-80%", icon: "bi-tools", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Optimize Water Resources", subheading: "Contact us to deploy Aqua Agent." }
  },

  "trade-agent": {
    theme: { primary: "#10B981", primaryDark: "#059669", primaryLight: "#34D399" },
    hero: {
      badge: "Trade Agent",
      title: "Intelligent Trading & Market Analysis",
      description: "Execute algorithmic trades, analyze sentiment, and manage portfolio risk in real-time with latency-optimized AI.",
      checklist: ["Algorithmic Execution", "Sentiment Analysis", "Risk Management", "Arbitrage Detection"]
    },
    process: {
      title: "Trading Workflow",
      steps: [
        { t: "Market Data", d: "Ingests tick data and news feeds globally." },
        { t: "Signal Gen", d: "AI models identify profitable trading opportunities." },
        { t: "Risk Check", d: "Validates against portfolio limits and volatility." },
        { t: "Execution", d: "Routes orders to exchanges with microsecond latency." }
      ]
    },
    capabilities: {
      title: "Trading Capabilities",
      items: [
        { icon: "bi-lightning-charge", title: "HFT Execution", desc: "Capitalize on micro-inefficiencies.", benefits: ["Alpha Generation", "Speed"] },
        { icon: "bi-newspaper", title: "News Sentiment", desc: "Trade the news before the market reacts.", benefits: ["Information Edge", "Predictive Power"] }
      ]
    },
    roi: {
      title: "Calculate Trade ROI",
      unitLabel: "AUM ($M)",
      multiplier: 12, baseTime: 50, hourlyRate: 200, softwareCost: 50000
    },
    impact: {
      targets: { docs: 5, acc: 99.9, saved: 400, clients: 85 },
      labels: [{suffix:"B+"}, {suffix:"%"}, {suffix:"%"}, {suffix:""}],
      items: [
        { l: "Daily Volume", s: "Executed flawlessly", icon: "bi-currency-dollar", c: "#10B981" },
        { l: "Uptime", s: "Zero missed ticks", icon: "bi-activity", c: "#059669" },
        { l: "Alpha Generated", s: "Average outperformance", icon: "bi-graph-up-arrow", c: "#6366F1" },
        { l: "Hedge Funds", s: "Powered", icon: "bi-bank", c: "#F59E0B" }
      ]
    },
    testimonials: [
      { q: "The sentiment analysis module alone added 200bps to our macro strategy this year.", n: "Elena Rostova", t: "Quant Director, Alpha Capital", i: "https://randomuser.me/api/portraits/women/12.jpg", star: 5 }
    ],
    kpis: [
      { label: "Trades Exec", value: "1.2M", delta: "+5%", icon: "bi-lightning", color: "#10B981", up: true },
      { label: "Win Rate", value: "54.2%", delta: "+1.1%", icon: "bi-trophy", color: "#059669", up: true },
      { label: "Latency", value: "85µs", delta: "-12%", icon: "bi-stopwatch", color: "#6366F1", up: true },
      { label: "Drawdown", value: "4.1%", delta: "-2%", icon: "bi-graph-down", color: "#F59E0B", up: false }
    ],
    contact: { heading: "Generate Alpha Faster", subheading: "Contact us to integrate Trade Agent into your stack." }
  }
};
