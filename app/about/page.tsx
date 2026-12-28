import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutOurStory from "../components/about-our-story";
import AboutShopByCategory from "../components/about-shop-by-category";
import AboutCollectorPromise from "../components/about-collector-promise";
import AboutServiceAreas from "../components/about-service-areas";
import AboutCta from "../components/about-cta";

export const metadata: Metadata = {
  title: "About Pikachu | Our Background in United States",
  description:
    "Discover about pikachu with Pikachu. Featuring verified standards and dedicated client care in United States. Connect with our studio today.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <AboutHero />
      <AboutOurStory />
      <ListingData postTypeSlug="products"><AboutShopByCategory /></ListingData>
      <AboutCollectorPromise />
      <AboutServiceAreas />
      <AboutCta />
    </div>
  );
}
