import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTechnologyBySlug, technologiesCatalog } from "@/content/more";
import { buildFaqJsonLd } from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { TechnologyDetailSections } from "@/components/more/TechnologyDetailSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return technologiesCatalog.map((tech) => ({
    slug: tech.slug,
  }));
}

interface TechnologyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: TechnologyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechnologyBySlug(slug);

  if (!tech) {
    return buildPageMetadata({
      title: "Technology Not Found",
      description: "The requested technology page could not be found.",
      path: `/more/technologies/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: tech.seo.title,
    description: tech.seo.description,
    path: tech.href,
    section: tech.category,
    ogTitle: tech.hero.headline,
    ogDescription: tech.seo.description,
  });
}

export default async function TechnologyDetailPage({
  params,
}: TechnologyDetailPageProps) {
  const { slug } = await params;
  const tech = getTechnologyBySlug(slug);

  if (!tech) {
    notFound();
  }

  return (
    <>
      {tech.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(tech.faqs)} />}
      <TechnologyDetailSections tech={tech} />
    </>
  );
}
