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
