import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LimitedEditionsSplit() {
  return (
    <section
      id="collector-notes"
      data-analytics-section="collector-notes"
      className="relative w-full overflow-visible bg-[#f1ebdd] pt-16 pb-0 md:pt-[96px]"
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
          {/* Photo column: 5 of 12 */}
          <div className="relative z-[1] min-w-0 md:col-span-5 md:col-start-1">
            <div className="block rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-[10px]">
              <img
                src="/wlr-placeholder.svg"
                alt="Studio photograph on warm off-white paper showing Pikachu plush toys, collectible figures and a fan of trading cards"
                width={2400}
                height={1792}
                loading="eager"
                decoding="sync"
                className="block aspect-[4/3] w-full rounded-[10px] object-cover object-[40%_50%]"
              />
            </div>
          </div>

          {/* Details card column: 6 of 12, starting at column 7 */}
          <div className="relative z-[2] min-w-0 md:col-span-6 md:col-start-7">
            <div className="mb-[190px] rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-6 md:mb-0 md:p-8">
              <p className="mb-3 text-[clamp(0.8125rem,1vw,0.875rem)] leading-[1.4] font-semibold tracking-[0.08em] text-[#6b6558] uppercase">
                Collector notes
              </p>

              <h2 className="m-0 mb-6 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-[#22201c]">
                Details and{" "}
                <span className="underline decoration-[#866a00] decoration-4 underline-offset-[6px]">
                  availability
                </span>
              </h2>

              <div>
                <h3 className="m-0 mb-2 text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-semibold text-[#22201c]">
                  Details
                </h3>
                <p className="m-0 text-base leading-[1.6] text-[#4a463f]">
                  Pikachu plush, collectible figures, trading cards and apparel,
                  gathered into small-run sets.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="my-6 h-px w-full bg-[#e3dccb]"
              />

              <Link
                href="/products/limited-edition-collectibles"
                data-track-action="service_click"
                data-track-label="service_limited-edition-collectibles"
                className="group block rounded-[10px] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c]"
              >
                <h3 className="m-0 mb-2 flex items-start gap-2 text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-semibold text-[#22201c]">
                  <span className="underline-offset-[6px] group-hover:underline group-hover:decoration-[#866a00] group-hover:decoration-2">
                    Availability
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-[#866a00] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </h3>
                <p className="m-0 text-base leading-[1.6] text-[#4a463f]">
                  Limited-edition collectibles are released in small runs. Check
                  the Limited Edition Collectibles page for what is currently
                  listed.
                </p>
              </Link>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href="mailto:support@pikachu.example"
                  className="text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none"
                >
                  support@pikachu.example
                </a>

                <Link
                  href="/shop"
                  data-track-label="collector_notes_shop_collection"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[#f7c400] px-6 py-3.5 text-base font-semibold text-[#22201c] transition-colors hover:bg-[#22201c] hover:text-[#f7c400] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none"
                >
                  Shop the Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cutout handheld figure standing on the section bottom edge */}
      <img
        src="/assets/images/01-brand-person.webp"
        alt="A large retro handheld game console with matte electric-yellow shell, deep charcoal d-pad and two round buttons, tilted upright in three-quarter view"
        width={954}
        height={1419}
        loading="eager"
        decoding="sync"
        className="pointer-events-none absolute right-4 bottom-0 z-[3] h-[170px] w-auto md:right-auto md:left-[22%] md:h-[300px]"
        style={{ filter: "drop-shadow(0 12px 32px rgba(34,32,28,0.10))" }}
      />
    </section>
  );
}
