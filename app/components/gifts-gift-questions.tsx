import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const giftQuestions = [
  {
    question: "What can I include in a gift set?",
    answer:
      "Gift sets gather Pikachu plush toys, collectible figures, trading cards, apparel, and accessories. Choose a ready-made set or build one from the shop.",
  },
  {
    question: "Do you ship gifts internationally?",
    answer:
      "Yes. Pikachu ships to the United States, Canada, United Kingdom, Europe, Japan, and Australia. Check the service areas page for details.",
  },
  {
    question: "How do I choose a gift for a collector?",
    answer:
      "Start with the collector's favorite category, then add a limited-edition collectible or a trading card pack. Our gift sets combine plush, figures, and cards for a ready-to-give option.",
  },
  {
    question: "Where can I ask about an order?",
    answer:
      "Email support@pikachu.example with your order details and the team will help with gift questions, delivery, and returns.",
  },
];

export default function GiftsGiftQuestions() {
  return (
    <section
      id="gift-questions"
      data-analytics-section="gift-questions"
      className="w-full bg-[#f1ebdd] py-14 md:py-[80px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-[DM_Sans] text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
              Gift Help
            </p>
            <h2 className="mt-3 font-[Bricolage_Grotesque] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]">
              Gift Questions
            </h2>
            <p className="mt-4 max-w-full font-[DM_Sans] text-base leading-[1.6] text-[#22201c] md:max-w-[32ch]">
              Quick answers before you send a gift.
            </p>
          </div>

          <div className="md:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {giftQuestions.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`gift-question-${index}`}
                  className="border-b border-[#e3dccb]"
                >
                  <AccordionTrigger
                    data-track-label={`faq_${index}`}
                    className="group flex w-full items-center justify-between gap-4 py-4 text-left font-[Bricolage_Grotesque] text-base font-semibold leading-[1.3] text-[#22201c] hover:text-[#22201c]/80 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2 md:py-5 md:text-[1.125rem] [&>svg]:hidden"
                  >
                    <span className="min-w-0 flex-1 text-balance">
                      {item.question}
                    </span>
                    <span className="shrink-0" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="transition-transform duration-200 group-data-[state=open]:rotate-45 motion-reduce:transition-none"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="max-w-[60ch] pb-5 font-[DM_Sans] text-base leading-[1.6] text-[#22201c]">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <Link
              href="/contact"
              data-track-label="gift_questions_contact_support"
              className="mt-6 inline-block text-base font-semibold text-[#22201c] underline decoration-[#f7c400] decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22201c] focus-visible:ring-offset-2"
            >
              Contact support
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
