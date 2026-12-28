import Link from "next/link";

type StandardItem = {
  title: string;
  text: string;
  href?: string;
};

const ITEMS: StandardItem[] = [
  {
    title: "Choosing Pikachu Plush & Figures",
    text: "Compare size, filling, stitching and display footprint before you pick a plush or a figure for your shelf.",
  },
  {
    title: "Trading Cards & Accessories",
    text: "Check card condition, rarity, sleeves and storage so your collection stays protected and easy to browse.",
  },
  {
    title: "Gift Sets & Apparel",
    text: "Look at fabric weight, print placement, box contents and sizing when a gift needs to feel considered.",
    href: "/products/gift-sets",
  },
];

export default function BlogEditorialStandards() {
  return (
    <section
      id="editorial-standards"
      data-analytics-section="blog-editorial-standards"
      aria-labelledby="blog-editorial-standards-heading"
      className="relative w-full overflow-hidden bg-[#f1ebdd] pt-16 pb-0 md:pt-[96px] md:pb-0"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          {/* Left: bolt photo window with cutout figure standing on the section's lower edge */}
          <div className="relative min-h-[420px] md:col-span-6 md:min-h-[560px]">
            <div className="brand-window relative z-[1] h-[346px] w-[280px] md:h-[520px] md:w-[420px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush, collectible figures and trading cards arranged on warm paper"
                loading="eager"
                decoding="sync"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
              />
            </div>
            <img
              src="/assets/images/01-brand-person.webp"
              alt="A large retro handheld game console with matte electric-yellow shell, deep charcoal d-pad and two round buttons, tilted upright in three-quarter view"
              loading="eager"
              decoding="sync"
              className="pointer-events-none absolute bottom-0 left-[-16px] z-20 h-[260px] w-auto md:left-[-40px] md:h-[420px]"
              style={{ filter: "drop-shadow(0 12px 32px rgba(34,32,28,0.10))" }}
            />
          </div>

          {/* Right: editorial standards */}
          <div className="pb-16 md:col-span-6 md:pb-[80px]">
            <p className="text-[0.875rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
              Editorial standards
            </p>
            <h2
              id="blog-editorial-standards-heading"
              className="mt-3 font-bold text-[clamp(2rem,9vw,2.5rem)] leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c] md:text-[clamp(2rem,4vw,3.25rem)]"
            >
              How We Build Each Guide
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-[1.6] text-[#22201c]">
              Every guide starts with the same three checks: what it is, how it is made, and how it fits your
              collection.
            </p>

            <div className="mt-8 grid gap-3 md:gap-4">
              {ITEMS.map((item) => (
                <article
                  key={item.title}
                  className="grid grid-cols-[40px_1fr] gap-4 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-5 md:grid-cols-[44px_1fr] md:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 place-items-center rounded-[8px] bg-[#866a00] md:h-11 md:w-11"
                  >
                    <svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true">
                      <path d="M12.5 1L3 13.5h5.5L7.5 23 17 10.5h-5.5L12.5 1Z" fill="#ffffff" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.25rem] font-semibold leading-[1.15] text-balance text-[#22201c]">
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#866a00]"
                        >
                          {item.title}
                        </Link>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="mt-2 max-w-[44ch] text-base leading-[1.6] text-[#22201c]">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
