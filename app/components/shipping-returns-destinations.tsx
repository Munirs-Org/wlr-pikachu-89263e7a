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
    text: "Regional delivery details and support.",
    href: "/service-areas/united-states",
    slug: "united_states",
  },
  {
    title: "Canada",
    text: "Regional delivery details and support.",
    href: "/service-areas/canada",
    slug: "canada",
  },
  {
    title: "United Kingdom",
    text: "Regional delivery details and support.",
    href: "/service-areas/united-kingdom",
    slug: "united_kingdom",
  },
  {
    title: "Europe",
    text: "Regional delivery details and support.",
    href: "/service-areas/europe",
    slug: "europe",
  },
  {
    title: "Japan",
    text: "Regional delivery details and support.",
    href: "/service-areas/japan",
    slug: "japan",
  },
  {
    title: "Australia",
    text: "Regional delivery details and support.",
    href: "/service-areas/australia",
    slug: "australia",
  },
];

export default function ShippingReturnsDestinations() {
  return (
    <section
      id="destinations"
      aria-labelledby="shipping-returns-destinations-heading"
      className="relative overflow-hidden bg-[#22201c] py-[clamp(64px,9vw,104px)]"
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <span
          className="brand-shape pointer-events-none absolute right-8 top-14 z-0 hidden h-[148px] w-[120px] text-primary lg:block"
          aria-hidden="true"
        />

        <div className="relative z-[1] max-w-[760px]">
          <p className="font-body text-sm font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#f7c400]">
            Where we ship
          </p>
          <h2
            id="shipping-returns-destinations-heading"
            className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.02em] text-balance text-[#faf6ee]"
          >
            Explore Pokémon Merchandise{" "}
            <span className="text-[#f7c400]">International Shipping</span>
          </h2>
          <p className="mt-4 max-w-[560px] font-body text-base leading-[1.6] text-[#e8e2d4]">
            Orders are delivered across six service areas. Choose your region
            for its own page.
          </p>
        </div>

        <ul className="relative z-[1] mt-10 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {REGIONS.map((region) => (
            <li key={region.slug} className="min-w-0">
              <Link
                href={region.href}
                data-track-action="service_area_click"
                data-track-label={`area_${region.slug}`}
                className="group flex min-h-[72px] items-center justify-between gap-4 rounded-[14px] border border-[rgba(250,246,238,0.18)] bg-[#2b2823] p-5 text-[#faf6ee] no-underline transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#f7c400] hover:bg-[#35312b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7c400] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[96px] md:p-6"
              >
                <span className="min-w-0">
                  <span className="block font-display text-[1.25rem] font-semibold leading-[1.15] text-[#faf6ee]">
                    {region.title}
                  </span>
                  <span className="mt-1.5 block font-body text-[0.875rem] leading-[1.4] text-[#cfc8b8]">
                    {region.text}
                  </span>
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f7c400"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
