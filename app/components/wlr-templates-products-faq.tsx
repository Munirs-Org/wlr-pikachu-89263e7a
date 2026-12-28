"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    title: "What can I order?",
    text: "Pikachu plush toys, collectible figures, Pokémon trading cards, apparel, accessories, and limited-edition collectibles.",
  },
  {
    title: "Where do you ship?",
    text: "Orders ship to the United States, Canada, the United Kingdom, Europe, Japan, and Australia.",
  },
  {
    title: "How do I contact support?",
    text: "Send us a message through the contact page for help with an order or a product question.",
  },
  {
    title: "How do I find a specific category?",
    text: "Use the category list above or visit the shop to browse every product page.",
  },
];

export default function WlrTemplatesProductsFaq() {
  return (
    <section
      id="faq"
      data-analytics-section="faq"
      className="w-full bg-[#faf6ee] pt-20 pb-0"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[300px_1fr] lg:gap-12">
          {/* Cutout console: stands on the lower edge at left on desktop, after the accordion on phones */}
          <figure className="order-3 m-0 flex justify-start lg:order-1 lg:justify-center">
            <img
              src="/assets/images/01-brand-person.webp"
              alt="A large retro handheld game console with matte electric-yellow shell, deep charcoal d-pad and two round buttons, tilted upright in three-quarter view"
              height={420}
              loading="eager"
              decoding="sync"
              className="block h-[280px] w-auto lg:h-[420px]"
            />
          </figure>

          <div className="order-1 flex flex-col gap-8 pb-12 lg:order-2 lg:pb-20">
            <div className="relative">
              <span
                className="brand-shape text-primary absolute -left-4 -top-4 z-0 lg:hidden"
                aria-hidden="true"
                style={{ width: 80, height: 98 }}
              />
              <span
                className="brand-shape text-primary absolute -left-6 -top-6 z-0 hidden lg:block"
                aria-hidden="true"
                style={{ width: 120, height: 148 }}
              />
              <p className="relative z-10 mb-3 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[#22201c]">
                Support
              </p>
              <h2 className="relative z-10 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]">
                Frequently Asked Questions
              </h2>
              <p className="relative z-10 mt-4 max-w-[52ch] text-[1rem] leading-[1.6] text-[#22201c]">
                Quick answers about ordering, shipping, and support.
              </p>
            </div>

            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="flex flex-col gap-3"
            >
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.title}
                  value={`faq-${index}`}
                  className="overflow-hidden rounded-[14px] border border-[#e3dccb] bg-[#fffdf7]"
                >
                  <AccordionTrigger
                    data-track-label={`faq_${index}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 bg-[#22201c] px-5 py-4 text-left text-[1.125rem] font-semibold leading-[1.3] text-[#faf6ee] hover:bg-[#2e2b26] hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 [&>svg]:hidden"
                  >
                    <span className="min-w-0">{faq.title}</span>
                    <span
                      className="brand-shape text-primary shrink-0"
                      aria-hidden="true"
                      style={{ width: 20, height: 24 }}
                    />
                  </AccordionTrigger>
                  <AccordionContent className="border-t border-[#e3dccb] bg-[#fffdf7] px-5 py-5 text-[1rem] leading-[1.6] text-[#22201c]">
                    {faq.text}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <Link
              href="/faq"
              className="self-start text-[1rem] font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#866a00] focus-visible:ring-offset-2"
            >
              View all FAQs →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
