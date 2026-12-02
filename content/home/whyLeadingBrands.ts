import type { SiteIconName } from "@/components/ui/SiteIcon";

export interface BrandChoicePoint {
  id: string;
  title: string;
  description: string;
  icon: SiteIconName;
}

export interface WhyLeadingBrandsContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  points: BrandChoicePoint[];
  primaryCtaLabel: string;
  secondaryCta: {
    label: string;
    href: string;
  };
  illustrationLabel: string;
}

export const whyLeadingBrandsContent: WhyLeadingBrandsContent = {
  eyebrow: "Enterprise Readiness",
  heading: "Why Leading Brands Choose Us",
  subtitle: "[CONFIRM: subtitle for Why Leading Brands Choose Us]",
  points: [
    {
      id: "point-1",
      title: "[CONFIRM: Key Differentiator 1 — e.g. Architecture Built to Scale]",
      description: "[CONFIRM: supporting explanation for differentiator 1]",
      icon: "layers",
    },
    {
      id: "point-2",
      title: "[CONFIRM: Key Differentiator 2 — e.g. Pragmatic AI Integration]",
      description: "[CONFIRM: supporting explanation for differentiator 2]",
      icon: "sparkles",
    },
    {
      id: "point-3",
      title: "[CONFIRM: Key Differentiator 3 — e.g. Dedicated Engineering Ownership]",
      description: "[CONFIRM: supporting explanation for differentiator 3]",
      icon: "shield",
    },
  ],
  primaryCtaLabel: "Start Your Project",
  secondaryCta: {
    label: "View Portfolio",
    href: "#products",
  },
  illustrationLabel: "Abstract modular software architecture diagram",
};
