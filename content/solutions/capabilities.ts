import type { SolutionDetail } from "@/content/solutions/types";

export const capabilitySolutions: SolutionDetail[] = [
  {
    slug: "etl-pipeline-agent",
    href: "/solutions/etl-pipeline-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "ETL Pipeline Agent",
    shortDescription:
      "Automated schema drift detection, transformation synthesis, and pipeline triage across multi-source data ingestion flows.",
    icon: "database",
    seo: {
      title: "ETL Pipeline Agent | Automated Data Schema Validation & Triage",
      description:
        "Inspect schema drift, generate transformation checks, and triage failed data ingestion jobs with the Flyhii ETL Pipeline Agent.",
    },
    hero: {
      eyebrow: "AI Capability · Data Engineering",
      headline: "ETL Pipeline Agent for Resilient Multi-Source Ingestion",
      subheading:
        "Detect upstream schema changes early, validate batch payloads against strict target contracts, and route pipeline anomalies with clear diagnostic diffs.",
      primaryCtaLabel: "Request Agent Walkthrough",
      secondaryCtaLabel: "Try Interactive Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Silent Pipeline Breakage",
        description:
          "Upstream vendor CSVs, renamed JSON columns, and unexpected null values stall warehouse loads and force engineers to grep logs manually.",
      },
      solution: {
        title: "Contract-Aware Triage & Mapping",
        description:
          "The ETL Pipeline Agent compares incoming sample records against expected target schemas, classifies breaking changes, and drafts candidate SQL/Python mapping patches for approval.",
      },
      result: {
        title: "Faster Root-Cause Isolation",
        description:
          "Engineering teams inspect exact column diffs and quarantine invalid rows automatically rather than halting entire batch runs.",
        benchmark: {
          value: "94% schema-mismatch classification rate in our test/demo environment",
          environmentNote: "Measured in our internal test/demo environment (not a production SLA).",
          methodologyNote:
            "Evaluated across 50 synthetic CSV and nested JSON feeds seeded with column renames, date format shifts, and null spikes.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Built to assist data engineers without silently rewriting production tables.",
      items: [
        {
          id: "schema-drift",
          title: "Column & Type Drift Detection",
          description:
            "Flags renamed attributes, unexpected string-to-numeric coercions, and missing required fields before load.",
        },
        {
          id: "mapping-suggestions",
          title: "SQL & Python Mapping Proposals",
          description:
            "Drafts typed transformation expressions tied to your warehouse schema dictionary for engineer sign-off.",
        },
        {
          id: "dead-letter-quarantine",
          title: "Row-Level Quarantine Routing",
          description:
            "Splits malformed rows into inspectable dead-letter storage while letting clean partitions proceed.",
        },
        {
          id: "lineage-summary",
          title: "Plain-Language Runbook Notes",
          description:
            "Summarizes upstream error stack traces alongside affected downstream BI models or tables.",
        },
      ],
    },
    howItWorks: {
      heading: "How the ETL Pipeline Agent Works",
      subtitle: "Predictable validation checkpoints from ingestion to warehouse commit.",
      steps: [
        {
          stepNumber: "01",
          title: "Ingest & Profile Sample",
          description:
            "Reads header metadata and bounded row samples from object storage, SFTP, or webhook feeds.",
        },
        {
          stepNumber: "02",
          title: "Compare Against Schema Contract",
          description:
            "Checks types, nullability constraints, uniqueness keys, and referential expectations.",
        },
        {
          stepNumber: "03",
          title: "Triage & Draft Remediation",
          description:
            "Generates a structured diff and candidate adapter patch when drift is detected.",
        },
        {
          stepNumber: "04",
          title: "Engineer Review & Replay",
          description:
            "Approved rules replay quarantined batches idempotently into staging or target tables.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Schema Drift & Quarantine Check",
      subtitle:
        "Switch between synthetic feed scenarios to preview how the agent flags drift and prepares remediation.",
      sampleBadge: "Sample data",
      disclaimer:
        "All inputs and outputs below use fictional sample data solely to illustrate validation behavior.",
      scenarios: [
        {
          id: "vendor-invoice-csv",
          label: "Vendor Invoice CSV (Column Rename)",
          inputTitle: "Sample Inbound Payload (vendor_invoices_batch_418.csv)",
          inputRows: [
            { label: "Detected Headers", value: "inv_id, billed_dt, net_amt_usd, currency_iso" },
            { label: "Expected Headers", value: "invoice_id, invoice_date, amount_cents, currency" },
            { label: "Sample Row #1", value: "INV-9042 | 2026-11-18 | 1240.50 | USD" },
          ],
          outputTitle: "Agent Triage Output (Sample data)",
          outputStatus: "Action Required — Drift Quarantined",
          outputRows: [
            {
              label: "Detected Drift",
              value: "inv_id -> invoice_id; net_amt_usd (decimal) vs amount_cents (int)",
              severity: "warning",
            },
            {
              label: "Proposed Adapter",
              value: "CAST(ROUND(net_amt_usd * 100) AS BIGINT) AS amount_cents",
              severity: "ok",
            },
            {
              label: "Safe Guardrail",
              value: "Hold target table insert until data owner approves PR #draft-418",
              severity: "normal",
            },
          ],
          notes: "Zero live data affected; quarantine file queued for one-click replay once approved.",
        },
        {
          id: "iot-json-stream",
          label: "Telemetry JSON (Type Mismatch)",
          inputTitle: "Sample Event Stream (sensor_readings_node_07.json)",
          inputRows: [
            { label: "event_ts", value: "2026-11-19T08:14:00Z" },
            { label: "pressure_kpa", value: "\"N/A\" (expected float)" },
            { label: "unit_id", value: "SITE-HYD-12" },
          ],
          outputTitle: "Agent Triage Output (Sample data)",
          outputStatus: "Partial Quarantine — 1 Row Isolated",
          outputRows: [
            {
              label: "Validation Failure",
              value: "pressure_kpa received sentinel string \"N/A\" instead of float64",
              severity: "warning",
            },
            {
              label: "Suggested Transform",
              value: "Map non-numeric sentinels to NULL + flag sensor_calibration_check",
              severity: "ok",
            },
            {
              label: "Batch Impact",
              value: "99 valid sample records pass; 1 record routed to dead-letter table",
              severity: "normal",
            },
          ],
          notes: "Prevents batch crash caused by upstream firmware sentinel strings.",
        },
      ],
    },
    useCases: {
      heading: "Practical Use Cases",
      subtitle: "Applicable wherever multiple external partners feed core analytics.",
      items: [
        {
          id: "partner-feeds",
          title: "Multi-Vendor Commerce Feeds",
          scenario: "Standardize mismatched SKU, pricing, and inventory exports from suppliers.",
          outcome: "Clear per-vendor adapter templates with broken-row quarantine alerts.",
        },
        {
          id: "bi-staging",
          title: "Executive BI Staging Hygiene",
          scenario: "Catch missing foreign keys and currency mismatches before Power BI refresh.",
          outcome: "Eliminates blank dashboard cards caused by silent ingestion failures.",
        },
        {
          id: "legacy-migration",
          title: "Database Cutover Reconciliation",
          scenario: "Compare row hashes and null distributions during legacy-to-cloud migrations.",
          outcome: "Actionable mismatch reports prioritized by impacted business keys.",
        },
      ],
    },
    integrations: {
      heading: "Target Systems & Connectors",
      subtitle: "Connects cleanly into standard Python, SQL, and cloud storage ecosystems.",
      systems: [
        { name: "PostgreSQL & SQL Warehouses", category: "Databases" },
        { name: "AWS S3 & Azure Blob Storage", category: "Object Storage" },
        { name: "Python Batch Runners & Cron Jobs", category: "Orchestration" },
        { name: "REST Webhooks & SFTP Drops", category: "Ingestion" },
        { name: "Power BI Data Marts", category: "Reporting" },
        { name: "Git Pull Requests & Slack/Email Alerts", category: "Review Flow" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does the ETL Pipeline Agent alter production database schemas automatically?",
        answer:
          "No. By default it operates in propose-and-quarantine mode, generating typed transformation diffs and SQL migrations for engineer review before production tables change.",
      },
      {
        question: "How large a payload does the agent inspect during triage?",
        answer:
          "It samples bounded headers and failing row subsets rather than streaming full confidential datasets through external model endpoints.",
      },
      {
        question: "Can this run inside our private cloud VPC?",
        answer:
          "Yes, the validation runners and orchestrator deploy directly inside your AWS, Azure, or GCP environment.",
      },
    ],
  },
  {
    slug: "enterprise-strategy-agent",
    href: "/solutions/enterprise-strategy-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "Enterprise Strategy Agent",
    shortDescription:
      "Grounded executive Q&A and KPI variance synthesis across approved internal financial, operational, and planning documents.",
    icon: "compass",
    seo: {
      title: "Enterprise Strategy Agent | Cited KPI & Planning Synthesis",
      description:
        "Query approved internal operational metrics, budget notes, and strategic plans with source citations using Flyhii's Enterprise Strategy Agent.",
    },
    hero: {
      eyebrow: "AI Capability · Decision Intelligence",
      headline: "Enterprise Strategy Agent for Grounded Executive Synthesis",
      subheading:
        "Help leadership teams explore KPI variances, board notes, and departmental updates with direct source citations and strict role permissions.",
      primaryCtaLabel: "Schedule Executive Demo",
      secondaryCtaLabel: "View Sample Brief",
    },
    problemSolutionResult: {
      problem: {
        title: "Fragmented Management Reporting",
        description:
          "Quarterly metrics, project blockers, and market notes sit split across spreadsheets, slide decks, and departmental tools.",
      },
      solution: {
        title: "Citation-Locked Synthesis Over Approved Data",
        description:
          "Retrieves indexed KPI snapshots and strategy memos inside tenant permission boundaries, citing exact source tables and timestamps for every statement.",
      },
      result: {
        title: "Audit-Ready Management Briefings",
        description:
          "Executives trace every summary figure directly back to the underlying report without trusting unverified model guesses.",
        benchmark: {
          value: "100% source-link coverage in our test/demo environment",
          environmentNote: "Measured in our test/demo environment against curated sample decks.",
          methodologyNote:
            "Verified across 30 sample multi-department quarterly reports where every numeric claim required an explicit document chunk citation.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Designed for accuracy, role scoping, and traceability over speculation.",
      items: [
        {
          id: "citation-lock",
          title: "Mandatory Source Citations",
          description:
            "Refuses unsupported numeric extrapolations and links metrics back to source worksheets.",
        },
        {
          id: "role-scoping",
          title: "Departmental Permission Filtering",
          description:
            "Respects existing HR, Finance, and Operations read scopes before indexing or retrieval.",
        },
        {
          id: "variance-narratives",
          title: "Structured Variance Summaries",
          description:
            "Highlights quarter-over-quarter changes across cost centers or delivery milestones.",
        },
        {
          id: "exportable-memos",
          title: "Briefing Draft Exports",
          description:
            "Produces structured Markdown or report drafts with inline provenance annotations.",
        },
      ],
    },
    howItWorks: {
      heading: "How the Strategy Agent Operates",
      subtitle: "Permission-aware indexing paired with verified SQL and document lookups.",
      steps: [
        {
          stepNumber: "01",
          title: "Connect Approved Data Sources",
          description:
            "Index selected BI views, board memos, and OKR trackers with ACL metadata intact.",
        },
        {
          stepNumber: "02",
          title: "Normalize Period & Metric Definitions",
          description:
            "Attach canonical fiscal calendars and KPI formulas so queries agree on terminology.",
        },
        {
          stepNumber: "03",
          title: "Query with Scoped Retrieval",
          description:
            "Filter candidate sources by caller role before executing SQL queries or document search.",
        },
        {
          stepNumber: "04",
          title: "Deliver Cited Briefings",
          description:
            "Present side-by-side commentary, assumptions, and direct document references.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Quarterly Variance Briefing",
      subtitle: "Inspect how sample financial and operations notes combine into a cited brief.",
      sampleBadge: "Sample data",
      disclaimer:
        "Illustrative scenario using fictional company metrics labeled as sample data.",
      scenarios: [
        {
          id: "q3-cloud-margin",
          label: "Cloud Margin Review (Fictional Corp)",
          inputTitle: "Indexed Sample Sources (Fictional Holdings Ltd.)",
          inputRows: [
            { label: "Sample Report A", value: "Q3 Ops Ledger: Compute spend +18% QoQ in Region-B" },
            { label: "Sample Report B", value: "Eng Update: Unbounded staging GPU cluster left active" },
          ],
          outputTitle: "Generated Briefing (Sample data)",
          outputStatus: "2 Sources Cited",
          outputRows: [
            {
              label: "Primary Variance Driver",
              value: "Infrastructure cost increase links to idle Region-B staging GPUs [Report B].",
              severity: "warning",
            },
            {
              label: "Recommended Action",
              value: "Enable auto-shutdown schedules on non-prod clusters before Q4 plan.",
              severity: "ok",
            },
          ],
          notes: "Claims remain strictly scoped to the two indexed sample reports.",
        },
        {
          id: "delivery-capacity",
          label: "Delivery Utilization Check",
          inputTitle: "Indexed Sample Sources (Engineering PMO)",
          inputRows: [
            { label: "Sample Sheet 1", value: "Q4 Pipeline: 3 Enterprise ERP discovery requests" },
            { label: "Sample Sheet 2", value: "Roster Plan: 2 senior backend leads allocated to Migration-X" },
          ],
          outputTitle: "Generated Briefing (Sample data)",
          outputStatus: "Capacity Flag Raised",
          outputRows: [
            {
              label: "Bottleneck Check",
              value: "Senior backend availability tight until Migration-X stabilizes [Sheet 2].",
              severity: "warning",
            },
            {
              label: "Mitigation Note",
              value: "Stagger discovery kickoff dates across Q4 weeks 2 and 5 [Sheet 1].",
              severity: "ok",
            },
          ],
          notes: "No synthetic headcount numbers invented beyond retrieved sample sheets.",
        },
      ],
    },
    useCases: {
      heading: "Common Applications",
      subtitle: "Built for founders, COOs, CFOs, and strategy PMOs.",
      items: [
        {
          id: "board-prep",
          title: "Board & Leadership Packet Preparation",
          scenario: "Synthesize weekly project notes and operational KPIs before leadership syncs.",
          outcome: "Less spreadsheet stitching with verifiable provenance on every metric.",
        },
        {
          id: "post-merger-kb",
          title: "Cross-Unit Policy & Process Lookup",
          scenario: "Let department leads compare SOPs across divisions safely.",
          outcome: "Consistent answers without bypassing document access permissions.",
        },
        {
          id: "scenario-notes",
          title: "Planning Assumption Traceability",
          scenario: "Document which inputs support annual hiring or capex plans.",
          outcome: "Faster sensitivity reviews during quarterly re-forecasting.",
        },
      ],
    },
    integrations: {
      heading: "Supported Systems & Security",
      subtitle: "Pairs cleanly with enterprise warehouses and internal documentation stores.",
      systems: [
        { name: "Power BI & SQL Reporting Views", category: "Analytics" },
        { name: "SharePoint / Internal Document Stores", category: "Documents" },
        { name: "Salesforce Executive Reports", category: "CRM" },
        { name: "OAuth / SSO Identity Providers", category: "Access Control" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "How do you prevent confidential compensation or M&A files from leaking in chat?",
        answer:
          "Document chunks store source ACL metadata and are filtered server-side against the authenticated user's permissions prior to model context assembly.",
      },
      {
        question: "Does the agent invent strategy recommendations without underlying evidence?",
        answer:
          "Prompts and post-checks constrain outputs to retrieved facts and clearly mark analyst assumptions versus cited historical records.",
      },
    ],
  },
  {
    slug: "recruitment-agent",
    href: "/solutions/recruitment-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "Recruitment Agent",
    shortDescription:
      "Structured resume parsing, rubric-based candidate screening assistance, and interview scheduling workflows with human hiring control.",
    icon: "users",
    seo: {
      title: "Recruitment Agent | Structured Resume Screening & Rubric Workflows",
      description:
        "Standardize candidate evaluation against explicit role rubrics, extract verifiable skills cleanly, and coordinate interviews while keeping hiring decisions human-led.",
    },
    hero: {
      eyebrow: "AI Capability · Talent Operations",
      headline: "Recruitment Agent for Structured, Transparent Hiring Workflows",
      subheading:
        "Help hiring managers review high application volumes faster using explicit job rubrics, structured summaries, and bias-aware human sign-off.",
      primaryCtaLabel: "See Recruitment Workflow",
      secondaryCtaLabel: "Inspect Rubric Demo",
    },
    problemSolutionResult: {
      problem: {
        title: "Inconsistent Manual Resume Triage",
        description:
          "Recruiters spend hours reading unstandardized PDF resumes without consistent criteria across reviewers or engineering leads.",
      },
      solution: {
        title: "Criteria-First Extraction & Evidence Cards",
        description:
          "Maps submitted resumes strictly to manager-defined role criteria—surfacing verified skills, timeline gaps, and suggested interview probes without auto-rejecting applicants blindly.",
      },
      result: {
        title: "Faster Shortlist Calibration",
        description:
          "Interview panels receive comparable structured scorecards grounded directly in quoted resume evidence.",
        benchmark: {
          value: "Structured 6-field rubric extraction in < 4s/document in our test/demo environment",
          environmentNote: "Measured in our test/demo environment (not a hiring accuracy claim).",
          methodologyNote:
            "Tested on 25 synthetic anonymized PDF resumes scored against a predefined Full-Stack Engineer rubric.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Built around fair, explainable hiring assistance.",
      items: [
        {
          id: "rubric-matching",
          title: "Explicit Rubric Alignment",
          description:
            "Evaluates applicants strictly against must-have skills and domain criteria entered by your hiring team.",
        },
        {
          id: "evidence-quotes",
          title: "Quote-Backed Skill Summaries",
          description:
            "Links every extracted capability directly to the underlying project line on the candidate's CV.",
        },
        {
          id: "human-gate",
          title: "No Autonomous Auto-Rejection",
          description:
            "Presents ranked evidence queues so human recruiters retain final screening and shortlist decisions.",
        },
        {
          id: "interview-guides",
          title: "Role-Specific Question Guides",
          description:
            "Suggests practical technical follow-up prompts tailored to areas needing deeper validation.",
        },
      ],
    },
    howItWorks: {
      heading: "How the Recruitment Agent Works",
      subtitle: "Designed for ATS integration and panel consistency.",
      steps: [
        {
          stepNumber: "01",
          title: "Define Role Rubric",
          description:
            "Hiring manager sets required skills, optional strengths, and knockout compliance items.",
        },
        {
          stepNumber: "02",
          title: "Parse PDF Applications",
          description:
            "Extracts clean text, project chronology, and technical experience without storing protected attributes in scoring.",
        },
        {
          stepNumber: "03",
          title: "Review Evidence Matrix",
          description:
            "Recruiters inspect side-by-side evidence matches and missing-criteria notes.",
        },
        {
          stepNumber: "04",
          title: "Advance & Schedule Panel",
          description:
            "Approved candidates trigger structured interview prep packets and calendar invites.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Candidate Rubric Evaluation",
      subtitle: "Review how sample applicant profiles map against a Backend Engineer rubric.",
      sampleBadge: "Sample data",
      disclaimer: "Fictional sample applicant profiles used strictly for demonstration.",
      scenarios: [
        {
          id: "candidate-a",
          label: "Sample Applicant A (Backend Role)",
          inputTitle: "Fictional CV Excerpt — Candidate A",
          inputRows: [
            { label: "Target Role", value: "Mid-Level Backend Engineer (Python + PostgreSQL)" },
            { label: "Parsed Experience", value: "Built Django APIs, indexed Postgres tables, AWS ECS deploys" },
          ],
          outputTitle: "Structured Rubric Match (Sample data)",
          outputStatus: "Strong Evidence — Recommend Screen",
          outputRows: [
            { label: "Python / Django", value: "Verified in production API work", severity: "ok" },
            { label: "Distributed Queues", value: "Not explicitly stated on CV — probe in screen", severity: "warning" },
            { label: "Hiring Decision", value: "Queued for recruiter review (human final sign-off)", severity: "normal" },
          ],
          notes: "Scores never hide source text; interviewer receives a queue probe for queues.",
        },
        {
          id: "candidate-b",
          label: "Sample Applicant B (Frontend Pivot)",
          inputTitle: "Fictional CV Excerpt — Candidate B",
          inputRows: [
            { label: "Target Role", value: "Mid-Level Backend Engineer (Python + PostgreSQL)" },
            { label: "Parsed Experience", value: "React & CSS UI developer with intro Node scripts" },
          ],
          outputTitle: "Structured Rubric Match (Sample data)",
          outputStatus: "Partial Match — Review Fit",
          outputRows: [
            { label: "PostgreSQL / Python", value: "Missing primary SQL & Python backend evidence", severity: "warning" },
            { label: "UI Engineering", value: "Strong React background — consider for Frontend role", severity: "ok" },
          ],
          notes: "Surfaces adjacent role fit instead of silently discarding qualified engineers.",
        },
      ],
    },
    useCases: {
      heading: "Where Teams Use It",
      subtitle: "High-signal hiring assistance for technical and operational recruitment.",
      items: [
        {
          id: "eng-hiring",
          title: "Technical Screening Support",
          scenario: "Distill long developer CVs into verified stack experience and system ownership.",
          outcome: "Hiring leads prepare focused interviews instead of skimming formatting.",
        },
        {
          id: "campus-drives",
          title: "Graduate & Trainee Cohorts",
          scenario: "Group early-career applicants consistently by project fundamentals.",
          outcome: "Transparent evaluation across high-volume applicant batches.",
        },
      ],
    },
    integrations: {
      heading: "ATS & Productivity Connections",
      subtitle: "Integrates alongside existing hiring workflows.",
      systems: [
        { name: "ATS Candidate Webhooks", category: "Recruiting" },
        { name: "PDF Resume Storage Buckets", category: "Documents" },
        { name: "Team Calendar & Interview Scheduling", category: "Coordination" },
        { name: "Internal Role-Scoped HR Dashboards", category: "Governance" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does the Recruitment Agent automatically reject candidates?",
        answer:
          "No. We design hiring tools strictly as decision-support assistants where human recruiters review evidence summaries and approve every candidate status transition.",
      },
      {
        question: "How is applicant personal data protected?",
        answer:
          "Uploads stay scoped to your organization's storage and retention policy, with optional redaction of personal contact fields during blind technical rubric checks.",
      },
    ],
  },
  {
    slug: "call-center-voice-agent",
    href: "/solutions/call-center-voice-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "Call Center Voice Agent",
    shortDescription:
      "Conversational inbound triage, FAQ guidance, appointment capture, and live human handoff with structured post-call summaries.",
    icon: "phone-wave",
    seo: {
      title: "Call Center Voice Agent | Inbound Routing & Call Summarization",
      description:
        "Handle routine inbound inquiries, capture structured caller details, escalate cleanly to live agents, and log clean CRM call summaries.",
    },
    hero: {
      eyebrow: "AI Capability · Customer Operations",
      headline: "Call Center Voice Agent With Seamless Live Escalation",
      subheading:
        "Assist support desks with natural inbound triage, structured intake capture, and instant call transcripts handed cleanly to your human specialists.",
      primaryCtaLabel: "Hear Workflow Options",
      secondaryCtaLabel: "Inspect Call Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Long Hold Queues & Manual Call Notes",
        description:
          "Agents repeat basic identity verification and intake questions on every call, then spend post-call minutes typing CRM wrap-up notes.",
      },
      solution: {
        title: "Guided Voice Intake & Warm Transfers",
        description:
          "Answers routine status inquiries cleanly, captures caller intent and reference numbers conversationally, and transfers warm context to live agents whenever empathy or exceptions arise.",
      },
      result: {
        title: "Consistent Intake & Faster Wrap-Up",
        description:
          "Live representatives start escalated calls with caller intent and verification status already populated on screen.",
        benchmark: {
          value: "Median ~1.1s turn-response latency in our test/demo environment",
          environmentNote: "Measured in our synthetic test/demo environment over broadband WebRTC/SIP audio.",
          methodologyNote:
            "Tested across 20 scripted multi-turn English support dialogs; live PSTN cellular variance applies.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Built around clarity, polite interruption handling, and warm escalation.",
      items: [
        {
          id: "warm-handoff",
          title: "Policy-Driven Human Escalation",
          description:
            "Detects frustration, billing disputes, or complex requests and routes live with full context.",
        },
        {
          id: "crm-wrapup",
          title: "Structured Post-Call Summaries",
          description:
            "Extracts reason code, caller callback number, and action items into ticket schemas.",
        },
        {
          id: "bounded-scripts",
          title: "Grounded Knowledge Guardrails",
          description:
            "Speaks strictly from approved policy documents—no improvised fee waivers or promises.",
        },
        {
          id: "multilingual-roadmap",
          title: "Regional Language Support Options",
          description:
            "Configurable voice and transcription pipelines tailored for Indian and global caller accents.",
        },
      ],
    },
    howItWorks: {
      heading: "Call Handling Architecture",
      subtitle: "Low-latency streaming audio connected cleanly to telephony and CRM webhooks.",
      steps: [
        {
          stepNumber: "01",
          title: "Inbound Greeting & Disclosure",
          description:
            "Greets callers transparently and identifies the request category or order ID.",
        },
        {
          stepNumber: "02",
          title: "Verified Knowledge Lookup",
          description:
            "Fetches read-only order status, scheduling slots, or branch hours via authenticated APIs.",
        },
        {
          stepNumber: "03",
          title: "Conditional Live Transfer",
          description:
            "Hands off immediately to an available human representative when caller requests or policy dictates.",
        },
        {
          stepNumber: "04",
          title: "Structured Ticket Logging",
          description:
            "Saves call transcript summary, disposition tag, and consent audit metadata.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Inbound Support Triage",
      subtitle: "See how sample caller transcripts convert into routing decisions and CRM notes.",
      sampleBadge: "Sample data",
      disclaimer: "Simulated fictional caller scenarios for demonstration only.",
      scenarios: [
        {
          id: "appointment-reschedule",
          label: "Routine Slot Reschedule",
          inputTitle: "Sample Call Excerpt (Fictional Clinic Line)",
          inputRows: [
            { label: "Caller Utterance", value: "\"Hi, I need to move my Friday morning visit #BK-402 to Monday afternoon.\"" },
            { label: "Policy Check", value: "Standard reschedule allowed > 24h prior" },
          ],
          outputTitle: "Agent Decision & Wrap-Up (Sample data)",
          outputStatus: "Resolved via API Booking Tool",
          outputRows: [
            { label: "Action Taken", value: "Offered 2 verified Monday slots; caller confirmed 2:30 PM", severity: "ok" },
            { label: "CRM Wrap-Up", value: "Disposition: Rescheduled | Booking #BK-402 | SMS queued", severity: "normal" },
          ],
          notes: "Caller explicitly informed they are interacting with an automated assistant.",
        },
        {
          id: "billing-dispute",
          label: "Escalated Billing Dispute",
          inputTitle: "Sample Call Excerpt (Fictional Billing Queue)",
          inputRows: [
            { label: "Caller Utterance", value: "\"I was billed twice for invoice #INV-771 and want a supervisor.\"" },
            { label: "Escalation Trigger", value: "Keyword: 'billed twice' + 'supervisor'" },
          ],
          outputTitle: "Agent Decision & Wrap-Up (Sample data)",
          outputStatus: "Immediate Warm Transfer Triggered",
          outputRows: [
            { label: "Escalation", value: "Transferred cleanly to Billing Tier-2 agent queue", severity: "warning" },
            { label: "Screen-Pop Note", value: "Caller verified Ref #INV-771; potential duplicate charge flagged", severity: "ok" },
          ],
          notes: "Prevents frustrating loops when empathetic human intervention is needed.",
        },
      ],
    },
    useCases: {
      heading: "Practical Applications",
      subtitle: "Ideal for appointment desks, logistics status lines, and IT helpdesks.",
      items: [
        {
          id: "after-hours-intake",
          title: "After-Hours Request Capture",
          scenario: "Record urgent maintenance or logistics callbacks outside office hours.",
          outcome: "Structured morning dispatch queue ready when teams arrive.",
        },
        {
          id: "status-deflection",
          title: "Order & Dispatch Status Checks",
          scenario: "Let callers verify verified shipment milestones without waiting in hold queues.",
          outcome: "Reduces repetitive lookup interruptions for support specialists.",
        },
      ],
    },
    integrations: {
      heading: "Telephony & CRM Integrations",
      subtitle: "Connects cleanly via SIP/WebRTC and webhook-driven CRM APIs.",
      systems: [
        { name: "SIP Trunking & Cloud Telephony Bridges", category: "Voice" },
        { name: "Salesforce & Helpdesk Ticket APIs", category: "CRM" },
        { name: "Calendar & Booking Endpoints", category: "Scheduling" },
        { name: "Transcript Audit Storage", category: "Compliance" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does the voice agent pretend to be human?",
        answer:
          "No. Following responsible AI practices, we configure greetings to clearly identify the automated assistant and offer straightforward escalation to a live person.",
      },
      {
        question: "How is call audio and transcript privacy handled?",
        answer:
          "Recordings and transcripts stay in encrypted storage governed by your retention schedule, with configurable PCI/PII redaction before analytics indexing.",
      },
    ],
  },
  {
    slug: "law-agent",
    href: "/solutions/law-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "Law Agent",
    shortDescription:
      "Playbook-guided contract clause extraction, NDA comparison, and citation-linked legal research assistance for counsel review.",
    icon: "scale",
    seo: {
      title: "Law Agent | Contract Playbook Comparison & Clause Review Assistance",
      description:
        "Speed up internal first-pass NDA and MSA reviews by flagging non-standard clauses against your firm playbook with page-cited redlines.",
    },
    hero: {
      eyebrow: "AI Capability · Legal Operations",
      headline: "Law Agent for Playbook-Guided Contract Review",
      subheading:
        "Compare third-party agreements against your organization's approved clause playbook, pinpoint deviations with page citations, and prepare clean counsel notes.",
      primaryCtaLabel: "Request Legal Ops Demo",
      secondaryCtaLabel: "Inspect Clause Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Repetitive First-Pass Redlining",
        description:
          "Legal and procurement teams re-check routine indemnity, governing law, and notice clauses manually across dozens of vendor contracts.",
      },
      solution: {
        title: "Side-by-Side Playbook Deviation Checks",
        description:
          "Maps uploaded DOCX/PDF contracts clause by clause against approved fallback wording—highlighting omissions and risk variances for attorney determination.",
      },
      result: {
        title: "Structured Counsel Briefs — Never Unreviewed Advice",
        description:
          "Attorneys retain full legal judgment while spending less time locating mismatched boilerplate.",
        benchmark: {
          value: "91% clause-boundary recall in our test/demo environment",
          environmentNote: "Measured in our test/demo environment (not legal advice).",
          methodologyNote:
            "Evaluated over 20 synthetic NDA and SaaS vendor templates checked against a 12-rule sample playbook.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Built as an attorney review accelerator—never an autonomous sign-off tool.",
      items: [
        {
          id: "playbook-rules",
          title: "Custom Playbook Policy Matrix",
          description:
            "Check vendor contracts against preferred positions, acceptable fallbacks, and escalate triggers.",
        },
        {
          id: "page-citations",
          title: "Exact Clause & Section Pinpointing",
          description:
            "Links every flagged issue directly to the numbered section and quoted text in the draft.",
        },
        {
          id: "fallback-drafts",
          title: "Approved Fallback Suggestions",
          description:
            "Proposes pre-approved alternative wording from your counsel clause library for faster redlining.",
        },
        {
          id: "tenant-privacy",
          title: "Zero Training on Client Documents",
          description:
            "Contract uploads are processed within isolated cloud infrastructure without public model training.",
        },
      ],
    },
    howItWorks: {
      heading: "Contract Review Flow",
      subtitle: "Four transparent stages from draft intake to counsel redline.",
      steps: [
        {
          stepNumber: "01",
          title: "Upload Playbook & Draft",
          description:
            "Ingest company clause standards alongside incoming vendor PDF or DOCX contracts.",
        },
        {
          stepNumber: "02",
          title: "Segment & Classify Clauses",
          description:
            "Identify liability caps, IP ownership, confidentiality terms, and jurisdiction clauses.",
        },
        {
          stepNumber: "03",
          title: "Flag Policy Variances",
          description:
            "Highlight missing protections or unfavorable durations against playbook thresholds.",
        },
        {
          stepNumber: "04",
          title: "Attorney Review & Export",
          description:
            "Legal counsel reviews suggested notes and exports tracked annotations.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Playbook Clause Check",
      subtitle: "Preview how sample vendor language compares against an illustrative playbook rule.",
      sampleBadge: "Sample data",
      disclaimer:
        "Contains fictional sample contract wording; does not constitute legal advice.",
      scenarios: [
        {
          id: "nda-term",
          label: "Sample NDA Confidentiality Term",
          inputTitle: "Sample Draft Excerpt (Vendor NDA §4.2)",
          inputRows: [
            { label: "Playbook Standard", value: "Confidentiality survives 3 years post-termination" },
            { label: "Draft Clause", value: "\"Obligations expire 6 months following agreement termination.\"" },
          ],
          outputTitle: "Playbook Check Result (Sample data)",
          outputStatus: "Deviation Flagged — Counsel Review",
          outputRows: [
            { label: "Variance", value: "Survival period 6 months < playbook minimum 36 months", severity: "warning" },
            { label: "Fallback Clause", value: "Insert approved 3-year survival text (Playbook Ref #NDA-04)", severity: "ok" },
          ],
          notes: "Requires human attorney approval before issuing redlines.",
        },
        {
          id: "governing-law",
          label: "Jurisdiction Verification",
          inputTitle: "Sample Draft Excerpt (Service Addendum §11)",
          inputRows: [
            { label: "Playbook Standard", value: "Preferred jurisdiction: Telangana, India" },
            { label: "Draft Clause", value: "\"Governed by the laws of Hyderabad, Telangana, India.\"" },
          ],
          outputTitle: "Playbook Check Result (Sample data)",
          outputStatus: "Compliant with Standard",
          outputRows: [
            { label: "Match Status", value: "Matches preferred venue requirement", severity: "ok" },
          ],
          notes: "Marked verified to save attorney reading time on compliant sections.",
        },
      ],
    },
    useCases: {
      heading: "Practical Applications",
      subtitle: "Helping in-house counsel and procurement triage commercial volume.",
      items: [
        {
          id: "nda-intake",
          title: "High-Volume NDA Screening",
          scenario: "Check mutual/unilateral NDAs before sales engineering calls.",
          outcome: "Faster contract turnaround without overlooking IP traps.",
        },
        {
          id: "vendor-dpas",
          title: "Vendor Security & Notice Audits",
          scenario: "Verify breach notification timelines and sub-processor rules across SaaS agreements.",
          outcome: "Clear checklist matrix stored cleanly alongside procurement records.",
        },
      ],
    },
    integrations: {
      heading: "Legal Tech & Storage Integrations",
      subtitle: "Integrates smoothly with document stores and procurement intake tools.",
      systems: [
        { name: "DOCX & OCR PDF Pipelines", category: "Documents" },
        { name: "SharePoint & Private S3 Vaults", category: "Storage" },
        { name: "Procurement Approval Workflows", category: "Operations" },
        { name: "Single Sign-On & Audit Trails", category: "Governance" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does the Law Agent replace legal counsel or provide legal advice?",
        answer:
          "No. It is strictly a contract comparison and summarization aid calibrated to rules written by your qualified legal counsel.",
      },
      {
        question: "Are uploaded vendor contracts used to train shared AI models?",
        answer:
          "No. Production deployments isolate documents within customer-controlled infrastructure and zero-retention API configurations.",
      },
    ],
  },
  {
    slug: "edi-agent",
    href: "/solutions/edi-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "EDI Agent",
    shortDescription:
      "Automated X12/EDIFACT syntax checks, partner segment translation, and exception resolution queues for supply chain and B2B operations.",
    icon: "repeat",
    seo: {
      title: "EDI Agent | X12 & EDIFACT Parsing, Validation & Exception Triage",
      description:
        "Translate EDI purchase orders, ASNs, and invoices into clean ERP JSON while catching partner segment errors early.",
    },
    hero: {
      eyebrow: "AI Capability · B2B Data Exchange",
      headline: "EDI Agent for Clear X12 / EDIFACT Validation & Triage",
      subheading:
        "Bridge cryptic trading-partner EDI segments and modern REST ERP workflows—explaining rejected 997/850/810 payloads in plain English.",
      primaryCtaLabel: "Discuss EDI Workflows",
      secondaryCtaLabel: "Test Sample EDI View",
    },
    problemSolutionResult: {
      problem: {
        title: "Cryptic Partner Rejections",
        description:
          "Operations analysts lose hours decoding raw ISA/GS/ST segment errors whenever trading partners alter qualifier codes or ship-to formats.",
      },
      solution: {
        title: "Deterministic Parser + Intelligent Exception Translator",
        description:
          "Runs strict grammar checks on X12/EDIFACT envelopes first, maps clean transactions to typed JSON, and highlights partner-specific anomalies clearly.",
      },
      result: {
        title: "Faster Trading-Partner Onboarding",
        description:
          "Support analysts resolve shipment and invoice mismatches quickly without waiting on senior EDI specialists for every syntax flag.",
        benchmark: {
          value: "100% deterministic X12 envelope parse validity in our test/demo suite",
          environmentNote: "Measured in our internal test/demo harness on sample 850/810 payloads.",
          methodologyNote:
            "Verified across 40 synthetic EDI X12 documents combining valid baseline flows and 15 injected segment errors.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Strict standards parsing paired with practical operations UX.",
      items: [
        {
          id: "x12-edifact",
          title: "X12 & EDIFACT Segment Parsing",
          description:
            "Normalizes 850 Orders, 856 ASNs, 810 Invoices, and 997 Acknowledgements into clean typed schemas.",
        },
        {
          id: "plain-errors",
          title: "Human-Readable Reject Diagnosis",
          description:
            "Translates segment line offsets into plain explanations like missing GTIN-14 check digits.",
        },
        {
          id: "partner-maps",
          title: "Partner Companion Guide Rules",
          description:
            "Tracks per-retailer or carrier qualifier variations cleanly in versioned configurations.",
        },
        {
          id: "erp-bridge",
          title: "Bidirectional ERP Webhook Sync",
          description:
            "Converts ERP JSON status updates cleanly back into compliant outbound EDI envelopes.",
        },
      ],
    },
    howItWorks: {
      heading: "EDI Processing Pipeline",
      subtitle: "Zero black-box guesswork on financial or shipping payloads.",
      steps: [
        {
          stepNumber: "01",
          title: "Envelope & Grammar Parse",
          description:
            "Validates ISA/GS/ST control numbers, segment terminators, and checksums deterministically.",
        },
        {
          stepNumber: "02",
          title: "Companion Rule Verification",
          description:
            "Checks partner-required qualifiers, SKU master references, and quantity math.",
        },
        {
          stepNumber: "03",
          title: "Exception Explanation",
          description:
            "Drafts clean fix instructions when segment elements fail partner validation.",
        },
        {
          stepNumber: "04",
          title: "ERP Sync & 997 Ack",
          description:
            "Commits valid records via API and logs functional acknowledgement status.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: EDI 850 / 810 Validation",
      subtitle: "Inspect how raw EDI excerpts convert into readable ERP status.",
      sampleBadge: "Sample data",
      disclaimer: "Fictional EDI segments displayed strictly as illustrative sample data.",
      scenarios: [
        {
          id: "edi-850-missing-uom",
          label: "EDI 850 PO (Qualifier Variance)",
          inputTitle: "Sample EDI 850 Segment Excerpt",
          inputRows: [
            { label: "BEG Segment", value: "BEG*00*NE*PO-90124**20261119~" },
            { label: "PO1 Segment", value: "PO1*1*24*BX*18.50**UP*00123456789012~" },
            { label: "Partner Rule", value: "Partner ACME-SAMPLE expects UOM 'EA', not 'BX'" },
          ],
          outputTitle: "EDI Validation Report (Sample data)",
          outputStatus: "Exception Queue — Line 1 UOM Mismatch",
          outputRows: [
            { label: "Segment Error", value: "PO1-03 unit code 'BX' rejected by ACME-SAMPLE guide", severity: "warning" },
            { label: "Suggested Action", value: "Confirm pack conversion ratio or notify partner coordinator", severity: "ok" },
          ],
          notes: "Control numbers validated deterministically before companion check.",
        },
        {
          id: "edi-810-clean",
          label: "EDI 810 Invoice (Valid)",
          inputTitle: "Sample EDI 810 Segment Excerpt",
          inputRows: [
            { label: "BIG Segment", value: "BIG*20261119*INV-3321*20261115*PO-90124~" },
            { label: "TDS Total", value: "TDS*44400~ ($444.00 matching 24 x $18.50)" },
          ],
          outputTitle: "EDI Validation Report (Sample data)",
          outputStatus: "Passed — Ready for ERP Posting",
          outputRows: [
            { label: "Line Reconciliation", value: "Invoice total matches PO amount and line sums", severity: "ok" },
            { label: "Outbound Sync", value: "Mapped to /api/erp/invoices/inbound JSON", severity: "normal" },
          ],
          notes: "Deterministic arithmetic verification prevents mismatched invoice posts.",
        },
      ],
    },
    useCases: {
      heading: "Where EDI Agent Helps",
      subtitle: "Built for distributors, 3PL providers, and manufacturing operations.",
      items: [
        {
          id: "retail-chargebacks",
          title: "ASN Compliance Pre-Checks",
          scenario: "Validate EDI 856 advance ship notices before truck dispatch.",
          outcome: "Catch missing SSCC or carrier codes prior to partner rejection.",
        },
        {
          id: "erp-reconcile",
          title: "ERP-to-Partner Status Visibility",
          scenario: "Let customer service track EDI order flow inside a simple web dashboard.",
          outcome: "Eliminates manual inbox checks for AS2/SFTP error dumps.",
        },
      ],
    },
    integrations: {
      heading: "Supported Protocols & Targets",
      subtitle: "Fits seamlessly alongside AS2, SFTP, and modern ERP APIs.",
      systems: [
        { name: "AS2 & Managed SFTP Gateways", category: "Transport" },
        { name: "X12 / EDIFACT Schemas", category: "Standards" },
        { name: "ERP & WMS REST APIs", category: "Execution" },
        { name: "Operations Exception UI", category: "Review" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does an LLM parse raw EDI numbers?",
        answer:
          "No. A strict deterministic grammar parser splits segments, validates control counts, and checks totals mathematically. AI is used only to summarize errors and suggest mapping fixes.",
      },
      {
        question: "Can we configure custom rules per trading partner?",
        answer:
          "Yes—each partner carries its own versioned validation ruleset mapped cleanly in Git.",
      },
    ],
  },
  {
    slug: "aqua-agent",
    href: "/solutions/aqua-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "Aqua Agent",
    shortDescription:
      "Water quality telemetry monitoring, aquaculture & municipal sensor alerting, and structured field action logs.",
    icon: "droplets",
    seo: {
      title: "Aqua Agent | Water Quality Telemetry & Aquaculture Operations AI",
      description:
        "Monitor dissolved oxygen, pH, salinity, and treatment logs with real-time threshold alerts and operator guidance via Flyhii Aqua Agent.",
    },
    hero: {
      eyebrow: "AI Capability · Water & Aquaculture Intelligence",
      headline: "Aqua Agent for Continuous Water Telemetry & Field Alerts",
      subheading:
        "Aggregate sensor readings across ponds, tanks, or water treatment zones—detecting drift early and guiding technicians with structured response checklists.",
      primaryCtaLabel: "Explore Aqua Telemetry",
      secondaryCtaLabel: "Inspect Sensor Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Reactive Pond & Treatment Checks",
        description:
          "Manual logbooks and fragmented sensor feeds delay responses to dissolved-oxygen drops, pH swings, or pump faults overnight.",
      },
      solution: {
        title: "Threshold Rules + Contextual Operator Briefs",
        description:
          "Ingests IoT sensor streams and manual field tests into one dashboard, correlating multi-parameter anomalies with recommended inspection actions.",
      },
      result: {
        title: "Clearer Early Warnings for Operators",
        description:
          "Farm supervisors and utility technicians spot gradual parameter drift before critical stock or treatment thresholds breach.",
        benchmark: {
          value: "Alert rule dispatch within < 5s of ingested threshold breach in our test/demo setup",
          environmentNote: "Measured in our test/demo environment using simulated telemetry payloads.",
          methodologyNote:
            "Evaluated over synthetic 1-minute sensor MQTT streams across 10 simulated pond zones.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Built for aquaculture farms, hatcheries, and water operations teams.",
      items: [
        {
          id: "multi-param",
          title: "Multi-Parameter Sensor Correlation",
          description:
            "Tracks dissolved oxygen, temperature, pH, ammonia/salinity logs, and sensor battery health.",
        },
        {
          id: "field-checklists",
          title: "Guided Technician Checklists",
          description:
            "Pairs threshold alerts with equipment inspection steps like aerator checks or probe calibration.",
        },
        {
          id: "offline-sync",
          title: "Mobile Field Log Support",
          description:
            "Allows operators in low-connectivity zones to log manual strip readings and sync later.",
        },
        {
          id: "harvest-reports",
          title: "Cycle-Level Parameter Summaries",
          description:
            "Exports clean parameter histories for compliance audits and seasonal review.",
        },
      ],
    },
    howItWorks: {
      heading: "How Aqua Agent Operates",
      subtitle: "Clean telemetry pipeline from edge probe to supervisor alert.",
      steps: [
        {
          stepNumber: "01",
          title: "Ingest Probe & Manual Data",
          description:
            "Collects MQTT/HTTP sensor telemetry alongside technician test entries.",
        },
        {
          stepNumber: "02",
          title: "Sanity Check & Calibration Guard",
          description:
            "Distinguishes sudden probe disconnects or flatlines from gradual water parameter shifts.",
        },
        {
          stepNumber: "03",
          title: "Evaluate Multi-Metric Rules",
          description:
            "Combines deterministic threshold rules with diurnal trend comparison.",
        },
        {
          stepNumber: "04",
          title: "Dispatch Alert & Log Outcome",
          description:
            "Sends WhatsApp/SMS/app notifications and records operator corrective action.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Pond Sensor Anomaly Check",
      subtitle: "Test how sample water quality readings generate clear operator guidance.",
      sampleBadge: "Sample data",
      disclaimer: "Simulated aquaculture sensor telemetry solely for demonstration.",
      scenarios: [
        {
          id: "do-night-dip",
          label: "Pre-Dawn Dissolved Oxygen Dip",
          inputTitle: "Sample Telemetry — Pond Zone B4",
          inputRows: [
            { label: "Dissolved Oxygen (DO)", value: "3.1 mg/L (target >= 4.5 mg/L)" },
            { label: "Water Temperature", value: "30.4 °C" },
            { label: "Aerator Relay Status", value: "Unit-2 Current Drop Detected" },
          ],
          outputTitle: "Aqua Agent Alert Brief (Sample data)",
          outputStatus: "High Priority — Dispatch Technician",
          outputRows: [
            { label: "Correlated Diagnosis", value: "Rapid DO decline matches Unit-2 aerator power drop", severity: "warning" },
            { label: "Immediate Checklist", value: "1) Inspect Unit-2 breaker; 2) Activate backup paddlewheel", severity: "ok" },
          ],
          notes: "Correlates equipment relay state with water probe trends cleanly.",
        },
        {
          id: "probe-flatline",
          label: "Suspected Sensor Drift / Fault",
          inputTitle: "Sample Telemetry — Tank T2",
          inputRows: [
            { label: "pH Probe Reading", value: "14.00 constant for 18 mins" },
            { label: "Neighboring Tank T1", value: "pH 7.82 steady (shared source header)" },
          ],
          outputTitle: "Aqua Agent Alert Brief (Sample data)",
          outputStatus: "Maintenance Notice — Check Probe",
          outputRows: [
            { label: "Fault Classification", value: "Out-of-range constant likely indicates probe fault, not chemical spike", severity: "warning" },
            { label: "Action", value: "Verify with handheld meter and rinse/recalibrate T2 pH probe", severity: "ok" },
          ],
          notes: "Avoids false emergency dosing alarms when hardware probes glitch.",
        },
      ],
    },
    useCases: {
      heading: "Where Aqua Agent Fits",
      subtitle: "Adaptable across coastal aquaculture, recirculating systems, and water utilities.",
      items: [
        {
          id: "shrimp-fish-farms",
          title: "Multi-Pond Aquaculture Operations",
          scenario: "Give farm supervisors one view across pond aerators, DO probes, and feed logs.",
          outcome: "Earlier response during high-temperature or overnight oxygen dips.",
        },
        {
          id: "etp-stp-plants",
          title: "Industrial Water Treatment Monitoring",
          scenario: "Track effluent turbidity and dosing readiness across shifts.",
          outcome: "Structured digital shift logs replacing paper clipboards.",
        },
      ],
    },
    integrations: {
      heading: "Telemetry & Alert Channels",
      subtitle: "Vendor-agnostic ingestion for standard industrial water sensors.",
      systems: [
        { name: "MQTT & HTTP Sensor Gateways", category: "IoT Telemetry" },
        { name: "Time-Series SQL Storage", category: "Data" },
        { name: "WhatsApp / Email / SMS Alerts", category: "Notifications" },
        { name: "Power BI & Exportable Audit CSVs", category: "Reporting" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Do you supply physical water quality sensors?",
        answer:
          "We build the software platform, telemetry ingestion, and alerting agent, integrating cleanly with standard Modbus/MQTT/HTTP gateway hardware you deploy on site.",
      },
      {
        question: "Does the agent trigger chemical dosing pumps unattended?",
        answer:
          "Out of the box, Aqua Agent issues alerts and operator checklists so trained technicians verify conditions before altering dosing equipment.",
      },
    ],
  },
  {
    slug: "trade-agent",
    href: "/solutions/trade-agent",
    category: "capability",
    categoryLabel: "AI Capability",
    title: "Trade Agent",
    shortDescription:
      "Cross-border shipment document cross-checks, HS classification support, and export/import compliance readiness workflows.",
    icon: "globe",
    seo: {
      title: "Trade Agent | Cross-Border Document Checks & Trade Compliance Workflows",
      description:
        "Catch invoice, packing list, and bill-of-lading mismatches early and assist HS code verification with Flyhii Trade Agent.",
    },
    hero: {
      eyebrow: "AI Capability · Global Trade Operations",
      headline: "Trade Agent for Export & Import Document Consistency",
      subheading:
        "Cross-verify commercial invoices, packing lists, certificates of origin, and HS classifications before customs filing delays shipments at port.",
      primaryCtaLabel: "Explore Trade Workflows",
      secondaryCtaLabel: "View Document Sample",
    },
    problemSolutionResult: {
      problem: {
        title: "Costly Customs Holds From Paperwork Mismatches",
        description:
          "Discrepancies in gross weight, Incoterms, or line-item descriptions across invoices and bills of lading cause demurrage delays.",
      },
      solution: {
        title: "Automated Cross-Document Reconciliation",
        description:
          "Compares extracted line items across shipment packet PDFs, flags numeric or Incoterm conflicts, and surfaces HS duty lookup notes for licensed brokers.",
      },
      result: {
        title: "Pre-Clearance Readiness Packets",
        description:
          "Export coordinators resolve document typos before containers reach port rather than scrambling after a customs query.",
        benchmark: {
          value: "95% field-mismatch detection in our test/demo packet set",
          environmentNote: "Measured in our test/demo environment using synthetic trade documents.",
          methodologyNote:
            "Evaluated across 25 paired synthetic Invoice + Packing List + BOL packets containing planted weight, quantity, and currency variances.",
        },
      },
    },
    features: {
      heading: "Key Capabilities",
      subtitle: "Built to reduce avoidable clerical errors across international shipments.",
      items: [
        {
          id: "doc-cross-check",
          title: "Three-Way Document Matching",
          description:
            "Reconciles totals, net/gross weights, HS prefixes, and consignee details across shipment sets.",
        },
        {
          id: "hs-assist",
          title: "HS Classification Research Assist",
          description:
            "Suggests candidate tariff chapters with material rationale for human customs broker sign-off.",
        },
        {
          id: "incoterms-check",
          title: "Incoterm & Currency Verification",
          description:
            "Confirms alignment between sales contract terms and freight charges billed on invoices.",
        },
        {
          id: "broker-packet",
          title: "Exception Summary Packets",
          description:
            "Compiles clear pre-clearance checklists ready to share with freight forwarders.",
        },
      ],
    },
    howItWorks: {
      heading: "Trade Document Pipeline",
      subtitle: "Structured extraction and deterministic math reconciliation.",
      steps: [
        {
          stepNumber: "01",
          title: "Ingest Shipment Packet",
          description:
            "Collects Commercial Invoice, Packing List, and Draft Bill of Lading PDFs.",
        },
        {
          stepNumber: "02",
          title: "Extract & Normalize Fields",
          description:
            "Standardizes weights, carton counts, SKU codes, and port identifiers.",
        },
        {
          stepNumber: "03",
          title: "Run Cross-Document Checks",
          description:
            "Applies mathematical tolerances and required regulatory field validation.",
        },
        {
          stepNumber: "04",
          title: "Broker Review & Release",
          description:
            "Flags variances to trade coordinators before customs broker submission.",
        },
      ],
    },
    interactiveDemo: {
      heading: "Interactive Sample: Pre-Shipment Packet Audit",
      subtitle: "Explore how sample export documents are checked before filing.",
      sampleBadge: "Sample data",
      disclaimer: "Fictional exporter and shipment details provided strictly as sample data.",
      scenarios: [
        {
          id: "weight-mismatch",
          label: "Packing List vs. BOL Variance",
          inputTitle: "Sample Export Packet #EXP-2026-88",
          inputRows: [
            { label: "Commercial Invoice", value: "240 Cartons | FOB Nhava Sheva | USD 18,400" },
            { label: "Packing List", value: "240 Cartons | Gross Wt: 3,120 kg" },
            { label: "Draft Bill of Lading", value: "240 Cartons | Gross Wt: 2,980 kg" },
          ],
          outputTitle: "Trade Agent Audit (Sample data)",
          outputStatus: "Hold — Gross Weight Mismatch",
          outputRows: [
            { label: "Weight Variance", value: "Packing List (3,120 kg) differs from BOL (2,980 kg) by 140 kg", severity: "warning" },
            { label: "Recommended Fix", value: "Request corrected BOL weight endorsement prior to gate-in", severity: "ok" },
          ],
          notes: "Deterministic weight comparison prevents port amendment fees.",
        },
        {
          id: "clean-packet",
          label: "Reconciled Ready-to-File Packet",
          inputTitle: "Sample Export Packet #EXP-2026-92",
          inputRows: [
            { label: "Invoice & Packing List", value: "120 Cartons | CIF Rotterdam | Gross Wt: 1,450 kg" },
            { label: "Draft BOL", value: "120 Cartons | Freight Prepaid | Gross Wt: 1,450 kg" },
          ],
          outputTitle: "Trade Agent Audit (Sample data)",
          outputStatus: "Passed Pre-Filing Checks",
          outputRows: [
            { label: "Field Consistency", value: "Quantities, Incoterm alignment (CIF + Prepaid), and weights match", severity: "ok" },
          ],
          notes: "Cleared to release for customs broker submission.",
        },
      ],
    },
    useCases: {
      heading: "Target Operations Teams",
      subtitle: "Built for exporters, importers, freight forwarders, and trade compliance teams.",
      items: [
        {
          id: "exporters",
          title: "Manufacturing & Textile Exporters",
          scenario: "Check dozens of multi-SKU commercial invoices against container manifests daily.",
          outcome: "Fewer courier amendments and port clearance delays.",
        },
        {
          id: "forwarders",
          title: "Freight Forwarding Desks",
          scenario: "Pre-screen customer document uploads before keying customs entries.",
          outcome: "Cleaner submission queues for licensed brokerage teams.",
        },
      ],
    },
    integrations: {
      heading: "Trade Ecosystem Integrations",
      subtitle: "Works alongside ERP order tables and document inboxes.",
      systems: [
        { name: "PDF & Scanned Document OCR", category: "Extraction" },
        { name: "ERP Export Orders & SKU Masters", category: "Master Data" },
        { name: "EDI 304 / 856 Bridges", category: "Shipping" },
        { name: "Coordinator Review Queues", category: "Operations" },
      ],
    },
    testimonials: [],
    faqs: [
      {
        question: "Does Trade Agent replace a licensed customs broker?",
        answer:
          "No. Official customs declarations and final HS tariff sign-off remain with licensed customs brokers and trade compliance officers; Trade Agent prepares clean, pre-verified packets.",
      },
      {
        question: "Can it check regional export templates used in India and global corridors?",
        answer:
          "Yes—validation templates adapt to Shipping Bills, Certificates of Origin, Commercial Invoices, and partner formats used across international trade routes.",
      },
    ],
  },
];
