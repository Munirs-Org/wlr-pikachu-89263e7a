import React from "react";

const items = [
  {
    title: "Product line",
    text: "Plush toys, figures, cards, apparel, accessories or gift sets.",
  },
  {
    title: "Order number",
    text: "Include it if your question is about an existing order.",
  },
  {
    title: "Delivery country",
    text: "Tell us where you are ordering from so we can share the right shipping details.",
  },
];

export default function ContactDirect() {
  return (
    <section
      id="contact-direct"
      data-analytics-section="contact-direct"
      className="w-full bg-[#f1ebdd] py-[72px] lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-16">
          {/* Left column: photo card with yellow bolt shape behind its left edge */}
          <div className="relative">
            <span
              className="brand-shape text-primary absolute -left-4 top-1/2 z-0 h-[108px] w-[88px] -translate-y-1/2 lg:-left-7 lg:h-[148px] lg:w-[120px]"
              aria-hidden="true"
            />
            <div className="relative z-10 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-2.5">
              <img
                src="/wlr-placeholder.svg"
                alt="Open kraft gift box holding a Pikachu plush, small collectible figures and trading cards on warm off-white paper"
                className="aspect-[4/3] w-full rounded-[10px] object-cover"
                style={{ objectPosition: "50% 50%" }}
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>

          {/* Right column: eyebrow, heading, paragraph, email chip, three-item list */}
          <div className="min-w-0">
            <p className="mb-4 text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-foreground/70">
              Direct line
            </p>
            <h2 className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-foreground">
              Contact Pikachu{" "}
              <span className="underline decoration-[#866a00] decoration-[0.14em] underline-offset-[0.12em]">
                Directly
              </span>
            </h2>
            <p className="mt-4 max-w-[560px] text-[1rem] leading-[1.6] text-foreground/80">
              Email is the best way to reach us. Tell us which product line your
              question is about and, if you have one, your order number.
            </p>

            <a
              href="mailto:support@pikachu.example"
              data-track-label="contact_direct_email"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-[0.95rem] font-semibold transition-colors hover:bg-primary hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 lg:w-auto text-white"
            >
              support@pikachu.example
            </a>

            <ul className="mt-8 divide-y divide-[#e3dccb] border-t border-[#e3dccb]">
              {items.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-1 gap-1 py-3 lg:grid-cols-[140px_1fr] lg:gap-4"
                >
                  <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-foreground/70">
                    {item.title}
                  </span>
                  <span className="text-[0.95rem] leading-[1.5] text-foreground/80">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
