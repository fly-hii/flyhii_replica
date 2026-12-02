import type { SiteIconName } from "@/components/ui/SiteIcon";

export interface CommitmentItem {
  id: string;
  title: string;
  description: string;
  icon: SiteIconName;
}

export interface CommitmentsContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: CommitmentItem[];
}

export const commitmentsContent: CommitmentsContent = {
  eyebrow: "Our Commitments",
  heading: "Standards We Hold Ourselves To",
  subtitle: "[CONFIRM: Commitments section intro line]",
  items: [
    {
      id: "quality",
      title: "Quality",
      description:
        "[CONFIRM: specific Quality commitment — e.g. peer-reviewed pull requests, automated test checks, and documented acceptance reviews.]",
      icon: "check-badge",
    },
    {
      id: "security",
      title: "Security",
      description:
        "[CONFIRM: specific Security commitment — e.g. least-privilege access, encrypted data handling, and dependency hygiene.]",
      icon: "shield",
    },
    {
      id: "transparency",
      title: "Transparency",
      description:
        "[CONFIRM: specific Transparency commitment — e.g. shared sprint boards, weekly demos, and clear visibility into blockers.]",
      icon: "eye",
    },
    {
      id: "on-time-delivery",
      title: "On-time Delivery",
      description:
        "[CONFIRM: specific On-time Delivery commitment — e.g. milestone-based sprint planning with early risk escalation.]",
      icon: "clock",
    },
  ],
};
