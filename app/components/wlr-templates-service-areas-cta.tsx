import Link from "next/link";

export default function WlrTemplatesServiceAreasCta() {
  return (
    <section
      id="next-step-cta"
      data-region="wlr-templates-service-areas-cta"
      data-analytics-section="next-step-cta"
      className="w-full bg-[#ffffff] py-16"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="max-w-[640px]">
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#14161a]">
            Ready to shop{" "}
            <span className="text-[#f7c400]">your region?</span>
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-[1.6] text-[#faf6ee]/80">
            Browse the collection or contact support for delivery help.
          </p>
        </div>

        <Link
          href="/shop"
          data-track-label="next_step_cta_shop_collection"
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 motion-safe:hover:bg-[#faf6ee] motion-safe:hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22201c] md:mt-0 md:w-auto md:shrink-0"
        >
          Shop the Collection
        </Link>
      </div>
    </section>
  );
}
