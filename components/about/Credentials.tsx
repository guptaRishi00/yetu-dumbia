import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Line, Reveal } from "@/components/motion/Reveal";
import { Check } from "@/components/site/Icons";
import { credentials, photos, wix } from "@/lib/site";

type Row = { title: string; note?: string };

/** "Role, Organisation: what it does" becomes a title row with a quieter note under it. */
function splitService(item: string): Row {
  const [title, note] = item.split(": ");
  return { title, note: note ? note.charAt(0).toUpperCase() + note.slice(1) : undefined };
}

const pills = [...credentials.certifications, ...credentials.qualifications];
const service = credentials.service.map(splitService);

/**
 * Credentials after talkspace.com's "Meet the providers" (user, 2026-11-30): heading, her
 * certifications and qualifications as outlined pills, then her community service, on the
 * left; a coaching session photo on the right (her portraits already lead the hero and the story). Phones: the photo follows the text.
 */
export function Credentials() {
  return (
    <section aria-labelledby="credentials-title" className="py-24 md:py-32">
      {/* lg: the photo stretches to the text column, from the eyebrow to the last service line (user, 2026-12-01). */}
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p data-reveal className="eyebrow text-tide">
            Credentials
          </p>
          <h2 id="credentials-title" className="h-section mt-5">
            <Line>The training</Line>
            <Line>
              <span className="mark">behind the work.</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-6 max-w-[34rem] text-slate">
            Certified, qualified and still serving my community beyond the coaching room.
          </p>

          <h3 data-reveal className="mt-10 text-sm font-semibold text-slate">
            Certifications and qualifications
          </h3>
          <ul data-reveal className="mt-4 flex flex-wrap gap-2.5">
            {pills.map((p) => (
              <li key={p} className="rounded-[var(--radius-button)] border border-tide/40 px-4 py-2 text-[0.95rem] font-medium text-tide">
                {p}
              </li>
            ))}
          </ul>

          <h3 data-reveal className="mt-10 text-sm font-semibold text-slate">
            Service
          </h3>
          <ul className="mt-2">
            {service.map((r) => (
              <li key={r.title} data-reveal className="flex gap-4 border-b border-ink/10 py-5">
                <Check className="mt-[0.2em] shrink-0 text-xl text-tide" />
                <div>
                  <p className="text-lg font-semibold">{r.title}</p>
                  {r.note ? <p className="mt-1 text-slate">{r.note}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-mist lg:col-span-5 lg:aspect-auto">
          <Parallax amount={6}>
            <Image
              src={wix(photos.session.id, 1400, 1300)}
              alt={photos.session.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
