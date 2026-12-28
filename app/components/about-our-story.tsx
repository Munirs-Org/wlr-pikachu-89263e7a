import Link from "next/link";
import { GeneratedImage_a53_about__features_1 } from "../../components/generated-assets";

export default function AboutOurStory() {
  return (
    <section
      id="our-story"
      data-analytics-section="about-our-story"
      aria-labelledby="about-our-story-heading"
      className="w-full bg-[#fffdf7] pt-16 pb-14 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: framed photo card with overlapping yellow arrow tab */}
          <div className="relative lg:col-span-7">
            <div className="rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-2 shadow-none">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px]">
                <GeneratedImage_a53_about__features_1 className="h-full w-full object-cover" />
              </div>
            </div>

            <Link
              href="/shop"
              aria-label="Explore the shop"
              data-track-label="about_story_explore_shop"
              data-track-action="service_click"
              className="absolute -top-3 -right-3 z-[5] flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#866a00] text-[var(--primary-foreground)] shadow-[0_12px_32px_rgba(34,32,28,0.10)] transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] lg:-top-4 lg:-right-4 lg:h-12 lg:w-12"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          {/* Right: story text */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]/70">
              Our Story
            </p>
            <h2
              id="about-our-story-heading"
              className="mb-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]"
            >
              Our Story
            </h2>
            <p className="mb-6 max-w-full text-base leading-[1.6] text-[#22201c]/85 lg:max-w-[48ch]">
              Pikachu is an e-commerce store for plush toys, collectible figures,
              Pokémon trading cards, apparel, accessories and limited-edition
              collectibles, serving Pokémon fans, anime enthusiasts, collectors
              and gift shoppers.
            </p>
            <Link
              href="/shop"
              data-track-label="about_story_explore_shop_link"
              className="inline-flex min-h-[44px] w-full items-center gap-2 text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#22201c] focus-visible:ring-offset-[3px] lg:w-auto"
            >
              Explore the Shop
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
