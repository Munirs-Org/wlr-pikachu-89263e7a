import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GeneratedImage_a53_home__faq_1 } from "../../components/generated-assets";

const faqs = [
  {
    question: "What can I order?",
    answer:
      "Pikachu plush toys, collectible figures, Pokémon trading cards, apparel, accessories, and limited-edition collectibles.",
  },
  {
    question: "Where do you ship?",
    answer:
      "The United States, Canada, the United Kingdom, Europe, Japan, and Australia.",
  },
  {
    question: "How do I contact support?",
    answer:
      "Send us a note through the contact form and our team will get back to you with help on your order.",
  },
];

export default function HomeFaq() {
  return (
    <section
      id="faq"
      data-analytics-section="home-faq"
      className="w-full bg-[#faf6ee] py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]/70">
              Support
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]">
              Questions Before You{" "}
              <span className="underline decoration-[#866a00] decoration-[6px] underline-offset-[6px]">
                Check Out
              </span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-[1.6] text-[#22201c]">
              Quick answers before you order. For more help, reach us through the
              contact form.
            </p>

            <Accordion type="single" collapsible className="mt-8 space-y-4">
              {faqs.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`faq-${index + 1}`}
                  className="border-b-0"
                >
                  <AccordionTrigger
                    data-track-label={`faq_${index + 1}`}
                    className="group flex min-h-[56px] w-full items-center justify-between gap-4 rounded-[8px] bg-[#22201c] px-5 py-4 text-left text-lg font-semibold leading-[1.2] text-[#faf6ee] hover:bg-[#2c2a25] hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ee] [&>svg]:hidden"
                  >
                    <span className="min-w-0">{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="group-data-[state=open]:hidden"
                      >
                        <path
                          d="M4 10h12M10 4v12"
                          stroke="#f7c400"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="hidden group-data-[state=open]:block"
                      >
                        <path
                          d="M4 10h12"
                          stroke="#f7c400"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="border-b border-[#e3dccb] px-5 pb-2 pt-4 text-base leading-[1.6] text-[#22201c]">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link
                href="/contact"
                data-track-label="faq_contact_support"
                className="text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#866a00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ee]"
              >
                Contact support
              </Link>
              <Link
                href="/faq"
                data-track-label="faq_view_all"
                className="text-base font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#866a00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ee]"
              >
                View all FAQs →
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-2">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[10px]">
                <GeneratedImage_a53_home__faq_1 className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
