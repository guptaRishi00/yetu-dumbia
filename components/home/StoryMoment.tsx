import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Line, Reveal } from "@/components/motion/Reveal";
import { ScrollExpand } from "@/components/motion/ScrollExpand";
import { LinkButton } from "@/components/site/Buttons";
import { unsplashPhotos } from "@/lib/site";

/** The one big image moment: a lone tree at sunrise opens to full width under Yetu's own words. */
export function StoryMoment() {
  // Top padding = the visible gap below the card (this pb + PathTeaser pt + ~5px of eyebrow
  // leading), so the band above and the "The program" label below sit equally far from the card
  // (user, 2026-11-30): 125px on phones, 189px from md.
  return (
    <section aria-labelledby="story-title" className="pt-[125px] pb-6 md:pt-[189px] md:pb-10">
      <div className="px-3 md:px-5">
        <ScrollExpand className="on-deep relative overflow-hidden rounded-[var(--radius-media)] text-paper">
          <div className="absolute inset-0">
            <Parallax amount={10}>
              {/* Decorative behind the quote, so alt="" (the quote carries the meaning). */}
              <Image src={unsplashPhotos.sunriseTree.src} alt="" fill sizes="100vw" className="object-cover" />
            </Parallax>
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_71_78/0.35),rgb(0_71_78/0.82))]" />
          {/* Centred on the photo, horizontally and vertically (user, 2026-11-30). */}
          <Reveal className="shell relative flex min-h-[90dvh] flex-col items-center justify-center py-16 text-center md:py-24">
            <h2 id="story-title" className="display max-w-[18ch] text-[clamp(1.9rem,5.6vw,5.25rem)]">
              <Line>&ldquo;They said my accent</Line>
              <Line>was too thick to teach.</Line>
              <Line>
                <span className="mark">I taught anyway.&rdquo;</span>
              </Line>
            </h2>
            <div data-reveal className="mt-10 flex flex-col items-center gap-7">
              <p className="max-w-md text-lg text-foam">
                From arriving as a refugee to coaching hundreds through their own breakthroughs.
              </p>
              <LinkButton href="/about" tone="ghost-light">
                Read Yetu&rsquo;s story
              </LinkButton>
            </div>
          </Reveal>
        </ScrollExpand>
      </div>
    </section>
  );
}
