import React from "react";

export default function BlogAskDesk() {
  return (
    <section
      id="ask-desk"
      aria-labelledby="ask-desk-heading"
      className="w-full bg-[#22201c] py-12 lg:py-14"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-6 px-6 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="md:col-span-7">
          <p className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#f7c400]">
            Collector desk
          </p>
          <h2
            id="ask-desk-heading"
            className="mt-3 text-balance font-bold text-[clamp(2rem,9vw,2.5rem)] leading-[1.0] tracking-[-0.02em] text-[#faf6ee] md:text-[clamp(2rem,4vw,3.25rem)]"
            style={{
              fontFamily:
                "var(--font-display, 'Bricolage Grotesque', system-ui, sans-serif)",
            }}
          >
            Have a question about our collection?
          </h2>
          <p
            className="mt-3 max-w-full text-base leading-[1.6] text-[#faf6ee]/80 md:max-w-[52ch]"
            style={{
              fontFamily: "var(--font-body, 'DM Sans', system-ui, sans-serif)",
            }}
          >
            Send us a note and we will point you to the right guide.
          </p>
        </div>

        <div className="w-full md:col-span-5 md:justify-self-end md:w-auto">
          <a
            href="/contact"
            data-track-label="ask_desk_contact"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-[14px] text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#f7c400] focus-visible:ring-offset-[3px] focus-visible:ring-offset-[#22201c] motion-reduce:transition-none md:w-auto"
            style={{
              fontFamily: "var(--font-body, 'DM Sans', system-ui, sans-serif)",
            }}
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}
