"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CURTAIN_OPEN } from "@/components/motion/PageTransition";
import { Parallax } from "@/components/motion/Parallax";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton, LinkButton } from "@/components/site/Buttons";
import { gsap, MOTION_OK } from "@/lib/motion";
import { photos, program, wix } from "@/lib/site";

const CLOSED = "inset(100% 0% 0% 0% round 28px)";
const OPEN = "inset(0% 0% 0% 0% round 28px)";

/**
 * Funnel hero: the promise rises line by line while Yetu's portrait opens upwards out of its
 * frame and the "eight weeks" note settles beside it. On scroll the copy lifts away and the
 * portrait drifts down, handing over to the next section. The frame is pre-hidden in CSS
 * (motion allowed, JS running) so it never flashes before the curtain lifts.
 */
export function ProgramHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const frame = el.querySelector("[data-ph-frame]");
    const note = el.querySelector("[data-ph-note]");
    const visual = el.querySelector("[data-ph-visual]");
    const copy = el.querySelector("[data-ph-copy]");
    const mm = gsap.matchMedia();
    let cancelWait: (() => void) | undefined;

    mm.add(MOTION_OK, () => {
      gsap.set(frame, { clipPath: CLOSED });
      gsap.set(note, { autoAlpha: 0, y: 28 });
      const play = () =>
        gsap
          .timeline({ delay: 0.3 })
          .to(frame, { clipPath: OPEN, duration: 1.5, ease: "expo.inOut" })
          .to(note, { autoAlpha: 1, y: 0, duration: 1 }, "-=0.55");
      if (document.documentElement.dataset.transition !== undefined) {
        window.addEventListener(CURTAIN_OPEN, play, { once: true });
        cancelWait = () => window.removeEventListener(CURTAIN_OPEN, play);
      } else {
        play();
      }

      const out = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(copy, { yPercent: -14, autoAlpha: 0.2, ease: "none", scrollTrigger: out });
      gsap.to(visual, { yPercent: 8, ease: "none", scrollTrigger: out });
    });

    return () => {
      cancelWait?.();
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} className="hero-screen relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -left-40 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(186_252_255/0.5),transparent)]"
      />
      {/* Same width as the navbar pill: copy on its left edge, portrait on its right edge (user, 2026-11-30). The portrait is sized by the screen height (hero-frame). */}
      <div className="shell relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,max-content)_auto] lg:justify-between lg:gap-12">
        <Reveal immediate data-ph-copy="">
          <p data-reveal className="eyebrow text-tide">
            {program.name}
          </p>
          <h1 className="display mt-6 text-[clamp(2.75rem,5.8vw,6.25rem)] text-ink">
            <Line>Break the cycle.</Line>
            <Line>Build the life</Line>
            <Line>
              you were <span className="mark whitespace-nowrap">made for.</span>
            </Line>
          </h1>
          <p data-reveal className="lede mt-8 max-w-[34rem] text-slate">
            {program.tagline}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <BookButton />
            <LinkButton href="#check-in">Take the 2-minute check-in</LinkButton>
          </div>
        </Reveal>

        <div data-ph-visual className="relative mx-auto w-full max-w-[30rem] lg:mr-0 lg:w-auto lg:max-w-none">
          <div
            data-ph-frame
            className="hero-frame relative aspect-[4/5] lg:aspect-[7/8] overflow-hidden rounded-[28px] bg-mist shadow-[0_40px_80px_-40px_rgb(6_47_66/0.45)] [html.js:not(.motion-failed)_&]:motion-safe:[clip-path:inset(100%_0%_0%_0%_round_28px)]"
          >
            <Parallax amount={7}>
              <Image
                src={wix(photos.portraitDesk.id, 1100, 1375, "t")}
                alt={photos.portraitDesk.alt}
                fill
                priority
                sizes="(min-width: 1024px) 42rem, 90vw"
                className="object-cover object-top"
              />
            </Parallax>
          </div>

          {/* The program at a glance, pinned to the portrait's corner. */}
          <div
            data-ph-note
            data-reveal
            className="on-deep absolute -bottom-8 -left-3 lg:bottom-8 max-w-[17rem] rounded-[var(--radius-card)] bg-deep p-6 text-paper shadow-xl md:-left-10 md:p-7"
          >
            <p className="display text-[2.25rem] leading-none">
              8 <span className="mark">weeks</span>
            </p>
            <p className="mt-3 text-foam">Five steps, a small group and two 1:1 calls, all online with Yetu.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
