import Link from "next/link";

type Region = {
  title: string;
  text: string;
  href: string;
  slug: string;
};

const REGIONS: Region[] = [
  {
    title: "United States",
    text: "All 50 states including HI and AK",
    href: "/service-areas/united-states",
    slug: "united_states",
  },
  {
    title: "Canada",
    text: "Across Canada",
    href: "/service-areas/canada",
    slug: "canada",
  },
  {
    title: "United Kingdom",
    text: "Across the UK",
    href: "/service-areas/united-kingdom",
    slug: "united_kingdom",
  },
  {
    title: "Europe",
    text: "Across Europe",
    href: "/service-areas/europe",
    slug: "europe",
  },
  {
    title: "Japan",
    text: "Across Japan",
    href: "/service-areas/japan",
    slug: "japan",
  },
  {
    title: "Australia",
    text: "Across Australia",
    href: "/service-areas/australia",
    slug: "australia",
  },
];

export default function ServiceAreasRegionalDeliveryDetails() {
  return (
    <section
      id="regional-delivery-details"
      data-analytics-section="regional-delivery-details"
      aria-labelledby="regional-delivery-details-heading"
      className="relative w-full bg-[#faf6ee] pt-14 pb-0 md:pt-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-14">
          {/* Left: bolt photo window with the cutout console figure overlapping its lower-left edge */}
          <div className="relative h-[420px] min-w-0 md:h-auto md:min-h-[620px]">
            <div className="brand-window absolute top-0 left-6 z-[1] h-[346px] w-[280px] lg:left-[60px] lg:h-[520px] lg:w-[420px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures and trading cards arranged on warm off-white paper"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <img
              src="/assets/images/01-brand-person.webp"
              alt="A large retro handheld game console with matte electric-yellow shell, deep charcoal d-pad and two round buttons, tilted upright in three-quarter view"
              loading="eager"
              decoding="sync"
              className="pointer-events-none absolute bottom-0 left-0 z-[2] h-[300px] w-auto lg:h-[460px]"
              style={{ filter: "drop-shadow(0 12px 32px rgba(34,32,28,0.10))" }}
            />
          </div>

          {/* Right: heading, six region rows, contact block and button */}
          <div className="min-w-0 pb-12 lg:pb-20">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold tracking-[0.08em] text-[#22201c] uppercase">
              Regional Delivery Details
            </p>
            <h2
              id="regional-delivery-details-heading"
              className="font-display mt-3 max-w-[520px] text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-[#22201c]"
            >
              Regional{" "}
              <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[6px]">
                Delivery
              </span>{" "}
              Details
            </h2>

            <ul className="mt-8 border-t border-[#e3dccb]">
              {REGIONS.map((region) => (
                <li key={region.slug}>
                  <Link
                    href={region.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${region.slug}`}
                    className="group grid grid-cols-1 items-baseline gap-1 border-b border-[#e3dccb] py-[18px] text-[#22201c] no-underline transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22201c] md:grid-cols-[1fr_auto] md:gap-6"
                  >
                    <span className="text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.2] font-semibold text-[#22201c] group-hover:underline group-hover:decoration-[#866a00] group-hover:decoration-2 group-hover:underline-offset-4">
                      {region.title}
                    </span>
                    <span className="text-base leading-[1.5] text-[#22201c] md:text-right">
                      {region.text}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-4">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-[#866a00] text-white"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <p className="text-[0.9375rem] leading-[1.5] text-[#22201c]">
                Questions about delivery? Email{" "}
                <a
                  href="mailto:support@pikachu.example"
                  className="font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-2 transition-[text-decoration-thickness] duration-200 hover:decoration-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22201c] motion-reduce:transition-none"
                >
                  support@pikachu.example
                </a>
                .
              </p>
            </div>

            <p className="mt-3 text-[0.875rem] leading-[1.4] text-[#5a554a]">
              Plush toys, figures, cards, apparel, accessories, and gift sets.
            </p>

            <Link
              href="/contact"
              data-track-label="regional_delivery_details_contact"
              className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-[#866a00] bg-[#866a00] px-6 py-[14px] text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-white hover:text-[#866a00] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c]"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
