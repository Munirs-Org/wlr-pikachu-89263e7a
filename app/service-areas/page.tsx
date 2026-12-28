import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasDeliveryRegions from "../components/service-areas-delivery-regions";
import ServiceAreasRegionalDeliveryDetails from "../components/service-areas-regional-delivery-details";
import ServiceAreasShopCta from "../components/service-areas-shop-cta";

export const metadata: Metadata = {
  title: "E Commerce Store Service Areas | Pikachu, United States",
  description:
    "Discover e-commerce store service areas with Pikachu. Featuring verified standards and dedicated client care in United States. Contact us now.",
};

export default function ServiceAreasPage() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-foreground)]">
      <style>{`
        @media (max-width: 639px) {
          header a[href="/shop"] { display: none !important; }
        }
        footer [class~="text-[#7a7874]"] { color: #5a554a !important; }
      `}</style>
      <ServiceAreasHero />
      <ListingData postTypeSlug="service-areas"><ServiceAreasDeliveryRegions /></ListingData>
      <ServiceAreasRegionalDeliveryDetails />
      <ServiceAreasShopCta />
    </div>
  );
}
