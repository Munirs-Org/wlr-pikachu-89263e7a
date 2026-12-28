import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import ShopHero from "../components/shop-hero";
import ShopCatalog from "../components/shop-catalog";
import ShopSplit from "../components/shop-split";
import ShopEditorial from "../components/shop-editorial";
import ShopCta from "../components/shop-cta";

export const metadata: Metadata = {
  title: "E Commerce Store Shop in United States | Pikachu",
  description:
    "Discover e-commerce store shop with Pikachu. Featuring verified standards and dedicated client care in United States. Learn more online today.",
};

export default function ShopPage() {
  return (
    <div className="bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <ShopHero />
      <ListingData postTypeSlug="products"><ShopCatalog /></ListingData>
      <ShopSplit />
      <ShopEditorial />
      <ShopCta />
    </div>
  );
}
