import Link from "next/link";

export default function WlrTemplatesProductsCta() {
  return (
    <section
      id="cta"
      data-analytics-section="wlr-templates-products-cta"
      aria-labelledby="wlr-templates-products-cta-heading"
      className="relative w-full overflow-hidden bg-[#22201c] py-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 md:px-8 lg:grid-cols-[1fr_420px]">
        <div className="z-10 flex max-w-[640px] flex-col items-start gap-6">
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#f7c400]">
            Next step
          </p>
          <h2
            id="wlr-templates-products-cta-heading"
            className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#faf6ee]"
          >
            Next Step
          </h2>
          <p className="max-w-[560px] text-[1rem] leading-[1.6] text-[#faf6ee]">
            Shop Pikachu plush toys, collectible figures, trading cards, apparel,
            accessories, and limited-edition collectibles.
          </p>
          <Link
            href="/shop"
            data-track-label="cta_shop_collection"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] border border-[#866a00] bg-[#866a00] px-6 py-3.5 text-[1rem] font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:border-[#866a00] hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#f7c400] focus-visible:ring-offset-[3px] focus-visible:ring-offset-[#22201c] motion-reduce:transition-none sm:w-auto"
          >
            Shop the Collection
          </Link>
        </div>

        <div className="relative h-[260px] lg:h-[518px]">
          <span
            className="brand-shape pointer-events-none absolute right-[-40px] bottom-[-40px] top-auto z-0 h-[296px] w-[240px] translate-y-0 text-primary lg:right-[-80px] lg:top-1/2 lg:bottom-auto lg:h-[518px] lg:w-[420px] lg:-translate-y-1/2"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
