import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { contact, nav } from "@/lib/site";

export function Footer() {
  return (
    // One full screen tall (user, 2026-11-30): links at the top, wordmark + legal bar on the bottom edge.
    <footer className="on-deep relative flex min-h-[100dvh] flex-col overflow-hidden bg-abyss text-paper">
      <div className="shell grid w-full gap-14 pt-20 pb-10 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex" aria-label="Yetu Dumbia, home">
            <Logo tone="light" className="h-16 md:h-20" />
          </Link>
          <p className="mt-5 max-w-sm text-foam">
            Holistic, trauma-informed life coaching. Online, wherever you are.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="text-sm font-semibold text-foam">Pages</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-draw">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold text-foam">Follow</h2>
          <ul className="mt-4 space-y-2.5">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-foam">Reach Yetu</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${contact.email}`} className="link-draw">
                {contact.email}
              </a>
            </li>
            {contact.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="link-draw">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, with clear space above the hairline below it (user, 2026-11-30). */}
      <div aria-hidden="true" className="shell mt-auto w-full select-none pb-[max(1.5rem,2.2vw)]">
        <p className="display text-center text-[18vw] leading-[0.8] whitespace-nowrap text-deep">
          Yetu Dumbia
        </p>
      </div>

      <div className="shell relative flex w-full flex-col gap-2 border-t border-white/10 py-6 text-sm text-foam md:flex-row md:justify-between">
        <p>© 2026 Yetu Coaching Consulting LLC</p>
        <p>Coaching is not therapy and does not diagnose or treat any condition.</p>
      </div>
    </footer>
  );
}
