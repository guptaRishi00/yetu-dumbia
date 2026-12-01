import { Magnetic } from "@/components/motion/Magnetic";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton, ProgramButton } from "@/components/site/Buttons";
import { contact, program } from "@/lib/site";

/**
 * Closing invitation after talkspace.com's two pastel choice cards (user, 2026-11-30): a
 * centred heading, then two ways forward side by side, a call with Yetu (the page's one
 * magnetic button) or the program, then the email line. Phones: the cards stack.
 */
export function AboutCta() {
  return (
    <section aria-labelledby="cta-title" className="py-24 md:py-32">
      <Reveal className="shell flex flex-col items-center text-center">
        <h2 id="cta-title" className="h-section">
          <Line>Ready to write</Line>
          <Line>
            your <span className="mark">next chapter?</span>
          </Line>
        </h2>
        <p data-reveal className="lede mt-6 max-w-[34rem] text-slate">
          Chapter five is yours. Tell me where you are, and we will find your next step together.
        </p>

        <div className="mt-14 grid w-full max-w-[64rem] gap-5 text-left md:grid-cols-2">
          <div data-reveal className="flex flex-col items-start rounded-[var(--radius-card)] bg-butter p-8 ring-1 ring-ink/10 md:p-10">
            <h3 className="display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight text-ink">Talk with Yetu</h3>
            <p className="mt-3 mb-8 max-w-[26rem] text-lg text-ink/80">
              A free discovery call: share where you are and leave with a clear next step.
            </p>
            <div className="mt-auto">
              <Magnetic>
                <BookButton />
              </Magnetic>
            </div>
          </div>
          <div data-reveal className="flex flex-col items-start rounded-[var(--radius-card)] bg-ice p-8 md:p-10">
            <h3 className="display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight text-ink">Start the program</h3>
            <p className="mt-3 mb-8 max-w-[26rem] text-lg text-ink/80">
              {program.name}: {program.tagline}
            </p>
            <div className="mt-auto">
              <ProgramButton tone="primary" />
            </div>
          </div>
        </div>

        <p data-reveal className="mt-10 text-slate">
          Prefer to write?{" "}
          <a href={`mailto:${contact.email}`} className="link-draw font-semibold text-tide">
            {contact.email}
          </a>
        </p>
      </Reveal>
    </section>
  );
}
