import Image from "next/image";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton } from "@/components/site/Buttons";
import { photos, wix } from "@/lib/site";

/** Closing invitation on deep teal: her community line, two photos drifting at different speeds. */
export function Community() {
  return (
    <section aria-labelledby="together-title" className="on-deep overflow-hidden bg-deep py-24 text-paper md:py-36">
      <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="together-title" className="display text-[clamp(2.75rem,6vw,5.5rem)]">
            <Line>We are in</Line>
            <Line>
              this <span className="mark">together.</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-8 max-w-[32rem] text-foam">
            There is power in hearing real stories from people applying the same principles you are. It gives you strength to start, courage to keep going and accountability to finish.
          </p>
          <div data-reveal className="mt-10">
            <Magnetic>
              <BookButton tone="aqua" />
            </Magnetic>
          </div>
        </Reveal>

        {/* Collage takes 7 of 12 columns so it fills its side (no empty middle). User, 2026-11-30. */}
        <div className="relative h-[30rem] sm:h-[36rem] md:h-[40rem] lg:col-span-7 lg:h-[42rem]">
          <div className="absolute top-0 right-0 h-[80%] w-[66%] overflow-hidden rounded-[var(--radius-media)]">
            <Parallax amount={9}>
              <Image src={wix(photos.session.id, 1000, 1200)} alt={photos.session.alt} fill sizes="(min-width: 1024px) 40vw, 66vw" className="object-cover" />
            </Parallax>
          </div>
          {/* The portrait is a cut-out PNG (transparent background): the mist backing makes it a clear
              rounded card instead of melting into the deep band. */}
          <div className="absolute bottom-0 left-0 h-[58%] w-[50%] overflow-hidden rounded-[var(--radius-media)] border-[6px] border-deep bg-mist">
            <Parallax amount={8}>
              <Image src={wix(photos.portraitDesk.id, 800, 900, "t")} alt={photos.portraitDesk.alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover object-top" />
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
