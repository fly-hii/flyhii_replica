export interface AiPageContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    eyebrow: string;
    headline: string;
    subheading: string;
    confirmationBanner: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  capabilities: {
    heading: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
    }>;
  };
  useCases: {
    heading: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      relatedHref: string;
      relatedLabel: string;
    }>;
  };
  howItWorks: {
    heading: string;
    subtitle: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      description: string;
    }>;
  };
  waitlist: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    submitLabel: string;
  };
}

export const aiPageContent: AiPageContent = {
  seo: {
    title: "Flyhii AI | Applied Enterprise Agent Platform [CONFIRM Details]",
    description:
      "Explore Flyhii AI — enterprise workflow orchestration, retrieval grounding, and domain agents developed by Flyhii Solutions Private Limited.",
  },
  hero: {
    badge: "Flyhii AI Platform",
    eyebrow: "Product Direction",
    headline: "Flyhii AI: Enterprise Agent Workflows Built for Real Governance",
    subheading:
      "[CONFIRM: official one-line positioning statement describing what Flyhii AI specifically automates and delivers for enterprise customers.]",
    confirmationBanner:
      "[CONFIRM: verify Flyhii AI product capabilities, release stage (beta/GA), and supported integrations before launch.]",
    primaryCtaLabel: "Join Demo & Waitlist",
    secondaryCtaLabel: "Explore Live Agent Solutions",
    secondaryCtaHref: "/solutions",
  },
  capabilities: {
    heading: "Core Platform Pillars",
    subtitle:
      "[CONFIRM: final capability list once Flyhii AI product scope is locked] — current engineering focus areas:",
    items: [
      {
        id: "grounded-retrieval",
        title: "Permission-Scoped Knowledge Retrieval",
        description:
          "[CONFIRM: confirm workspace indexing connectors] — designed so agent lookups respect user document permissions and return source references.",
      },
      {
        id: "bounded-tools",
        title: "Structured Schema & Tool Execution",
        description:
          "[CONFIRM: confirm bundled workflow connectors] — validates tool inputs/outputs with typed schemas and human-in-the-loop approval checkpoints.",
      },
      {
        id: "audit-observability",
        title: "Traceability & Evaluation Harnesses",
        description:
          "[CONFIRM: confirm admin dashboard telemetry scope] — inspect prompt inputs, source citations, latency, and policy flags across runs.",
      },
      {
        id: "vpc-ready",
        title: "Private Cloud Deployment Focus",
        description:
          "[CONFIRM: confirm SaaS vs. customer-VPC hosting tiers] — architected to deploy cleanly inside customer AWS, Azure, or GCP boundaries.",
      },
    ],
  },
  useCases: {
    heading: "Where Flyhii AI Connects",
    subtitle:
      "Targeted agent workflows already mapped in our vertical solutions catalog:",
    items: [
      {
        id: "etl-triage",
        title: "Data & ETL Schema Validation",
        description:
          "Catch upstream CSV/JSON drift, generate transformation diffs, and route anomalies safely.",
        relatedHref: "/solutions/etl-pipeline-agent",
        relatedLabel: "Explore ETL Pipeline Agent",
      },
      {
        id: "legal-trade",
        title: "Legal & Trade Document Auditing",
        description:
          "Cross-check vendor contract clauses and international shipment packets against rule playbooks.",
        relatedHref: "/solutions/law-agent",
        relatedLabel: "Explore Law Agent",
      },
      {
        id: "voice-triage",
        title: "Guided Support & Voice Intake",
        description:
          "Resolve verified schedule lookups cleanly while escalating exceptions warm to human desks.",
        relatedHref: "/solutions/call-center-voice-agent",
        relatedLabel: "Explore Call Center Voice Agent",
      },
    ],
  },
  howItWorks: {
    heading: "How Flyhii AI Integrates",
    subtitle: "Structured rollout focused on verifiable accuracy over generic demos.",
    steps: [
      {
        stepNumber: "01",
        title: "Connect Scoped Data & APIs",
        description:
          "Select approved document folders, relational views, and read/write API endpoints.",
      },
      {
        stepNumber: "02",
        title: "Define Rules & Escalation Gates",
        description:
          "Set confidence thresholds and specify actions requiring human coordinator sign-off.",
      },
      {
        stepNumber: "03",
        title: "Evaluate Against Test Datasets",
        description:
          "Run golden sample inputs in our test/sandbox environment before production release.",
      },
      {
        stepNumber: "04",
        title: "Monitor & Iterate Transparently",
        description:
          "Track resolution queues, reviewer edits, and system usage telemetry over time.",
      },
    ],
  },
  waitlist: {
    eyebrow: "Early Access & Walkthrough",
    heading: "Request a Flyhii AI Demo or Early-Access Consultation",
    subtitle:
      "Tell us what operational workflow you are exploring and our Hyderabad engineering team will coordinate a tailored preview.",
    submitLabel: "Request Early Access / Demo",
  },
};
