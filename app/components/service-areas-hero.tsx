import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServiceAreasHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="service-areas-hero-heading"
      className="relative flex min-h-[80svh] items-center bg-background pt-[clamp(32px,6vw,72px)] pb-[clamp(48px,7vw,80px)] text-foreground"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="mb-4 text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-foreground">
              Service areas
            </p>
            <h1
              id="service-areas-hero-heading"
              className="max-w-[560px] font-display text-[clamp(2.5rem,10vw,3.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-foreground lg:text-[clamp(2.5rem,5.5vw,4.5rem)]"
            >
              E Commerce Store{" "}
              <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[6px]">
                Service Areas
              </span>
            </h1>
            <p className="mt-6 max-w-none text-base leading-[1.6] text-foreground lg:max-w-[520px]">
              Explore Pikachu plush toys, collectible figures, Pokémon trading
              cards, apparel, accessories, and limited-edition collectibles. We
              provide clear delivery service to the United States, Canada, the
              United Kingdom, Europe, Japan, and Australia.
            </p>
            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-[14px] text-base font-semibold text-primary-foreground transition-colors duration-200 hover:bg-foreground hover:text-primary focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-foreground motion-reduce:transition-none"
            >
              Shop the Collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex min-w-0 justify-center lg:justify-end">
            <div className="brand-window relative z-[1] mx-auto h-[420px] w-full max-w-[340px] lg:mx-0 lg:ml-auto lg:h-[640px] lg:w-[520px] lg:max-w-full">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures, trading cards and folded apparel arranged on warm off-white paper"
                width={2400}
                height={1792}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
