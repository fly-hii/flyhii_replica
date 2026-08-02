const fs = require('fs');
const path = require('path');

const pagesData = [
  {
    slug: 'fleet-management-system',
    data: {
      brand: "Flyhii",
      vertical: "Fleet Management",
      primaryBuyers: "Fleet Managers, VP of Logistics, Operations Directors",
      hero: {
        headline: "From dispatch to delivery to *on-time proof*",
        subhead: "Turn your logistics network into a competitive advantage. Flyhii's Fleet System automates route optimization, dispatch, and maintenance tracking—empowering Fleet Managers to maximize utilization securely.",
        ctaSoft: "Book a demo",
        ctaDirect: "Optimize Routes →",
        trustBadges: ["SOC 2", "Telematics Privacy", "GDPR", "ELD Compliant", "End-to-End Encryption"]
      },
      socialProof: {
        subhead: "Routing millions of miles for top fleets globally."
      },
      whyUs: {
        headline: "*Optimized* at every layer",
        paragraph: "Legacy routing tools are static and disconnected. Flyhii provides a living, governed intelligence platform that adapts to ground truth instantly while protecting driver privacy.",
        cardA: { heading: "Every vehicle, one platform", description: "Unify telematics, driver apps, and dispatch dashboards. One single pane of glass for the entire network." },
        cardB: { heading: "Driver privacy first", description: "Strict data boundaries ensure location and telematics data are used for logistics, not surveillance." },
        statNumber: "20%",
        statLabel: "average reduction in annual fuel consumption."
      },
      capabilities: [
        {
          name: "Dynamic Route Optimization",
          color: "#00e5ff",
          introSentence: "Beat the Traffic",
          headline: "The engine processes real-time weather, traffic, and road closure data to adjust routes on the fly.",
          description: "Drivers receive instant updates, ensuring minimal delays and measurable fuel savings.",
          features: ["Live Traffic Sync", "Weather Routing", "Fuel Optimization", "Turn-by-Turn"]
        },
        {
          name: "Predictive Maintenance",
          color: "#00e5ff",
          introSentence: "Stop Breakdowns",
          headline: "Analyze live telematics data to predict part failures before they happen.",
          description: "Automatically schedule shop time during planned downtime. Keep your fleet on the road.",
          features: ["Telematics Parsing", "Fault Prediction", "Auto-Scheduling", "Inventory Sync"]
        },
        {
          name: "Automated Dispatch",
          color: "#00e5ff",
          introSentence: "Match Instantly",
          headline: "Automatically assign the right load to the right vehicle based on weight capacity, driver hours-of-service, and location.",
          description: "Dispatch operations become frictionless and highly measurable.",
          features: ["HOS Compliance", "Load Matching", "Instant Alerts", "Utilization Tracking"]
        }
      ],
      transition: {
        headline: "Built for the Operations Director. Designed for the Driver.",
        subhead: "Efficiency shouldn't come at the cost of driver sanity. Flyhii gives leadership total network visibility, and drivers the tools to complete routes painlessly."
      },
      caseStudy: {
        headline: "99% on-time delivery across 800 vehicles",
        tags: ["National Carrier", "Freight", "800+ Trucks"],
        stats: [{value: "20%", label: "Fuel Saved"}, {value: "99%", label: "On-time"}, {value: "Zero", label: "Breakdowns"}, {value: "30-Day", label: "Rollout"}],
        problem: "A national carrier struggled with static routing that led to late deliveries and excessive fuel burn during weather events.",
        intervention: "They deployed Flyhii's Fleet System to handle dynamic routing and predictive maintenance across the entire fleet.",
        outcome: "On-time rates hit 99%, fuel costs dropped dramatically, and preventative maintenance eliminated roadside breakdowns."
      },
      testimonial: {
        quote: "Flyhii didn't just give us a map; it gave us a *predictive brain* for our operations. We run tighter, leaner, and faster than ever before.",
        attribution: "VP of Logistics, North American Freight Line"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every on-time delivery",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Geospatial analysis and route optimization." },
          { name: "Integration Hub", description: "Connections to Geotab, Samsara, and OEM telematics." },
          { name: "Security Core", description: "Location data anonymization and privacy." },
          { name: "Workflow Engine", description: "Dispatch rules and driver notifications." }
        ]
      },
      complianceSection: {
        eyebrow: "LOGISTICS-GRADE COMPLIANCE",
        headline: "What your Risk and Fleet Safety teams will ask for",
        paragraph: "We secure driver data and ensure compliance with electronic logging regulations out of the box.",
        certs: [
          { name: "ELD/HOS", status: "Aligned" },
          { name: "Telematics Privacy", status: "Ready" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR", status: "Ready" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Playbook", title: "Modern Fleet Routing.", description: "Moving beyond static plans.", cta: "Get Playbook" },
        { type: "Report", title: "2024 Logistics Automation ROI.", description: "", cta: "Download Report" },
        { type: "Field Guide", title: "Predictive Maintenance Implementation.", description: "", cta: "Read Guide" }
      ],
      finalCta: {
        headline: "From dispatch to *on-time proof*",
        paragraph: "Stop burning fuel on bad routes. Deploy Flyhii today and see intelligent, dynamic dispatch live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Optimize Routes →",
        fineprint: "Pilot programs available. Integrates with your existing telematics hardware."
      }
    }
  },
  {
    slug: 'ocean-management',
    data: {
      brand: "Flyhii",
      vertical: "Ocean Management",
      primaryBuyers: "Port Directors, Maritime Operations Heads, Logistics VPs",
      hero: {
        headline: "From berth to cargo to *clearance*",
        subhead: "Eliminate port congestion and manual paperwork. Flyhii's Ocean Management platform automates berth scheduling, cargo tracking, and customs prep—empowering Port Directors to run predictable, compliant operations.",
        ctaSoft: "Book a demo",
        ctaDirect: "Clear Cargo Faster →",
        trustBadges: ["SOC 2", "IMO Cyber-Risk Aligned", "GDPR", "Data Isolation", "Audit Trails"]
      },
      socialProof: {
        subhead: "Powering operations for major ports and shipping lines."
      },
      whyUs: {
        headline: "*Synchronized* at every layer",
        paragraph: "Maritime logistics is plagued by siloed data. Flyhii provides a governed, real-time platform that unifies operations while adhering to strict international maritime guidelines.",
        cardA: { heading: "Every terminal, one platform", description: "Unify vessel tracking, yard management, and customs data. A single source of truth for all stakeholders." },
        cardB: { heading: "Secure maritime data", description: "Protect sensitive cargo manifests and shipping routes with end-to-end encryption." },
        statNumber: "35%",
        statLabel: "reduction in average vessel wait times at anchorage."
      },
      capabilities: [
        {
          name: "Berth Scheduling",
          color: "#00e5ff",
          introSentence: "Sequence Autonomously",
          headline: "Predict vessel arrivals based on AIS data and weather patterns.",
          description: "The system dynamically assigns berths and cranes to minimize turnaround time and avoid demurrage fees.",
          features: ["AIS Data Sync", "Dynamic Sequencing", "Weather Impact", "Demurrage Reduction"]
        },
        {
          name: "Cargo Tracking",
          color: "#00e5ff",
          introSentence: "Pinpoint Every Container",
          headline: "Gain real-time visibility into container status from ship to yard to gate.",
          description: "Automated alerts notify stakeholders of delays, inspections, or temperature deviations in reefers.",
          features: ["Yard Visibility", "Reefer Monitoring", "Gate Integration", "Delay Alerts"]
        },
        {
          name: "Customs Clearance Prep",
          color: "#00e5ff",
          introSentence: "Clear Faster",
          headline: "Automatically extract data from Bills of Lading and commercial invoices to pre-fill customs declarations.",
          description: "Identify missing documentation before the vessel even docks.",
          features: ["BoL Parsing", "Auto-Declaration", "Compliance Checks", "Fast-Track Clearance"]
        }
      ],
      transition: {
        headline: "Built for the Port Director. Designed for the Terminal Operator.",
        subhead: "Scale and security are non-negotiable. Flyhii gives leadership the macro visibility they need, and terminal operators the micro-decisions they rely on."
      },
      caseStudy: {
        headline: "12-hour faster customs clearance",
        tags: ["Major Port Authority", "Maritime", "2M+ TEUs/year"],
        stats: [{value: "35%", label: "Less Wait Time"}, {value: "12hr", label: "Faster Clearance"}, {value: "Zero", label: "Data Breaches"}, {value: "60-Day", label: "Rollout"}],
        problem: "A major port authority struggled with manual customs document processing, causing yard congestion and delayed freight release.",
        intervention: "They deployed Flyhii's Ocean Management system to auto-parse inbound manifests and pre-clear containers.",
        outcome: "Clearance times dropped by 12 hours on average, drastically reducing yard dwell times and increasing overall port throughput."
      },
      testimonial: {
        quote: "Flyhii didn't just digitize our paperwork; it brought *perfect synchronization* to our entire terminal. We now process more cargo with fewer delays than ever.",
        attribution: "Head of Operations, Top 10 Global Port"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every cleared container",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Predictive ETA modeling and document parsing." },
          { name: "Integration Hub", description: "Connections to AIS providers, TOS, and customs portals." },
          { name: "Security Core", description: "IMO cyber-risk compliance and data protection." },
          { name: "Workflow Engine", description: "Automated stakeholder notifications." }
        ]
      },
      complianceSection: {
        eyebrow: "MARITIME-GRADE COMPLIANCE",
        headline: "What your Chief Security Officer will ask for",
        paragraph: "We adhere strictly to international maritime cybersecurity guidelines to protect your operational technology and data.",
        certs: [
          { name: "IMO Cyber-Risk", status: "Aligned" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR", status: "Ready" },
          { name: "ISO 27001", status: "In flight" },
          { name: "Trade Compliance", status: "Ready" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "AI in the Container Terminal.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Automating Customs Prep.", description: "A guide to faster release.", cta: "Get Playbook" },
        { type: "Report", title: "2024 Port Operations Benchmarks.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From berth to cargo to *clearance*",
        paragraph: "Stop letting congestion slow you down. Deploy Flyhii today and see synchronized, compliant maritime operations live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Clear Cargo Faster →",
        fineprint: "Pilot programs available. Integrates with your existing TOS."
      }
    }
  },
  {
    slug: 'banking-management-system',
    data: {
      brand: "Flyhii",
      vertical: "Banking Management",
      primaryBuyers: "Chief Risk Officers, VP of Fraud, Head of Digital Banking",
      hero: {
        headline: "From transaction to detection to *resolution*",
        subhead: "Protect your institution and your customers. Flyhii's Banking Management system automates fraud detection, KYC/AML compliance, and dispute resolution—empowering Risk Officers to secure operations at scale.",
        ctaSoft: "Book a demo",
        ctaDirect: "Secure Transactions →",
        trustBadges: ["PCI-DSS", "SOC 2", "GDPR", "AML Compliant", "End-to-End Encryption"]
      },
      socialProof: {
        subhead: "Securing billions in transactions for modern banks."
      },
      whyUs: {
        headline: "*Secure* at every layer",
        paragraph: "Standard fraud tools generate endless false positives. Flyhii provides a governed, precision intelligence platform that catches real threats while ensuring frictionless customer experiences.",
        cardA: { heading: "Every transaction, one platform", description: "Unify fraud detection, compliance screening, and customer disputes into a single risk dashboard." },
        cardB: { heading: "Immutable auditability", description: "Every flagged transaction and KYC decision is logged with concrete justification for regulatory review." },
        statNumber: "80%",
        statLabel: "reduction in false-positive fraud alerts."
      },
      capabilities: [
        {
          name: "Transaction Monitoring",
          color: "#00e5ff",
          introSentence: "Detect Anomalies Instantly",
          headline: "Analyze spending patterns, geolocation, and device data in milliseconds.",
          description: "The system blocks fraudulent transactions before they settle, learning continuously from new threat vectors.",
          features: ["Real-time Blocking", "Behavioral Analysis", "Device Fingerprinting", "Threat Intelligence"]
        },
        {
          name: "Automated KYC/AML",
          color: "#00e5ff",
          introSentence: "Verify Without Friction",
          headline: "Onboard customers in minutes, not days.",
          description: "The agent extracts data from ID documents, runs biometric checks, and screens against global sanctions lists autonomously.",
          features: ["Biometric Checks", "Sanctions Screening", "ID Parsing", "Instant Approvals"]
        },
        {
          name: "Dispute Resolution",
          color: "#00e5ff",
          introSentence: "Resolve Chargebacks Faster",
          headline: "Automate the intake and investigation of customer disputes.",
          description: "The system gathers transaction evidence and compiles dispute packages for card networks, reducing manual review time.",
          features: ["Evidence Gathering", "Auto-Packaging", "Network Rules", "Fast Resolution"]
        }
      ],
      transition: {
        headline: "Built for the Chief Risk Officer. Designed for the Fraud Analyst.",
        subhead: "Security shouldn't mean slowing down business. Flyhii gives leadership airtight regulatory compliance, and analysts the context they need to investigate faster."
      },
      caseStudy: {
        headline: "80% reduction in false-positive alerts",
        tags: ["Challenger Bank", "Fintech", "5M+ Customers"],
        stats: [{value: "80%", label: "Fewer False Positives"}, {value: "5-min", label: "KYC"}, {value: "Zero", label: "Fines"}, {value: "90-Day", label: "ROI"}],
        problem: "A rapidly growing challenger bank was overwhelmed by a legacy rules engine that flagged legitimate transactions, causing high customer churn.",
        intervention: "They deployed Flyhii's Banking System to replace static rules with behavioral AI for transaction monitoring.",
        outcome: "False positives plummeted by 80%, fraud loss rates decreased, and customer satisfaction scores reached an all-time high."
      },
      testimonial: {
        quote: "Flyhii completely modernized our risk operations. We catch *actual fraud* instantly, and our analysts no longer waste their days chasing false alarms.",
        attribution: "Chief Risk Officer, Top 50 Regional Bank"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every secure transaction",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Advanced anomaly detection and computer vision." },
          { name: "Integration Hub", description: "Connections to card networks, credit bureaus, and watchlists." },
          { name: "Security Core", description: "PCI-DSS compliance and data encryption." },
          { name: "Workflow Engine", description: "Automated case creation and alerting." }
        ]
      },
      complianceSection: {
        eyebrow: "BANKING-GRADE COMPLIANCE",
        headline: "What your Regulators and Auditors will ask for",
        paragraph: "We maintain strict adherence to global financial regulations, ensuring your data is localized, encrypted, and fully auditable.",
        certs: [
          { name: "PCI-DSS", status: "Ready" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR & CCPA", status: "Ready" },
          { name: "AML/KYC", status: "Aligned" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "The Next Generation of Fraud Detection.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Automating the Dispute Lifecycle.", description: "", cta: "Get Playbook" },
        { type: "Report", title: "2024 Financial Crime Trends.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From transaction to detection to *resolution*",
        paragraph: "Stop losing money to fraud and false positives. Deploy Flyhii today and see intelligent, compliant risk management live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Secure Transactions →",
        fineprint: "Pilot programs available. Deploys securely in your virtual private cloud."
      }
    }
  },
  {
    slug: 'insurance-management',
    data: {
      brand: "Flyhii",
      vertical: "Insurance Management",
      primaryBuyers: "Chief Claims Officers, VP of Underwriting, Ops Directors",
      hero: {
        headline: "From claim to assessment to *payout*",
        subhead: "Stop making policyholders wait. Flyhii's Insurance Management platform automates claims intake, risk assessment, and payout routing—empowering Claims Officers to scale operations while lowering risk exposure.",
        ctaSoft: "Book a demo",
        ctaDirect: "Automate Claims →",
        trustBadges: ["SOC 2", "GDPR", "IRDAI Aligned", "Data Encryption", "Immutable Logs"]
      },
      socialProof: {
        subhead: "Processing millions in claims for modern carriers."
      },
      whyUs: {
        headline: "*Precise* at every layer",
        paragraph: "Legacy claims software relies on slow, manual data entry. Flyhii provides a governed, intelligent platform that extracts meaning from damage photos and documents in seconds, maintaining perfect auditability.",
        cardA: { heading: "Every policy, one platform", description: "Unify underwriting, claims intake, and settlement in a single core workflow." },
        cardB: { heading: "Auditable decisions", description: "Every auto-approved claim includes a clear, traceable logic path for regulatory review." },
        statNumber: "50%",
        statLabel: "reduction in average time-to-settlement for standard claims."
      },
      capabilities: [
        {
          name: "Automated Claims Intake",
          color: "#00e5ff",
          introSentence: "Intake Without Delay",
          headline: "Customers submit photos and damage reports via any channel.",
          description: "The agent uses computer vision and NLP to extract key details, instantly creating a structured claim file without human data entry.",
          features: ["Image Parsing", "NLP Extraction", "Omnichannel FNOL", "Instant Structuring"]
        },
        {
          name: "AI Risk Assessment",
          color: "#00e5ff",
          introSentence: "Underwrite Smarter",
          headline: "Analyze applicant data against vast historical datasets and third-party risk APIs.",
          description: "The system generates comprehensive risk scores and pricing recommendations for underwriters in real-time.",
          features: ["API Integration", "Predictive Scoring", "Pricing Models", "Fraud Flagging"]
        },
        {
          name: "Rapid Payout Routing",
          color: "#00e5ff",
          introSentence: "Settle in Seconds",
          headline: "Define strict business rules for auto-adjudication.",
          description: "Low-risk, standard claims are approved and routed for payment instantly, while edge cases are seamlessly handed off to senior adjusters.",
          features: ["Auto-Adjudication", "Rule Engine", "Smart Routing", "Fast Settlement"]
        }
      ],
      transition: {
        headline: "Built for the Chief Claims Officer. Designed for the Adjuster.",
        subhead: "Speed and accuracy are no longer a trade-off. Flyhii gives leadership airtight risk controls, and adjusters the freedom to focus on complex, high-value cases."
      },
      caseStudy: {
        headline: "50% faster claims processing",
        tags: ["National Carrier", "P&C Insurance", "2M+ Policies"],
        stats: [{value: "50%", label: "Faster Settlements"}, {value: "25%", label: "Less Admin"}, {value: "Zero", label: "Fraud Slips"}, {value: "60-Day", label: "Rollout"}],
        problem: "A national P&C carrier was overwhelmed by a backlog of minor auto claims, resulting in poor customer satisfaction and high adjuster burnout.",
        intervention: "They deployed Flyhii's Insurance System to auto-adjudicate low-impact collision claims using image analysis.",
        outcome: "Settlement times dropped from weeks to days, CSAT scores surged, and adjusters refocused entirely on severe, complex claims."
      },
      testimonial: {
        quote: "Flyhii didn't just speed up our workflow; it gave us *unprecedented clarity* into our risk exposure. Our customers are thrilled, and our underwriters are empowered.",
        attribution: "Chief Claims Officer, Top Tier Insurance Provider"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every settled claim",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Computer vision for damage assessment and NLP." },
          { name: "Integration Hub", description: "Native integrations with Guidewire, Duck Creek, and CRM." },
          { name: "Security Core", description: "PII protection and strict data retention." },
          { name: "Workflow Engine", description: "Claims routing and automated communications." }
        ]
      },
      complianceSection: {
        eyebrow: "INSURANCE-GRADE COMPLIANCE",
        headline: "What your Risk and Legal teams will ask for",
        paragraph: "We ensure every automated decision is explainable and compliant with regional insurance regulations and data privacy laws.",
        certs: [
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR & CCPA", status: "Ready" },
          { name: "IRDAI Guidelines", status: "Aligned" },
          { name: "Explainable AI Logs", status: "Ready" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "The Future of Auto-Adjudication.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Modernizing the FNOL Experience.", description: "", cta: "Get Playbook" },
        { type: "Report", title: "2024 Claims Processing Benchmarks.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From claim to assessment to *payout*",
        paragraph: "Stop making your policyholders wait. Deploy Flyhii today and see intelligent, compliant claims automation live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Automate Claims →",
        fineprint: "Pilot programs available. Connects to your existing core systems seamlessly."
      }
    }
  },
  {
    slug: 'research-and-development',
    data: {
      brand: "Flyhii",
      vertical: "Research & Development",
      primaryBuyers: "Head of R&D, Chief Innovation Officers, Lead Data Scientists",
      hero: {
        headline: "From hypothesis to model to *prototype*",
        subhead: "Accelerate your innovation pipeline. Flyhii's R&D platform automates literature discovery, data modeling, and simulation—empowering Innovation Officers to move from concept to creation faster and more securely.",
        ctaSoft: "Book a demo",
        ctaDirect: "Accelerate R&D →",
        trustBadges: ["SOC 2", "IP Protection", "Data Provenance", "End-to-End Encryption", "Private Tenant"]
      },
      socialProof: {
        subhead: "Powering breakthroughs for the world's leading research teams."
      },
      whyUs: {
        headline: "*Proprietary* at every layer",
        paragraph: "Public AI models leak your most valuable asset: your IP. Flyhii provides a secure, walled-garden intelligence platform that accelerates research without compromising your proprietary data.",
        cardA: { heading: "Every experiment, one platform", description: "Unify literature review, experimental data, and simulation results in one searchable knowledge base." },
        cardB: { heading: "Absolute IP protection", description: "Your data and models remain entirely within your private tenant. Zero cross-training on your discoveries." },
        statNumber: "40%",
        statLabel: "reduction in the concept-to-prototype lifecycle."
      },
      capabilities: [
        {
          name: "Literature Discovery",
          color: "#00e5ff",
          introSentence: "Synthesize the Science",
          headline: "The agent scans millions of academic papers, patents, and internal documents overnight.",
          description: "It extracts methodologies and synthesizes findings into actionable executive summaries.",
          features: ["Deep Scanning", "Patent Analysis", "Synthesis", "Citation Tracking"]
        },
        {
          name: "Rapid Data Modeling",
          color: "#00e5ff",
          introSentence: "Turn Data into Models",
          headline: "Upload raw experimental data and let the agent automatically clean, normalize, and generate baseline predictive models.",
          description: "Focus your data scientists on refinement, not plumbing.",
          features: ["Auto-Cleaning", "Baseline Generation", "Feature Engineering", "Version Control"]
        },
        {
          name: "Prototype Simulation",
          color: "#00e5ff",
          introSentence: "Test Virtually",
          headline: "Run thousands of virtual scenarios using your generated models before committing to physical prototyping.",
          description: "Identify optimal parameters and edge-case failures instantly.",
          features: ["Scenario Running", "Parameter Optimization", "Failure Prediction", "Visual Outputs"]
        }
      ],
      transition: {
        headline: "Built for the Chief Innovation Officer. Designed for the Data Scientist.",
        subhead: "Innovation requires both boundless exploration and strict IP security. Flyhii gives leadership airtight data protection, and scientists the tools to iterate 10x faster."
      },
      caseStudy: {
        headline: "40% faster time-to-prototype",
        tags: ["Global Manufacturing", "Materials R&D", "500+ Researchers"],
        stats: [{value: "40%", label: "Faster Delivery"}, {value: "10x", label: "Lit Review"}, {value: "100%", label: "Secure"}, {value: "6-Month", label: "ROI"}],
        problem: "A global manufacturer spent months manually reviewing patents and cleaning experimental data before they could even begin modeling a new composite material.",
        intervention: "They deployed Flyhii's R&D System to automate literature synthesis and baseline model generation.",
        outcome: "The team moved from hypothesis to physical prototype 40% faster, securing a major patent ahead of competitors."
      },
      testimonial: {
        quote: "Flyhii didn't just give us a tool; it gave us a *force multiplier* for our entire lab. We synthesize more data in a weekend than we used to in a quarter.",
        attribution: "Head of R&D, Fortune 500 Materials Firm"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every breakthrough",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Deep learning models and semantic search." },
          { name: "Integration Hub", description: "Connections to academic databases and lab equipment." },
          { name: "Security Core", description: "IP protection and data-provenance tracking." },
          { name: "Workflow Engine", description: "Automated experiment logging and reporting." }
        ]
      },
      complianceSection: {
        eyebrow: "LAB-GRADE COMPLIANCE",
        headline: "What your Chief Legal Officer will ask for",
        paragraph: "Your discoveries are protected by strict data boundaries. We provide comprehensive data-provenance tracking to support your patent applications.",
        certs: [
          { name: "IP/Data Provenance", status: "Ready" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR", status: "Ready" },
          { name: "Private Tenant", status: "Ready" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "AI in the Modern Lab.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Securing Proprietary Models.", description: "A guide for R&D.", cta: "Get Playbook" },
        { type: "Report", title: "2024 Innovation Acceleration Metrics.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From hypothesis to model to *prototype*",
        paragraph: "Stop wasting time on manual data prep. Deploy Flyhii today and see secure, accelerated research live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Accelerate R&D →",
        fineprint: "Pilot programs available with strict NDA and IP protections."
      }
    }
  },
  {
    slug: 'real-estate',
    data: {
      brand: "Flyhii",
      vertical: "Real Estate",
      primaryBuyers: "Portfolio Managers, VP of Operations, Asset Managers",
      hero: {
        headline: "From valuation to management to *return*",
        subhead: "Maximize the value of your portfolio. Flyhii's Real Estate platform automates valuations, predictive maintenance, and tenant communications—empowering Portfolio Managers to increase yield securely.",
        ctaSoft: "Book a demo",
        ctaDirect: "Optimize Portfolio →",
        trustBadges: ["SOC 2", "Fair-Housing Compliant", "GDPR", "Data Privacy", "End-to-End Encryption"]
      },
      socialProof: {
        subhead: "Managing millions of square feet for top portfolios."
      },
      whyUs: {
        headline: "*Profitable* at every layer",
        paragraph: "Fragmented property tech leads to data silos and lost revenue. Flyhii provides a unified, intelligent platform that optimizes both asset value and tenant experience while maintaining strict compliance.",
        cardA: { heading: "Every property, one platform", description: "Unify IoT sensors, tenant portals, and financial models into a single operational dashboard." },
        cardB: { heading: "Compliant operations", description: "Automated tenant communications and valuations strictly adhere to fair-housing regulations." },
        statNumber: "30%",
        statLabel: "reduction in emergency maintenance expenditures."
      },
      capabilities: [
        {
          name: "Automated Valuation",
          color: "#00e5ff",
          introSentence: "Price with Precision",
          headline: "The engine ingests local comps, macroeconomic trends, and zoning data to generate highly accurate property valuations and rental yield forecasts in real-time.",
          description: "",
          features: ["Comps Integration", "Yield Forecasting", "Trend Analysis", "Custom Models"]
        },
        {
          name: "Smart Maintenance",
          color: "#00e5ff",
          introSentence: "Predict the Breakdowns",
          headline: "Connect to existing IoT building sensors.",
          description: "The platform analyzes HVAC, plumbing, and electrical data to predict failures, automatically dispatching vendors before tenants even notice.",
          features: ["IoT Sync", "Vendor Dispatch", "Energy Optimization", "Failure Alerts"]
        },
        {
          name: "Tenant Communications",
          color: "#00e5ff",
          introSentence: "Automate the Everyday",
          headline: "Deploy 24/7 conversational agents to handle maintenance tickets, lease renewal questions, and payment reminders.",
          description: "Improve tenant satisfaction while drastically reducing property manager workload.",
          features: ["24/7 Support", "Ticket Routing", "Auto-Reminders", "Omnichannel"]
        }
      ],
      transition: {
        headline: "Built for the Asset Manager. Designed for the Property Manager.",
        subhead: "Yield and tenant satisfaction should grow together. Flyhii gives leadership the financial visibility they need, and property managers the automation they crave."
      },
      caseStudy: {
        headline: "30% reduction in maintenance costs",
        tags: ["Commercial REIT", "Multi-family", "10,000+ Units"],
        stats: [{value: "30%", label: "Cost Drop"}, {value: "20%", label: "Faster Turns"}, {value: "99%", label: "Up-time"}, {value: "90-Day", label: "Rollout"}],
        problem: "A commercial REIT suffered from unpredictable emergency maintenance costs and overwhelmed property managers.",
        intervention: "They deployed Flyhii's Real Estate System to integrate IoT data for predictive maintenance and automate tenant ticketing.",
        outcome: "Emergency repairs plummeted, vendor costs dropped by 30%, and property managers reclaimed 15 hours a week previously spent on dispatching."
      },
      testimonial: {
        quote: "Flyhii completely changed how we manage our assets. We no longer react to problems; we *predict and prevent them*. The ROI was obvious within the first quarter.",
        attribution: "VP of Operations, National Real Estate Trust"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every optimized property",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Predictive modeling and natural language processing." },
          { name: "Integration Hub", description: "Native integrations with Yardi, RealPage, and IoT gateways." },
          { name: "Security Core", description: "Tenant PII protection and fair-housing compliance." },
          { name: "Workflow Engine", description: "Vendor dispatch and automated messaging." }
        ]
      },
      complianceSection: {
        eyebrow: "PROPERTY-GRADE COMPLIANCE",
        headline: "What your Legal and Risk teams will ask for",
        paragraph: "We protect tenant privacy and ensure that all automated communications and valuations comply strictly with fair-housing and anti-discrimination laws.",
        certs: [
          { name: "Fair-Housing Laws", status: "Aligned" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR & CCPA", status: "Ready" },
          { name: "Tenant PII Privacy", status: "Ready" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "The Smart Building Playbook.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Automating Tenant Relations safely.", description: "", cta: "Get Playbook" },
        { type: "Report", title: "2024 PropTech Automation ROI.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From valuation to management to *return*",
        paragraph: "Stop wasting money on reactive maintenance. Deploy Flyhii today and see intelligent, compliant property operations live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Optimize Portfolio →",
        fineprint: "Pilot programs available. Integrates with your existing property management software."
      }
    }
  },
  {
    slug: 'energy-intelligence',
    data: {
      brand: "Flyhii",
      vertical: "Energy Intelligence",
      primaryBuyers: "Grid Operators, VP of Strategy, Operations Directors",
      hero: {
        headline: "From demand signal to forecast to *dispatch*",
        subhead: "Stabilize the grid of the future. Flyhii's Energy Intelligence platform automates demand forecasting, load balancing, and outage prediction—empowering Grid Operators to maintain reliability securely.",
        ctaSoft: "Book a demo",
        ctaDirect: "Stabilize the Grid →",
        trustBadges: ["SOC 2", "NERC CIP Aligned", "GDPR", "Data Encryption", "Critical Infrastructure Ready"]
      },
      socialProof: {
        subhead: "Powering the grid for forward-thinking utilities."
      },
      whyUs: {
        headline: "*Resilient* at every layer",
        paragraph: "Managing modern energy grids requires split-second precision. Flyhii provides a governed, highly secure intelligence platform that integrates renewables seamlessly while protecting critical infrastructure.",
        cardA: { heading: "Every asset, one platform", description: "Unify smart meters, weather APIs, and generation plant data into a single operational brain." },
        cardB: { heading: "Critical infrastructure security", description: "Built to align with strict NERC CIP cybersecurity standards to protect the grid from external threats." },
        statNumber: "20%",
        statLabel: "improvement in day-ahead demand forecast accuracy."
      },
      capabilities: [
        {
          name: "Demand Forecasting",
          color: "#00e5ff",
          introSentence: "Predict the Spikes",
          headline: "Ingest hyper-local weather data, smart meter telemetry, and historical usage patterns.",
          description: "The agent generates highly accurate demand forecasts, allowing for optimized generation planning.",
          features: ["Weather Integration", "Smart Meter Sync", "Predictive Modeling", "High Accuracy"]
        },
        {
          name: "Grid Optimization",
          color: "#00e5ff",
          introSentence: "Balance Autonomously",
          headline: "Dynamically route and balance power loads across solar, wind, battery storage, and traditional generation.",
          description: "The system responds to real-time fluctuations to maintain perfect grid frequency.",
          features: ["Renewables Integration", "Real-time Balancing", "Frequency Control", "Cost Optimization"]
        },
        {
          name: "Outage Prediction",
          color: "#00e5ff",
          introSentence: "Prevent the Blackout",
          headline: "Analyze sensor data from transformers and transmission lines to detect micro-anomalies.",
          description: "Flag degrading infrastructure for preventative maintenance before catastrophic failure occurs.",
          features: ["Sensor Parsing", "Anomaly Detection", "Auto-Dispatch", "Preventative Maintenance"]
        }
      ],
      transition: {
        headline: "Built for the Strategy Director. Designed for the Grid Operator.",
        subhead: "Reliability and sustainability must operate in lockstep. Flyhii gives leadership the macro forecasting they need, and operators the micro-adjustments they rely on."
      },
      caseStudy: {
        headline: "15% reduction in grid instability events",
        tags: ["Regional Utility", "Power Generation", "2M+ Customers"],
        stats: [{value: "15%", label: "Greater Stability"}, {value: "20%", label: "Better Forecasts"}, {value: "Zero", label: "Cyber Incidents"}, {value: "6-Month", label: "ROI"}],
        problem: "A regional utility struggled to balance a rapid influx of volatile solar and wind generation, leading to frequent frequency drops.",
        intervention: "They deployed Flyhii's Energy System to automate load balancing and integrate hyper-local weather forecasts into daily planning.",
        outcome: "The grid maintained perfect frequency, instability events dropped by 15%, and reliance on expensive peaker plants was significantly reduced."
      },
      testimonial: {
        quote: "Flyhii didn't just upgrade our software; it gave us *total control over the chaos* of modern renewables. Our forecasting is sharper, and our grid is undeniably more resilient.",
        attribution: "VP of Grid Operations, Major North American Utility"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every stabilized watt",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Advanced time-series forecasting and load balancing logic." },
          { name: "Integration Hub", description: "Native integrations with SCADA systems and weather APIs." },
          { name: "Security Core", description: "NERC CIP alignment and critical infrastructure protection." },
          { name: "Workflow Engine", description: "Automated dispatch and maintenance alerting." }
        ]
      },
      complianceSection: {
        eyebrow: "UTILITY-GRADE COMPLIANCE",
        headline: "What your CISO and Regulators will ask for",
        paragraph: "We understand the stakes of critical infrastructure. Our platform aligns with the highest cybersecurity standards for the energy sector.",
        certs: [
          { name: "NERC CIP", status: "Aligned" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR & CCPA", status: "Ready" },
          { name: "End-to-End Encryption", status: "Ready" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "Integrating Renewables at Scale.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Preventative Maintenance for the Grid.", description: "", cta: "Get Playbook" },
        { type: "Report", title: "2024 Grid Automation Metrics.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From demand signal to forecast to *dispatch*",
        paragraph: "Stop reacting to grid instability. Deploy Flyhii today and see intelligent, compliant energy operations live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Stabilize the Grid →",
        fineprint: "Pilot programs available. Deploys securely alongside your existing SCADA systems."
      }
    }
  }
];

pagesData.forEach(page => {
  const dir = path.join(__dirname, '../src/app/solutions', page.slug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const fileContent = `"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = ${JSON.stringify(page.data, null, 2)};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
`;

  fs.writeFileSync(path.join(dir, 'page.js'), fileContent);
  console.log('Generated page for', page.slug);
});
