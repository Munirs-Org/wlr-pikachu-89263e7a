import Link from "next/link";

export default function GiftsShopCollectionCta() {
  return (
    <section
      id="shop-collection-cta"
      data-analytics-section="gifts-shop-collection-cta"
      className="relative overflow-hidden bg-background py-16 md:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <h2 className="font-[Bricolage_Grotesque] text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-foreground">
              Shop the Collection
            </h2>
            <p className="mt-4 max-w-[40ch] font-[DM_Sans] text-base leading-[1.6] text-foreground">
              Pikachu plush toys, collectible figures, trading cards, apparel and
              accessories.
            </p>
            <Link
              href="/shop"
              data-track-label="gifts_shop_collection_shop"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-foreground focus-visible:ring-offset-[3px] motion-reduce:transition-none"
            >
              Shop the Collection
            </Link>
            <div>
              <Link
                href="/products/gift-sets"
                data-track-label="gifts_shop_collection_gift_sets"
                className="mt-4 inline-block text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                Explore gift sets
              </Link>
            </div>
          </div>

          <div className="relative h-[320px] md:col-span-6 md:h-[470px]">
            <span
              className="brand-shape absolute top-0 right-0 z-[0] h-[296px] w-[240px] text-primary md:h-[470px] md:w-[380px]"
              aria-hidden="true"
            />
            <img
              src="/wlr-placeholder.svg"
              alt="Pikachu plush toy sitting beside a fan of Pokémon trading cards on warm off-white paper"
              loading="eager"
              decoding="sync"
              className="absolute top-[20px] right-[80px] z-[1] h-[160px] w-[160px] rounded-[14px] border border-[#e3dccb] object-cover md:top-[40px] md:right-[160px] md:h-[240px] md:w-[240px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
