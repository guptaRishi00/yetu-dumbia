"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";

/**
 * Decorative line for the closing band: it starts as the loop from the stuck cycle, then
 * breaks out of it and runs off towards the top right. Drawn as the band scrolls in
 * (stroke-dashoffset, scrubbed). Reduced motion: the finished line.
 */
export function OpenPath({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el.querySelector("[data-open-path]"),
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "center 45%", scrub: 0.6 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <path
        data-open-path
        d="M-40 470C120 470 210 400 250 320C300 210 230 120 150 150C60 185 90 330 220 360C420 405 560 300 720 220C880 140 1020 90 1260 40"
        pathLength={1}
        strokeDasharray="1"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}
