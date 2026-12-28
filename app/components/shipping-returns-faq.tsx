import Link from "next/link";

type FaqItem = {
  title: string;
  text: string;
  linkLabel?: string;
  linkHref?: string;
  linkTail?: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    title: "What can I order?",
    text: "Pikachu plush toys, collectible figures, Pokémon trading cards, apparel, accessories and limited-edition collectibles.",
  },
  {
    title: "Where do you ship?",
    text: "The United States, Canada, the United Kingdom, Europe, Japan and Australia.",
  },
  {
    title: "How do I contact support?",
    text: "Send us your order details through the ",
    linkLabel: "contact page",
    linkHref: "/contact",
    linkTail: " and our team will reply with next steps.",
  },
  {
    title: "How are orders packed and returned?",
    text: "Collector-safe packing for plush, figures, cards and apparel, with clear support through the ",
    linkLabel: "contact page",
    linkHref: "/contact",
    linkTail: " if anything arrives damaged.",
  },
];

const INLINE_LINK_CLASSES =
  "rounded-sm text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-[3px] transition-colors duration-200 hover:decoration-4 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none";

export default function ShippingReturnsFaq() {
  return (
    <section
      id="faq"
      data-analytics-section="faq"
      aria-labelledby="shipping-returns-faq-heading"
      className="scroll-mt-24 bg-[#f1ebdd] py-[clamp(64px,9vw,104px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div className="w-full max-w-[440px] rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-3">
            <div className="flex aspect-[4/5] w-full items-end justify-center overflow-hidden rounded-[8px] bg-[#faf6ee]">
              <img
                src="/assets/images/01-brand-person.webp"
                alt="Retro handheld game console with an electric-yellow shell, photographed as a collectible piece"
                className="h-[88%] w-auto max-w-full object-contain"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
              FAQ
            </p>

            <h2
              id="shipping-returns-faq-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]"
            >
              Shipping &amp; Returns{" "}
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(transparent 64%, #866a00 64%, #866a00 94%, transparent 94%)",
                  boxDecorationBreak: "clone",
                  WebkitBoxDecorationBreak: "clone",
                }}
              >
                Questions
              </span>
            </h2>

            <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[#22201c]">
              Short answers to the questions we hear most about delivery, packing
              and returns.
            </p>

            <div className="mt-8 grid gap-4">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7]"
                >
                  <div className="flex items-center justify-between gap-4 bg-[#22201c] px-[18px] py-[14px] md:px-6 md:py-4">
                    <h3 className="m-0 font-display text-[1.125rem] font-semibold leading-[1.2] text-[#faf6ee]">
                      {item.title}
                    </h3>
                    <span
                      className="brand-shape shrink-0 text-primary"
                      aria-hidden="true"
                      style={{ width: 18, height: 22 }}
                    />
                  </div>
                  <div className="px-[18px] py-4 text-base leading-[1.6] text-[#22201c] md:px-6 md:py-5">
                    <p>
                      {item.text}
                      {item.linkHref && item.linkLabel ? (
                        <Link href={item.linkHref} className={INLINE_LINK_CLASSES}>
                          {item.linkLabel}
                        </Link>
                      ) : null}
                      {item.linkTail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/faq"
              data-track-label="shipping_returns_faq_see_all"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[8px] border-0 bg-[#866a00] px-6 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-white hover:text-[#866a00] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none"
            >
              See all FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
