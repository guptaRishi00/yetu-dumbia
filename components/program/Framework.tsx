"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Line, Reveal } from "@/components/motion/Reveal";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/motion";
import { program, stepPhotos } from "@/lib/site";

/**
 * The five-step framework as a sticky stack (desktop, motion allowed): every card but the
 * last pins at the top of the screen and the next one slides up over it, while the card
 * underneath shrinks and dims, driven by the incoming card's own scroll position. You feel
 * each step land on the one before. Phones and reduced motion: plain stacked cards.
 * Photo cards (user, 2026-12-01): each step's photo (`stepPhotos`) fills its card under a deep-teal fade
 * that rises from the bottom, where the title, text and path line sit; no step numbers or icons.
 */
export function Framework() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
      const items = Array.from(el.querySelectorAll<HTMLElement>("[data-stack-item]"));
      const last = items[items.length - 1];
      items.forEach((item, i) => {
        const next = items[i + 1];
        if (!next) return;
        ScrollTrigger.create({
          trigger: item,
          start: "top top",
          endTrigger: last,
          end: "top top",
          pin: true,
          pinSpacing: false,
        });
        gsap
          .timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
          .to(item.querySelector("[data-stack-card]"), { scale: 0.9, ease: "none" }, 0)
          .to(item.querySelector("[data-stack-shade]"), { opacity: 0.55, ease: "none" }, 0);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-labelledby="framework-title" className="py-24 md:py-36">
      <Reveal className="shell grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
        <h2 id="framework-title" className="h-section md:col-span-7">
          <Line>Five steps out</Line>
          <Line>
            of the <span className="mark">cycle.</span>
          </Line>
        </h2>
        <p data-reveal className="lede max-w-[28rem] text-slate md:col-span-5 md:justify-self-end">
          {program.name} walks you from survival to purpose, one step at a time, in an order that holds.
        </p>
      </Reveal>

      <ol ref={list} className="mt-14 space-y-4 px-3 md:mt-20 md:space-y-5 md:px-5 lg:motion-safe:space-y-0">
        {program.steps.map((s, i) => (
          <li key={s.title} data-stack-item className="lg:motion-safe:h-[100svh] lg:motion-safe:py-5">
            <div
              data-stack-card
              className="on-deep relative isolate flex min-h-[34rem] flex-col justify-end gap-10 overflow-hidden rounded-[var(--radius-card)] bg-deep p-8 text-paper md:min-h-[42rem] md:p-14 lg:motion-safe:h-full"
            >
              {/* Decorative: the step title and text carry the meaning. */}
              <Image
                src={`${stepPhotos[i % stepPhotos.length]}?w=1800&q=75&auto=format&fit=crop`}
                alt=""
                fill
                sizes="100vw"
                className="-z-20 object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-deep)_0%,rgb(0_71_78/0.92)_30%,rgb(0_71_78/0.45)_62%,rgb(0_71_78/0.05)_100%)]"
              />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
                <h3 className="display text-[clamp(3rem,8vw,7.5rem)] lg:col-span-7">{s.title}</h3>
                <p className="lede max-w-[30rem] text-foam lg:col-span-5 lg:pb-3">{s.body}</p>
              </div>

              {/* Where this step sits on the path. */}
              <p aria-hidden="true" className="flex flex-wrap gap-x-5 gap-y-1 border-t border-white/12 pt-5 text-sm font-semibold">
                {program.steps.map((t) => (
                  <span key={t.title} className={t.title === s.title ? "text-aqua" : "text-foam/70"}>
                    {t.title}
                  </span>
                ))}
              </p>

              <div data-stack-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep opacity-0" />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
