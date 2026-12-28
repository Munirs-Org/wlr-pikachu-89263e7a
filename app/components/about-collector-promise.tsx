import Link from "next/link";

const keyPoints = [
  "One store for plush, figures, cards, apparel and accessories",
  "Limited-edition collectibles for serious collectors",
  "Serving the United States, Canada, United Kingdom, Europe, Japan and Australia",
];

export default function AboutCollectorPromise() {
  return (
    <section
      id="collector-promise"
      data-analytics-section="collector-promise"
      aria-labelledby="collector-promise-heading"
      className="relative w-full overflow-hidden bg-[#22201c] pt-16 pb-0 lg:pt-24 lg:pb-0"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="pb-10 lg:col-span-7 lg:pb-24">
            <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#f7c400]">
              Our Approach
            </p>
            <h2
              id="collector-promise-heading"
              className="mb-5 max-w-[18ch] text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#faf6ee]"
            >
              Curated for fans, collectors and gift shoppers
            </h2>
            <p className="mb-8 max-w-[52ch] text-base leading-[1.6] text-[#faf6ee]/85">
              Pikachu brings plush toys, collectible figures, Pokémon trading
              cards, apparel, accessories and limited-edition collectibles
              together in one store.
            </p>
            <ul className="mb-8 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base leading-[1.6] text-[#faf6ee]"
                >
                  <span
                    className="brand-shape mt-1 inline-block h-[18px] w-[14px] shrink-0 text-[#f7c400]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/limited-editions"
              data-track-label="collector_promise_shop_limited_editions"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[#f7c400] px-6 py-3.5 text-base font-semibold text-[#22201c] transition-colors hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#f7c400] focus-visible:ring-offset-[3px] focus-visible:ring-offset-[#22201c] motion-reduce:transition-none"
            >
              Shop Limited Editions
            </Link>
          </div>

          <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
            <span
              className="brand-shape absolute right-0 bottom-0 z-0 hidden text-[#f7c400] opacity-20 lg:block"
              aria-hidden="true"
              style={{ width: "260px", height: "320px" }}
            />
            <img
              src="/assets/images/01-brand-person.webp"
              alt="Retro handheld game console with electric-yellow shell and charcoal controls"
              loading="eager"
              decoding="sync"
              className="relative z-[10] mx-auto h-[280px] w-auto object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.35)] lg:mx-0 lg:h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
