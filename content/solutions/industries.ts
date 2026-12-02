import type { SolutionDetail } from "@/content/solutions/types";

export const industrySolutions: SolutionDetail[] = [
  {
    slug: "fleet-management",
    href: "/solutions/fleet-management",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Fleet Management",
    shortDescription:
      "GPS telemetry ingestion, preventative maintenance alerts, fuel variance tracking, and dispatch coordination dashboards.",
    icon: "truck",
    seo: {
      title: "Fleet Management Software & AI Dispatch Analytics",
      description:
        "Unify vehicle telematics, preventative maintenance logs, trip manifests, and route exception alerts with Flyhii Fleet Management solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · Logistics & Mobility",
      headline: "Fleet Management Software Built for Actionable Dispatch Visibility",
      subheading:
        "Combine GPS location streams, odometer maintenance intervals, fuel receipts, and proof-of-delivery exceptions into one operational console.",
      primaryCtaLabel: "Schedule Fleet Demo",
      secondaryCtaLabel: "Explore Sample Dispatch",
    },
    problemSolutionResult: {
      problem: {
        title: "Siloed Telematics & Maintenance Spreadsheets",
        description:
          "Dispatchers juggle one portal for GPS pings, another for diesel cards, and spreadsheets for tyre or oil service reminders.",
      },
      solution: {
        title: "Unified Fleet Ledger & Exception Assistant",
        description:
          "Aggregates live vehicle telemetry, service due intervals, and route delay triggers into clean coordinator work queues.",
      },
      result: {
        title: "Clearer Dispatch & Maintenance Discipline",
        description:
          "Fleet managers spot stalled vehicles, expiring permits, and fuel anomalies early before breakdowns impact delivery windows.",
        benchmark: {
          value: "Tested with 100 simulated concurrent GPS vehicle feeds at 15s intervals",
          environmentNote: "Measured in our internal test/demo environment.",
          methodologyNote:
            "Synthetic MQTT/HTTP telemetry benchmark verifying geofence alert generation and dashboard query latency.",
        },
      },
    },
    features: {
      heading: "Platform Capabilities",
      subtitle: "Built around dispatchers, workshop supervisors, and operations managers.",
      items: [
        {
          id: "dispatch-board",
          title: "Live Route & Delay Board",
          description:
            "Highlights active trips deviating from scheduled arrival windows or route corridors.",
        },
        {
          id: "pm-schedules",
          title: "Odometer & Permit Reminders",
          description:
            "Tracks upcoming preventive services, fitness certificates, and insurance renewal dates.",
        },
        {
          id: "fuel-reconcile",
          title: "Fuel Log Anomaly Checks",
          description:
            "Compares odometer distance deltas against fuel card fills to flag data entry errors or variance.",
        },
        {
          id: "driver-pod",
          title: "Mobile Trip & POD Capture",
          description:
            "Offline-tolerant trip check-ins, weighbridge slips, and signed delivery photos.",
        },
      ],
    },
    howItWorks: {
      heading: "Operational Workflow",
      subtitle: "From GPS ping ingestion to coordinator resolution.",
      steps: [
        {
          stepNumber: "01",
          title: "Connect GPS & ERP Feeds",
          description:
            "Ingest OEM/third-party telematics APIs alongside customer order dispatch queues.",
        },
        {
          stepNumber: "02",
          title: "Normalize Geofences & Legs",
          description:
            "Map loading docks, customs yards, and customer hubs cleanly onto active trips.",
        },
        {
          stepNumber: "03",
          title: "Surface Real-Time Exceptions",
          description:
            "Group unscheduled stops, service thresholds, and permit expiries by priority.",
        },
        {
          stepNumber: "04",
          title: "Analyze Corridor Cost & Utilization",
          description:
            "Generate vehicle utilization and lane turnaround summaries for operations planning.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Dispatch & Maintenance Queue",
      subtitle: "Preview how sample telemetry feeds surface exceptions for fleet coordinators.",
      sampleBadge: "Sample data",
      disclaimer: "Vehicle IDs, routes, and readings below are fictional sample data.",
      scenarios: [
        {
          id: "reefer-dwell",
          label: "Route Delay & Temp Alert",
          inputTitle: "Sample Vehicle Ping (TRK-HYD-104)",
          inputRows: [
            { label: "Corridor", value: "Hyderabad Hub -> Pune DC" },
            { label: "Status", value: "Stationary 74 mins outside rest zone; cargo box +4.9 °C (limit +4.0 °C)" },
          ],
          outputTitle: "Dispatcher Alert Card (Sample data)",
          outputStatus: "Escalated to Coordinator",
          outputRows: [
            { label: "Exception Trigger", value: "Prolonged dwell + cold-chain boundary warning", severity: "warning" },
            { label: "Next Step", value: "Contact driver; notify receiving dock of revised ETA +55m", severity: "ok" },
          ],
          notes: "Combines dwell thresholds and cargo probe limits cleanly.",
        },
        {
          id: "pm-due",
          label: "Scheduled Maintenance Reminder",
          inputTitle: "Sample Workshop Check (TRK-BLR-209)",
          inputRows: [
            { label: "Odometer", value: "119,650 km (Service Due at 120,000 km)" },
            { label: "Active Trip", value: "Assigned 650 km outbound tomorrow" },
          ],
          outputTitle: "Planner Warning (Sample data)",
          outputStatus: "Swap Recommended Before Dispatch",
          outputRows: [
            { label: "Interval Conflict", value: "Scheduled trip crosses service ceiling (+300 km overrun)", severity: "warning" },
            { label: "Suggestion", value: "Reassign trip to Standby Vehicle TRK-BLR-214 and book bay", severity: "ok" },
          ],
          notes: "Prevents scheduled maintenance intervals from slipping mid-route.",
        },
      ],
    },
    useCases: {
      heading: "Fleet Segments Served",
      subtitle: "Adaptable for line-haul logistics, cold chain, and urban delivery.",
      items: [
        {
          id: "line-haul",
          title: "Inter-City Freight Carriers",
          scenario: "Monitor corridor turnarounds and loading bay delays across hubs.",
          outcome: "Faster ETA visibility for downstream warehouse teams.",
        },
        {
          id: "cold-chain",
          title: "Temperature-Controlled Distribution",
          scenario: "Combine reefers' cabinet temperature logs with proof-of-delivery handoffs.",
          outcome: "Auditable temperature trace linked cleanly to consignment numbers.",
        },
      ],
    },
    integrations: {
      heading: "Telematics & Logistics Integrations",
      subtitle: "Connects cleanly with existing fleet hardware vendors and ERPs.",
      systems: [
        { name: "GPS Tracker & OBD-II REST Feeds", category: "Telematics" },
        { name: "TMS / ERP Order APIs", category: "Dispatch" },
        { name: "EDI 204 / 214 Load Updates", category: "Partner Sync" },
        { name: "Fuel Card & FASTag / Toll Imports", category: "Expense Audit" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Do we need to replace our existing GPS tracking hardware?",
        answer:
          "No. We integrate directly with common telematics provider APIs and MQTT streams to unify data you already collect.",
      },
      {
        question: "Can external dispatch customers receive track-and-trace links?",
        answer:
          "Yes—scoped token links can share single-consignment ETA milestones without exposing broader fleet analytics.",
      },
    ],
  },
  {
    slug: "rnd",
    href: "/solutions/rnd",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Research & Development",
    shortDescription:
      "Internal literature indexing, experiment log synthesis, and prior-work search for engineering and scientific R&D labs.",
    icon: "flask",
    seo: {
      title: "R&D Knowledge & Experiment Search Solutions",
      description:
        "Accelerate literature synthesis and retrieve historical experiment notes accurately across R&D repositories with Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · Research & Development",
      headline: "Capture & Query Institutional R&D Knowledge Effectively",
      subheading:
        "Unify experimental notebooks, trial protocols, failure reports, and technical PDFs so research teams stop repeating solved dead ends.",
      primaryCtaLabel: "Discuss R&D Knowledge Systems",
      secondaryCtaLabel: "Explore Applied R&D",
    },
    problemSolutionResult: {
      problem: {
        title: "Negative Results Lost in Shared Drives",
        description:
          "Valuable lab runs, material parameter tweaks, and discontinued hypotheses sit buried inside PDF attachments when researchers change projects.",
      },
      solution: {
        title: "Structured Protocol Indexing & Citation Search",
        description:
          "Parses tables, assay summaries, and engineering design notes into searchable project indexes with page and revision traceability.",
      },
      result: {
        title: "Faster Onboarding & Hypothesis Review",
        description:
          "New engineers discover relevant historical trials, sample conditions, and test findings in seconds instead of hunting folder trees.",
      },
    },
    features: {
      heading: "Core Capabilities",
      subtitle: "Designed for technical rigor, provenance, and IP boundary control.",
      items: [
        {
          id: "table-aware-pdf",
          title: "Table & Parameter Extraction",
          description:
            "Indexes lab test parameters, dosage ratios, and failure conditions—not just flat paragraphs.",
        },
        {
          id: "revision-lineage",
          title: "Document Version & Experiment Lineage",
          description:
            "Shows which protocol revision produced each recorded observation.",
        },
        {
          id: "project-acl",
          title: "Strict Project-Level Compartmentalization",
          description:
            "Isolates embargoed or client-funded research folders by explicit team permissions.",
        },
        {
          id: "hypothesis-compare",
          title: "Cross-Trial Outcome Comparison",
          description:
            "Generates side-by-side summary matrices across historical experiments on similar targets.",
        },
      ],
    },
    howItWorks: {
      heading: "Knowledge Indexing Pipeline",
      subtitle: "Private retrieval pipeline tuned for scientific and engineering terminology.",
      steps: [
        {
          stepNumber: "01",
          title: "Ingest Internal Repos & PDFs",
          description:
            "Connect electronic notebooks, SharePoint folders, and specification PDFs securely.",
        },
        {
          stepNumber: "02",
          title: "Parse Tables & Metadata",
          description:
            "Tag test dates, author teams, chemical/material IDs, and experimental outcomes.",
        },
        {
          stepNumber: "03",
          title: "Hybrid Citation Search",
          description:
            "Combine exact code/part matching with semantic concept retrieval.",
        },
        {
          stepNumber: "04",
          title: "Verified Literature Briefs",
          description:
            "Display summarized trial patterns with one-click links to the source report page.",
        },
      ],
    },
    useCases: {
      heading: "Where R&D Teams Benefit",
      subtitle: "Supports materials, engineering, biotech informatics, and software R&D groups.",
      items: [
        {
          id: "prior-trial-lookup",
          title: "Pre-Experiment Prior Work Audits",
          scenario: "Check whether formulation ratios were already evaluated in prior quarters.",
          outcome: "Reduces duplicated lab cycles and highlights failure boundary notes.",
        },
        {
          id: "spec-qa",
          title: "Technical Spec Comparison",
          scenario: "Compare material tolerance standards across vendor test certificates.",
          outcome: "Structured discrepancy reports ready for quality engineering sign-off.",
        },
      ],
    },
    integrations: {
      heading: "Supported Lab & Document Systems",
      subtitle: "Deployable completely inside private customer cloud networks.",
      systems: [
        { name: "PDF & Technical Report Parsers", category: "Documents" },
        { name: "Git Repositories & Markdown Wikis", category: "Engineering" },
        { name: "SQL Experiment Metadata Tables", category: "Structured Data" },
        { name: "Private Model Endpoints (VPC)", category: "Privacy" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Can the entire R&D retrieval stack deploy within an isolated network?",
        answer:
          "Yes. For proprietary IP workloads, indexing, vector databases, and inference endpoints can be hosted completely inside your private VPC.",
      },
      {
        question: "Does it understand scientific formulas and tabular data in PDFs?",
        answer:
          "Our ingestion pipeline pairs layout-aware table extraction with metadata normalization rather than naively flattening multi-column PDFs into raw text.",
      },
    ],
  },
  {
    slug: "ocean-management",
    href: "/solutions/ocean-management",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Ocean Management",
    shortDescription:
      "Marine telemetry dashboards, coastal asset compliance logs, voyage reporting, and oceanographic data pipelines.",
    icon: "anchor",
    seo: {
      title: "Ocean Management & Marine Telemetry Software",
      description:
        "Structure coastal sensor feeds, vessel operational logs, and marine monitoring workflows with Flyhii Ocean Management solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · Marine & Maritime",
      headline: "Data Clarity for Marine Operations & Coastal Monitoring",
      subheading:
        "Bring buoy telemetry, vessel logbooks, port compliance checklists, and environmental readings into reliable shore-side software.",
      primaryCtaLabel: "Discuss Marine Systems",
      secondaryCtaLabel: "Explore Aqua Capabilities",
    },
    problemSolutionResult: {
      problem: {
        title: "Disconnected Vessel & Buoy Telemetry",
        description:
          "Offshore instrumentation, fuel consumption sheets, and environmental checklists arrive over intermittent links in incompatible formats.",
      },
      solution: {
        title: "Store-and-Forward Ingestion & Compliance Console",
        description:
          "Synchronizes delayed vessel uploads and coastal probe feeds cleanly into structured operational dashboards and audit logs.",
      },
      result: {
        title: "Unified Shore-Side Operational Oversight",
        description:
          "Marine coordinators review sea-state readings, maintenance logs, and regulatory readiness checklists from a single reliable interface.",
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Engineered for coastal resilience and intermittent connectivity.",
      items: [
        {
          id: "intermittent-sync",
          title: "Bandwidth-Aware Data Sync",
          description:
            "Buffers telemetry and form logs during offshore dead zones and reconciles cleanly upon uplink.",
        },
        {
          id: "coastal-sensors",
          title: "Environmental & Tide Sensor Dashboards",
          description:
            "Tracks wave height, salinity, temperature, and turbine/asset health trends.",
        },
        {
          id: "voyage-logs",
          title: "Digital Vessel & Berth Checklists",
          description:
            "Standardizes inspection packets, crew handovers, and waste-handling records.",
        },
        {
          id: "alert-routing",
          title: "Threshold & Drift Notifications",
          description:
            "Flags unusual equipment vibration or coastal sensor outages for maintenance crews.",
        },
      ],
    },
    howItWorks: {
      heading: "Shore-to-Asset Architecture",
      subtitle: "Built cleanly over standard marine messaging and cloud storage.",
      steps: [
        {
          stepNumber: "01",
          title: "Collect Edge Telemetry & Forms",
          description:
            "Captures vessel gateway streams and offline inspector tablet entries.",
        },
        {
          stepNumber: "02",
          title: "Validate & Time-Align Series",
          description:
            "Deduplicates out-of-order packets and preserves UTC sensor timestamps accurately.",
        },
        {
          stepNumber: "03",
          title: "Monitor Anomalies & Schedules",
          description:
            "Runs deterministic threshold checks against operational baselines.",
        },
        {
          stepNumber: "04",
          title: "Archive Compliance Reports",
          description:
            "Generates structured export packets for environmental and port authorities.",
        },
      ],
    },
    useCases: {
      heading: "Maritime & Coastal Use Cases",
      subtitle: "Built for port operators, marine aquaculture, and coastal research.",
      items: [
        {
          id: "coastal-monitoring",
          title: "Estuary & Port Water Monitoring",
          scenario: "Track turbidity and dredging boundary readings continuously.",
          outcome: "Structured time-series evidence replacing manual spreadsheet exports.",
        },
        {
          id: "support-vessels",
          title: "Workboat & Harbor Craft Operations",
          scenario: "Track engine hours, fueling logs, and pre-sail safety checks.",
          outcome: "Consistent shore-side visibility across local craft.",
        },
      ],
    },
    integrations: {
      heading: "Compatible Marine Data Bridges",
      subtitle: "Standard protocols and enterprise reporting targets.",
      systems: [
        { name: "AIS & NMEA Gateway Adapters", category: "Marine Feeds" },
        { name: "MQTT & Satellite Batch Sync", category: "Telemetry" },
        { name: "Time-Series SQL Warehouses", category: "Storage" },
        { name: "Exportable Regulatory Packets", category: "Reporting" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "How do vessel portals handle satellite or offshore connectivity drops?",
        answer:
          "Local client queues buffer form updates and compressed telemetry locally with idempotent sequence IDs so reconnecting never duplicates records.",
      },
    ],
  },
  {
    slug: "real-estate",
    href: "/solutions/real-estate",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Real Estate",
    shortDescription:
      "Lead qualification portals, lease document extraction, property maintenance routing, and portfolio analytics.",
    icon: "building",
    seo: {
      title: "Real Estate Software, Lease Analytics & AI Lead Qualification",
      description:
        "Extract commercial lease abstractions accurately, automate buyer/tenant inquiry triage, and unify property maintenance tickets with Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · PropTech & Real Estate",
      headline: "Real Estate Platforms & AI Lease Intelligence",
      subheading:
        "Modernize buyer/tenant portals, automate lease abstracting with citation links, and give asset managers clean portfolio visibility.",
      primaryCtaLabel: "Schedule PropTech Call",
      secondaryCtaLabel: "Explore Product Delivery",
    },
    problemSolutionResult: {
      problem: {
        title: "Dense Lease PDFs & Slow Lead Response",
        description:
          "Asset managers search manually across multi-page commercial leases for escalation clauses, while portal inquiries wait unrouted across WhatsApp and spreadsheets.",
      },
      solution: {
        title: "Structured Lease Abstraction & Portal Workflows",
        description:
          "Builds modern property portals alongside AI extraction workflows that index lease options, rent escalations, and maintenance tickets cleanly.",
      },
      result: {
        title: "Faster Portfolio Lookup & Inquiry Routing",
        description:
          "Leasing and property operations teams locate verified clause deadlines quickly and respond to prospect questions with accurate unit availability.",
      },
    },
    features: {
      heading: "Core Capabilities",
      subtitle: "Serving residential developers, commercial CRE managers, and co-living operators.",
      items: [
        {
          id: "lease-abstraction",
          title: "Citation-Linked Lease Abstraction",
          description:
            "Extracts renewal windows, lock-in clauses, escalation formulas, and CAM rules with page links.",
        },
        {
          id: "inquiry-triage",
          title: "Prospect Qualification & Site Visit Sync",
          description:
            "Captures budget, configuration preferences, and tour bookings cleanly into CRM queues.",
        },
        {
          id: "facility-tickets",
          title: "Tenant Maintenance Workflows",
          description:
            "Categorizes facility requests and routes work orders cleanly to building vendors.",
        },
        {
          id: "occupancy-bi",
          title: "Yield & Occupancy Dashboards",
          description:
            "Consolidates unit availability, receivables, and renewal pipelines cleanly.",
        },
      ],
    },
    howItWorks: {
      heading: "Real Estate Delivery Flow",
      subtitle: "Connecting document pipelines with customer and broker portals.",
      steps: [
        {
          stepNumber: "01",
          title: "Ingest Inventory & Lease Stores",
          description:
            "Unifies floor plans, pricing sheets, and scanned commercial lease agreements.",
        },
        {
          stepNumber: "02",
          title: "Structure Key Commercial Terms",
          description:
            "Validates lease dates, square footage, and deposit schedules against portfolio spreadsheets.",
        },
        {
          stepNumber: "03",
          title: "Automate Lead & Ticket Routing",
          description:
            "Routes buyer or tenant inquiries directly to project advisors and maintenance vendors.",
        },
        {
          stepNumber: "04",
          title: "Publish Portfolio Visibility",
          description:
            "Surfaces expiring lease alerts and conversion funnel telemetry in one console.",
        },
      ],
    },
    useCases: {
      heading: "PropTech Applications",
      subtitle: "Built for real estate developers, brokers, and commercial asset teams.",
      items: [
        {
          id: "commercial-cre",
          title: "Commercial Lease Abstraction",
          scenario: "Review renewal option notices and escalation dates across 50-page office leases.",
          outcome: "Structured calendar reminders linked to exact PDF pages.",
        },
        {
          id: "developer-crm",
          title: "Residential Launch Portals",
          scenario: "Manage tower inventory, unit holds, and site-visit follow-ups seamlessly.",
          outcome: "Clean customer portal backed by real-time CRM status.",
        },
      ],
    },
    integrations: {
      heading: "CRM & Property Accounting Integrations",
      subtitle: "Connects into existing property ledgers and sales CRMs.",
      systems: [
        { name: "Salesforce & Real Estate CRMs", category: "Sales" },
        { name: "Document OCR & Lease Vaults", category: "Documents" },
        { name: "WhatsApp Inquiry Capture", category: "Prospects" },
        { name: "Power BI Portfolio Reporting", category: "Analytics" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Can lease abstractions handle scanned PDF agreements as well as digital text?",
        answer:
          "Yes. Our ingestion pipeline runs layout-aware OCR before structured clause extraction and retains visual page references for manual verification.",
      },
    ],
  },
  {
    slug: "banking",
    href: "/solutions/banking",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Banking",
    shortDescription:
      "Auditable KYC document pre-screening, credit memo synthesis, and internal operations tooling built with strict access controls.",
    icon: "landmark",
    seo: {
      title: "Banking & FinTech Engineering Solutions | Auditable AI Workflows",
      description:
        "Modernize financial operations portals, KYC intake completeness checks, and credit dossier assembly with Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · Banking & Financial Services",
      headline: "Auditable Engineering & AI Operations for Banking Teams",
      subheading:
        "Support credit analysts and onboarding desks with completeness verification, policy Q&A, and modern internal tooling built for strict governance.",
      primaryCtaLabel: "Discuss FinTech Architecture",
      secondaryCtaLabel: "Inspect Sample Workflow",
    },
    problemSolutionResult: {
      problem: {
        title: "Manual Dossier Re-Work & Slow Internal Lookups",
        description:
          "Analysts verify multi-document KYC/credit application packets manually while toggling across internal policy circulars and legacy cores.",
      },
      solution: {
        title: "Pre-Flight Completeness Checks & Cited Policy Search",
        description:
          "Extracts declared fields across application forms for rule validation and lets internal staff query approved circulars with section references.",
      },
      result: {
        title: "Cleaner Credit & Onboarding Queues",
        description:
          "Missing signatures, expired ID dates, and inconsistent entity names surface immediately during intake while credit officers make all underwriting decisions.",
      },
    },
    features: {
      heading: "Governance-Focused Capabilities",
      subtitle: "Designed for traceability, deterministic rule validation, and least privilege.",
      items: [
        {
          id: "intake-completeness",
          title: "KYC & Credit Packet Completeness",
          description:
            "Detects missing annexures, mismatched business entity numbers, or expired documents before underwriter queues.",
        },
        {
          id: "circular-search",
          title: "Internal Policy & Circular Retrieval",
          description:
            "Allows operations staff to locate relevant compliance memo clauses with direct version timestamps.",
        },
        {
          id: "maker-checker",
          title: "Maker-Checker Approval Workflows",
          description:
            "Enforces explicit dual human sign-off on state transitions and sensitive record changes.",
        },
        {
          id: "immutable-logs",
          title: "Tamper-Evident Audit Logging",
          description:
            "Records operator identity, extracted inputs, rule outputs, and approval timestamps consistently.",
        },
      ],
    },
    howItWorks: {
      heading: "Banking Workflow Architecture",
      subtitle: "Strict VPC isolation with deterministic business rules in the lead.",
      steps: [
        {
          stepNumber: "01",
          title: "Secure Intake Capture",
          description:
            "Accepts encrypted applicant uploads inside tenant-isolated cloud storage.",
        },
        {
          stepNumber: "02",
          title: "Deterministic Field Verification",
          description:
            "Checks document formats, date validity, and cross-form consistency mathematically.",
        },
        {
          stepNumber: "03",
          title: "Analyst Summary Compilation",
          description:
            "Presents clean structured dossiers linked back to original document pages.",
        },
        {
          stepNumber: "04",
          title: "Maker-Checker Determination",
          description:
            "Authorized officers review exceptions and commit approved state via core banking APIs.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: SME Application Packet Check",
      subtitle: "Preview how sample onboarding files undergo deterministic pre-screening.",
      sampleBadge: "Sample data",
      disclaimer: "Entirely fictional business identifiers shown as sample data.",
      scenarios: [
        {
          id: "kyc-mismatch",
          label: "Entity Name Mismatch Check",
          inputTitle: "Sample Application #FIN-DEMO-19",
          inputRows: [
            { label: "Application Form", value: "Acme Traders LLP (Sample Reg #SAMPLE-001)" },
            { label: "Bank Statement PDF", value: "Acme Retail Pvt Ltd (Mismatched suffix)" },
          ],
          outputTitle: "Pre-Screen Checklist (Sample data)",
          outputStatus: "Return to RM — Clarify Legal Entity",
          outputRows: [
            { label: "Entity Parity Check", value: "Legal suffix mismatch ('LLP' vs 'Pvt Ltd') across documents", severity: "warning" },
            { label: "Control Action", value: "Hold underwriter routing until Relationship Manager confirms entity", severity: "ok" },
          ],
          notes: "Saves underwriter review cycle on incomplete entity documentation.",
        },
        {
          id: "kyc-ready",
          label: "Verified Ready-for-Review Dossier",
          inputTitle: "Sample Application #FIN-DEMO-24",
          inputRows: [
            { label: "Required Checklist", value: "Registration Doc, 12m Statement, Board Resolution verified" },
            { label: "Expiry Validation", value: "Signatory ID valid through 2029" },
          ],
          outputTitle: "Pre-Screen Checklist (Sample data)",
          outputStatus: "Complete — Assigned to Officer Queue",
          outputRows: [
            { label: "Rule Checks", value: "All deterministic completeness rules passed", severity: "ok" },
          ],
          notes: "Human credit officer receives a complete, linked packet.",
        },
      ],
    },
    useCases: {
      heading: "Banking & NBFC Use Cases",
      subtitle: "Built for retail onboarding, SME lending desks, and treasury operations.",
      items: [
        {
          id: "sme-onboarding",
          title: "SME Merchant & Corporate Onboarding",
          scenario: "Pre-verify multi-director KYC uploads and board resolutions.",
          outcome: "Higher first-time-right submissions into underwriting.",
        },
        {
          id: "ops-reconciliation",
          title: "Internal Settlement Exception Dashboards",
          scenario: "Match unmatched payment references across daily settlement dumps.",
          outcome: "Clear prioritization queue for operations reconciliation clerks.",
        },
      ],
    },
    integrations: {
      heading: "Core & Identity Connections",
      subtitle: "Built to complement core banking cores inside your security boundary.",
      systems: [
        { name: "Core Banking & LOS REST Middleware", category: "Cores" },
        { name: "Private Cloud Key Vaults (KMS)", category: "Security" },
        { name: "Enterprise SSO / Active Directory", category: "Identity" },
        { name: "SIEM & Audit Log Pipelines", category: "Monitoring" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Do you advertise SOC 2, PCI-DSS, or ISO 27001 compliance badges?",
        answer:
          "No—we never display unverified certification badges [CONFIRM: current audit status]. Instead, we engineer systems using your controlled VPC, encryption in transit/at rest, RBAC, and audit trails so your compliance team can govern deployments cleanly.",
      },
      {
        question: "Does the system make automated credit approve/deny decisions?",
        answer:
          "No. It performs completeness and consistency checks to assist authorized banking officers.",
      },
    ],
  },
  {
    slug: "healthcare",
    href: "/solutions/healthcare",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Healthcare",
    shortDescription:
      "Prior-authorization paperwork support, scheduling intake assistants, and operational analytics built for clinical teams—never autonomous diagnosis.",
    icon: "heart-pulse",
    seo: {
      title: "Healthcare Operations & Administrative Workflow Software",
      description:
        "Reduce administrative paperwork bottlenecks across patient intake, prior-authorization preparation, and referral routing with Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · Healthcare Operations",
      headline: "Reduce Healthcare Administrative Friction — Safely & Transparently",
      subheading:
        "Assist care coordinators with structured referral intake, prior-authorization checklists, and scheduling workflows governed by strict access controls.",
      primaryCtaLabel: "Discuss Healthcare Workflows",
      secondaryCtaLabel: "Review Security Practices",
    },
    problemSolutionResult: {
      problem: {
        title: "Staff Burnout on Referral & Payer Paperwork",
        description:
          "Clinic coordinators manually transcribe faxed referrals, check insurance documentation checklists, and reschedule missed appointments.",
      },
      solution: {
        title: "Administrative Intake & Checklist Assistance",
        description:
          "Structures incoming referral attachments against payer checklist fields and drafts prior-authorization packets strictly for clinical staff verification.",
      },
      result: {
        title: "Streamlined Coordinator Workflows",
        description:
          "Front-desk and billing teams process clean intake packets while physicians and licensed staff retain 100% authority over clinical decisions.",
      },
    },
    features: {
      heading: "Administrative Capabilities",
      subtitle: "Scoped explicitly to operations and administration—not automated medical advice.",
      items: [
        {
          id: "referral-structuring",
          title: "Referral Attachment Structuring",
          description:
            "Organizes incoming referral scans into structured specialty, urgency, and document checklists.",
        },
        {
          id: "prior-auth-prep",
          title: "Payer Form Pre-Fill & Gap Flags",
          description:
            "Flags missing test dates or signature fields before prior-authorization submission.",
        },
        {
          id: "patient-scheduling",
          title: "Appointment Reminder & Reschedule Flows",
          description:
            "Coordinates non-diagnostic slot confirmations and preparation instructions cleanly.",
        },
        {
          id: "min-necessary-scoping",
          title: "Scoped Data Minimization",
          description:
            "Supports field-level access controls and VPC hosting tailored to organizational privacy policies.",
        },
      ],
    },
    howItWorks: {
      heading: "Administrative Workflow Loop",
      subtitle: "Clinician and coordinator oversight at every step.",
      steps: [
        {
          stepNumber: "01",
          title: "Ingest Inbound Referral / Intake",
          description:
            "Receives digital portal submissions or faxed referral packets inside private storage.",
        },
        {
          stepNumber: "02",
          title: "Check Payer Documentation Rules",
          description:
            "Identifies whether required supporting notes or lab dates appear present.",
        },
        {
          stepNumber: "03",
          title: "Coordinator Verification",
          description:
            "Staff review extracted fields side by side with the original PDF prior to EHR entry.",
        },
        {
          stepNumber: "04",
          title: "Update Scheduling or Billing System",
          description:
            "Confirmed packets post cleanly via authorized APIs.",
        },
      ],
    },
    useCases: {
      heading: "Operational Use Cases",
      subtitle: "Supporting hospitals, diagnostic chains, and outpatient clinics.",
      items: [
        {
          id: "diagnostic-scheduling",
          title: "Diagnostic Center Slot Coordination",
          scenario: "Confirm fasting prep instructions and reschedule requests ahead of imaging slots.",
          outcome: "Lower no-show friction without pulling nurses onto phone queues.",
        },
        {
          id: "revenue-cycle-prep",
          title: "Claims Denial Attachment Audits",
          scenario: "Verify billing packets contain mandatory supporting attachments pre-submission.",
          outcome: "Fewer clerical rejections caused by missing paperwork pages.",
        },
      ],
    },
    integrations: {
      heading: "Interoperability & Infrastructure",
      subtitle: "Supports standard healthcare API patterns inside customer-owned clouds.",
      systems: [
        { name: "HL7 / FHIR REST Adapters", category: "Clinical IT" },
        { name: "Private Cloud Hosting (BAA-Ready Arch)", category: "Infrastructure" },
        { name: "Role-Based Access & Audit Logging", category: "Governance" },
        { name: "Coordinator Triage Workbenches", category: "Operations" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Do you claim HIPAA certification seals?",
        answer:
          "No. We do not display unverified HIPAA certification badges [CONFIRM: third-party compliance posture if applicable]. We architect deployments inside your controlled cloud environment with encryption, access scoping, and audit logs to support your organization's privacy controls.",
      },
      {
        question: "Does Flyhii build clinical diagnosis bots?",
        answer:
          "No. Our healthcare solutions focus strictly on administrative intake, referral routing, prior-authorization checklists, and scheduling operations under staff supervision.",
      },
    ],
  },
  {
    slug: "insurance",
    href: "/solutions/insurance",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Insurance",
    shortDescription:
      "First-notice-of-loss (FNOL) packet organization, policy wording comparison, and claims adjuster workbench tools.",
    icon: "shield",
    seo: {
      title: "Insurance Claims Intake & Policy Operations Solutions",
      description:
        "Organize claims packets, check policy endorsements, and build responsive adjuster workbenches with Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Industry Solution · Insurance Operations",
      headline: "Clearer Claims Intake & Underwriting Workbenches",
      subheading:
        "Structure messy multi-file claims submissions, verify document completeness, and highlight endorsement rules clearly for licensed adjusters.",
      primaryCtaLabel: "Explore Insurance Solutions",
      secondaryCtaLabel: "Try Claims Packet Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Unstructured Claims Packets Slow Adjuster Review",
        description:
          "Adjusters sort through dozens of mixed repair estimates, photos, and policy endorsements before evaluating claim eligibility.",
      },
      solution: {
        title: "Structured Intake & Endorsement Indexing",
        description:
          "Classifies incoming FNOL attachments by type, extracts key dates and amounts, and surfaces matching policy clauses alongside adjuster checklists.",
      },
      result: {
        title: "Faster Claim Readiness for Licensed Adjusters",
        description:
          "Adjusters open new files with an organized index and missing-document checklist already prepared, never auto-denying claims.",
        benchmark: {
          value: "Tested classification across 4 synthetic claim packet types in our demo suite",
          environmentNote: "Measured in our internal test/demo environment.",
          methodologyNote:
            "Synthetic mixed PDF/image classification check over FNOL notice, repair estimate, photo receipt, and police report samples.",
        },
      },
    },
    features: {
      heading: "Core Capabilities",
      subtitle: "Built for property, motor, and commercial insurance operations.",
      items: [
        {
          id: "fnol-sorting",
          title: "Claim Document Auto-Sorting",
          description:
            "Groups estimates, invoices, and incident reports cleanly inside each claim folder.",
        },
        {
          id: "policy-lookup",
          title: "Endorsement & Deductible Lookup",
          description:
            "Fetches relevant sub-limits and waiting-period clauses tied to policy numbers.",
        },
        {
          id: "leakage-flags",
          title: "Duplicate & Arithmetic Verification",
          description:
            "Flags duplicate repair invoice numbers or line-item sum mismatches mathematically.",
        },
        {
          id: "broker-portals",
          title: "Policyholder & Broker Status Portals",
          description:
            "Self-service tracking showing exactly which requested claim documents remain pending.",
        },
      ],
    },
    howItWorks: {
      heading: "Claims Preparation Pipeline",
      subtitle: "Structured intake without removing human adjuster judgment.",
      steps: [
        {
          stepNumber: "01",
          title: "Receive FNOL Submissions",
          description:
            "Ingests broker emails, portal uploads, and adjuster field documents.",
        },
        {
          stepNumber: "02",
          title: "Tag Document Classes & Dates",
          description:
            "Verifies policy active period against stated loss date deterministically.",
        },
        {
          stepNumber: "03",
          title: "Prepare Adjuster Dossier",
          description:
            "Compiles timeline summary, invoice totals, and linked endorsement excerpts.",
        },
        {
          stepNumber: "04",
          title: "Adjuster Decision & Settlement Sync",
          description:
            "Licensed adjuster approves determinations inside core claims management.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Claims Intake Verification",
      subtitle: "See how sample motor claim submissions prepare for adjuster review.",
      sampleBadge: "Sample data",
      disclaimer: "Fictional claim scenario provided solely as sample data.",
      scenarios: [
        {
          id: "motor-estimate",
          label: "Motor Repair Claim Check",
          inputTitle: "Sample FNOL Packet #CLM-SAMPLE-501",
          inputRows: [
            { label: "Loss Date vs. Policy", value: "2026-10-14 (Within Policy Term 2026-01 to 2026-12)" },
            { label: "Garage Estimate PDF", value: "Line sum Rs. 42,500 | Billed total Rs. 45,500 (diff Rs. 3,000)" },
          ],
          outputTitle: "Claims Workbench Brief (Sample data)",
          outputStatus: "Ready for Adjuster — Arithmetic Flag",
          outputRows: [
            { label: "Coverage Date Check", value: "Active policy confirmed deterministically", severity: "ok" },
            { label: "Invoice Arithmetic", value: "Estimate line items sum Rs. 3,000 below footer total — verify", severity: "warning" },
          ],
          notes: "Adjuster receives pre-checked arithmetic before approving repair payout.",
        },
        {
          id: "missing-report",
          label: "Incomplete Commercial Claim",
          inputTitle: "Sample FNOL Packet #CLM-SAMPLE-508",
          inputRows: [
            { label: "Uploaded Files", value: "Claim Form + Repair Quote" },
            { label: "Policy Rule", value: "Claims > threshold require Surveyor Assessment Note" },
          ],
          outputTitle: "Claims Workbench Brief (Sample data)",
          outputStatus: "Pending Required Document",
          outputRows: [
            { label: "Completeness Check", value: "Surveyor Assessment Note missing — prompt policyholder upload", severity: "warning" },
          ],
          notes: "Automates polite checklist follow-up without delaying file assignment.",
        },
      ],
    },
    useCases: {
      heading: "Insurance Workflows",
      subtitle: "Applicable across P&C claims, underwriting submissions, and broker portals.",
      items: [
        {
          id: "submission-triage",
          title: "Commercial Underwriting Intake",
          scenario: "Extract property schedules and loss runs from broker submission packets.",
          outcome: "Cleaner underwriting spreadsheets ready for risk pricing.",
        },
        {
          id: "claims-status",
          title: "Transparent Claimant Portals",
          scenario: "Show clear missing-document checklists to reduce status calls.",
          outcome: "Faster document turnaround from claimants and workshops.",
        },
      ],
    },
    integrations: {
      heading: "Claims & Core Policy Integrations",
      subtitle: "Integrates alongside existing policy administration cores.",
      systems: [
        { name: "Policy Core & Claims REST APIs", category: "Core Systems" },
        { name: "Broker Portal & Email Listeners", category: "Intake" },
        { name: "OCR & Document Layout Parsers", category: "Extraction" },
        { name: "Adjuster Audit Logs", category: "Governance" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does the solution deny claims automatically?",
        answer:
          "No. Automated logic organizes documents, verifies arithmetic, and surfaces checklist items while licensed claims adjusters retain decision authority.",
      },
    ],
  },
  {
    slug: "energy-intelligence",
    href: "/solutions/energy-intelligence",
    category: "industry",
    categoryLabel: "Industry Solution",
    title: "Energy Intelligence",
    shortDescription:
      "Site metering telemetry dashboards, solar/grid load anomaly detection, and multi-facility sustainability reporting.",
    icon: "zap",
    seo: {
      title: "Energy Intelligence & Multi-Site Metering Analytics Software",
      description:
        "Monitor smart meter telemetry, spot demand tariff spikes, and centralize plant energy reporting with Flyhii Energy Intelligence.",
    },
    hero: {
      eyebrow: "Industry Solution · Energy & Utilities",
      headline: "Energy Intelligence Across Distributed Plants, Solar & Meters",
      subheading:
        "Turn scattered SCADA logs, utility bills, and inverter feeds into unified load visibility, anomaly alerts, and shift energy reports.",
      primaryCtaLabel: "Explore Energy Platform",
      secondaryCtaLabel: "Inspect Load Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Hidden Peak-Demand Spikes & Manual Utility Spreadsheets",
        description:
          "Multi-site operations learn about off-hours HVAC waste or inverter underperformance weeks later when monthly utility bills arrive.",
      },
      solution: {
        title: "Real-Time Sub-Meter Telemetry & Bill Reconciliation",
        description:
          "Ingests interval meter readings alongside utility tariff schedules—flagging abnormal idle baseloads and reconciling billed demand charges.",
      },
      result: {
        title: "Timely Facility Interventions",
        description:
          "Plant managers isolate off-shift loads and degraded solar strings promptly using clear interval comparisons.",
        benchmark: {
          value: "15-minute interval anomaly evaluation across 50 simulated meters in our test/demo rig",
          environmentNote: "Measured in our internal test/demo environment.",
          methodologyNote:
            "Evaluated using synthetic 15-minute kWh time series comparing off-shift idle loads against 30-day rolling baselines.",
        },
      },
    },
    features: {
      heading: "Core Capabilities",
      subtitle: "Built for commercial campuses, industrial plants, and solar O&M teams.",
      items: [
        {
          id: "baseload-alerts",
          title: "Off-Hours Baseload Alerts",
          description:
            "Detects chillers, compressors, or lighting loads remaining active outside scheduled plant shifts.",
        },
        {
          id: "solar-pr",
          title: "Inverter & String Comparison",
          description:
            "Surfaces underperforming solar arrays normalized against adjacent co-located inverters.",
        },
        {
          id: "bill-ocr",
          title: "Utility Bill Extraction & Checks",
          description:
            "Parses monthly electricity invoices to check kVA demand penalties and power-factor charges.",
        },
        {
          id: "esg-exports",
          title: "Audit-Ready Energy Ledgers",
          description:
            "Generates verifiable Scope 2 site kWh totals backed by stored meter readings and bills.",
        },
      ],
    },
    howItWorks: {
      heading: "Energy Data Pipeline",
      subtitle: "Resilient ingestion across SCADA gateways and utility PDFs.",
      steps: [
        {
          stepNumber: "01",
          title: "Connect Sub-Meters & Inverters",
          description:
            "Ingests Modbus/MQTT/API interval telemetry plus monthly utility PDF invoices.",
        },
        {
          stepNumber: "02",
          title: "Align Tariffs & Shift Calendars",
          description:
            "Overlays time-of-day tariff bands and production shifts onto raw kW curves.",
        },
        {
          stepNumber: "03",
          title: "Flag Baseload & Demand Anomalies",
          description:
            "Notifies facility engineers when consumption drifts outside shift norms.",
        },
        {
          stepNumber: "04",
          title: "Publish Multi-Site Energy Reports",
          description:
            "Tracks facility kWh/unit benchmarks without manual spreadsheet compilation.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Plant Interval & Tariff Check",
      subtitle: "Preview how sample energy telemetry surfaces facility waste cleanly.",
      sampleBadge: "Sample data",
      disclaimer: "Simulated site meter figures displayed strictly as sample data.",
      scenarios: [
        {
          id: "night-baseload",
          label: "Sunday Off-Shift Baseload Spike",
          inputTitle: "Sample Sub-Meter Feed — Plant Unit-C",
          inputRows: [
            { label: "Schedule State", value: "Sunday Maintenance Shutdown (Target <= 45 kW)" },
            { label: "Observed Avg Load", value: "138 kW steady 02:00-06:00 AM on HVAC Main-2" },
          ],
          outputTitle: "Energy Alert Brief (Sample data)",
          outputStatus: "Actionable — Schedule Check Required",
          outputRows: [
            { label: "Baseload Drift", value: "93 kW above normal shutdown baseline on HVAC Main-2", severity: "warning" },
            { label: "Recommended Check", value: "Verify BMS Sunday timer override on Chiller Loop 2", severity: "ok" },
          ],
          notes: "Compares live sub-meter intervals against site shift calendars.",
        },
        {
          id: "pf-penalty",
          label: "Power Factor Bill Check",
          inputTitle: "Sample Utility Invoice #ELEC-DEMO-11",
          inputRows: [
            { label: "Billed Power Factor", value: "0.86 lagging (Tariff threshold >= 0.95)" },
            { label: "Recorded Demand", value: "610 kVA vs Contract 550 kVA" },
          ],
          outputTitle: "Bill Audit Notice (Sample data)",
          outputStatus: "Tariff Surcharge Flagged",
          outputRows: [
            { label: "Demand & PF Finding", value: "APFC capacitor bank inspection needed; demand overrun detected", severity: "warning" },
          ],
          notes: "Translates utility tariff surcharges into plain facility maintenance actions.",
        },
      ],
    },
    useCases: {
      heading: "Facility & Utility Use Cases",
      subtitle: "Practical energy oversight across distributed physical operations.",
      items: [
        {
          id: "industrial-plants",
          title: "Manufacturing Energy Visibility",
          scenario: "Correlate compressor and HVAC sub-meters with factory shift schedules.",
          outcome: "Pinpoint unnecessary idle equipment draw clearly.",
        },
        {
          id: "rooftop-solar",
          title: "Distributed Commercial Solar O&M",
          scenario: "Monitor 20+ rooftop inverter sites in a single operational alert console.",
          outcome: "Dispatch technicians based on verified output divergence.",
        },
      ],
    },
    integrations: {
      heading: "Metering & Facility Integrations",
      subtitle: "Hardware-agnostic cloud ingestion and analytics.",
      systems: [
        { name: "Modbus / MQTT Edge Gateways", category: "Meters" },
        { name: "Solar Inverter Cloud APIs", category: "Generation" },
        { name: "Time-Series SQL Databases", category: "Analytics" },
        { name: "Facility Alert Channels", category: "Operations" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Do you supply smart meter hardware?",
        answer:
          "No—we build the cloud telemetry platform, bill extraction pipeline, and alerting software on top of existing standard sub-meters and BMS gateways.",
      },
    ],
  },
];
