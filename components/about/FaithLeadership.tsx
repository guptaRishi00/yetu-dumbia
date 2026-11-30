import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Line, Reveal } from "@/components/motion/Reveal";
import { BookButton } from "@/components/site/Buttons";
import { Check } from "@/components/site/Icons";
import { pillars, testimonials, wix } from "@/lib/site";

const faith = pillars.find((p) => p.slug === "faith") ?? pillars[0];
const pastor = testimonials.find((t) => t.name === "Pastor Ibrahim") ?? testimonials[0];

/* PLACEHOLDER wording, built on her Faith pillar and story. Confirm the offer with Yetu. */
const offers = ["Leadership coaching for pastors and ministry leaders", "Evangelism and discipleship training for churches"] as const;

/**
 * Evangelism and faith leadership after talkspace.com's "What's included" (user, 2026-11-30):
 * a mint-wash band, the photo on the left over an offset mint block, the calling, a checklist,
 * the pastor's words and an invitation on the right. Phones: photo on top.
 */
export function FaithLeadership() {
  return (
    // Mint wash fades in from the page's paper and back out, like the belief band (user, 2026-12-01).
    <section
      aria-labelledby="faith-title"
      className="bg-[linear-gradient(180deg,var(--color-paper)_0%,var(--color-mist)_40%,var(--color-mist)_60%,var(--color-paper)_100%)] py-24 md:py-32"
    >
      {/* lg: photo + mint block stretch to the text column: photo top on the heading's top, block bottom on
          the button row's bottom (user, 2026-12-01). */}
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-16">
        <div className="relative pr-5 pb-5 md:pr-8 md:pb-8 lg:col-span-5 lg:flex lg:flex-col">
          <div aria-hidden="true" className="absolute inset-0 top-5 left-5 rounded-[var(--radius-media)] bg-aqua md:top-8 md:left-8" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] lg:aspect-auto lg:flex-1">
            <Parallax amount={8}>
              <Image
                src={wix(faith.image.id, 1100, 1000)}
                alt={faith.image.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </div>

        <Reveal className="lg:col-span-7">
          <h2 id="faith-title" className="h-section">
            <Line>Evangelism and</Line>
            <Line>
              <span className="mark">faith leadership.</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-6 max-w-[36rem] text-slate">
            My calling is to equip faith leaders and the saints for the work of ministry: leaders who stay healthy, rested and fruitful, and churches that grow.
          </p>
          <ul data-reveal className="mt-8 space-y-3">
            {offers.map((o) => (
              <li key={o} className="flex gap-3 text-lg">
                <Check className="mt-[0.2em] shrink-0 text-xl text-tide" />
                {o}
              </li>
            ))}
          </ul>
          <figure data-reveal className="mt-10 rounded-[var(--radius-card)] bg-paper p-7 md:p-8">
            <blockquote className="text-lg text-ink md:text-xl">
              &ldquo;Our church saw membership and leadership grow by up to 30 percent.&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3 text-slate">
              <Image
                src={wix(pastor.image.id, 96, 96, pastor.image.align)}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-full object-cover"
              />
              <span>
                <span className="block font-semibold text-ink">{pastor.name}</span>
                {pastor.role}
              </span>
            </figcaption>
          </figure>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BookButton />
            <p className="max-w-[16rem] text-slate">Lead a church or ministry? Let&rsquo;s talk about your team.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
