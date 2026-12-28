import Link from "next/link";

const steps = [
  {
    title: "Contact support",
    text: "Email support@pikachu.example with your order details and the item you want to return.",
  },
  {
    title: "Pack it safely",
    text: "Repack the item in its original packaging where possible, with the same collector-safe care it arrived in.",
  },
  {
    title: "Send it back",
    text: "Support replies with the return address and the next steps for your region.",
  },
];

export default function ShippingReturnsReturns() {
  return (
    <section
      id="returns"
      className="bg-[#faf6ee] py-[clamp(64px,9vw,104px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14">
          {/* Text column: first in DOM, right column on desktop */}
          <div className="md:col-start-2 md:row-start-1">
            <p className="font-body text-[0.875rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
              Returns
            </p>

            <h2 className="mt-3 max-w-[520px] text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]">
              How{" "}
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(transparent 64%, #866a00 64%, #866a00 94%, transparent 94%)",
                  WebkitBoxDecorationBreak: "clone",
                  boxDecorationBreak: "clone",
                }}
              >
                returns
              </span>{" "}
              work
            </h2>

            <p className="mt-4 max-w-[560px] font-body text-base leading-[1.6] text-[#22201c]">
              If something is not right, contact support at
              support@pikachu.example before sending anything back. Support
              confirms the return address and next steps for your region.
            </p>

            <ol className="mt-8 grid grid-cols-1 gap-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-4 rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] px-6 py-5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#866a00] font-body text-[0.8125rem] font-bold leading-none text-white tabular-nums"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.125rem] font-semibold leading-[1.2] text-[#22201c]">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-body text-[0.9375rem] leading-[1.55] text-[#22201c]">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Charcoal support panel: second in DOM, left column on desktop */}
          <div className="relative overflow-hidden rounded-[14px] bg-[#22201c] p-7 text-[#faf6ee] md:col-start-1 md:row-start-1 md:p-10">
            <p className="font-body text-[0.8125rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#f7c400]">
              Support inbox
            </p>

            <p className="mt-4 inline-block break-words font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.15] text-[#faf6ee] [overflow-wrap:anywhere]">
              <Link
                href="/contact"
                className="underline decoration-[#f7c400] decoration-2 underline-offset-[6px] transition-[text-decoration-thickness] hover:decoration-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7c400] motion-reduce:transition-none"
                data-track-label="returns_support_email"
              >
                support@pikachu.example
              </Link>
            </p>

            <p className="mt-4 max-w-[320px] font-body text-[0.9375rem] leading-[1.55] text-[#e8e2d4]">
              For order questions, packing problems and returns.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[8px] border-0 bg-[#866a00] px-6 py-3.5 font-body text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#faf6ee] hover:text-[#22201c] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f7c400] motion-reduce:transition-none"
              data-track-label="returns_contact_support"
            >
              Contact support
            </Link>

            <span
              className="brand-shape absolute bottom-6 right-6 hidden h-[69px] w-14 text-primary md:block"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
