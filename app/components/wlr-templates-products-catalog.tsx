"use client";

import { ArrowRight } from "lucide-react";
import {
  useListing,
  ListingItems,
  ListingCard,
  ListingTitle,
} from "@/components/sections/listing-kit";

export default function WlrTemplatesProductsCatalog() {
  const listing = useListing("products", { limit: 8 });
  const items = listing.items ?? [];
  const [lead, ...rest] = items;
  const leadSpansTwo = items.length > 1;

  return (
    <section
      id="catalog"
      data-analytics-section="catalog"
      className="w-full bg-[#f1ebdd] py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="mb-8 flex flex-col gap-3 md:mb-10">
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]">
            Categories
          </p>
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]">
            Browse by category
          </h2>
          <p className="max-w-[640px] text-[1rem] leading-[1.6] text-[#22201c]">
            From plush toys to limited-edition collectibles, every category has
            its own page.
          </p>
        </div>

        {items.length > 0 ? (
          <ListingItems
            listing={listing}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3"
          >
            {lead ? (
              <ListingCard
                item={lead}
                className={`group relative flex min-h-[160px] flex-col gap-3 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#f7c400] focus-within:border-[#f7c400] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[180px] md:p-6 ${
                  leadSpansTwo ? "md:col-span-2" : ""
                }`}
              >
                <span
                  className="brand-shape h-[29px] w-[24px] text-[#f7c400] md:h-[49px] md:w-[40px]"
                  aria-hidden="true"
                />
                <ListingTitle
                  item={lead}
                  className="font-display text-[1.25rem] font-semibold leading-[1.15] text-[#22201c] md:text-[1.75rem]"
                />
                {lead.excerpt ? (
                  <p className="text-[1rem] leading-[1.6] text-[#22201c]">
                    {lead.excerpt}
                  </p>
                ) : null}
                <span className="mt-auto inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c] underline decoration-[#f7c400] decoration-2 underline-offset-4">
                  See category
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </ListingCard>
            ) : null}

            {rest.map((item) => (
              <ListingCard
                key={item.id ?? item.url ?? item.title}
                item={item}
                className="group relative flex min-h-[160px] flex-col gap-3 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#f7c400] focus-within:border-[#f7c400] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[180px] md:p-6"
              >
                <span
                  className="brand-shape h-[29px] w-[24px] text-[#f7c400] md:h-[34px] md:w-[28px]"
                  aria-hidden="true"
                />
                <ListingTitle
                  item={item}
                  className="font-display text-[1.25rem] font-semibold leading-[1.15] text-[#22201c]"
                />
                {item.excerpt ? (
                  <p className="text-[1rem] leading-[1.6] text-[#22201c]">
                    {item.excerpt}
                  </p>
                ) : null}
                <span className="mt-auto inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c] underline decoration-[#f7c400] decoration-2 underline-offset-4">
                  See category
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </ListingCard>
            ))}
          </ListingItems>
        ) : null}
      </div>
    </section>
  );
}
