import { ListingData } from "@/components/sections/ListingData";
import HomeHero from "./components/home-hero";
import HomeOfferings from "./components/home-offerings";
import HomeGiftSets from "./components/home-gift-sets";
import HomeShippingRegions from "./components/home-shipping-regions";
import HomeFaq from "./components/home-faq";
import HomeCta from "./components/home-cta";

export const metadata = {
  title: "E Commerce Store | What We Do in United States",
  description:
    "Discover e-commerce store with Pikachu. Featuring verified standards and dedicated client care in United States. Explore more details today.",
};

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <HomeHero />
      <ListingData postTypeSlug="products"><HomeOfferings /></ListingData>
      <HomeGiftSets />
      <HomeShippingRegions />
      <HomeFaq />
      <HomeCta />
    </div>
  );
}
