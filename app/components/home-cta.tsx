import Link from "next/link";

export default function HomeCta() {
  return (
    <section
      id="cta"
      data-analytics-section="home-cta"
      className="w-full bg-[#22201c] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 md:px-8 lg:grid-cols-12">
        <div className="relative flex min-w-0 justify-center lg:col-span-5">
          <span
            className="brand-shape block h-[220px] w-[clamp(220px,28vw,360px)] text-[#f7c400] md:h-[clamp(272px,34.5vw,444px)]"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 max-w-[620px] lg:col-span-7">
          <p className="text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#f7c400]">
            Shop Pikachu
          </p>

          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#faf6ee]">
            Ready to Shop the{" "}
            <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[10px]">
              Collection?
            </span>
          </h2>

          <p className="mt-4 text-base leading-[1.6] text-[#faf6ee]/90">
            Plush, figures, cards, apparel, accessories, and limited-edition
            collectibles.
          </p>

          <Link
            href="/shop"
            data-track-label="home_cta_shop_collection"
            className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22201c] motion-reduce:transition-none"
          >
            Shop the Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
