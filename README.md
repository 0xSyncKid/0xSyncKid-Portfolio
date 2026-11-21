# ✦ Creative Portfolio Template

A modern, high-performance, and visually distinctive personal portfolio template built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

Featuring an **iPhone Dynamic Island navigation bar**, interactive sticker cutting mats, expanding project accordions, bento-grid toolkit sections with daily driver indicators, seamless tech marquees, and a **centralized data architecture** for effortless customization.

---

## ✨ Features

- 🏝️ **iPhone Dynamic Island Navbar**: Unified mobile & desktop experience featuring Apple-style spring physics (`cubic-bezier(0.16, 1, 0.3, 1)`), liquid size morphing, live availability indicator, and full menu command hub.
- 🎯 **100% Centralized Content (`app/data/portfolio.ts`)**: Update your bio, projects, skills, social links, contact aliases, and SEO settings from one single file without touching component code.
- 📁 **Interactive Project Accordions**: Shipped work showcase featuring expandable case studies, technology badges, live preview buttons, and green cutting mat artwork.
- 🧰 **Bento Grid Toolkit & Daily Drivers**: Categorized skill pills (Frontend, Backend, Cloud & Infra, Design) with filled/outlined chips to distinguish your daily drivers from explored tools.
- 🔄 **Infinite Fading Tech Marquee**: Edge-masked horizontal scrolling track with automatic reduced-motion safeguard (`prefers-reduced-motion: reduce`).
- 🎨 **Creative Sticker Header & Footer**: Organic physical workshop aesthetic featuring stickers, rimless glasses, Nokia phone, and Uno cards.
- 💬 **Interactive Contact Form**: Standard messaging or secret anonymous mode with fun alias shuffling.
- 🚀 **Next-Gen SEO Suite**:
  - Dynamic OpenGraph cards (`/opengraph-image`)
  - Google Rich Results JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ItemList`)
  - Auto-generated `/sitemap.xml` and `/robots.txt`
  - Web App Manifest (`/manifest.webmanifest`)
- 🖱️ **Custom Cursor & Smooth Scrollbar**: Physics-based responsive cursor that dynamically reflects hover targets (`data-cursor-text`).

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/your-username/creative-portfolio.git
cd creative-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to preview your portfolio.

---

## ⚙️ How to Customize (3-Minute Setup)

All website content lives in a single configuration file:
👉 **[`app/data/portfolio.ts`](app/data/portfolio.ts)**

### 1. Personal & Hero Information
Open `app/data/portfolio.ts` and edit the `personal` and `hero` objects:
```ts
export const DATA = {
  personal: {
    name: "Your Name",
    shortName: "YourName",
    title: "Software Engineer",
    subtitle: "Software Engineer · Full-Stack & UI",
    punchline: "turning complexity into clarity.",
    avatar: "/site-material/PNG/profile.png",
    email: "your.email@example.com",
    url: "https://your-domain.com",
    status: {
      available: true,
      badge: "Available for work",
      banner: "Available for new roles & projects",
    },
  },
  hero: {
    greeting: "Hello",
    role: "Software Engineer",
    punchline: "turning complexity into clarity.",
    description: "From figuring out what's worth solving to obsessing over the tiniest details. Previously a **Software Engineer at Startup**",
  },
  // ...
};
```

> **💡 Markdown Bold Tip**: Wrap any words in `**double asterisks**` inside `description` or `about.paragraphs` to automatically format them with semibold highlight weight!

### 2. Projects & Shipped Work
Add, edit, or reorder your projects in `DATA.projects.items`:
```ts
projects: {
  label: "04 / shipped",
  items: [
    {
      id: "project-slug",
      number: "01",
      name: "Project Name",
      year: "2025",
      description: "One or two sentences on the problem, role, and outcome.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      liveUrl: "https://your-project.com",
      sourceUrl: "https://github.com/your-username/project",
    },
  ],
}
```

### 3. Skills & Toolkit
Update your technical stack and indicate which ones are your daily drivers:
```ts
toolkit: {
  frontend: {
    number: "01",
    title: "Frontend",
    icon: "🎨",
    items: [
      { name: "TypeScript", isDailyDriver: true },
      { name: "Next.js", isDailyDriver: true },
      { name: "React", isDailyDriver: true },
      { name: "Zustand", isDailyDriver: false },
    ],
  },
  // ...
  exploring: ["AI agents", "Rust", "Edge runtimes"],
  marquee: ["React", "TypeScript", "Next.js", "Docker", "AWS", "PostgreSQL"],
}
```

### 4. Replace Images & Brand Assets
Place your photos or custom artwork in `public/site-material/PNG/`:
- **`profile.png`**: Your circular avatar used in the Dynamic Island navbar, OpenGraph card, and favicon.
- **`joynal_bin_tofajjal-picture.png`**: About section portrait.

---

## 🛠️ Project Structure

```text
├── app/
│   ├── components/
│   │   ├── home/           # Page sections (Header, About, Skills, Projects, Contact, Social)
│   │   ├── layout/         # Shell components (Dynamic Island Navbar, Sticker Footer)
│   │   ├── ui/             # Reusable primitives (Buttons, Custom Cursor, FormattedText)
│   │   └── icons/          # Social & brand SVGs (GitHub, LinkedIn, X, Mail)
│   ├── data/
│   │   └── portfolio.ts    # 🌟 Centralized data source of truth
│   ├── opengraph-image.tsx # Dynamic Open Graph card generator
│   ├── manifest.ts         # PWA Web App Manifest
│   ├── sitemap.ts          # Auto-generated XML Sitemap
│   ├── robots.ts           # Auto-generated Robots.txt
│   ├── globals.css         # Tailwind v4 styles, tokens & keyframe animations
│   ├── layout.tsx          # Global HTML shell, SEO metadata & JSON-LD
│   └── page.tsx            # Main one-page portfolio layout
├── public/                 # Static assets & sticker artwork
└── README.md
```

---

## 🌐 Deployment

Deploy instantly to [Vercel](https://vercel.com) with zero configuration:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub.
2. Import the repository into Vercel.
3. (Optional) Set the environment variable:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://your-portfolio.com
   ```
4. Click **Deploy**.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
