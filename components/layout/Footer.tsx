import Link from "next/link";
import { siteContent } from "@/content/site";
import { isConfirmedValue } from "@/lib/utils/placeholders";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const { footer, contact, whatsapp, companyName } = siteContent;
  const currentYear = new Date().getFullYear();

  const telHref = isConfirmedValue(contact.phone)
    ? `tel:${contact.phone.replace(/[^\d+]/g, "")}`
    : null;
  const mailHref = isConfirmedValue(contact.email)
    ? `mailto:${contact.email}`
    : null;

  const linkColumns = [
    footer.columns.quickLinks,
    footer.columns.capabilities,
    footer.columns.industries,
    footer.columns.resources,
  ];

  return (
    <footer
      aria-label={footer.ariaLabel}
      className="border-t border-white/10 bg-primary text-white"
    >
      <div className="mx-auto max-w-container px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              aria-label={`${companyName} home`}
            >
              <BrandLogo tone="light" />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {footer.aboutSummary}
            </p>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <SiteIcon
                  name="map-pin"
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                />
                <div className="space-y-1">
                  <p className="leading-relaxed text-slate-200">{contact.address}</p>
                  <a
                    href={contact.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-300 underline-offset-4 hover:text-white hover:underline"
                  >
                    <span>{footer.mapLinkLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              {telHref && (
                <div className="flex items-center gap-2.5">
                  <SiteIcon
                    name="phone"
                    className="h-4 w-4 shrink-0 text-blue-300"
                  />
                  <a
                    href={telHref}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    {contact.phone}
                  </a>
                </div>
              )}

              {mailHref && (
                <div className="flex items-center gap-2.5">
                  <SiteIcon
                    name="mail"
                    className="h-4 w-4 shrink-0 text-blue-300"
                  />
                  <a
                    href={mailHref}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    {contact.email}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <SiteIcon
                  name="whatsapp"
                  className="h-4 w-4 shrink-0 text-emerald-300"
                />
                <a
                  href={whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 transition-colors hover:text-white"
                >
                  {footer.whatsappLabel}: {whatsapp.number}
                </a>
              </div>
            </div>

            <div className="pt-1">
              <SocialLinks surface="dark" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {linkColumns.map((column) => (
              <div key={column.heading} className="space-y-4">
                <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                  {column.heading}
                </h2>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {companyName}. {footer.copyrightRightsText}
          </p>
          <nav aria-label="Footer legal navigation">
            <ul className="flex flex-wrap items-center gap-5">
              {footer.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
