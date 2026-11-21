import React from "react";
import { HomeIcon, NotebookIcon, Globe } from "lucide-react";

const Icons = {
    globe: Globe,
    github: () => null,
    linkedin: () => null,
    x: () => null,
    email: () => null,
};

export const DATA = {
    name: "Joynal Bin Tofajjal",
    initials: "JBT",
    url: "https://joynal.bintofajjal.com",
    location: "Dhaka, Bangladesh",
    locationLink: "https://www.google.com/maps/place/dhaka",
    description:
        "Software Engineer passionate about creating innovative and user-friendly solutions for native platforms and the web.",
    summary: `I’m a full-stack software engineer who loves building clean, functional, and efficient web applications.

Over the years, I’ve worked with a wide range of tools and technologies, but I’m especially experienced with the MERN stack (MongoDB, Express, React, Node.js), PostgreSQL, Prisma TypeScript, and Go (Golang). Whether it’s designing smooth front-end experiences or building powerful back-end systems, I enjoy solving problems and creating things that work beautifully and perform well.

I care about writing code that’s clean and maintainable, and I always aim to deliver work that’s not only functional but also easy for teams to build on. I’m also a fan of good design — from intuitive UI to efficient user flows — and I try to bring that mindset into every project I work on.

When I’m not coding, you’ll probably find me exploring design, learning something new, or doing digital calligraphy.

If you’re looking for someone who’s reliable, collaborative, and genuinely cares about the work, I’d love to help bring your project to life.`,

    avatarUrl: "/joynal-bin-tofajjal-top.jpg",
    skills: [
        "Typescript",
        "Go",
        "Next.js",
        "React.js",
        "React Native",
        "Redux",
        "Vue.js",
        "Vuex",
        "Node.js",
        "Postgres",
        "Docker",
    ],
    gallery: [
        "/joynal-bin-tofajjal-headset.jpg",
        "/joynal-bin-tofajjal-bandarban-2.jpg",
        "/joynal-bin-tofajjal-bandarban.jpg",
        "/joynal-bin-tofajjal-cat-1.jpg",
        "/joynal-bin-tofajjal-setup.jpg",
        "/joynal-bin-tofajjal-cat-2.jpg",
        "/joynal-bin-tofajjal-reestify.jpg",
        "/joynal-bin-tofajjal-reestify-team.jpg",
        "/joynal-bin-tofajjal.jpg",
    ],
    navbar: [
        { href: "/", icon: HomeIcon, label: "Home" },
        { href: "/blog", icon: NotebookIcon, label: "Blog" },
    ],
    contact: {
        email: "joynal@bintofajjal.com",
        tel: "+8801636024193",
        social: {
            GitHub: {
                name: "GitHub",
                url: "https://github.com/ibntofajjal",
                icon: Icons.github,

                navbar: true,
            },
            LinkedIn: {
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/ibntofajjal/",
                icon: Icons.linkedin,

                navbar: true,
            },
            X: {
                name: "X",
                url: "https://x.com/ibntofajjal",
                icon: Icons.x,

                navbar: true,
            },
            email: {
                name: "Send Email",
                url: "mailto:joynal@bintofajjal.com",
                icon: Icons.email,

                navbar: true,
            },
        },
    },

    work: [
        {
            company: "Reestify",
            href: "https://reedify.com",
            badges: [],
            location: "On-Site",
            title: "Software Developer",
            logoUrl: "/reestify.png",
            start: "June 2023",
            end: "Continue",
            description: `I joined Reestify in 2023 as a React Developer, responsible for handling the frontend of several products, both internal and client-based. Over the past 1.5 years, I've worked extensively on the client product, which fortunately has a legacy codebase dating back to 2016, built with Vue2 and Laravel7. Why do I say "fortunately"? Because it provided me with a unique opportunity to learn Vue and Vuex for global state management, and to gain experience in working with and aligning with a legacy codebase. Currently, I also collaborate with the internal product team, further expanding my skill set.`,
        },
    ],

    education: [
        {
            school: "DCU, Dhaka",
            href: "https://www.nu.ac.bd/",
            degree: "Bachelor of Arts (BA) in Islamic Studies",
            logoUrl: "/DCU.png",
            start: "2022",
            end: "2026",
        },
        {
            school: "Model School and College, Sylhet",
            href: "https://www.sgmsc.edu.bd/home",
            degree: "Higher Secondary School Certificate (HSC)",
            logoUrl: "/SGMSC.png",
            start: "2020",
            end: "2021",
        },
        {
            school: "Police Line High School, Sylhet",
            href: "https://www.sylplhs.edu.bd/edu/index/en/",
            degree: "Secondary School Certificate (SSC)",
            logoUrl: "/PLHS.png",
            start: "2013",
            end: "2019",
        },
    ],

    projects: [
        {
            title: "Pagifye",
            href: "https://pagifye.com",
            dates: "Jan 2025 - Continue",
            active: true,
            description: `Contributed to the development and maintenance of the main platform and marketing site for Pagifye as part of the core team. \n\n
Built a complete custom Tailwind CSS component library, ensuring consistent UI/UX across the product. \n\n
Delivered features in collaboration with designers and backend developers while maintaining clean, scalable code.

`,
            technologies: [
                "NextJS",
                "TanStack Query",
                "Redux",
                "TailwindCSS",
                "HonoJS",
                "Drizzle",
                "PostgreSQL",
            ],
            links: [
                {
                    type: "Website",
                    href: "https://pagifye.com/",
                    icon: <Icons.globe className="size-3" />,
                },
            ],
            image: "/pagifye.png",
            video: "",
        },
        {
            title: "Siftr",
            href: "https://siftr.net",
            dates: "June 2025 - Continue",
            active: true,
            description: `Migrated buyerfinder.io as a sub-product into app.siftr.net, modernizing the stack to React and NestJS with MongoDB for improved scalability and performance. \n\n
Independently developed the frontend for two additional Siftr products, building reusable components, integrating APIs, and ensuring consistent UI/UX across the platform.
\n\nOccasionally contributed backend features in NestJS to support cross-product development and smooth collaboration with the backend team.
`,
            technologies: [
                "React",
                "TanStack Router",
                "TanStack Query",
                "PolyState",
                "TailwindCSS",
                "Turborepo",
                "Prisma",
                "Nestjs",
                "MongoDB",
            ],
            links: [
                {
                    type: "Landing Page",
                    href: "https://siftr.net",
                    icon: <Icons.globe className="size-3" />,
                },
                {
                    type: "Dashboard Application",
                    href: "https://app.siftr.net",
                    icon: <Icons.globe className="size-3" />,
                },
            ],
            image: "/siftr.png",
            video: "",
        },
        {
            title: "Buyer Finder",
            href: "https://buyerfinder.io",
            dates: "Sep 2023 (Archived)",
            active: true,
            description:
                "At buyerfinder.io, I had the opportunity to work with a legacy codebase, which was both a challenge and a valuable learning experience. The project allowed me to dive deep into maintaining and improving an older system while ensuring its continued functionality and performance. Working with the legacy codebase helped me sharpen my problem-solving skills, as I had to align modern solutions with the constraints and intricacies of the existing code. This experience not only enhanced my technical abilities but also gave me a deeper understanding of how to approach and work with legacy systems in a way that ensures both stability and future scalability.",
            technologies: ["Vue2", "Vuex", "MySQL", "Laravel", "TailwindCSS"],
            links: [
                {
                    type: "Website",
                    href: "https://buyerfinder.io",
                    icon: <Icons.globe className="size-3" />,
                },
            ],
            image: "/buyerfinder.png",
            video: "",
        },
        {
            title: "Amar Bangla",
            href: "https://chromewebstore.google.com/detail/amar-bangla-%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE/kpjkidckppgggdcnplcecjdfhofiedjb",
            dates: "March 2022 (Archived)",
            active: true,
            description: `Though Bengali is our mother tongue, many of us struggle with proper Bengali spelling and grammar. This weakness often hinders effective communication, especially in written form. To help overcome this challenge, I developed the "Amar Bangla - আমার বাংলা" Chrome extension. This tool serves as a comprehensive assistant for anyone looking to improve their Bengali writing skills.

      \n\nThe extension provides valuable information for each word you search, including the correct spelling, pronunciation, and etymology. It also offers insights into the word's source and terminology, helping users better understand its usage and history. Whether you're a beginner or looking to refine your skills, "Amar Bangla" is designed to be a reliable resource for enhancing your Bengali language proficiency.`,
            technologies: ["React", "Node", "Express", "Mongodb", "TailwindCSS"],
            links: [
                {
                    type: "Chrome Extension",
                    href: "https://chromewebstore.google.com/detail/amar-bangla-%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE/kpjkidckppgggdcnplcecjdfhofiedjb",
                    icon: <Icons.globe className="size-3" />,
                },
            ],
            image: "/amarbangla.png",
            video: "",
        },
        {
            title: "Arabic–Bangla Dictionary",
            href: "https://al-mufradat.vercel.app/",
            dates: "Sep 2025",
            active: true,
            description: `Instantly find Arabic words with precise Bangla meanings—making your study, research, and daily learning smoother than ever.\n\nWhy use Al-Mufradat?\n\n🔍 Quick Lookup – Instantly find meanings while you browse\n\n✅ Reliable Meanings – Accurate translations from Majmoo Al-Wafi\n\n📖 Study-Friendly – Perfect for Quran, Hadith, Islamic texts, and Arabic learning\n\n⏱ Time-Saving – No need to flip through books or search endlessly online\n\nMake your Arabic learning journey simple, accurate, and efficient—all in one place.
`,
            technologies: [
                "React",
                "Node",
                "Express",
                "Mongodb",
                "TailwindCSS",
                "Plasmo",
                "Typescript",
                "TanStack Router",
                "TanStack Query",
            ],
            links: [
                {
                    type: "Website",
                    href: "https://al-mufradat.vercel.app/",
                    icon: <Icons.globe className="size-3" />,
                },
                {
                    type: "Chrome Extension",
                    href: "https://chromewebstore.google.com/detail/al-mufradat/ejjhlbndnibhhgfjihilfgileampkmjm?utm_source=item-share-cb",
                    icon: <Icons.globe className="size-3" />,
                },
            ],
            image: "/almufradat.png",
            video: "",
        },
    ],
} as const;