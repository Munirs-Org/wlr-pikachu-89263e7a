import Link from "next/link";

export default function BlogShopCta() {
  return (
    <section
      id="shop-cta"
      data-analytics-section="blog-shop-cta"
      className="relative w-full bg-[#866a00] px-6 py-[56px] md:px-8 md:py-[80px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="relative z-10 md:col-span-7">
            <span className="mb-4 inline-block rounded-[6px] bg-[#22201c] px-3 py-[6px] text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#faf6ee] md:mb-5">
              Next Steps
            </span>

            <h2 className="text-balance font-bold text-[clamp(2rem,9vw,2.5rem)] leading-[1.0] tracking-[-0.02em] text-white md:text-[clamp(2rem,4vw,3.25rem)]">
              Shop the Collection
            </h2>

            <p className="mt-4 max-w-[52ch] text-base leading-[1.6] text-white">
              Pikachu plush toys, collectible figures, Pokémon trading cards,
              apparel, accessories, and limited-edition gift sets.
            </p>

            <div className="mt-7">
              <Link
                href="/shop"
                data-track-label="blog_shop_cta_shop_collection"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-white px-6 py-[14px] text-base font-semibold text-[#866a00] transition-colors duration-200 hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white focus-visible:ring-offset-[3px] focus-visible:ring-offset-[#866a00] motion-reduce:transition-none md:w-auto"
              >
                Shop the Collection
              </Link>
            </div>
          </div>

          <div className="relative z-0 flex justify-center md:col-span-5 md:justify-self-end">
            <div className="w-full max-w-[300px] md:max-w-[360px]">
              <div
                className="brand-window"
                style={{
                  width: "100%",
                  height: "clamp(370px, 34vw, 444px)",
                }}
              >
                <img
                  src="/wlr-placeholder.svg"
                  alt="Gift box with Pikachu plush and trading cards on warm paper"
                  loading="eager"
                  decoding="sync"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
