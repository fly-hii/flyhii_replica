export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
}

export interface TechnologyPartnersContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  partnershipDisclaimer: string;
  items: TechnologyItem[];
}

export const technologyPartnersContent: TechnologyPartnersContent = {
  eyebrow: "Ecosystem & Stack",
  heading: "Technologies We Work With",
  subtitle:
    "Cloud platforms, messaging gateways, and business APIs our engineers integrate in production.",
  partnershipDisclaimer:
    "[CONFIRM: display official partner badges only where written partner agreements exist]",
  items: [
    { id: "aws", name: "AWS", category: "Cloud Infrastructure" },
    { id: "azure", name: "Microsoft Azure", category: "Cloud & AI" },
    { id: "twilio", name: "Twilio", category: "Voice & Messaging APIs" },
    { id: "zoho", name: "Zoho", category: "Business & CRM Integration" },
    { id: "wati", name: "Wati", category: "WhatsApp Business Automation" },
    { id: "aisensy", name: "AiSensy", category: "Customer Engagement" },
    {
      id: "tech-confirm-1",
      name: "[CONFIRM: additional platform/tool]",
      category: "Stack",
    },
    {
      id: "tech-confirm-2",
      name: "[CONFIRM: additional platform/tool]",
      category: "Stack",
    },
  ],
};
