import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServiceAreasShopCta() {
  return (
    <section
      id="shop-cta"
      data-analytics-section="service-areas-shop-cta"
      className="w-full bg-[#22201c] py-[clamp(56px,7vw,80px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-4">
          <div className="max-w-[720px] text-left">
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-balance text-[#faf6ee]">
              Shop the Collection
            </h2>
            <p className="mt-4 max-w-[620px] text-base leading-[1.6] text-[#faf6ee]">
              Explore plush toys, collectible figures, trading cards, apparel,
              accessories, and gift sets, then check delivery details for your
              region before you order.
            </p>
            <Link
              href="/shop"
              data-track-label="service_areas_shop_collection"
              className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#866a00] px-6 py-[14px] text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#f7c400] motion-reduce:transition-none md:w-auto"
            >
              Shop the Collection
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
