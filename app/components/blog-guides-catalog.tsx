"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

export default function BlogGuidesCatalog() {
  const listing = useListing("blog");
  const items = listing.items ?? [];
  const [lead, ...rest] = items;

  return (
    <section
      id="guides-catalog"
      data-analytics-section="blog-guides-catalog"
      className="w-full bg-[#faf6ee] pt-[80px] pb-[96px] max-lg:pt-16 max-lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <header className="max-w-[720px]">
          <p className="text-[0.875rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#866a00]">
            Explore E Commerce Store Blog
          </p>
          <h2 className="mt-3 text-balance font-bold text-[clamp(2rem,9vw,2.5rem)] leading-[1.0] tracking-[-0.02em] text-[#22201c] md:text-[clamp(2rem,4vw,3.25rem)]">
            Latest Guides &amp; Comparisons
          </h2>
          <p className="mt-3 mb-10 max-w-[52ch] text-base leading-[1.6] text-[#22201c]/80">
            Four reads to help you choose, compare and care for your collection.
          </p>
        </header>

        {items.length > 0 ? (
          <ListingItems
            listing={listing}
            className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6"
          >
            {lead ? (
              <ListingCard
                item={lead}
                className="group relative col-span-1 flex flex-col overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] transition duration-200 hover:-translate-y-0.5 hover:border-[#866a00] focus-within:border-[#866a00] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:col-span-7"
              >
                <div className="relative">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-t-[14px] bg-[#f1ebdd]">
                    <ListingImage
                      item={lead}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  {lead.categoryName ? (
                    <span className="pointer-events-none absolute bottom-[-14px] left-4 z-[2] rounded-[8px] bg-[#866a00] px-[18px] py-[10px] text-[0.875rem] font-semibold leading-[1.2] text-white shadow-[0_12px_32px_rgba(34,32,28,0.10)] md:bottom-[-18px] md:left-6">
                      {lead.categoryName}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-6 pt-8">
                  <ListingTitle
                    item={lead}
                    className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.15] text-[#22201c]"
                  />
                  {lead.excerpt ? (
                    <p className="mt-3 line-clamp-2 max-w-[48ch] text-base leading-[1.6] text-[#22201c]/80">
                      {lead.excerpt}
                    </p>
                  ) : null}
                  <span className="mt-4 inline-block text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4">
                    Read guide →
                  </span>
                </div>
              </ListingCard>
            ) : null}

            {rest.length > 0 ? (
              <div className="col-span-1 grid gap-4 md:col-span-5 md:gap-6">
                {rest.map((item) => (
                  <ListingCard
                    key={item.url ?? item.title}
                    item={item}
                    className="group relative grid min-h-[160px] grid-cols-[40%_60%] overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] transition duration-200 hover:-translate-y-0.5 hover:border-[#866a00] focus-within:border-[#866a00] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[180px] md:grid-cols-[42%_58%]"
                  >
                    <div className="relative h-full w-full overflow-hidden bg-[#f1ebdd]">
                      <ListingImage
                        item={item}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-col justify-center gap-2 bg-[#22201c] p-4 text-[#faf6ee] md:p-5">
                      {item.categoryName ? (
                        <span className="text-[0.8125rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#f7c400]">
                          {item.categoryName}
                        </span>
                      ) : null}
                      <ListingTitle
                        item={item}
                        className="text-[1.25rem] font-semibold leading-[1.15] text-[#faf6ee]"
                      />
                      {item.excerpt ? (
                        <p className="line-clamp-2 text-[0.875rem] leading-[1.5] text-[#faf6ee]/80">
                          {item.excerpt}
                        </p>
                      ) : null}
                      <span className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#f7c400]">
                        Read guide →
                      </span>
                    </div>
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
