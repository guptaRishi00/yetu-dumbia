/**
 * next/image loader (next.config `images.loaderFile`), the same fix as the Softexedge site: no image
 * goes through Vercel's on-demand optimiser, which bills per transformation and on the free plan
 * returns 402 for every new size once the quota runs out, leaving images blank (2026-12-01).
 *
 * - Wix (`static.wixstatic.com`, Yetu's own photos): Wix's CDN resizes. The `w_` / `h_` in the
 *   URL scale down to the requested width (same aspect), never above the size the code asked for.
 * - Unsplash: its own CDN resizes (`w`, `q`, `auto=format`).
 * - Own images (/public) listed in BUILT: WebP sizes committed in `public/_img/<path>.<width>.webp`,
 *   at the smallest width that covers the request. `next dev` serves the original. Any other
 *   /public file is served as it is (still no optimiser); add it to BUILT with its sizes first.
 * - Anything else (SVGs, other hosts): unchanged.
 *
 * Never set `images.unoptimized` instead: phones would download the full-size originals.
 */

// Widths committed in public/_img for each file in BUILT (sharp, WebP q90, never enlarged).
const WIDTHS = [384, 640, 1080];
const BUILT = new Set(["/logo-main.png", "/yetu-1.png", "/yetu-2.png"]);

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.startsWith("/")) {
    // The width in the query keeps next/image from warning that the loader ignores it.
    if (!BUILT.has(src) || process.env.NODE_ENV === "development") return `${src}?w=${width}`;
    const built = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1];
    return `/_img${src}.${built}.webp`;
  }

  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }

  if (url.hostname === "static.wixstatic.com") {
    const match = /\/fill\/w_(\d+),h_(\d+)/.exec(url.pathname);
    if (match) {
      const [w, h] = [Number(match[1]), Number(match[2])];
      const nw = Math.min(width, w);
      const nh = Math.max(1, Math.round((h * nw) / w));
      url.pathname = url.pathname.replace(/\/fill\/w_\d+,h_\d+/, `/fill/w_${nw},h_${nh}`);
    }
    return url.toString();
  }

  if (url.hostname === "images.unsplash.com" || url.hostname === "plus.unsplash.com") {
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    return url.toString();
  }

  return src;
}
