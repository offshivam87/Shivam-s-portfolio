/**
 * ALL site content lives here. Edit this file, not the components.
 * The page, JSON-LD, /llms.txt, /llms-full.txt and /index.md are all generated from it.
 *
 * Anything marked TODO is missing or needs your confirmation. Search for "TODO" to find them.
 */

export const site = {
  // TODO: set your real domain (also set NEXT_PUBLIC_SITE_URL on Vercel).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shivam-mishra.vercel.app",
  title: "Shivam Mishra — Full-Stack Developer, Video Editor & Motion Designer",
  shortTitle: "Shivam Mishra",
  description:
    "Shivam Mishra is a video editor, motion designer and MERN / Next.js full-stack developer from Gorakhpur, India. 2.5+ years of editing, 5 live client websites, founder of VzualVibe.",
  keywords: [
    "Shivam Mishra",
    "video editor",
    "motion designer",
    "full-stack developer",
    "MERN developer",
    "Next.js developer",
    "Gorakhpur",
    "VzualVibe",
    "reels editor",
    "portfolio",
  ],
  locale: "en_IN",
};

export const person = {
  firstName: "Shivam",
  lastName: "Mishra",
  name: "Shivam Mishra",
  roles: ["Video Editor", "Motion Designer", "Full-Stack Developer"],
  location: "Gorakhpur, Uttar Pradesh, India",
  locationShort: "Gorakhpur, IN",
  coordinates: "26.76°N 83.37°E",
  tagline: "I cut stories. Then I code them.",
  // One plain sentence: what I do, for people and for crawlers.
  summary:
    "Video editor and motion designer first, MERN + Next.js developer on top. I edit reels and YouTube videos for creators and brands, and I build the websites they live on.",
  email: "shivam.mishra.dev7@gmail.com",
  status: "Not job hunting. This site is for meeting good people.",
};

export const socials = [
  { label: "Instagram", handle: "@off.__shivam", href: "https://www.instagram.com/off.__shivam/" },
  { label: "LinkedIn", handle: "in/shivamdotio", href: "https://www.linkedin.com/in/shivamdotio/" },
  { label: "GitHub", handle: "offshivam87", href: "https://github.com/offshivam87" },
  // TODO: add YouTube, Upwork and the VzualVibe Instagram when you have the links.
] as const;

/** Reel list. `timecode` is the label shown on the playhead; ids are anchor links. */
export const reels = [
  { id: "rendering", no: "00", name: "Rendering", timecode: "00:00:00:00" },
  { id: "cold-open", no: "01", name: "Cold open", timecode: "00:00:05:00" },
  { id: "origin", no: "02", name: "Origin", timecode: "00:00:20:00" },
  { id: "craft", no: "03", name: "The craft", timecode: "00:00:45:00" },
  { id: "work", no: "04", name: "Work", timecode: "00:01:10:00" },
  { id: "code", no: "05", name: "The code", timecode: "00:02:00:00" },
  { id: "vzualvibe", no: "06", name: "VzualVibe", timecode: "00:02:30:00" },
  { id: "process", no: "07", name: "Process", timecode: "00:02:50:00" },
  { id: "bts", no: "08", name: "Behind the scenes", timecode: "00:03:10:00" },
  { id: "journey", no: "09", name: "Still rendering", timecode: "00:03:30:00" },
  { id: "contact", no: "10", name: "End credits", timecode: "00:03:50:00" },
] as const;

export type ReelId = (typeof reels)[number]["id"];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#origin" },
  { label: "VzualVibe", href: "#vzualvibe" },
  { label: "Contact", href: "#contact" },
] as const;

/* ------------------------------------------------------------------ PHOTOS */

export const photos = {
  // Ranked best → used. See README "Photo choices".
  hero: {
    src: "/images/hero-portrait.jpg",
    width: 1200,
    height: 1600,
    alt: "Shivam Mishra, video editor and full-stack developer, in a white shirt, side-lit by window light",
    position: "58% 28%",
  },
  /** the same photo with the background removed, for the white hero */
  cutout: {
    src: "/images/hero-portrait-sticker.png",
    width: 1203,
    height: 887,
    alt: "Shivam Mishra, video editor and web developer, in a navy striped shirt, looking at the camera",
  },
  origin: {
    src: "/images/gorakhpur.jpg",
    width: 960,
    height: 1280,
    alt: "Shivam Mishra standing at a yellow railing by the lake in Gorakhpur at golden hour",
    position: "50% 25%",
  },
  credits: {
    src: "/images/profile-lake.jpg",
    width: 960,
    height: 1280,
    alt: "Shivam Mishra in profile, looking out over the water",
    position: "45% 30%",
  },
  journey: {
    src: "/images/temple.jpg",
    width: 1080,
    height: 1515,
    alt: "Shivam Mishra leaning on a ledge in front of a pink heritage building",
    position: "55% 40%",
  },
} as const;

/* ------------------------------------------------------------------ ORIGIN */

export const origin = {
  eyebrow: "02 / ORIGIN",
  // TODO: rewrite these three lines with your real story, one idea per line.
  lines: ["Gorakhpur.", "A timeline.", "Then a code editor."],
  body:
    "I started on the timeline: cutting reels, YouTube videos and ads for creators and agencies across India and abroad. Somewhere along the way I wanted the work to live somewhere better than a feed, so I learned to build the web around it. Now I do both, from Gorakhpur, fully online.",
  marquee: [
    { text: "EDITOR", style: "solid" },
    { text: "motion", style: "italic" },
    { text: "DEVELOPER", style: "outline" },
    { text: "Gorakhpur", style: "italic" },
  ],
} as const;

/* ------------------------------------------------------------------ CRAFT */

export const craft = {
  eyebrow: "03 / THE CRAFT",
  title: ["Every frame,", "on purpose."],
  clips: [
    { label: "Cutting", track: "V1" },
    { label: "Pacing & hooks", track: "V1" },
    { label: "Captions", track: "V2" },
    { label: "Motion graphics", track: "V2" },
    { label: "Color", track: "V1" },
    { label: "Sound design", track: "A1" },
  ],
  stats: [
    { value: 2.5, suffix: "+", label: "Years editing", decimals: 1 },
    { value: null, display: "100s", label: "Videos edited" },
    { value: 5, suffix: "", label: "Live websites", decimals: 0 },
    { value: 21, suffix: "", label: "Public repos", decimals: 0 },
  ],
  tools: {
    // TODO: confirm your editing tools.
    edit: ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Photoshop"],
  },
  skills: [
    "Short-form (Reels / Shorts)",
    "Long-form YouTube",
    "Ads & brand videos",
    "Motion graphics",
    "Kinetic typography",
    "Caption styling",
    "Sound design & SFX",
    "Color correction",
    "Pacing & hook writing",
    "Script & ideation support",
  ],
} as const;

/* ------------------------------------------------------------------ WORK */

export type WorkCategory = "edits" | "motion";
export type Aspect = "9/16" | "1/1" | "16/9";

export type WorkItem = {
  slug: string;
  title: string;
  category: WorkCategory;
  aspect: Aspect;
  role: string;
  client: string;
  platform: string;
  year: string;
  metric?: string;
  poster: string;
  preview: string;
  video: string;
  brief: string;
  did: string;
  result: string;
};

const w = (slug: string) => ({
  poster: `/work/${slug}.jpg`,
  preview: `/work/${slug}-preview.mp4`,
  video: `/work/${slug}.mp4`,
});

/**
 * Video work. Clips are compressed copies of the reels in E:\references.
 * TODO for every item: client name (or "Personal"), year, the exact role, and the Instagram/YouTube link.
 * When you have public links you can swap `video` for an embed URL.
 */
export const work: WorkItem[] = [
  {
    slug: "educational-purposes",
    title: "Educational Purposes Only",
    category: "edits",
    aspect: "1/1",
    role: "Edit · Captions",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    metric: "1.7M views", // TODO: confirm (taken from your file name)
    ...w("educational-purposes"),
    brief: "A talking-head reel that had to hook in the first second.",
    did: "Cut for pace, punch-in zooms and bold caption styling.",
    result: "1.7M views.", // TODO: confirm
  },
  {
    slug: "ai-copycats",
    title: "Set a Trap for AI Copycats",
    category: "motion",
    aspect: "9/16",
    role: "Edit · Motion graphics",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("ai-copycats"),
    brief: "Explain a technical idea to a non-technical feed.",
    did: "Screen-recording breakdowns with framed UI callouts and kinetic captions.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "iphone-18-pro",
    title: "iPhone 18 Pro",
    category: "motion",
    aspect: "16/9",
    role: "Motion design",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("iphone-18-pro"),
    brief: "A product moment built from type and motion.",
    did: "Kinetic typography and product motion.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "claude-code-repos",
    title: "5 Claude Code Repos",
    category: "edits",
    aspect: "9/16",
    role: "Edit · Graphics",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("claude-code-repos"),
    brief: "A countdown list reel for a tech creator.",
    did: "Ranked list graphics, split-screen talking head and captions.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "treasure-chest",
    title: "Treasure in the Clouds",
    category: "motion",
    aspect: "16/9",
    role: "Motion design",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("treasure-chest"),
    brief: "A playful opener with a 3D prop.",
    did: "Composited 3D chest, sky and animated type.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "claude-skills",
    title: "7 Fastest-Growing Claude Skills",
    category: "edits",
    aspect: "9/16",
    role: "Edit · Graphics",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("claude-skills"),
    brief: "Turn a GitHub trending list into a watchable reel.",
    did: "Data-style list graphics, picture-in-picture and captions.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "six-lakh",
    title: "100 Days, 100 Freelancing Tips",
    category: "edits",
    aspect: "9/16",
    role: "Edit · Motion",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("six-lakh"),
    brief: "A series opener that needed stakes.",
    did: "Silhouette composite, money graphics and a dashboard reveal.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "steal-like-an-artist",
    title: "Steal Like an Artist",
    category: "edits",
    aspect: "1/1",
    role: "Edit · Captions",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("steal-like-an-artist"),
    brief: "A desk-setup story with a strong hook.",
    did: "Cut, captions and sound design.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "and-cursor",
    title: "Completely Free",
    category: "edits",
    aspect: "9/16",
    role: "Edit · Captions",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("and-cursor"),
    brief: "A clean tech talking-head for a creator.",
    did: "Pacing, gradient backdrops and word-by-word captions.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "outdoor-story",
    title: "Rooftop Story",
    category: "edits",
    aspect: "16/9",
    role: "Edit · Captions",
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("outdoor-story"),
    brief: "An outdoor piece to camera.",
    did: "Cut, animated captions and type accents.",
    result: "TODO: add views or outcome.",
  },
  {
    slug: "neon-room",
    title: "In Your Feed",
    category: "edits",
    aspect: "9/16",
    role: "Edit", // TODO: is this you on camera? If so, say "On camera + edit".
    client: "TODO: client",
    platform: "Instagram",
    year: "TODO",
    ...w("neon-room"),
    brief: "A moody talking-head reel lit by neon.",
    did: "Cut, color and captions.",
    result: "TODO: add views or outcome.",
  },
];

/* ------------------------------------------------------------------ CODE */

export type Site = {
  name: string;
  kind: string;
  description: string;
  live?: string;
  repo?: string;
  screenshot?: string;
  stack: string[];
};

/** The 5 live client websites. Screenshots were taken from the live URLs on 14 Dec 2026. */
export const sites: Site[] = [
  {
    name: "RB Earthing",
    kind: "Business website",
    description: "Site for an earthing and solar-accessories company: products, enquiries and a quote flow.",
    live: "https://rb-earthing-website.vercel.app",
    repo: "https://github.com/offshivam87/RbEarthingWebsite",
    screenshot: "/sites/rb-earthing.jpg",
    stack: ["Next.js", "React", "Tailwind"], // TODO: confirm stack
  },
  {
    name: "ThunderNex",
    kind: "Brand website",
    description: "Brand site for a lightning-protection product line.",
    live: "https://thundernex.vercel.app",
    repo: "https://github.com/offshivam87/Thundernex",
    screenshot: "/sites/thundernex.jpg",
    stack: ["Next.js", "React", "Tailwind"], // TODO: confirm stack
  },
  {
    name: "EndoSpine",
    kind: "Healthcare website",
    description: "Website for a spine surgeon's practice and workshops.",
    live: "https://workshop-site-liard.vercel.app", // TODO: confirm this is the EndoSpine site
    repo: "https://github.com/offshivam87/workshop-site",
    screenshot: "/sites/endospine.jpg",
    stack: ["React", "JavaScript"], // TODO: confirm stack
  },
  {
    name: "Endoscopic Spine Workshop",
    kind: "Event website",
    description: "Programme site for a hands-on endoscopic spine workshop.",
    live: "https://new-site-teal-pi.vercel.app", // TODO: confirm this is your 5th live site
    repo: "https://github.com/offshivam87/new-site",
    screenshot: "/sites/spine-workshop.jpg",
    stack: ["React", "JavaScript"], // TODO: confirm stack
  },
  {
    name: "VzualVibe",
    kind: "Agency website",
    description: "The portfolio site for my agency.",
    // TODO: https://vzualvibesite.vercel.app returned "This page doesn't exist" on 14 Dec 2026. Re-deploy, then add it back as `live`.
    repo: "https://github.com/offshivam87/vzualvibesite",
    stack: ["React", "JavaScript"], // TODO: confirm stack
  },
];

export type Project = {
  name: string;
  description: string;
  bullets: string[];
  stack: string[];
  live?: string;
  repo?: string;
  screenshot?: string;
};

export const projects: Project[] = [
  {
    name: "E-Commerce Platform",
    description: "A full-stack store with a role-based admin dashboard.",
    bullets: [
      "Redux Toolkit for cart, auth and orders",
      "JWT auth, protected routes, cookie sessions",
      "Email verification through Brevo SMTP",
      "Admin: product CRUD, order management and status tracking",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redux Toolkit", "JWT"],
    // TODO: add live and GitHub links
  },
  {
    name: "Moody Player",
    description: "Reads your mood through the camera and recommends content with Google Gemini.",
    bullets: ["Gemini API for mood-based recommendations", "ImageKit media upload and delivery", "Framer Motion UI"],
    stack: ["MERN", "Gemini API", "ImageKit", "Framer Motion"],
    // TODO: https://moody-player-xi.vercel.app showed "This page is unavailable" on 14 Dec 2026. Fix, then add it back as `live`.
    repo: "https://github.com/offshivam87/moodyPlayer",
  },
  {
    name: "MyGPT",
    description: "A ChatGPT-style chat app.", // TODO: confirm and add what powers it (RAG? which model?)
    bullets: ["Multi-conversation chat UI"],
    stack: ["JavaScript", "LLM API"], // TODO: confirm stack
    live: "https://mygpt-nine-flax.vercel.app",
    repo: "https://github.com/offshivam87/mygpt",
    screenshot: "/sites/mygpt.jpg",
  },
  {
    name: "AI-Ecom",
    description: "TODO: one-line description.",
    bullets: [],
    stack: ["JavaScript"], // TODO
    repo: "https://github.com/offshivam87/Ai-Ecom",
  },
];

export const playground = [
  "DSRT-Cafe",
  "SS-Construction",
  "Shades Marketing",
  "Pro-Active",
  "Pet Basket",
  "PrimeNest",
  "City Care",
  "Manmauji Dosa",
  "Next.js Form",
  "Tic-Tac-Toe",
] as const;

export const stack = {
  Frontend: ["Next.js", "React", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "GSAP", "Redux Toolkit", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js", "REST APIs", "WebSockets", "MongoDB", "Mongoose"],
  "Auth & email": ["JWT", "Bcrypt.js", "Cookie sessions", "Nodemailer", "Brevo SMTP"],
  AI: ["Google Gemini", "RAG", "Pinecone", "LangChain", "LangGraph"],
  "DevOps & tools": ["Git", "GitHub", "Docker", "CI/CD", "Vercel", "Render", "Postman", "ImageKit"],
  "Video & motion": craft.tools.edit,
} as const;

export const codeChips = ["Next.js", "React", "Node.js", "Express", "MongoDB", "GSAP", "Tailwind", "Gemini", "LangChain"];

/* ------------------------------------------------------------------ VZUALVIBE */

export const vzualvibe = {
  eyebrow: "06 / VZUALVIBE",
  name: "VzualVibe",
  mission: "making Gorakhpur online",
  intro:
    "My agency. Video, websites and social for businesses, run fully online, from Gorakhpur for Gorakhpur and beyond.",
  services: [
    {
      title: "Video & reels",
      body: "Short-form reels, YouTube edits, ads and brand films: scripted, cut, captioned and sound-designed.",
    },
    {
      title: "Websites",
      body: "Fast, modern sites built in Next.js and React, from first brief to deployment.",
    },
    {
      title: "Social media",
      body: "Content that keeps a local business visible online, week after week.",
    },
  ],
  // TODO: add the VzualVibe start date, Instagram and site URL.
};

/* ------------------------------------------------------------------ PROCESS */

export const workflow = [
  { step: "Brief", line: "We talk first. I want the goal, the audience and the one thing it has to say." },
  { step: "Rough cut", line: "A fast first version, so we argue about the story, not the details." },
  { step: "Polish", line: "Pacing, color, sound, captions and motion: the part that makes it feel finished." },
  { step: "Deliver", line: "Exported for every platform, or deployed live. On time, with files you own." },
];

/* ------------------------------------------------------------------ BTS */

export const bts = {
  caption: "THE PART NOBODY POSTS",
  // TODO: add 8–12 real behind-the-scenes photos as /public/images/bts-02.jpg … and list them here.
  photos: [
    { src: "/images/bts-01.jpg", alt: "Shivam Mishra at a lunch meeting by a sunlit window", width: 864, height: 1152 },
  ] as { src: string; alt: string; width: number; height: number }[],
  placeholders: ["bts-02.jpg", "bts-03.jpg", "bts-04.jpg", "bts-05.jpg", "bts-06.jpg"],
};

/* ------------------------------------------------------------------ EXPERIENCE */

export const experience = [
  {
    role: "Junior Video Editor",
    org: "Expanse Digital",
    place: "Mumbai · Remote",
    from: "Mar 2026",
    to: "Oct 2026",
    fromISO: "2026-03-10",
    toISO: "2026-10-16",
    body: "Edited video for the agency's content production team.", // TODO: content types, brands, tools
  },
  {
    role: "Video Editor",
    org: "Expansio Marketing",
    place: "Remote",
    from: "Jun 2025",
    to: "Jan 2026",
    fromISO: "2025-06-11",
    toISO: "2026-01-20",
    body: "Edited videos for the agency's clients: communication, editing and ideation.", // TODO: clients, highlights
  },
  {
    role: "Freelance Video Editor",
    org: "Self-employed",
    place: "Remote · India & international",
    from: "TODO", // TODO: start year
    to: "Present",
    body: "Indian and international clients through Instagram and Upwork. YouTube edits and reels, including a Myth Busters / Solar Gyaan series for RB Earthing.",
  },
  {
    role: "Freelance Web Developer",
    org: "Self-employed",
    place: "Remote",
    from: "TODO",
    to: "Present",
    body: "Five live client websites, from requirements to UI to deployment.",
  },
  {
    role: "Founder",
    org: "VzualVibe",
    place: "Gorakhpur · Online",
    from: "TODO", // TODO: start date
    to: "Present",
    body: "Video editing and website development for businesses. Mission: making Gorakhpur online.",
  },
] as const;

export const education = [
  {
    title: "BCA (final year)",
    org: "Sikkim Professional University",
    detail: "Distance learning · Jul 2024 – Apr 2027",
  },
  {
    title: "Job Ready Cohort: Certificate of Completion",
    org: "Sheryians Coding School",
    detail:
      "11 Dec 2025 · Cert ID 516158ed · Frontend, DSA, Backend, DevOps (CI/CD, Docker, Kubernetes), Aptitude, plus Generative AI, LangChain, LangGraph and RAG",
    // TODO: add the certificate image as /public/images/certificate.jpg and link it here.
  },
  { title: "Senior Secondary", org: "S.V.M Public School", detail: "2024" },
] as const;

export const journey = {
  eyebrow: "09 / STILL RENDERING",
  title: ["Still rendering.", "On purpose."],
  aspiration:
    "Video editing is my first love, the craft I want to keep getting better at for life. Code is my superpower on top of it. I want to grow VzualVibe into a creative studio from Gorakhpur that works with brands worldwide, help local businesses in my city get online, and build tools where video, motion and AI meet.", // TODO: confirm, in your own words
  currently: [
    "Building VzualVibe",
    "Editing for YouTube creators",
    "Exploring AI + video workflows",
    "Learning three.js & shaders",
    "Making Gorakhpur online, one business at a time",
  ],
};

/* ------------------------------------------------------------------ CREDITS */

export const credits = {
  roll: [
    ["Directed by", "Shivam Mishra"],
    ["Edited by", "Shivam Mishra"],
    ["Motion by", "Shivam Mishra"],
    ["Coded by", "Shivam Mishra"],
    ["Filmed on location in", "Gorakhpur"],
  ],
  cta: ["Let's make", "the next one."],
  note: "Not hiring, not job hunting. Just here to meet people who care about craft. Say hi.",
  footer: "Made in Gorakhpur with code & cuts",
  year: 2026,
};

/* ------------------------------------------------------------------ CLIENTS (logo strip) */

/**
 * Brands and teams for the moving logo strip under the hero.
 * TODO: drop real logo files in /public/logos/ and set `logo` (e.g. "/logos/rb-earthing.svg").
 * Until then the strip shows a two-letter monogram.
 */
export const clients: { name: string; work: string; mono: string; tint: string; ink: string; logo?: string }[] = [
  { name: "RB Earthing", work: "Website · Solar Gyaan series", mono: "RB", tint: "#FFE3D6", ink: "#FF5A1F" },
  { name: "ThunderNex", work: "Brand website", mono: "TN", tint: "#E3E8FF", ink: "#3B5BDB" },
  { name: "EndoSpine", work: "Practice website", mono: "ES", tint: "#DFF5EA", ink: "#1F8A5B" },
  { name: "Endoscopic Spine Workshop", work: "Programme site", mono: "SW", tint: "#E8F1FF", ink: "#1C6DD0" },
  { name: "Expanse Digital", work: "Video editing · Agency", mono: "ED", tint: "#F1E8FF", ink: "#7B4BD8" },
  { name: "Expansio Marketing", work: "Video editing · Agency", mono: "EM", tint: "#FFF3D6", ink: "#C98500" },
  { name: "VzualVibe", work: "My agency", mono: "VV", tint: "#0B0B0C", ink: "#FF5A1F" },
];

/* ------------------------------------------------------------------ TESTIMONIALS */

/**
 * Real quotes only. While `quote` is a TODO the card shows a visible placeholder with `ask`
 * (what to put there), so nothing is invented.
 */
export const testimonials: { quote: string; ask: string; name: string; role: string }[] = [
  {
    quote: "TODO",
    ask: "Add a line from the letter of recommendation: it praises communication, editing and ideation",
    name: "Expansio Marketing",
    role: "Letter of recommendation · Video Editor, Jun 2025 – Jan 2026",
  },
  {
    quote: "TODO",
    ask: "Ask for a one-line quote about the website and the Solar Gyaan series",
    name: "RB Earthing",
    role: "TODO: name, role",
  },
  {
    quote: "TODO",
    ask: "Add a quote from the agency team",
    name: "Expanse Digital",
    role: "Junior Video Editor, Mar – Oct 2026",
  },
];
