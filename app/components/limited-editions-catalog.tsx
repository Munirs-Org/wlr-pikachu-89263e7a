"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4 10h11M11 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const cardBase =
  "group relative flex flex-col rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-3 text-[#22201c] transition-[transform,border-color] duration-200 ease-out hover:border-[#22201c] focus-within:border-[#22201c] focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-[#22201c] motion-safe:md:hover:-translate-y-[3px] motion-reduce:transition-none";

export default function LimitedEditionsCatalog() {
  const listing = useListing("products", { limit: 6 });
  const items = listing.items ?? [];
  const [lead, ...rest] = items;

  return (
    <section
      id="explore-collectibles"
      data-analytics-section="limited-editions-catalog"
      className="scroll-mt-24 bg-[#faf6ee] py-16 md:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-7 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="min-w-0">
            <p className="mb-3 text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#6b6558]">
              The range
            </p>
            <h2 className="max-w-[820px] text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]">
              Explore{" "}
              <span
                className="px-[2px]"
                style={{
                  backgroundImage: "linear-gradient(transparent 62%, #866a00 62%)",
                }}
              >
                Limited Edition
              </span>{" "}
              Pokémon Collectibles
            </h2>
          </div>
          <p className="max-w-[560px] text-base leading-[1.6] text-[#4a463f]">
            Plush, figures, cards, apparel and accessories, each with its own
            page.
          </p>
        </div>

        {lead ? (
          <ListingItems
            listing={listing}
            className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
          >
            <ListingCard
              item={lead}
              className={`${cardBase} md:col-span-2 md:row-span-2`}
            >
              <span
                className="brand-shape text-primary"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-14px",
                  left: "20px",
                  width: "32px",
                  height: "40px",
                  zIndex: 2,
                  filter: "drop-shadow(0 6px 12px rgba(34,32,28,0.18))",
                }}
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#f1ebdd] md:aspect-auto md:min-h-0 md:flex-1">
                <ListingImage item={lead} className="h-full w-full object-cover" />
              </div>
              <ListingTitle
                item={lead}
                className="mt-4 font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.15] text-[#22201c]"
              />
              {lead.excerpt ? (
                <p className="mt-2 text-[0.9375rem] leading-[1.5] text-[#4a463f]">
                  {lead.excerpt}
                </p>
              ) : null}
              <span className="mt-4 flex justify-end text-[#22201c]">
                <ArrowIcon />
              </span>
            </ListingCard>

            {rest.map((item) => (
              <ListingCard key={item.url} item={item} className={cardBase}>
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[10px] bg-[#f1ebdd]">
                  <ListingImage
                    item={item}
                    className="h-full w-full object-cover"
                  />
                </div>
                <ListingTitle
                  item={item}
                  className="mt-3 font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.15] text-[#22201c]"
                />
                {item.excerpt ? (
                  <p className="mt-1.5 text-[0.875rem] leading-[1.5] text-[#4a463f]">
                    {item.excerpt}
                  </p>
                ) : null}
                <span className="mt-auto flex justify-end pt-4 text-[#22201c]">
                  <ArrowIcon />
                </span>
              </ListingCard>
            ))}
          </ListingItems>
        ) : null}
      </div>
    </section>
  );
}
