import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, serviceDetails } from "@/content/services";
import { buildFaqJsonLd } from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { ServiceDeliverables } from "@/components/services/ServiceDeliverables";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceTechStack } from "@/components/services/ServiceTechStack";
import { ServiceRelatedProducts } from "@/components/services/ServiceRelatedProducts";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { ServiceCtaForm } from "@/components/services/ServiceCtaForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map((service) => ({
    slug: service.slug,
  }));
}

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: service.href,
    section: "Services",
    ogTitle: service.hero.headline,
    ogDescription: service.seo.description,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {service.faqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(service.faqs)} />
      )}
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceDeliverables service={service} />
      <ServiceProcess service={service} />
      <ServiceTechStack service={service} />
      <ServiceRelatedProducts service={service} />
      <ServiceFaqAccordion faqs={service.faqs} />
      <ServiceCtaForm service={service} />
    </>
  );
}
