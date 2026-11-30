import Image from "next/image";

/*
 * Her logo (`public/logo-main.png`, 1668x943, transparent; user, 2026-11-30): eagle +
 * "YETU / COACHING | CONSULTING". The artwork sits at x 21..1645, y 75..867 inside a
 * transparent margin, so the frame crops to it and the size you set (a height class) is the
 * size of the mark itself.
 */
const FILE = { w: 1668, h: 943 };
const ART = { x: 21, y: 75, w: 1625, h: 793 };

/**
 * The brand logo. Size it with a height class (`h-10`); the width follows the artwork.
 * `tone="light"` turns it solid white for dark bands, where its navy details would vanish.
 * Decorative (`alt=""`): every link around it carries its own label.
 */
export function Logo({ className = "", tone = "color" }: { className?: string; tone?: "color" | "light" }) {
  return (
    <span className={`relative inline-block aspect-[1625/793] overflow-hidden align-middle ${className}`}>
      <Image
        src="/logo-main.png"
        alt=""
        width={FILE.w}
        height={FILE.h}
        // Shown at most ~240px wide (page curtain), so the browser picks a small file, not the 466 KB original.
        sizes="240px"
        priority
        className={`absolute max-w-none ${tone === "light" ? "brightness-0 invert" : ""}`}
        style={{
          width: `${(FILE.w / ART.w) * 100}%`,
          left: `${(-ART.x / ART.w) * 100}%`,
          top: `${(-ART.y / ART.h) * 100}%`,
        }}
      />
    </span>
  );
}
