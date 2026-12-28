import Link from "next/link";

export default function WlrTemplatesProductsHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      className="relative flex min-h-[80svh] items-center bg-[#faf6ee] pt-14 pb-16 md:pt-16 md:pb-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left column: text */}
          <div className="relative z-10 flex flex-col items-start gap-6">
            <span className="inline-flex items-center rounded-[8px] bg-[#22201c] px-3 py-1.5 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#faf6ee]">
              Product collection
            </span>

            <h1 className="max-w-[12ch] text-balance font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[#22201c]">
              Shop the Pikachu Collection
            </h1>

            <p className="max-w-[480px] text-[1rem] leading-[1.6] text-[#22201c]">
              Pikachu plush toys, collectible figures, Pokémon trading cards,
              apparel, accessories, and limited-edition collectibles with clear
              pricing and international delivery.
            </p>

            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-[1rem] font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] sm:w-auto"
            >
              Shop the Collection
            </Link>
          </div>

          {/* Right column: bolt-window photo with overlapping yellow tab */}
          <div className="relative">
            <div className="relative w-full max-w-[480px]">
              <div className="brand-window relative z-10 h-[420px] w-full max-w-[480px] lg:h-[592px]">
                <img
                  src="/wlr-placeholder.svg"
                  alt="Studio photograph on warm off-white paper with two Pikachu plush toys, three collectible figures, and a fan of Pokémon trading cards"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "center" }}
                />
              </div>

              <Link
                href="/shop"
                data-track-label="hero_browse_all"
                className="absolute bottom-4 left-4 z-20 inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#866a00] px-5 py-3 font-semibold text-[var(--primary-foreground)] shadow-[0_12px_32px_rgba(34,32,28,0.10)] transition-colors duration-200 hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] lg:bottom-[32px] lg:left-[-24px]"
              >
                Browse all
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
