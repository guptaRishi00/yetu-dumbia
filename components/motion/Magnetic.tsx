"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion";

/**
 * Pulls its child a little toward the cursor while hovered, and springs back on leave.
 * Fine pointers only, never for reduced motion. Uses gsap.quickTo, so no React re-renders.
 */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      // Measure the resting centre once per hover, never while the element is moving.
      let cx = 0;
      let cy = 0;
      const enter = () => {
        const r = el.getBoundingClientRect();
        const t = gsap.getProperty(el, "x") as number;
        const u = gsap.getProperty(el, "y") as number;
        cx = r.left - t + r.width / 2;
        cy = r.top - u + r.height / 2;
      };
      const move = (e: PointerEvent) => {
        x((e.clientX - cx) * strength);
        y((e.clientY - cy) * strength);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  }, [strength]);

  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  );
}
