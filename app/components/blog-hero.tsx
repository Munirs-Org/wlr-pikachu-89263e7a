import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="blog-hero-heading"
      className="relative bg-[#faf6ee] pt-12 pb-16 lg:pt-[72px] lg:pb-[88px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[85svh] lg:grid-cols-12 lg:gap-8">
          <div className="z-10 lg:col-span-6">
            <p className="text-[0.875rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]/70">
              Journal
            </p>
            <h1
              id="blog-hero-heading"
              className="mt-4 max-w-[560px] text-balance font-bold text-[#22201c] text-[clamp(2.5rem,11vw,3rem)] leading-[0.95] tracking-[-0.03em] lg:text-[clamp(2.5rem,5.5vw,4.5rem)]"
            >
              E Commerce Store{" "}
              <span
                className="px-[0.08em]"
                style={{
                  backgroundImage:
                    "linear-gradient(transparent 62%, #866a00 62%)",
                }}
              >
                Blog
              </span>
            </h1>
            <p className="mt-6 max-w-[52ch] text-base leading-[1.6] text-[#22201c] max-lg:max-w-full">
              Collector-savvy guides and comparisons covering Pikachu plush
              toys, collectible figures, Pokémon trading cards, apparel,
              accessories, and limited-edition gift sets.
            </p>
            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] motion-reduce:transition-none sm:w-auto"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="z-0 justify-self-center lg:col-span-6 lg:justify-self-end">
            <div className="brand-window h-[420px] w-[min(100%,340px)] lg:h-[640px] lg:w-[520px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Studio photograph on warm off-white paper with two Pikachu plush toys, three collectible figures and a fan of Pokémon trading cards"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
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
    </section>
  );
}
