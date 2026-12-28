import Link from "next/link";

export default function ShippingReturnsHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="shipping-returns-hero-heading"
      className="relative flex min-h-[85svh] w-full items-center bg-[#faf6ee] pt-[clamp(40px,5vw,64px)] pb-[clamp(56px,7vw,88px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-12">
          <div className="min-w-0">
            <span
              className="inline-flex items-center gap-2 rounded-[8px] bg-[#866a00] px-3 py-2 text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.08em] text-white"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Shipping &amp; Returns
            </span>

            <h1
              id="shipping-returns-hero-heading"
              className="mt-5 max-w-[620px] text-balance text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#22201c]"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Pokémon Merchandise International Shipping:{" "}
              <span
                className="box-decoration-clone bg-[linear-gradient(transparent_64%,#f7c400_64%,#f7c400_94%,transparent_94%)] [-webkit-box-decoration-break:clone]"
                style={{ WebkitBoxDecorationBreak: "clone" }}
              >
                Shipping &amp; Returns
              </span>
            </h1>

            <p
              className="mt-6 max-w-[540px] text-base leading-[1.6] text-[#22201c]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Explore delivery for Pikachu plush toys, collectible figures,
              Pokémon trading cards, apparel, accessories and limited-edition
              collectibles to the United States, Canada, the United Kingdom,
              Europe, Japan and Australia. Clear pricing and support.
            </p>

            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-[8px] border-0 bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-150 hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Shop the Collection
            </Link>
          </div>

          <div className="relative min-w-0 justify-self-center md:justify-self-end">
            <div
              className="brand-window"
              style={{
                width: "clamp(280px, 34vw, 440px)",
                height: "clamp(346px, 42vw, 544px)",
              }}
            >
              <img
                src="/wlr-placeholder.svg"
                alt="Studio photograph on warm off-white paper: two Pikachu plush toys, three collectible figures and a fan of Pokémon trading cards"
                width={2400}
                height={1792}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[42%_50%]"
              />
            </div>

            <span
              className="absolute bottom-10 -left-7 z-[2] hidden whitespace-nowrap rounded-[8px] bg-[#22201c] px-4 py-3 text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.08em] text-[#faf6ee] shadow-[0_12px_32px_rgba(34,32,28,0.10)] md:inline-flex"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Collector-safe packing
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
