import Image from "next/image";
import { HorizontalPan } from "@/components/motion/HorizontalPan";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton } from "@/components/site/Buttons";
import { pillars, wix } from "@/lib/site";

/* Pastel card fills after talkspace.com (user, 2026-11-30): one per pillar, ink text on each. */
const CARD_TONES = ["bg-ice", "bg-butter", "bg-foam", "bg-mist"] as const;

/* The section intro: the first panel of the pinned row on desktop, above the swipe row on phones. */
function PillarsIntro({ className, titleId }: { className: string; titleId?: string }) {
  return (
    <Reveal className={className}>
      {/* lg: pull the cap height up to the photos' top edge (font ascent above caps is ~0.19em). */}
      <h2 id={titleId} className="h-section lg:-mt-[0.19em]">
        <Line>Four areas.</Line>
        <Line>
          <span className="mark">One</span> whole life.
        </Line>
      </h2>
      <p data-reveal className="lede mt-6 max-w-[28rem] text-foam">
        Real change rarely happens in one corner of life. Yetu coaches the whole person, across the places that shape each other most.
      </p>
      {/* lg: the panel is as tall as the cards, so mt-auto puts the button on their bottom line (user, 2026-11-30). */}
      <div data-reveal className="mt-8 lg:mt-auto">
        <BookButton tone="cyan" />
      </div>
    </Reveal>
  );
}

/**
 * The four coaching pillars, walked through sideways: the section pins and vertical scroll
 * moves the row (desktop). Phones swipe the same row under the intro.
 */
export function Pillars() {
  return (
    <section aria-label="Four coaching areas" className="on-deep bg-deep pt-24 text-paper lg:pt-0">
      <PillarsIntro className="shell lg:hidden" />
      <HorizontalPan trackClassName="items-stretch gap-5 px-[var(--gutter)] pt-12 pb-24 lg:h-[100dvh] lg:items-start lg:gap-10 lg:pt-[17dvh] lg:pb-0">
        {/* Top-aligned with the cards: heading and every card share one top line (user, 2026-11-30).
            The top padding centres the 66dvh-tall row on the screen. */}
        <PillarsIntro className="hidden w-[32rem] shrink-0 flex-col lg:flex lg:h-[66dvh]" />

        {pillars.map((p, i) => (
          <article
            key={p.slug}
            className={`group flex w-[min(80vw,26rem)] shrink-0 snap-start flex-col rounded-[var(--radius-media)] p-3 text-ink lg:h-[66dvh] lg:w-[30rem] ${CARD_TONES[i % CARD_TONES.length]}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] lg:aspect-auto lg:min-h-0 lg:flex-1">
              <div data-pan-zoom className="absolute inset-0">
                <Image
                  src={wix(p.image.id, 900, 1100)}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 1024px) 30rem, 80vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="px-4 pt-6 pb-5 md:px-5">
              <h3 className="display text-[clamp(1.75rem,2.4vw,2.25rem)]">{p.title}</h3>
              <p className="mt-2 max-w-[28rem] text-ink/80">{p.body}</p>
            </div>
          </article>
        ))}
      </HorizontalPan>
    </section>
  );
}
