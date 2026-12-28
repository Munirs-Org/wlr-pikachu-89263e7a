import Link from "next/link";

const keyPoints = [
  "United States · Canada · United Kingdom · Europe · Japan · Australia",
];

export default function FaqHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="faq-hero-heading"
      className="relative bg-[#faf6ee] pt-8 pb-12 md:flex md:min-h-[72svh] md:items-center md:pt-[72px] md:pb-[80px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-y-8 md:grid-cols-12 md:gap-x-8">
          <div className="relative z-[1] md:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-[#22201c]">
              <span
                className="brand-shape text-primary"
                aria-hidden="true"
                style={{ width: 22, height: 27 }}
              />
              Support
            </p>

            <h1
              id="faq-hero-heading"
              className="mt-5 max-w-[560px] text-balance text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[#22201c]"
            >
              E Commerce Store{" "}
              <span className="inline-block rounded-[8px] bg-[#866a00] px-[14px] text-white">
                FAQ
              </span>
            </h1>

            <p className="mt-6 max-w-[460px] text-[1.125rem] leading-[1.6] text-[#4a463d]">
              Answers about what you can order, where Pikachu ships, and how to
              contact support.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-6 sm:flex-row sm:items-center">
              <Link
                href="/shop"
                data-track-label="hero_shop_collection"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-white hover:text-[#866a00] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none sm:w-auto"
              >
                Shop the Collection
              </Link>
              <Link
                href="/contact"
                data-track-label="hero_email_support"
                className="inline-flex min-h-[44px] items-center justify-center text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-4 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none"
              >
                Email support
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#e3dccb] pt-5">
              {keyPoints.map((point) => (
                <p
                  key={point}
                  className="text-[13px] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-[#4a463d]"
                >
                  {point}
                </p>
              ))}
            </div>
          </div>

          <div className="relative z-[1] flex justify-center md:col-span-6 md:justify-self-end">
            <div
              className="brand-window h-[370px] w-[300px] max-w-full md:h-[520px] md:w-[420px]"
              style={{ width: undefined, height: undefined }}
            >
              <img
                src="/wlr-placeholder.svg"
                loading="eager"
                decoding="sync"
                alt="Studio photograph of two Pikachu plush toys, three collectible figures and a fan of Pokémon trading cards on warm off-white paper"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 45%",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
