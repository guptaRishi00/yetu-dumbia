/*
 * Every word and image on the site. Facts about Yetu (story, credentials, contacts,
 * testimonials, photos) come from her current site, yetucoaching.com (read 2026-11-30).
 * Anything marked PLACEHOLDER is written by us and must be confirmed with Yetu before launch.
 */

/** A photo on her Wix media library, cropped by Wix to the size we ask for. */
export function wix(id: string, w: number, h: number, align: "c" | "t" = "c") {
  return `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_${align},q_85,enc_auto/photo.jpg`;
}

export const BOOKING_URL = "https://app.simplymeet.me/yetucoaching";
export const BOOKING_LABEL = "Book a discovery call";
export const PROGRAM_LABEL = "Explore the program";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/program", label: "Program" },
  { href: "/contact", label: "Contact" },
] as const;

export const contact = {
  email: "info@yetucoaching.com",
  phones: [
    { label: "503-877-3402", href: "tel:+15038773402" },
    { label: "503-442-0376", href: "tel:+15034420376" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com/coachyetu/" },
    { label: "Facebook", href: "https://www.facebook.com/pg/Yetu-Dumbia-100335711617898/posts/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yetu-dumbia-53574691" },
    { label: "Twitter", href: "https://twitter.com/coachyetu" },
  ],
} as const;

export const photos = {
  portraitMic: { id: "00af02_c79bd37ee18842358e269429d0247525~mv2.jpg", alt: "Yetu Dumbia smiling at a podcast microphone" },
  portraitSeated: { id: "00af02_dcf7143b656d40958b025295f3aa78e1~mv2.png", alt: "Yetu Dumbia seated, smiling, in a floral blouse" },
  portraitDesk: { id: "00af02_6b736682f00e4066935937aca0373016~mv2.png", alt: "Yetu Dumbia at her desk recording a session" },
  session: { id: "00af02_608bfc3d11e74cc98eb9932e046512a2~mv2.jpg", alt: "A coaching conversation at a table by a city window" },
  lake: { id: "00af02_c97eaf680d7b4a2eaefaeb8a06366e44~mv2.jpg", alt: "A wooden jetty running out into a still lake at dusk" },
} as const;

/**
 * Yetu's studio portraits, added by the user to /public (2026-12-03): used everywhere a photo of her appears
 * except the Program hero, which keeps its Wix portrait (About hero = `seated`, Home hero = `standing`, user 2026-12-03). 640x640, light cream backdrop. Sizes are
 * pre-built in public/_img (lib/imageLoader.ts BUILT).
 */
export const studioPhotos = {
  seated: { src: "/yetu-1.png", alt: "Yetu Dumbia smiling, seated in a red chair" },
  standing: { src: "/yetu-2.png", alt: "Yetu Dumbia smiling, one hand on her hip" },
} as const;

/** Unsplash photos chosen by the user (free licence), by direct URL. */
export const unsplashPhotos = {
  /* Home "They said my accent..." moment (user, 2026-11-30). */
  sunriseTree: {
    src: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=2400&auto=format&fit=crop",
    alt: "A lone tree in a misty field at sunrise",
  },
} as const;

/**
 * One photo per stage of the Program "stuck cycle" cards, in `program.cycle` order (Unsplash, free
 * licence, picked 2026-12-01). Decorative behind each stage's label.
 */
export const cyclePhotos = [
  "https://images.unsplash.com/photo-1646170587936-04f3d59e4d6c", // silhouette at a rainy window, hands on head
  "https://images.unsplash.com/photo-1758773263238-1989d0cc788c", // laptop late at night, city window
  "https://images.unsplash.com/photo-1773091258432-da61c63abe41", // hands over face at a laptop
  "https://images.unsplash.com/photo-1621012430307-b4774b78d3cb", // sitting alone by the water
  "https://images.unsplash.com/photo-1667644892984-05a73668d6d6", // arms raised under a tree, golden light
] as const;

/**
 * One photo per step of the Program framework panels, in `program.steps` order (Unsplash, free licence,
 * picked 2026-12-01). Decorative behind each step's title and text.
 */
export const stepPhotos = [
  "https://images.unsplash.com/photo-1574783797574-e7fc2348caf8", // Ground: meditating in a field at sunset
  "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e", // Name: writing in a journal at a desk
  "https://images.unsplash.com/photo-1585352489367-8ad9a2b1adad", // Reframe: silhouette at a window
  "https://images.unsplash.com/photo-1590682680695-43b964a3ae17", // Rebuild: hands planting a seedling
  "https://images.unsplash.com/photo-1594052009139-363de27181ba", // Rise: arms raised on a mountain at sunrise
] as const;

export const pillars = [
  {
    slug: "cross-culture",
    title: "Cross-Culture Skills",
    body: "Build a life and career in a new culture without losing your own. For newcomers, teams and leaders working across cultures.",
    image: { id: "00af02_6958bbcbb9a44ea39f9b0e4ccbf42b05~mv2.jpg", alt: "Three women working together on laptops in a bright lounge" },
  },
  {
    slug: "money",
    title: "Money",
    body: "Heal your relationship with money. Plan, budget and build the habits that let your finances carry your purpose.",
    image: { id: "00af02_c59af724d2504082895421a2dc2361e4~mv2.jpg", alt: "A finance book beside a laptop and notebook on a desk" },
  },
  {
    slug: "faith",
    title: "Faith",
    body: "Leadership coaching and discipleship training that keeps faith leaders healthy, rested and fruitful in ministry.",
    image: { id: "00af02_b029ebafb7844645870a202016329852~mv2.jpg", alt: "A young boy praying with a small Bible in front of warm lights" },
  },
  {
    slug: "relationship",
    title: "Relationships",
    body: "Clear communication, trust and room for both of you to grow, guided by a certified Prepare-Enrich facilitator.",
    image: { id: "00af02_2b1f30329e24491a893815261ec9d0da~mv2.jpg", alt: "A couple laughing together in an embrace" },
  },
] as const;

export const stats = [
  { value: 10, suffix: "+", label: "years partnering with people from every walk of life" },
  { value: 100, suffix: "s", label: "of individuals and businesses coached through change" },
  { value: 30, suffix: "%", label: "membership and leadership growth at one partner church" },
] as const;

/*
 * `image`: the photo her live site shows beside each quote (Wix media, read 2026-11-30).
 * PLACEHOLDER: these are stock photos, not the clients themselves; swap in real headshots
 * (with each client's consent) when Yetu has them.
 * `tint`: the photo's own colour along the bottom edge of the card's crop (sampled 2026-12-01; the two
 * mid-greys deepened 15% so white text reaches ~6:1), used for the card's fade and base. `light`: dark
 * ink text on it; otherwise white. Re-sample if a photo changes.
 */
export const testimonials = [
  {
    quote: "Yetu was able to help me reflect and be in control of my thoughts and feelings. After meeting with her, I was able to go in the right direction.",
    name: "Rd. W.",
    role: "Patient Specialist",
    image: { id: "nsplsh_3545666d6664784546644d~mv2_d_4568_3045_s_4_2.jpg", align: "c" },
    tint: "#696254", light: false,
  },
  {
    quote: "I really did like her questions and direction of questioning. I was challenged and able to reflect, and got solutions for my problem.",
    name: "Charlton Jordan",
    role: "Outpatient Counselor",
    image: { id: "4be2460f7dc640e5b95496528a1c5da8.jpg", align: "c" },
    tint: "#e5e7eb", light: true,
  },
  {
    quote: "What we learned from the training has impacted our church, families and ministries. Our church saw membership and leadership grow by up to 30 percent.",
    name: "Pastor Ibrahim",
    role: "Pastor, Uganda",
    image: { id: "09954af2478442d8bd57dd01a3f68063.jpg", align: "c" },
    tint: "#b1a69c", light: true,
  },
  {
    quote: "I enjoyed her line of questioning. It caused me to think of action plans for my health, prioritizing myself, and finding more of a life balance.",
    name: "Victoria B.",
    role: "Mental Health Clinician",
    image: { id: "ad12121dbd3a4629bcc04e5bd9df7850.jpg", align: "t" },
    tint: "#6a5f5f", light: false,
  },
  {
    quote: "Her ability to listen and to ask the right questions always creates a safe space that helps me to process what I need to do. She is a true professional.",
    name: "Bernice P.",
    role: "Massage Therapist",
    image: { id: "78f9c5c52a3144bd830f9c5ff38131ad.jpg", align: "t" },
    tint: "#edebf3", light: true,
  },
] as const;

export const credentials = {
  certifications: ["PCC Holistic Life, Career and Executive Coach", "Prepare-Enrich Facilitator", "Life Producer"],
  qualifications: [
    "Diversity and Inclusion Facilitator",
    "Financial Professional and Insurance Broker",
    "Trauma-Informed Facilitator",
  ],
  service: [
    "Board member, The Shadow Project: education equity for children who learn differently",
    "Chair member, Traditional Health Workers Commission: advancing health equity",
  ],
} as const;

/**
 * One photo per About story chapter, in `story` order (Unsplash, free licence, picked 2026-12-01).
 * Decorative behind each chapter's title and text. `tint` = the fade colour, sampled from the photo itself
 * (user, 2026-12-01): sharp average of the bottom 15% of the card's crop (1400x485, centre); the Bible photo's
 * light wood (#a2835f, 3.5:1 with white) deepened 30%. White title / 88% white body >= 5.2:1 on every tint.
 * Re-sample when a photo changes.
 */
export const storyPhotos = [
  { src: "https://images.unsplash.com/photo-1756769851993-a025e82f59b5", tint: "#363223" }, // woman walking toward the sunset in a field
  { src: "https://images.unsplash.com/photo-1692029861107-991b13db6ad0", tint: "#423024" }, // plane wing at dusk through the window
  { src: "https://images.unsplash.com/photo-1612214495858-4f32b96155a7", tint: "#725343" }, // smiling graduate holding her diploma
  { src: "https://images.unsplash.com/photo-1645620549807-0aea79c18482", tint: "#715c43" }, // hands folded in prayer over a Bible
] as const;

/** Her story, in her own words from the About page, told as chapters. */
export const story = [
  {
    title: "A small-town girl with a big dream",
    body: "To help others break through and pursue their God-given destiny. That dream started long before coaching had a name for it.",
  },
  {
    title: "A new life, a new world",
    body: "Almost 20 years ago, half of my family and I came to the United States as refugees. The trauma we carried was only part of it. Everything was new.",
  },
  {
    title: "Honours, and a thick accent",
    body: "I graduated high school with honours and went to Bible college. A professor told me my accent was too thick to teach in America. I became a teacher anyway, accent and all.",
  },
  {
    title: "Everyone is here to solve a problem",
    body: "I watched faith leaders leave ministry over burnout and scandals that could have been avoided. Equipping them, and anyone ready to grow, became my work.",
  },
] as const;

/* ---------------- Program (funnel) ---------------- */
/* PLACEHOLDER: the course name, format, framework and modules below are drafts built on
   Yetu's four pillars. Replace with the real course before launch. No price is shown. */

export const program = {
  name: "The Breakthrough Path",
  tagline: "An 8-week trauma-informed coaching journey for people ready to stop surviving and start building.",
  format: [
    { title: "8 weekly live group sessions", body: "Ninety minutes online with Yetu and a small cohort." },
    { title: "Two 1:1 coaching calls", body: "One at the start to set your goals, one at the end to plan what comes next." },
    { title: "The Breakthrough workbook", body: "Weekly reflections and tools you keep for life." },
    { title: "A community that stays", body: "Walk the path with people who understand, and keep going after week eight." },
  ],
  pains: [
    { tried: "Reading one more self-help book", truth: "Insight helps, but without a safe space to process, the same patterns return." },
    { tried: "Pushing through on willpower", truth: "Burnout is not a character flaw. Willpower runs out when the root is never named." },
    { tried: "Waiting for life to calm down", truth: "There is rarely a quiet season. Growth happens in the middle of real life." },
    { tried: "Carrying it all alone", truth: "Strength grows in community, with people who hold you accountable to the end." },
  ],
  cycle: ["Feel stuck", "Push harder", "Burn out", "Blame yourself", "Start over"],
  myths: [
    { myth: "Coaching is only for people who have it all together.", reality: "Coaching meets you where you are and walks forward with you." },
    { myth: "Talking about the past keeps you stuck in it.", reality: "Trauma-informed coaching names the past so it stops steering the future." },
    { myth: "Money, faith and relationships are separate problems.", reality: "They shape each other. Real change looks at the whole person." },
    { myth: "It is too late to change direction.", reality: "Yetu rebuilt her life in a new country. Your next chapter can start now." },
  ],
  steps: [
    { title: "Ground", body: "Feel safe in your body and your story. We start with what you carry, at your pace." },
    { title: "Name", body: "Name what holds you back: the beliefs, the patterns, the old survival rules." },
    { title: "Reframe", body: "Rewrite the story with the truth about who you are and who you were made to be." },
    { title: "Rebuild", body: "Build new habits across money, relationships and faith, one practical step at a time." },
    { title: "Rise", body: "Step into your purpose with a plan, a community and accountability to keep going." },
  ],
  modules: [
    { week: "Week 1", title: "Your story, safely told", body: "Map where you are and what brought you here." },
    { week: "Week 2", title: "Calm in your body", body: "Trauma-informed tools to calm and ground yourself." },
    { week: "Week 3", title: "Beliefs you inherited", body: "Find the rules you live by and decide which to keep." },
    { week: "Week 4", title: "Across cultures", body: "Belong in a new place without losing yourself." },
    { week: "Week 5", title: "Money and meaning", body: "Heal money stress and build a plan that fits your values." },
    { week: "Week 6", title: "Relationships that hold", body: "Boundaries, communication and repair." },
    { week: "Week 7", title: "Faith and purpose", body: "Reconnect with what you were put here to solve." },
    { week: "Week 8", title: "Your next chapter", body: "A 90-day plan and the community to keep you on it." },
  ],
} as const;

export const quiz = {
  title: "Where are you on your path?",
  intro: "Four quick questions. No email needed.",
  questions: [
    {
      q: "When life gets hard, you usually…",
      options: ["Shut down and wait it out", "Push through and keep busy", "Reach out and talk it through"],
    },
    {
      q: "How does the past show up for you today?",
      options: ["It still decides a lot for me", "I see it, but it still trips me up", "I have made real peace with it"],
    },
    {
      q: "Which area feels heaviest right now?",
      options: ["Money and work", "Relationships and family", "Faith and purpose"],
    },
    {
      q: "What would help most this season?",
      options: ["Feeling safe and steady again", "A clear plan and someone to keep me on it", "A community going the same way"],
    },
  ],
  results: [
    {
      min: 0,
      step: "Ground",
      title: "You are ready to ground",
      body: "You have been carrying a lot. Your first step is safety: a calm place to put things down and look at them, at your pace.",
    },
    {
      min: 3,
      step: "Reframe",
      title: "You are ready to reframe",
      body: "You can see the patterns. Now it is time to rewrite the beliefs behind them and practise new ones with support.",
    },
    {
      min: 6,
      step: "Rise",
      title: "You are ready to rise",
      body: "The foundation is there. What you need is a plan, accountability and people who will walk it with you.",
    },
  ],
} as const;

export const faqs = [
  {
    q: "Is coaching the same as therapy?",
    a: "No. Coaching is trauma-informed but not clinical care, and it does not diagnose or treat any condition. If you need therapy, Yetu will help you find the right support.",
  },
  {
    q: "Can I work with Yetu online?",
    a: "Yes. Yetu coaches online, so you can join from anywhere.",
  },
  {
    q: "How do I know if I am ready?",
    a: "If you are tired of the same cycle and willing to show up for yourself each week, you are ready. The discovery call is free and there is no pressure.",
  },
  {
    q: "What happens on the discovery call?",
    a: "You share where you are and what you want to change. Yetu listens, asks a few questions and tells you honestly whether the program fits.",
  },
] as const;
