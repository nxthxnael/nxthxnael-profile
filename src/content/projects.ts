import type { CSSProperties } from "react";

export type Screen = {
  /** File in public/work, without the .webp ending. */
  src: string;
  alt: string;
  kind: "desktop" | "phone";
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  featured?: boolean;
  /** Something of mine, as opposed to client, team or practice work. */
  product?: boolean;
  year?: string;
  role?: string;
  /** Where the project stands today, in a few words. */
  status: string;
  /** The product's own colors, used on its page and card. */
  look: { ground: string; ink: string; accent: string };
  overview: string[];
  /** Short, checkable facts, shown beside the overview. */
  highlights: string[];
  /** The first screen is also the card image. */
  screens?: Screen[];
  /** Shown under the screens when they need explaining, such as sample data. */
  screensNote?: string;
  team?: { name: string; href: string }[];
  repoUrl?: string;
  liveUrl?: string;
  /** Shows a client sign-in on the project page; access is set in Supabase. */
  clientArea?: boolean;
};

// In page order: featured projects come first, on the home page too.
export const projects: Project[] = [
  {
    slug: "jobarx-security",
    title: "Jobarx Security Limited",
    summary:
      "The website for a Nairobi security company: 13 services, a four-step quote form and a control room that is always one tap away.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Framer Motion",
    ],
    featured: true,
    year: "2026",
    role: "Designer and developer",
    status: "Client project",
    look: { ground: "#020b2d", ink: "#faf9f2", accent: "#e0b040" },
    overview: [
      "People look for a security company when they are worried, often on a phone. So the control room's number stays within reach on every page, and on a phone the calls, WhatsApp and quote buttons stay fixed to the bottom of the screen.",
      "I redrew the company's crest as a vector for the site and for print, wrote the page structure around its own values, and built a quote form that asks one thing at a time. Every page is prerendered and served from Cloudflare, and the site installs as an app with an offline page.",
    ],
    highlights: [
      "13 services, each with its own page generated from one content file",
      "Quote requests checked on the server before they are emailed",
      "Installable, with an offline page that still shows the control room",
    ],
    screens: [
      {
        src: "jobarx-home",
        kind: "desktop",
        alt: "Jobarx home page: We secure your future, beside the gold German shepherd crest",
      },
      {
        src: "jobarx-phone",
        kind: "phone",
        alt: "Jobarx on a phone, with call, WhatsApp and quote buttons fixed to the bottom",
      },
      {
        src: "jobarx-quote",
        kind: "desktop",
        alt: "First step of the Jobarx quote form, choosing the services needed",
      },
    ],
    liveUrl: "https://jobarxsecurity.co.ke",
  },
  {
    slug: "grxndeur",
    title: "Grxndeur",
    summary:
      "A loyalty and referral platform businesses plug in with one webhook. Purchases earn points, and commission travels up to 11 levels.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "D3"],
    featured: true,
    year: "2026",
    role: "Founder and developer",
    status: "In development",
    look: { ground: "#0a0a0b", ink: "#fafafa", accent: "#2dd4b4" },
    overview: [
      "A shop sends Grxndeur one event per sale. The platform works out who referred whom, credits every level above the buyer, and writes it all to a ledger that finance can check. Members spend their points on discounts, merchandise, airtime or M-Pesa cash.",
      "The hard part is money and timing. Two people can join under the same referrer in the same second, and a refund has to take back exactly what a sale paid out. I put that logic in PostgreSQL functions, so placement is safe under load and every reversal is its own ledger entry.",
    ],
    highlights: [
      "Race-safe referral placement, handled inside the database",
      "Refunds reverse commission as ledger entries, never as edits",
      "Per-product commission rules, API keys, webhooks and rate limits",
      "English and Kiswahili",
    ],
    screens: [
      {
        src: "grxndeur-home",
        kind: "desktop",
        alt: "Grxndeur home page: Turn every customer into a referral engine",
      },
      {
        src: "grxndeur-commission",
        kind: "desktop",
        alt: "Grxndeur page explaining how commission falls from level to level",
      },
    ],
    liveUrl: "https://grandeur-dlrs.vercel.app",
  },
  {
    slug: "bizsawa-finai",
    title: "BizSawa",
    summary:
      "A shop in your pocket for Kenyan small traders: sales, stock, M-Pesa and an AI business coach that speaks English and Kiswahili.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Prisma",
      "PostgreSQL",
    ],
    featured: true,
    year: "2026",
    role: "Developer, team of five",
    status: "Active team project",
    look: { ground: "#00594f", ink: "#f3fbf9", accent: "#7be0d0" },
    overview: [
      "Small traders keep sales, stock and debts in their heads or in a notebook. BizSawa, which started life as FinAI, puts them in one phone app and warns the owner before the cooking oil runs out.",
      "I worked on the first version: moving the web app to mobile, connecting its screens to the API, Google sign-in, and getting the backend into production on Render. The team has since rebuilt the backend in Go. We placed third of 20 teams at the KarU Start-Up Expo and showed it at STRI Week and GITEX Kenya in 2026.",
    ],
    highlights: [
      "Third of 20 teams at the 5th KarU Start-Up Expo",
      "GITEX 2026 contender",
      "Web app ported to React Native, with Google sign-in and saved sessions",
      "Backend, Redis and database taken to production on Render",
    ],
    screens: [
      {
        src: "bizsawa-stock",
        kind: "phone",
        alt: "BizSawa stock screen warning that cooking oil and bar soap are running low",
      },
      {
        src: "bizsawa-home",
        kind: "phone",
        alt: "BizSawa home screen with today's sales, cash in, cash out and top products",
      },
      {
        src: "bizsawa-coach",
        kind: "phone",
        alt: "BizSawa AI business coach greeting the owner, with English and Kiswahili options",
      },
    ],
    screensNote: "The first version of the app, shown with a made-up shop.",
    team: [
      { name: "Chris Mwiti", href: "https://www.linkedin.com/in/chris-mwiti/" },
      { name: "Joan Maina", href: "https://www.linkedin.com/in/joan-wachuka/" },
      {
        name: "Linus Kibet",
        href: "https://www.linkedin.com/in/linus-kibet-813b78243/",
      },
      {
        name: "Vanessa Thoithi",
        href: "https://www.linkedin.com/in/venessa-thoithi-815b38384/",
      },
    ],
    repoUrl: "https://github.com/nxthxnael/FinAI",
    liveUrl: "https://bizsawa-frontend.vercel.app/",
  },
  {
    slug: "saidia",
    title: "Saidia",
    product: true,
    summary:
      "A Windows desktop assistant for IT support. It sees the problem on screen, guides the fix, and writes the ticket if you still need one.",
    tags: ["Tauri", "Rust", "Go", "TypeScript", "PostgreSQL"],
    year: "2026",
    role: "Founder and developer",
    status: "In development, private",
    look: { ground: "#f3cdb4", ink: "#4a1329", accent: "#8c2a47" },
    overview: [
      "Most support tickets start with someone describing a screen from memory. Saidia, Kiswahili for help, starts from the screen itself. You press a hotkey while the problem is in front of you, check what it found, and follow the steps.",
      "It is designed to remove personal details before anything is used or shared, and it only applies fixes that were approved in advance. When a person has to step in, they get a complete ticket instead of a guess.",
    ],
    highlights: [
      "Starts from the window you are stuck on",
      "Personal details removed before anything is shared",
      "Only approved fixes, and only with your click",
      "A proprietary product, so the source and details stay private",
    ],
  },
  {
    slug: "kurahub",
    title: "KuraHub",
    product: true,
    summary:
      "An independent, non-partisan guide for Kenyan voters. Pick your ward and see who is on your ballot, in English or Kiswahili.",
    tags: ["React", "TypeScript", "Go", "Fiber", "PostgreSQL", "Python"],
    year: "2026",
    role: "Founder and developer",
    status: "Prototype",
    look: { ground: "#e4f1e8", ink: "#0a3320", accent: "#0c6b3d" },
    overview: [
      "A Kenyan ballot depends on where you vote, and the details sit in gazette notices and PDFs. KuraHub starts from the ward: choose county, constituency and ward, and everything on the page is about that one place.",
      "I built the web app, a Go API that serves the places and candidate records, and the seed data for every ward in the country. Each candidate detail carries a label saying where it came from. The candidates are fictional until real records can be verified.",
    ],
    highlights: [
      "47 counties, 290 constituencies and 1,450 wards",
      "A source label on every candidate detail",
      "Signed ingest endpoint, API keys and rate limits in Go",
    ],
    screens: [
      {
        src: "kurahub-ballot",
        kind: "desktop",
        alt: "KuraHub ballot page for one ward, with a notice that the candidates are fictional",
      },
      {
        src: "kurahub-phone",
        kind: "phone",
        alt: "KuraHub ballot page on a phone",
      },
      {
        src: "kurahub-home",
        kind: "desktop",
        alt: "KuraHub home page with county, constituency and ward pickers",
      },
    ],
    screensNote: "Every candidate shown is fictional.",
  },
  {
    slug: "qrix",
    title: "QRix",
    product: true,
    summary:
      "Free QR codes made in your browser. No sign-up, no watermark, and nothing you type leaves your device.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2026",
    role: "Designer and developer",
    status: "Live, more on the way",
    look: { ground: "#dce7ff", ink: "#0f172a", accent: "#1d4ed8" },
    overview: [
      "Many free QR tools ask for an account, or point the code at their own link so it can stop working later. QRix draws the code on your device, for a link, text, phone number, email or Wi-Fi login, and hands you the file.",
      "It is plain HTML, CSS and JavaScript with its own SVG renderer, so shapes, corners, gradients and a logo in the middle all export cleanly as SVG or PNG. It also warns you when the colors are too close to scan.",
    ],
    highlights: [
      "Five kinds of code, including Wi-Fi",
      "SVG and PNG export from one renderer",
      "Contrast check, dark theme and keyboard support",
    ],
    screens: [
      {
        src: "qrix-home",
        kind: "desktop",
        alt: "QRix with a link typed in and the Ocean style chosen, showing the finished code",
      },
    ],
    repoUrl: "https://github.com/nxthxnael/QRix",
    liveUrl: "https://q-rix.vercel.app",
  },
  {
    slug: "component-remix-engine",
    title: "Component Remix Engine",
    product: true,
    summary:
      "A Chrome extension that lifts a component off any page, remixes it from a plain-language prompt, and exports React, Vue or HTML.",
    tags: ["Chrome Extensions", "JavaScript", "Node.js", "LLM APIs"],
    year: "2026",
    role: "Developer, final year project",
    status: "Working prototype",
    look: { ground: "#0b0a12", ink: "#f4f3fa", accent: "#1fe59a" },
    overview: [
      "You see a card you like, and rebuilding it means an hour in the inspector. With this extension you hover, click, and the component is yours with its styles. Then you say what should change and pick from three versions.",
      "The AI key never touches the browser. The extension talks to a small Node server on your machine, which calls the model and returns plain HTML and CSS. Everything from the page is sanitized first, and the code for React or Vue is generated in a separate step.",
    ],
    highlights: [
      "Three variants for every prompt",
      "Export to React, Vue or plain HTML and CSS",
      "Searchable library saved on your own machine",
    ],
  },
  {
    slug: "grace-life-church",
    title: "Grace Life Church",
    summary:
      "A website concept for a church in Kitengela, built so a first-time visitor finds the service times before anything else.",
    tags: ["React", "TanStack Start", "Tailwind CSS", "GSAP", "Sanity"],
    year: "2026",
    role: "Designer and developer",
    status: "Concept",
    look: { ground: "#143828", ink: "#f6f5ef", accent: "#dcb43c" },
    overview: [
      "A church site has two visitors: someone wondering whether to come on Sunday, and a member who wants last week's sermon. The first gets service times and directions right under the opening screen. The second gets a sermon library with search.",
      "The green and gold come from the church's own identity. Sermons are set up in Sanity, so the church team could add each week's message themselves without calling a developer.",
    ],
    highlights: [
      "Service times and directions one scroll from the top",
      "Searchable sermon library",
      "Sermons the church team can add themselves in Sanity",
    ],
    screens: [
      {
        src: "grace-home",
        kind: "desktop",
        alt: "Grace Life Church concept: You were made to dominate, in white and gold on deep green",
      },
      {
        src: "grace-services",
        kind: "desktop",
        alt: "Four service times on a gold band, with a directions button",
      },
    ],
    liveUrl: "https://grace-life-hub.vercel.app",
  },
  {
    slug: "food-pos",
    title: "Food POS",
    product: true,
    summary:
      "A point of sale for a snack stand: pick the item, take the M-Pesa number, close the sale. Now being rebuilt as a paid web product.",
    tags: ["React", "TypeScript", "Vite", "Radix UI"],
    year: "2026",
    role: "Designer and developer",
    status: "Being rebuilt",
    look: { ground: "#ffc72e", ink: "#2b1c02", accent: "#7a3300" },
    overview: [
      "The first version was made for one stand with a short menu. The seller picks a roll, sets the quantity and enters the customer's M-Pesa number, and the total is always on screen.",
      "It runs in the browser and keeps its data there, which is enough for one till. The next version is for any food business: accounts, a menu you manage yourself, and sales kept safely on a server.",
    ],
    highlights: [
      "Sale, checkout, transactions and settings in one small app",
      "Built around the customer's M-Pesa number",
      "Next: accounts, own menus and online storage",
    ],
    screens: [
      {
        src: "food-pos-sale",
        kind: "desktop",
        alt: "Food POS sale screen with two rolls in the cart and a total of 70 shillings",
      },
    ],
  },
  {
    slug: "full-stack-ecommerce-app",
    title: "Full-Stack Ecommerce App",
    summary:
      "One store for phone and web, with a typed API behind it. The same schema checks the database, the requests and the code.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Express",
      "Drizzle",
      "PostgreSQL",
    ],
    year: "2025",
    role: "Full-stack developer",
    status: "Learning project",
    look: { ground: "#4b3a5c", ink: "#faf6ff", accent: "#f4c95d" },
    overview: [
      "I built this to understand a store from the table to the thumb. The app runs on Android, iOS and the web from one Expo codebase, with TanStack Query for data and Zustand for the cart.",
      "Behind it, Drizzle describes four tables, and the request checks are generated from the same definitions. Change a column, and both the API and the TypeScript types change with it.",
    ],
    highlights: [
      "Four related tables: users, products, orders and order items",
      "Request validation generated from the database schema",
      "Sign-in with tokens, and protected routes on the API",
    ],
    screens: [
      {
        src: "ecommerce-shop",
        kind: "desktop",
        alt: "The store's product grid in a browser",
      },
      {
        src: "ecommerce-product",
        kind: "phone",
        alt: "A product page with add to cart and wishlist buttons",
      },
    ],
    screensNote: "Shown with sample products.",
    repoUrl: "https://github.com/nxthxnael/fullstack-ecommerce-app",
  },
];

export function getFeaturedProjects(limit = 3): Project[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

/** The project after this one in page order, wrapping round. */
export function getNextProject(project: Project): Project {
  return projects[(projects.indexOf(project) + 1) % projects.length];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Sets a project's colors for everything inside an element. */
export function projectLook({ look }: Project) {
  return {
    "--ground": look.ground,
    "--ink": look.ink,
    "--accent": look.accent,
  } as CSSProperties;
}

/** The address people would type, such as jobarxsecurity.co.ke. */
export const siteName = (url: string) => new URL(url).host;
