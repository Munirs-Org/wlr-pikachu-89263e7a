import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      className="relative bg-[#faf6ee] pt-8 pb-0 md:pt-12 md:pb-0 min-h-[85svh]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 max-w-[560px]">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
              Pikachu storefront
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-[#22201c]">
              Pikachu Plush Toys, Trading Cards &amp;{" "}
              <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[8px]">
                Collectible Figures
              </span>
            </h1>
            <p className="mt-5 text-base leading-[1.6] text-[#22201c] max-w-[520px]">
              Shop Pikachu plush toys, trading cards, collectible figures,
              apparel, and gift sets. Delivery to the United States, Canada, the
              United Kingdom, Europe, Japan, and Australia.
            </p>
            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-7 inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-[8px] border border-transparent bg-[#866a00] text-[var(--primary-foreground)] font-semibold transition-colors hover:bg-[#ffffff] hover:text-[#866a00] hover:border-[#866a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="lg:col-span-6 relative min-w-0">
            <div
              className="brand-window relative z-10 overflow-hidden"
              style={{
                width: "min(100%, 560px)",
                height: "clamp(420px, 44vw, 560px)",
                marginLeft: "auto",
              }}
            >
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures, and Pokémon trading cards arranged on warm off-white paper"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <img
              src="/assets/images/01-brand-person.webp"
              alt="Retro handheld game console with a yellow shell and charcoal buttons"
              loading="eager"
              decoding="sync"
              className="pointer-events-none absolute bottom-0 left-[-6%] z-20 h-[220px] w-auto md:left-[-8%] md:h-[clamp(260px,28vw,380px)]"
              style={{
                filter: "drop-shadow(0 12px 32px rgba(34,32,28,0.10))",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
