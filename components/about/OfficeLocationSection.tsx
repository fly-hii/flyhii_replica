import { aboutPageContent } from "@/content/about";
import { siteContent } from "@/content/site";
import { isConfirmedValue } from "@/lib/utils/placeholders";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function OfficeLocationSection() {
  const { office } = aboutPageContent;
  const { contact, whatsapp } = siteContent;

  const telHref = isConfirmedValue(contact.phone)
    ? `tel:${contact.phone.replace(/[^\d+]/g, "")}`
    : null;
  const mailHref = isConfirmedValue(contact.email)
    ? `mailto:${contact.email}`
    : null;

  return (
    <section
      aria-labelledby="office-location-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="office-location-heading"
          eyebrow={office.eyebrow}
          heading={office.heading}
          subtitle={office.subtitle}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-card border border-surface-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-5">
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SiteIcon name="map-pin" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-primary">
                    {office.addressLabel}
                  </h3>
                  <p className="mt-1 leading-relaxed text-ink-muted">
                    {contact.address}
                  </p>
                  <a
                    href={contact.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              {telHref && (
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <SiteIcon name="phone" className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-primary">
                      {office.phoneLabel}
                    </h3>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={telHref}
                        className="text-ink-muted hover:text-accent"
                      >
                        {contact.phone}
                      </a>
                      <a
                        href={whatsapp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-emerald-700 hover:underline"
                      >
                        Chat on WhatsApp ({whatsapp.number})
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {mailHref && (
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <SiteIcon name="mail" className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-primary">
                      {office.emailLabel}
                    </h3>
                    <a
                      href={mailHref}
                      className="mt-1 inline-block text-ink-muted hover:text-accent"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SiteIcon name="clock" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-primary">
                    {office.hoursLabel}
                  </h3>
                  <p className="mt-1 text-ink-muted">{office.hoursValue}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-surface-border pt-5">
              <SocialLinks surface="light" />
            </div>

            <div className="rounded-control border border-dashed border-surface-border bg-surface-muted/70 p-4 text-xs text-ink-muted">
              {office.photoPlaceholder}
            </div>
          </div>

          <div className="overflow-hidden rounded-card border border-surface-border bg-surface shadow-card lg:col-span-7">
            <iframe
              src={contact.mapEmbedUrl}
              title={office.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
