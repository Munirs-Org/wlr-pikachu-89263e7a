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
    text: "Delivery details for customers in the United States.",
    href: "/service-areas/united-states",
    slug: "united_states",
  },
  {
    title: "Canada",
    text: "Delivery details for customers in Canada.",
    href: "/service-areas/canada",
    slug: "canada",
  },
  {
    title: "United Kingdom",
    text: "Delivery details for customers in the United Kingdom.",
    href: "/service-areas/united-kingdom",
    slug: "united_kingdom",
  },
  {
    title: "Europe",
    text: "Delivery details for customers in Europe.",
    href: "/service-areas/europe",
    slug: "europe",
  },
  {
    title: "Japan",
    text: "Delivery details for customers in Japan.",
    href: "/service-areas/japan",
    slug: "japan",
  },
  {
    title: "Australia",
    text: "Delivery details for customers in Australia.",
    href: "/service-areas/australia",
    slug: "australia",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function AboutServiceAreas() {
  return (
    <section
      id="service-areas"
      data-analytics-section="about-service-areas"
      className="w-full bg-[#faf6ee] py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="mb-8 max-w-[720px] lg:mb-10">
          <p className="mb-3 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
            Service Areas
          </p>
          <h2 className="mb-4 text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]">
            Serving fans in six regions
          </h2>
          <p className="max-w-[56ch] text-base leading-[1.6] text-[#22201c]/85">
            Pikachu delivers to customers in the United States, Canada, United
            Kingdom, Europe, Japan and Australia. Choose your region for
            delivery details.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {REGIONS.map((region) => (
            <li key={region.href} className="min-w-0">
              <Link
                href={region.href}
                data-track-action="service_area_click"
                data-track-label={`area_${region.slug}`}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] px-4 py-3 text-[#22201c] transition-colors hover:border-[#f7c400] hover:bg-[#f1ebdd] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] motion-safe:transition-colors lg:min-h-[64px] lg:px-5 lg:py-4"
              >
                <span className="min-w-0">
                  <span className="block text-lg font-semibold leading-tight">
                    {region.title}
                  </span>
                  <span className="mt-1 block text-sm leading-[1.4] text-[#22201c]/70">
                    {region.text}
                  </span>
                </span>
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href="/service-areas"
            data-track-label="about_service_areas_view_all"
            className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-[8px] border border-[#22201c] bg-transparent px-6 py-3.5 text-base font-semibold text-[#22201c] transition-colors hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] motion-safe:transition-colors sm:w-auto"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
