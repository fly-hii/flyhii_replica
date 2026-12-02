import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allSolutions, getSolutionBySlug } from "@/content/solutions";
import { buildFaqJsonLd } from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { SolutionProblemSolutionResult } from "@/components/solutions/SolutionProblemSolutionResult";
import { SolutionFeatures } from "@/components/solutions/SolutionFeatures";
import { SolutionHowItWorks } from "@/components/solutions/SolutionHowItWorks";
import { SolutionInteractiveDemoSection } from "@/components/solutions/SolutionInteractiveDemo";
import { SolutionUseCases } from "@/components/solutions/SolutionUseCases";
import { SolutionIntegrationsSecurity } from "@/components/solutions/SolutionIntegrationsSecurity";
import { SolutionTestimonials } from "@/components/solutions/SolutionTestimonials";
import { SolutionFaqAccordion } from "@/components/solutions/SolutionFaqAccordion";
import { SolutionDemoForm } from "@/components/solutions/SolutionDemoForm";
import { SolutionCtaBand } from "@/components/solutions/SolutionCtaBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return allSolutions.map((solution) => ({
    slug: solution.slug,
  }));
}

interface SolutionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SolutionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return buildPageMetadata({
      title: "Solution Not Found",
      description: "The requested solution page could not be found.",
      path: `/solutions/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: solution.seo.title,
    description: solution.seo.description,
    path: solution.href,
    section: solution.categoryLabel,
    ogTitle: solution.hero.headline,
    ogDescription: solution.seo.description,
  });
}

export default async function SolutionDetailPage({
  params,
}: SolutionDetailPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  return (
    <>
      {solution.faqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(solution.faqs)} />
      )}
      <SolutionHero solution={solution} />
      <SolutionProblemSolutionResult solution={solution} />
      <SolutionFeatures solution={solution} />
      <SolutionHowItWorks solution={solution} />
      <SolutionInteractiveDemoSection demo={solution.interactiveDemo} />
      <SolutionUseCases solution={solution} />
      <SolutionIntegrationsSecurity solution={solution} />
      <SolutionTestimonials testimonials={solution.testimonials} />
      <SolutionFaqAccordion faqs={solution.faqs} />
      <SolutionDemoForm solution={solution} />
      <SolutionCtaBand />
    </>
  );
}
