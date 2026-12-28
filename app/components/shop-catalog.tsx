"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

const CARD_BASE =
  "group relative flex min-w-0 flex-col rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-3.5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#22201c] hover:shadow-[0_12px_32px_rgba(34,32,28,0.10)] focus-within:ring-2 focus-within:ring-[#22201c] focus-within:ring-offset-2 focus-within:ring-offset-[#f1ebdd] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export default function ShopCatalog() {
  const listing = useListing("products");
  const items = listing.items ?? [];
  const [lead, ...rest] = items;

  return (
    <section
      id="browse-collection"
      data-analytics-section="shop-catalog"
      className="bg-[#f1ebdd] py-[clamp(64px,9vw,104px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[46ch]">
            <p className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]">
              Categories
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.02em] text-[#22201c] [text-wrap:balance]">
              Browse E Commerce Store Shop
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#22201c]">
              Every category opens its own page.
            </p>
          </div>

          <a
            href="/limited-editions"
            data-track-label="shop_catalog_limited_editions"
            className="inline-flex shrink-0 items-center gap-2 text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1ebdd]"
          >
            See limited editions
            <ArrowIcon className="shrink-0" />
          </a>
        </div>

        <ListingItems
          listing={listing}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {lead ? (
            <ListingCard item={lead} className={`${CARD_BASE} lg:row-span-2`}>
              <span className="inline-flex w-fit max-w-full items-center truncate rounded-lg bg-[#866a00] px-3 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-[#ffffff]">
                {lead.categoryName ?? "Category"}
              </span>

              <div className="brand-window mx-auto my-4 h-[222px] w-[180px] lg:h-[247px] lg:w-[200px]">
                <ListingImage item={lead} className="h-full w-full object-cover" />
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-b-2 border-[#22201c] pb-1">
                <ListingTitle
                  item={lead}
                  className="text-[1.0625rem] font-semibold leading-snug text-[#22201c]"
                />
                <ArrowIcon className="shrink-0 text-[#22201c] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </div>
            </ListingCard>
          ) : null}

          {rest.map((item) => (
            <ListingCard
              key={item.url ?? item.title}
              item={item}
              className={CARD_BASE}
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#f1ebdd]">
                <ListingImage item={item} className="h-full w-full object-cover" />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <ListingTitle
                  item={item}
                  className="text-[1.0625rem] font-semibold leading-snug text-[#22201c]"
                />
                <ArrowIcon className="shrink-0 text-[#22201c] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </div>
            </ListingCard>
          ))}
        </ListingItems>
      </div>
    </section>
  );
}
