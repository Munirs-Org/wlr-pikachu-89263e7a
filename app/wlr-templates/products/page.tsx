import type { Metadata } from "next";
import WlrTemplatesProductsHero from "../../components/wlr-templates-products-hero";
import WlrTemplatesProductsCatalog from "../../components/wlr-templates-products-catalog";
import WlrTemplatesProductsFaq from "../../components/wlr-templates-products-faq";
import WlrTemplatesProductsCta from "../../components/wlr-templates-products-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Products in United States | Pikachu",
  description:
    "Discover wlr templates/products with Pikachu. Featuring verified standards and dedicated client care in United States. Learn more online today.",
};

export default function WlrTemplatesProductsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <WlrTemplatesProductsHero />
      <WlrTemplatesProductsCatalog />
      <WlrTemplatesProductsFaq />
      <WlrTemplatesProductsCta />
    </div>
  );
}