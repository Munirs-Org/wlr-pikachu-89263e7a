import Link from "next/link";

const regions = [
  { title: "United States", href: "/service-areas/united-states", slug: "united_states" },
  { title: "Canada", href: "/service-areas/canada", slug: "canada" },
  { title: "United Kingdom", href: "/service-areas/united-kingdom", slug: "united_kingdom" },
  { title: "Europe", href: "/service-areas/europe", slug: "europe" },
  { title: "Japan", href: "/service-areas/japan", slug: "japan" },
  { title: "Australia", href: "/service-areas/australia", slug: "australia" },
];

export default function HomeShippingRegions() {
  return (
    <section
      id="shipping"
      aria-labelledby="shipping-regions-heading"
      className="bg-[#faf6ee] py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="relative min-h-[520px] overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#ffffff] md:aspect-[21/9] md:min-h-[520px]">
          <img
            src="/wlr-placeholder.svg"
            alt="Pikachu collectibles packed for international delivery"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 bg-gradient-to-t from-[#22201c]/95 via-[#22201c]/55 to-transparent"
          />

          <nav
            aria-label="Shipping regions"
            className="absolute left-4 right-4 top-4 z-20 flex flex-wrap gap-2 md:left-6 md:right-6 md:top-6"
          >
            {regions.map((region) => (
              <Link
                key={region.href}
                href={region.href}
                data-track-action="service_area_click"
                data-track-label={`area_${region.slug}`}
                className="inline-flex min-h-[44px] items-center rounded-[8px] bg-[#866a00] px-4 text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#faf6ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffffff] motion-reduce:transition-none"
              >
                {region.title}
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-4 left-4 right-4 z-20 max-w-[720px] md:bottom-6 md:left-6 md:right-6">
            <p className="mb-2 text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#f7c400]">
              Shipping
            </p>
            <h2
              id="shipping-regions-heading"
              className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#14161a]"
            >
              Shipping Across Regions
            </h2>
            <p className="mt-2 max-w-[640px] text-base leading-[1.6] text-[#faf6ee]/90">
              Delivery to the United States, Canada, the United Kingdom, Europe, Japan, and
              Australia.
            </p>
          </div>
        </div>

        <Link
          href="/service-areas"
          data-track-action="service_area_click"
          data-track-label="area_all_regions"
          className="mt-5 inline-flex items-center gap-2 rounded-[4px] text-base font-semibold text-white underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#866a00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ee] motion-reduce:transition-none"
        >
          See service areas
        </Link>
      </div>
    </section>
  );
}
