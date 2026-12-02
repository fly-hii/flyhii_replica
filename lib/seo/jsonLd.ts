import { siteContent } from "@/content/site";
import { isConfirmedValue } from "@/lib/utils/placeholders";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const baseUrl = siteContent.seo.siteUrl.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const normalizedPath = item.path.startsWith("/") ? item.path : `/${item.path}`;
      const itemUrl = normalizedPath === "/" ? `${baseUrl}/` : `${baseUrl}${normalizedPath}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: itemUrl,
      };
    }),
  };
}

export function buildFaqJsonLd(items: FaqSchemaItem[]) {
  const validItems = items.filter(
    (item) => item.question.trim().length > 0 && item.answer.trim().length > 0
  );

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildOrganizationJsonLd() {
  const verifiedSocialUrls = siteContent.social
    .map((item) => item.url)
    .filter((url) => url.startsWith("https://") || url.startsWith("http://"));

  const streetAddress = siteContent.contact.address
    .replace(/,\s*Hyderabad,?\s*Telangana\s*\d{6},?\s*India$/i, "")
    .trim();

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteContent.companyName,
    url: siteContent.seo.siteUrl,
    ...(siteContent.logo.assetPath
      ? { logo: `${siteContent.seo.siteUrl}${siteContent.logo.assetPath}` }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    ...(isConfirmedValue(siteContent.contact.phone)
      ? { telephone: siteContent.contact.phone }
      : {}),
    ...(isConfirmedValue(siteContent.contact.email)
      ? { email: siteContent.contact.email }
      : {}),
    ...(verifiedSocialUrls.length > 0 ? { sameAs: verifiedSocialUrls } : {}),
  };
}
