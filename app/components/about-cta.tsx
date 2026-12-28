import Link from "next/link";

export default function AboutCta() {
  return (
    <section
      id="about-cta"
      data-analytics-section="about-cta"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#f1ebdd] py-14 lg:py-20"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-6 text-center lg:px-8">
        <span
          className="brand-shape mb-6 text-[#866a00]"
          aria-hidden="true"
          style={{
            width: "clamp(56px, 8vw, 72px)",
            height: "clamp(69px, 9.9vw, 89px)",
          }}
        />

        <p className="mb-3 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
          Ready when you are
        </p>

        <h2
          id="about-cta-heading"
          className="mb-4 max-w-[18ch] text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]"
        >
          Find your next collectible at Pikachu
        </h2>

        <p className="mb-8 max-w-[52ch] text-base leading-[1.6] text-[#22201c]/85">
          Browse plush toys, figures, trading cards, apparel and limited-edition
          finds, or get in touch with our team.
        </p>

        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href="/shop"
            data-track-label="about_cta_shop_collection"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] motion-reduce:transition-none sm:w-auto"
          >
            Shop the Collection
          </Link>

          <Link
            href="/contact"
            data-track-label="about_cta_contact_us"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] border border-[#22201c] bg-transparent px-6 py-3.5 text-base font-semibold text-[#22201c] transition-colors hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] motion-reduce:transition-none sm:w-auto"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
