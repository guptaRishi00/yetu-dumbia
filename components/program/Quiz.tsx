"use client";

import { useEffect, useRef, useState } from "react";
import { BookButton } from "@/components/site/Buttons";
import { ArrowRight } from "@/components/site/Icons";
import { gsap, MOTION_OK, prefersReducedMotion, ScrollTrigger } from "@/lib/motion";
import { program, quiz } from "@/lib/site";

type Result = (typeof quiz.results)[number];

/** Score = sum of chosen option indexes (0..8); result = the last entry whose `min` it reaches. */
function resultFor(answers: readonly number[]): Result {
  const score = answers.slice(0, quiz.questions.length).reduce((sum, a) => sum + a, 0);
  return quiz.results.reduce<Result>((found, r) => (score >= r.min ? r : found), quiz.results[0]);
}

/** Last word of a sentence in the accent colour. */
function markLast(text: string) {
  const at = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, at + 1)}
      <span className="mark">{text.slice(at + 1)}</span>
    </>
  );
}

/**
 * The 2-minute check-in. One question at a time: choosing an answer slides the question out
 * and the next one in from the side you are heading (back slides the other way). Options are
 * plain buttons (the chosen one is `aria-pressed` when you come back to it). After each step
 * focus moves to the new heading; the result is also announced through a polite live region.
 */
export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const direction = useRef(1);
  const interacted = useRef(false);
  const busy = useRef(false);

  const total = quiz.questions.length;
  const done = step >= total;
  const result = resultFor(answers);
  const stepIndex = program.steps.findIndex((s) => s.title === result.step);

  // A new question or the result has rendered: bring it in and move focus to its heading.
  // Opacity only (never visibility), so the focused heading stays focusable while it fades in.
  useEffect(() => {
    const el = panel.current;
    if (!el || !interacted.current) return;
    heading.current?.focus({ preventScroll: true });
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(el, { opacity: 0, x: 40 * direction.current }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" });
      gsap.fromTo(
        el.querySelectorAll("[data-quiz-item]"),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.08, ease: "power2.out" },
      );
    });
    if (step >= total) ScrollTrigger.refresh();
    return () => mm.revert();
  }, [step, total]);

  /** Slide the current panel out, then swap state. Instant for reduced motion. */
  function go(dir: 1 | -1, update: () => void) {
    if (busy.current) return;
    interacted.current = true;
    direction.current = dir;
    const el = panel.current;
    if (!el || prefersReducedMotion()) {
      update();
      return;
    }
    busy.current = true;
    gsap.to(el, {
      opacity: 0,
      x: -28 * dir,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        busy.current = false;
        update();
      },
    });
  }

  function choose(option: number) {
    const next = [...answers];
    next[step] = option;
    go(1, () => {
      setAnswers(next);
      setStep(step + 1);
    });
  }

  const back = () => go(-1, () => setStep((s) => Math.max(0, s - 1)));
  const restart = () =>
    go(-1, () => {
      setAnswers([]);
      setStep(0);
    });

  const q = quiz.questions[Math.min(step, total - 1)];

  return (
    <div className="rounded-[var(--radius-card)] bg-paper p-7 shadow-[0_30px_70px_-40px_rgb(0_71_78/0.45)] sm:p-10 md:min-h-[32rem] md:p-12">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {done ? `Your result: ${result.title}. ${result.body}` : ""}
      </p>

      <div key={step} ref={panel}>
        {!done ? (
          <>
            <div data-quiz-item className="flex min-h-10 items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate">
                Question {step + 1} of {total}
              </p>
              {step > 0 && (
                <button type="button" onClick={back} className="link-draw inline-flex items-center gap-2 py-2 text-sm font-semibold text-tide">
                  <ArrowRight className="rotate-180" />
                  Back
                </button>
              )}
            </div>
            <h3
              ref={heading}
              id="check-in-question"
              tabIndex={-1}
              data-quiz-item
              className="display mt-6 text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] focus:outline-none"
            >
              {q.q}
            </h3>
            <div role="group" aria-labelledby="check-in-question" className="mt-8 grid grid-cols-1 gap-3">
              {q.options.map((option, i) => {
                const chosen = answers[step] === i;
                return (
                  <button
                    key={option}
                    type="button"
                    data-quiz-item
                    aria-pressed={chosen}
                    onClick={() => choose(i)}
                    className={`group flex w-full items-center justify-between gap-4 rounded-[var(--radius-field)] border-[1.5px] px-5 py-4 text-left text-lg transition-colors duration-300 hover:border-tide hover:bg-mist md:px-6 md:py-5 ${chosen ? "border-tide bg-mist" : "border-ink/12"}`}
                  >
                    <span>{option}</span>
                    <ArrowRight className="arrow-nudge shrink-0 text-tide" />
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <p data-quiz-item className="text-sm font-semibold text-slate">
              Your starting point: step {stepIndex + 1} of {program.steps.length}, {result.step}
            </p>
            <h3
              ref={heading}
              tabIndex={-1}
              data-quiz-item
              className="display mt-5 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] focus:outline-none"
            >
              {markLast(result.title)}
            </h3>
            <p data-quiz-item className="lede mt-5 max-w-[32rem] text-slate">
              {result.body}
            </p>
            <ol data-quiz-item aria-label="The five steps" className="mt-7 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
              {program.steps.map((s) => (
                <li
                  key={s.title}
                  aria-current={s.title === result.step ? "step" : undefined}
                  className={s.title === result.step ? "text-tide underline decoration-2 underline-offset-4" : "text-slate"}
                >
                  {s.title}
                </li>
              ))}
            </ol>
            <div data-quiz-item className="mt-9 flex flex-wrap gap-3">
              <BookButton />
              <button type="button" onClick={restart} className="btn btn-ghost">
                Start over
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
