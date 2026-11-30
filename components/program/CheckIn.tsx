import { Quiz } from "@/components/program/Quiz";
import { Line, Reveal } from "@/components/motion/Reveal";
import { Check } from "@/components/site/Icons";
import { quiz } from "@/lib/site";

const benefits = [
  "Find the step of the path to start from",
  "Get one clear next move for this season",
  "Private and free: nothing to sign up for",
];

/** The lead magnet: a four-question check-in that points you to your starting step. */
export function CheckIn() {
  const words = quiz.title.split(" ");
  const lead = words.slice(0, -1).join(" ");
  const last = words[words.length - 1];

  return (
    <section id="check-in" aria-labelledby="check-in-title" className="scroll-mt-24 bg-mist py-24 md:py-36">
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p data-reveal className="eyebrow text-tide">
            Free 2-minute check-in
          </p>
          <h2 id="check-in-title" className="h-section mt-5">
            <Line>{lead}</Line>
            <Line>
              <span className="mark">{last}</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-6 max-w-[28rem] text-slate">
            {quiz.intro} Discover where to begin in a couple of minutes.
          </p>
          <ul className="mt-10 space-y-4">
            {benefits.map((b) => (
              <li key={b} data-reveal className="flex items-baseline gap-3 text-lg">
                <Check className="shrink-0 translate-y-0.5 text-tide" />
                {b}
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-10 border-t border-ink/10 pt-6 text-slate">
            Three possible starting points:{" "}
            <span className="font-semibold text-ink">{quiz.results.map((r) => r.step).join(", ")}</span>.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div data-reveal>
            <Quiz />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
