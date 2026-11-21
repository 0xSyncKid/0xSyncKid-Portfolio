"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Sparkles,
  Terminal,
  User,
  Briefcase,
  Send,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GithubLogoIcon } from "../icons/github";
import { LinkedinIcon } from "../icons/linkedin";
import { XTwitterIcon } from "../icons/x";

const NAV_ITEMS = [
  {
    id: "projects",
    label: "Projects",
    sublabel: "Selected Work & Shipped",
    href: "#projects",
    number: "01",
    icon: Sparkles,
  },
  {
    id: "skills",
    label: "Toolkit",
    sublabel: "Tech Stack & Daily Drivers",
    href: "#skills",
    number: "02",
    icon: Terminal,
  },
  {
    id: "about",
    label: "About Me",
    sublabel: "Background & Philosophy",
    href: "#about",
    number: "03",
    icon: User,
  },
  {
    id: "experience",
    label: "Experience",
    sublabel: "Companies & Clients",
    href: "#experience",
    number: "04",
    icon: Briefcase,
  },
  {
    id: "contact",
    label: "Contact",
    sublabel: "Let's Build Together",
    href: "#contact",
    number: "05",
    icon: Send,
  },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [expandedHeight, setExpandedHeight] = useState<number>(540);
  const contentRef = useRef<HTMLDivElement>(null);

  // Monitor scroll for desktop notch styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Measure dynamic content height for fluid spring expansion
  useEffect(() => {
    if (!contentRef.current) return;

    const updateHeight = () => {
      if (contentRef.current) {
        const height = contentRef.current.scrollHeight;
        if (height > 0) {
          setExpandedHeight(height);
        }
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    resizeObserver.observe(contentRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Close island on Escape or screen resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Smooth scroll handler for mobile menu items
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsOpen(false);
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* MOBILE BACKDROP BLUR OVERLAY */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-md z-45 transition-opacity duration-300 sm:hidden",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* MOBILE: IPHONE DYNAMIC ISLAND */}
      <div className="fixed top-2.5 left-1/2 -translate-x-1/2 z-50 sm:hidden pointer-events-auto select-none">
        <div
          onClick={() => {
            if (!isOpen) setIsOpen(true);
          }}
          style={{
            width: isOpen ? "min(calc(100vw - 24px), 380px)" : "235px",
            height: isOpen ? `${expandedHeight}px` : "42px",
            borderRadius: isOpen ? "30px" : "9999px",
            transition:
              "width 420ms cubic-bezier(0.16, 1, 0.3, 1), height 420ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 420ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 420ms ease, background-color 300ms ease",
          }}
          className={cn(
            "relative overflow-hidden bg-[#0a0a0c] text-white border border-white/[0.14]",
            "shadow-[0_12px_44px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]",
            !isOpen && "cursor-pointer active:scale-95 transition-transform duration-150"
          )}
          data-cursor-text={isOpen ? undefined : "Open Menu"}
        >
          {/* COLLAPSED ISLAND PILL CONTENT */}
          <div
            className={cn(
              "w-full h-[42px] px-3.5 flex items-center justify-between transition-opacity duration-200",
              isOpen ? "opacity-0 pointer-events-none absolute inset-0" : "opacity-100"
            )}
          >
            {/* Left Brand Cue */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[var(--claude-color,#f4430c)] flex items-center justify-center text-[10px] font-bold text-white shadow-sm ring-1 ring-white/20">
                J.
              </div>
              <span className="text-[12.5px] font-semibold text-white tracking-tight">
                Joynal
              </span>
            </div>

            {/* Right Status & Expand Chevron */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.08] text-[11px] text-white/90">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span className="font-medium text-[11px]">Available</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/60 animate-bounce" />
            </div>
          </div>

          {/* EXPANDED ISLAND CONTENT TRAY */}
          <div
            ref={contentRef}
            className={cn(
              "w-full p-4 flex flex-col gap-3 transition-all duration-300",
              isOpen
                ? "opacity-100 translate-y-0 delay-75"
                : "opacity-0 -translate-y-3 pointer-events-none absolute top-0 left-0 right-0"
            )}
          >
            {/* Header: Profile + Close Button */}
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[var(--claude-color,#f4430c)] flex items-center justify-center text-[12px] font-bold text-white shadow-sm ring-2 ring-white/10">
                  J.
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-white tracking-tight leading-tight">
                    Joynal Bin Tofajjal
                  </div>
                  <div className="text-[11px] text-white/50 font-medium">
                    Software Engineer
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                data-cursor-text="Close"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Availability Banner */}
            <div className="flex items-center justify-between px-3 py-1.5 rounded-[14px] bg-white/[0.05] border border-white/5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11.5px] font-medium text-white/90">
                  Available for new roles & projects
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-400/10">
                Open
              </span>
            </div>

            {/* Full Menus Navigation Links */}
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    data-cursor-text={item.label}
                    className="group flex items-center justify-between px-3 py-2 rounded-[16px] bg-white/[0.02] hover:bg-white/[0.08] active:bg-white/[0.12] active:scale-[0.98] border border-transparent hover:border-white/10 transition-all duration-150"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-[10px] bg-white/10 flex items-center justify-center text-white/80 group-hover:text-[var(--claude-color,#f4430c)] group-hover:bg-white/15 transition-colors">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[13.5px] font-semibold text-white tracking-tight group-hover:text-[var(--claude-color,#f4430c)] transition-colors">
                          {item.label}
                        </div>
                        <div className="text-[10.5px] text-white/45">
                          {item.sublabel}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-white/35 font-medium">
                        {item.number}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </a>
                );
              })}
            </nav>

            {/* Bottom Actions & Social Icons */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                data-cursor-text="Say Hi"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-[var(--claude-color,#f4430c)] hover:opacity-90 active:scale-[0.98] text-white font-semibold text-[12.5px] tracking-tight shadow-md transition-all cursor-pointer"
              >
                <span>Let&apos;s Build Together</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div className="flex items-center gap-1">
                <a
                  href="https://github.com/ibntofajjal"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  data-cursor-text="GitHub"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <GithubLogoIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://linkedin.com/in/ibntofajjal"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  data-cursor-text="LinkedIn"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://x.com/ibntofajjal"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X / Twitter"
                  data-cursor-text="X"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <XTwitterIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP NOTCH NAVBAR (hidden on mobile, visible on sm:) */}
      <header className="fixed top-0 left-0 right-0 z-50 hidden sm:flex justify-center pointer-events-none">
        <div
          className={cn(
            "relative pointer-events-auto flex items-center gap-2.5 sm:gap-4 md:gap-5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-b-[20px] sm:rounded-b-[26px] bg-white/60 dark:bg-[#18181b]/60 backdrop-blur-2xl saturate-180 border-b border-x border-black/[0.08] dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all duration-300",
            scrolled && "py-2 sm:py-2.5 bg-white/75 dark:bg-[#18181b]/75 shadow-[0_12px_36px_rgba(0,0,0,0.1)]"
          )}
        >
          {/* Left Ear SVG (Apple-style Inverted Notch Curve) */}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="absolute top-0 -left-[12px] pointer-events-none fill-white/60 dark:fill-[#18181b]/60"
            aria-hidden="true"
          >
            <path d="M0 0 C6.627 0 12 5.373 12 12 V0 H0 Z" />
          </svg>

          {/* Right Ear SVG (Apple-style Inverted Notch Curve) */}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="absolute top-0 -right-[12px] pointer-events-none fill-white/60 dark:fill-[#18181b]/60"
            aria-hidden="true"
          >
            <path d="M12 0 C5.373 0 0 5.373 0 12 V0 H12 Z" />
          </svg>

          {/* Brand Monogram */}
          <Link
            href="/"
            data-cursor-text="Home"
            className="flex items-center gap-2 group select-none"
          >
            <span className="text-[13px] font-semibold text-[#222222] dark:text-white tracking-tight group-hover:text-black dark:group-hover:text-white">
              ~/ Joynal ✨
            </span>
          </Link>

          {/* Divider */}
          <div className="w-px h-3.5 bg-black/10 dark:bg-white/15" />

          {/* Navigation Links */}
          <nav className="flex items-center gap-0.5 sm:gap-1">
            <Link
              href="#projects"
              data-cursor-text="Projects"
              className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
            >
              Projects
            </Link>
            <Link
              href="#skills"
              data-cursor-text="Toolkit"
              className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
            >
              Toolkit
            </Link>
            <Link
              href="#about"
              data-cursor-text="About"
              className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
            >
              About
            </Link>
            <Link
              href="#experience"
              data-cursor-text="Experience"
              className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
            >
              Experience
            </Link>
            <Link
              href="#contact"
              data-cursor-text="Contact"
              className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
            >
              Contact
            </Link>
          </nav>

          {/* Divider */}
          <div className="w-px h-3.5 bg-black/10 dark:bg-white/15" />

          {/* Live Availability Status */}
          <a
            href="#contact"
            data-cursor-text="Say Hi"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-[#222222] dark:text-white text-[11px] sm:text-[12px] font-medium transition-all duration-150 border border-black/[0.06] dark:border-white/5 select-none"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="hidden lg:inline text-[#222222]/85 dark:text-white/90">
              Available for work
            </span>
            <span className="lg:hidden text-[#222222]/85 dark:text-white/90">
              Available
            </span>
          </a>
        </div>
      </header>
    </>
  );
};
