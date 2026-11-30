import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { stats } from "@/lib/site";

/** Her own opening paragraph, filled in at reading pace, then the three numbers behind it. Centred (user, 2026-11-30).
    On the butter band, after talkspace.com (user, 2026-11-30); the butter fades in from the hero's
    paper instead of starting on a hard line (user, 2026-12-01). */
export function Intro() {
  return (
    <section className="bg-[linear-gradient(180deg,var(--color-paper)_0%,var(--color-butter)_40%)] py-24 md:py-36">
      <div className="shell">
        <ScrollWords className="display text-[clamp(2rem,4.3vw,4.5rem)] leading-[1.1] font-medium text-balance text-center">
          For over ten years I have partnered with people from every walk of life to help them *break *through and overcome what once held them back.
        </ScrollWords>

        <Reveal as="ul" className="mt-20 grid gap-10 border-t border-ink/10 pt-12 md:mt-28 md:grid-cols-3 md:gap-8">
          {stats.map((s) => (
            <li key={s.label} data-reveal className="text-center">
              <p className="display text-[clamp(4rem,8vw,7rem)] leading-none text-tide">
                <Counter value={s.value} />
                {s.suffix}
              </p>
              <p className="mx-auto mt-4 max-w-[26ch] text-lg text-slate">{s.label}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
