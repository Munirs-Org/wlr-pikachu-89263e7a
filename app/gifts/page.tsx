import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import GiftsHero from "../components/gifts-hero";
import GiftsGiftSetsBundles from "../components/gifts-gift-sets-bundles";
import GiftsGiftDetails from "../components/gifts-gift-details";
import GiftsGiftQuestions from "../components/gifts-gift-questions";
import GiftsShopCollectionCta from "../components/gifts-shop-collection-cta";

export const metadata: Metadata = {
  title: "Pokémon Gifts | What to Know in United States",
  description:
    "Discover pokémon gifts with Pikachu. Featuring verified standards and dedicated client care in United States. Connect with our studio today.",
};

export default function GiftsPage() {
  return (
    <div className="bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <GiftsHero />
      <ListingData postTypeSlug="products"><GiftsGiftSetsBundles /></ListingData>
      <GiftsGiftDetails />
      <GiftsGiftQuestions />
      <GiftsShopCollectionCta />
    </div>
  );
}
