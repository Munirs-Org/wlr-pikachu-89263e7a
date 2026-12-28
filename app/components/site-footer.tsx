import Link from "next/link";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "../../site-config";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "Shop",
    links: [{ label: "All Products", href: "/shop" }],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Limited Editions", href: "/limited-editions" },
      { label: "Gifts", href: "/gifts" },
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "Service Areas", href: "/service-areas" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const FALLBACK_LEGAL = "© 2026 Pikachu. All rights reserved.";

export default function SiteFooter() {
  const footer = siteConfig?.footer;
  const contact = footer?.contact ?? null;
  const brandName = footer?.siteName || siteConfig?.header?.siteName || "Pikachu";
  const logoSrc = footer?.logoImageSrc || siteConfig?.header?.logoImageSrc || "/assets/brand/logo.png";
  const tagline = footer?.tagline;
  const legalText =
    typeof footer?.legal === "string" && footer.legal.trim().length > 0 ? footer.legal : FALLBACK_LEGAL;

  const email = contact?.email;
  const phone = contact?.phone;
  const address = contact?.address;
  const hours = contact?.hours;
  const serviceAreas = Array.isArray(contact?.serviceAreas) ? contact.serviceAreas : [];

  return (
    <footer
      className="w-full border-t border-[var(--color-border,#e3dccb)] bg-[var(--color-surface,#fffdf7)] text-[var(--color-foreground,#22201c)]"
      aria-label="Site footer"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand block */}
          <div className="min-w-0">
            <Link
              href="/"
              data-track-label="logo"
              className="inline-flex items-center rounded-[var(--radius-md,10px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f7c400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#fffdf7)]"
            >
              <img
                src={logoSrc}
                alt={brandName}
                loading="eager"
                decoding="sync"
                className="h-11 w-auto max-w-[240px] object-contain sm:h-14 sm:max-w-[320px]"
              />
              <span className="sr-only">{brandName}</span>
            </Link>

            {tagline ? (
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-foreground,#22201c)]/70">
                {tagline}
              </p>
            ) : null}

            <ul className="mt-8 space-y-3 text-sm">
              {email ? (
                <li className="flex items-start gap-3">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-foreground,#22201c)]/60"
                  />
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-[var(--color-foreground,#22201c)]/80 underline-offset-4 transition-colors hover:text-[var(--color-foreground,#22201c)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f7c400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#fffdf7)]"
                  >
                    {email}
                  </a>
                </li>
              ) : null}

              {phone ? (
                <li className="flex items-start gap-3">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-foreground,#22201c)]/60"
                  />
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    data-track-label="phone_call"
                    className="tabular-nums text-[var(--color-foreground,#22201c)]/80 underline-offset-4 transition-colors hover:text-[var(--color-foreground,#22201c)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f7c400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#fffdf7)]"
                  >
                    {phone}
                  </a>
                </li>
              ) : null}

              {address ? (
                <li className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-foreground,#22201c)]/60"
                  />
                  <span className="text-[var(--color-foreground,#22201c)]/80">{address}</span>
                </li>
              ) : null}

              {hours ? (
                <li className="flex items-start gap-3">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-foreground,#22201c)]/60"
                  />
                  <span className="text-[var(--color-foreground,#22201c)]/80">{hours}</span>
                </li>
              ) : null}
            </ul>

            {serviceAreas.length > 0 ? (
              <div className="mt-8">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-foreground,#22201c)]/60">
                  <Globe aria-hidden="true" className="h-4 w-4 shrink-0" />
                  Service areas
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {serviceAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-[var(--radius-sm,6px)] border border-[var(--color-border,#e3dccb)] bg-[var(--color-surface-alt,#f1ebdd)] px-2.5 py-1 text-xs font-medium text-[var(--color-foreground,#22201c)]/80"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="contents">
            {columns.map((column) => (
              <div key={column.title} className="min-w-0">
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-foreground,#22201c)] [font-family:var(--font-display,'Bricolage Grotesque'),sans-serif]">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block text-sm text-[var(--color-foreground,#22201c)]/75 underline-offset-4 transition-colors hover:text-[var(--color-foreground,#22201c)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f7c400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#fffdf7)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Legal bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--color-border,#e3dccb)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--color-foreground,#22201c)]/65">{legalText}</p>
          <p className="text-sm text-[var(--color-foreground,#22201c)]/65">
            {brandName} ships collectibles worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
