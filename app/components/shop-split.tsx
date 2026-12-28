const AREAS = [
  { title: "United States", href: "/service-areas/united-states", slug: "united-states" },
  { title: "Canada", href: "/service-areas/canada", slug: "canada" },
  { title: "United Kingdom", href: "/service-areas/united-kingdom", slug: "united-kingdom" },
  { title: "Europe", href: "/service-areas/europe", slug: "europe" },
  { title: "Japan", href: "/service-areas/japan", slug: "japan" },
  { title: "Australia", href: "/service-areas/australia", slug: "australia" },
];

export default function ShopSplit() {
  return (
    <section
      id="discover-more"
      aria-labelledby="shop-split-heading"
      data-analytics-section="shop-split"
      className="relative bg-[#22201c] pt-[clamp(64px,9vw,104px)] pb-0"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <span aria-hidden="true" className="block h-[3px] w-8 bg-[#f7c400]" />
        <p className="mt-4 text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#f7c400]">
          Discover More
        </p>
        <h2
          id="shop-split-heading"
          className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.02em] text-[#faf6ee] [text-wrap:balance]"
        >
          Product Details &amp; Availability
        </h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-5">
            <div className="mb-8 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-6 md:p-8 lg:mb-[72px]">
              <p className="text-base leading-[1.6] text-[#22201c]">
                Pikachu plush toys, collectible figures, trading cards, apparel, accessories and
                limited-edition sets. For inquiries, contact{" "}
                <a
                  href="mailto:support@pikachu.example"
                  className="rounded-sm underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2"
                >
                  support@pikachu.example
                </a>
                .
              </p>

              <hr className="my-6 border-t border-[#e3dccb]" />

              <div className="flex flex-wrap gap-2">
                {AREAS.map((area) => (
                  <a
                    key={area.slug}
                    href={area.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${area.slug}`}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[#e3dccb] bg-[#faf6ee] px-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c] transition-colors hover:border-[#22201c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf7]"
                  >
                    {area.title}
                  </a>
                ))}
              </div>

              <a
                href="#browse-collection"
                data-track-label="shop_split_shop_collection"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf7]"
              >
                Shop the Collection
              </a>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7">
            <div className="rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-3">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures and trading cards arranged on warm off-white paper"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full rounded-[10px] object-cover object-[65%_40%]"
              />
            </div>
            <img
              src="/assets/images/01-brand-person.webp"
              alt="A large retro handheld game console with a matte electric-yellow shell, charcoal d-pad and two round buttons"
              width={954}
              height={1419}
              loading="eager"
              decoding="sync"
              className="pointer-events-none absolute bottom-0 left-[-8px] z-20 h-[200px] w-auto drop-shadow-[0_12px_32px_rgba(34,32,28,0.10)] lg:left-[-32px] lg:h-[320px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
