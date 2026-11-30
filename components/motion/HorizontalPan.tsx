"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion";

/**
 * Pins its section and turns vertical scroll into a horizontal walk along the track, so a
 * row of panels is read one after another (desktop, motion allowed). Everywhere else the
 * track is a native swipeable scroll-snap row. Children are the panels.
 */
export function HorizontalPan({
  children,
  className = "",
  trackClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  trackClassName?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const v = viewport.current;
    const t = track.current;
    if (!w || !v || !t) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
      gsap.set(v, { overflow: "visible" });
      const distance = () => Math.max(0, t.scrollWidth - v.clientWidth);
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: w,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // Each panel's image eases from slightly zoomed to rest as it reaches the middle.
      t.querySelectorAll<HTMLElement>("[data-pan-zoom]").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: tween,
              start: "left right",
              end: "center center",
              scrub: true,
            },
          },
        );
      });
      return () => gsap.set(v, { clearProps: "overflow" });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <div ref={viewport} className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
        <div ref={track} className={`flex w-max ${trackClassName}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
