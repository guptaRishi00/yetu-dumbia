import Image from "next/image";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton } from "@/components/site/Buttons";
import { testimonials, wix } from "@/lib/site";

/**
 * The page's one marquee: real client words drifting past. Pauses on hover and focus.
 * Photo cards (user, 2026-12-01): the person's photo fills the top of the card and fades, lightly, into
 * a colour taken from the photo itself (t.tint in lib/site.ts) that also holds the quote and name; ink
 * or white text per card for contrast. The photos are the stand-ins from her current site (PLACEHOLDER).
 */
export function Testimonials() {
  const cards = (hidden: boolean) =>
    testimonials.map((t) => (
      <figure
        key={(hidden ? "b-" : "a-") + t.name}
        aria-hidden={hidden || undefined}
        className={`relative isolate flex h-[36rem] w-[min(82vw,26rem)] shrink-0 flex-col justify-end overflow-hidden rounded-[var(--radius-card)] ${
          t.light ? "text-ink ring-1 ring-ink/10 ring-inset" : "text-paper"
        }`}
        style={{ backgroundColor: t.tint }}
      >
        {/* The photo fills the top of the card, so the face stays clear above the quote; only its bottom
            third fades, into the photo's own colour (t.tint), which is also the base under the text.
            Decorative: the name under the quote says who this is. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[56%]">
          <Image
            src={wix(t.image.id, 840, 656, t.image.align)}
            alt=""
            fill
            sizes="(min-width: 768px) 26rem, 82vw"
            className="object-cover"
          />
          <div
            className="absolute -inset-px"
            style={{ backgroundImage: `linear-gradient(to top, ${t.tint} 0%, ${t.tint} 6%, transparent 34%)` }}
          />
        </div>
        <div className="p-8 md:p-10">
          <blockquote className="text-lg leading-relaxed md:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-6">
            <span className="block font-semibold">{t.name}</span>
            <span className={t.light ? "text-ink/90" : "text-paper/90"}>{t.role}</span>
          </figcaption>
        </div>
      </figure>
    ));

  return (
    <section aria-labelledby="words-title" className="overflow-hidden py-24 md:py-32">
      {/* Title on one line with a short description under it; the booking button on the right,
          vertically centred on the title + description (stacks under them on phones). User, 2026-11-30. */}
      <Reveal className="shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
        <div>
          <h2 id="words-title" className="h-section">
            <Line>
              In their <span className="mark">own words.</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-5 max-w-[42rem] text-slate text-pretty">
            What clients, counselors and pastors say after working with Yetu.
          </p>
        </div>
        <div data-reveal className="shrink-0">
          <BookButton />
        </div>
      </Reveal>
      {/* Focusable so keyboard users can pause it too. */}
      <div className="marquee mt-14 md:mt-20" tabIndex={0} role="region" aria-label="Client testimonials">
        <div className="marquee-track flex w-max gap-6 pl-[var(--gutter)]">
          {cards(false)}
          {cards(true)}
        </div>
      </div>
    </section>
  );
}
