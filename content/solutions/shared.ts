export interface SecurityPracticeItem {
  id: string;
  title: string;
  description: string;
}

export const solutionsSharedContent = {
  overviewSeo: {
    title: "AI Agent Capabilities & Industry Solutions",
    description:
      "Explore 8 specialized AI agent capabilities and 8 industry solutions engineered by Flyhii Solutions Private Limited with transparent test benchmarks and security practices.",
  },
  overviewHero: {
    eyebrow: "Solutions",
    heading: "Specialized AI Agents & Vertical Software Solutions",
    subtitle:
      "Domain-adapted agent workflows and industry platforms built with explicit validation rules, audit logs, and private cloud deployment options.",
    primaryCtaLabel: "Schedule a Walkthrough",
    secondaryCtaLabel: "Explore Engineering Services",
    secondaryCtaHref: "/services",
  },
  securityPractices: {
    heading: "Engineering Security Practices",
    subtitle:
      "Rather than displaying third-party compliance seals without formal audit verification [CONFIRM: external audit certifications if any], we implement concrete architectural safeguards in every deployment:",
    items: [
      {
        id: "vpc-isolation",
        title: "Customer-Controlled Cloud Deployment",
        description:
          "Solutions can run inside your dedicated AWS, Azure, or GCP VPC so operational data does not commingle across tenants.",
      },
      {
        id: "rbac-least-privilege",
        title: "Role-Based Access & Scoped Connectors",
        description:
          "Agent tool calls inherit least-privilege API scopes and explicit approval gates before mutating external records.",
      },
      {
        id: "encryption-logging",
        title: "TLS Transport & Action Audit Logs",
        description:
          "Requests are encrypted in transit and logged with actor, timestamp, and input/output trace identifiers for review.",
      },
      {
        id: "human-escalation",
        title: "Deterministic Validation & Human Escalation",
        description:
          "Schema checks catch malformed or low-confidence extractions before downstream writes occur.",
      },
    ] as SecurityPracticeItem[],
  },
  demoForm: {
    eyebrow: "Request a Walkthrough",
    headingPrefix: "Request a Live Walkthrough:",
    subtitle:
      "Share sample workflow complexity and integration systems so our engineers can prepare a relevant demonstration.",
    submitPrefix: "Request Demo for",
  },
  ctaBand: {
    heading: "Need This Capability Adapted to Your Internal Systems?",
    subtitle:
      "We tailor connectors, approval thresholds, and evaluation harnesses directly around your operational rules.",
    primaryCtaLabel: "Schedule a Call",
    secondaryCtaLabel: "View All Solutions",
    secondaryCtaHref: "/solutions",
  },
};
