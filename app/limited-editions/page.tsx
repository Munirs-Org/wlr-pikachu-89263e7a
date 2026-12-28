import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import LimitedEditionsHero from "../components/limited-editions-hero";
import LimitedEditionsCatalog from "../components/limited-editions-catalog";
import LimitedEditionsSplit from "../components/limited-editions-split";
import LimitedEditionsCta from "../components/limited-editions-cta";

export const metadata: Metadata = {
  title: "Limited Edition Pokémon Collectibles | Pikachu",
  description:
    "Discover limited-edition pokémon collectibles with Pikachu. Featuring verified standards and dedicated client care in United States. Call us now.",
};

export default function LimitedEditionsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <LimitedEditionsHero />
      <ListingData postTypeSlug="products"><LimitedEditionsCatalog /></ListingData>
      <LimitedEditionsSplit />
      <LimitedEditionsCta />
    </div>
  );
}
