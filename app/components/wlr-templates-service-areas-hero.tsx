import Link from "next/link";

const keyPoints = [
  "Plush toys and collectible figures",
  "Trading cards, apparel and accessories",
  "Delivery to six regions",
];

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      id="service-areas-hero"
      data-analytics-section="hero"
      className="relative w-full bg-[#faf6ee] py-16 md:py-24 min-h-[70svh] flex items-center"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-6">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
              Service Areas
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-[#22201c] max-w-[12ch]">
              Service Areas
            </h1>
            <p className="mt-5 text-base leading-[1.6] text-[#22201c]/80 max-w-[46ch]">
              Pikachu ships plush toys, collectible figures, trading cards,
              apparel and accessories to six regions. Choose your region for
              delivery details.
            </p>
            <ul className="mt-6 flex flex-col gap-2 text-sm font-semibold text-[#22201c]">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-2 w-2 shrink-0 rounded-full bg-[#f7c400]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors motion-safe:duration-200 hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="md:col-span-6 flex justify-center md:justify-end">
            <div className="brand-window w-[300px] h-[370px] md:w-[480px] md:h-[592px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures and a fan of Pokémon trading cards arranged on warm off-white studio paper"
                className="h-full w-full object-cover object-center"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
