"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";

type Step = { readonly title: string; readonly body: string };

/**
 * A vertical journey: a line draws itself down the list as you scroll, and each step's
 * marker fills and its text comes to full strength as the line reaches it, so the reader
 * feels the path being walked. Reduced motion: the finished path.
 */
export function PathSteps({ steps, tone = "light" }: { steps: readonly Step[]; tone?: "light" | "deep" }) {
  const root = useRef<HTMLOListElement>(null);
  const deep = tone === "deep";

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el.querySelector("[data-path-fill]"),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: true },
        },
      );
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        const dot = step.querySelector("[data-dot]");
        const text = step.querySelector("[data-step-text]");
        gsap
          .timeline({ scrollTrigger: { trigger: step, start: "top 66%", end: "top 40%", scrub: true } })
          .fromTo(dot, { scale: 0.45, backgroundColor: "transparent" }, { scale: 1, backgroundColor: "currentColor" }, 0)
          .fromTo(text, { opacity: 0.3, x: 0 }, { opacity: 1, x: 8 }, 0);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <ol ref={root} className="relative">
      {/* The track and the drawn line. */}
      <span aria-hidden="true" className={`absolute top-3 bottom-3 left-[11px] w-0.5 ${deep ? "bg-white/12" : "bg-ink/10"}`} />
      <span
        aria-hidden="true"
        data-path-fill
        className={`absolute top-3 bottom-3 left-[11px] w-0.5 origin-top ${deep ? "bg-aqua" : "bg-tide"}`}
      />
      {steps.map((s) => (
        <li key={s.title} data-step className="relative grid grid-cols-[24px_1fr] gap-6 pb-14 last:pb-0 md:gap-10 md:pb-20">
          <span
            data-dot
            aria-hidden="true"
            className={`relative mt-2 size-6 rounded-full border-2 ${deep ? "border-aqua bg-aqua text-aqua" : "border-tide bg-tide text-tide"}`}
          />
          <div data-step-text>
            <h3 className="display text-[clamp(2rem,3.6vw,3.25rem)]">{s.title}</h3>
            <p className={`mt-3 max-w-md text-lg ${deep ? "text-foam" : "text-slate"}`}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
