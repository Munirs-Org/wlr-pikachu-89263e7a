import type { Metadata } from "next";
import FaqAccordion from "../components/faq-accordion";
import FaqCta from "../components/faq-cta";
import FaqDarkBand from "../components/faq-dark-band";
import FaqGuides from "../components/faq-guides";
import FaqHero from "../components/faq-hero";

export const metadata: Metadata = {
  title: "E Commerce Store FAQ in United States | Pikachu",
  description:
    "Discover e-commerce store faq with Pikachu. Featuring verified standards and dedicated client care in United States. Learn more online today.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <FaqHero />
      <FaqAccordion />
      <FaqDarkBand />
      <FaqGuides />
      <FaqCta />
    
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How do I compare store quality?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Check what a store actually sells, where it ships, how it answers questions and whether its product pages describe items clearly. Our guide walks through the checks in order.\"}},{\"@type\":\"Question\",\"name\":\"How do I choose a plush toy?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Start with size, fabric and character. Our guide covers what to look at before you order a Pikachu plush.\"}},{\"@type\":\"Question\",\"name\":\"Where are shipping and returns explained?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The Shipping & Returns page covers delivery and returns for every region Pikachu ships to, so the rules you read are the rules that apply to your order.\"}},{\"@type\":\"Question\",\"name\":\"Where do I find gift sets?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Gift sets have their own page in the shop, alongside plush toys, figures, cards, apparel and accessories.\"}},{\"@type\":\"Question\",\"name\":\"How to Choose Pikachu Plush Toys\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Size, fabric and character: what to check before you order a plush.\"}},{\"@type\":\"Question\",\"name\":\"Pikachu Plush Toys vs Collectible Figures\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Soft and huggable or made for the shelf. How the two ranges differ.\"}},{\"@type\":\"Question\",\"name\":\"How to Compare E-commerce Store Quality\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The checks that tell a careful store from a careless one.\"}}]}" }} />
    </div>
  );
}
