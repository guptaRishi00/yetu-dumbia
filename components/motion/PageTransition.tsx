"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/site/Logo";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";

const COVER_S = 0.7;
const REVEAL_S = 0.8;
/** If the new page has not committed by then, lift the curtain anyway. */
const SAFETY_MS = 5000;

/** Fired when the curtain starts lifting, so the new page's entrance plays as it is uncovered. */
export const CURTAIN_OPEN = "curtain:open";

/**
 * Curtain between pages (ported from la-johri-bhai). A click on an internal link to another
 * page is caught in the capture phase, before next/link: a deep-teal panel and then a tide
 * panel carrying the wordmark rise to cover the screen, the router navigates, and once the
 * new pathname commits they carry on upwards to uncover it. While covered,
 * `html[data-transition]` tells entrance animations to wait for CURTAIN_OPEN.
 * Skipped for same-page/#hash links, new-tab/modified clicks, downloads, external links,
 * browser back/forward and reduced motion.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const safety = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = el.querySelectorAll("[data-panel]");
    const mark = el.querySelector("[data-mark]");

    const onClick = (e: MouseEvent) => {
      if (covering.current) {
        e.preventDefault();
        return;
      }
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (prefersReducedMotion()) return;

      e.preventDefault();
      covering.current = true;
      document.documentElement.dataset.transition = "";
      getLenis()?.stop();
      gsap
        .timeline({
          onComplete: () => {
            router.push(url.pathname + url.search + url.hash);
            safety.current = setTimeout(reveal, SAFETY_MS);
          },
        })
        .set(el, { visibility: "visible" })
        .fromTo(panels, { yPercent: 100 }, { yPercent: 0, duration: COVER_S, ease: "power3.inOut", stagger: 0.09 })
        .fromTo(mark, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.25");
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  function reveal() {
    const el = root.current;
    clearTimeout(safety.current);
    if (!el || !covering.current) return;
    const panels = Array.from(el.querySelectorAll("[data-panel]")).reverse();
    gsap
      .timeline({
        onStart: () => {
          delete document.documentElement.dataset.transition;
          window.dispatchEvent(new Event(CURTAIN_OPEN));
          getLenis()?.start();
        },
        onComplete: () => {
          gsap.set(el, { visibility: "hidden" });
          covering.current = false;
        },
      })
      .to(el.querySelector("[data-mark]"), { autoAlpha: 0, y: -18, duration: 0.25, ease: "power2.in" })
      .to(panels, { yPercent: -100, duration: REVEAL_S, ease: "power3.inOut", stagger: 0.09 }, "-=0.05");
  }

  // The new page has committed: lift the curtain.
  useEffect(() => {
    if (covering.current) reveal();
  }, [pathname]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[100]">
      <div data-panel className="absolute inset-0 bg-deep" />
      <div data-panel className="absolute inset-0 flex items-center justify-center bg-tide">
        <span data-mark className="opacity-0">
          <Logo tone="light" className="h-20 md:h-28" />
        </span>
      </div>
    </div>
  );
}
