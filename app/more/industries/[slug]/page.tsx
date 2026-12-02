import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustryBySlug, industriesCatalog } from "@/content/more";
import { buildFaqJsonLd } from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { IndustryDetailSections } from "@/components/more/IndustryDetailSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return industriesCatalog.map((ind) => ({
    slug: ind.slug,
  }));
}

interface IndustryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: IndustryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return buildPageMetadata({
      title: "Industry Not Found",
      description: "The requested industry page could not be found.",
      path: `/more/industries/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: industry.seo.title,
    description: industry.seo.description,
    path: industry.href,
    section: "Industries",
    ogTitle: industry.hero.headline,
    ogDescription: industry.seo.description,
  });
}

export default async function IndustryDetailPage({
  params,
}: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return (
    <>
      {industry.faqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(industry.faqs)} />
      )}
      <IndustryDetailSections industry={industry} />
    </>
  );
}
