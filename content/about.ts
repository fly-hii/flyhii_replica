import type { SiteIconName } from "@/components/ui/SiteIcon";

export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface CoreValueItem {
  id: string;
  icon: SiteIconName;
  title: string;
  description: string;
}

export interface AboutPageContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    statsHeading: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    paragraphs: string[];
    milestonesHeading: string;
    milestones: TimelineMilestone[];
  };
  visionMission: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    visionTitle: string;
    visionDescription: string;
    missionTitle: string;
    missionDescription: string;
  };
  values: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: CoreValueItem[];
  };
  leadership: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  teamSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  office: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    mapTitle: string;
    photoPlaceholder: string;
  };
  ctaBand: {
    heading: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
}

export const aboutPageContent: AboutPageContent = {
  seo: {
    title: "About Flyhii Solutions Private Limited | Leadership & Engineering Team",
    description:
      "Learn about Flyhii Solutions Private Limited in Madhapur, Hyderabad — our leadership, engineering principles, AI research focus, and delivery approach.",
  },
  hero: {
    eyebrow: "About Flyhii Solutions",
    heading: "Engineering Applied AI & Reliable Software from Hyderabad",
    subtitle:
      "Flyhii Solutions Private Limited builds intelligent agents, cloud architectures, and full-stack software products with transparent engineering governance.",
    statsHeading: "Company Snapshot",
  },
  story: {
    eyebrow: "Our Story",
    heading: "Built Around Practical Engineering & Applied Research",
    subtitle: "[CONFIRM: brief founding story summary]",
    paragraphs: [
      "Founded in [CONFIRM: founding year] in Madhapur, Hyderabad, Flyhii Solutions Private Limited brings together software engineers, applied AI researchers, and cloud architects focused on production-grade software.",
      "[CONFIRM: paragraph describing key problem spaces you solve and how client delivery engagements operate]",
    ],
    milestonesHeading: "Milestones",
    milestones: [
      {
        id: "founding",
        year: "[CONFIRM: Founding Year]",
        title: "Incorporation in Hyderabad",
        description:
          "[CONFIRM: brief milestone summary for company incorporation in Madhapur, Hyderabad]",
      },
      {
        id: "ai-practice",
        year: "[CONFIRM: Year]",
        title: "AI & Agent Research Practice",
        description:
          "[CONFIRM: brief milestone summary for launching AI agent research and internal accelerators]",
      },
      {
        id: "enterprise-delivery",
        year: "[CONFIRM: Year]",
        title: "Full-Stack & Cloud Delivery Expansion",
        description:
          "[CONFIRM: brief milestone summary for multi-industry cloud and full-stack delivery]",
      },
    ],
  },
  visionMission: {
    eyebrow: "Direction",
    heading: "Vision & Mission",
    subtitle:
      "Clear engineering standards guide every product, agent pipeline, and client platform we build.",
    visionTitle: "Our Vision",
    visionDescription: "[CONFIRM: Flyhii Solutions official Vision statement]",
    missionTitle: "Our Mission",
    missionDescription: "[CONFIRM: Flyhii Solutions official Mission statement]",
  },
  values: {
    eyebrow: "Core Values",
    heading: "Principles We Operate By",
    subtitle:
      "How our Hyderabad engineering teams approach architecture, timelines, and client accountability.",
    items: [
      {
        id: "honest-engineering",
        icon: "shield",
        title: "Honest Engineering Over Hype",
        description:
          "We benchmark systems accurately in defined environments, avoid inflated claims, and document trade-offs clearly.",
      },
      {
        id: "production-rigor",
        icon: "layers",
        title: "Production-First Architecture",
        description:
          "Every prototype is designed to graduate cleanly into observable, maintainable, typed production systems.",
      },
      {
        id: "human-oversight",
        icon: "eye",
        title: "Human-in-the-Loop AI",
        description:
          "AI workflows are built with audit logs, permission boundaries, and explicit escalation paths rather than black-box autonomy.",
      },
      {
        id: "aligned-collaboration",
        icon: "clock",
        title: "Transparent Collaboration",
        description:
          "Timezone-overlapping standups, written architecture notes, and predictable sprint demos keep stakeholders informed.",
      },
    ],
  },
  leadership: {
    eyebrow: "Leadership",
    heading: "Executive & Research Leadership",
    subtitle:
      "Meet the leaders guiding company strategy, delivery operations, and applied AI research.",
  },
  teamSection: {
    eyebrow: "Delivery Team",
    heading: "Core Engineering & Operations Team",
    subtitle:
      "Specialists across AI engineering, full-stack web systems, cloud infrastructure, and quality assurance.",
  },
  office: {
    eyebrow: "Headquarters",
    heading: "Visit Our Madhapur, Hyderabad Office",
    subtitle:
      "We operate from Hyderabad, Telangana, India, collaborating with teams locally and globally.",
    addressLabel: "Registered Office",
    phoneLabel: "Phone & WhatsApp",
    emailLabel: "Email",
    hoursLabel: "Business Hours",
    hoursValue: "[CONFIRM: office business hours and timezone]",
    mapTitle: "Map showing Flyhii Solutions Private Limited in Madhapur, Hyderabad",
    photoPlaceholder: "[CONFIRM: real Madhapur office exterior / interior photograph]",
  },
  ctaBand: {
    heading: "Planning an AI or Full-Stack Build?",
    subtitle:
      "Discuss your architecture, timeline, and engineering requirements directly with our team.",
    primaryCtaLabel: "Schedule a Call",
    secondaryCtaLabel: "Explore Our Services",
    secondaryCtaHref: "/services",
  },
};
