import { Magnetic } from "@/components/motion/Magnetic";
import { Line, Reveal } from "@/components/motion/Reveal";
import { OpenPath } from "@/components/program/OpenPath";
import { BookButton } from "@/components/site/Buttons";

/** Closing invitation on deep: the cycle's loop breaks open behind the page's one magnetic CTA. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="on-deep relative overflow-hidden bg-deep py-28 text-paper md:py-44">
      <OpenPath className="pointer-events-none absolute inset-0 size-full text-aqua/35" />
      <Reveal className="shell relative flex flex-col items-center text-center">
        <h2 id="final-title" className="display text-[clamp(2.75rem,7vw,6.5rem)]">
          <Line>Step off the cycle.</Line>
          <Line>
            Start your <span className="mark">path.</span>
          </Line>
        </h2>
        <p data-reveal className="lede mt-8 max-w-[34rem] text-foam">
          The discovery call is free and there is no pressure. You share where you are, Yetu listens, and together you see if the program fits.
        </p>
        <div data-reveal className="mt-11">
          <Magnetic>
            <BookButton tone="aqua" />
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
