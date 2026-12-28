import Link from "next/link";

const keyPoints = [
  "Plush toys, figures, cards and apparel",
  "Limited-edition collectibles",
  "International delivery to six regions",
];

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      data-analytics-section="hero"
      className="relative flex min-h-[85svh] items-center bg-[#faf6ee] pt-8 pb-0 lg:pt-14 lg:pb-0"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="pb-16 lg:col-span-5 lg:pb-24">
            <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
              About Pikachu
            </p>
            <h1 className="mb-6 max-w-[12ch] text-balance text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#22201c]">
              About Pikachu
            </h1>
            <p className="mb-8 max-w-full text-base leading-[1.6] text-[#22201c]/85 lg:max-w-[46ch]">
              Explore Pikachu plush toys, collectible figures, Pokémon trading
              cards, apparel, accessories and limited-edition collectibles for
              fans, collectors and gift shoppers.
            </p>

            <ul className="mb-8 flex flex-wrap gap-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e3dccb] bg-[#fffdf7] px-3 py-1.5 text-[0.8125rem] font-semibold text-[#22201c]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#866a00]"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#ffffff] hover:text-[#866a00] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px]"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="relative flex justify-center lg:col-span-7 lg:justify-end">
            <div className="brand-window relative z-[2] h-[420px] w-full max-w-none lg:mb-[-56px] lg:h-[617px] lg:max-w-[500px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures and Pokémon trading cards arranged on warm off-white studio paper"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <Link
              href="/shop"
              aria-label="Shop the Collection"
              data-track-label="hero_arrow_shop"
              className="absolute top-4 left-4 z-[10] flex h-12 w-12 items-center justify-center rounded-[8px] bg-[#866a00] text-[var(--primary-foreground)] shadow-[0_12px_32px_rgba(34,32,28,0.10)] transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] lg:top-[8%] lg:left-[-28px] lg:h-14 lg:w-14"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
