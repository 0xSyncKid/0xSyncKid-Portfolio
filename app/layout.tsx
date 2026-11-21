import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono, Geist } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "./components/ui/custom-cursor";
import { CustomScrollbar } from "./components/ui/custom-scrollbar";
import { Navbar } from "./components/layout/navbar";
import { cn } from "@/lib/utils";
import { DATA } from "@/app/data";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f3" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || DATA.personal.url
  ),
  title: {
    default: `${DATA.personal.name} — ${DATA.personal.title}`,
    template: `%s | ${DATA.personal.name}`,
  },
  description: `${DATA.personal.title} ${DATA.personal.punchline} Crafting high-performance web applications, delightful user experiences, and scalable backend architecture.`,
  applicationName: `${DATA.personal.name} Portfolio`,
  category: "technology",
  classification: "Software Engineering Portfolio",
  referrer: "origin-when-cross-origin",
  authors: [
    { name: DATA.personal.name, url: DATA.social.find((s) => s.id === "github")?.href || DATA.personal.url },
  ],
  generator: "Next.js",
  keywords: [
    DATA.personal.name,
    DATA.personal.title,
    "Software Engineer Portfolio",
    "Full-Stack Developer",
    "Frontend Engineer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "Creative Developer",
    "Web Developer",
    "UI/UX Design",
    "Bangladesh Developer",
    "Software Architecture",
  ],
  creator: DATA.personal.name,
  publisher: DATA.personal.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${DATA.personal.name} — ${DATA.personal.title}`,
    title: `${DATA.personal.name} — ${DATA.personal.title}`,
    description: `${DATA.personal.title} ${DATA.personal.punchline} Crafting high-performance web applications, delightful user experiences, and scalable systems.`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${DATA.personal.name} — ${DATA.personal.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DATA.personal.name} — ${DATA.personal.title}`,
    description: `${DATA.personal.title} ${DATA.personal.punchline} Crafting high-performance web applications, delightful user experiences, and scalable systems.`,
    creator: "@ibntofajjal",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: DATA.personal.avatar,
  },
  manifest: "/manifest.webmanifest",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DATA.personal.url}/#person`,
      name: DATA.personal.name,
      givenName: "Joynal",
      familyName: "Bin Tofajjal",
      url: DATA.personal.url,
      image: `${DATA.personal.url}${DATA.personal.avatar}`,
      jobTitle: DATA.personal.title,
      description: `${DATA.personal.title} ${DATA.personal.punchline}`,
      email: DATA.personal.email,
      sameAs: [
        DATA.social.find((s) => s.id === "github")?.href || "",
        DATA.social.find((s) => s.id === "linkedin")?.href || "",
        DATA.social.find((s) => s.id === "x")?.href || "",
      ].filter(Boolean),
      knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
        "Cloud & Infrastructure",
        "Full-Stack Web Development",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${DATA.personal.url}/#website`,
      url: DATA.personal.url,
      name: `${DATA.personal.name} — ${DATA.personal.title}`,
      description: `${DATA.personal.title} ${DATA.personal.punchline}`,
      publisher: {
        "@id": `${DATA.personal.url}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${DATA.personal.url}/#profile`,
      url: DATA.personal.url,
      name: `${DATA.personal.name} Profile`,
      isPartOf: {
        "@id": `${DATA.personal.url}/#website`,
      },
      mainEntity: {
        "@id": `${DATA.personal.url}/#person`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${DATA.personal.url}/#projects`,
      name: "Featured Projects & Selected Work",
      itemListElement: DATA.projects.items.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.description,
          url: project.liveUrl || DATA.personal.url,
          keywords: project.tags.join(", "),
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        plusJakartaSans.variable,
        geistMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <head>
        {/* Ensures the website always defaults to light theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{localStorage.removeItem('theme');document.documentElement.classList.remove('dark');document.documentElement.removeAttribute('data-theme');}catch(e){}`,
          }}
        />
        {/* Structured Data (Schema.org) for Search Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(JSON_LD),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        <CustomScrollbar />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
