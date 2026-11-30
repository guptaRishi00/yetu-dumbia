"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";

/**
 * A paragraph whose words fill in one after another as it scrolls up the screen, at
 * reading pace (scrubbed: scrolling back dims them again). Words wrapped in *asterisks*
 * take the accent colour. Reduced motion: plain text at full strength.
 */
export function ScrollWords({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = children.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((raw, i) => {
        const accent = raw.startsWith("*");
        const word = raw.replaceAll("*", "");
        return (
          <Fragment key={i}>
            <span data-word className={accent ? "mark" : undefined}>
              {word}
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
}
