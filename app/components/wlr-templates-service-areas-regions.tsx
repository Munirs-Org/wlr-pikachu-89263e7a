"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingTitle,
} from "@/components/sections/listing-kit";

const CANONICAL_REGIONS = [
  { title: "United States", url: "/service-areas/united-states" },
  { title: "Canada", url: "/service-areas/canada" },
  { title: "United Kingdom", url: "/service-areas/united-kingdom" },
  { title: "Europe", url: "/service-areas/europe" },
  { title: "Japan", url: "/service-areas/japan" },
  { title: "Australia", url: "/service-areas/australia" },
];

const REGION_COPY: Record<string, string> = {
  "United States": "Delivery details and shopping for customers in the United States.",
  Canada: "Delivery details and shopping for customers in Canada.",
  "United Kingdom": "Delivery details and shopping for customers in the United Kingdom.",
  Europe: "Delivery details and shopping for customers in Europe.",
  Japan: "Delivery details and shopping for customers in Japan.",
  Australia: "Delivery details and shopping for customers in Australia.",
};

export default function WlrTemplatesServiceAreasRegions() {
  const listing = useListing("service-areas", { limit: 6 });
  const liveItems = listing.items ?? [];
  const regions =
    liveItems.length > 0
      ? liveItems
      : (CANONICAL_REGIONS as unknown as typeof liveItems);

  return (
    <section
      id="region-list"
      aria-labelledby="region-list-heading"
      className="w-full bg-[#f1ebdd] py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="max-w-[720px]">
          <div className="flex items-center gap-3">
            <span className="brand-shape text-primary h-9 w-7" aria-hidden="true" />
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]/70">
              Choose your region
            </p>
          </div>
          <h2
            id="region-list-heading"
            className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]"
          >
            Choose your region
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-[1.6] text-[#22201c]/80">
            Select a region to see delivery details and shop Pikachu plush toys,
            figures, cards, apparel and accessories.
          </p>
        </div>

        <ListingItems
          listing={listing}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {regions.map((item, index) => {
            const title = item.title ?? "";
            const description =
              (item.excerpt && item.excerpt.trim()) ||
              REGION_COPY[title] ||
              `Delivery details and shopping for customers in ${title}.`;

            return (
              <ListingCard
                key={item.url ?? title ?? index}
                item={item}
                className="group relative flex min-h-[160px] flex-col rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-6 transition-colors hover:border-[#f7c400] focus-within:border-[#f7c400] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2"
              >
                <span className="inline-flex w-fit rounded-[8px] bg-[#22201c] px-2.5 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-[#faf6ee]">
                  Region
                </span>
                <ListingTitle
                  item={item}
                  className="mt-4 font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.15] text-[#22201c]"
                />
                <p className="mt-2 text-sm leading-[1.6] text-[#22201c]/80">
                  {description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#22201c] underline decoration-[#f7c400] decoration-2 underline-offset-4 group-hover:decoration-4">
                  View region
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1 motion-safe:transition-transform"
                  >
                    →
                  </span>
                </span>
              </ListingCard>
            );
          })}
        </ListingItems>
      </div>
    </section>
  );
}
