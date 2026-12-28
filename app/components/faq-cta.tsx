import Link from "next/link";

export default function FaqCta() {
  return (
    <section
      id="cta"
      data-analytics-section="faq_cta"
      aria-labelledby="faq-cta-heading"
      className="relative w-full overflow-hidden bg-[#866a00] pt-14 pb-0 md:pt-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="relative z-10 max-w-[640px] pb-10 md:pb-[104px]">
          <h2
            id="faq-cta-heading"
            className="text-balance font-bold leading-[1.0] tracking-[-0.02em] text-white text-[clamp(2rem,4vw,3.25rem)]"
          >
            Shop the Collection
          </h2>
          <p className="mt-4 max-w-[520px] text-[1.125rem] leading-[1.6] text-white">
            Plush toys, figures, cards, apparel, accessories and limited-edition
            collectibles.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              data-track-label="faq_cta_shop_collection"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-white px-6 py-[14px] text-center text-base font-semibold text-[#866a00] transition-colors duration-200 hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white focus-visible:ring-offset-[3px] focus-visible:ring-offset-[#866a00] motion-reduce:transition-none sm:w-auto"
            >
              Shop the Collection
            </Link>
          </div>
        </div>
      </div>

      <img
        src="/assets/images/01-brand-person.webp"
        loading="eager"
        decoding="sync"
        alt="A large retro handheld game console with a matte electric-yellow shell, charcoal d-pad and two round buttons, tilted upright in three-quarter view"
        className="mx-auto mt-6 block h-[260px] w-auto md:absolute md:right-12 md:bottom-0 md:z-[2] md:mt-0 md:h-[360px]"
        style={{ filter: "drop-shadow(0 12px 32px rgba(34,32,28,0.10))" }}
      />
    </section>
  );
}
