"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const displayFont =
  "var(--font-display, 'Bricolage Grotesque', system-ui, sans-serif)";

const questions = [
  {
    value: "item-0",
    title: "What can I order?",
    text: "Pikachu plush toys, collectible figures, Pokémon trading cards, apparel, accessories, gift sets and limited-edition collectibles. Each range has its own page in the shop, so you can browse by type.",
  },
  {
    value: "item-1",
    title: "Where do you ship?",
    text: "Pikachu ships to the United States, Canada, the United Kingdom, Europe, Japan and Australia. The service areas page lists every region we cover.",
  },
  {
    value: "item-2",
    title: "How do I contact support?",
    text: "Send your question and any order details through the contact page and the team will reply from there.",
  },
  {
    value: "item-3",
    title: "Do you carry limited-edition collectibles?",
    text: "Yes. Limited-edition collectibles have their own section of the shop, alongside gift sets and the core ranges.",
    href: "/products/limited-edition-collectibles",
    linkLabel: "Browse limited-edition collectibles",
  },
];

export default function FaqAccordion() {
  return (
    <section
      id="common-questions"
      data-analytics-section="faq"
      className="bg-[#faf6ee] pt-0 pb-12 md:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-y-8 md:grid-cols-12 md:gap-x-10">
          <figure
            className="m-0 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-[10px] md:col-span-4"
            style={{ borderWidth: "1px", borderStyle: "solid" }}
          >
            <img
              src="/wlr-placeholder.svg"
              loading="eager"
              decoding="sync"
              alt="Open kraft gift box holding two Pikachu plush toys, a small collectible figure and a fan of Pokémon trading cards on warm off-white paper"
              className="block w-full rounded-[10px] object-cover"
              style={{
                width: "100%",
                aspectRatio: "4 / 5",
                maxHeight: "420px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          </figure>

          <div className="md:col-span-8">
            <p className="mb-3 text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#4a463d]">
              Answers
            </p>
            <h2
              className="mb-4 text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c] md:mb-8"
              style={{ fontFamily: displayFont }}
            >
              Common Questions
            </h2>
            <p className="mb-6 max-w-[68ch] text-base leading-[1.6] text-[#4a463d] md:mb-8">
              The basics: what we sell, where we ship, and how to reach a
              person.
            </p>

            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="w-full space-y-3"
            >
              {questions.map((q, index) => (
                <AccordionItem
                  key={q.value}
                  value={q.value}
                  className="border-b-0"
                >
                  <AccordionTrigger
                    data-track-label={`faq_${index}`}
                    className="group flex min-h-[60px] w-full items-center justify-between gap-4 rounded-[8px] bg-[#22201c] px-4 py-4 text-left text-base font-semibold leading-[1.2] text-[#faf6ee] no-underline hover:no-underline data-[state=closed]:hover:bg-[#2c2a25] data-[state=open]:bg-[#f7c400] data-[state=open]:text-[#22201c] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#866a00] md:px-5 md:py-[18px] md:text-[1.125rem] [&>svg]:hidden"
                    style={{ fontFamily: displayFont }}
                  >
                    <span className="min-w-0 flex-1">{q.title}</span>
                    <span
                      className="brand-shape text-primary transition-transform duration-200 ease-out group-data-[state=open]:rotate-90 group-data-[state=open]:text-[#22201c] motion-reduce:transition-none"
                      aria-hidden="true"
                      style={{
                        width: "22px",
                        height: "27px",
                        flex: "0 0 auto",
                      }}
                    />
                  </AccordionTrigger>
                  <AccordionContent className="p-0 pb-0 [&>div]:p-0">
                    <div className="mt-2 max-w-[68ch] rounded-[8px] border border-[#e3dccb] bg-[#fffdf7] px-4 py-3.5 text-base leading-[1.6] text-[#4a463d] md:px-5 md:py-4">
                      <p>{q.text}</p>
                      {q.href ? (
                        <Link
                          href={q.href}
                          data-track-action="service_click"
                          data-track-label="service_limited-edition-collectibles"
                          className="mt-3 inline-block font-semibold text-[#22201c] underline decoration-[#866a00] decoration-2 underline-offset-4 hover:decoration-4"
                        >
                          {q.linkLabel}
                        </Link>
                      ) : null}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
