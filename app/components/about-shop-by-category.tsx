"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

export default function AboutShopByCategory() {
  const listing = useListing("products", { limit: 4 });
  const items = listing.items ?? [];

  return (
    <section
      id="shop-by-category"
      data-analytics-section="shop-by-category"
      className="relative bg-[#f1ebdd] py-20 lg:py-24"
    >
      <span
        className="brand-shape text-[#14161a] absolute right-4 top-6 hidden lg:block"
        aria-hidden="true"
        style={{ width: "140px", height: "173px", opacity: 0.6 }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="relative z-[1] mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
              Shop by Category
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c] text-balance">
              Shop by Category
            </h2>
          </div>
          <p className="max-w-[52ch] text-base leading-[1.6] text-[#22201c]/80">
            Start with plush, figures, cards or apparel, then explore accessories,
            stationery, home décor and gift sets.
          </p>
        </div>

        <ListingItems
          listing={listing}
          className="relative z-[1] grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {items.map((item, index) => (
            <ListingCard
              key={item.url ?? `${item.title}-${index}`}
              item={item}
              className="group flex min-h-[44px] flex-col overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] transition-transform duration-200 hover:border-[#866a00] focus-within:ring-[3px] focus-within:ring-[#22201c] focus-within:ring-offset-[3px] motion-safe:hover:-translate-y-1"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#f1ebdd]">
                <ListingImage
                  item={item}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4 lg:p-5">
                <ListingTitle
                  item={item}
                  className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.15] text-[#22201c]"
                />
                {item.excerpt ? (
                  <p className="text-[0.9375rem] leading-[1.5] text-[#22201c]/80">
                    {item.excerpt}
                  </p>
                ) : null}
                <span
                  className="mt-auto inline-flex items-center gap-2 pt-3 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4"
                  aria-hidden="true"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </ListingCard>
          ))}
        </ListingItems>
      </div>
    </section>
  );
}
