import React from "react";

export default function ShopEditorial() {
  return (
    <section
      id="start-your-journey"
      data-analytics-section="shop-editorial"
      aria-labelledby="shop-editorial-heading"
      className="w-full bg-[#faf6ee] py-[clamp(64px,9vw,104px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              aria-hidden="true"
              className="block h-[3px] w-8 bg-[#866a00]"
            />
            <p className="mt-4 text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]">
              Start Your Journey
            </p>
            <h2
              id="shop-editorial-heading"
              className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.02em] text-[#22201c] [text-wrap:balance]"
            >
              Explore the World:{" "}
              <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[8px]">
                Shop the Collection
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[1.0625rem] leading-[1.6] text-[#4a453c]">
              Explore Pikachu plush toys, collectible figures, trading cards,
              apparel, accessories and limited-edition collectibles. Every
              category has its own page, and service covers the United States,
              Canada, United Kingdom, Europe, Japan and Australia.
            </p>
            <a
              href="#browse-collection"
              data-track-label="shop_editorial_shop_collection"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 text-center font-semibold text-primary-foreground transition-colors duration-200 hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ee] motion-reduce:transition-none sm:w-auto"
            >
              <span className="whitespace-nowrap">Shop the Collection</span>
            </a>
          </div>
        </div>

        <div className="relative mt-10">
          <div className="rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-3">
            <img
              src="/wlr-placeholder.svg"
              alt="Pikachu plush toys, collectible figures and trading cards arranged on warm off-white paper"
              width={2400}
              height={1792}
              loading="eager"
              decoding="sync"
              className="aspect-[21/9] w-full rounded-[10px] object-cover object-center"
            />
          </div>
          <span
            aria-hidden="true"
            className="brand-shape absolute -top-5 -right-3 z-10 h-[69px] w-14 text-primary"
          />
        </div>
      </div>
    </section>
  );
}
