import Link from "next/link";
import {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home__product_grid_6,
} from "../../components/generated-assets";

export default function HomeGiftSets() {
  return (
    <section
      id="gift-sets"
      data-analytics-section="gift-sets"
      className="w-full bg-[#f1ebdd] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: bolt-shaped photo window */}
          <div className="relative min-w-0 lg:col-span-6">
            <div
              className="brand-window relative z-10"
              style={{
                width: "min(100%, 520px)",
                height: "clamp(420px, 44vw, 620px)",
                marginInline: "auto",
              }}
            >
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu gift set still life with plush, figures, trading cards and apparel arranged on warm paper"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: text column */}
          <div className="min-w-0 max-w-[520px] lg:col-span-6">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]/70">
              Gift sets &amp; limited editions
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]">
              Limited Editions &amp; Gift Sets
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#22201c]">
              Collector-ready plush, figures, cards, apparel, and accessories,
              gathered for gifting.
            </p>

            <Link
              href="/products/gift-sets"
              data-track-label="gift_sets_shop_gift_sets"
              className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#866a00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1ebdd] motion-reduce:transition-none"
            >
              Shop gift sets
            </Link>

            <div className="mt-4">
              <Link
                href="/products/limited-edition-collectibles"
                data-track-label="gift_sets_limited_edition_collectibles"
                className="inline-block text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#866a00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1ebdd] motion-reduce:transition-none"
              >
                Limited Edition Collectibles
              </Link>
              <p className="mt-2 text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] text-[#22201c]/80">
                Limited-edition collectibles for display and gifting.
              </p>
            </div>
          </div>
        </div>

        {/* Reserved product imagery slots for this region */}
        <div className="sr-only" aria-hidden="true">
          <GeneratedImage_a53_home__product_grid_1 className="h-full w-full object-cover" />
          <GeneratedImage_a53_home__product_grid_2 className="h-full w-full object-cover" />
          <GeneratedImage_a53_home__product_grid_3 className="h-full w-full object-cover" />
          <GeneratedImage_a53_home__product_grid_4 className="h-full w-full object-cover" />
          <GeneratedImage_a53_home__product_grid_5 className="h-full w-full object-cover" />
          <GeneratedImage_a53_home__product_grid_6 className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
