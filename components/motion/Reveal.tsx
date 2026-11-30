"use client";

import { useEffect, useRef } from "react";
import { CURTAIN_OPEN } from "@/components/motion/PageTransition";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "article" | "ul" | "ol";
  id?: string;
  /** Play on mount (hero) instead of when scrolled into view. Waits for the page curtain. */
  immediate?: boolean;
} & Omit<React.HTMLAttributes<HTMLElement>, "children" | "className" | "id">;

/**
 * Entrance choreography for a block. Inside it:
 *  - `[data-line]` wrappers (with one inner span) rise out of their own mask, line by line;
 *  - `[data-reveal]` elements fade up 40px, in DOM order, 80ms apart.
 * Everything is batched per scroll position, so items that enter together stagger together.
 * The elements start hidden in CSS (globals.css) only when motion is allowed, so reduced
 * motion and no-JS show the final layout. Set up in this component's own effect, after
 * hydration, never on a next/image <img>.
 */
export function Reveal({ children, className, as: Tag = "div", id, immediate = false, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    let cancelWait: (() => void) | undefined;

    mm.add(MOTION_OK, () => {
      const lines = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-line] > span"));
      const items = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-reveal]"));

      if (immediate) {
        const play = () =>
          gsap
            .timeline({ delay: 0.15 })
            .fromTo(lines, { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12 })
            .fromTo(items, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, "-=0.75");
        if (document.documentElement.dataset.transition !== undefined) {
          window.addEventListener(CURTAIN_OPEN, play, { once: true });
          cancelWait = () => window.removeEventListener(CURTAIN_OPEN, play);
        } else {
          play();
        }
        return;
      }

      // Each element plays once. Not via `once: true`: a once-trigger kills itself, and when that
      // happens inside another trigger's refresh (e.g. a pinned section such as Home's Pillars, created
      // while the page is already scrolled past these) GSAP's trigger list shrinks mid-loop and
      // it throws "Cannot read properties of undefined (reading 'end')". So the triggers stay
      // alive (mm.revert() removes them) and a WeakSet skips anything already revealed.
      const done = new WeakSet<Element>();
      const fresh = (batch: Element[]) => batch.filter((el) => !done.has(el) && done.add(el));
      ScrollTrigger.batch(lines, {
        start: "top 90%",
        onEnter: (batch) => {
          const todo = fresh(batch);
          if (todo.length) gsap.fromTo(todo, { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.1 });
        },
      });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        onEnter: (batch) => {
          const todo = fresh(batch);
          if (todo.length) gsap.fromTo(todo, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.05, stagger: 0.08 });
        },
      });
    });

    return () => {
      cancelWait?.();
      mm.revert();
    };
  }, [immediate]);

  return (
    <Tag ref={ref as React.Ref<never>} id={id} className={className} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * One masked line of a heading. Use inside a <Reveal>. The trailing space keeps words apart
 * in the heading's text (search results, screen readers) where two lines meet.
 */
export function Line({ children }: { children: React.ReactNode }) {
  return (
    <span data-line>
      <span>{children}</span>{" "}
    </span>
  );
}
