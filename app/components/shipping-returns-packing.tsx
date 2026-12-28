import React from "react";

const packingPoints = [
  {
    number: "01",
    title: "Plush and figures",
    text: "Cushioned packing keeps plush soft and figure bases protected on the way.",
  },
  {
    number: "02",
    title: "Cards and apparel",
    text: "Trading cards and apparel are packed to stay clean and protected.",
  },
  {
    number: "03",
    title: "Clear support",
    text: "Anything that arrives wrong goes to support@pikachu.example.",
  },
];

export default function ShippingReturnsPacking() {
  return (
    <section
      id="packing"
      aria-labelledby="packing-heading"
      data-analytics-section="packing"
      className="w-full bg-[#f1ebdd] py-[clamp(64px,9vw,104px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div className="w-full max-w-full md:max-w-[460px]">
            <div className="w-full rounded-[14px] border border-[#e3dccb] bg-[#fffdf7] p-3">
              <img
                src="/wlr-placeholder.svg"
                alt="Pikachu plush toys, collectible figures and trading cards arranged on warm paper"
                loading="eager"
                decoding="sync"
                className="block aspect-square w-full rounded-[8px] object-cover object-center"
              />
            </div>
          </div>

          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 text-[0.875rem] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]">
              <svg
                width="12"
                height="15"
                viewBox="0 0 12 15"
                fill="none"
                aria-hidden="true"
                focusable="false"
                className="shrink-0"
              >
                <path
                  d="M7.4 0.4 0.6 8.6h3.9L3.1 14.6 11.4 6.1H7.1L7.4 0.4Z"
                  fill="#f7c400"
                />
              </svg>
              Packing
            </p>

            <h2
              id="packing-heading"
              className="mt-3 max-w-[560px] font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-balance text-[#22201c]"
            >
              How orders are{" "}
              <span className="[background-image:linear-gradient(transparent_64%,#866a00_64%,#866a00_94%,transparent_94%)] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
                packed
              </span>
            </h2>

            <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[#22201c]">
              Collector-safe packing for plush, figures, trading cards and apparel,
              with clear support at support@pikachu.example if anything arrives
              wrong.
            </p>

            <ul className="mt-8 border-t border-[#e3dccb]">
              {packingPoints.map((point) => (
                <li
                  key={point.number}
                  className="grid grid-cols-[36px_minmax(0,1fr)] gap-4 border-b border-[#e3dccb] py-4 md:py-5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#866a00] text-[0.8125rem] font-bold leading-none tabular-nums text-white"
                  >
                    {point.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.125rem] font-semibold leading-[1.2] text-[#22201c]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] leading-[1.55] text-[#22201c]">
                      {point.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
