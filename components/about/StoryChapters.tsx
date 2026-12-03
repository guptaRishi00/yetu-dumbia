import Image from "next/image";
import { Line, Reveal } from "@/components/motion/Reveal";
import { story, storyPhotos, studioPhotos } from "@/lib/site";

/**
 * Her story as four chapter cards, after talkspace.com's "How it works" (user, 2026-11-30), with one
 * portrait on the right that stays in view (CSS sticky) while the chapters scroll past. Cards fade up as
 * they enter. Photo cards (user, 2026-12-01): each chapter's photo (`storyPhotos`) fills its card under a
 * fade in the photo's own colour (`tint`, sampled from it) rising from the bottom, where the title and
 * text sit; no numbers or icons. Cards 22rem tall, 28rem on phones where the text wraps.
 * Phones: the portrait sits under the heading, then the cards.
 */
export function StoryChapters() {
  return (
    <section id="story" aria-labelledby="story-title" className="py-24 md:py-32">
      <div className="shell">
        {/* Heading left, description right (user, 2026-12-01): same 7/5 columns and gap as the cards and
            photo below; the description block is pushed to the column's end (left-aligned text, user
            2026-12-01) so its longest line finishes on the photo's right edge, level with the heading's
            last line. */}
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 id="story-title" className="h-section lg:col-span-7">
            <Line>My story,</Line>
            <Line>
              in <span className="mark">four chapters.</span>
            </Line>
          </h2>
          <p data-reveal className="lede max-w-[34rem] text-slate lg:col-span-5 lg:justify-self-end lg:pb-2">
            I did not arrive at coaching from a quiet, easy road. Here is the one I walked.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal as="ol" className="space-y-5 lg:col-span-7">
            {story.map((c, i) => {
              const photo = storyPhotos[i % storyPhotos.length];
              return (
                <li
                  key={c.title}
                  data-reveal
                  style={{ backgroundColor: photo.tint }}
                  className="relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] p-7 text-paper md:min-h-[22rem] md:p-10"
                >
                  {/* Decorative: the chapter title and text carry the story. */}
                  <Image
                    src={`${photo.src}?w=1400&q=75&auto=format&fit=crop`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="-z-20 object-cover"
                  />
                  {/* The fade is the photo's own colour (tint sampled from its bottom edge, lib/site.ts). */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10"
                    style={{
                      backgroundImage: `linear-gradient(to top, ${photo.tint} 0%, ${photo.tint}e6 30%, ${photo.tint}66 62%, ${photo.tint}0d 100%)`,
                    }}
                  />
                  <p className="sr-only">Chapter {i + 1}</p>
                  <h3 className="display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight text-balance">{c.title}</h3>
                  <p className="mt-3 max-w-[38rem] text-lg text-paper/88">{c.body}</p>
                </li>
              );
            })}
          </Reveal>

          <div className="order-first lg:order-none lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-mist lg:sticky lg:top-28 lg:aspect-auto lg:h-[min(80vh,50rem)]">
              {/* Decorative beside the chapters: the text carries the story. Top-aligned and still (no parallax):
                  her hair nearly touches the photo's top edge, so the parallax zoom and drift cut her head off
                  (user, 2026-12-03). */}
              <Image
                src={studioPhotos.standing.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
