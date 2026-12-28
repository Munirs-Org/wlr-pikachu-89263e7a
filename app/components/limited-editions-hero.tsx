import Link from "next/link";

export default function LimitedEditionsHero() {
  return (
    <section
      id="limited-editions-hero"
      data-analytics-section="hero"
      className="relative overflow-visible bg-[#22201c] pt-12 pb-14 md:min-h-[85svh] md:flex md:flex-col md:justify-center md:pt-14 md:pb-[72px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="z-[2] min-w-0 md:col-span-7">
            <h1 className="m-0 mb-6 max-w-[640px] font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-[#faf6ee]">{"Limited Edition Pokémon Collectibles: Limited-Edition Collectibles"}</h1>

            <p className="m-0 mb-7 max-w-[520px] text-[1.125rem] leading-[1.6] text-[#faf6ee]">
              Collector-ready plush, figures, cards, apparel and accessories,
              gathered for gifting and for the collector shelf.
            </p>

            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-[#f7c400] bg-[#f7c400] px-6 py-[14px] text-base font-semibold text-[#22201c] transition-colors duration-150 hover:border-[#faf6ee] hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#f7c400] active:translate-y-px motion-reduce:transition-none"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="relative z-[1] h-[346px] w-[280px] justify-self-start md:col-span-5 md:h-[568px] md:w-[460px] md:justify-self-end">
            <div className="brand-window relative h-[346px] w-[280px] md:h-[568px] md:w-[460px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Studio photograph on warm off-white paper: two Pikachu plush toys, three collectible figures and a fan of Pokémon trading cards"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[42%_50%]"
              />
            </div>

            <span className="absolute bottom-5 left-[-8px] z-[2] inline-flex items-center rounded-[8px] bg-[#f7c400] px-4 py-2 text-[0.75rem] leading-[1.4] font-semibold tracking-[0.08em] whitespace-nowrap text-[#22201c] uppercase shadow-[0_12px_32px_rgba(34,32,28,0.10)] md:bottom-8 md:left-[-16px] md:text-[0.8125rem]">
              Limited Editions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
