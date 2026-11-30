import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";

/* PLACEHOLDER copy: our summary of how Yetu coaches, drawn from her pillars and story. Confirm with Yetu. */
const principles = [
  {
    title: "The whole person",
    body: "Money, faith, relationships and culture shape each other. I coach all of you, not one corner of your life.",
    tone: "bg-rose",
  },
  {
    title: "Safety first",
    body: "Trauma-informed means we go at your pace. You decide what we look at, and when.",
    tone: "bg-aqua",
  },
  {
    title: "Purpose ahead",
    body: "We name what holds you back so it stops steering, then build toward the problem you were made to solve.",
    tone: "bg-sky",
  },
] as const;

/**
 * Her core belief on the butter band, filled in word by word as it scrolls (the page's one
 * ScrollWords), then how that belief shapes her coaching as three pastel cards, after
 * talkspace.com (user, 2026-11-30).
 */
export function Belief() {
  return (
    // Butter fades in from the page's paper like Home's Intro, and back out at the bottom, where the
    // section also meets paper (user, 2026-12-01: no hard band edges). Top padding trimmed (pt-16 / md:pt-20):
    // with no edge, the story's bottom padding plus a full top padding read as one oversized gap.
    <section
      aria-labelledby="belief-title"
      className="bg-[linear-gradient(180deg,var(--color-paper)_0%,var(--color-butter)_40%,var(--color-butter)_60%,var(--color-paper)_100%)] pt-16 pb-24 md:pt-20 md:pb-32"
    >
      <div className="shell">
        <h2 id="belief-title" className="sr-only">
          What I believe
        </h2>
        <blockquote>
          {/* Wider lines (user, 2026-12-01). text-balance kept every line at a third of the text whatever
              the max-width, so it is text-pretty: lines fill to 33ch, no lone last word. */}
          <ScrollWords className="display mx-auto max-w-[33ch] text-center text-[clamp(2rem,4.4vw,4rem)] leading-[1.1] font-medium text-pretty">
            I believe that every one of us is on this earth to *solve *a *problem. God, and only Him, has *equipped you for exactly what He has planned.
          </ScrollWords>
        </blockquote>

        <Reveal className="mt-20 md:mt-24">
          <h3 data-reveal className="display text-center text-[clamp(1.75rem,2.6vw,2.25rem)] text-tide">
            How I coach
          </h3>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} data-reveal className={`rounded-[var(--radius-card)] p-8 md:p-10 ${p.tone}`}>
                <p className="display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-ink">{p.title}</p>
                <p className="mt-4 text-lg text-ink/80">{p.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
