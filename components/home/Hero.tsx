"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CURTAIN_OPEN } from "@/components/motion/PageTransition";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton, ProgramButton } from "@/components/site/Buttons";
import { gsap, MOTION_OK } from "@/lib/motion";
import { studioPhotos } from "@/lib/site";

/**
 * Asymmetric split hero. Entrance: the headline rises line by line while the arched portrait
 * opens upwards and the "coaching online" seal spins in. On scroll the copy lifts away and
 * the portrait sinks and narrows slightly, handing over to the next section.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const frame = el.querySelector("[data-hero-frame]");
    const photo = el.querySelector("[data-hero-photo]");
    const seal = el.querySelector("[data-hero-seal]");
    const copy = el.querySelector("[data-hero-copy]");
    const mm = gsap.matchMedia();
    let cancelWait: (() => void) | undefined;

    mm.add(MOTION_OK, () => {
      gsap.set(frame, { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)" });
      gsap.set(seal, { autoAlpha: 0, scale: 0.6, rotate: -90 });
      const play = () =>
        gsap
          .timeline({ delay: 0.2 })
          .to(frame, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)", duration: 1.5, ease: "expo.inOut" })
          .fromTo(photo, { scale: 1.3 }, { scale: 1.06, duration: 1.8, ease: "expo.out" }, 0.3)
          .to(seal, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.6)" }, 0.9);
      if (document.documentElement.dataset.transition !== undefined) {
        window.addEventListener(CURTAIN_OPEN, play, { once: true });
        cancelWait = () => window.removeEventListener(CURTAIN_OPEN, play);
      } else {
        play();
      }

      // Scroll-out.
      const out = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(copy, { yPercent: -18, autoAlpha: 0.15, ease: "none", scrollTrigger: out });
      gsap.to(frame, { yPercent: 10, scale: 0.94, ease: "none", scrollTrigger: out });
      gsap.to("[data-seal-text]", { rotate: 220, ease: "none", scrollTrigger: { ...out, scrub: 0.5 } });
    });

    return () => {
      cancelWait?.();
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} className="hero-screen relative overflow-hidden">
      {/* Soft cyan glow behind the portrait: brand colour, not decoration for its own sake. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(186_252_255/0.55),transparent)]"
      />
      {/* Same width as the navbar pill: copy on its left edge, portrait on its right edge (user, 2026-11-30). The portrait is sized by the screen height (hero-frame). */}
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,max-content)_auto] lg:justify-between lg:gap-12 xl:gap-16">
        <Reveal immediate data-hero-copy="">
          <p data-reveal className="eyebrow text-tide">
            Holistic, trauma-informed life coach
          </p>
          <h1 className="display mt-6 text-[clamp(2.5rem,calc(5.2vw_-_13px),5.5rem)] text-ink">
            {/* One line from lg up (user, 2026-11-30); phones wrap it naturally. */}
            <Line>
              <span className="lg:whitespace-nowrap">Ambition is the first step</span>
            </Line>
            <Line>
              toward <span className="mark">success.</span>
            </Line>
          </h1>
          <p data-reveal className="lede mt-8 max-w-[38rem] text-slate">
            Coaching for people ready to break through, heal forward and pursue the life they were made for.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <BookButton />
            <ProgramButton />
          </div>
        </Reveal>

        <div className="relative mx-auto w-full max-w-[30rem] lg:mr-0 lg:w-auto lg:max-w-none">
          {/* xl+: a wide arch (5:4) so the photo, not the headline, leads; its top radius is half its
              width (a 999px radius would be scaled down and flatten the bottom corners). */}
          <div
            data-hero-frame
            className="hero-frame relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] lg:aspect-[7/8] xl:aspect-[5/4] xl:rounded-t-[calc(var(--hero-frame-w)/2)] xl:[--frame-ratio:1.25] bg-mist shadow-[0_40px_80px_-40px_rgb(6_47_66/0.45)]"
          >
            {/* Her studio portrait (yetu-2, user 2026-12-03), top-aligned. The entrance zoom grows from the top
                (origin-top): her hair is close to the photo's top edge, and a centred zoom would crop it. */}
            <div data-hero-photo className="absolute inset-0 origin-top">
              <Image
                src={studioPhotos.standing.src}
                alt={studioPhotos.standing.alt}
                fill
                priority
                sizes="(min-width: 1280px) 52rem, (min-width: 1024px) 40vw, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Seal: circular text that turns as you scroll. */}
          <div
            data-hero-seal
            aria-hidden="true"
            className="absolute -bottom-8 -left-6 lg:bottom-8 grid size-32 place-items-center rounded-full bg-deep text-cyan shadow-xl md:-left-12 md:size-40"
          >
            <svg data-seal-text viewBox="0 0 100 100" className="absolute inset-2">
              <defs>
                <path id="seal-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" />
              </defs>
              <text className="fill-current text-[9.5px] font-semibold tracking-[0.2em] uppercase">
                <textPath href="#seal-circle" textLength="236" lengthAdjust="spacing">
                  Now coaching online · Book a call ·
                </textPath>
              </text>
            </svg>
            <span className="display text-2xl text-paper md:text-3xl">Yetu</span>
          </div>
        </div>
      </div>
    </section>
  );
}
