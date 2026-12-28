import Link from "next/link";

export default function GiftsHero() {
  return (
    <section
      id="gifts-hero"
      data-analytics-section="hero"
      className="relative overflow-visible bg-background pt-12 pb-0 md:pt-16"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-6">
          <div className="min-w-0 pb-16 md:col-span-6 md:pb-24">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-foreground">
              GIFTS &amp; BUNDLES
            </p>
            <h1 className="mt-4 font-[Bricolage_Grotesque] text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-foreground">
              Pokémon Gifts &amp;{" "}
              <span className="underline decoration-primary decoration-[6px] underline-offset-[6px]">
                Gift Sets
              </span>
            </h1>
            <p className="mt-6 max-w-[46ch] font-[DM_Sans] text-base leading-[1.6] text-foreground max-md:max-w-full">
              Explore Pikachu plush toys, trading cards, collectible figures,
              apparel, and gift sets. Pikachu ships to the United States, Canada,
              United Kingdom, Europe, Japan, and Australia.
            </p>
            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-foreground focus-visible:ring-offset-[3px] motion-reduce:transition-none"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="relative h-[520px] md:col-span-6 md:h-[640px]">
            <span
              className="brand-shape absolute top-[80px] right-[-12px] z-[0] h-[272px] w-[220px] text-primary md:right-[-24px] md:h-[370px] md:w-[300px]"
              aria-hidden="true"
            />
            <div className="brand-window absolute top-0 right-0 z-[1] h-[calc(min(86vw,340px)/0.81)] w-[min(86vw,340px)] md:h-[640px] md:w-[520px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures, and trading cards arranged on warm off-white paper"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <img
              src="/assets/images/01-brand-person.webp"
              alt="Large retro handheld game console with matte electric-yellow shell and charcoal d-pad and buttons"
              loading="eager"
              decoding="sync"
              className="absolute bottom-0 left-[-20px] z-[2] h-[260px] w-auto md:left-[-60px] md:h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
