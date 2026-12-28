import Link from "next/link";

export default function LimitedEditionsCta() {
  return (
    <section
      id="next-steps"
      data-analytics-section="limited-editions-cta"
      aria-labelledby="limited-editions-cta-heading"
      className="w-full bg-[#866a00] py-14 md:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:flex-wrap md:items-center md:gap-8 md:px-8">
        <div className="max-w-[720px]">
          <p className="mb-3 text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-white">
            Next steps
          </p>
          <h2
            id="limited-editions-cta-heading"
            className="m-0 max-w-full text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-white md:max-w-[720px]"
          >
            See the{" "}
            <span className="underline decoration-white decoration-4 underline-offset-[6px]">
              full Pikachu collection
            </span>
          </h2>
          <p className="mt-3 max-w-[520px] text-base leading-[1.6] text-white">
            Plush, figures, cards, apparel and accessories, all in one storefront.
          </p>
        </div>

        <Link
          href="/shop"
          data-track-label="limited_editions_cta_discover_full_range"
          className="inline-flex min-h-[48px] w-auto shrink-0 items-center justify-center whitespace-nowrap rounded-[8px] border border-white bg-white px-[24px] py-[14px] text-base font-semibold text-[#866a00] transition-[background-color,color,border-color] duration-150 ease-out hover:border-white hover:bg-[#fffdf7] hover:text-[#866a00] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white motion-reduce:transition-none"
        >
          Discover the Full Range
        </Link>
      </div>
    </section>
  );
}
