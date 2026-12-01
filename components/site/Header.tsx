"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Cross, Menu } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";
import { BookButton } from "@/components/site/Buttons";
import { contact, nav } from "@/lib/site";
import { getLenis, gsap, MOTION_OK } from "@/lib/motion";

/**
 * A regular full-width navbar fixed to the top (user, 2026-11-30: replaces the floating pill).
 * It stays in view and shrinks once you scroll: 80px to 64px, the logo a touch smaller, the bar
 * more opaque with a hairline and soft shadow. Phones get a full-screen menu whose links rise
 * in one after another.
 */
export function Header() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  // The menu remembers the page it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null);

  // Shrink once the page has scrolled a little. The flag lives on the element (data-scrolled), so
  // scrolling never re-renders React; CSS does the transition (instant under reduced motion).
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const update = () => {
      const scrolled = window.scrollY > 24;
      if ((el.dataset.scrolled === "true") !== scrolled) el.dataset.scrolled = String(scrolled);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Menu open: stop page scroll, stagger the links in, Escape closes, focus returns to the toggle.
  useEffect(() => {
    const el = panel.current;
    if (!el || !open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    // Keep keyboard and screen-reader focus in the menu + header: the page behind goes inert.
    const behind = [document.getElementById("main"), document.querySelector("body > footer")].filter(
      (n): n is HTMLElement => n instanceof HTMLElement,
    );
    behind.forEach((n) => (n.inert = true));
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" });
      gsap.fromTo(
        el.querySelectorAll("[data-menu-item]"),
        { yPercent: 120 },
        { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.07, delay: 0.25 },
      );
    });
    el.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    const toggleEl = toggle.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      behind.forEach((n) => (n.inert = false));
      lenis?.start();
      mm.revert();
      toggleEl?.focus();
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        ref={bar}
        data-scrolled="false"
        className="group fixed inset-x-0 top-0 z-50 border-b border-transparent bg-paper/75 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 data-[scrolled=true]:border-ink/8 data-[scrolled=true]:bg-paper/95 data-[scrolled=true]:shadow-[0_10px_30px_-22px_rgb(0_71_78/0.45)] motion-reduce:transition-none"
      >
        <div className="shell">
          {/* Desktop 96px at the top, 72px once scrolled (user, 2026-12-01: the 80px bar read as small);
              phones keep 80 / 64px so the hero copy has room. */}
          <div className="flex h-20 items-center justify-between gap-4 transition-[height] duration-300 ease-[var(--ease-out-soft)] group-data-[scrolled=true]:h-16 motion-reduce:transition-none lg:h-24 lg:group-data-[scrolled=true]:h-[4.5rem]">
            <Link href="/" className="flex items-center" aria-label="Yetu Dumbia, home">
              <Logo className="h-11 origin-left transition-transform duration-300 ease-[var(--ease-out-soft)] group-data-[scrolled=true]:scale-[0.82] motion-reduce:transition-none md:h-14" />
            </Link>
            {/* Current page = a tinted box, not an underline (user, 2026-12-01). Tide at 12%, not `mist`: the
                header over About's mint hero is nearly mist itself. Every link carries the box's padding so
                nothing shifts; gap-3 + 2 x 16px keeps the 44px between labels. */}
            <nav aria-label="Main" className="hidden items-center gap-3 lg:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="rounded-[var(--radius-button)] px-4 py-2 text-[1.0625rem] font-medium text-ink transition-colors duration-300 aria-[current=page]:bg-tide/12 aria-[current=page]:text-tide motion-reduce:transition-none"
                >
                  {/* Letter roll on hover (globals.css .nav-roll); screen readers get the plain label. */}
                  <span className="nav-roll" aria-hidden="true">
                    {Array.from(item.label).map((ch, i) => (
                      <span key={i} style={{ "--i": i } as React.CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </span>
                  <span className="sr-only">{item.label}</span>
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <BookButton className="hidden sm:inline-flex" />
              <button
                ref={toggle}
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid size-11 place-items-center rounded-[var(--radius-button)] bg-ink text-2xl text-paper lg:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                {open ? <Cross /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-label="Menu"
          className="on-deep fixed inset-0 z-40 flex flex-col justify-between bg-deep px-[var(--gutter)] pt-28 pb-10 text-paper lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href} className="overflow-hidden">
                  <Link
                    data-menu-item
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="display block py-1 text-[clamp(2.75rem,12vw,4.5rem)] aria-[current=page]:text-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-6">
            <BookButton tone="cyan" className="w-full sm:w-auto" />
            <p className="text-foam">
              <a className="link-draw" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
