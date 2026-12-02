import type { SiteIconName } from "@/components/ui/SiteIcon";
import type { NavIconName } from "@/components/ui/NavIcon";

export interface ServiceDeliverable {
  id: string;
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ServiceTechGroup {
  category: string;
  items: string[];
}

export interface ServiceRelatedSolution {
  title: string;
  description: string;
  href: string;
  icon: NavIconName;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  icon: SiteIconName;
  badge?: string;
  summary: string;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheading: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  overview: {
    heading: string;
    paragraphs: string[];
    idealForHeading: string;
    idealFor: string[];
  };
  deliverables: {
    heading: string;
    subtitle: string;
    items: ServiceDeliverable[];
  };
  process: {
    heading: string;
    subtitle: string;
    steps: ServiceProcessStep[];
  };
  techStack: {
    heading: string;
    subtitle: string;
    groups: ServiceTechGroup[];
  };
  relatedSolutions: {
    heading: string;
    subtitle: string;
    items: ServiceRelatedSolution[];
  };
  faqs: ServiceFaqItem[];
  inquiryCta: {
    heading: string;
    subtitle: string;
  };
}

export interface ServicesDirectoryContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subtitle: string;
  overviewHero: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  cardCtaLabel: string;
  bottomCta: {
    heading: string;
    subtitle: string;
    buttonLabel: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export const servicesDirectoryContent: ServicesDirectoryContent = {
  seo: {
    title: "Software Engineering, Cloud & AI Services",
    description:
      "Explore Flyhii Solutions engineering services across custom AI development, full-stack product delivery, enterprise systems, cloud DevOps, workflow automation, and applied R&D.",
  },
  eyebrow: "What We Do",
  heading: "Engineering & AI Services",
  subtitle:
    "Focused delivery teams in Hyderabad building production software, AI systems, and scalable cloud platforms.",
  overviewHero: {
    eyebrow: "Services",
    heading: "End-to-End Software, Cloud & Applied AI Engineering",
    subtitle:
      "From foundational product builds to domain-specific AI agents, our engineering teams deliver well-tested systems designed for long-term ownership.",
    primaryCtaLabel: "Schedule a Consultation",
    secondaryCtaLabel: "Explore AI Solutions",
    secondaryCtaHref: "/solutions",
  },
  cardCtaLabel: "Explore Service →",
  bottomCta: {
    heading: "Need Dedicated Engineers or a Scoped Delivery Team?",
    subtitle:
      "Tell us about your system goals and we will outline a clear architecture and engagement plan.",
    buttonLabel: "Book a Discovery Call",
    secondaryLabel: "Contact Our Team",
    secondaryHref: "/contact",
  },
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "ai-development",
    slug: "ai-development",
    href: "/services/ai-development",
    title: "AI Development",
    shortTitle: "AI Development",
    icon: "sparkles",
    badge: "Most Popular",
    summary:
      "Design and production engineering of task-oriented AI agents, retrieval pipelines, and custom ML workflows with human oversight.",
    seo: {
      title: "AI Development Services | Agents, RAG & ML Systems",
      description:
        "Custom AI agent development, retrieval-augmented generation (RAG), and machine learning integration engineered in Hyderabad by Flyhii Solutions.",
    },
    hero: {
      eyebrow: "AI Engineering Practice",
      headline: "Production AI Development with Clear Evaluation & Controls",
      subheading:
        "We design and ship domain-specific AI agents, grounded knowledge assistants, and ML pipelines integrated directly with your databases and APIs.",
      primaryCtaLabel: "Discuss an AI Project",
      secondaryCtaLabel: "Explore Agent Solutions",
      secondaryCtaHref: "/solutions",
    },
    overview: {
      heading: "From Experimental Prompts to Observable Production Systems",
      paragraphs: [
        "Organizations rarely struggle with generating a demo response—they struggle with citation accuracy, permission checks, latency budgets, and repeatable evaluation once real data enters the pipeline.",
        "Our AI engineering team structures models around bounded tools, structured schema outputs, audit logging, and human review checkpoints so teams retain control over critical workflows.",
      ],
      idealForHeading: "Best suited for teams looking to:",
      idealFor: [
        "Automate document triage, extraction, or structured summarization with source citations.",
        "Deploy internal knowledge assistants grounded in tenant-scoped permissions.",
        "Integrate tool-calling agents into existing ERP, CRM, or support ticketing APIs.",
        "Establish repeatable test suites to measure prompt and model regressions before release.",
      ],
    },
    deliverables: {
      heading: "Core Deliverables",
      subtitle: "Tangible components handed over with full source repository ownership.",
      items: [
        {
          id: "rag-architecture",
          title: "Grounded Retrieval & Indexing Pipelines",
          description:
            "Document chunking, metadata filtering, hybrid vector/keyword search, and source attribution.",
        },
        {
          id: "agent-orchestration",
          title: "Bounded Agent & Tool Workflows",
          description:
            "Typed function calling, retry handling, state persistence, and human approval gates.",
        },
        {
          id: "eval-harness",
          title: "Automated Evaluation Suites",
          description:
            "Golden test datasets comparing retrieval precision, schema validity, and edge-case behavior.",
        },
        {
          id: "guardrails",
          title: "Access Control & Redaction Controls",
          description:
            "Role-aware retrieval scoping, PII masking patterns, and structured audit trail logging.",
        },
        {
          id: "api-integration",
          title: "Production APIs & Streaming UI",
          description:
            "Type-safe REST/streaming endpoints and React/Next.js interfaces built for operational teams.",
        },
        {
          id: "runbooks",
          title: "Architecture Docs & Cost Telemetry",
          description:
            "Token usage tracking, model fallback configuration, and developer maintenance guides.",
        },
      ],
    },
    process: {
      heading: "How We Deliver AI Systems",
      subtitle: "Measured milestones focused on feasibility before full rollout.",
      steps: [
        {
          stepNumber: "01",
          title: "Use-Case Audit & Data Readiness",
          description:
            "Map decision workflows, inspect source document formats, and define explicit acceptance criteria.",
        },
        {
          stepNumber: "02",
          title: "Baseline Prototype & Eval Dataset",
          description:
            "Build a working spike over representative sample data and establish benchmark test cases.",
        },
        {
          stepNumber: "03",
          title: "Production Hardening & Integration",
          description:
            "Connect auth, permissions, queuing, fallback routing, and observability dashboards.",
        },
        {
          stepNumber: "04",
          title: "Rollout & Team Handover",
          description:
            "Deploy alongside monitoring alerts, feedback capture loops, and codebase documentation.",
        },
      ],
    },
    techStack: {
      heading: "Representative Technology Stack",
      subtitle: "Selected per workload requirements, latency constraints, and hosting policies.",
      groups: [
        {
          category: "Languages & Frameworks",
          items: ["Python", "TypeScript", "Next.js", "Django", "Node.js"],
        },
        {
          category: "Data & Retrieval",
          items: ["PostgreSQL", "pgvector", "Structured ETL", "Hybrid Search"],
        },
        {
          category: "Cloud & Serving",
          items: ["AWS", "Microsoft Azure", "Google Cloud (GCP)", "Queue Workers"],
        },
      ],
    },
    relatedSolutions: {
      heading: "Related AI Agent Capabilities",
      subtitle: "See how our applied AI patterns translate across specialized domains.",
      items: [
        {
          title: "ETL Pipeline Agent",
          description: "Schema validation, anomaly triage, and transformation orchestration.",
          href: "/solutions/etl-pipeline-agent",
          icon: "database",
        },
        {
          title: "Law Agent",
          description: "Contract clause comparison and review assistance for legal teams.",
          href: "/solutions/law-agent",
          icon: "scale",
        },
        {
          title: "Call Center Voice Agent",
          description: "Guided inbound routing and structured call summarization.",
          href: "/solutions/call-center-voice-agent",
          icon: "phone-wave",
        },
      ],
    },
    faqs: [
      {
        question: "Who owns the source code, prompts, and fine-tuned configurations?",
        answer:
          "Clients retain ownership of custom application code, workflow configurations, and data pipelines created under our engagement agreements [CONFIRM: standard IP assignment clause].",
      },
      {
        question: "Can AI workloads run in our own cloud account to keep data private?",
        answer:
          "Yes. We build deployments targeting your AWS, Azure, or Google Cloud environment so enterprise documents stay within your controlled VPC and IAM boundaries.",
      },
      {
        question: "How do you validate accuracy before going live?",
        answer:
          "Every engagement pairs representative test cases with structured output schemas and human review workflows, reporting measured test-set results alongside known edge cases.",
      },
      {
        question: "What is the typical timeline for an initial AI pilot?",
        answer:
          "Engagement durations vary by data readiness and integration scope [CONFIRM: typical pilot duration range in weeks].",
      },
    ],
    inquiryCta: {
      heading: "Request an AI Architecture Consultation",
      subtitle:
        "Share your workflow bottlenecks and data sources to schedule a technical scoping session.",
    },
  },
  {
    id: "product-development",
    slug: "product-development",
    href: "/services/product-development",
    title: "Product Development",
    shortTitle: "Product Development",
    icon: "layers",
    summary:
      "Full-stack web and mobile application engineering from product discovery and UI architecture through automated QA and launch.",
    seo: {
      title: "Full-Stack Product Development | Web & Mobile Engineering",
      description:
        "End-to-end SaaS, web platform, and mobile application development built with TypeScript, Next.js, React, Python, and cloud-native APIs.",
    },
    hero: {
      eyebrow: "Product Engineering",
      headline: "Full-Stack Digital Products Built for Longevity",
      subheading:
        "We partner with founders and product leaders to architect, design, build, and evolve customer-facing SaaS and web platforms.",
      primaryCtaLabel: "Plan Your Product Build",
      secondaryCtaLabel: "View Our Tech Stack",
      secondaryCtaHref: "/more/technologies/all",
    },
    overview: {
      heading: "Cohesive Engineering Across Frontend, API & Data Layers",
      paragraphs: [
        "Early product velocity collapses when schema design, UI state management, and API contracts drift apart. Our product squads keep design systems, database migrations, backend services, and testing unified under one technical specification.",
        "Whether launching a version-one SaaS platform or refactoring an overstretched codebase, we prioritize clean abstractions and clear developer ergonomics.",
      ],
      idealForHeading: "Ideal engagements include:",
      idealFor: [
        "Greenfield SaaS and B2B portal builds requiring multi-tenant auth and billing workflows.",
        "Design-to-code delivery of responsive web apps using accessible React and Next.js patterns.",
        "Re-architecting legacy monoliths or slow dashboards into maintainable typed services.",
        "Cross-platform mobile delivery coordinated cleanly with shared backend APIs.",
      ],
    },
    deliverables: {
      heading: "What We Deliver",
      subtitle: "Complete product modules backed by version control and automated checks.",
      items: [
        {
          id: "prd-architecture",
          title: "Technical Specs & Data Modeling",
          description:
            "Relational database schemas, API contracts, and user flow state diagrams.",
        },
        {
          id: "design-system",
          title: "Component Library & Responsive UI",
          description:
            "Accessible, mobile-first React/Next.js interfaces adhering to WCAG contrast guidelines.",
        },
        {
          id: "backend-services",
          title: "Typed Backend APIs & Auth",
          description:
            "Validation layers, role-based access control, webhooks, and audit logging.",
        },
        {
          id: "mobile-clients",
          title: "Mobile Applications",
          description:
            "Native Kotlin or cross-platform mobile experiences synchronized with web APIs.",
        },
        {
          id: "qa-automation",
          title: "Typechecking, Linting & Test Coverage",
          description:
            "End-to-end smoke checks, schema validation tests, and CI verification pipelines.",
        },
        {
          id: "release-pipeline",
          title: "Staging & Production Deployment",
          description:
            "Environment parity, database migration scripts, and release checklists.",
        },
      ],
    },
    process: {
      heading: "Iterative Product Lifecycle",
      subtitle: "Visible weekly increments with working staging environments.",
      steps: [
        {
          stepNumber: "01",
          title: "Product Scope & Information Architecture",
          description:
            "Prioritize v1 features, user roles, edge cases, and non-functional requirements.",
        },
        {
          stepNumber: "02",
          title: "Core Foundation & Design System",
          description:
            "Scaffold database, authentication, UI primitives, and deployment pipeline in week one.",
        },
        {
          stepNumber: "03",
          title: "Sprint-Based Feature Delivery",
          description:
            "Ship tested vertical slices continuously to staging for stakeholder feedback.",
        },
        {
          stepNumber: "04",
          title: "Launch Readiness & Knowledge Transfer",
          description:
            "Conduct performance, responsive, and security reviews prior to production handover.",
        },
      ],
    },
    techStack: {
      heading: "Product Engineering Stack",
      subtitle: "Modern, broadly supported languages and frameworks your team can hire around.",
      groups: [
        {
          category: "Frontend & Mobile",
          items: ["TypeScript", "Next.js", "React", "Angular", "Vue.js", "Kotlin"],
        },
        {
          category: "Backend & APIs",
          items: ["Node.js", "Python", "Django", ".NET", "Java", "Go"],
        },
        {
          category: "Cloud & Analytics",
          items: ["AWS", "Microsoft Azure", "GCP", "Power BI"],
        },
      ],
    },
    relatedSolutions: {
      heading: "Products & Vertical Workflows We Build",
      subtitle: "Explore tailored capabilities built using our product engineering practices.",
      items: [
        {
          title: "Recruitment Agent",
          description: "Structured candidate screening and interview workflow portals.",
          href: "/solutions/recruitment-agent",
          icon: "users",
        },
        {
          title: "Real Estate Solutions",
          description: "Property operations, lead routing, and portfolio reporting portals.",
          href: "/solutions/real-estate",
          icon: "building",
        },
        {
          title: "Fleet Management",
          description: "Dispatch visibility, maintenance tracking, and route telemetry.",
          href: "/solutions/fleet-management",
          icon: "truck",
        },
      ],
    },
    faqs: [
      {
        question: "Do you work from existing Figma designs or handle UX layout as well?",
        answer:
          "We support both workflows—implementing pixel-accurate interfaces from your Figma specifications or producing structured wireframes and component systems collaboratively.",
      },
      {
        question: "How are sprints and communication structured with non-IST timezones?",
        answer:
          "Our Hyderabad engineering team maintains planned overlap windows for standups and sprint reviews [CONFIRM: standard client overlap hours], supported by written asynchronous updates.",
      },
      {
        question: "Can we start with a narrow MVP and expand later?",
        answer:
          "Yes. We structure modular repositories and clean database boundaries so phase-one MVPs evolve into full platforms without a rewrite.",
      },
    ],
    inquiryCta: {
      heading: "Start Scoping Your Product Roadmap",
      subtitle:
        "Share your target launch window and feature priorities to set up an engineering review.",
    },
  },
  {
    id: "enterprise-solutions",
    slug: "enterprise-solutions",
    href: "/services/enterprise-solutions",
    title: "Enterprise Services",
    shortTitle: "Enterprise Services",
    icon: "building",
    summary:
      "Modernization of legacy platforms, multi-system integration, EDI workflows, and internal operational tools for larger organizations.",
    seo: {
      title: "Enterprise Software & System Integration Services",
      description:
        "Legacy modernization, API middleware, CRM/ERP integration, and custom enterprise platforms delivered by Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Enterprise Systems",
      headline: "Modernize Core Systems Without Disrupting Daily Operations",
      subheading:
        "We connect fragmented ERP, CRM, database, and partner ecosystems into cohesive, auditable internal platforms.",
      primaryCtaLabel: "Discuss Enterprise Architecture",
      secondaryCtaLabel: "Explore Enterprise Industries",
      secondaryCtaHref: "/more/industries/all",
    },
    overview: {
      heading: "Connecting Complex Data Flows & Legacy Workflows",
      paragraphs: [
        "Growing enterprises accumulate brittle CSV exports, point-to-point scripts, and siloed business software across departments. Replacing everything at once is rarely feasible or safe.",
        "Our enterprise engineering teams wrap legacy databases in reliable APIs, introduce structured data validation, and build role-based internal tools incrementally alongside existing operations.",
      ],
      idealForHeading: "Common enterprise initiatives:",
      idealFor: [
        "Integrating Salesforce, ERP databases, and custom finance or logistics applications.",
        "Migrating aging .NET, Java, or PHP modules toward maintainable cloud architectures.",
        "Standardizing partner B2B data exchange, EDI validation, and reconciliation reporting.",
        "Consolidating departmental spreadsheets into role-governed operational dashboards.",
      ],
    },
    deliverables: {
      heading: "Enterprise Deliverables",
      subtitle: "Built for maintainability, governance, and cross-team handoff.",
      items: [
        {
          id: "integration-middleware",
          title: "Integration Middleware & API Gateways",
          description:
            "Resilient sync services with idempotency keys, retries, and dead-letter queues.",
        },
        {
          id: "rbac-portals",
          title: "Role-Based Internal Portals",
          description:
            "Departmental web dashboards with clear approval states and action logs.",
        },
        {
          id: "legacy-strangler",
          title: "Phased Legacy Modernization",
          description:
            "Strangler-pattern extraction of high-change modules without risky big-bang cutovers.",
        },
        {
          id: "bi-reporting",
          title: "Unified Reporting & Data Marts",
          description:
            "Clean operational schemas feeding Power BI and executive reporting.",
        },
        {
          id: "crm-customization",
          title: "CRM & ERP Workflow Extensions",
          description:
            "Custom Salesforce connectors, webhook handlers, and master data syncs.",
        },
        {
          id: "governance-docs",
          title: "Security & Access Documentation",
          description:
            "Data-flow diagrams, credential rotation notes, and operational runbooks.",
        },
      ],
    },
    process: {
      heading: "Structured Enterprise Delivery",
      subtitle: "Careful discovery and parallel validation before production cutover.",
      steps: [
        {
          stepNumber: "01",
          title: "System Inventory & Dependency Mapping",
          description:
            "Document upstream/downstream contracts, SLA expectations, and data ownership.",
        },
        {
          stepNumber: "02",
          title: "Interface Contracts & Sandbox Sync",
          description:
            "Design schema adapters and test idempotency against non-production sandboxes.",
        },
        {
          stepNumber: "03",
          title: "Parallel Run & Reconciliation",
          description:
            "Compare automated outputs alongside legacy reports to verify parity.",
        },
        {
          stepNumber: "04",
          title: "Controlled Cutover & Support Plan",
          description:
            "Transition traffic gradually with rollback procedures and admin training.",
        },
      ],
    },
    techStack: {
      heading: "Enterprise Technology Capabilities",
      subtitle: "Deep familiarity with long-lived enterprise stacks and modern cloud bridges.",
      groups: [
        {
          category: "Enterprise Core",
          items: [".NET", "C#", "Java", "Python", "TypeScript", "SQL"],
        },
        {
          category: "CRM & BI",
          items: ["Salesforce", "Power BI", "REST & SOAP Adapters", "EDI Parsers"],
        },
        {
          category: "Cloud & Messaging",
          items: ["Microsoft Azure", "AWS", "Google Cloud (GCP)"],
        },
      ],
    },
    relatedSolutions: {
      heading: "Enterprise Solutions & Verticals",
      subtitle: "Targeted solutions for structured enterprise data and regulated industries.",
      items: [
        {
          title: "EDI Agent",
          description: "Automated validation and exception routing for partner EDI documents.",
          href: "/solutions/edi-agent",
          icon: "repeat",
        },
        {
          title: "Enterprise Strategy Agent",
          description: "Structured synthesis across internal KPIs and operational reports.",
          href: "/solutions/enterprise-strategy-agent",
          icon: "compass",
        },
        {
          title: "Banking Solutions",
          description: "Auditable workflow automation and integration for financial operations.",
          href: "/solutions/banking",
          icon: "landmark",
        },
      ],
    },
    faqs: [
      {
        question: "How do you handle sensitive enterprise data during integration builds?",
        answer:
          "Development proceeds against anonymized sample schemas and sandbox credentials wherever possible, with production secrets managed strictly in your target cloud vault.",
      },
      {
        question: "Do you hold external certifications such as SOC 2 or ISO 27001?",
        answer:
          "We describe our engineering security practices transparently rather than claiming unverified badges [CONFIRM: current organizational certification status].",
      },
      {
        question: "Can you collaborate with our existing internal IT or DevOps team?",
        answer:
          "Yes. We routinely work inside client Git repositories, issue trackers, and CI/CD pipelines alongside internal stakeholders.",
      },
    ],
    inquiryCta: {
      heading: "Plan Your Enterprise Integration or Modernization",
      subtitle:
        "Share your existing system landscape to review integration options with our engineers.",
    },
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    href: "/services/cloud-devops",
    title: "Cloud Services",
    shortTitle: "Cloud Services",
    icon: "cloud",
    summary:
      "Cloud architecture, infrastructure-as-code, CI/CD release pipelines, monitoring, and cost-aware platform engineering across AWS, Azure, and GCP.",
    seo: {
      title: "Cloud Engineering & DevOps Services | AWS, Azure & GCP",
      description:
        "Cloud migration, CI/CD automation, infrastructure-as-code, observability, and resilient deployment architecture by Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Cloud & Platform Engineering",
      headline: "Reliable Cloud Infrastructure Without Operational Guesswork",
      subheading:
        "We design repeatable environments, automated deployment pipelines, and clear observability across AWS, Microsoft Azure, and Google Cloud.",
      primaryCtaLabel: "Review Your Cloud Setup",
      secondaryCtaLabel: "Explore Cloud Technologies",
      secondaryCtaHref: "/more/technologies/aws",
    },
    overview: {
      heading: "Infrastructure You Can Reproduce, Audit & Afford",
      paragraphs: [
        "Manual console clicks create fragile environments that teams are afraid to touch. We replace ad-hoc provisioning with declarative infrastructure code, separated staging/production networks, and automated deployment checks.",
        "Every infrastructure recommendation balances reliability requirements against cloud spend so startups and enterprises avoid over-provisioned complexity.",
      ],
      idealForHeading: "When teams bring us in:",
      idealFor: [
        "Eliminating manual server deployments and brittle release scripts via CI/CD.",
        "Hardening VPC networking, IAM least-privilege policies, and secret management.",
        "Right-sizing cloud databases, autoscaling rules, and compute workloads.",
        "Centralizing application logs, structured error tracking, and actionable health alerts.",
      ],
    },
    deliverables: {
      heading: "Cloud & DevOps Deliverables",
      subtitle: "Version-controlled infrastructure and operational clarity.",
      items: [
        {
          id: "iac-modules",
          title: "Declarative Cloud Environments",
          description:
            "Reproducible staging and production stacks provisioned cleanly in Git.",
        },
        {
          id: "cicd-pipelines",
          title: "Automated CI/CD Workflows",
          description:
            "Build verification, lint/type gates, preview deployments, and safe rollbacks.",
        },
        {
          id: "network-iam",
          title: "IAM & Network Hardening",
          description:
            "Private subnets, scoped service roles, TLS termination, and environment secret stores.",
        },
        {
          id: "observability",
          title: "Logging & Alerting Dashboards",
          description:
            "Structured logs, latency percentiles, database health checks, and on-call alert routing.",
        },
        {
          id: "backup-dr",
          title: "Automated Backups & Recovery Drills",
          description:
            "Scheduled snapshot policies paired with documented restore verification steps.",
        },
        {
          id: "finops-review",
          title: "Cost Visibility & Budget Alerts",
          description:
            "Resource tagging standards, idle resource cleanup, and spend threshold notifications.",
        },
      ],
    },
    process: {
      heading: "Cloud Engagement Workflow",
      subtitle: "Low-risk improvements rolled out systematically across environments.",
      steps: [
        {
          stepNumber: "01",
          title: "Infrastructure & Spend Baseline",
          description:
            "Audit current cloud topology, release frequency, single points of failure, and billing drivers.",
        },
        {
          stepNumber: "02",
          title: "Target Architecture & IaC Blueprint",
          description:
            "Define networking, IAM boundaries, CI/CD checks, and migration sequence.",
        },
        {
          stepNumber: "03",
          title: "Staging Build & Cutover Testing",
          description:
            "Validate deployments, backup restores, and load behavior in an isolated environment.",
        },
        {
          stepNumber: "04",
          title: "Production Rollout & Runbooks",
          description:
            "Promote changes with monitoring active and train internal developers on the pipeline.",
        },
      ],
    },
    techStack: {
      heading: "Cloud Platforms & Tooling",
      subtitle: "Vendor-aligned best practices tailored to your team size.",
      groups: [
        {
          category: "Major Cloud Providers",
          items: ["AWS", "Microsoft Azure", "Google Cloud Platform (GCP)"],
        },
        {
          category: "Delivery & Reliability",
          items: ["CI/CD Pipelines", "Managed Databases", "Containerized Workloads", "Object Storage"],
        },
        {
          category: "Runtime Stacks Supported",
          items: ["Next.js", "Node.js", "Python", "Django", ".NET", "Go"],
        },
      ],
    },
    relatedSolutions: {
      heading: "Workloads Running on Cloud Infrastructure",
      subtitle: "Industries and data-heavy agents powered by resilient cloud backends.",
      items: [
        {
          title: "Energy Intelligence",
          description: "Telemetry ingestion and cloud analytics across distributed sites.",
          href: "/solutions/energy-intelligence",
          icon: "zap",
        },
        {
          title: "Ocean Management",
          description: "Maritime sensor and operational reporting architectures.",
          href: "/solutions/ocean-management",
          icon: "anchor",
        },
        {
          title: "ETL Pipeline Agent",
          description: "Automated cloud data pipeline triage and validation.",
          href: "/solutions/etl-pipeline-agent",
          icon: "database",
        },
      ],
    },
    faqs: [
      {
        question: "Do you support multi-cloud or single-cloud standardizations?",
        answer:
          "Most growing teams benefit from committing cleanly to AWS, Azure, or GCP to avoid operational sprawl, though we support cross-cloud integrations where business acquisitions or partner requirements demand it.",
      },
      {
        question: "Do you promise a fixed uptime SLA such as 99.9% by default?",
        answer:
          "Architecture targets depend on the chosen cloud redundancy tier, database replication, and support agreement [CONFIRM: managed support SLA tiers if offered].",
      },
      {
        question: "Can you audit an existing AWS or Azure account before we commit to a migration?",
        answer:
          "Yes—we offer scoped architecture and cost-hygiene assessments to identify quick wins and risks before major changes.",
      },
    ],
    inquiryCta: {
      heading: "Schedule a Cloud & DevOps Review",
      subtitle:
        "Tell us which cloud provider you run today and what deployment bottlenecks slow down releases.",
    },
  },
  {
    id: "ai-automation-rpa",
    slug: "ai-automation-rpa",
    href: "/services/ai-automation-rpa",
    title: "AI Automation",
    shortTitle: "AI Automation",
    icon: "workflow",
    summary:
      "Combining deterministic API workflows, document processing, and AI classification to eliminate repetitive back-office manual handoffs.",
    seo: {
      title: "AI Workflow Automation & Intelligent Process Systems",
      description:
        "Hybrid deterministic and AI-assisted workflow automation for document processing, approvals, notifications, and back-office operations.",
    },
    hero: {
      eyebrow: "Workflow Automation",
      headline: "Remove Repetitive Manual Handoffs Across Operations",
      subheading:
        "We pair reliable API orchestration with targeted AI classification and extraction—reserving human attention for true exceptions.",
      primaryCtaLabel: "Automate a Workflow",
      secondaryCtaLabel: "See Aqua & Trade Agents",
      secondaryCtaHref: "/solutions/trade-agent",
    },
    overview: {
      heading: "Deterministic Plumbing First, AI Only Where Judgment Is Needed",
      paragraphs: [
        "Pure RPA scripts break whenever a form shifts slightly, while pure LLM chains can be unpredictable on routine accounting or logistics rules. We combine strict schema validation and API triggers with bounded AI extraction where unstructured inputs exist.",
        "Every automated step leaves an inspectable log so operations managers can verify inputs, outputs, and exception queues at a glance.",
      ],
      idealForHeading: "Workflows suited for AI automation:",
      idealFor: [
        "Extracting fields from vendor invoices, bills of lading, or compliance PDFs into ERP schemas.",
        "Triaging inbound customer support or claims requests with confidence-based routing.",
        "Synchronizing onboarding checklists across HR, IT, and email/ticketing tools.",
        "Flagging missing fields or policy mismatches before records hit downstream finance systems.",
      ],
    },
    deliverables: {
      heading: "Automation System Deliverables",
      subtitle: "Observable background workflows instead of fragile browser macros.",
      items: [
        {
          id: "workflow-mapping",
          title: "Process Bottleneck Blueprint",
          description:
            "Quantified step-by-step map separating deterministic rules from unstructured edge cases.",
        },
        {
          id: "document-parsers",
          title: "Structured Document Extraction",
          description:
            "OCR and LLM schema validation extracting structured JSON with confidence flags.",
        },
        {
          id: "exception-queue",
          title: "Human Review & Exception UI",
          description:
            "Lightweight review queue allowing staff to approve or correct flagged items cleanly.",
        },
        {
          id: "event-orchestrator",
          title: "Webhook & Queue Orchestration",
          description:
            "Idempotent background jobs replacing manual copy-paste between portals and spreadsheets.",
        },
        {
          id: "audit-history",
          title: "Full Execution Audit Logs",
          description:
            "Searchable trace of payloads, rule decisions, timestamps, and reviewer actions.",
        },
        {
          id: "alert-hooks",
          title: "Failure Notifications & Retries",
          description:
            "Clean backoff policies and Slack/email/webhook alerts when upstream APIs stall.",
        },
      ],
    },
    process: {
      heading: "Pragmatic Automation Rollout",
      subtitle: "Shadow-mode validation before turning on autonomous writes.",
      steps: [
        {
          stepNumber: "01",
          title: "Shadow Observation & Rule Capture",
          description:
            "Collect representative sample documents and trace manual exception decisions.",
        },
        {
          stepNumber: "02",
          title: "Pipeline & Exception Queue Build",
          description:
            "Implement deterministic connectors, validation checks, and reviewer interface.",
        },
        {
          stepNumber: "03",
          title: "Supervised Parallel Validation",
          description:
            "Run automation in draft mode alongside team sign-off to tune edge cases.",
        },
        {
          stepNumber: "04",
          title: "Production Activation & Monitoring",
          description:
            "Promote clear-cut paths to auto-processing while routing low-confidence items for review.",
        },
      ],
    },
    techStack: {
      heading: "Automation Engineering Stack",
      subtitle: "Built with maintainable backend code rather than opaque lock-in platforms.",
      groups: [
        {
          category: "Orchestration & APIs",
          items: ["Python", "Node.js", "TypeScript", "Background Queues"],
        },
        {
          category: "Extraction & Data",
          items: ["Structured Schemas (Zod/Pydantic)", "OCR Pipelines", "SQL Validation"],
        },
        {
          category: "Enterprise Systems",
          items: ["Salesforce", "Email & Ticket Webhooks", "Cloud Storage Triggers"],
        },
      ],
    },
    relatedSolutions: {
      heading: "Automation-Driven Agents & Verticals",
      subtitle: "See domain workflows built on structured automation principles.",
      items: [
        {
          title: "Insurance Workflows",
          description: "Claims intake validation, policy document routing, and triage queues.",
          href: "/solutions/insurance",
          icon: "shield",
        },
        {
          title: "Trade Agent",
          description: "Cross-border trade document checks and compliance readiness.",
          href: "/solutions/trade-agent",
          icon: "globe",
        },
        {
          title: "Aqua Agent",
          description: "Operational monitoring and automated field anomaly alerts.",
          href: "/solutions/aqua-agent",
          icon: "droplets",
        },
      ],
    },
    faqs: [
      {
        question: "How is custom AI automation different from screen-scraping RPA bots?",
        answer:
          "UI-clicking bots break whenever an app updates its layout. We prioritize APIs, webhooks, and validated document pipelines first, leaving teams with durable software instead of brittle scripts.",
      },
      {
        question: "What happens when the AI encounters an ambiguous document?",
        answer:
          "Low-confidence fields or schema validation failures route cleanly into a human review queue with side-by-side source highlighting rather than silently writing bad data.",
      },
      {
        question: "Do you publish guaranteed ROI multiples for automation projects?",
        answer:
          "No—honest throughput gains depend on baseline manual volume and exception rates, which we measure directly against your workflow samples during scoping.",
      },
    ],
    inquiryCta: {
      heading: "Identify High-Impact Automation Candidates",
      subtitle:
        "Describe a repetitive team workflow and sample inputs to explore an automation plan.",
    },
  },
  {
    id: "research-innovation",
    slug: "research-innovation",
    href: "/services/research-innovation",
    title: "Research & Innovation",
    shortTitle: "Research & Innovation",
    icon: "flask",
    summary:
      "Applied AI research, rapid technical feasibility spikes, evaluation methodology design, and custom IP prototyping led with research leadership.",
    seo: {
      title: "Applied AI Research & Technical Prototyping Services",
      description:
        "Applied research sprints, domain AI prototypes, benchmark harness design, and technical feasibility studies at Flyhii Solutions.",
    },
    hero: {
      eyebrow: "Applied R&D Practice",
      headline: "De-Risk Novel AI & Engineering Bets Before Heavy Spend",
      subheading:
        "Our research and innovation team runs time-boxed feasibility studies, prototype experiments, and evaluation benchmarks anchored to real domain constraints.",
      primaryCtaLabel: "Explore an R&D Sprint",
      secondaryCtaLabel: "Explore R&D Solution",
      secondaryCtaHref: "/solutions/rnd",
    },
    overview: {
      heading: "Rigorous Experiments With Honest Pass/Fail Criteria",
      paragraphs: [
        "New model architectures, domain datasets, and specialized sensor or text pipelines carry real technical uncertainty. Committing a six-month product roadmap before testing core assumptions wastes budget.",
        "Guided by our research leadership, we design tightly scoped experiments—building reproducible notebooks, baseline benchmarks, and functional proof-of-concept systems that give leadership objective evidence to greenlight or pivot.",
      ],
      idealForHeading: "Best applied to:",
      idealFor: [
        "Testing whether custom models, fine-tuning, or retrieval techniques meet domain accuracy bars.",
        "Building internal innovation demonstrators for scientific, clinical, or industrial R&D teams.",
        "Benchmarking open-weight vs. hosted models across latency, privacy, and cost constraints.",
        "Validating patentable or proprietary software concepts through working technical prototypes.",
      ],
    },
    deliverables: {
      heading: "R&D Sprint Outputs",
      subtitle: "Clear evidence and working code—never slideware alone.",
      items: [
        {
          id: "feasibility-report",
          title: "Technical Feasibility & Trade-Off Report",
          description:
            "Reproducible test findings documenting accuracy limits, failure modes, and infrastructure costs.",
        },
        {
          id: "benchmark-dataset",
          title: "Benchmark Harness & Evaluation Metrics",
          description:
            "Versioned evaluation scripts comparing approaches consistently across iterations.",
        },
        {
          id: "working-poc",
          title: "Functional Proof-of-Concept Prototype",
          description:
            "Interactive sandbox allowing domain experts to test hypotheses directly.",
        },
        {
          id: "production-roadmap",
          title: "Path-to-Production Blueprint",
          description:
            "Estimated effort, data prerequisites, and system design required to graduate to product.",
        },
        {
          id: "literature-review",
          title: "Method & Tooling Synthesis",
          description:
            "Practical comparison of peer-reviewed techniques, libraries, and licensing implications.",
        },
        {
          id: "ip-handoff",
          title: "Clean Reproducible Repositories",
          description:
            "Pinned dependencies, experiment configs, and README setup notes for internal teams.",
        },
      ],
    },
    process: {
      heading: "Hypothesis-Driven Research Cadence",
      subtitle: "Structured weekly checkpoints around measurable research questions.",
      steps: [
        {
          stepNumber: "01",
          title: "Problem Framing & Success Thresholds",
          description:
            "Translate business ambiguity into falsifiable technical questions and test datasets.",
        },
        {
          stepNumber: "02",
          title: "Baseline Establishment",
          description:
            "Build a fast simple baseline first so every subsequent improvement is measured fairly.",
        },
        {
          stepNumber: "03",
          title: "Controlled Iteration & Error Analysis",
          description:
            "Inspect failure categories systematically instead of tuning blindly.",
        },
        {
          stepNumber: "04",
          title: "Go / Pivot Review & Handover",
          description:
            "Present honest test-environment findings alongside recommended next engineering steps.",
        },
      ],
    },
    techStack: {
      heading: "Research & Experimentation Stack",
      subtitle: "Python-centric scientific and AI tooling paired with modern web demos.",
      groups: [
        {
          category: "Research & Modeling",
          items: ["Python", "Machine Learning", "Evaluation Harnesses", "Structured Notebooks"],
        },
        {
          category: "Interactive Demos",
          items: ["TypeScript", "Next.js", "React", "FastAPI / Django"],
        },
        {
          category: "Compute Environments",
          items: ["AWS", "Google Cloud (GCP)", "Microsoft Azure"],
        },
      ],
    },
    relatedSolutions: {
      heading: "Related Research-Focused Domains",
      subtitle: "See how we apply structured experimentation across specialized verticals.",
      items: [
        {
          title: "Research & Development",
          description: "Literature synthesis and experiment knowledge management agents.",
          href: "/solutions/rnd",
          icon: "flask",
        },
        {
          title: "Healthcare Operations",
          description: "Privacy-first administrative and document workflows for health teams.",
          href: "/solutions/healthcare",
          icon: "heart-pulse",
        },
        {
          title: "Flyhii AI",
          description: "Learn about our applied AI platform direction and waitlist.",
          href: "/ai",
          icon: "zap",
        },
      ],
    },
    faqs: [
      {
        question: "What distinguishes an R&D Sprint from normal product development?",
        answer:
          "Product sprints build toward known specifications, whereas an R&D sprint focuses first on proving whether a technical approach meets accuracy, latency, and cost feasibility before full production investment.",
      },
      {
        question: "How do you report accuracy or speedup results from R&D prototypes?",
        answer:
          "All metrics are reported transparently as observed in a defined test or demo environment alongside dataset size and evaluation methodology—never extrapolated into universal production guarantees.",
      },
      {
        question: "Can our in-house engineers work alongside Flyhii R&D leadership?",
        answer:
          "Yes. Joint collaboration with your domain specialists and internal engineers helps validate edge cases faster and ensures seamless knowledge transfer.",
      },
    ],
    inquiryCta: {
      heading: "Propose a Technical Feasibility or R&D Sprint",
      subtitle:
        "Share your research hypothesis or technical bottleneck to plan an exploratory sprint.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}
