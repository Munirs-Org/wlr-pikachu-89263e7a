import Link from "next/link";

type Answer = {
  title: string;
  text: string;
  href?: string;
};

const answers: Answer[] = [
  {
    title: "How do I compare store quality?",
    text: "Check what a store actually sells, where it ships, how it answers questions and whether its product pages describe items clearly. Our guide walks through the checks in order.",
  },
  {
    title: "How do I choose a plush toy?",
    text: "Start with size, fabric and character. Our guide covers what to look at before you order a Pikachu plush.",
  },
  {
    title: "Where are shipping and returns explained?",
    text: "The Shipping & Returns page covers delivery and returns for every region Pikachu ships to, so the rules you read are the rules that apply to your order.",
  },
  {
    title: "Where do I find gift sets?",
    text: "Gift sets have their own page in the shop, alongside plush toys, figures, cards, apparel and accessories.",
    href: "/products/gift-sets",
  },
];

export default function FaqDarkBand() {
  return (
    <section
      id="ordering-answers"
      aria-labelledby="ordering-answers-heading"
      className="w-full bg-[#22201c] py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#f7c400]">
          Before you order
        </p>
        <h2
          id="ordering-answers-heading"
          className="mt-3 max-w-[720px] text-balance font-bold leading-[1.0] tracking-[-0.02em] text-[#faf6ee] text-[clamp(2rem,4vw,3.25rem)]"
        >
          Ordering, shipping and returns
        </h2>
        <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[#cfc9ba]">
          Practical answers for the step between choosing an item and checking
          out.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {answers.map((answer) => (
            <div
              key={answer.title}
              className="border-t border-[#3a3730] pt-6"
            >
              <div className="flex items-start">
                <span
                  className="brand-shape h-5 w-4 shrink-0 text-primary md:h-[22px] md:w-[18px]"
                  aria-hidden="true"
                />
                <h3 className="ml-3 text-balance font-semibold leading-[1.15] text-[#faf6ee] text-[clamp(1.25rem,2vw,1.5rem)]">
                  {answer.href ? (
                    <Link
                      href={answer.href}
                      className="underline decoration-[#f7c400] decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22201c]"
                    >
                      {answer.title}
                    </Link>
                  ) : (
                    answer.title
                  )}
                </h3>
              </div>
              <p className="mt-3 max-w-[46ch] text-base leading-[1.6] text-[#cfc9ba]">
                {answer.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
