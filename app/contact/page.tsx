import type { Metadata } from "next";
import { contactPageContent } from "@/content/contactPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = buildPageMetadata({
  title: contactPageContent.seo.title,
  description: contactPageContent.seo.description,
  path: "/contact",
  section: "Contact",
});

export default function ContactPage() {
  const { hero } = contactPageContent;

  return (
    <>
      <section
        aria-labelledby="contact-hero-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-16"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {hero.eyebrow}
            </p>
            <h1
              id="contact-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {hero.headline}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subheading}
            </p>
          </div>
        </div>
      </section>

      <ContactSection showSectionHeading={false} />
    </>
  );
}
