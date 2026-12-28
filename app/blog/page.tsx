import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogGuidesCatalog from "../components/blog-guides-catalog";
import BlogAskDesk from "../components/blog-ask-desk";
import BlogEditorialStandards from "../components/blog-editorial-standards";
import BlogShopCta from "../components/blog-shop-cta";

export const metadata: Metadata = {
  title: "E Commerce Store Blog in United States | Pikachu",
  description:
    "Discover e-commerce store blog with Pikachu. Featuring verified standards and dedicated client care in United States. Learn more online today.",
};

export default function BlogPage() {
  return (
    <div className="bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <BlogHero />
      <ListingData postTypeSlug="blog"><BlogGuidesCatalog /></ListingData>
      <BlogAskDesk />
      <BlogEditorialStandards />
      <BlogShopCta />
    </div>
  );
}
