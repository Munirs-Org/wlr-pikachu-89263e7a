import Link from "next/link";

type Guide = {
  title: string;
  text: string;
  href: string;
};

const GUIDES: Guide[] = [
  {
    title: "How to Choose Pikachu Plush Toys",
    text: "Size, fabric and character: what to check before you order a plush.",
    href: "/blog/how-to-choose-pikachu-plush-toys",
  },
  {
    title: "Pikachu Plush Toys vs Collectible Figures",
    text: "Soft and huggable or made for the shelf. How the two ranges differ.",
    href: "/blog/pikachu-plush-toys-vs-collectible-figures",
  },
  {
    title: "How to Compare E-commerce Store Quality",
    text: "The checks that tell a careful store from a careless one.",
    href: "/blog/how-to-compare-e-commerce-store-quality",
  },
];

export default function FaqGuides() {
  return (
    <section
      id="guides"
      data-analytics-section="faq-faq-guides"
      className="w-full bg-[#f1ebdd] py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#4a463d]">
          Guides
        </p>
        <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]">
          Read before you order
        </h2>
        <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[#4a463d]">
          Three short guides that go deeper than a quick answer.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {GUIDES.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              data-track-action="guide_click"
              data-track-label={`guide_${guide.href.split("/").pop()}`}
              className="group flex min-h-0 flex-col rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-5 text-inherit no-underline transition-[transform,border-color,box-shadow] duration-[180ms] hover:-translate-y-0.5 hover:border-[#866a00] hover:shadow-[0_12px_32px_rgba(34,32,28,0.10)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#22201c] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[240px] md:p-7"
            >
              <span className="text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#6b6558]">
                Guide
              </span>
              <h3 className="mt-3 text-balance text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-[1.15] text-[#22201c]">
                {guide.title}
              </h3>
              <p className="mt-3 text-base leading-[1.6] text-[#4a463d]">
                {guide.text}
              </p>
              <span
                aria-hidden="true"
                className="mt-auto block pt-5 text-[1.25rem] leading-none text-[#22201c] transition-transform duration-[180ms] group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              >
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
