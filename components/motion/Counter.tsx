"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";

/**
 * A number that counts up from zero the first time it scrolls into view. The final value is
 * server-rendered, so no-JS, reduced motion and screen readers always get the real number.
 */
export function Counter({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const state = { n: 0 };
      el.textContent = "0";
      gsap.to(state, {
        n: value,
        duration: 2,
        ease: "power2.out",
        // Plays once and never reverses. Not `once: true`: self-killing triggers can crash GSAP's
        // refresh next to a pinned section (see Reveal.tsx).
        scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        onUpdate: () => {
          el.textContent = String(Math.round(state.n));
        },
      });
      return () => {
        el.textContent = String(value);
      };
    });
    return () => mm.revert();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
