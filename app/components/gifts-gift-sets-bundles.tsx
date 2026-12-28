"use client";

import Link from "next/link";
import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

export default function GiftsGiftSetsBundles() {
  const listing = useListing("products", { limit: 4 });
  const items = listing.items ?? [];
  const [lead, ...rest] = items;

  const leadSpan = rest.length === 0 ? "md:col-span-12" : "md:col-span-6";

  const tileSpan = (index: number) => {
    if (rest.length === 1) return "col-span-2";
    if (rest.length === 2) return "col-span-1";
    return index === 0 ? "col-span-2" : "col-span-1";
  };

  return (
    <section
      id="gift-sets-bundles"
      data-analytics-section="gift-sets-bundles"
      className="w-full bg-[#fffdf7] py-16 md:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[42ch]">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-foreground">
              Curated for Giving
            </p>
            <h2 className="mt-3 font-[Bricolage_Grotesque] text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-foreground">
              Gift Sets &amp; Bundles
            </h2>
            <p className="mt-4 font-[DM_Sans] text-base leading-[1.6] text-foreground">
              Pick a ready-made set or build a gift from plush, figures, cards,
              apparel, and accessories.
            </p>
          </div>
          <Link
            href="/shop"
            data-track-label="gift_sets_browse_all_gifts"
            className="inline-flex min-h-[44px] shrink-0 items-center self-start text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 md:self-auto"
          >
            Browse all gifts
          </Link>
        </div>

        {items.length > 0 ? (
          <ListingItems
            listing={listing}
            className="grid grid-cols-1 gap-5 md:grid-cols-12"
          >
            {lead ? (
              <ListingCard
                item={lead}
                className={`${leadSpan} group relative block h-[520px] overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#f1ebdd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 md:h-[560px]`}
              >
                <div className="brand-window absolute left-6 top-6 z-[1] h-[321px] w-[260px] md:h-[420px] md:w-[340px]">
                  <ListingImage
                    item={lead}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                </div>
                <span className="absolute bottom-6 left-6 z-[2] inline-flex max-w-[calc(100%-3rem)] items-center gap-2 rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-5 py-3 text-base font-semibold text-primary-foreground transition-colors group-hover:bg-foreground group-hover:text-primary">
                  <ListingTitle
                    item={lead}
                    className="text-base font-semibold text-primary-foreground no-underline group-hover:text-primary"
                  />
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </ListingCard>
            ) : null}

            {rest.length > 0 ? (
              <div className="grid grid-cols-2 gap-5 md:col-span-6">
                {rest.map((item, index) => (
                  <ListingCard
                    key={item.id ?? item.url ?? index}
                    item={item}
                    className={`${tileSpan(index)} group relative block h-[240px] overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#f1ebdd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 md:h-[270px]`}
                  >
                    <ListingImage
                      item={item}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
                    />
                    <span className="absolute bottom-4 left-4 z-[2] inline-flex max-w-[calc(100%-2rem)] items-center rounded-[8px] bg-foreground px-3.5 py-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ListingTitle
                        item={item}
                        className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-background no-underline group-hover:text-primary-foreground"
                      />
                    </span>
                  </ListingCard>
                ))}
              </div>
            ) : null}
          </ListingItems>
        ) : null}
      </div>
    </section>
  );
}
