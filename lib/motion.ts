"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

/* One place that registers GSAP plugins and holds the page's Lenis instance, so the
   smooth scroll, scroll scenes and page transition all talk to the same objects. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // The motion layer is alive: tells the CSS failsafe in layout.tsx not to unhide everything.
  document.documentElement.classList.add("motion-ready");
}

gsap.defaults({ ease: "power3.out", duration: 1 });

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** The running Lenis instance, or null (reduced motion, or not mounted yet). */
export function getLenis() {
  return lenis;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Media query every GSAP scene runs under. Reduced motion gets the static layout. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger };
