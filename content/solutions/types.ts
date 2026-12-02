import type { NavIconName } from "@/components/ui/NavIcon";

export type SolutionCategory = "capability" | "industry";

export interface SolutionPillarMetric {
  value: string;
  environmentNote: string;
  methodologyNote: string;
}

export interface SolutionFeature {
  id: string;
  title: string;
  description: string;
}

export interface SolutionStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface SolutionDemoScenario {
  id: string;
  label: string;
  inputTitle: string;
  inputRows: Array<{ label: string; value: string }>;
  outputTitle: string;
  outputStatus: string;
  outputRows: Array<{ label: string; value: string; severity?: "normal" | "warning" | "ok" }>;
  notes: string;
}

export interface SolutionInteractiveDemo {
  heading: string;
  subtitle: string;
  sampleBadge: "Sample data";
  disclaimer: string;
  scenarios: SolutionDemoScenario[];
}

export interface SolutionUseCase {
  id: string;
  title: string;
  scenario: string;
  outcome: string;
}

export interface SolutionIntegrationItem {
  name: string;
  category: string;
}

export interface ApprovedTestimonial {
  id: string;
  quote: string;
  personName: string;
  role: string;
  company: string;
  photoSrc: string | null;
  hasWrittenPermission: boolean;
}

export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionDetail {
  slug: string;
  href: string;
  category: SolutionCategory;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  icon: NavIconName;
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
  };
  problemSolutionResult: {
    problem: {
      title: string;
      description: string;
    };
    solution: {
      title: string;
      description: string;
    };
    result: {
      title: string;
      description: string;
      benchmark?: SolutionPillarMetric;
    };
  };
  features: {
    heading: string;
    subtitle: string;
    items: SolutionFeature[];
  };
  howItWorks: {
    heading: string;
    subtitle: string;
    steps: SolutionStep[];
  };
  interactiveDemo?: SolutionInteractiveDemo;
  useCases: {
    heading: string;
    subtitle: string;
    items: SolutionUseCase[];
  };
  integrations: {
    heading: string;
    subtitle: string;
    systems: SolutionIntegrationItem[];
  };
  testimonials: ApprovedTestimonial[];
  faqs: SolutionFaq[];
}
