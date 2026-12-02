export type NavIconName =
  | "database"
  | "compass"
  | "users"
  | "phone-wave"
  | "scale"
  | "repeat"
  | "droplets"
  | "globe"
  | "truck"
  | "flask"
  | "anchor"
  | "building"
  | "landmark"
  | "heart-pulse"
  | "shield"
  | "zap";

export type MegaMenuId = "solutions" | "more";

export interface TopNavItem {
  id: string;
  label: string;
  href?: string;
  megaMenuId?: MegaMenuId;
  activeMatchPrefix?: string;
}

export interface SolutionMegaItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: NavIconName;
}

export interface MoreLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface NavigationContent {
  mainNavAriaLabel: string;
  mobileDrawerAriaLabel: string;
  openMenuAriaLabel: string;
  closeMenuAriaLabel: string;
  ctaLabel: string;
  topNavItems: TopNavItem[];
  solutionsMenu: {
    ariaLabel: string;
    overviewLink: {
      label: string;
      href: string;
    };
    capabilitiesHeading: string;
    capabilities: SolutionMegaItem[];
    industriesHeading: string;
    industries: SolutionMegaItem[];
  };
  moreMenu: {
    ariaLabel: string;
    technologiesHeading: string;
    technologies: MoreLinkItem[];
    allTechnologiesLink: MoreLinkItem;
    industriesHeading: string;
    industries: MoreLinkItem[];
    allIndustriesLink: MoreLinkItem;
  };
}

export const navigationContent: NavigationContent = {
  mainNavAriaLabel: "Primary Navigation",
  mobileDrawerAriaLabel: "Mobile Navigation Menu",
  openMenuAriaLabel: "Open navigation menu",
  closeMenuAriaLabel: "Close navigation menu",
  ctaLabel: "Schedule a Demo",
  topNavItems: [
    {
      id: "home",
      label: "Home",
      href: "/",
    },
    {
      id: "about",
      label: "About",
      href: "/about",
      activeMatchPrefix: "/about",
    },
    {
      id: "services",
      label: "Services",
      href: "/services",
      activeMatchPrefix: "/services",
    },
    {
      id: "solutions",
      label: "Solutions",
      megaMenuId: "solutions",
      activeMatchPrefix: "/solutions",
    },
    {
      id: "more",
      label: "More",
      megaMenuId: "more",
      activeMatchPrefix: "/more",
    },
    {
      id: "contact",
      label: "Contact",
      href: "/contact",
      activeMatchPrefix: "/contact",
    },
  ],
  solutionsMenu: {
    ariaLabel: "Solutions Menu",
    overviewLink: {
      label: "Explore All Solutions →",
      href: "/solutions",
    },
    capabilitiesHeading: "Capabilities",
    capabilities: [
      {
        id: "etl-pipeline-agent",
        title: "ETL Pipeline Agent",
        description: "Detect upstream schema drift and quarantine malformed ingestion batches.",
        href: "/solutions/etl-pipeline-agent",
        icon: "database",
      },
      {
        id: "enterprise-strategy-agent",
        title: "Enterprise Strategy Agent",
        description: "Cited executive KPI and variance briefs over permission-scoped data.",
        href: "/solutions/enterprise-strategy-agent",
        icon: "compass",
      },
      {
        id: "recruitment-agent",
        title: "Recruitment Agent",
        description: "Rubric-guided candidate screening evidence cards for hiring teams.",
        href: "/solutions/recruitment-agent",
        icon: "users",
      },
      {
        id: "call-center-voice-agent",
        title: "Call Center Voice Agent",
        description: "Guided inbound triage, appointment booking, and live warm transfers.",
        href: "/solutions/call-center-voice-agent",
        icon: "phone-wave",
      },
      {
        id: "law-agent",
        title: "Law Agent",
        description: "Playbook-aligned contract clause checks with page-cited redline notes.",
        href: "/solutions/law-agent",
        icon: "scale",
      },
      {
        id: "edi-agent",
        title: "EDI Agent",
        description: "Deterministic X12/EDIFACT validation and readable exception queues.",
        href: "/solutions/edi-agent",
        icon: "repeat",
      },
      {
        id: "aqua-agent",
        title: "Aqua Agent",
        description: "Water quality sensor telemetry and field maintenance checklists.",
        href: "/solutions/aqua-agent",
        icon: "droplets",
      },
      {
        id: "trade-agent",
        title: "Trade Agent",
        description: "Cross-document export checks and tariff classification support.",
        href: "/solutions/trade-agent",
        icon: "globe",
      },
    ],
    industriesHeading: "Industries",
    industries: [
      {
        id: "fleet-management",
        title: "Fleet Management",
        description: "Telematics, maintenance reminders, and route exception queues.",
        href: "/solutions/fleet-management",
        icon: "truck",
      },
      {
        id: "rnd",
        title: "Research & Development",
        description: "Cited experiment log indexing and prior-trial knowledge search.",
        href: "/solutions/rnd",
        icon: "flask",
      },
      {
        id: "ocean-management",
        title: "Ocean Management",
        description: "Coastal sensor feeds and intermittent-sync maritime logbooks.",
        href: "/solutions/ocean-management",
        icon: "anchor",
      },
      {
        id: "real-estate",
        title: "Real Estate",
        description: "Citation-linked lease abstraction and property maintenance portals.",
        href: "/solutions/real-estate",
        icon: "building",
      },
      {
        id: "banking",
        title: "Banking",
        description: "Auditable KYC pre-screening and maker-checker operations.",
        href: "/solutions/banking",
        icon: "landmark",
      },
      {
        id: "healthcare",
        title: "Healthcare",
        description: "Administrative referral intake and prior-auth checklists.",
        href: "/solutions/healthcare",
        icon: "heart-pulse",
      },
      {
        id: "insurance",
        title: "Insurance",
        description: "Claims packet sorting and endorsement lookup for adjusters.",
        href: "/solutions/insurance",
        icon: "shield",
      },
      {
        id: "energy-intelligence",
        title: "Energy Intelligence",
        description: "Sub-meter baseload anomaly alerts and utility bill audits.",
        href: "/solutions/energy-intelligence",
        icon: "zap",
      },
    ],
  },
  moreMenu: {
    ariaLabel: "More Technologies and Industries Menu",
    technologiesHeading: "Technologies",
    technologies: [
      { id: "python", label: "Python", href: "/more/technologies/python" },
      { id: "typescript", label: "TypeScript", href: "/more/technologies/typescript" },
      { id: "javascript", label: "JavaScript", href: "/more/technologies/javascript" },
      { id: "java", label: "Java", href: "/more/technologies/java" },
      { id: "c-sharp", label: "C#", href: "/more/technologies/c-sharp" },
      { id: "cpp", label: "C++", href: "/more/technologies/cpp" },
      { id: "go", label: "Go (Golang)", href: "/more/technologies/go" },
      { id: "php", label: "PHP", href: "/more/technologies/php" },
      { id: "ruby", label: "Ruby", href: "/more/technologies/ruby" },
      { id: "nextjs", label: "Next.js", href: "/more/technologies/nextjs" },
      { id: "react", label: "React", href: "/more/technologies/react" },
      { id: "angular", label: "Angular", href: "/more/technologies/angular" },
      { id: "vue", label: "Vue.js", href: "/more/technologies/vue" },
      { id: "django", label: "Django", href: "/more/technologies/django" },
      { id: "dotnet", label: ".NET", href: "/more/technologies/dotnet" },
      { id: "nodejs", label: "Node.js", href: "/more/technologies/nodejs" },
      { id: "aws", label: "AWS", href: "/more/technologies/aws" },
      { id: "azure", label: "Microsoft Azure", href: "/more/technologies/azure" },
      { id: "gcp", label: "Google Cloud (GCP)", href: "/more/technologies/gcp" },
      { id: "salesforce", label: "Salesforce", href: "/more/technologies/salesforce" },
      { id: "machine-learning", label: "Machine Learning", href: "/more/technologies/machine-learning" },
      { id: "power-bi", label: "Power BI", href: "/more/technologies/power-bi" },
      { id: "kotlin", label: "Kotlin", href: "/more/technologies/kotlin" },
      { id: "xamarin", label: "Xamarin", href: "/more/technologies/xamarin" },
    ],
    allTechnologiesLink: {
      id: "all-technologies",
      label: "All Technologies →",
      href: "/more/technologies/all",
    },
    industriesHeading: "Industries",
    industries: [
      { id: "hospitality", label: "Hospitality", href: "/more/industries/hospitality" },
      { id: "transportation", label: "Transportation", href: "/more/industries/transportation" },
      { id: "agriculture", label: "Agriculture", href: "/more/industries/agriculture" },
      { id: "banking", label: "Banking", href: "/more/industries/banking" },
      { id: "finance", label: "Finance", href: "/more/industries/finance" },
      { id: "insurance", label: "Insurance", href: "/more/industries/insurance" },
      { id: "real-estate", label: "Real Estate", href: "/more/industries/real-estate" },
      { id: "construction", label: "Construction", href: "/more/industries/construction" },
      { id: "healthcare", label: "Healthcare", href: "/more/industries/healthcare" },
      { id: "retail", label: "Retail", href: "/more/industries/retail" },
      { id: "aviation", label: "Aviation", href: "/more/industries/aviation" },
      { id: "automotive", label: "Automotive", href: "/more/industries/automotive" },
      { id: "martech", label: "Martech", href: "/more/industries/martech" },
      { id: "entertainment", label: "Entertainment", href: "/more/industries/entertainment" },
      { id: "oil-and-gas", label: "Oil & Gas", href: "/more/industries/oil-and-gas" },
      { id: "supply-chain", label: "Supply Chain", href: "/more/industries/supply-chain" },
      { id: "travel", label: "Travel", href: "/more/industries/travel" },
      { id: "startups", label: "Startups", href: "/more/industries/startups" },
    ],
    allIndustriesLink: {
      id: "all-industries",
      label: "All Industries →",
      href: "/more/industries/all",
    },
  },
};
