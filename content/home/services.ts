import type { SiteIconName } from "@/components/ui/SiteIcon";
import { serviceDetails, servicesDirectoryContent } from "@/content/services";

export interface ServiceCardItem {
  id: string;
  title: string;
  slug: string;
  href: string;
  description: string;
  badge?: string;
  icon: SiteIconName;
}

export interface ServicesContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  cardCtaLabel: string;
  items: ServiceCardItem[];
}

export const servicesContent: ServicesContent = {
  eyebrow: servicesDirectoryContent.eyebrow,
  heading: servicesDirectoryContent.heading,
  subtitle: servicesDirectoryContent.subtitle,
  cardCtaLabel: servicesDirectoryContent.cardCtaLabel,
  items: serviceDetails.map((service) => ({
    id: service.id,
    title: service.title,
    slug: service.slug,
    href: service.href,
    description: service.summary,
    badge: service.badge,
    icon: service.icon,
  })),
};
