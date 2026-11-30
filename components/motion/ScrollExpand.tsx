"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";

/**
 * A panel that grows from a smaller inset card to its full width as it scrolls in, for the
 * one big image moment of a page. Scrubbed transform only (composited, no repaint of the
 * large surface each frame). Reduced motion: shown at full size.
 */
export function ScrollExpand({
  children,
  className,
  from = 0.86,
}: {
  children: React.ReactNode;
  className?: string;
  /** Starting scale. */
  from?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el,
        { scale: from },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 20%", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [from]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
