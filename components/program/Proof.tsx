import Image from "next/image";
import { Line, Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { testimonials, wix } from "@/lib/site";

/**
 * Social proof as an editorial spread (Home has the marquee): one featured quote that fills in
 * word by word at reading pace (the page's one ScrollWords), and two shorter ones beneath. Each name has
 * the person's round portrait before it (user, 2026-12-01), as on About's pastor quote.
 */
export function Proof() {
  const featured = testimonials.find((t) => t.name === "Pastor Ibrahim") ?? testimonials[0];
  const others = testimonials.filter((t) => t.name === "Rd. W." || t.name === "Bernice P.");
  const featuredText = `“${featured.quote}”`.replace("30 percent", "*30 *percent");

  return (
    <section aria-labelledby="proof-title" className="py-24 md:py-36">
      <div className="shell">
        <Reveal>
          <h2 id="proof-title" className="h-section">
            <Line>Real people.</Line>
            <Line>
              Real <span className="mark">change.</span>
            </Line>
          </h2>
        </Reveal>

        <figure className="mt-14 border-t border-ink/10 pt-10 md:mt-20 md:pt-14">
          <blockquote>
            <ScrollWords className="display text-[clamp(1.6rem,3vw,2.75rem)] leading-[1.2] font-medium">{featuredText}</ScrollWords>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <Image
              src={wix(featured.image.id, 112, 112, featured.image.align)}
              alt=""
              width={56}
              height={56}
              className="size-14 shrink-0 rounded-full object-cover"
            />
            <span>
              <span className="block font-semibold">{featured.name}</span>
              <span className="text-slate">{featured.role}</span>
            </span>
          </figcaption>
        </figure>

        <Reveal as="ul" className="mt-16 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          {others.map((t) => (
            <li key={t.name} data-reveal>
              <figure className="flex h-full flex-col justify-between gap-8 rounded-[var(--radius-card)] bg-mist p-8 md:p-10">
                <blockquote className="text-lg leading-relaxed text-ink md:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-4">
                  <Image
                    src={wix(t.image.id, 112, 112, t.image.align)}
                    alt=""
                    width={56}
                    height={56}
                    className="size-14 shrink-0 rounded-full object-cover"
                  />
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="text-slate">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
