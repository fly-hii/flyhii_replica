export type TechCategory =
  | "Languages"
  | "Frameworks"
  | "Cloud"
  | "Data/AI"
  | "Mobile";

export interface MoreFaqItem {
  question: string;
  answer: string;
}

export interface TechnologyDetail {
  slug: string;
  href: string;
  name: string;
  category: TechCategory;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subheading: string;
  };
  whyWeUseIt: {
    summary: string;
    strengths: Array<{ title: string; detail: string }>;
  };
  servicesDelivered: Array<{
    title: string;
    detail: string;
    serviceHref: string;
  }>;
  typicalProjects: Array<{
    title: string;
    scope: string;
  }>;
  faqs: MoreFaqItem[];
}

export interface IndustryRelevantProduct {
  title: string;
  description: string;
  href: string;
}

export interface IndustryDetail {
  slug: string;
  href: string;
  name: string;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subheading: string;
  };
  challenges: Array<{
    title: string;
    detail: string;
  }>;
  ourSolutions: Array<{
    title: string;
    detail: string;
  }>;
  relevantProducts: IndustryRelevantProduct[];
  process: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  faqs: MoreFaqItem[];
}
