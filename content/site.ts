import { navigationContent } from "@/content/navigation";

export interface SocialLinkConfig {
  id: "linkedin" | "instagram";
  label: string;
  url: string;
  ariaLabel: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterContent {
  ariaLabel: string;
  aboutSummary: string;
  mapLinkLabel: string;
  phoneLabel: string;
  emailLabel: string;
  whatsappLabel: string;
  columns: {
    quickLinks: {
      heading: string;
      links: FooterLinkItem[];
    };
    capabilities: {
      heading: string;
      links: FooterLinkItem[];
    };
    industries: {
      heading: string;
      links: FooterLinkItem[];
    };
    resources: {
      heading: string;
      links: FooterLinkItem[];
    };
  };
  legalLinks: FooterLinkItem[];
  copyrightRightsText: string;
}

export interface SiteContent {
  companyName: string;
  shortName: string;
  location: string;
  tagline: string;
  skipToContentLabel: string;
  logo: {
    assetPath: string | null;
    alt: string;
    wordmark: string;
    placeholderNote: string;
  };
  contact: {
    address: string;
    phone: string;
    email: string;
    careersEmail: string;
    mapQueryUrl: string;
    mapEmbedUrl: string;
  };
  whatsapp: {
    number: string;
    url: string;
  };
  social: SocialLinkConfig[];
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    siteUrl: string;
    ogImageAlt: string;
  };
  footer: FooterContent;
}

const CANONICAL_ADDRESS =
  "Plot No: 203, Near Hyd Stories, Siddhi Vinayak Nagar, Madhapur, Hyderabad, Telangana 500081, India";

export const siteContent: SiteContent = {
  companyName: "Flyhii Solutions Private Limited",
  shortName: "Flyhii",
  location: "Hyderabad, India",
  tagline: "[CONFIRM: company tagline]",
  skipToContentLabel: "Skip to main content",
  logo: {
    // Set to "/brand/logo.png" once you place your logo file at public/brand/logo.png
    assetPath: null,
    alt: "Flyhii Solutions Private Limited logo",
    wordmark: "Flyhii",
    placeholderNote: "[CONFIRM: place logo file at public/brand/logo.png or keep text logo]",
  },
  contact: {
    address: CANONICAL_ADDRESS,
    phone: "+91 6309620343",
    email: "contact@flyhii.in",
    careersEmail: "contact@flyhii.in",
    mapQueryUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      CANONICAL_ADDRESS
    )}`,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
      CANONICAL_ADDRESS
    )}&output=embed`,
  },
  whatsapp: {
    number: "+91 6309620343",
    url: "https://wa.me/916309620343",
  },
  social: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/104833704/",
      ariaLabel: "Flyhii Solutions on LinkedIn",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/flyhiipvtltd",
      ariaLabel: "Flyhii Solutions on Instagram",
    },
  ],
  seo: {
    defaultTitle: "Flyhii Solutions Private Limited | AI, Cloud & Full-Stack Software",
    titleTemplate: "%s | Flyhii Solutions Private Limited",
    defaultDescription:
      "[CONFIRM: corporate meta description for Flyhii Solutions Private Limited, AI, Cloud & Full-Stack software company in Hyderabad, India]",
    siteUrl: "https://www.flyhii.in",
    ogImageAlt: "Flyhii Solutions Private Limited",
  },
  footer: {
    ariaLabel: "Site footer",
    aboutSummary:
      "AI research, intelligent agent engineering, cloud architecture, and full-stack software delivery from Hyderabad, India.",
    mapLinkLabel: "Open in Google Maps",
    phoneLabel: "Phone",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    columns: {
      quickLinks: {
        heading: "Company",
        links: [
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Services", href: "/services" },
          { label: "Solutions", href: "/solutions" },
          { label: "Flyhii AI", href: "/ai" },
          { label: "Careers", href: "/careers" },
          { label: "Contact", href: "/contact" },
        ],
      },
      capabilities: {
        heading: navigationContent.solutionsMenu.capabilitiesHeading,
        links: navigationContent.solutionsMenu.capabilities.map((item) => ({
          label: item.title,
          href: item.href,
        })),
      },
      industries: {
        heading: navigationContent.solutionsMenu.industriesHeading,
        links: navigationContent.solutionsMenu.industries.map((item) => ({
          label: item.title,
          href: item.href,
        })),
      },
      resources: {
        heading: "Resources",
        links: [
          { label: "All Technologies", href: "/more/technologies/all" },
          { label: "All Industries", href: "/more/industries/all" },
          { label: "Support & Inquiries", href: "/contact" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms & Conditions", href: "/terms" },
        ],
      },
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Careers", href: "/careers" },
    ],
    copyrightRightsText: "All rights reserved.",
  },
};
