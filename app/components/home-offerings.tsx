"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import {
  useListing,
  ListingItems,
  ListingCard,
  ListingTitle,
} from "@/components/sections/listing-kit";
import {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home__product_grid_6,
  GeneratedImage_a53_home_offerings,
} from "../../components/generated-assets";

const TILE_IMAGES: ComponentType<{ className?: string }>[] = [
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home__product_grid_6,
];

const TILE_SPANS: string[] = [
  "md:col-span-4 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "md:col-span-3 md:row-span-1 aspect-[4/3] md:aspect-auto",
  "md:col-span-3 md:row-span-1 aspect-[4/3] md:aspect-auto",
  "md:col-span-3 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "md:col-span-2 md:row-span-1 aspect-[4/3] md:aspect-auto",
  "md:col-span-2 md:row-span-1 aspect-[4/3] md:aspect-auto",
];

const FALLBACK_SPAN = "md:col-span-3 md:row-span-1 aspect-[4/3] md:aspect-auto";

export default function HomeOfferings() {
  const listing = useListing("products", { limit: 6 });

  return (
    <section
      id="offerings"
      data-analytics-section="offerings"
      className="bg-[#faf6ee] pt-16 pb-16 md:pt-24 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <header>
          <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
            Shop by category
          </p>
          <h2 className="mt-3 max-w-[760px] font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-[#22201c]">
            Explore Plush, Figures, Cards, Apparel &amp; Accessories
          </h2>
          <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[#22201c]">
            Six core categories, each with its own page. Pick a tile to open the
            range.
          </p>
        </header>

        <ListingItems
          listing={listing}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-flow-row-dense md:auto-rows-[260px] md:grid-cols-12"
        >
          {listing.items.map((item, index) => {
            const Photo = TILE_IMAGES[index] ?? GeneratedImage_a53_home__product_grid_1;
            const isLead = index === 0;
            const span = TILE_SPANS[index] ?? FALLBACK_SPAN;

            return (
              <ListingCard
                key={item.url ?? String(index)}
                item={item}
                className={`group relative min-h-[220px] overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2 md:min-h-[260px] ${span} ${
                  isLead
                    ? "outline outline-2 outline-offset-[-2px] outline-[#866a00]"
                    : ""
                }`}
              >
                <div className="absolute inset-0">
                  <Photo className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(34,32,28,0.72), transparent 55%)",
                  }}
                  aria-hidden="true"
                />

                {isLead ? (
                  <>
                    <span
                      className="brand-shape absolute left-4 top-4 z-10 h-[54px] w-[44px] text-[#f7c400]"
                      aria-hidden="true"
                    />
                    <div className="absolute right-4 top-4 z-10 aspect-[4/3] w-[40%] max-w-[200px] overflow-hidden rounded-[10px] border border-[#e3dccb] bg-[#fffdf7]">
                      <GeneratedImage_a53_home_offerings className="h-full w-full object-cover" />
                    </div>
                  </>
                ) : null}

                <div className="absolute inset-x-4 bottom-4 z-10 flex items-center gap-2">
                  <ListingTitle
                    item={item}
                    className="text-base font-semibold leading-snug text-[#faf6ee]"
                  />
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#faf6ee]"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </ListingCard>
            );
          })}
        </ListingItems>

        <div className="mt-8 flex justify-end">
          <Link
            href="/shop"
            data-track-label="offerings_browse_all_products"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-[#866a00] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Browse all products
          </Link>
        </div>
      </div>
    </section>
  );
}
