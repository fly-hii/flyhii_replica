export interface EngagementModelItem {
  id: "dedicated-developer" | "dedicated-team" | "fixed-scope";
  title: string;
  bestFor: string;
  structure: string;
  cadence: string;
}

export const moreSharedContent = {
  hubSeo: {
    title: "Technologies & Industries | Engineering Capabilities",
    description:
      "Explore 24 software languages, frameworks, cloud platforms, and data stacks alongside 18 industry verticals delivered by Flyhii Solutions.",
  },
  technologiesDirectorySeo: {
    title: "All Technologies | 24 Languages, Frameworks, Cloud, Data/AI & Mobile Stacks",
    description:
      "Search and filter our engineering stack across Languages, Frameworks, Cloud, Data/AI, and Mobile platforms.",
  },
  industriesDirectorySeo: {
    title: "All Industries | 18 Domain Verticals Engineered by Flyhii Solutions",
    description:
      "Explore 18 industry verticals from Hospitality and Transportation to Banking, Healthcare, Aviation, and Startups.",
  },
  engagementModels: {
    heading: "Engagement Models",
    subtitle:
      "Flexible delivery models tailored to internal bandwidth and milestone predictability.",
    models: [
      {
        id: "dedicated-developer",
        title: "Dedicated Developer",
        bestFor: "Augmenting an internal engineering team with specialized stack depth.",
        structure:
          "Single vetted engineer working inside your Git repositories, issue tracker, and sprint cadence.",
        cadence: "Monthly allocation with overlapping IST hours [CONFIRM: availability & billing rate].",
      },
      {
        id: "dedicated-team",
        title: "Cross-Functional Team",
        bestFor: "Shipping greenfield products or multi-month modernization tracks autonomously.",
        structure:
          "Full-stack, backend/AI, and QA specialists paired under one technical lead.",
        cadence: "Bi-weekly sprint demos and written milestone checkpoints [CONFIRM: team composition options].",
      },
      {
        id: "fixed-scope",
        title: "Fixed-Scope Milestone",
        bestFor: "Well-defined feasibility spikes, API integrations, or v1 launches.",
        structure:
          "Explicit specification, deliverables schedule, and acceptance test checklist locked upfront.",
        cadence: "Defined milestone sign-offs [CONFIRM: discovery pricing terms].",
      },
    ] as EngagementModelItem[],
  },
  ctaBand: {
    heading: "Want to Discuss Architecture With Our Hyderabad Engineers?",
    subtitle:
      "Tell us your stack constraints or industry workflow and we will schedule a candid technical review.",
    primaryCtaLabel: "Schedule a Call",
    secondaryCtaLabel: "Contact Our Team",
    secondaryCtaHref: "/contact",
  },
};
