"use client";

import { AnchorIcon } from "@phosphor-icons/react/dist/ssr/Anchor";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowCounterClockwise";
import { BatteryLowIcon } from "@phosphor-icons/react/dist/ssr/BatteryLow";
import { CloudRainIcon } from "@phosphor-icons/react/dist/ssr/CloudRain";
import { LightningIcon } from "@phosphor-icons/react/dist/ssr/Lightning";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Line, Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/site/Icons";
import { gsap, MOTION_OK } from "@/lib/motion";
import { cyclePhotos, program } from "@/lib/site";

/* One icon per stage, in `program.cycle` order (user, 2026-12-01: no 01/02 index numbers): stuck,
   pushing harder, burning out, blaming yourself, starting over. */
const stageIcons = [AnchorIcon, LightningIcon, BatteryLowIcon, CloudRainIcon, ArrowCounterClockwiseIcon] as const;

/**
 * The stuck cycle, as five photo step cards (redesign, user 2026-12-01: the ring diagram looked empty and
 * half-drawn while pinned). Heading left, the short explanation right; then the five stages in a
 * row with arrows between them, and the verdict centred underneath.
 * Scroll: the cards light up in order, then the verdict rises (scrubbed, no pin). Reduced motion:
 * the finished layout. Phones: the cards stack and the arrows point down.
 */
export function Cycle() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const flow = el.querySelector("[data-cycle-flow]");
    const steps = el.querySelectorAll("[data-cycle-step]");
    const verdict = el.querySelector("[data-cycle-verdict]");
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      gsap.set(steps, { autoAlpha: 0.2, y: 24 });
      gsap.set(verdict, { autoAlpha: 0, y: 24 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        // Done by the time the cards' bottom reaches 75% of the screen, so the verdict below has
        // risen while the whole section is still in view (phones included, where the cards stack).
        scrollTrigger: { trigger: flow, start: "top 85%", end: "bottom 75%", scrub: 0.6 },
      });
      steps.forEach((step) => tl.to(step, { autoAlpha: 1, y: 0, duration: 1 }));
      tl.to(verdict, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="cycle-title" className="on-deep bg-deep py-24 text-paper md:py-32">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 id="cycle-title" className="h-section lg:col-span-7">
            <Line>The cycle that</Line>
            <Line>
              keeps you <span className="mark">stuck.</span>
            </Line>
          </h2>
          <p data-reveal className="lede max-w-[34rem] text-foam lg:col-span-5 lg:justify-self-end lg:pb-2">
            It usually starts small. You feel stuck, so you push harder. You burn out, blame yourself and start over. Then it begins again.
          </p>
        </Reveal>

        <div data-cycle-flow className="mt-14 md:mt-20">
          <ol aria-label="The stuck cycle, in order" className="grid gap-3 lg:grid-cols-5 lg:gap-4">
            {program.cycle.map((label, i) => {
              const last = i === program.cycle.length - 1;
              const StageIcon = stageIcons[i % stageIcons.length];
              // Photo card (user, 2026-12-01): the photo fills the card and the same mint fade rises from
              // the bottom of every card (user, 2026-12-01) under the dark-teal icon, label and arrow.
              return (
                <li
                  key={label}
                  data-cycle-step
                  className="relative isolate flex h-[18rem] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] text-deep lg:h-[26rem]"
                >
                  <Image src={`${cyclePhotos[i]}?w=900&q=75&auto=format&fit=crop`} alt="" fill sizes="(min-width: 1024px) 20vw, 100vw" className="-z-20 object-cover" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-aqua)_0%,rgb(157_234_178/0.92)_30%,rgb(157_234_178/0)_72%)]"
                  />
                  <div className="flex items-end justify-between gap-4 p-6 md:p-7">
                    <div>
                      <StageIcon aria-hidden="true" weight="light" className="text-3xl text-deep" />
                      <p className="display mt-2 text-[clamp(1.75rem,2.3vw,2.5rem)] leading-[1.05]">{label}</p>
                    </div>
                    {last ? (
                      <span className="sr-only">then back to the start</span>
                    ) : (
                      <ArrowRight className="mb-1 shrink-0 rotate-90 text-2xl text-deep lg:rotate-0" />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* The verdict, centred under the cards (the curved arrows around it were removed, user 2026-12-01). */}
        <div data-cycle-verdict className="mx-auto mt-16 w-fit text-[clamp(2rem,4vw,3.5rem)] md:mt-24">
          <p className="display max-w-[22ch] text-center leading-[1.08] text-balance md:max-w-none md:whitespace-nowrap">
            <span className="md:block">Without a clear path,</span>{" "}
            <span className="md:block">
              this cycle <span className="mark">repeats.</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
