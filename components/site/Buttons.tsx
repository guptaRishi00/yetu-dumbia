import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/site/Icons";
import { BOOKING_LABEL, BOOKING_URL, PROGRAM_LABEL } from "@/lib/site";

type Tone = "primary" | "ghost" | "cyan" | "ghost-light";
const tones: Record<Tone, string> = {
  primary: "btn btn-primary",
  ghost: "btn btn-ghost",
  cyan: "btn btn-cyan",
  "ghost-light": "btn btn-ghost-light",
};

/** The one booking CTA (external scheduler). Same label everywhere on the site. */
export function BookButton({ tone = "primary", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${tones[tone]} ${className}`}>
      {BOOKING_LABEL}
      <ArrowUpRight className="arrow-nudge text-lg" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Internal link styled as a button. */
export function LinkButton({
  href,
  children,
  tone = "ghost",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link href={href} className={`${tones[tone]} ${className}`}>
      {children}
      <ArrowRight className="arrow-nudge text-lg" />
    </Link>
  );
}

export function ProgramButton({ tone = "ghost", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <LinkButton href="/program" tone={tone} className={className}>
      {PROGRAM_LABEL}
    </LinkButton>
  );
}
