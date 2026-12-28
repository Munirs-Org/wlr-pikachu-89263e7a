import Link from "next/link";

export default function ShippingReturnsCta() {
  return (
    <section
      id="cta"
      data-analytics-section="shipping-returns-cta"
      className="relative w-full overflow-visible bg-[#866a00] pt-[clamp(56px,7vw,88px)] pb-0"
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="max-w-[640px] pb-[220px] md:pb-24">
          <p className="text-[0.875rem] leading-[1.4] font-semibold tracking-[0.08em] text-white uppercase">
            The collection
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[2rem] leading-none font-bold tracking-[-0.02em] text-balance text-white md:text-[clamp(2rem,4vw,3.25rem)]">
            Shop the{" "}
            <span className="inline-block rounded-[8px] bg-white px-[10px] pt-[2px] pb-[4px] leading-none text-[#866a00]">
              Collection
            </span>
          </h2>

          <p className="mt-4 max-w-[520px] text-base leading-[1.6] text-white">
            Pikachu plush toys, collectible figures, trading cards, apparel,
            accessories, and limited-edition collectibles.
          </p>

          <Link
            href="/shop"
            data-track-label="shipping_returns_cta_shop_collection"
            className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-[8px] border-2 border-white bg-white px-6 py-[14px] text-base font-semibold text-[#866a00] transition-colors duration-150 hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white motion-reduce:transition-none"
          >
            Shop the Collection
          </Link>
        </div>

        <img
          src="/assets/images/01-brand-person.webp"
          alt="A large retro handheld game console with matte electric-yellow shell, deep charcoal d-pad and two round buttons, tilted upright in three-quarter view"
          loading="eager"
          decoding="sync"
          className="pointer-events-none absolute right-0 bottom-0 z-[1] h-[200px] w-auto md:right-8 md:h-[400px]"
          style={{ filter: "drop-shadow(0 12px 32px rgba(34,32,28,0.10))" }}
        />
      </div>
    </section>
  );
}
