import Link from "next/link";

export default function ContactHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="contact-hero-heading"
      className="relative flex min-h-[640px] items-center bg-background pt-20 pb-14 lg:pt-[96px] lg:pb-[88px]"
    >
      <Link
        href="/shop"
        aria-label="Back to Shop"
        data-track-label="hero_back_to_shop"
        className="absolute left-0 top-0 z-20 flex h-12 w-12 items-center justify-center rounded-br-[14px] bg-primary text-primary-foreground shadow-[0_12px_32px_rgba(34,32,28,0.10)] transition-colors hover:bg-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 lg:h-14 lg:w-14"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M19 12H5M12 19l-7-7 7-7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>

      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-16">
          <div className="max-w-[600px]">
            <p className="mb-4 text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-foreground/70">
              Get in Touch
            </p>
            <h1
              id="contact-hero-heading"
              className="max-w-[560px] text-balance text-[clamp(2.5rem,11vw,3.25rem)] font-bold leading-[0.95] tracking-[-0.03em] text-foreground lg:text-[clamp(2.5rem,5.5vw,4.5rem)]"
            >
              Contact{" "}
              <span
                style={{
                  textDecorationLine: "underline",
                  textDecorationColor: "#866a00",
                  textDecorationThickness: "0.16em",
                  textUnderlineOffset: "0.08em",
                }}
              >
                Pikachu
              </span>
            </h1>
            <p className="mt-6 max-w-[520px] text-[1.125rem] font-normal leading-[1.6] text-foreground/80">
              For questions about Pikachu plush toys, collectible figures, Pokémon trading cards,
              apparel, accessories or gift sets, send us a note through the contact form below.
            </p>
            <Link
              href="/shop"
              data-track-label="hero_shop_collection"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 py-3.5 text-[1rem] font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 sm:w-auto"
            >
              Shop the Collection
            </Link>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div
              className="brand-window relative z-10 mx-auto h-[395px] w-full max-w-[320px] lg:mx-0 lg:h-[568px] lg:w-[460px] lg:max-w-none"
              style={{ width: "100%", maxWidth: "100%" }}
            >
              <img
                src="/wlr-placeholder.svg"
                alt="Studio photograph on warm off-white paper of two Pikachu plush toys, three collectible figures and a fan of Pokémon trading cards"
                className="h-full w-full object-cover"
                style={{ objectPosition: "50% 45%" }}
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
