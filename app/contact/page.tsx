import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactDirect from "../components/contact-direct";
import ContactServiceAreas from "../components/contact-service-areas";
import ContactCta from "../components/contact-cta";

export const metadata: Metadata = {
  title: "Contact Pikachu | Get in Touch in United States",
  description:
    "Discover contact pikachu with Pikachu. Featuring verified standards and dedicated client care in United States. Visit our pages online today.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#faf6ee] text-[#22201c]">
      <ContactHero />
      <ContactDirect />
      <ContactServiceAreas />
      <ContactCta />
    </div>
  );
}
