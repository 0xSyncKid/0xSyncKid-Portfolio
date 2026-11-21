"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface ToolkitItem {
  name: string;
  icon: string;
}

export interface AboutCardItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface AboutBentoProps {
  imageSrc?: string;
  imageAlt?: string;
  designation?: string;
  experience?: string;
  location?: string;
  education?: string;
  educationNote?: string;
  email?: string;
  toolkit?: ToolkitItem[];
  cards?: AboutCardItem[];
  className?: string;
}

const DEFAULT_TOOLKIT: ToolkitItem[] = [
  { name: "Figma", icon: "/site-material/PNG/figma.png" },
  { name: "VS Code", icon: "/site-material/PNG/vs-code.png" },
  { name: "Figr", icon: "/site-material/PNG/figr.png" },
  { name: "Notion", icon: "/site-material/PNG/notion.png" },
  { name: "Claude", icon: "/site-material/PNG/ckaude.png" },
  { name: "Gemini", icon: "/site-material/PNG/gemini.png" },
  { name: "Claude Code", icon: "/site-material/PNG/caude-code.png" },
];

export const AboutBento: React.FC<AboutBentoProps> = ({
  imageSrc = "/site-material/PNG/joynal_bin_tofajjal-picture.png",
  imageAlt = "Joynal Bin Tofajjal",
  designation = "Software Engineer",
  experience = "4+ Years",
  location = "Bangladesh",
  education = "Islamic Studies",
  educationNote = "",
  email = "joynal.tsx@gmail.com",
  toolkit = DEFAULT_TOOLKIT,
  cards,
  className = "",
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const defaultCards: AboutCardItem[] = [
    {
      id: "about-reading",
      title: "Beyond the Code",
      description:
        "Tinkering with side projects, exploring new tech stacks, and learning something new every day. Coffee is always involved.",
      icon: (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[var(--claude-color,#f4430c)] transition-colors duration-200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="none" d="M0 0h24v24H0z" />
          <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2M6 4h5v8l-2.5-1.5L6 12z" />
        </svg>
      ),
    },
    {
      id: "about-open",
      title: "Open to Opportunities",
      description:
        "Available for full-time Software Engineering & Founding Engineer roles across high-impact teams worldwide.",
      icon: (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[var(--claude-color,#f4430c)] transition-colors duration-200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="none" d="M0 0h24v24H0z" />
          <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2m-6 0h-4V4h4z" />
        </svg>
      ),
    },
  ];

  const displayCards = cards || defaultCards;
  const marqueeToolkit = [...toolkit, ...toolkit, ...toolkit];

  return (
    <div className={`w-full flex flex-col gap-3.5 sm:gap-4 ${className}`.trim()}>
      {/* Top Bento Row: Photo + Dark Info Card */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr] gap-3.5 sm:gap-4 items-stretch">
        {/* Photo Card */}
        <div
          data-cursor-kind="about"
          data-cursor-id="about-photo"
          className="relative rounded-lg overflow-hidden bg-white dark:bg-[#1a1a1f] shadow-[0px_2px_9px_0px_rgba(0,0,0,0.05)] border border-black/[0.06] dark:border-white/10 aspect-[3/4] md:aspect-auto min-h-[300px] md:min-h-full"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover object-center select-none"
            priority
          />
        </div>

        {/* Info Card (Dark) */}
        <div
          data-cursor-kind="about"
          className="rounded-lg bg-[var(--secondary,#222222)] dark:bg-[#18181c] border border-black/10 dark:border-white/10 text-white p-4 sm:p-5 flex flex-col justify-between shadow-[0px_2px_9px_0px_rgba(0,0,0,0.05)] overflow-hidden"
        >
          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Designation */}
            <div>
              <div className="text-[11px] font-semibold text-white/50 tracking-[0.05em] mb-1">
                Designation
              </div>
              <div className="text-[15px] sm:text-[16px] font-semibold text-white">
                {designation}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="text-[11px] font-semibold text-white/50 tracking-[0.05em] mb-1">
                Experience
              </div>
              <div className="text-[15px] sm:text-[16px] font-semibold text-white">
                {experience}
              </div>
            </div>

            {/* Location */}
            <div>
              <div className="text-[11px] font-semibold text-white/50 tracking-[0.05em] mb-1">
                Location
              </div>
              <div className="text-[15px] sm:text-[16px] font-semibold text-white">
                {location}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="text-[11px] font-semibold text-white/50 tracking-[0.05em] mb-1">
                Education
              </div>
              <div className="text-[15px] sm:text-[16px] font-semibold text-white">
                {education}{" "}
                {educationNote && (
                  <span className="font-medium whitespace-nowrap text-white/65 text-[14px]">
                    {educationNote}
                  </span>
                )}
              </div>
            </div>

            {/* Email (Full Width) */}
            <div className="col-span-2">
              <div className="text-[11px] font-semibold text-white/50 tracking-[0.05em] mb-1">
                Email
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${email}`}
                  data-cursor-kind="contact"
                  className="text-[15px] sm:text-[16px] font-semibold text-white hover:text-[var(--claude-color,#f4430c)] transition-colors truncate"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor-kind="copy"
                  className="relative p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-copy"
                    aria-hidden="true"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  {copied && (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] font-semibold bg-white text-[#222222] rounded shadow-md pointer-events-none whitespace-nowrap">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Toolkit Marquee Section */}
          <div className="mt-5 pt-3 border-t border-white/10">
            <div className="text-[11px] font-semibold text-white/50 tracking-[0.05em] mb-2.5">
              My Toolkit
            </div>
            <div
              data-cursor-kind="toolkit"
              className="overflow-hidden relative select-none"
            >
              {/* Fade masks */}
              <div className="absolute inset-y-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-[var(--secondary,#222222)] to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-[var(--secondary,#222222)] to-transparent z-10" />

              {/* Sliding Track */}
              <div className="animate-marquee flex items-center gap-2">
                {marqueeToolkit.map((item, idx) => (
                  <div
                    key={idx}
                    title={item.name}
                    className="w-[44px] h-[44px] rounded-[4px] shrink-0 overflow-hidden bg-white/[0.08] flex items-center justify-center p-1.5 hover:bg-white/[0.14] transition-colors"
                  >
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        {displayCards.map((card) => (
          <div
            key={card.id}
            data-cursor-kind="info"
            data-cursor-id={card.id}
            className="group bg-white dark:bg-[#1a1a1f] rounded-lg p-4 sm:p-5 pb-5 flex flex-col gap-2 shadow-[0px_2px_9px_0px_rgba(0,0,0,0.05)] border border-black/[0.06] dark:border-white/10 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-[var(--secondary,#222222)] dark:text-white group-hover:text-[var(--claude-color,#f4430c)] transition-colors duration-200">{card.icon}</span>
              <span className="font-semibold text-[14px] sm:text-[16px] text-[var(--secondary,#222222)] dark:text-white group-hover:text-[var(--claude-color,#f4430c)] transition-colors duration-200">
                {card.title}
              </span>
            </div>
            <p className="text-[14px] font-medium text-[#666666] dark:text-[#a1a1aa] leading-relaxed m-0">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
