export default function ShopHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="shop-hero-heading"
      className="flex min-h-[85svh] items-center bg-[#faf6ee] pt-[clamp(40px,5vw,64px)] pb-[clamp(56px,7vw,88px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              className="brand-window mx-auto lg:mx-0"
              style={{
                width: "clamp(300px, 42vw, 520px)",
                height: "clamp(370px, 51.7vw, 640px)",
              }}
            >
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures and a fan of Pokémon trading cards arranged on warm off-white studio paper"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
                style={{ objectPosition: "50% 45%" }}
              />
            </div>
          </div>

          <div className="max-w-[560px] lg:col-span-6">
            <span
              aria-hidden="true"
              className="mb-4 block h-[3px] w-8 bg-[#866a00]"
            />
            <p className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]">
              Shop
            </p>
            <h1
              id="shop-hero-heading"
              className="mt-4 text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[#22201c] [text-wrap:balance]"
            >
              E Commerce Store Shop:{" "}
              <span
                style={{
                  textDecorationLine: "underline",
                  textDecorationColor: "#866a00",
                  textDecorationThickness: "6px",
                  textUnderlineOffset: "8px",
                  WebkitBoxDecorationBreak: "clone",
                  boxDecorationBreak: "clone",
                }}
              >
                Shop the Collection
              </span>
            </h1>
            <p className="mt-5 max-w-[480px] text-[1rem] leading-[1.6] text-[#4a453c] md:text-[1.125rem]">
              Explore Pikachu plush toys, trading cards, collectible figures,
              apparel and gift sets, with service across the United States,
              Canada, United Kingdom, Europe, Japan and Australia.
            </p>
            <a
              href="#browse-collection"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors duration-200 hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ee] active:translate-y-px sm:w-auto"
            >
              Shop the Collection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
