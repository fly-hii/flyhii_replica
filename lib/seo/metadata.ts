import type { Metadata } from "next";
import { siteContent } from "@/content/site";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  section?: string;
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
}

export function buildOgImageUrl({
  title,
  section,
  description,
}: {
  title: string;
  section?: string;
  description?: string;
}): string {
  const params = new URLSearchParams();
  params.set("title", title.slice(0, 120));
  if (section) {
    params.set("section", section.slice(0, 48));
  }
  if (description) {
    params.set("subtitle", description.slice(0, 160));
  }
  return `/api/og?${params.toString()}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  section,
  ogTitle,
  ogDescription,
  noIndex = false,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;
  const ogImageUrl = buildOgImageUrl({
    title: resolvedOgTitle,
    section,
    description: resolvedOgDescription,
  });

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: normalizedPath,
      siteName: siteContent.companyName,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${resolvedOgTitle} — ${siteContent.companyName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [ogImageUrl],
    },
  };
}
