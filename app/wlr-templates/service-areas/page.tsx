import type { Metadata } from "next";
import WlrTemplatesServiceAreasCta from "../../components/wlr-templates-service-areas-cta";
import WlrTemplatesServiceAreasDetails from "../../components/wlr-templates-service-areas-details";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasRegions from "../../components/wlr-templates-service-areas-regions";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas in United States | Pikachu",
  description:
    "Discover wlr templates/service areas with Pikachu. Featuring verified standards and dedicated client care in United States. Call our team now.",
};

export default function ServiceAreasPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background,#faf6ee)] text-[var(--color-foreground,#22201c)]">
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasRegions />
      <WlrTemplatesServiceAreasDetails />
      <WlrTemplatesServiceAreasCta />
    </div>
  );
}