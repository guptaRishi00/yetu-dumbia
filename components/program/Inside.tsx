import { Accordion } from "@/components/program/Accordion";
import { Line, Reveal } from "@/components/motion/Reveal";
import { Check } from "@/components/site/Icons";
import { program } from "@/lib/site";

/** What's inside: the format on the left, the eight weeks as an accordion on the right. */
export function Inside() {
  const weeks = program.modules.map((m) => ({
    id: m.week,
    title: (
      <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
        <span className="shrink-0 text-sm font-semibold text-tide sm:w-20">{m.week}</span>
        <span className="display text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">{m.title}</span>
      </span>
    ),
    content: <p className="max-w-[34rem] text-lg text-slate sm:pl-26">{m.body}</p>,
  }));

  return (
    // No top padding: Framework above sits on the same background, so its bottom padding alone gives the
    // usual one-section gap (stacked paddings left ~288px; user, 2026-12-01).
    <section aria-labelledby="inside-title" className="pb-24 md:pb-36">
      <div className="shell grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        {/* lg: this column stretches to the row (the weeks list sets its height) and the format rows share the
            extra space, so the list's last line sits on the weeks list's last line, open or closed (user, 2026-12-01). */}
        <Reveal className="lg:col-span-5 lg:flex lg:flex-col">
          {/* One line (user, 2026-12-01). */}
          <h2 id="inside-title" className="h-section whitespace-nowrap">
            <Line>
              What is <span className="mark">inside.</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-6 max-w-[28rem] text-slate">
            Eight weeks built around real life: small enough to be known, structured enough to keep you moving.
          </p>
          <ul className="mt-12 border-t border-ink/10 lg:flex lg:flex-1 lg:flex-col">
            {program.format.map((f) => (
              <li key={f.title} data-reveal className="border-b border-ink/10 py-6 lg:flex lg:flex-1 lg:flex-col lg:justify-center">
                <p className="flex items-baseline gap-3 text-lg font-semibold">
                  <Check className="shrink-0 translate-y-0.5 text-tide" />
                  {f.title}
                </p>
                <p className="mt-1 pl-[1.875rem] text-slate">{f.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <h3 data-reveal className="text-sm font-semibold text-slate">
            The eight weeks
          </h3>
          <div data-reveal className="mt-5">
            <Accordion items={weeks} defaultOpen={0} headingLevel="h4" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
