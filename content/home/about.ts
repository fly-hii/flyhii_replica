export interface AboutStat {
  id: string;
  label: string;
  value: number | string;
  suffix?: string;
}

export interface AboutContent {
  eyebrow: string;
  heading: string;
  description: string;
  bullets: string[];
  cta: {
    label: string;
    href: string;
  };
  images: [
    {
      src: string | null;
      alt: string;
      placeholderLabel: string;
    },
    {
      src: string | null;
      alt: string;
      placeholderLabel: string;
    },
  ];
  stats: AboutStat[];
}

export const aboutContent: AboutContent = {
  eyebrow: "About Flyhii Solutions",
  heading: "Redefining Possibilities with AI & Innovation",
  description: "[CONFIRM: brief company overview paragraph for About section]",
  bullets: [
    "[CONFIRM: About bullet point 1 — AI & engineering capability]",
    "[CONFIRM: About bullet point 2 — delivery model / timezone alignment]",
    "[CONFIRM: About bullet point 3 — cloud & full-stack architecture focus]",
  ],
  cta: {
    label: "Discover More",
    href: "/about",
  },
  images: [
    {
      src: null,
      alt: "Flyhii Solutions team collaboration at Hyderabad office",
      placeholderLabel: "[CONFIRM: real office/team photo 1]",
    },
    {
      src: null,
      alt: "Flyhii Solutions engineering workspace in Madhapur, Hyderabad",
      placeholderLabel: "[CONFIRM: real office/team photo 2]",
    },
  ],
  stats: [
    {
      id: "years-expertise",
      label: "Years of Expertise",
      value: "[CONFIRM: Years of Expertise]",
    },
    {
      id: "clients",
      label: "Clients",
      value: "[CONFIRM: Clients Count]",
    },
    {
      id: "products-delivered",
      label: "Products Delivered",
      value: "[CONFIRM: Products Delivered]",
    },
    {
      id: "industries-served",
      label: "Industries Served",
      value: "[CONFIRM: Industries Served]",
    },
  ],
};
