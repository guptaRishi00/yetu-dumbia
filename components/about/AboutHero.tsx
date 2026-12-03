import Image from "next/image";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton, LinkButton } from "@/components/site/Buttons";
import { Check } from "@/components/site/Icons";
import { studioPhotos } from "@/lib/site";

/* Three plain facts from her credentials and numbers (lib/site.ts), as Talkspace's hero checklist. */
const facts = [
  "PCC certified holistic life, career and executive coach",
  "Trauma-informed: we go at your pace",
  "10+ years and hundreds of people coached through change",
] as const;

/**
 * About hero after talkspace.com's homepage hero (user, 2026-11-30): a split screen. The left
 * half is a pale cyan panel holding the greeting, a short checklist and the two actions; the right
 * half is her studio portrait (yetu-1, user 2026-12-03), edge to edge. Phones: the panel, then the photo
 * under it. Entrance: heading lines rise, the rest fades up (waits for the page curtain). No parallax.
 */
export function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="grid lg:min-h-[100dvh] lg:grid-cols-2">
      <div className="flex items-center bg-ice px-[var(--gutter)] pt-32 pb-16 lg:pt-28 lg:pr-16 lg:pb-10 xl:pr-24">
        <Reveal immediate>
          <p data-reveal className="eyebrow text-tide">
            About Yetu
          </p>
          {/* One line (user, 2026-11-30); the phrase is ~4.3em wide, so it fits the mint half at every size. */}
          <h1 id="about-title" className="display mt-5 text-[clamp(3.5rem,6.4vw,7rem)] leading-[0.95] whitespace-nowrap text-ink">
            <Line>
              Hi, I&rsquo;m <span className="mark">Yetu.</span>
            </Line>
          </h1>
          <p data-reveal className="lede mt-7 max-w-[32rem] text-ink/80">
            I&rsquo;m a holistic, trauma-informed life coach helping people heal forward and pursue the life God made them for.
          </p>
          <ul data-reveal className="mt-7 space-y-3">
            {facts.map((f) => (
              <li key={f} className="flex gap-3 text-lg text-ink">
                <Check className="mt-[0.2em] shrink-0 text-xl text-tide" />
                {f}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            <BookButton />
            <LinkButton href="#story">Read my story</LinkButton>
          </div>
        </Reveal>
      </div>

      {/* Her studio portrait (yetu-1, user 2026-12-03) fills the half edge to edge. The square photo in a near-square
          half loses only a sliver top and bottom, so the whole seated figure shows (2026-12-01: the old portrait,
          cropped to fill, was a huge close-up). Its studio backdrop shades darker at the top, so it can't be fitted
          inside the half without a visible edge. Top-aligned so her hair clears the 96px navbar. */}
      <div className="relative min-h-[32rem] overflow-hidden bg-mist md:min-h-[40rem] lg:min-h-0">
        <Image
          src={studioPhotos.seated.src}
          alt={studioPhotos.seated.alt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}
