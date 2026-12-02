export interface HeroContent {
  seo: {
    title: string;
    description: string;
  };
  badge: {
    label: string;
    href: string;
  };
  h1: string;
  rotatingLabelPrefix: string;
  rotatingWords: string[];
  subtext: string;
  primaryCtaLabel: string;
  secondaryCta: {
    label: string;
    href: string;
  };
  media: {
    imageSrc: string | null;
    imageAlt: string;
    placeholderLabel: string;
  };
  socialHeading: string;
}

export const heroContent: HeroContent = {
  seo: {
    title: "Build Intelligent Products. Accelerate Business Growth.",
    description:
      "Timezone-aligned, AI-augmented full-stack engineers and enterprise AI solutions by Flyhii Solutions Private Limited, Hyderabad, India.",
  },
  badge: {
    label: "Introducing Flyhii AI",
    href: "/ai",
  },
  h1: "Build Intelligent Products. Accelerate Business Growth.",
  rotatingLabelPrefix: "Engineering focus:",
  rotatingWords: ["Products", "Growth", "Engineers"],
  subtext:
    "Timezone-aligned, AI-augmented full-stack engineers and enterprise AI solutions.",
  primaryCtaLabel: "Schedule a Call",
  secondaryCta: {
    label: "Explore Solutions",
    href: "/solutions",
  },
  media: {
    imageSrc: null,
    imageAlt: "Flyhii Solutions engineering team collaborating in Hyderabad",
    placeholderLabel: "[CONFIRM: real team photo]",
  },
  socialHeading: "Connect with us",
};
