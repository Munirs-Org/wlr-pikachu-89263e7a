export default function ContactCta() {
  return (
    <section
      id="contact-cta"
      data-analytics-section="cta"
      className="bg-[#22201c] py-[72px] lg:py-[88px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[720px]">
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.0] font-bold tracking-[-0.02em] text-[#faf6ee] text-balance">
            Ready to find your next{" "}
            <span className="text-neutral-200">Pikachu piece</span>?
          </h2>
          <p className="mt-4 max-w-[560px] text-[1rem] leading-[1.6] text-[#faf6ee]/80">
            Tell us which product line you are interested in and we will point
            you to the right details.
          </p>
          <a
            href="mailto:support@pikachu.example"
            data-track-label="contact_cta_email"
            className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#866a00] px-6 py-3.5 text-[1rem] font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#faf6ee] hover:text-[#866a00] focus-visible:ring-2 focus-visible:ring-[#f7c400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22201c] sm:w-auto"
          >
            Email Pikachu
          </a>
        </div>
      </div>
    </section>
  );
}
