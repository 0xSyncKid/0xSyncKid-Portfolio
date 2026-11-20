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
  title: "Joynal Bin Tofajjal — Software Engineer",
  description: "Software Engineer turning complexity into clarity.",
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
