"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

const REGION_DELIVERY_TEXT: Record<string, string> = {
  "united states": "All 50 states including HI and AK",
  canada: "Across Canada",
  "united kingdom": "Across the UK",
  europe: "Across Europe",
  japan: "Across Japan",
  australia: "Across Australia",
};

export default function ServiceAreasDeliveryRegions() {
  const listing = useListing("service-areas");
  const items = listing.items ?? [];

  return (
    <section
      id="delivery-regions"
      aria-labelledby="delivery-regions-heading"
      className="w-full bg-[#f1ebdd] py-[clamp(56px,9vw,104px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="max-w-[720px]">
          <p className="mb-3 text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
            Delivery Regions
          </p>
          <h2
            id="delivery-regions-heading"
            className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]"
          >
            Explore E Commerce Store{" "}
            <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[6px]">
              Service Areas
            </span>
          </h2>
          <p className="mt-4 max-w-[620px] text-base leading-[1.6] text-[#22201c]">
            Choose your region to open the delivery details that apply to you.
          </p>
        </div>

        <ListingItems
          listing={listing}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
        >
          {items.map((item, index) => {
            const deliveryText =
              REGION_DELIVERY_TEXT[(item.title ?? "").trim().toLowerCase()] ??
              item.excerpt;

            return (
              <ListingCard
                key={`${item.title}-${index}`}
                item={item}
                className="flex min-w-0 flex-col rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-2.5 text-[#22201c] transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#f7c400] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#22201c] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-3"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#f1ebdd]">
                  <ListingImage
                    item={item}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="flex flex-col gap-1.5 px-2 pb-2 pt-4">
                  <ListingTitle
                    item={item}
                    className="font-display text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-[1.15] text-[#22201c]"
                  />
                  {deliveryText ? (
                    <p className="text-[0.875rem] leading-[1.4] text-[#5a554a]">
                      {deliveryText}
                    </p>
                  ) : null}
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
                    See details
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M2.5 7h9" />
                      <path d="M8 3.5 11.5 7 8 10.5" />
                    </svg>
                  </span>
                </div>
              </ListingCard>
            );
          })}
        </ListingItems>
      </div>
    </section>
  );
}
