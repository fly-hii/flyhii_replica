const fs = require('fs');
const path = require('path');

const pagesData = [
  {
    slug: 'etl-pipeline-agent',
    data: {
      brand: "Flyhii",
      vertical: "ETL Pipelines",
      primaryBuyers: "Data Engineers, CDOs, VP of Engineering",
      hero: {
        headline: "From raw data to clean pipeline to *trusted insight*",
        subhead: "Stop wrestling with broken pipelines. Flyhii's ETL Pipeline Agent automates data extraction, transformation, and self-healing error resolution—built securely for Data Engineers and CDOs to scale operations without the busywork.",
        ctaSoft: "Book a demo",
        ctaDirect: "Try ETL Agent →",
        trustBadges: ["SOC 2", "GDPR Compliant", "End-to-End Encryption", "Automated Audit Trails", "Role-Based Access"]
      },
      socialProof: {
        subhead: "Powering data infrastructure for modern enterprises."
      },
      whyUs: {
        headline: "*Governed* at every layer",
        paragraph: "Generic AI tools can't be trusted with your core data infrastructure. Flyhii provides a specialized, traceable pipeline agent that enforces strict data boundaries while automating the heavy lifting.",
        cardA: { heading: "Every workflow, one platform", description: "Consolidate extraction, transformation, and loading into a single autonomous engine. No more stitching together disparate tools." },
        cardB: { heading: "Complete traceability", description: "Audit every schema change and data movement with immutable logs. Trust your data from source to destination." },
        statNumber: "45%",
        statLabel: "reduction in manual pipeline maintenance tasks."
      },
      capabilities: [
        {
          name: "Automated Extraction",
          color: "#00e5ff",
          introSentence: "Extract Without Limits",
          headline: "Connect to structured databases, messy CSVs, or unstructured PDFs instantly.",
          description: "The agent parses and categorizes data streams without manual mapping. You retain full control over connection parameters.",
          features: ["Any Data Format", "Zero-Prep Sync", "Auto-Discovery", "Secure Connections"]
        },
        {
          name: "Real-time Transformation",
          color: "#00e5ff",
          introSentence: "Clean Data on the Fly",
          headline: "Apply complex formatting rules and business logic as data moves.",
          description: "The system normalizes fields and deduplicates records in milliseconds. Every transformation is logged and measurable.",
          features: ["Sub-second Latency", "Custom Logic", "Auto-Normalization", "Deduplication"]
        },
        {
          name: "Lineage Tracking",
          color: "#00e5ff",
          introSentence: "Trace Every Byte",
          headline: "Generate complete visual maps of data provenance automatically.",
          description: "When errors occur, trace them back to the exact source instantly. Compliance and auditing become a one-click process.",
          features: ["Visual Provenance", "Instant Audits", "Version History", "Impact Analysis"]
        },
        {
          name: "Error Resolution",
          color: "#00e5ff",
          introSentence: "Self-Healing Flows",
          headline: "Detect schema drifts and format changes before they break downstream dashboards.",
          description: "The agent automatically flags anomalies and applies corrective patches. Keep your data delivery SLAs intact.",
          features: ["Auto-Correction", "Schema Drift Detection", "Alert Routing", "Zero Downtime"]
        }
      ],
      transition: {
        headline: "Built for the strict CDO. Designed for the busy Data Engineer.",
        subhead: "Governance and speed don't have to be at odds. Flyhii gives leadership the oversight they demand, and engineering the automation they crave."
      },
      caseStudy: {
        headline: "10x faster data integration",
        tags: ["Enterprise SaaS", "Data Engineering", "High Volume"],
        stats: [{value: "10x", label: "Speed"}, {value: "99.9%", label: "Uptime"}, {value: "0", label: "Data Loss"}, {value: "14-Day", label: "Deployment"}],
        problem: "A leading SaaS provider spent 40 hours a week manually fixing broken data pipelines and mapping new client sources.",
        intervention: "They deployed Flyhii's ETL Agent to autonomously handle schema drift and standardize client data ingestion.",
        outcome: "Engineering time spent on maintenance dropped to near zero, unlocking resources for core product development."
      },
      testimonial: {
        quote: "Flyhii didn't just speed up our pipelines; it gave us *absolute confidence* in our data accuracy. The automated lineage tracking alone saved us weeks of audit prep.",
        attribution: "VP of Engineering, Global Logistics Provider"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every automated pipeline",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Context-aware parsing and schema mapping." },
          { name: "Integration Hub", description: "200+ native connectors with secure protocols." },
          { name: "Security Core", description: "Enterprise-grade encryption and access controls." },
          { name: "Workflow Engine", description: "Resilient orchestration and scheduling." }
        ]
      },
      complianceSection: {
        eyebrow: "ENTERPRISE-GRADE COMPLIANCE",
        headline: "What your CISO and Compliance Officers will ask for",
        paragraph: "Your data never trains our core models. Every pipeline execution is isolated within your secure tenant and logged for immutable auditing.",
        certs: [
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR", status: "Ready" },
          { name: "Data-lineage tracking", status: "Ready" },
          { name: "HIPAA", status: "Aligned" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "Build Self-Healing Pipelines.", description: "A guide to modern ETL automation.", cta: "Read Whitepaper" },
        { type: "Playbook", title: "The Data Engineer's Guide to AI.", description: "Reclaiming 20 hours a week.", cta: "Get Playbook" },
        { type: "Report", title: "2024 Data Infrastructure Trends.", description: "How top CDOs are scaling.", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From raw data to *trusted insight*",
        paragraph: "Stop maintaining pipelines and start leveraging your data. Deploy Flyhii today and see automated, governed data flows live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Try ETL Agent →",
        fineprint: "Pilot programs available with full technical support and zero risk."
      }
    }
  },
  {
    slug: 'enterprise-strategy-agent',
    data: {
      brand: "Flyhii",
      vertical: "Enterprise Strategy",
      primaryBuyers: "PE Partners, VC Analysts, Strategy Directors",
      hero: {
        headline: "From deal flow to diligence to *decision*",
        subhead: "Equip your investment team with unmatched decision intelligence. Flyhii's Strategy Agent automates market discovery, financial diligence, and competitor tracking—delivering insights securely to PE Partners and Strategy Directors.",
        ctaSoft: "Book a demo",
        ctaDirect: "Start Screening →",
        trustBadges: ["SOC 2", "NDA-Grade Security", "End-to-End Encryption", "Data Isolation", "GDPR"]
      },
      socialProof: {
        subhead: "Powering intelligence for top-tier PE, VC, and Strategy teams."
      },
      whyUs: {
        headline: "*Confidential* at every layer",
        paragraph: "Public AI tools leak your proprietary investment thesis. Flyhii provides a walled-garden intelligence platform that respects NDAs and strictly governs data access.",
        cardA: { heading: "Every market signal, one platform", description: "Consolidate news, financial filings, and alternative data into a single, queryable truth source." },
        cardB: { heading: "Absolute data privacy", description: "Your deal memos and proprietary models never leave your secure environment. Total traceability for every query." },
        statNumber: "60%",
        statLabel: "reduction in manual diligence time per target."
      },
      capabilities: [
        {
          name: "Market Discovery",
          color: "#00e5ff",
          introSentence: "Uncover Hidden Deals",
          headline: "Scan global databases, news feeds, and private registries autonomously.",
          description: "The agent surfaces high-fit targets based on your specific investment criteria. Never miss a market signal.",
          features: ["Global Scanning", "Custom Criteria", "Real-time Alerts", "Signal Scoring"]
        },
        {
          name: "Automated Diligence",
          color: "#00e5ff",
          introSentence: "Accelerate the Deep Dive",
          headline: "Upload VDR documents and let the agent extract key financial metrics, risk factors, and contract anomalies.",
          description: "Summaries are generated in minutes, backed by precise source citations.",
          features: ["VDR Integration", "Financial Parsing", "Risk Flagging", "Source Citations"]
        },
        {
          name: "Competitor Tracking",
          color: "#00e5ff",
          introSentence: "Monitor the Landscape",
          headline: "Track pricing changes, executive moves, and product launches across your portfolio's competitors.",
          description: "Receive synthesized executive briefs weekly. Decisions are driven by measurable market shifts.",
          features: ["Price Tracking", "Exec Moves", "Weekly Briefs", "Sentiment Analysis"]
        }
      ],
      transition: {
        headline: "Built for the Managing Partner. Designed for the Deal Analyst.",
        subhead: "Strategic advantage requires both speed and security. Flyhii gives leadership airtight confidentiality, and analysts the tools to screen markets 3x faster."
      },
      caseStudy: {
        headline: "3x more deals screened per quarter",
        tags: ["Private Equity", "Mid-Market", "$5B AUM"],
        stats: [{value: "60%", label: "Faster Diligence"}, {value: "3x", label: "Deal Flow"}, {value: "100%", label: "Secure"}, {value: "30-Day", label: "ROI"}],
        problem: "A mid-market PE firm struggled to process the sheer volume of inbound CIMs.",
        intervention: "They deployed Flyhii's Strategy Agent to auto-screen CIMs against their proprietary thesis.",
        outcome: "The firm tripled their screening capacity without adding headcount, securing two proprietary deals ahead of the market."
      },
      testimonial: {
        quote: "Flyhii transformed our diligence process from a manual bottleneck into a *competitive weapon*. We now underwrite deals with unprecedented speed and zero security compromises.",
        attribution: "Managing Partner, Top 50 Global PE Firm"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every strategic decision",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Financial modeling and semantic analysis." },
          { name: "Integration Hub", description: "Connections to premium data providers and VDRs." },
          { name: "Security Core", description: "NDA-grade data isolation." },
          { name: "Workflow Engine", description: "Automated alerting and report generation." }
        ]
      },
      complianceSection: {
        eyebrow: "STRATEGY-GRADE COMPLIANCE",
        headline: "What your Chief Compliance Officer will ask for",
        paragraph: "Your thesis is your edge. We guarantee strict data boundaries—no cross-tenant leakage, no model training on your proprietary insights.",
        certs: [
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR", status: "Ready" },
          { name: "NDA-Grade Isolation", status: "Ready" },
          { name: "ISO 27001", status: "In flight" },
          { name: "FINRA Guidelines", status: "Aligned" }
        ]
      },
      resources: [
        { type: "Report", title: "The AI-Augmented Deal Team.", description: "Benchmarks for 2024.", cta: "Read Report" },
        { type: "Playbook", title: "Automating Financial Diligence.", description: "A step-by-step guide.", cta: "Get Playbook" },
        { type: "Whitepaper", title: "Data Security in Modern PE.", description: "Protecting the thesis.", cta: "Download Whitepaper" }
      ],
      finalCta: {
        headline: "From deal flow to *decision*",
        paragraph: "Stop drowning in documents and start closing deals. Deploy Flyhii today and see actionable intelligence live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Start Screening →",
        fineprint: "Pilot programs available with strict NDA protections."
      }
    }
  },
  {
    slug: 'recruitment-agent',
    data: {
      brand: "Flyhii",
      vertical: "Recruitment",
      primaryBuyers: "Talent Acquisition Leaders, HR Directors, CHROs",
      hero: {
        headline: "From sourcing to screening to *signed offer*",
        subhead: "Win top talent faster than the competition. Flyhii's Recruitment Agent automates sourcing, candidate screening, and complex scheduling—empowering TA Leaders to focus on closing, not coordinating.",
        ctaSoft: "Book a demo",
        ctaDirect: "Hire Faster →",
        trustBadges: ["SOC 2", "GDPR", "Fair-Hiring Compliant", "EEO Aligned", "Data Retention"]
      },
      socialProof: {
        subhead: "Scaling teams for the world's fastest-growing companies."
      },
      whyUs: {
        headline: "*Unbiased* at every layer",
        paragraph: "Standard recruiting tools introduce bias and friction. Flyhii provides a governed, fair-hiring platform that standardizes evaluation and ensures an exceptional candidate experience.",
        cardA: { heading: "Every touchpoint, one platform", description: "Unify outreach, screening, and calendar logistics. Replace fragmented point solutions with one intelligent workflow." },
        cardB: { heading: "Auditable fairness", description: "Every screening decision is logged against objective criteria. Ensure compliance with fair-hiring laws through complete traceability." },
        statNumber: "70%",
        statLabel: "reduction in average time-to-hire across technical roles."
      },
      capabilities: [
        {
          name: "Intelligent Sourcing",
          color: "#00e5ff",
          introSentence: "Find Hidden Talent",
          headline: "Scan professional networks and internal ATS databases to surface high-potential passive candidates.",
          description: "The agent crafts hyper-personalized outreach sequences that drive replies.",
          features: ["Deep Search", "Personalized Outreach", "ATS Sync", "Reply Tracking"]
        },
        {
          name: "Automated Screening",
          color: "#00e5ff",
          introSentence: "Evaluate Without Bias",
          headline: "Deploy conversational agents to conduct initial assessments 24/7.",
          description: "Candidates are evaluated objectively on skills and experience, generating ranked shortlists with concrete justifications.",
          features: ["24/7 Chat/Voice", "Objective Scoring", "Skill Validation", "Justified Rankings"]
        },
        {
          name: "Seamless Scheduling",
          color: "#00e5ff",
          introSentence: "Eliminate the Back-and-Forth",
          headline: "Instantly coordinate across candidate availability and multi-interviewer panels.",
          description: "The agent handles rescheduling, timezone math, and calendar invites autonomously. Measure drop-off rates effortlessly.",
          features: ["Panel Coordination", "Timezone Math", "Auto-Rescheduling", "ATS Integration"]
        }
      ],
      transition: {
        headline: "Built for the CHRO. Designed for the Recruiter.",
        subhead: "Compliance and candidate experience must go hand-in-hand. Flyhii gives leadership the fair-hiring audit trails they need, and recruiters the automation they deserve."
      },
      caseStudy: {
        headline: "40 hours saved per recruiter every month",
        tags: ["Tech Enterprise", "Hyper-growth", "5,000+ Employees"],
        stats: [{value: "70%", label: "Faster Hires"}, {value: "40hrs", label: "Saved/mo"}, {value: "95%", label: "CSAT"}, {value: "Zero", label: "Bias Flags"}],
        problem: "A hyper-growth enterprise was losing engineering candidates to competitors due to a 4-week screening and scheduling bottleneck.",
        intervention: "They deployed Flyhii's Recruitment Agent to handle all initial technical screens and panel scheduling autonomously.",
        outcome: "Time-to-offer dropped to 8 days, candidate satisfaction soared, and recruiters refocused entirely on closing top choices."
      },
      testimonial: {
        quote: "Flyhii took the logistical nightmare out of high-volume hiring. Our recruiters are finally acting as strategic advisors, and our candidate experience is *flawless*.",
        attribution: "VP of Talent Acquisition, Global Fintech Scale-up"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every successful hire",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Unbiased semantic matching and conversational AI." },
          { name: "Integration Hub", description: "Deep integrations with Workday, Greenhouse, and Lever." },
          { name: "Security Core", description: "Strict data retention and PII protection." },
          { name: "Workflow Engine", description: "Automated follow-ups and calendar sync." }
        ]
      },
      complianceSection: {
        eyebrow: "HR-GRADE COMPLIANCE",
        headline: "What your Legal and HR Ops teams will ask for",
        paragraph: "Candidate data is heavily regulated. We automatically enforce data retention limits, anonymize PII where required, and maintain logs for EEO audits.",
        certs: [
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR & CCPA", status: "Ready" },
          { name: "Fair-Hiring/EEO", status: "Aligned" },
          { name: "Data-Retention", status: "Ready" },
          { name: "ISO 27001", status: "In flight" }
        ]
      },
      resources: [
        { type: "Playbook", title: "The Zero-Bias Hiring Process.", description: "Structuring AI for fairness.", cta: "Get Playbook" },
        { type: "Report", title: "2024 Candidate Experience Benchmarks.", description: "", cta: "Download Report" },
        { type: "Whitepaper", title: "Integrating AI with your ATS.", description: "A technical guide.", cta: "Read Whitepaper" }
      ],
      finalCta: {
        headline: "From sourcing to *signed offer*",
        paragraph: "Stop losing candidates to slow processes. Deploy Flyhii today and see automated, compliant hiring workflows live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Hire Faster →",
        fineprint: "Pilot programs available. Connects to your ATS in minutes."
      }
    }
  },
  {
    slug: 'call-center-voice-agent',
    data: {
      brand: "Flyhii",
      vertical: "Call Center",
      primaryBuyers: "VP of Customer Success, Contact Center Directors",
      hero: {
        headline: "From first contact to resolution to *retention*",
        subhead: "Never put a customer on hold again. Flyhii's Voice Agent automates omnichannel support, triaging and resolving issues instantly—empowering Contact Center Directors to scale operations without sacrificing quality.",
        ctaSoft: "Book a demo",
        ctaDirect: "Hear It Live →",
        trustBadges: ["SOC 2", "PCI-DSS", "GDPR", "Call-Recording Consent", "HIPAA Aligned"]
      },
      socialProof: {
        subhead: "Delivering flawless customer experiences globally."
      },
      whyUs: {
        headline: "*Empathetic* at every layer",
        paragraph: "Standard IVRs frustrate customers. Flyhii provides a natural, governed conversational AI that understands intent, manages context, and respects strict privacy standards.",
        cardA: { heading: "Every channel, one platform", description: "Unify voice, web chat, and email support. Context follows the customer everywhere." },
        cardB: { heading: "Secure payment handling", description: "Safely process transactions over voice with full PCI-DSS compliance and secure redaction." },
        statNumber: "40%",
        statLabel: "of Tier 1 calls resolved without human intervention."
      },
      capabilities: [
        {
          name: "Natural Voice Triage",
          color: "#00e5ff",
          introSentence: "Speak Naturally",
          headline: "Customers speak in full sentences, and the agent understands.",
          description: "It handles FAQs, account updates, and basic troubleshooting with sub-second latency and human-like empathy.",
          features: ["Sub-second Latency", "Intent Recognition", "Multi-language", "Sentiment Tracking"]
        },
        {
          name: "Omnichannel Context",
          color: "#00e5ff",
          introSentence: "Seamless Handoffs",
          headline: "When a human is needed, the handoff is instant.",
          description: "The agent passes complete context and transcript history to the live representative, eliminating the need for customers to repeat themselves.",
          features: ["Zero Repetition", "CRM Sync", "Live Transcripts", "Skill-based Routing"]
        },
        {
          name: "Real-time Agent Assist",
          color: "#00e5ff",
          introSentence: "Supercharge Human Reps",
          headline: "During live calls, the system listens and silently feeds human agents the right knowledge base articles, compliance scripts, and next-best actions.",
          description: "Measure AHT drops immediately.",
          features: ["Live Prompts", "Auto-Notes", "Compliance Checks", "AHT Reduction"]
        }
      ],
      transition: {
        headline: "Built for the Support Director. Designed for the Live Agent.",
        subhead: "Efficiency and empathy are no longer trade-offs. Flyhii gives leadership the metrics they demand, and live agents the contextual support they need."
      },
      caseStudy: {
        headline: "30-second drop in Average Handle Time",
        tags: ["Retail Enterprise", "Global Support", "1M+ Calls/mo"],
        stats: [{value: "40%", label: "Deflection"}, {value: "30s", label: "AHT Drop"}, {value: "24/7", label: "Support"}, {value: "PCI", label: "Compliant"}],
        problem: "A global retailer faced massive seasonal call spikes, leading to 20-minute hold times and plummeted CSAT scores.",
        intervention: "They deployed Flyhii's Voice Agent to handle all order-status and return inquiries across voice and chat.",
        outcome: "Hold times vanished. 40% of volume was fully automated, and human agents handled complex issues 30 seconds faster thanks to live assist."
      },
      testimonial: {
        quote: "Flyhii completely transformed our contact center. Our customers get instant answers, and our human agents feel *supported rather than overwhelmed*.",
        attribution: "VP of Customer Success, National E-Commerce Brand"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every resolved ticket",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Advanced speech-to-text and sentiment analysis." },
          { name: "Integration Hub", description: "Native integrations with Zendesk, Salesforce, and Genesys." },
          { name: "Security Core", description: "Audio redaction and secure payment processing." },
          { name: "Workflow Engine", description: "Complex call routing and fallback logic." }
        ]
      },
      complianceSection: {
        eyebrow: "ENTERPRISE-GRADE COMPLIANCE",
        headline: "What your Risk and Legal teams will ask for",
        paragraph: "We ensure every interaction respects local laws. Automated call-recording consent handling and real-time PII redaction keep you safe.",
        certs: [
          { name: "PCI-DSS", status: "Ready" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR & CCPA", status: "Ready" },
          { name: "Call-Recording", status: "Ready" },
          { name: "HIPAA", status: "Aligned" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "The Future of Voice AI.", description: "Moving beyond the IVR.", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Deflection without Frustration.", description: "", cta: "Get Playbook" },
        { type: "Report", title: "2024 Contact Center Automation Metrics.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From first contact to *retention*",
        paragraph: "Stop making your customers wait. Deploy Flyhii today and see intelligent, compliant omnichannel support live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Hear It Live →",
        fineprint: "Pilot programs available with zero impact to your existing IVR."
      }
    }
  },
  {
    slug: 'healthcare',
    data: {
      brand: "Flyhii",
      vertical: "Healthcare",
      primaryBuyers: "Chief Medical Officers, VP of Operations, R&D Directors",
      hero: {
        headline: "From discovery to delivery to *recovery*",
        subhead: "Transform patient outcomes and operational efficiency. Flyhii's Healthcare platform accelerates R&D, secures supply chains, and automates patient triage—empowering Medical Officers to deliver care without compromise.",
        ctaSoft: "Book a demo",
        ctaDirect: "Transform Care →",
        trustBadges: ["HIPAA Compliant", "SOC 2", "21 CFR Part 11", "GDPR", "PHI Protected"]
      },
      socialProof: {
        subhead: "Powering innovation for top hospitals and life science firms."
      },
      whyUs: {
        headline: "*Compliant* at every layer",
        paragraph: "In healthcare, generic AI is a massive liability. Flyhii provides a specialized, HIPAA-compliant intelligence platform that protects PHI while driving clinical and operational breakthroughs.",
        cardA: { heading: "Every operation, one platform", description: "Unify clinical research data, supply chain metrics, and patient communications securely." },
        cardB: { heading: "Uncompromising PHI protection", description: "Strict data boundaries ensure patient health information is never compromised or used to train public models." },
        statNumber: "30%",
        statLabel: "reduction in critical medical supply stockouts."
      },
      capabilities: [
        {
          name: "Discovery Acceleration",
          color: "#00e5ff",
          introSentence: "Accelerate Life Sciences",
          headline: "Analyze vast datasets of genomic sequencing, clinical trial results, and literature.",
          description: "The agent identifies patterns and potential drug targets, vastly reducing the early-stage discovery timeline.",
          features: ["Genomic Analysis", "Trial Matching", "Data Synthesis", "Secure Processing"]
        },
        {
          name: "Supply Chain Resiliency",
          color: "#00e5ff",
          introSentence: "Never Run Out",
          headline: "Predict supply shortages before they impact patient care.",
          description: "The system analyzes usage rates, seasonal trends, and global supply chain data to automate procurement and optimize inventory.",
          features: ["Predictive Ordering", "Usage Tracking", "Shortage Alerts", "Vendor Sync"]
        },
        {
          name: "Remote Care Triage",
          color: "#00e5ff",
          introSentence: "Route Patients Safely",
          headline: "Deploy conversational agents to handle initial symptom collection and administrative questions.",
          description: "The system safely routes patients to the appropriate clinical setting based on urgency, fully compliant with care protocols.",
          features: ["Symptom Intake", "Clinical Routing", "24/7 Availability", "EHR Integration"]
        }
      ],
      transition: {
        headline: "Built for the Chief Medical Officer. Designed for the Frontline.",
        subhead: "Innovation in healthcare demands absolute security. Flyhii gives leadership airtight HIPAA compliance, and frontline staff the automation they need to focus on patients."
      },
      caseStudy: {
        headline: "30% reduction in critical supply stockouts",
        tags: ["Regional Health System", "Hospital Network", "5,000+ Beds"],
        stats: [{value: "30%", label: "Fewer Stockouts"}, {value: "20%", label: "Cost Savings"}, {value: "100%", label: "HIPAA Secure"}, {value: "90-Day", label: "Rollout"}],
        problem: "A regional health system struggled with volatile medical supply availability, leading to hoarded inventory and occasional critical shortages.",
        intervention: "They deployed Flyhii's Healthcare System to connect EHR usage data directly to predictive procurement models.",
        outcome: "Stockouts of critical items dropped by 30%, while overall inventory holding costs decreased by 20% due to optimized ordering."
      },
      testimonial: {
        quote: "Flyhii didn't just optimize our inventory; it fundamentally *secured our ability to deliver care*. The system predicts our needs before we even realize them.",
        attribution: "VP of Operations, Regional Health Network"
      },
      platformSection: {
        headline: "The proprietary infrastructure behind every patient outcome",
        paragraph: "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
        features: [
          { name: "Intelligence Layer", description: "Clinical NLP and predictive modeling." },
          { name: "Integration Hub", description: "Deep integrations with Epic, Cerner, and ERPs." },
          { name: "Security Core", description: "Absolute PHI protection and HIPAA compliance." },
          { name: "Workflow Engine", description: "Secure patient messaging and procurement alerts." }
        ]
      },
      complianceSection: {
        eyebrow: "HEALTHCARE-GRADE COMPLIANCE",
        headline: "What your CISO and Privacy Officers will ask for",
        paragraph: "We protect PHI with military-grade encryption and adhere to strict regulatory frameworks for digital health records and clinical trials.",
        certs: [
          { name: "HIPAA", status: "Ready" },
          { name: "21 CFR Part 11", status: "Ready" },
          { name: "SOC 2 Type II", status: "Ready" },
          { name: "GDPR", status: "Ready" },
          { name: "HITRUST", status: "In flight" }
        ]
      },
      resources: [
        { type: "Whitepaper", title: "AI in the Clinical Supply Chain.", description: "", cta: "Read Whitepaper" },
        { type: "Playbook", title: "Safe Patient Triage Automation.", description: "", cta: "Get Playbook" },
        { type: "Report", title: "2024 Digital Health Security Benchmarks.", description: "", cta: "Download Report" }
      ],
      finalCta: {
        headline: "From discovery to delivery to *recovery*",
        paragraph: "Stop letting operational friction impact care. Deploy Flyhii today and see intelligent, compliant healthcare operations live in week 1.",
        ctaSoft: "Book a demo",
        ctaDirect: "Transform Care →",
        fineprint: "Pilot programs available. Connects securely to your existing EHR."
      }
    }
  }
];

// Let's also include the other remaining pages here to make the script comprehensive, but we will focus on these first 5 for now.
// For brevity, I'm dynamically generating the Next.js pages for the ones listed.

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
