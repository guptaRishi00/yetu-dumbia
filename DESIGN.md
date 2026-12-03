# Yetu Dumbia: design rules

Site for Yetu Dumbia (Yetu Coaching Consulting LLC), holistic trauma-informed life coach.
Scope (SoftexEdge proposal, 2026-07-31): Home, About, Funnel (`/program`), Contact.
Sources: her current site yetucoaching.com (copy, photos), colour scheme after talkspace.com, funnel references
attachment.personaldevelopmentschool.com (quiz lead magnet) and fairedigital.store (long-form sales page).

## Read

Personal brand + course funnel for adults working through change (newcomers, faith leaders,
people rebuilding money and relationships). Warm, hopeful, credible. Never cheesy, never clinical.
Dials: variance 7, motion 7, density 3.

## Tokens (`app/globals.css`)

- Palette after talkspace.com (user, 2026-11-30): calm green-teal `tide` #005c65 + pastels.
- Colour roles: `ink` text, `slate` secondary text (on white/tint bands only; `ink/80` on pastel
  cards), `paper` page, `mist` mint-wash band (Program FAQ, Contact FAQ, CheckIn), `butter` butter band (Home Intro, Program Myths),
  `tide` the ONE accent (buttons, links, highlighted words), `deep` dark bands, `deep-raised` raised
  surfaces on deep, `cyan` (the logo colour) highlight on deep, `foam` secondary text on deep, `ice` pale
  logo-cyan fill (#c4f5f8). The mint `aqua` was removed (user, 2026-12-01).
- Pastel cards (Talkspace pattern): `ice` / `butter` / `foam` / `mist` fills, ink text,
  no shadow; rotate tones so neighbours differ (Home Pillars). No pink, purple or blue tones (user,
  2026-12-01): `rose`, `lilac`, `sky`, the peach `blush` and the mint `aqua` were removed. Butter on white needs a hairline ring.
  Never white text on a pastel.
- Photo cards (user, 2026-12-01): Program cycle cards = photo fills the card, the same pale `ice` fade rises under
  the dark label on every card. Home testimonials = the person's photo fills the top 56% (face clear) and
  only its bottom third fades, into a colour sampled from that photo's bottom edge (`tint` in lib/site.ts,
  mid-greys deepened 15%), which is also the base under quote + name; `light` picks ink vs white text, all
  text >= 5.1:1 (measured); cards 36rem tall, near-white tints get a hairline ring. Re-sample tints when a
  photo changes (sharp, average of the crop's bottom 15%).
  Program framework panels = the step's photo (`stepPhotos`, Unsplash free) fills the panel under a deep-teal
  fade rising from the bottom (deep 0%, 92% at 30%, 45% at 62%, ~0 at the top) where title, text and path line
  sit; the sticky stack, scale and dim are unchanged.
- Logo cyan `cyan` #01dee8 (user, 2026-12-01: the logo's main colour) is the tertiary accent, for hover and
  small touches only: every button's rising hover fill (ink text on it 9.1:1, deep 6.3:1), the `link-draw`
  underline (2px), text selection. 1.6:1 on paper, so never text or icons on light backgrounds.
- Light page with deep-teal bands (our house pattern: light/dark bands). Put `on-deep` on every
  deep section: it turns `.mark` and focus rings the logo cyan.
- Type: `display` / `h-section` (Bricolage Grotesque 600, tight), body Figtree. Highlight a word with
  `<span className="mark">`. No serif, no gradient text.
- Radius, squared off (user, 2026-11-30): media and cards 6px (`--radius-media`, `--radius-card`),
  buttons, tags, chips and fields 4px (`--radius-button`, `--radius-field`). Hero photos keep their own
  rounded frames (Home arch, Program 28px); avatars, the hero seal and step dots stay round.
- Layout: `shell` = edge to edge, gutters only (20 / 32 / 48px), no max-width cap, like Softexedge
  and La Johri (user, 2026-11-30: capped widths read as cramped). Text keeps its own max-width, but a
  section's main statement fills the row (no half-empty right side). Sections `py-24 md:py-36`.
- Image heroes use `hero-screen` (full screen on desktop, content centred under the header) and
  `hero-frame` on the photo (width from screen height, so it never runs past the fold). Grid
  `lg:grid-cols-[minmax(0,max-content)_auto] lg:justify-between lg:gap-12`: same width as the navbar
  content, copy on its left edge, photo on its right (user, 2026-11-30). Top padding `--hero-top` =
  clamp(8rem, 22dvh, 12rem); photo `lg:aspect-[7/8]` filling the height left. Badges on the photo
  (Home seal, Program note) sit inside its bottom edge on desktop, never below it (the hero clips).
  Home hero photo: her studio portrait yetu-2 (user, 2026-12-03), top-aligned, entrance zoom from the top (`origin-top`)
  so her hair is never cropped. Home hero from xl: a wide 5:4 arch (`xl:[--frame-ratio:1.25]`, top radius = half its width via
  `--hero-frame-w`) so the photo outweighs the headline; title clamp(2.5rem, calc(5.2vw - 13px), 5.5rem) in two lines (largest that still fits beside the photo at 1280-1920) ("Ambition is the first step" kept on one line from lg), lede 38rem.

## About page (after talkspace.com's homepage, user 2026-11-30)

- Hero: split screen, pale cyan (`bg-ice`) panel with greeting + 3-fact checklist + two CTAs on the left,
  her studio portrait yetu-1 on the right, edge to edge and top-aligned so the whole seated figure shows (user
  2026-12-03; the old Wix cut-out cropped to fill was a huge close-up); no parallax; one screen tall on desktop.
- Story: four chapter photo cards (`storyPhotos`, Unsplash free), 22rem tall (28rem on phones); each fades
  into its own photo's colour (`tint`, sampled like the testimonials; light ones deepened) under a white title +
  88% white text, user 2026-12-01; beside a sticky portrait (Talkspace "How it works"). No scroll-pinned photo stack any more.
- Belief: butter band, ScrollWords quote, "How I coach" as three pastel cards (foam / ice / mist).
- Credentials: Talkspace "Meet the providers": outlined tide tags for certifications and
  qualifications, service rows, coaching-session photo on the right.
- Faith leadership: mint-wash band, photo over an offset ice block, checklist, pastor quote card.
- Closing: centred heading over two pastel choice cards (butter with a hairline ring: discovery call, magnetic; ice: program).
- Photos on desktop are capped by screen height (`lg:h-[min(..vh, ..rem)]`) so none runs past the fold.

## Components

- `components/site/Header.tsx`: a regular full-width navbar fixed to the top (user, 2026-11-30, replaced the
  floating pill). Desktop 96px, 72px after 24px of scroll; phones 80 / 64px. Logo 56px (scales to 0.82),
  links 17px ink with a letter-roll hover (`.nav-roll` in globals.css: letters slide up 18ms apart, a teal
  copy rolls in; reduced motion = colour change), current page teal text in a tinted box (`bg-tide/12`, 4px corners; user 2026-12-01 replaced the underline). Driven by
  `data-scrolled` + CSS transitions, no React state per scroll. Always visible.

- `components/site/Buttons.tsx`: `BookButton` (THE booking CTA, external scheduler, label
  "Book a discovery call" everywhere), `ProgramButton` ("Explore the program"), `LinkButton`.
  Tones: primary, ghost, cyan (on deep; its hover fill is paper), ghost-light (on deep). Don't invent other CTA labels for
  the same intent.
- `components/site/Icons.tsx`: ArrowRight, ArrowUpRight, Plus, Check, Cross, Menu. Icons sit inline
  with text, never inside circles or badges.
- New icons come from `@phosphor-icons/react` (user, 2026-12-01: a package, not hand-written SVG). Import
  per icon from `@phosphor-icons/react/dist/ssr/<Name>` and use the `<Name>Icon` export: the ssr build has
  no React context, so it works in server and client components and only the icons used are bundled.
  Weight "light". Pass `aria-hidden` when text beside it says the same.
- No 01/02-style index numbers anywhere (user, 2026-12-01): use an icon, an image or more content. In use:
  About story chapters (a photo per chapter), Program cycle stages (Anchor,
  Lightning, BatteryLow, CloudRain, ArrowCounterClockwise), Program framework steps (a photo per step, see
  Photo cards; no "Step N of 5", the path line shows position), myth cards (turn hint ArrowsClockwise).
  "Week 1-8" and the quiz's "Question N of 4" are content / progress and stay.
- Images never use Vercel's optimiser (2026-12-01, same fix as Softexedge): `lib/imageLoader.ts` is the
  next/image loader. Wix and Unsplash resize on their own CDNs; local rasters must be in its `BUILT` set with
  WebP sizes committed in `public/_img/<path>.<w>.webp` (384/640/1080; the logo and yetu-1/yetu-2), otherwise they
  are served as is. Never set `images.unoptimized` (phones would get full-size originals).
- Content lives in `lib/site.ts`. Program copy there is PLACEHOLDER until Yetu sends the real course.

## Motion (GSAP + Lenis, `components/motion/`)

Every animation must say something (hierarchy, story, feedback). All of it runs only under
`prefers-reduced-motion: no-preference`; reduced motion gets the finished layout.

- `Reveal` (+ `Line`): wrap a block. `<Line>` = a heading line rising out of its mask; `data-reveal`
  = fade-up item. `immediate` for heroes (waits for the page curtain).
- `ScrollWords`: paragraph that fills word by word (`*word` = accent). Once per page at most.
- `Parallax`: inside an `overflow-hidden` frame, wraps the image.
- `ScrollExpand`: the one big image moment of a page grows from an inset card to full width
  (scrubbed `scale`, composited; no scrubbed clip-path on large surfaces).
- `HorizontalPan`: pinned sideways walk (desktop), swipe row on phones.
- `PathSteps`: vertical steps with a self-drawing line.
- Program `Cycle` (redesigned 2026-12-01, the pinned ring looked empty/half-drawn): heading left + text right,
  five numbered photo step cards in a row (`cyclePhotos` in lib/site.ts, Unsplash free; colour fade rising
  from the bottom under the dark-teal number + label: the same ice fade on every card), then the centred
  verdict (the "Then it begins again" loop row was removed, user 2026-12-01); one scrubbed timeline, no pin,
  finished by the time the cards' bottom reaches 75% of the screen.
- `Counter`, `Magnetic` (one per page, on the closing CTA).
- `PageTransition`: deep + tide curtain between pages. `SmoothScroll`: Lenis.
- GSAP writes inline styles: only set it up in the animated element's own client component effect,
  never target a next/image `<img>` (wrap it), always `gsap.matchMedia()` + `mm.revert()` cleanup.
- When animating something CSS pre-hides with a transform, set `y: 0` explicitly next to `yPercent`.
- Never `once: true` on a ScrollTrigger: a self-killing trigger can shrink GSAP's trigger list during
  another trigger's refresh next to a pin ("Cannot read properties of undefined (reading 'end')",
  2026-11-30). Play-once = `toggleActions: "play none none none"`, or Reveal's WeakSet guard.

## Copy rules

- No em dashes or en dashes anywhere. Plain, warm, confident; Yetu speaks in first person on About.
- Eyebrows (`eyebrow` utility) at most one per three sections. Hero counts.
- Quotes max 3 lines, name + role.
- No invented stats. Real numbers: 10+ years, 100s of clients, up to 30% church growth (testimonial).
