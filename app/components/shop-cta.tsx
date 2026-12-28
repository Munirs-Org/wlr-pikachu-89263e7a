import Link from "next/link";

export default function ShopCta() {
  return (
    <section
      id="questions-cta"
      data-analytics-section="shop-cta"
      className="bg-[#22201c] py-[clamp(56px,7vw,80px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#f7c400]">
              Questions?
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.02em] text-[#faf6ee] [text-wrap:balance]">
              Not Sure Where to Start?
            </h2>
            <p className="mt-4 max-w-[560px] text-[1.0625rem] leading-[1.6] text-[#d8d2c4]">
              Tell us what you are looking for and we will help you find the right
              piece.{" "}
              <Link
                href="/contact"
                data-track-label="shop_cta_contact_link"
                className="font-semibold text-[#faf6ee] underline decoration-[#f7c400] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22201c]"
              >
                Send us a note
              </Link>{" "}
              and we will point you to the right collectible.
            </p>
            <Link
              href="/contact"
              data-track-label="shop_cta_ask_question"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22201c] sm:w-auto"
            >
              Ask a Question
            </Link>
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <span
              className="brand-shape ml-auto block h-[173px] w-[140px] text-primary"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
