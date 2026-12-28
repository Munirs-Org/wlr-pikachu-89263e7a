import type { Metadata } from "next";
import ShippingReturnsHero from "../components/shipping-returns-hero";
import ShippingReturnsDestinations from "../components/shipping-returns-destinations";
import ShippingReturnsPacking from "../components/shipping-returns-packing";
import ShippingReturnsReturns from "../components/shipping-returns-returns";
import ShippingReturnsFaq from "../components/shipping-returns-faq";
import ShippingReturnsCta from "../components/shipping-returns-cta";

export const metadata: Metadata = {
  title: "Pokémon Merchandise International Shipping | Pikachu",
  description:
    "Discover pokémon merchandise international shipping with Pikachu. Featuring verified standards and dedicated client care in United States. Call today.",
};

export default function ShippingReturnsPage() {
  return (
    <div className="bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <ShippingReturnsHero />
      <ShippingReturnsDestinations />
      <ShippingReturnsPacking />
      <ShippingReturnsReturns />
      <ShippingReturnsFaq />
      <ShippingReturnsCta />
    
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"United States\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Regional delivery details and support.\"}},{\"@type\":\"Question\",\"name\":\"United Kingdom\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Regional delivery details and support.\"}},{\"@type\":\"Question\",\"name\":\"Australia\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Regional delivery details and support.\"}},{\"@type\":\"Question\",\"name\":\"Contact support\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Email support@pikachu.example with your order details and the item you want to return.\"}},{\"@type\":\"Question\",\"name\":\"Pack it safely\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Repack the item in its original packaging where possible, with the same collector-safe care it arrived in.\"}},{\"@type\":\"Question\",\"name\":\"Send it back\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Support replies with the return address and the next steps for your region.\"}},{\"@type\":\"Question\",\"name\":\"What can I order?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Pikachu plush toys, collectible figures, Pokémon trading cards, apparel, accessories and limited-edition collectibles.\"}},{\"@type\":\"Question\",\"name\":\"Where do you ship?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The United States, Canada, the United Kingdom, Europe, Japan and Australia.\"}},{\"@type\":\"Question\",\"name\":\"How do I contact support?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Send us your order details through the\"}},{\"@type\":\"Question\",\"name\":\"How are orders packed and returned?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Collector-safe packing for plush, figures, cards and apparel, with clear support through the\"}}]}" }} />
    </div>
  );
}
