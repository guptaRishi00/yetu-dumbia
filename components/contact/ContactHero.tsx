import { Line, Reveal } from "@/components/motion/Reveal";

/**
 * Contact hero: her own sign-off as the headline, rising line by line once the page curtain
 * lifts, and one warm line beside it. Kept short so the details and form sit near the fold.
 */
export function ContactHero() {
  return (
    <section aria-labelledby="contact-title" className="relative overflow-hidden pt-32 pb-14 md:pt-44 md:pb-20">
      {/* Soft cyan glow from her logo colour, as on the home hero. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-14%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(186_252_255/0.5),transparent)] md:size-[48rem]"
      />
      <Reveal immediate className="shell relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-8">
          <p data-reveal className="eyebrow text-tide">
            Contact
          </p>
          <h1 id="contact-title" className="display mt-6 text-[clamp(3.5rem,10vw,9.5rem)] text-ink">
            <Line>
              Let&rsquo;s <span className="mark">engage.</span>
            </Line>
          </h1>
        </div>
        <p data-reveal className="lede max-w-[26rem] text-slate lg:col-span-4 lg:pb-4">
          Write, call or book a free discovery call. However you reach out, Yetu will listen first.
        </p>
      </Reveal>
    </section>
  );
}
