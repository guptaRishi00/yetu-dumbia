"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";

/**
 * Scroll parallax for an image inside a clipped frame (any `overflow-hidden` parent): this
 * `absolute inset-0` layer is scaled up and slides inside the frame as the frame crosses the
 * screen. GSAP moves this div, never the next/image <img>. Off for reduced motion.
 */
export function Parallax({ children, amount = 8 }: { children: React.ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const frame = layer?.parentElement;
    if (!layer || !frame) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        layer,
        { yPercent: -amount, scale: 1 + amount / 45 },
        {
          yPercent: amount,
          scale: 1 + amount / 45,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [amount]);

  return (
    <div ref={ref} className="absolute inset-0">
      {children}
    </div>
  );
}
