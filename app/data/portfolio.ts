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
      resume: { label: "View Resume", href: "#resume" },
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

  toolkit: {
    frontend: {
      number: "01",
      title: "Frontend",
      icon: "🎨",
      items: [
        { name: "TypeScript", isDailyDriver: true },
        { name: "Next.js", isDailyDriver: true },
        { name: "tanStack", isDailyDriver: true },
        { name: "React", isDailyDriver: true },
        { name: "Tailwind", isDailyDriver: true },
        { name: "Framer Motion", isDailyDriver: false },
        { name: "Zustand", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    backend: {
      number: "02",
      title: "Backend",
      icon: "⚙️",
      items: [
        { name: "Node.js", isDailyDriver: true },
        { name: "Golang", isDailyDriver: true },
        { name: "PostgreSQL", isDailyDriver: true },
        { name: "Prisma", isDailyDriver: true },
        { name: "Mongodb", isDailyDriver: false },
        { name: "tRPC", isDailyDriver: false },
        { name: "Redis", isDailyDriver: false },
        { name: "REST", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    cloud: {
      number: "03",
      title: "Cloud & Infra",
      icon: "☁️",
      items: [
        { name: "AWS", isDailyDriver: false },
        { name: "Docker", isDailyDriver: false },
        { name: "Vercel", isDailyDriver: false },
        { name: "CI/CD", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    design: {
      number: "04",
      title: "Design",
      icon: "✨",
      items: [
        { name: "Claude", isDailyDriver: true },
        { name: "Figma", isDailyDriver: false },
      ],
    } as ToolkitGroup,
    experience: {
      number: "4+",
      label: "years shipping real products",
    },
    exploring: ["AI agents", "Rust", "Edge runtimes"],
    marquee: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Tailwind",
      "Next.js",
      "Golang",
      "Prisma",
      "GraphQL",
      "Redis",
      "tRPC",
      "Figma",
      "Zustand",
      "Framer Motion",
    ],
  },

  projects: {
    label: "04 / shipped",
    items: [
      {
        id: "pagifye",
        number: "01",
        name: "Pagifye",
        year: "2025",
        description:
          "Product engineering for a document-first web platform. Designed and shipped the real-time editor, collaboration workflows, and high-performance export pipelines.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
        liveUrl: "https://pagifye.com",
        sourceUrl: "https://github.com/ibntofajjal",
      },
      {
        id: "restify",
        number: "02",
        name: "Restify",
        year: "2024",
        description:
          "Interfaces and full-stack features built to ship fast. High-performance RESTful services, typed API client generators, and developer productivity tools.",
        tags: ["React", "Node.js", "Tailwind CSS", "Docker"],
        liveUrl: "https://github.com/ibntofajjal",
        sourceUrl: "https://github.com/ibntofajjal",
      },
      {
        id: "wherever-vision",
        number: "03",
        name: "Wherever Vision",
        year: "2023",
        description:
          "Creative digital platform and media portfolio. Built responsive media presentation galleries, asset optimization, and buttery-smooth micro-interactions.",
        tags: ["Next.js", "TypeScript", "Prisma", "AWS"],
        liveUrl: "https://github.com/ibntofajjal",
        sourceUrl: "https://github.com/ibntofajjal",
      },
      {
        id: "side-projects",
        number: "04",
        name: "Side projects",
        year: "Ongoing",
        description:
          "A collection of open-source experiments, developer micro-tools, and UI interaction labs created while exploring new technologies.",
        tags: ["AI agents", "Rust", "tRPC", "Figma"],
        liveUrl: "https://github.com/ibntofajjal",
        sourceUrl: "https://github.com/ibntofajjal",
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
      handle: "View Resume",
      href: "#resume",
      cursorText: "Resume",
      isExternal: false,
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
} as const;
