export type ProductCategory = "AI" | "Business" | "Creative" | "EdTech";

export interface ProductItem {
  id: string;
  title: string;
  category: ProductCategory;
  categoryVerified: boolean;
  description: string;
  logoSrc: string | null;
  logoAlt: string;
  externalUrl: string | null;
  highlights: string[];
}

export interface ProductsContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  allFilterLabel: string;
  categories: ProductCategory[];
  viewButtonLabel: string;
  closeModalLabel: string;
  externalLinkPendingLabel: string;
  visitLinkLabel: string;
  items: ProductItem[];
}

export const productsContent: ProductsContent = {
  eyebrow: "Portfolio & Products",
  heading: "Products & Platforms Built",
  subtitle:
    "[CONFIRM: clarify which items are internal Flyhii products vs client engagements]",
  allFilterLabel: "All",
  categories: ["AI", "Business", "Creative", "EdTech"],
  viewButtonLabel: "View",
  closeModalLabel: "Close product details",
  externalLinkPendingLabel: "[CONFIRM: verified live URL for this product]",
  visitLinkLabel: "Visit Product →",
  items: [
    {
      id: "vijetha-learning",
      title: "Vijetha Learning",
      category: "EdTech",
      categoryVerified: true,
      description: "[CONFIRM: 2-line description for Vijetha Learning]",
      logoSrc: null,
      logoAlt: "Vijetha Learning mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "astroidea-softway",
      title: "AstroideaSoftway",
      category: "Business",
      categoryVerified: false,
      description:
        "[CONFIRM: 2-line description and verify category for AstroideaSoftway]",
      logoSrc: null,
      logoAlt: "AstroideaSoftway mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "spreadb",
      title: "SpreadB",
      category: "Creative",
      categoryVerified: false,
      description: "[CONFIRM: 2-line description and verify category for SpreadB]",
      logoSrc: null,
      logoAlt: "SpreadB mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "srinivas-car-travels",
      title: "Srinivas Car Travels",
      category: "Business",
      categoryVerified: false,
      description:
        "[CONFIRM: 2-line description and verify category for Srinivas Car Travels]",
      logoSrc: null,
      logoAlt: "Srinivas Car Travels mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "aploye",
      title: "Aploye",
      category: "Business",
      categoryVerified: false,
      description: "[CONFIRM: 2-line description and verify category for Aploye]",
      logoSrc: null,
      logoAlt: "Aploye mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "colabo",
      title: "Colabo",
      category: "AI",
      categoryVerified: false,
      description: "[CONFIRM: 2-line description and verify category for Colabo]",
      logoSrc: null,
      logoAlt: "Colabo mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "gethub",
      title: "GetHub",
      category: "AI",
      categoryVerified: false,
      description: "[CONFIRM: 2-line description and verify category for GetHub]",
      logoSrc: null,
      logoAlt: "GetHub mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
    {
      id: "ats-circle",
      title: "ATS Circle",
      category: "AI",
      categoryVerified: false,
      description:
        "[CONFIRM: 2-line description and verify category for ATS Circle]",
      logoSrc: null,
      logoAlt: "ATS Circle mark",
      externalUrl: null,
      highlights: ["[CONFIRM: key capability or scope item]"],
    },
  ],
};
