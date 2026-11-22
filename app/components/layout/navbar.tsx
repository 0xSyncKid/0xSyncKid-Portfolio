"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Sparkles,
  Terminal,
  User,
  Briefcase,
  Send,
  GitCommit,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DATA } from "@/app/data";
import { GithubLogoIcon } from "../icons/github";
import { LinkedinIcon } from "../icons/linkedin";
import { XTwitterIcon } from "../icons/x";
import { ResumeIcon } from "../icons/resume";

const NAV_ICON_MAP: Record<string, typeof Sparkles> = {
  projects: Sparkles,
  skills: Terminal,
  activity: GitCommit,
  about: User,
  experience: Briefcase,
  contact: Send,
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [expandedHeight, setExpandedHeight] = useState<number>(540);
  const contentRef = useRef<HTMLDivElement>(null);

  // Track responsive screen size
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 640);
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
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

  // Close island on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Smooth scroll handler for menu items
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
      {/* BACKDROP BLUR OVERLAY */}
      <div
        className={cn(
          "fixed inset-0 bg-black/45 backdrop-blur-md z-45 transition-opacity duration-300",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* DYNAMIC ISLAND CONTAINER (UNIFIED MOBILE & DESKTOP) */}
      <div className="fixed top-2.5 sm:top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto select-none">
        <div
          onClick={() => {
            if (!isOpen) setIsOpen(true);
          }}
          style={{
            width: isOpen
              ? isDesktop
                ? "480px"
                : "min(calc(100vw - 24px), 380px)"
              : isDesktop
                ? "290px"
                : "235px",
            height: isOpen ? `${expandedHeight}px` : isDesktop ? "44px" : "42px",
            borderRadius: isOpen ? (isDesktop ? "32px" : "28px") : "9999px",
            transition:
              "width 420ms cubic-bezier(0.16, 1, 0.3, 1), height 420ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 420ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 420ms ease, background-color 300ms ease",
          }}
          className={cn(
            "relative overflow-hidden bg-[#0a0a0c] text-white border border-white/[0.14]",
            "shadow-[0_12px_44px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]",
            !isOpen &&
            "cursor-pointer hover:border-white/30 hover:shadow-[0_16px_48px_rgba(0,0,0,0.75)] active:scale-95 transition-transform duration-150"
          )}
          data-cursor-text={isOpen ? undefined : "Open Menu"}
        >
          {/* COLLAPSED ISLAND PILL CONTENT */}
          <div
            className={cn(
              "w-full h-full px-3 sm:px-3.5 flex items-center justify-between transition-opacity duration-200",
              isOpen ? "opacity-0 pointer-events-none absolute inset-0" : "opacity-100"
            )}
          >
            {/* Left Brand Cue */}
            <div className="flex items-center gap-2">
              <div className="relative w-5 h-5 rounded-full overflow-hidden shadow-sm ring-1 ring-white/20 shrink-0">
                <Image
                  src={DATA.personal.avatar}
                  alt={DATA.personal.shortName}
                  fill
                  className="object-cover"
                  sizes="20px"
                />
              </div>
              <span className="text-[12.5px] sm:text-[13px] font-semibold text-white tracking-tight">
                ~/ {DATA.personal.shortName} {isDesktop && "✨"}
              </span>
            </div>

            {/* Right Status & Expand Chevron */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.08] text-[11px] text-white/90">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span className="font-medium text-[11px]">
                  {isDesktop ? DATA.personal.status.badge : DATA.personal.status.label}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/60" />
            </div>
          </div>

          {/* EXPANDED ISLAND CONTENT TRAY */}
          <div
            ref={contentRef}
            className={cn(
              "w-full p-4 sm:p-5 flex flex-col gap-3 sm:gap-3.5 transition-all duration-300",
              isOpen
                ? "opacity-100 translate-y-0 delay-75"
                : "opacity-0 -translate-y-3 pointer-events-none absolute top-0 left-0 right-0"
            )}
          >
            {/* Header: Profile + Close Button */}
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden shadow-sm ring-2 ring-white/15 shrink-0 bg-white/5">
                  <Image
                    src={DATA.personal.avatar}
                    alt={DATA.personal.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <div className="text-[14px] sm:text-[15px] font-semibold text-white tracking-tight leading-tight">
                    {DATA.personal.name}
                  </div>
                  <div className="text-[11px] sm:text-[11.5px] text-white/50 font-medium">
                    {DATA.personal.subtitle}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {isDesktop && (
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-white/50 font-mono">
                    Esc
                  </span>
                )}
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
            </div>

            {/* Live Availability Banner */}
            <div className="flex items-center justify-between px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-[14px] bg-white/[0.05] border border-white/5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-medium text-white/90">
                  {DATA.personal.status.banner}
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-400/10">
                Live
              </span>
            </div>

            {/* Full Menus Navigation Links */}
            <nav className="flex flex-col gap-1 sm:gap-1.5">
              {DATA.navigation.map((item) => {
                const Icon = NAV_ICON_MAP[item.id] || Sparkles;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    data-cursor-text={item.label}
                    className="group flex items-center justify-between px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-[16px] bg-white/[0.02] hover:bg-white/[0.08] active:bg-white/[0.12] active:scale-[0.98] border border-transparent hover:border-white/10 transition-all duration-150 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-[10px] bg-white/10 flex items-center justify-center text-white/80 group-hover:text-[var(--claude-color,#f4430c)] group-hover:bg-white/15 transition-colors">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <div>
                        <div className="text-[13.5px] sm:text-[14px] font-semibold text-white tracking-tight group-hover:text-[var(--claude-color,#f4430c)] transition-colors">
                          {item.label}
                        </div>
                        <div className="text-[10.5px] sm:text-[11px] text-white/45">
                          {item.sublabel}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-white/35 font-medium">
                        {item.number}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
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
                className="flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-3 rounded-full bg-[var(--claude-color,#f4430c)] hover:opacity-90 active:scale-[0.98] text-white font-semibold text-[12.5px] sm:text-[13px] tracking-tight shadow-md transition-all cursor-pointer"
              >
                <span>Let&apos;s Build Together</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div className="flex items-center gap-1">
                <a
                  href={DATA.personal.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Resume"
                  data-cursor-text="Resume"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <ResumeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href={DATA.social.find((s) => s.id === "github")?.href || "https://github.com/ibntofajjal"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  data-cursor-text="GitHub"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <GithubLogoIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href={DATA.social.find((s) => s.id === "linkedin")?.href || "https://linkedin.com/in/ibntofajjal"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  data-cursor-text="LinkedIn"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href={DATA.social.find((s) => s.id === "x")?.href || "https://x.com/ibntofajjal"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X / Twitter"
                  data-cursor-text="X"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <XTwitterIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
