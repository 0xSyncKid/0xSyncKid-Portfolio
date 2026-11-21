import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono, Geist } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "./components/ui/custom-cursor";
import { CustomScrollbar } from "./components/ui/custom-scrollbar";
import { Navbar } from "./components/layout/navbar";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://joynal.dev"
  ),
  title: {
    default: "Joynal Bin Tofajjal — Software Engineer",
    template: "%s | Joynal Bin Tofajjal",
  },
  description:
    "Software Engineer turning complexity into clarity. Crafting high-performance web applications, delightful user experiences, and scalable backend architecture.",
  applicationName: "Joynal Bin Tofajjal Portfolio",
  authors: [
    { name: "Joynal Bin Tofajjal", url: "https://github.com/ibntofajjal" },
  ],
  generator: "Next.js",
  keywords: [
    "Joynal Bin Tofajjal",
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Engineer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "Creative Portfolio",
    "Web Developer",
    "UI/UX Design",
  ],
  creator: "Joynal Bin Tofajjal",
  publisher: "Joynal Bin Tofajjal",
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
    siteName: "Joynal Bin Tofajjal — Software Engineer",
    title: "Joynal Bin Tofajjal — Software Engineer",
    description:
      "Software Engineer turning complexity into clarity. Crafting high-performance web applications, delightful user experiences, and scalable systems.",
    images: [
      {
        url: "/site-material/PNG/profile.png",
        width: 800,
        height: 800,
        alt: "Joynal Bin Tofajjal — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joynal Bin Tofajjal — Software Engineer",
    description:
      "Software Engineer turning complexity into clarity. Crafting high-performance web applications, delightful user experiences, and scalable systems.",
    creator: "@ibntofajjal",
    images: ["/site-material/PNG/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/site-material/PNG/profile.png",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://joynal.dev/#person",
      name: "Joynal Bin Tofajjal",
      url: "https://joynal.dev",
      image: "https://joynal.dev/site-material/PNG/profile.png",
      jobTitle: "Software Engineer",
      sameAs: [
        "https://github.com/ibntofajjal",
        "https://linkedin.com/in/ibntofajjal",
        "https://x.com/ibntofajjal",
      ],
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
    },
    {
      "@type": "WebSite",
      "@id": "https://joynal.dev/#website",
      url: "https://joynal.dev",
      name: "Joynal Bin Tofajjal — Software Engineer",
      publisher: {
        "@id": "https://joynal.dev/#person",
      },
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
