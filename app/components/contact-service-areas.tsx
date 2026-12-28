"use client";

import Link from "next/link";

type ServiceArea = {
  title: string;
  href: string;
  slug: string;
};

const SERVICE_AREAS: ServiceArea[] = [
  { title: "United States", href: "/service-areas/united-states", slug: "united-states" },
  { title: "Canada", href: "/service-areas/canada", slug: "canada" },
  { title: "United Kingdom", href: "/service-areas/united-kingdom", slug: "united-kingdom" },
  { title: "Europe", href: "/service-areas/europe", slug: "europe" },
  { title: "Japan", href: "/service-areas/japan", slug: "japan" },
  { title: "Australia", href: "/service-areas/australia", slug: "australia" },
];

export default function ContactServiceAreas() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="bg-background pt-[72px] pb-[88px] lg:pt-[88px] lg:pb-[104px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-[#e3dccb]" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#866a00" />
          </svg>
          <span className="h-px flex-1 bg-[#e3dccb]" />
        </div>

        <p className="mb-3 text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-foreground/70">
          Delivery
        </p>
        <h2
          id="service-areas-heading"
          className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-foreground"
        >
          Service Areas
        </h2>

        <div className="relative mt-8">
          <div className="overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-2.5">
            <img
              src="/wlr-placeholder.svg"
              alt="Wide studio photograph of an open kraft box with a Pikachu plush, trading cards and folded charcoal and yellow apparel on warm off-white paper"
              className="aspect-[21/9] w-full rounded-[10px] object-cover"
              style={{ objectPosition: "50% 55%" }}
              loading="eager"
              decoding="sync"
            />
          </div>

          <nav
            aria-label="Service areas"
            className="z-10 mt-3 lg:absolute lg:bottom-2.5 lg:left-2.5 lg:right-2.5 lg:mt-0"
          >
            <ul className="grid grid-cols-2 overflow-hidden rounded-[10px] bg-primary sm:grid-cols-3 lg:grid-cols-6">
              {SERVICE_AREAS.map((area, index) => (
                <li
                  key={area.slug}
                  className={[
                    index >= 2 ? "border-t border-[rgba(34,32,28,0.15)] lg:border-t-0" : "",
                    index > 0 ? "lg:border-l lg:border-[rgba(34,32,28,0.15)]" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <Link
                    href={area.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${area.slug}`}
                    className="flex min-h-[48px] items-center justify-center px-4 py-3 text-center text-[0.95rem] font-semibold text-white transition-colors hover:bg-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-5 max-w-[760px] text-[1rem] leading-[1.6] text-foreground/80 lg:mt-6">
          Delivery to the United States, Canada, the United Kingdom, Europe, Japan and Australia.
        </p>
      </div>
    </section>
  );
}
