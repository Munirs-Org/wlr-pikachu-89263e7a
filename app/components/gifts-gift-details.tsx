import Link from "next/link";

const serviceAreas = [
  { title: "United States", href: "/service-areas/united-states" },
  { title: "Canada", href: "/service-areas/canada" },
  { title: "United Kingdom", href: "/service-areas/united-kingdom" },
  { title: "Europe", href: "/service-areas/europe" },
  { title: "Japan", href: "/service-areas/japan" },
  { title: "Australia", href: "/service-areas/australia" },
];

export default function GiftsGiftDetails() {
  return (
    <section
      id="gift-details"
      aria-labelledby="gift-details-heading"
      data-analytics-section="gift_details"
      className="w-full bg-[var(--color-background,#faf6ee)] py-16 md:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="mb-10">
          <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-[var(--color-foreground,#22201c)]">
            What&apos;s Inside
          </p>
          <h2
            id="gift-details-heading"
            className="mt-3 max-w-[22ch] font-[Bricolage_Grotesque] text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-[var(--color-foreground,#22201c)]"
          >
            Gift Details &amp; Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="rounded-[14px] border border-[#e3dccb] bg-[var(--color-surface,#fffdf7)] p-4 md:col-span-6 md:p-5">
            <img
              src="/wlr-placeholder.svg"
              alt="Studio photograph of two Pikachu plush toys, three collectible figures, and a fan of Pokémon trading cards on warm off-white paper"
              width={2400}
              height={1792}
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full rounded-[14px] object-cover object-center"
            />
            <Link
              href="/shop"
              data-track-label="gift_details_shop_collection"
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-[8px] bg-[var(--color-primary,#f7c400)] px-6 py-3.5 text-base font-semibold whitespace-nowrap text-[var(--color-primary-foreground,#22201c)] transition-colors hover:bg-[var(--color-foreground,#22201c)] hover:text-[var(--color-primary,#f7c400)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--color-foreground,#22201c)] focus-visible:ring-offset-[3px]"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="flex min-h-[420px] flex-col justify-between rounded-[14px] border border-[#e3dccb] bg-[var(--color-surface-alt,#f1ebdd)] p-8 md:col-span-6 md:p-10">
            <p className="max-w-[20ch] font-[Bricolage_Grotesque] text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.2] font-semibold text-[var(--color-foreground,#22201c)]">
              Collector-ready plush, figures, cards, apparel and accessories,
              gathered for gifting.
            </p>

            <div className="mt-8">
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <Link
                    key={area.href}
                    href={area.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${area.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex min-h-11 items-center rounded-[8px] border border-[#e3dccb] bg-[var(--color-surface,#fffdf7)] px-3.5 py-2 text-sm font-medium text-[var(--color-foreground,#22201c)] transition-colors hover:bg-[var(--color-primary,#f7c400)] hover:text-[var(--color-primary-foreground,#22201c)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground,#22201c)] focus-visible:ring-offset-2"
                  >
                    {area.title}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                data-track-label="gift_details_contact_support"
                className="mt-4 inline-block text-base break-words text-[var(--color-foreground,#22201c)] underline decoration-[var(--color-primary,#f7c400)] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground,#22201c)] focus-visible:ring-offset-2"
              >
                Contact our support team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
