import type { SiteIconName } from "@/components/ui/SiteIcon";

export interface WhyUsItem {
  id: string;
  title: string;
  statement: string;
  confirmNote?: string;
  icon: SiteIconName;
}

export interface WhyUsContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: WhyUsItem[];
}

export const whyUsContent: WhyUsContent = {
  eyebrow: "Why Flyhii",
  heading: "Built for Practical Engineering Outcomes",
  subtitle:
    "Focused on verifiable engineering practices rather than unsubstantiated claims.",
  items: [
    {
      id: "experienced-engineering",
      title: "Full-Stack & AI Domain Depth",
      statement:
        "Cross-functional product engineers combining frontend, backend, cloud, and applied AI workflows.",
      confirmNote: "[CONFIRM: verify if '3+ years' claim should be displayed]",
      icon: "cpu",
    },
    {
      id: "product-execution",
      title: "End-to-End Product Delivery",
      statement:
        "From discovery and architecture to production deployment and post-launch iteration.",
      confirmNote: "[CONFIRM: verify if '15+ products' count is provable]",
      icon: "layers",
    },
    {
      id: "cross-industry",
      title: "Adaptable Across Domains",
      statement:
        "Workflows structured to meet operational, security, and integration needs across sectors.",
      confirmNote: "[CONFIRM: verify if '10+ industries' count is provable]",
      icon: "globe",
    },
    {
      id: "timezone-support",
      title: "Timezone-Aligned Collaboration",
      statement:
        "Overlapping working hours and structured communication channels for responsive issue resolution.",
      confirmNote: "[CONFIRM: verify exact support hours or if 24/7 applies]",
      icon: "clock",
    },
    {
      id: "reliability-engineering",
      title: "Production Reliability Focus",
      statement:
        "Automated health checks, observability logging, and resilient cloud deployment patterns.",
      confirmNote: "[CONFIRM: verify contractual '99.9% SLA' before publishing]",
      icon: "shield",
    },
    {
      id: "ai-velocity",
      title: "AI-Augmented Engineering Velocity",
      statement:
        "Modern tooling, reusable component libraries, and disciplined CI/CD pipelines to accelerate shipping.",
      confirmNote: "[CONFIRM: remove or substantiate '2x faster' benchmark]",
      icon: "zap",
    },
    {
      id: "clean-code",
      title: "Maintainable Architecture",
      statement:
        "Typed TypeScript codebases, modular APIs, and clear documentation handed over cleanly.",
      icon: "code",
    },
    {
      id: "agile-cadence",
      title: "Clear Milestone Governance",
      statement:
        "Predictable sprint reviews, transparent progress tracking, and direct access to engineering leads.",
      icon: "check-badge",
    },
  ],
};
