import { Reveal } from "@/components/motion/Reveal";
import { BookButton } from "@/components/site/Buttons";
import { ArrowUpRight } from "@/components/site/Icons";
import { contact } from "@/lib/site";
import { ContactForm } from "./ContactForm";

const LABEL = "block text-sm font-semibold text-slate";
const BIG = "display block text-[clamp(1.375rem,2.3vw,2.125rem)] transition-colors duration-300";

/**
 * Details on the left as big tappable rows (they stagger in and stay in view beside the
 * form on desktop), the form on the right in a mist card. Phones: details first, then form.
 */
export function ContactMain() {
  return (
    <section aria-label="Contact details and form" className="pb-24 md:pb-36">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <h2 className="sr-only">Contact details</h2>
            <ul className="border-b border-ink/10">
              <li data-reveal className="border-t border-ink/10">
                <a href={`mailto:${contact.email}`} className="group flex items-center justify-between gap-6 py-6 md:py-7">
                  <span className="min-w-0">
                    <span className={LABEL}>Email</span>
                    <span className={`${BIG} mt-2 break-words group-hover:text-tide`}>{contact.email}</span>
                  </span>
                  <ArrowUpRight className="arrow-nudge shrink-0 text-2xl text-tide" />
                </a>
              </li>

              <li data-reveal className="border-t border-ink/10 py-4 md:py-5">
                <span className={`${LABEL} pt-2`}>Phone</span>
                <ul className="mt-1">
                  {contact.phones.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} className="group flex min-h-12 items-center justify-between gap-6">
                        <span className={`${BIG} group-hover:text-tide`}>
                          <span className="sr-only">Call </span>
                          {p.label}
                        </span>
                        <ArrowUpRight className="arrow-nudge shrink-0 text-2xl text-tide" />
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

              <li data-reveal className="border-t border-ink/10 py-6 md:py-7">
                <span className={LABEL}>Discovery call</span>
                <p className="mt-2 max-w-[24rem] text-lg text-ink">
                  Free, with no pressure. Share where you are and what you want to change.
                </p>
                <BookButton className="mt-5" />
              </li>

              <li data-reveal className="border-t border-ink/10 py-6 md:py-7">
                <span className={LABEL}>Where</span>
                <p className={`${BIG} mt-2`}>Coaching online, across the United States</p>
              </li>
            </ul>

            <div data-reveal className="mt-10">
              <h3 className={LABEL}>Follow Yetu</h3>
              <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1">
                {contact.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold text-ink transition-colors hover:text-tide"
                    >
                      <span className="link-draw">{s.label}</span>
                      <ArrowUpRight className="arrow-nudge text-tide" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div data-reveal className="rounded-[var(--radius-card)] bg-mist p-6 sm:p-8 md:p-12">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
