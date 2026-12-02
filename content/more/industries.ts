import type { IndustryDetail } from "@/content/more/types";

export const industriesCatalog: IndustryDetail[] = [
  {
    slug: "hospitality",
    href: "/more/industries/hospitality",
    name: "Hospitality",
    seo: {
      title: "Hospitality Software, Guest Booking & Property Operations",
      description:
        "Direct booking portals, PMS/channel API bridges, housekeeping dispatch tools, and multilingual guest request triage for hospitality operators.",
    },
    hero: {
      headline: "Hospitality Technology for Smoother Guest & Back-of-House Operations",
      subheading:
        "Connect reservation desks, housekeeping turnarounds, direct web bookings, and vendor procurement portals without manual front-desk re-keying.",
    },
    challenges: [
      {
        title: "OTA Commission Dependency & Inventory Lag",
        detail: "Slow room-type and seasonal rate syncs across direct portals and external OTAs lead to manual spreadsheet overrides.",
      },
      {
        title: "Slow Housekeeping-to-Front-Desk Handoffs",
        detail: "Radio chatter and paper checklists leave rooms marked pending even after maintenance or inspection clears.",
      },
      {
        title: "High Routine Pre-Arrival Guest Questions",
        detail: "Front desks repeatedly answer parking, airport pickup, early check-in, and banquet inquiries across email and WhatsApp.",
      },
    ],
    ourSolutions: [
      {
        title: "Fast Direct Booking & Corporate Event Portals",
        detail: "SEO-strong mobile booking flows built cleanly alongside clear cancellation rules and group block inquiries.",
      },
      {
        title: "Operational Status & Maintenance Dispatch App",
        detail: "Live mobile room-turnaround queues linking housekeeping checklists directly with engineering repair tickets.",
      },
      {
        title: "Grounded Guest Desk Triage Assistants",
        detail: "Answer policy and property amenity questions accurately while escalating special requests promptly to duty managers.",
      },
    ],
    relevantProducts: [
      {
        title: "Call Center Voice Agent",
        description: "Handle reservation inquiries, dining slot confirmations, and front-desk escalation cleanly.",
        href: "/solutions/call-center-voice-agent",
      },
      {
        title: "Product Development",
        description: "Custom booking portals and guest self-service mobile experiences.",
        href: "/services/product-development",
      },
    ],
    process: [
      {
        step: "01",
        title: "PMS & Channel Audit",
        detail: "Inspect property management system APIs, payment gateways, and reservation edge cases.",
      },
      {
        step: "02",
        title: "Direct Booking & Desk Build",
        detail: "Ship responsive web reservation UI and internal staff dispatch queues iteratively.",
      },
      {
        step: "03",
        title: "Off-Peak Cutover & Staff Training",
        detail: "Run parallel booking verification before promoting live property traffic.",
      },
    ],
    faqs: [
      {
        question: "Can custom direct booking portals sync with existing hotel PMS software?",
        answer:
          "Yes—we build webhook and REST middleware linking direct website inventory checks cleanly with your existing PMS or channel manager APIs.",
      },
    ],
  },
  {
    slug: "transportation",
    href: "/more/industries/transportation",
    name: "Transportation",
    seo: {
      title: "Transportation & Freight Dispatch Software Engineering",
      description:
        "Consignment tracking, carrier EDI bridges, driver trip capture, and yard dwell visibility for freight and passenger transport operators.",
    },
    hero: {
      headline: "Transportation Software Connecting Yards, Carriers & Dispatchers",
      subheading:
        "Bring booking requests, GPS corridor alerts, e-way bill checks, and proof-of-delivery reconciliation into one reliable operations platform.",
    },
    challenges: [
      {
        title: "Phone-Heavy Dispatch & Missing Delay Context",
        detail: "Coordinators call drivers repeatedly just to learn whether dock congestion or breakdown caused an overdue milestone.",
      },
      {
        title: "Disconnected Carrier Documents & EDI",
        detail: "Shipping instructions, weighbridge slips, and freight invoices arrive across PDFs, WhatsApp scans, and EDI feeds.",
      },
      {
        title: "Manual Lane Profitability Tracking",
        detail: "Matching toll, detention, and diesel spend back to contracted corridor trips takes weeks after delivery.",
      },
    ],
    ourSolutions: [
      {
        title: "Unified Dispatch & Exception Console",
        detail: "Surfaces overdue leg milestones, dwell breaches, and unverified POD scans into sorted action queues.",
      },
      {
        title: "Automated Consignment & Document Matching",
        detail: "Cross-checks dispatch manifests against weighbridge slips and freight bills before customer invoicing.",
      },
      {
        title: "Offline Driver Check-In Mobile Clients",
        detail: "Kotlin Android companion workflows buffering trip checkpoints cleanly across highway cellular gaps.",
      },
    ],
    relevantProducts: [
      {
        title: "Fleet Management",
        description: "Telematics, maintenance reminders, and corridor dwell exception queues.",
        href: "/solutions/fleet-management",
      },
      {
        title: "EDI Agent",
        description: "Automated X12/EDIFACT load tendering and status validation.",
        href: "/solutions/edi-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Corridor & Document Mapping",
        detail: "Trace current booking, yard gate-in, POD upload, and freight billing delays.",
      },
      {
        step: "02",
        title: "Telemetry & Middleware Setup",
        detail: "Connect existing vehicle GPS feeds and ERP billing systems safely.",
      },
      {
        step: "03",
        title: "Corridor Pilot & Rollout",
        detail: "Deploy first across one high-volume lane before onboarding wider fleet hubs.",
      },
    ],
    faqs: [
      {
        question: "How is Transportation different from broader Fleet Management?",
        answer:
          "Our Transportation engagements encompass multi-modal brokerage portals, shipper booking flows, terminal yard scheduling, and carrier billing alongside GPS vehicle tracking.",
      },
    ],
  },
  {
    slug: "agriculture",
    href: "/more/industries/agriculture",
    name: "Agriculture",
    seo: {
      title: "AgriTech Platforms, Field Telemetry & Procurement Software",
      description:
        "Crop procurement ledgers, water/soil sensor dashboards, cold-storage monitoring, and rural offline-first apps built by Flyhii Solutions.",
    },
    hero: {
      headline: "AgriTech & Aquaculture Systems Built for Field Conditions",
      subheading:
        "Support contract farming procurement, pond/irrigation telemetry, cold-chain storage logs, and agronomy field visits even in intermittent network belts.",
    },
    challenges: [
      {
        title: "Low-Connectivity Field Inspection Data",
        detail: "Agronomists and collection-center clerks capture moisture checks and farmer lot weights in rural zones with unreliable 4G.",
      },
      {
        title: "Delayed Quality & Water Telemetry Visibility",
        detail: "Pond aerator failures, silo humidity spikes, or cold-storage trips go unnoticed until produce quality degrades.",
      },
      {
        title: "Slow Procurement Reconciliation",
        detail: "Matching mandi/collection weigh-ins against input advances and farmer payouts consumes manual ledger hours.",
      },
    ],
    ourSolutions: [
      {
        title: "Offline-Capable Field Collection Apps",
        detail: "Queue lot grading, geo-tagged farm visits, and digital receipts reliably for deferred server sync.",
      },
      {
        title: "Irrigation & Aquaculture Telemetry Dashboards",
        detail: "Continuous monitoring of dissolved oxygen, temperature, pump status, and storage thresholds.",
      },
      {
        title: "Procurement & Quality Traceability Portals",
        detail: "Clean batch lineage connecting farm harvest lots cleanly to processing and buyer dispatch records.",
      },
    ],
    relevantProducts: [
      {
        title: "Aqua Agent",
        description: "Continuous water quality monitoring and technician checklists for aquaculture.",
        href: "/solutions/aqua-agent",
      },
      {
        title: "ETL Pipeline Agent",
        description: "Reconciling collection-center weighing and lab assay files cleanly.",
        href: "/solutions/etl-pipeline-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Field Workflow Shadowing",
        detail: "Design around real handset constraints, regional language clarity, and connectivity gaps.",
      },
      {
        step: "02",
        title: "Telemetry & Sync Core",
        detail: "Stand up offline client stores and cloud time-series alerting rules.",
      },
      {
        step: "03",
        title: "Collection Center Pilot",
        detail: "Validate barcode/lot sync accuracy across live harvest intake windows.",
      },
    ],
    faqs: [
      {
        question: "Do field staff need continuous mobile internet to record lot intake?",
        answer:
          "No—offline SQLite/Room storage persists receipts locally with unique UUIDs and synchronizes automatically once signal resumes.",
      },
    ],
  },
  {
    slug: "banking",
    href: "/more/industries/banking",
    name: "Banking",
    seo: {
      title: "Banking Software Engineering & Internal Operations Portals",
      description:
        "Modernizing onboarding desks, maker-checker dashboards, and auditable policy lookup tools for banking teams.",
    },
    hero: {
      headline: "Banking Operations Engineering With Explicit Audit Governance",
      subheading:
        "Streamline customer onboarding queues, internal circular search, and reconciliation workflows with deterministic checks and private cloud deployment.",
    },
    challenges: [
      {
        title: "Brittle Legacy Interfaces Around Core Ledgers",
        detail: "Relationship managers bounce across aging internal screens and email PDFs to complete basic onboarding verification.",
      },
      {
        title: "High Re-Work on Incomplete Applications",
        detail: "Credit queues stall days later because missing annexures or entity mismatches weren't flagged at document intake.",
      },
      {
        title: "Strict Governance Without Unverified Claims",
        detail: "IT teams need clear VPC isolation, RBAC enforcement, and immutable audit traces rather than black-box AI widgets.",
      },
    ],
    ourSolutions: [
      {
        title: "Maker-Checker Onboarding Workbenches",
        detail: "Clean dual-approval portals synchronizing cleanly via API adapters with core banking platforms.",
      },
      {
        title: "Intake Completeness Pre-Screening",
        detail: "Automated format, expiry, and cross-form consistency flags ahead of underwriter queues.",
      },
      {
        title: "Cited Internal Circular Retrieval",
        detail: "Help branch and operations teams verify official policy memos quickly inside tenant firewalls.",
      },
    ],
    relevantProducts: [
      {
        title: "Banking Solution Deep Dive",
        description: "Inspect our interactive SME onboarding pre-screen demo and security practices.",
        href: "/solutions/banking",
      },
      {
        title: "Enterprise Services",
        description: "API gateways and phased modernization for legacy core platforms.",
        href: "/services/enterprise-solutions",
      },
    ],
    process: [
      {
        step: "01",
        title: "Security & Boundary Architecture",
        detail: "Align deployment topology, KMS keys, and RBAC rules with internal Infosec leads.",
      },
      {
        step: "02",
        title: "Sandbox Integration Build",
        detail: "Verify validation rules strictly against anonymized synthetic datasets first.",
      },
      {
        step: "03",
        title: "Audited Internal Pilot",
        detail: "Deploy behind corporate SSO/VPN for bounded operational team sign-off.",
      },
    ],
    faqs: [
      {
        question: "How is banking data kept separated during development and deployment?",
        answer:
          "We build strictly using anonymized synthetic payloads in development, targeting your dedicated VPC, key vault, and corporate identity provider in production.",
      },
    ],
  },
  {
    slug: "finance",
    href: "/more/industries/finance",
    name: "Finance",
    seo: {
      title: "Financial Services, Treasury & FP&A Data Engineering",
      description:
        "Automated ledger reconciliation, multi-currency ETL pipelines, expense audit queues, and board KPI reporting for finance teams.",
    },
    hero: {
      headline: "Financial Operations & FP&A Data Engineering",
      subheading:
        "Replace brittle month-end CSV joins with typed ingestion pipelines, automated exception flags, and audit-ready management dashboards.",
    },
    challenges: [
      {
        title: "Manual Month-End Close Spreadsheets",
        detail: "Finance controllers lose days reconciling gateway payouts, ERP journals, and multi-entity bank dumps manually.",
      },
      {
        title: "Conflicting Departmental KPI Formulas",
        detail: "Sales CRM reports and accounting ledgers disagree over recognized revenue and deferred invoices.",
      },
      {
        title: "Slow Accounts Payable Exception Triage",
        detail: "Matching vendor invoices against purchase orders and GST/tax rules slows vendor settlements.",
      },
    ],
    ourSolutions: [
      {
        title: "Automated Three-Way AP Reconciliation",
        detail: "Deterministic PO, GRN, and invoice line matching highlighting exact price or tax discrepancies cleanly.",
      },
      {
        title: "Governed Financial Data Marts",
        detail: "Clean SQL closing tables powering consistent Power BI and executive variance briefings.",
      },
      {
        title: "Contract & Billing Compliance Checks",
        detail: "Surfacing non-standard payment terms, auto-renewal traps, and discount caps cleanly.",
      },
    ],
    relevantProducts: [
      {
        title: "ETL Pipeline Agent",
        description: "Validate bank, gateway, and ERP ingestion files cleanly before closing books.",
        href: "/solutions/etl-pipeline-agent",
      },
      {
        title: "Enterprise Strategy Agent",
        description: "Cited executive variance summaries anchored strictly in closed reporting views.",
        href: "/solutions/enterprise-strategy-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Ledger & Close Bottleneck Audit",
        detail: "Identify highest-friction manual joins and reconciliation mismatches.",
      },
      {
        step: "02",
        title: "Deterministic Matching Rules",
        detail: "Build idempotent SQL/Python matching scripts with transparent discrepancy queues.",
      },
      {
        step: "03",
        title: "Parallel Close Verification",
        detail: "Validate outputs side-by-side against manual close packets across one cycle.",
      },
    ],
    faqs: [
      {
        question: "Do AI tools ever modify accounting journal numbers automatically?",
        answer:
          "Never—arithmetic reconciliation uses strictly deterministic rules, while controllers review and approve every proposed journal adjustment.",
      },
    ],
  },
  {
    slug: "insurance",
    href: "/more/industries/insurance",
    name: "Insurance",
    seo: {
      title: "Insurance Platforms, Policy Portals & Claims Workbenches",
      description:
        "Streamline broker submission intake, FNOL sorting, policy wording lookup, and policyholder portals without compromising adjuster control.",
    },
    hero: {
      headline: "Insurance Platforms for Claims Clarity & Broker Velocity",
      subheading:
        "Standardize messy submission spreadsheets, index endorsement sub-limits, and help adjusters open every file ready for informed review.",
    },
    challenges: [
      {
        title: "Inconsistent Broker Submission Packets",
        detail: "Commercial property and casualty submissions arrive in varied Excel risk schedules that underwriters must re-format manually.",
      },
      {
        title: "Adjuster Time Lost Sorting Attachments",
        detail: "Claim adjusters spend valuable hours renaming invoices, survey photos, and police abstracts inside legacy claim folders.",
      },
      {
        title: "Opaque Claimant Status Loops",
        detail: "Policyholders call repeatedly asking which missing repair receipts hold up claim progression.",
      },
    ],
    ourSolutions: [
      {
        title: "Underwriting Schedule Normalization",
        detail: "Automated schema mapping of diverse broker asset schedules into standardized underwriting workbooks.",
      },
      {
        title: "Adjuster Dossier Preparation",
        detail: "Groups FNOL attachments, verifies policy date bounds, and surfaces deductible endorsement clauses automatically.",
      },
      {
        title: "Guided Policyholder & Broker Portals",
        detail: "Clear responsive status portals displaying remaining required upload items cleanly.",
      },
    ],
    relevantProducts: [
      {
        title: "Insurance Solution Deep Dive",
        description: "Explore our interactive FNOL arithmetic and document completeness sample.",
        href: "/solutions/insurance",
      },
      {
        title: "Law Agent",
        description: "Analyze complex reinsurance treaties and vendor endorsements efficiently.",
        href: "/solutions/law-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Line-of-Business Mapping",
        detail: "Define claim types, required evidence checklists, and arithmetic audit rules.",
      },
      {
        step: "02",
        title: "Workbench & Portal Build",
        detail: "Integrate extraction pipelines directly alongside policy administration APIs.",
      },
      {
        step: "03",
        title: "Adjuster UAT Calibration",
        detail: "Tune confidence flags and document classes collaboratively with claims leads.",
      },
    ],
    faqs: [
      {
        question: "Can we pilot this on one claim line such as motor before expanding?",
        answer:
          "Yes—most insurers start with a narrow single-line workflow such as motor FNOL or commercial property intake before rolling out more lines.",
      },
    ],
  },
  {
    slug: "real-estate",
    href: "/more/industries/real-estate",
    name: "Real Estate",
    seo: {
      title: "Real Estate Portals, Lease Abstraction & Property Ops",
      description:
        "Modern buyer/tenant portals, commercial lease deadline indexing, facility ticketing, and broker CRM synchronization.",
    },
    hero: {
      headline: "Real Estate Technology Spanning Launches, Leases & Facilities",
      subheading:
        "Unite unit inventory visibility, verified inquiry routing, multi-page lease abstracting, and tenant maintenance workflows cleanly.",
    },
    challenges: [
      {
        title: "Lease Renewal & Escalation Blind Spots",
        detail: "Rent escalation triggers and option-to-renew notice cutoffs sit locked inside dozens of lengthy PDF agreements.",
      },
      {
        title: "Slow Follow-Up Across Listing Channels",
        detail: "Buyer leads from web forms and WhatsApp cool quickly when site-visit scheduling isn't synced cleanly into CRM pipelines.",
      },
      {
        title: "Scattered Tenant Facility Requests",
        detail: "Asset managers lose visibility over vendor maintenance SLAs across distributed commercial buildings.",
      },
    ],
    ourSolutions: [
      {
        title: "Interactive Project & Inventory Portals",
        detail: "Clean Next.js listing and booking portals synchronized directly with live tower availability.",
      },
      {
        title: "Page-Cited Commercial Lease Intelligence",
        detail: "Extracts deposit schedules, lock-ins, CAM obligations, and renewal dates linked back to source pages.",
      },
      {
        title: "Building Maintenance Dispatch Queues",
        detail: "Route tenant photo tickets cleanly to electrical, plumbing, or HVAC contractors with completion sign-off.",
      },
    ],
    relevantProducts: [
      {
        title: "Real Estate Solution",
        description: "See lease abstraction and portfolio operation patterns in detail.",
        href: "/solutions/real-estate",
      },
      {
        title: "Product Development",
        description: "Bespoke buyer portals and broker mobile apps.",
        href: "/services/product-development",
      },
    ],
    process: [
      {
        step: "01",
        title: "Portfolio & CRM Discovery",
        detail: "Audit property inventory sources, lease PDF variation, and lead routing rules.",
      },
      {
        step: "02",
        title: "Extraction & Portal Engineering",
        detail: "Build OCR abstraction pipelines and responsive customer-facing portals.",
      },
      {
        step: "03",
        title: "Asset Team Rollout",
        detail: "Verify extracted lease dates against sample master sheets prior to company-wide use.",
      },
    ],
    faqs: [
      {
        question: "Do you integrate with popular real estate CRMs and ERP billing ledgers?",
        answer:
          "Yes—we connect cleanly via Salesforce, REST APIs, and scheduled webhook synchronizers.",
      },
    ],
  },
  {
    slug: "construction",
    href: "/more/industries/construction",
    name: "Construction",
    seo: {
      title: "Construction Site Tracking, BOQ Audits & Vendor Software",
      description:
        "Digital DPR capture, sub-contractor bill reconciliation against BOQs, safety incident logs, and equipment telemetry for construction firms.",
    },
    hero: {
      headline: "Construction Software From Site DPRs to BOQ Cost Control",
      subheading:
        "Bridge field site engineers, procurement officers, and head-office quantity surveyors with mobile offline logs and structured BOQ reconciliation.",
    },
    challenges: [
      {
        title: "Delayed Daily Progress Reports (DPRs)",
        detail: "Head office learns days late about material shortfalls or subcontractor delays sent over scattered chat messages.",
      },
      {
        title: "Manual BOQ vs. Vendor Bill Audits",
        detail: "Quantity surveyors spend extensive manual hours matching subcontractor measurement books against Bill of Quantities tolerances.",
      },
      {
        title: "Equipment Idle Time & Safety Paperwork",
        detail: "Rentals continue billing silently on stalled excavators while site safety induction checklists remain on clipboards.",
      },
    ],
    ourSolutions: [
      {
        title: "Offline-First Site Engineer Mobile Logs",
        detail: "Capture daily concrete pours, workforce counts, safety photos, and snag lists reliably in basement/remote sites.",
      },
      {
        title: "BOQ & Measurement Book Variance Checks",
        detail: "Compare contractor invoices automatically against approved BOQ quantities and rate schedules.",
      },
      {
        title: "Heavy Machinery & Fuel Telemetry Boards",
        detail: "Track excavator/crane running hours, scheduled PM service, and diesel reconciliation.",
      },
    ],
    relevantProducts: [
      {
        title: "Fleet Management",
        description: "Track heavy equipment hours, diesel variance, and preventive servicing.",
        href: "/solutions/fleet-management",
      },
      {
        title: "AI Automation",
        description: "Automate vendor challan, weighbridge, and invoice three-way matching.",
        href: "/services/ai-automation-rpa",
      },
    ],
    process: [
      {
        step: "01",
        title: "Active Job-Site Walkthrough",
        detail: "Map real measurement book workflows, concrete/steel indent steps, and approval tiers.",
      },
      {
        step: "02",
        title: "Offline App & ERP Cost Bridge",
        detail: "Deliver lightweight site capture apps tied cleanly into central procurement ledgers.",
      },
      {
        step: "03",
        title: "Flagship Project Pilot",
        detail: "Launch at one active build site to confirm fast adoption with site engineers.",
      },
    ],
    faqs: [
      {
        question: "Will site apps still save checklists in zero-signal basements or remote highways?",
        answer:
          "Yes—mobile capture stores DPR photos, quantities, and timestamps locally until connectivity returns.",
      },
    ],
  },
  {
    slug: "healthcare",
    href: "/more/industries/healthcare",
    name: "Healthcare",
    seo: {
      title: "Healthcare Administrative Software & Intake Automation",
      description:
        "Referral coordination, prior-authorization paperwork assembly, and outpatient slot management systems built with strict access controls.",
    },
    hero: {
      headline: "Modernize Clinical Administration & Care Coordination Workflows",
      subheading:
        "Relieve front-desk and coordinator teams from referral PDF re-keying, scheduling friction, and incomplete prior-authorization checklists.",
    },
    challenges: [
      {
        title: "Faxed & Scanned Referral Backlogs",
        detail: "Coordinators re-type patient demographics, payer details, and ordering notes manually from multi-page referral packets.",
      },
      {
        title: "Preventable Claim & Prior-Auth Delays",
        detail: "Submissions bounce back weeks later over missing supporting clinical dates or administrative fields.",
      },
      {
        title: "High Inbound Appointment Call Volume",
        detail: "Patients wait on hold just to confirm diagnostic prep guidelines or reschedule routine outpatient visits.",
      },
    ],
    ourSolutions: [
      {
        title: "Coordinator Intake & Gap Verification",
        detail: "Extracts structured referral packet metadata and highlights missing payer prerequisites ahead of submission.",
      },
      {
        title: "Patient Scheduling & Prep Coordination",
        detail: "Guided digital and voice workflows handling non-clinical appointment updates cleanly.",
      },
      {
        title: "Privacy-First Cloud Isolation",
        detail: "Configurable access scopes, transit/storage encryption, and action logs tailored to healthcare privacy rules.",
      },
    ],
    relevantProducts: [
      {
        title: "Healthcare Solution Deep Dive",
        description: "Review our administrative workflows and privacy boundaries.",
        href: "/solutions/healthcare",
      },
      {
        title: "Call Center Voice Agent",
        description: "Automate routine outpatient slot confirmations with human escalation.",
        href: "/solutions/call-center-voice-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Privacy & EHR Integration Design",
        detail: "Define minimum-necessary field access, VPC placement, and FHIR/HL7 exchange contracts.",
      },
      {
        step: "02",
        title: "Coordinator Workbench Pilot",
        detail: "Deploy draft packet review queues overseen by designated clinic coordinators.",
      },
      {
        step: "03",
        title: "Department Expansion",
        detail: "Extend verified intake workflows across diagnostic or specialty desks.",
      },
    ],
    faqs: [
      {
        question: "Do your systems make clinical diagnoses or triage medical emergencies?",
        answer:
          "No—strictly administrative scheduling, referral organization, and paperwork completeness verified by your clinic personnel.",
      },
    ],
  },
  {
    slug: "retail",
    href: "/more/industries/retail",
    name: "Retail",
    seo: {
      title: "Retail & Omnichannel Commerce Engineering Solutions",
      description:
        "Fast Next.js storefronts, supplier catalog normalization, inventory sync middleware, and return-triage workflows for modern retail.",
    },
    hero: {
      headline: "Omnichannel Retail Engineering & Catalog Automation",
      subheading:
        "Keep online storefronts fast, unify store and warehouse inventory visibility, and clean messy supplier SKU spreadsheets effortlessly.",
    },
    challenges: [
      {
        title: "Slow Product Launches From Messy Vendor Catalogs",
        detail: "Merchandising teams spend days standardizing mismatched attribute columns, sizes, and descriptions across vendor sheets.",
      },
      {
        title: "Stock Desync Between Storefronts & Warehouses",
        detail: "Overselling occurs when POS, marketplaces, and ERP stock adjustments lag behind flash campaigns.",
      },
      {
        title: "Repetitive Order-Status & Return Support Inquiries",
        detail: "Support queues flood with 'where is my package' and return-eligibility checks during peak seasons.",
      },
    ],
    ourSolutions: [
      {
        title: "Automated Supplier Feed Ingestion & Mapping",
        detail: "Clean SKU schemas checking missing dimensions, category attributes, and pricing anomalies automatically.",
      },
      {
        title: "High-Conversion Next.js Storefronts",
        detail: "Fast mobile search, instant filtering, and Core Web Vitals optimization built for high organic traffic.",
      },
      {
        title: "Guided Support & RMA Intake",
        detail: "Self-service order tracking and structured return triage integrated seamlessly with carrier APIs.",
      },
    ],
    relevantProducts: [
      {
        title: "EDI Agent",
        description: "Automate retail trading partner 850/856/810 compliance effortlessly.",
        href: "/solutions/edi-agent",
      },
      {
        title: "ETL Pipeline Agent",
        description: "Normalize multi-supplier catalog feeds without broken spreadsheet imports.",
        href: "/solutions/etl-pipeline-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Storefront & ERP Inventory Audit",
        detail: "Pinpoint checkout drop-offs, search latency, and stock-sync race conditions.",
      },
      {
        step: "02",
        title: "Catalog & Storefront Modernization",
        detail: "Upgrade catalog pipelines and customer experience with zero SEO traffic loss.",
      },
      {
        step: "03",
        title: "Peak-Load Readiness Verification",
        detail: "Load-test checkout, inventory reservation, and webhook queues ahead of seasonal peaks.",
      },
    ],
    faqs: [
      {
        question: "Can you integrate custom storefronts with ERP stock ledgers without replatforming everything?",
        answer:
          "Yes—event-driven inventory middleware lets fast Next.js storefronts coexist cleanly with existing ERP accounting and POS systems.",
      },
    ],
  },
  {
    slug: "aviation",
    href: "/more/industries/aviation",
    name: "Aviation",
    seo: {
      title: "Aviation Operations, MRO Documentation & Turnaround Software",
      description:
        "Maintenance log retrieval, ground-handling turnaround checklists, crew scheduling portals, and technical manual indexing for aviation operators.",
    },
    hero: {
      headline: "Aviation Operations & Technical Documentation Intelligence",
      subheading:
        "Help MRO teams, charter operators, and ground-handling coordinators track turnaround milestones and query approved maintenance manuals cleanly.",
    },
    challenges: [
      {
        title: "Dense Technical Manuals & Service Bulletins",
        detail: "Engineers search manually across thousands of PDF revision pages during scheduled component checks.",
      },
      {
        title: "Turnaround Handoff Coordination Friction",
        detail: "Fueling, catering, baggage, and cleaning updates scattered across radio calls hide departure-delay risks.",
      },
      {
        title: "Fragmented Crew Qualification & Rostering Sheets",
        detail: "Tracking expiring recurrent checks and aircraft type ratings across spreadsheets creates scheduling bottlenecks.",
      },
    ],
    ourSolutions: [
      {
        title: "Revision-Locked Technical Manual Search",
        detail: "Index approved AMMs/SBs strictly by aircraft tail number and revision tag with exact paragraph citations.",
      },
      {
        title: "Ramp & Turnaround Coordination Boards",
        detail: "Real-time ground task milestone checklists highlighting overdue servicing steps cleanly.",
      },
      {
        title: "Qualification Expiry & Roster Dashboards",
        detail: "Automated compliance threshold alerts feeding crew planning schedules.",
      },
    ],
    relevantProducts: [
      {
        title: "Research & Development Solution",
        description: "Strict version-traceable retrieval over dense engineering manuals.",
        href: "/solutions/rnd",
      },
      {
        title: "Cloud Services",
        description: "Highly reliable infrastructure and offline-ready tablet syncing.",
        href: "/services/cloud-devops",
      },
    ],
    process: [
      {
        step: "01",
        title: "Compliance & Revision Rules Scoping",
        detail: "Establish strict document-revision versioning and airworthiness verification boundaries.",
      },
      {
        step: "02",
        title: "Isolated Environment Prototyping",
        detail: "Validate citation accuracy and ramp workflow latency with engineering leads.",
      },
      {
        step: "03",
        title: "Supervised Operational Rollout",
        detail: "Deploy alongside licensed engineer oversight and complete audit logging.",
      },
    ],
    faqs: [
      {
        question: "How do you guarantee answers only come from current approved manual revisions?",
        answer:
          "Every indexed chunk carries mandatory document ID, tail applicability, and revision date metadata, suppressing superseded revisions from search indexes.",
      },
    ],
  },
  {
    slug: "automotive",
    href: "/more/industries/automotive",
    name: "Automotive",
    seo: {
      title: "Automotive Dealer Portals, Connected EV & Service Software",
      description:
        "Service bay scheduling, EV/fleet battery telemetry dashboards, dealer DMS integration, and warranty claim packet validation.",
    },
    hero: {
      headline: "Automotive Platforms Across Dealerships, Service Bays & EV Telemetry",
      subheading:
        "Connect vehicle health alerts, service workshop appointments, spare-parts catalogs, and dealer warranty claim audits cleanly.",
    },
    challenges: [
      {
        title: "Disconnected Dealer DMS & Digital Booking Flows",
        detail: "Customers schedule vehicle servicing online only to encounter duplicate manual callbacks due to stale bay calendars.",
      },
      {
        title: "EV & Connected Vehicle Telemetry Silos",
        detail: "Battery thermal warnings and diagnostic trouble codes sit unlinked from service center parts reservations.",
      },
      {
        title: "High Rejection Rates on OEM Warranty Paperwork",
        detail: "Incomplete repair job cards and missing diagnostic snapshots delay warranty reimbursements for workshops.",
      },
    ],
    ourSolutions: [
      {
        title: "Pre-Visit Warranty Packet Validation",
        detail: "Check VIN, mileage bounds, and required workshop photo attachments prior to OEM claim submission.",
      },
      {
        title: "Connected EV & Fleet Health Dashboards",
        detail: "Monitor battery SoC drift, charging station faults, and scheduled service intervals in real time.",
      },
      {
        title: "Modern Dealer & Service Booking Portals",
        detail: "Sync spare-part availability and bay advisor calendars cleanly for frictionless vehicle drop-offs.",
      },
    ],
    relevantProducts: [
      {
        title: "Energy Intelligence",
        description: "EV fleet charging load oversight and facility sub-metering.",
        href: "/solutions/energy-intelligence",
      },
      {
        title: "Fleet Management",
        description: "DTC telemetry triage and scheduled workshop maintenance workflows.",
        href: "/solutions/fleet-management",
      },
    ],
    process: [
      {
        step: "01",
        title: "DMS & Telematics Mapping",
        detail: "Inspect OEM dealer APIs, diagnostic feed schemas, and parts master catalogs.",
      },
      {
        step: "02",
        title: "Portal & Rule Engine Build",
        detail: "Implement customer booking UX alongside automated job-card validation checks.",
      },
      {
        step: "03",
        title: "Pilot Dealership Network",
        detail: "Validate bay utilization improvements across flagship workshops before broader rollout.",
      },
    ],
    faqs: [
      {
        question: "Do you work with both traditional ICE workshops and commercial EV fleets?",
        answer:
          "Yes—we engineer dealer/workshop software for passenger dealers as well as connected BMS telemetry and charging analytics for commercial EV operators.",
      },
    ],
  },
  {
    slug: "martech",
    href: "/more/industries/martech",
    name: "Martech",
    seo: {
      title: "Martech Data Pipelines, Attribution Analytics & AdTech Engineering",
      description:
        "Build custom customer data pipelines, attribution ETL hubs, CMS workflow tools, and CRM campaign synchronization engines.",
    },
    hero: {
      headline: "Martech Engineering Built for Clean Data & Fast Content Operations",
      subheading:
        "Unify ad platform metrics, CRM lifecycle events, web analytics, and multi-brand landing architectures into trustworthy marketing intelligence.",
    },
    challenges: [
      {
        title: "Noisy Cross-Channel Ad & CRM Reporting",
        detail: "Growth teams spend Monday mornings exporting CSVs from multiple ad managers just to calculate basic blended acquisition costs.",
      },
      {
        title: "Messy UTM Hygiene & Lead Attribution Gaps",
        detail: "Dropped tracking parameters across form handoffs break visibility into which campaigns generate qualified pipeline.",
      },
      {
        title: "Slow Campaign Microsite Publishing Cycles",
        detail: "Marketing squads wait weeks on developer backlogs for compliant landing page launches.",
      },
    ],
    ourSolutions: [
      {
        title: "Unified Marketing Attribution ETL",
        detail: "Pull spend, impressions, CRM stage conversions, and UTM lineage reliably into queryable SQL data marts.",
      },
      {
        title: "High-Speed Structured Campaign Architectures",
        detail: "Type-safe Next.js component systems enabling fast localized landing pages with crisp Core Web Vitals.",
      },
      {
        title: "Lead Enrichment & Deduplication Middleware",
        detail: "Clean and validate inbound prospect data transparently before routing cleanly to sales CRMs.",
      },
    ],
    relevantProducts: [
      {
        title: "ETL Pipeline Agent",
        description: "Keep multi-channel ad and CRM ingestion schemas resilient against API changes.",
        href: "/solutions/etl-pipeline-agent",
      },
      {
        title: "Enterprise Strategy Agent",
        description: "Query cross-campaign spend efficiency and conversion variances cleanly.",
        href: "/solutions/enterprise-strategy-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Event Taxonomy & Funnel Audit",
        detail: "Align CRM stages, canonical UTM naming rules, and source API connectors.",
      },
      {
        step: "02",
        title: "Pipeline & BI Warehouse Setup",
        detail: "Automate daily incremental ingestion paired with schema drift alerts.",
      },
      {
        step: "03",
        title: "Consent-Respecting Optimization",
        detail: "Verify privacy banner gating and accurate server-side form attribution.",
      },
    ],
    faqs: [
      {
        question: "Can you clean historical CRM duplicates before setting up attribution reporting?",
        answer:
          "Yes—we write deterministic fuzzy-matching deduplication passes with human review previews before merging historical account records.",
      },
    ],
  },
  {
    slug: "entertainment",
    href: "/more/industries/entertainment",
    name: "Entertainment",
    seo: {
      title: "Media, Streaming & Event Ticketing Software Engineering",
      description:
        "High-traffic ticketing portals, content metadata indexing, royalty ledger reconciliation, and rights compliance workflows.",
    },
    hero: {
      headline: "Scalable Media, Event & Content Operations Platforms",
      subheading:
        "Engineer burst-resilient ticketing portals, searchable media metadata catalogs, and transparent creator royalty reporting.",
    },
    challenges: [
      {
        title: "High-Concurrency Drop & Ticketing Spikes",
        detail: "Event announcements overwhelm naïve databases without proper queue reservation and edge caching.",
      },
      {
        title: "Unindexed Media Libraries & Rights Spreadsheets",
        detail: "Production teams struggle to locate archival clips, cue sheets, and regional licensing expiration dates quickly.",
      },
      {
        title: "Complex Multi-Tier Royalty Splits",
        detail: "Reconciling platform payout statements back to talent and distributor revenue-share agreements takes slow manual effort.",
      },
    ],
    ourSolutions: [
      {
        title: "Burst-Ready Event & Portal Architectures",
        detail: "Rate-limited reservation queues, CDN edge caching, and atomic seat-hold inventory transactions.",
      },
      {
        title: "Rights Metadata & Agreement Indexing",
        detail: "Cross-check territory rights, music cue clearances, and expiration windows against licensing agreements.",
      },
      {
        title: "Automated Payout & Royalty Ledgers",
        detail: "Deterministic ETL validation calculating partner statements accurately across distribution feeds.",
      },
    ],
    relevantProducts: [
      {
        title: "Cloud Services",
        description: "Auto-scaling CDN and database readiness for peak traffic events.",
        href: "/services/cloud-devops",
      },
      {
        title: "Law Agent",
        description: "Verify distribution rights, territory exclusions, and renewal deadlines rapidly.",
        href: "/solutions/law-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Concurrency & Rights Data Modeling",
        detail: "Design atomic booking flows and clean territory licensing schemas.",
      },
      {
        step: "02",
        title: "Core Platform & CDN Engineering",
        detail: "Build fast media/ticketing UIs tested under simulated peak traffic.",
      },
      {
        step: "03",
        title: "Load Testing & Launch Readiness",
        detail: "Verify database locks, webhook idempotency, and graceful queue fallback.",
      },
    ],
    faqs: [
      {
        question: "How do you prevent double-booking seats during sudden event ticketing spikes?",
        answer:
          "Seat locks rely on atomic database transactions with short-TTL Redis/SQL holds and idempotent payment webhook confirmation.",
      },
    ],
  },
  {
    slug: "oil-and-gas",
    href: "/more/industries/oil-and-gas",
    name: "Oil & Gas",
    seo: {
      title: "Oil & Gas Field Operations, HSE & Telemetry Software",
      description:
        "Pipeline integrity inspection logs, refinery permit-to-work digitization, compressor telemetry monitoring, and contractor safety workflows.",
    },
    hero: {
      headline: "Oil & Gas Operations Software Built for Safety & Field Traceability",
      subheading:
        "Digitize permit-to-work handoffs, equipment inspection logs, wellhead/compressor telemetry, and legacy technical document retrieval cleanly.",
    },
    challenges: [
      {
        title: "Paper Permit-to-Work & HSE Bottlenecks",
        detail: "Isolated field permits and paper LOTO checklists slow maintenance turnarounds and obscure active hazard status.",
      },
      {
        title: "Scattered Equipment Integrity Records",
        detail: "Valve test certificates, ultrasonic thickness PDFs, and compressor sensor alerts live across unlinked contractor folders.",
      },
      {
        title: "Aging SCADA Reporting Spreadsheets",
        detail: "Production allocation and flare/emissions summaries still depend on fragile manual shift-handover exports.",
      },
    ],
    ourSolutions: [
      {
        title: "Digital Permit & HSE Inspection Portals",
        detail: "Structured hazard sign-offs, contractor induction tracking, and offline mobile inspection capture.",
      },
      {
        title: "Telemetry Threshold & Drift Monitoring",
        detail: "Clean anomaly alerts across pump pressure, temperature, and facility power sub-meters.",
      },
      {
        title: "Asset Integrity Document Retrieval",
        detail: "Citation-linked search across P&IDs, SOPs, and inspection reports inside locked-down private clouds.",
      },
    ],
    relevantProducts: [
      {
        title: "Energy Intelligence",
        description: "Continuous plant sub-metering, equipment baseload, and emissions ledgers.",
        href: "/solutions/energy-intelligence",
      },
      {
        title: "Research & Development Solution",
        description: "Citation-strict lookup over engineering manuals and incident lessons.",
        href: "/solutions/rnd",
      },
    ],
    process: [
      {
        step: "01",
        title: "Field HSE & Telemetry Scoping",
        detail: "Map shift-handover steps, OT-to-IT network diodes/boundaries, and offline hazards.",
      },
      {
        step: "02",
        title: "Private Cloud Platform Build",
        detail: "Deploy ingestion collectors and approval apps behind plant network security policies.",
      },
      {
        step: "03",
        title: "Supervised Turnaround Pilot",
        detail: "Validate contractor checklist turnaround times during a planned site window.",
      },
    ],
    faqs: [
      {
        question: "Do field software integrations interfere directly with OT/DCS control systems?",
        answer:
          "No—we ingest read-only replicated historian/telemetry feeds cleanly outside critical PLC/DCS control loops.",
      },
    ],
  },
  {
    slug: "supply-chain",
    href: "/more/industries/supply-chain",
    name: "Supply Chain",
    seo: {
      title: "Supply Chain Visibility, EDI & Cross-Border Trade Software",
      description:
        "Supplier ASN compliance, purchase-order exception resolution, customs packet audits, and multi-warehouse inventory orchestration.",
    },
    hero: {
      headline: "Supply Chain Engineering Connecting Suppliers, Warehouses & Customs",
      subheading:
        "Eliminate blind spots between purchase order issuance, ocean/road transit milestones, EDI trading notices, and customs clearance packets.",
    },
    challenges: [
      {
        title: "Late Visibility Into Upstream Supplier Delays",
        detail: "Planners discover raw-material shortages only after missed dock dates instead of catching overdue ASNs early.",
      },
      {
        title: "Expensive Customs Holds From Clerical Typos",
        detail: "Discrepancies across commercial invoices, packing lists, and draft BOLs trigger port demurrage fees.",
      },
      {
        title: "Fragile X12 / EDIFACT Trading Bridges",
        detail: "Minor retail partner qualifier shifts reject batches silently until operations reviews mailbox errors manually.",
      },
    ],
    ourSolutions: [
      {
        title: "Automated Cross-Document Trade Audits",
        detail: "Reconciles weights, carton counts, SKUs, and Incoterms across export packets ahead of carrier cutoff.",
      },
      {
        title: "Resilient EDI Translation & Exception Desks",
        detail: "Strict segment grammar parsing paired with plain-English fix guidance for operations coordinators.",
      },
      {
        title: "Supplier Portal & ASN Milestone Boards",
        detail: "Simple self-service portals helping smaller vendors upload accurate packing notices even without full EDI.",
      },
    ],
    relevantProducts: [
      {
        title: "Trade Agent",
        description: "Verify cross-border invoices, packing lists, and HS classifications pre-clearance.",
        href: "/solutions/trade-agent",
      },
      {
        title: "EDI Agent",
        description: "Deterministic X12/EDIFACT validation and readable partner exception queues.",
        href: "/solutions/edi-agent",
      },
    ],
    process: [
      {
        step: "01",
        title: "Corridor & Trading Partner Audit",
        detail: "Rank top EDI chargeback drivers, customs delays, and ERP sync gaps.",
      },
      {
        step: "02",
        title: "Parser & Portal Integration",
        detail: "Stand up deterministic validation pipelines connected into WMS and ERP endpoints.",
      },
      {
        step: "03",
        title: "Staged Partner Onboarding",
        detail: "Verify parallel ASN and invoice parity cleanly across top trading partners first.",
      },
    ],
    faqs: [
      {
        question: "Can suppliers without EDI infrastructure still participate cleanly?",
        answer:
          "Yes—we build lightweight web vendor portals that generate validated EDI/JSON records automatically from guided web forms.",
      },
    ],
  },
  {
    slug: "travel",
    href: "/more/industries/travel",
    name: "Travel",
    seo: {
      title: "Travel Platforms, Itinerary Portals & Support Automation",
      description:
        "Custom booking engines, multi-supplier fare aggregation APIs, structured corporate travel approvals, and disruption support workflows.",
    },
    hero: {
      headline: "Travel Platforms Engineered for Speed, Clarity & Support Resilience",
      subheading:
        "Build snappy itinerary portals, automate corporate travel policy checks, and handle schedule changes gracefully without overwhelming support queues.",
    },
    challenges: [
      {
        title: "Sluggish Multi-Supplier Search & Stale Availability",
        detail: "Aggregating airline, hotel, and transfer inventory serially creates frustrating checkout spinners and price jumps.",
      },
      {
        title: "Manual Corporate Policy Approvals",
        detail: "Travel coordinators lose hours emailing managers when employee trips exceed hotel caps or advance-booking windows.",
      },
      {
        title: "Weather & Schedule Disruption Support Surges",
        detail: "Routine itinerary confirmations flood voice and chat lines right when urgent rebookings need human priority.",
      },
    ],
    ourSolutions: [
      {
        title: "Async Caching & Fast Search Experiences",
        detail: "Streaming multi-provider availability aggregation paired with crisp mobile itinerary checkouts.",
      },
      {
        title: "Automated Corporate Policy Guardrails",
        detail: "Inline spend rules routing out-of-policy trip exceptions cleanly for instant manager sign-off.",
      },
      {
        title: "Self-Service & Voice Itinerary Assistance",
        detail: "Resolve common voucher, baggage-policy, and timing checks quickly with warm escalation during disruptions.",
      },
    ],
    relevantProducts: [
      {
        title: "Call Center Voice Agent",
        description: "Handle routine booking lookups cleanly while escalating urgent rebookings fast.",
        href: "/solutions/call-center-voice-agent",
      },
      {
        title: "Product Development",
        description: "Fast Next.js customer search, itinerary checkout, and partner portals.",
        href: "/services/product-development",
      },
    ],
    process: [
      {
        step: "01",
        title: "GDS & Supplier API Benchmarking",
        detail: "Measure upstream supplier latency, cache TTL windows, and cancellation webhook reliability.",
      },
      {
        step: "02",
        title: "Streaming Search & Checkout Build",
        detail: "Deliver responsive booking UX with idempotent reservation state machines.",
      },
      {
        step: "03",
        title: "Resilience & Disruption Testing",
        detail: "Verify partial-failure handling when one downstream supplier times out.",
      },
    ],
    faqs: [
      {
        question: "How do you prevent failed bookings when payment succeeds right as a supplier fare expires?",
        answer:
          "We implement explicit two-step hold/re-price verification and compensating refund/manual-ticketing alerts rather than letting failed states drop silently.",
      },
    ],
  },
  {
    slug: "startups",
    href: "/more/industries/startups",
    name: "Startups",
    seo: {
      title: "Startup MVP, SaaS Architecture & Applied AI Product Engineering",
      description:
        "Launch clean v1 SaaS products and AI-native applications quickly without building throwaway spaghetti prototypes.",
    },
    hero: {
      headline: "Startup Product Engineering Built to Ship Fast & Scale Cleanly",
      subheading:
        "Turn domain insight into a clean, type-safe version-one SaaS or AI product in weekly increments—with full repository ownership from day one.",
    },
    challenges: [
      {
        title: "Throwaway Prototypes That Stall After Seed Feedback",
        detail: "Over-hacked MVP builds collapse under real customer data, forcing costly second-year rewrites just as traction begins.",
      },
      {
        title: "Scope Creep Delaying Real User Validation",
        detail: "Uncapped wishlists postpone launch dates before real paying customers touch the core workflow.",
      },
      {
        title: "Uncertainty Around AI Accuracy & Unit Economics",
        detail: "Founders struggle to predict token latency, prompt edge cases, and gross margin structure ahead of launch.",
      },
    ],
    ourSolutions: [
      {
        title: "Clean Typed Foundations That Don't Need Rewrites",
        detail: "Next.js, TypeScript, PostgreSQL, and clean cloud deployments structured cleanly for future in-house hires.",
      },
      {
        title: "Focused Vertical-Slice MVPs",
        detail: "Ship the core differentiated workflow to staging within weeks while deferring low-value boilerplate.",
      },
      {
        title: "Honest Applied AI Scoping",
        detail: "Design small evaluation test suites and cost telemetry right alongside v1 AI features.",
      },
    ],
    relevantProducts: [
      {
        title: "Product Development",
        description: "End-to-end SaaS architecture, UI design systems, and automated verification.",
        href: "/services/product-development",
      },
      {
        title: "Research & Innovation",
        description: "Focused technical feasibility spikes de-risking novel AI product ideas fast.",
        href: "/services/research-innovation",
      },
    ],
    process: [
      {
        step: "01",
        title: "Ruthless MVP Scope Alignment",
        detail: "Lock the tightest v1 release checklist that proves user value cleanly.",
      },
      {
        step: "02",
        title: "Weekly Staging Ship Cadence",
        detail: "Review live clickable builds in staging every sprint alongside founder priorities.",
      },
      {
        step: "03",
        title: "Clean Repo & Hire Handover",
        detail: "Document setup, CI checks, and architecture clearly so your internal team scales seamlessly.",
      },
    ],
    faqs: [
      {
        question: "Do startups retain 100% ownership of their Git repository and cloud accounts?",
        answer:
          "Yes—we work inside repositories and cloud accounts you own so every commit, migration, and asset stays directly with your company.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryDetail | undefined {
  return industriesCatalog.find((ind) => ind.slug === slug);
}
