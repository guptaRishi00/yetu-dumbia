import { PathSteps } from "@/components/motion/PathSteps";
import { Line, Reveal } from "@/components/motion/Reveal";
import { ProgramButton } from "@/components/site/Buttons";
import { program } from "@/lib/site";

/**
 * The program in one scroll: the heading stays pinned on the left (CSS sticky) while the
 * five steps are walked on the right, the line drawing itself as you go.
 */
export function PathTeaser() {
  return (
    <section aria-labelledby="path-title" className="py-24 md:py-36">
      {/* lg: both columns sized to their content, pushed to equal side insets (gutter + up to 14rem,
          growing with the screen) with the centre gap taking the rest: balanced sides, a wide gap
          (user, 2026-11-30). Content stays left-aligned. */}
      <div className="shell grid gap-16 lg:grid-cols-[auto_auto] lg:justify-between lg:gap-x-24 lg:px-[calc(var(--gutter)+clamp(0px,calc((100vw-1200px)*0.25),14rem))]">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <p data-reveal className="eyebrow text-tide">
              The program
            </p>
            <h2 id="path-title" className="h-section mt-5">
              <Line>{program.name.split(" ").slice(0, 2).join(" ")}</Line>
              <Line>
                <span className="mark">{program.name.split(" ").slice(2).join(" ")}</span>
              </Line>
            </h2>
            <p data-reveal className="lede mt-6 max-w-[28rem] text-slate">
              {program.tagline}
            </p>
            <div data-reveal className="mt-9">
              <ProgramButton tone="primary" />
            </div>
          </div>
        </Reveal>
        <div className="lg:pt-4">
          <PathSteps steps={program.steps} />
        </div>
      </div>
    </section>
  );
}
