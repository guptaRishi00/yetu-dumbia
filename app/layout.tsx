import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import "./globals.css";

/* Headings: Bricolage Grotesque (warm, slightly quirky grotesque with optical sizes). Text: Figtree. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Yetu Dumbia | Holistic Trauma-Informed Life Coach", template: "%s | Yetu Dumbia" },
  description:
    "Holistic, trauma-informed life coaching with Yetu Dumbia, PCC. Cross-culture skills, money, faith and relationships. Online coaching across the United States.",
};

export const viewport: Viewport = {
  themeColor: "#fbfcfc",
};

/*
 * Runs before first paint: `js` lets CSS hide elements that GSAP will reveal. If the motion
 * layer has not started within 4s (script error, blocked bundle), `motion-failed` shows
 * everything again so no content stays invisible.
 */
const bootScript = `document.documentElement.classList.add("js");setTimeout(function(){var d=document.documentElement;if(!d.classList.contains("motion-ready"))d.classList.add("motion-failed")},4000);`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      {/* Browser extensions add attributes to <body> before React hydrates. */}
      <body className="min-h-dvh" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[200] rounded-[var(--radius-button)] bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="grain" aria-hidden="true" />
        <SmoothScroll />
        <PageTransition />
      </body>
    </html>
  );
}
