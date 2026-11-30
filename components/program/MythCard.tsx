"use client";

import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { useState } from "react";
import { Check, Cross } from "@/components/site/Icons";

const FLIP = "motion-safe:[transform:rotateY(180deg)]";

/**
 * One myth that turns over to show the reality behind it. Hover (fine pointers) and keyboard
 * focus turn it; a tap or Enter/Space keeps it turned (`aria-pressed`). Both faces stay in
 * the accessibility tree. Reduced motion: no turn, the reality simply sits under the myth.
 * No 01/02 index numbers (user, 2026-12-01): the myth face carries a small turn-over icon instead.
 */
export function MythCard({ myth, reality }: { myth: string; reality: string }) {
  const [turned, setTurned] = useState(false);
  const face =
    "flex min-h-[17rem] flex-col justify-between gap-10 rounded-[var(--radius-card)] p-8 motion-safe:[grid-area:1/1] motion-safe:[-webkit-backface-visibility:hidden] motion-safe:[backface-visibility:hidden] md:min-h-[19rem] md:p-10";

  return (
    <button
      type="button"
      aria-pressed={turned}
      onClick={() => setTurned((t) => !t)}
      className="group block w-full rounded-[var(--radius-card)] text-left [perspective:1600px]"
    >
      <span
        className={`grid grid-cols-1 gap-3 transition-transform duration-[900ms] ease-[var(--ease-out-soft)] motion-safe:gap-0 motion-safe:[transform-style:preserve-3d] motion-safe:group-hover:[transform:rotateY(180deg)] motion-safe:group-focus-visible:[transform:rotateY(180deg)] ${turned ? FLIP : ""}`}
      >
        <span className={`${face} border border-ink/10 bg-paper text-ink`}>
          <span className="flex items-center justify-between text-sm font-semibold text-slate">
            <span className="inline-flex items-center gap-2">
              <Cross className="text-base" />
              Myth
            </span>
            <ArrowsClockwiseIcon aria-hidden="true" weight="light" className="text-xl text-tide" />
          </span>
          <span className="display block text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.15] font-medium">{myth}</span>
        </span>

        <span className={`${face} bg-tide text-paper ${FLIP}`}>
          <span className="flex items-center justify-between text-sm font-semibold text-aqua">
            <span className="inline-flex items-center gap-2">
              <Check className="text-base" />
              Reality
            </span>
          </span>
          <span className="display block text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.15] font-medium">{reality}</span>
        </span>
      </span>
    </button>
  );
}
