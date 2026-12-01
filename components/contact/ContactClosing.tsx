import Image from "next/image";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton } from "@/components/site/Buttons";
import { photos, wix } from "@/lib/site";

/** Closing invitation: the still lake drifts behind a deep scrim while the line rises in. */
export function ContactClosing() {
  return (
    <section aria-labelledby="contact-close-title" className="on-deep relative overflow-hidden bg-deep text-paper">
      <div className="absolute inset-0 overflow-hidden">
        <Parallax amount={10}>
          <Image src={wix(photos.lake.id, 2000, 1250)} alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_71_78/0.5),rgb(0_71_78/0.9))]"
      />
      {/* Centred on the photo, horizontally and vertically (user, 2026-12-01), like Home's lake quote. */}
      <Reveal className="shell relative flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center md:py-36">
        <h2 id="contact-close-title" className="display max-w-[16ch] text-[clamp(2.75rem,6vw,5.5rem)]">
          <Line>Ready when</Line>
          <Line>
            <span className="mark">you are.</span>
          </Line>
        </h2>
        <p data-reveal className="lede mt-8 max-w-[32rem] text-foam">
          One free call to talk about where you are and where you want to go. Yetu will tell you honestly whether coaching fits.
        </p>
        <div data-reveal className="mt-10">
          <Magnetic>
            <BookButton tone="cyan" />
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
