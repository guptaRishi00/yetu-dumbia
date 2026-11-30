"use client";

import { useEffect, useRef } from "react";
import { Line, Reveal } from "@/components/motion/Reveal";
import { Cross } from "@/components/site/Icons";
import { gsap, MOTION_OK } from "@/lib/motion";
import { program } from "@/lib/site";

/**
 * "You have already tried…": each row rises in, then the thing you tried is struck through
 * (a line drawn left to right) and the truth behind it fades up underneath. The heading stays
 * put on the left (CSS sticky) while the rows are read. Reduced motion: rows already struck.
 */
export function Tried() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      el.querySelectorAll<HTMLElement>("[data-tried-row]").forEach((row) => {
        const strike = row.querySelector("[data-strike]");
        const truth = row.querySelector("[data-truth]");
        gsap.set(strike, { backgroundSize: "0% 2px" });
        gsap.set(truth, { autoAlpha: 0, y: 18 });
        gsap
          // Plays once, never reverses; not `once: true` (self-killing triggers, see Reveal.tsx).
          .timeline({ scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none none" } })
          .fromTo(row, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9 })
          .to(strike, { backgroundSize: "100% 2px", duration: 0.7, ease: "power2.inOut" }, "-=0.45")
          .to(truth, { autoAlpha: 1, y: 0, duration: 0.8 }, "-=0.2");
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-labelledby="tried-title" className="py-24 md:py-36">
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 id="tried-title" className="h-section">
              <Line>You have already</Line>
              <Line>
                <span className="mark">tried</span> so much.
              </Line>
            </h2>
            <p data-reveal className="lede mt-6 max-w-[28rem] text-slate">
              None of it was wasted. It just was not built to reach the root, so the same weight keeps coming back.
            </p>
          </div>
        </Reveal>

        <ol ref={list} className="border-b border-ink/10 lg:col-span-6 lg:col-start-7">
          {program.pains.map((p) => (
            <li key={p.tried} data-tried-row data-reveal className="border-t border-ink/10 py-8 md:py-10">
              <p className="flex items-start gap-3 text-lg text-slate">
                <Cross className="mt-1 shrink-0 text-xl" />
                <span>
                  <span className="sr-only">Already tried: </span>
                  <s
                    data-strike
                    className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_2px] bg-[position:0_58%] bg-no-repeat no-underline [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
                  >
                    {p.tried}
                  </s>
                </span>
              </p>
              <p data-truth className="display mt-4 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.18] font-medium text-ink">
                {p.truth}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
