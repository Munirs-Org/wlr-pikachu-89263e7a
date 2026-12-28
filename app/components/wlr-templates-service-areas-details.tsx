export default function WlrTemplatesServiceAreasDetails() {
  return (
    <section
      id="delivery-details"
      data-analytics-section="delivery-details"
      className="relative w-full bg-[#faf6ee] pt-20 pb-0"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="pb-16 md:col-span-7 md:pb-20">
            <p className="text-[clamp(0.8125rem,1vw,0.875rem)] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#22201c]/70">
              WHAT YOU CAN ORDER
            </p>
            <h2 className="mt-3 text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.02em] text-[#22201c]">
              One store, six regions
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-[1.6] text-[#22201c]/80">
              Pikachu sells Pikachu plush toys, collectible figures, Pokémon
              trading cards, apparel, accessories and limited-edition
              collectibles. Orders ship to the United States, Canada, the United
              Kingdom, Europe, Japan and Australia.
            </p>
          </div>

          <div className="flex items-end justify-center md:col-span-5 md:justify-end">
            <img
              src="/assets/images/01-brand-person.webp"
              alt="A large retro handheld game console with matte electric-yellow shell, deep charcoal d-pad and two round buttons, tilted upright in three-quarter view"
              className="h-[280px] w-auto object-contain drop-shadow-[0_12px_32px_rgba(34,32,28,0.10)] md:h-[400px]"
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
