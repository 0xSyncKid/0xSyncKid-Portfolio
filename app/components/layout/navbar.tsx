"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      {/* Top Notch Display Container */}
      <div
        className={`relative pointer-events-auto flex items-center gap-2.5 sm:gap-4 md:gap-6 px-4 sm:px-6 py-2.5 sm:py-3 rounded-b-[20px] sm:rounded-b-[26px] bg-white/60 dark:bg-[#18181b]/60 backdrop-blur-2xl saturate-180 border-b border-x border-black/[0.08] dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all duration-300 ${
          scrolled
            ? "py-2 sm:py-2.5 bg-white/75 dark:bg-[#18181b]/75 shadow-[0_12px_36px_rgba(0,0,0,0.1)]"
            : ""
        }`}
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
          <div className="w-6 h-6 rounded-full bg-black/[0.07] dark:bg-white/10 flex items-center justify-center text-[12px] font-bold text-[#222222] dark:text-white group-hover:bg-[var(--claude-color,#DE7356)] group-hover:text-white transition-colors duration-200 shadow-xs">
            J
          </div>
          <span className="hidden sm:inline text-[13px] font-semibold text-[#222222] dark:text-white tracking-tight group-hover:text-black dark:group-hover:text-white">
            Joynal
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
            href="#about"
            data-cursor-text="About"
            className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
          >
            About
          </Link>
          <Link
            href="#experience"
            data-cursor-text="Experience"
            className="hidden md:inline-block px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
          >
            Experience
          </Link>
          <Link
            href="#contact"
            data-cursor-text="Contact"
            className="hidden sm:inline-block px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-[13px] font-medium text-[#222222]/70 dark:text-white/70 hover:text-[#222222] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all duration-150"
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
  );
};
