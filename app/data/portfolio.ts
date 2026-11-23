export interface SkillPill {
  name: string;
  isDailyDriver?: boolean;
}

export interface ToolkitGroup {
  number: string;
  title: string;
  icon: string;
  items: SkillPill[];
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  year: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  logo?: string;
}

export interface CompanyLogo {
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  number: string;
}

export interface SocialItem {
  id: string;
  name: string;
  handle: string;
  href: string;
  cursorText?: string;
  isExternal?: boolean;
}

export interface BentoToolkitItem {
  name: string;
  icon: string;
}

export interface AboutCard {
  id: string;
  title: string;
  description: string;
}

export const RESUME_URL = "https://drive.google.com/file/d/1Qk7S-x5rWcSrT5MIdyNyQT9FdULNrmT3/view?usp=sharing"

export const DATA = {
  personal: {
    name: "Joynal Bin Tofajjal",
    shortName: "Joynal",
    initials: "JBT",
    title: "Software Engineer",
    subtitle: "Software Engineer · Full-Stack & UI",
    punchline: "turning complexity into clarity.",
    yearsOfExperience: "4+",
    avatar: "/site-material/PNG/profile.png",
    photo: "/site-material/PNG/joynal_bin_tofajjal-picture.png",
    location: "Dhaka, Bangladesh",
    locationLink: "https://www.google.com/maps/place/dhaka",
    education: "Islamic Studies, DUC",
    email: "joynal.tsx@gmail.com",
    tel: "+8801784122264",
    url: "https://joynal.bintofajjal.com",
    resumeUrl: RESUME_URL,
    status: {
      available: true,
      label: "Available",
      badge: "Available for work",
      banner: "Available for new roles & projects",
    },
  },

  hero: {
    greeting: "Hello",
    intro: "I'm Joynal, a",
    role: "Software Engineer",
    punchline: "turning complexity into clarity.",
    description:
      "From figuring out what's worth solving to obsessing over the tiniest details. Previously a **Founding Software Engineer at a Real Estate startup with 4+ years of experience**",
    cta: {
      work: { label: "View my Work", href: "#projects" },
      resume: {
        label: "View Resume",
        href: RESUME_URL,
      },
    },
  },

  about: {
    paragraphs: [
      "I'm **Joynal Bin Tofajjal**, a **software engineer** who enjoys building things with code. I work across **frontend, backend, and cloud infrastructure**, turning ideas into software that people can actually use.",
      "Over the past **4+ years**, I've worked on different projects, explored new technologies, and learned that good software isn't just about making things work — it's also about **how they're built**. I enjoy solving problems, experimenting with ideas, and **paying attention to the little details**.",
      "Outside of work, I like working on **personal projects**, exploring different approaches to engineering, and **learning something new** along the way.",
    ],
    details: {
      designation: "Software Engineer",
      experience: "4+ Years",
      location: "Bangladesh",
      education: "Islamic Studies",
      email: "joynal.tsx@gmail.com",
    },
    cards: [
      {
        id: "about-reading",
        title: "Beyond the Code",
        description:
          "Tinkering with side projects, exploring new tech stacks, and learning something new every day. Coffee is always involved.",
      },
      {
        id: "about-open",
        title: "Open to Opportunities",
        description:
          "Available for full-time Software Engineering & Founding Engineer roles across high-impact teams worldwide.",
      },
    ] as AboutCard[],
    toolkit: [
      { name: "Figma", icon: "/site-material/PNG/figma.png" },
      { name: "VS Code", icon: "/site-material/PNG/vs-code.png" },
      { name: "Figr", icon: "/site-material/PNG/figr.png" },
      { name: "Notion", icon: "/site-material/PNG/notion.png" },
      { name: "Claude", icon: "/site-material/PNG/ckaude.png" },
      { name: "Gemini", icon: "/site-material/PNG/gemini.png" },
      { name: "Claude Code", icon: "/site-material/PNG/caude-code.png" },
    ] as BentoToolkitItem[],
  },

  skills: {
    language: ["Go", "TypeScript", "JavaScript"],
    framework: ["React", "Next.js", "TanStack", "Node.js", "Express", "Nestjs"],
    infrastructure: ["Kubernetes", "Docker"],
    database: ["PostgreSQL", "MongoDB", "Redis"],
    "orm/odm": ["Prisma", "Mongoose"],
    tools: ["Git", "GitHub", "Postman", "Figma"],
  },

  toolkit: {
    languages: {
      number: "01",
      title: "Languages",
      icon: "⚡",
      items: [
        { name: "Go", isDailyDriver: true },
        { name: "TypeScript", isDailyDriver: true },
        { name: "JavaScript", isDailyDriver: true },
      ],
    } as ToolkitGroup,
    frameworks: {
      number: "02",
      title: "Frameworks & Runtimes",
      icon: "🛠️",
      items: [
        { name: "React", isDailyDriver: true },
        { name: "Next.js", isDailyDriver: true },
        { name: "TanStack", isDailyDriver: true },
        { name: "Node.js", isDailyDriver: true },
        { name: "Express", isDailyDriver: true },
        { name: "Nestjs", isDailyDriver: true },
      ],
    } as ToolkitGroup,
    databases: {
      number: "03",
      title: "Databases",
      icon: "🗄️",
      items: [
        { name: "PostgreSQL", isDailyDriver: true },
        { name: "MongoDB", isDailyDriver: true },
        { name: "Redis", isDailyDriver: true },
      ],
    } as ToolkitGroup,
    orm: {
      number: "04",
      title: "ORM / ODM",
      icon: "🔗",
      items: [
        { name: "Prisma", isDailyDriver: true },
        { name: "Mongoose", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    infrastructure: {
      number: "05",
      title: "Infrastructure",
      icon: "☁️",
      items: [
        { name: "Docker", isDailyDriver: true },
        { name: "Kubernetes", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    tools: {
      number: "06",
      title: "Tools & Design",
      icon: "🧰",
      items: [
        { name: "Git", isDailyDriver: true },
        { name: "GitHub", isDailyDriver: true },
        { name: "Postman", isDailyDriver: true },
        { name: "Figma", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    experience: {
      number: "4+",
      label: "years shipping real products",
    },
    exploring: ["AI agents", "Rust", "Edge runtimes"],
    marquee: [
      "Go",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "TanStack",
      "Node.js",
      "Express",
      "Nestjs",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Prisma",
      "Mongoose",
      "Kubernetes",
      "Docker",
      "Git",
      "GitHub",
      "Postman",
      "Figma",
    ],
  },

  projects: {
    label: "04 / shipped",
    items: [

      {
        id: "al-balagah",
        number: "01",
        name: "Al-Balagah",
        year: "2026",
        description: `**Application:**
A full-stack, gamified Arabic language acquisition platform tailored for Bengali and English speakers to master Classical and Quranic Arabic through its architectural root-and-pattern (Ishtiqaq & Sarf) morphology, habit-building daily sessions, interactive readers, and adaptive assessments.

**Contributions:**
- Architected the phased **Root-Word Learning Engine (Phases 1–4)** with daily study quotas, dynamic root-letter family derivations, and interactive cards connecting 3-letter roots to their real-world usages.
- Built the automated **Assessment & Quiz Pipeline** with dynamic question generation (root-to-meaning, derivative identification, Arabic-to-Bengali/English) enforcing a 75% passing threshold, daily retry limits, and automated status transitions (Studied, Passed, Needs Revision).
- Designed the full **Gamification Engine** including a transaction-safe XP points ledger and timezone-aware streak tracking (UserStreak) in PostgreSQL to enforce daily consistency and eliminate double-claim exploits.
- Developed the **Morphological Verb (Abwaab) Paradigm Engine**, systematically modeling classical Arabic verb forms (Fataha, Nasara, Daraba, etc.) with real-time conjugation tables across Madi, Mudari, Masdar, Amr, Nahi, and participles.
- Engineered the **Interactive Dual-Language Reader** for thematic stories and classical texts (Kutub) with sentence-by-sentence parallel alignment between Arabic, Bengali, and English, paired with inline vocabulary lookups.
- Solved cross-domain auth and cookie isolation by building a dedicated Next.js App Router **reverse-proxy layer (/api/auth/[...all])** to bridge the frontend with the Express backend, normalizing session tokens across HTTP/HTTPS and sanitizing hop-by-hop headers.`,
        tags: [
          "TypeScript",
          "Next.js",
          "React",
          "Express.js",
          "PostgreSQL",
          "Prisma",
          "Better Auth",
          "Tailwind CSS",
          "Framer Motion",
          "Zod",
          "Full-Stack",
          "Gamification",
          "EdTech",
          "Product Work",
        ],
        liveUrl: "https://al-balagah.vercel.app/",
        logo: "/site-material/PNG/balagah-icon.svg",
      },

      {
        id: "pagifye",
        number: "02",
        name: "Pagifye",
        year: "2025 – 2026",
        description: `**Application:**
Pagifye is a high-performance website builder and digital platform designed to streamline landing page creation, marketing funnels, and component-driven web storefronts.

**Contributions:**
- **Custom Component Library:** Architected and built a reusable Tailwind CSS component library that enforced UI/UX consistency across both the main platform and marketing site.
- **Full Delivery Cycle:** Partnered closely with designers and frontend/backend developers throughout the full delivery cycle, writing clean, maintainable, and scalable frontend code.
- **Responsive Architecture & Performance:** Streamlined frontend state and asset loading to ensure fast initial page loads and responsive cross-device interactions.`,
        tags: [
          "Product Work",
          "Next.js",
          "React",
          "SaaS",
          "Hono.js",
          "Redis",
          "TypeScript",
          "Tailwind CSS",
          "PostgreSQL",
          "Marketing Website",
        ],
        liveUrl: "https://pagifye.com/",
        logo: "/site-material/PNG/pagifye-joynal-bin-tofajjal.png",
      },
      {
        id: "siftr",
        number: "03",
        name: "Siftr",
        year: "2026",
        description: `**Application:**
A full-stack SaaS real-estate marketing platform that lets investors and property owners build targeted prospect lists, run skip-traced outreach campaigns, and send direct mail all from a single credit-powered dashboard.

**Contributions:**
- **End-to-End Type Safety:** Wired up end-to-end type safety across the API layer using Nestia for controller typing, Kubb for client codegen, and Typia for runtime validation.
- **Direct-Mail Template Editor:** Built the visual editor using TipTap with rich text, visual editing, custom nodes and extensions, and a template library covering postcards, letters, and flyers.
- **Billing & Subscription Engine:** Handled the full billing integration with Paddle including subscriptions, credit allocation, top-ups, webhook reconciliation, volume discounts, and coupons.
- **GoHighLevel CRM Integration:** Integrated GoHighLevel CRM end-to-end covering the OAuth flow, contact sync, and pipeline management running through BullMQ background workers.
- **Embeddable SDK (@sco/sdk):** Shipped an iframe-isolated React app with a class-based JavaScript API so third parties can embed the product cleanly.
- **CI/CD & Deployment Pipeline:** Set up automated GitHub Actions workflows for staging and production using rsync deploys and PM2 for process management.
- **Super-Admin Panel:** Built administrative dashboards covering user management, pricing config, campaign oversight, coupons, credit settings, and AI prompt management.
- **AI Integrations:** Integrated OpenAI and AWS Bedrock for AI-powered template generation and an in-app assistant.`,
        tags: [
          "TypeScript",
          "TanStack",
          "React",
          "Tailwind CSS",
          "ShadCN",
          "NestJS",
          "MongoDB",
          "Redis",
          "Prisma",
          "Paddle",
          "GoHighLevel",
          "OpenAI",
          "AWS Bedrock",
          "SaaS",
          "Product Work",
          "Marketing Website",
        ],
        liveUrl: "https://siftr.net/",
        logo: "/site-material/PNG/siftr-joynal-bin-tofajjal.png",
      },
      {
        id: "buyerfinder",
        number: "04",
        name: "BuyerFinder",
        year: "2023 – 2024",
        description: `**Application:**
BuyerFinder is a data-driven real estate marketing platform that automates locating cash buyers and property neighbors for targeted outreach. Leveraging large-scale property databases and Automated Valuation Models (AVM), it delivers accurate property valuations, comparable analyses, and automated direct mail campaigns for high-velocity real estate dealmakers.

**Contributions:**
- **Frontend Architecture:** Designed and built the frontend with a focus on making complex property data simple to navigate, from valuations and comparables to mailing list management.
- **Real-Time Data Updates:** Optimized data fetching and state management to keep property information and offer data feeling instant even under heavy load.
- **Print & Direct Mail Editor:** Built the real-time editing panel for flyers, letters, and postcards with immediate visual feedback, custom layouts, and print-ready delivery.
- **Direct Mail Pipeline:** Wired up the frontend to backend for the direct mail flow, ensuring finalized designs are submitted, routed to right addresses, and processed without data loss.
- **Live Preview & Persistence:** Implemented live preview and save mechanisms ensuring accurate print representation and reliable data persistence.`,
        tags: [
          "Vue.js",
          "Blade",
          "Laravel",
          "PHP",
          "MySQL",
          "Redis",
          "GoHighLevel",
          "Product Work",
          "Marketing Website",
        ],
        liveUrl: "https://buyefinder.io/",
        logo: "/site-material/PNG/BuyerFinder.svg",
      },
    ] as ProjectItem[],
  },

  companies: [
    {
      name: "Believers Vision",
      src: "/site-material/PNG/Believers-Vision-Logo-joynal-bin-tofajjal.png",
      alt: "Believers Vision Logo",
      width: 1024,
      height: 222,
    },
    {
      name: "Pagifye",
      src: "/site-material/PNG/pagifye-joynal-bin-tofajjal.png",
      alt: "Pagifye Logo",
      width: 256,
      height: 68,
    },
    {
      name: "Reestify",
      src: "/site-material/PNG/reestify-logo-joynal-bin-tofajjal.png",
      alt: "Reestify Logo",
      width: 344,
      height: 104,
    },
    {
      name: "SCO",
      src: "/site-material/PNG/sco-joynal-bin-tofajjal.png",
      alt: "SCO Logo",
      width: 260,
      height: 93,
    },
    {
      name: "Siftr",
      src: "/site-material/PNG/siftr-joynal-bin-tofajjal.png",
      alt: "Siftr Logo",
      width: 2048,
      height: 936,
    },
  ] as CompanyLogo[],

  navigation: [
    {
      id: "projects",
      label: "Projects",
      sublabel: "Selected Work & Shipped Products",
      href: "#projects",
      number: "01",
    },
    {
      id: "skills",
      label: "Toolkit",
      sublabel: "Tech Stack & Daily Drivers",
      href: "#skills",
      number: "02",
    },
    {
      id: "activity",
      label: "Activity",
      sublabel: "3D Skyline & Commit Log",
      href: "#activity",
      number: "03",
    },
    {
      id: "about",
      label: "About Me",
      sublabel: "Background & Philosophy",
      href: "#about",
      number: "04",
    },
    {
      id: "experience",
      label: "Experience",
      sublabel: "Companies & Clients",
      href: "#experience",
      number: "05",
    },
    {
      id: "contact",
      label: "Contact",
      sublabel: "Let's Build Together",
      href: "#contact",
      number: "06",
    },
  ] as NavItem[],

  social: [
    {
      id: "resume",
      name: "Resume",
      handle: "Drive PDF",
      href: RESUME_URL,
      cursorText: "Resume",
      isExternal: true,
    },
    {
      id: "github",
      name: "GitHub",
      handle: "github.com/ibntofajjal",
      href: "https://github.com/ibntofajjal",
      cursorText: "GitHub",
      isExternal: true,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      handle: "in/ibntofajjal",
      href: "https://linkedin.com/in/ibntofajjal",
      cursorText: "LinkedIn",
      isExternal: true,
    },
    {
      id: "x",
      name: "X / Twitter",
      handle: "@ibntofajjal",
      href: "https://x.com/ibntofajjal",
      cursorText: "X",
      isExternal: true,
    },
    {
      id: "email",
      name: "Email",
      handle: "joynal.tsx@gmail.com",
      href: "mailto:joynal.tsx@gmail.com",
      cursorText: "Email",
      isExternal: false,
    },
  ] as SocialItem[],

  contact: {
    email: "joynal.tsx@gmail.com",
    aliases: [
      "Curious Gopher 🐹",
      "Midnight Coder ☕",
      "Secret Architect 📐",
      "Friendly Phantom 👻",
      "Stealth Ninja 🥷",
      "Anonymous Pelican 🦢",
      "Quantum Debugger 🐛",
      "Silent Optimizer ⚡",
      "Pixel Magician 🪄",
      "Time Traveler ⏳",
      "Mysterious Terminal 💻",
      "Coffee Connoisseur ☕",
    ],
  },

  footer: {
    copyright: "Copyright © 2026 Joynal Bin Tofajjal. All rights reserved.",
  },
};

export type PortfolioData = typeof DATA;

