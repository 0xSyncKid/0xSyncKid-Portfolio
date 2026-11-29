"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { DATA } from "@/app/data";
import { FormattedText } from "../ui/formatted-text";

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  year: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  logo?: string;
}

export const PROJECTS_DATA = DATA.projects.items;

interface BannerTheme {
  bgClass: string;
  gradient: string;
  innerBorderColor: string;
  badgeBorderColor: string;
  pattern: {
    backgroundImage: string;
    backgroundSize: string;
    backgroundPosition?: string;
    opacity?: number;
  };
  renderLogo: (project: ProjectItem) => React.ReactNode;
}

const DEFAULT_THEME: BannerTheme = {
  bgClass: "bg-[#1a6e45] dark:bg-[#145334]",
  gradient: "linear-gradient(135deg, #1a6e45 0%, #145334 100%)",
  innerBorderColor: "border-white/20",
  badgeBorderColor: "border-white/20",
  pattern: {
    backgroundImage:
      "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
    backgroundSize: "24px 24px",
    opacity: 0.25,
  },
  renderLogo: (project) =>
    project.logo ? (
      <div className="relative h-12 sm:h-14 w-44 sm:w-56 select-none">
        <Image
          src={project.logo}
          alt={project.name}
          fill
          className="object-contain brightness-0 invert drop-shadow-md"
        />
      </div>
    ) : (
      <span className="text-white font-bold text-[28px] sm:text-[36px] tracking-tight drop-shadow-md select-none">
        {project.name}
      </span>
    ),
};

const PROJECT_THEMES: Record<string, BannerTheme> = {
  "al-balagah": {
    bgClass: "bg-[#06422b] dark:bg-[#04281a]",
    gradient: "linear-gradient(135deg, #09593a 0%, #06422b 50%, #032b1c 100%)",
    innerBorderColor: "border-emerald-400/30",
    badgeBorderColor: "border-emerald-500/25",
    pattern: {
      backgroundImage: `
        linear-gradient(45deg, rgba(254, 230, 132, 0.12) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(254, 230, 132, 0.12) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, rgba(254, 230, 132, 0.12) 75%),
        linear-gradient(-45deg, transparent 75%, rgba(254, 230, 132, 0.12) 75%)
      `,
      backgroundSize: "28px 28px",
      backgroundPosition: "0 0, 0 14px, 14px -14px, -14px 0px",
      opacity: 0.85,
    },
    renderLogo: (project) => (
      <div className="flex items-center gap-3.5 sm:gap-4 select-none">
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] overflow-hidden shadow-lg border border-white/25 shrink-0 bg-[#006A45]">
          <Image
            src={project.logo || "/site-material/PNG/balagah-icon.svg"}
            alt={project.name}
            fill
            className="object-contain"
          />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-white font-bold text-[24px] sm:text-[30px] tracking-tight leading-none drop-shadow-md">
            {project.name}
          </span>
          <span className="text-emerald-200/90 text-[11px] sm:text-[12px] font-medium tracking-wide mt-1">
            Classical & Quranic Arabic
          </span>
        </div>
      </div>
    ),
  },

  pagifye: {
    bgClass: "bg-[#1e1b4b] dark:bg-[#121035]",
    gradient: "linear-gradient(135deg, #2e1065 0%, #1e1b4b 60%, #0f172a 100%)",
    innerBorderColor: "border-indigo-400/25",
    badgeBorderColor: "border-indigo-400/30",
    pattern: {
      backgroundImage: `
        radial-gradient(rgba(196, 181, 253, 0.4) 1.5px, transparent 1.5px),
        linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
      `,
      backgroundSize: "20px 20px, 40px 40px, 40px 40px",
      opacity: 0.8,
    },
    renderLogo: (project) => (
      <div className="flex items-center gap-3.5 sm:gap-4 select-none">
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] overflow-hidden shadow-lg border border-white/25 shrink-0 bg-[#16a34a]">
          <Image
            src={project.logo || "/site-material/PNG/pagifye-icon.png"}
            alt={project.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-white font-bold text-[24px] sm:text-[30px] tracking-tight leading-none drop-shadow-md">
            {project.name}
          </span>
          <span className="text-indigo-200/90 text-[11px] sm:text-[12px] font-medium tracking-wide mt-1">
            Website Builder & Digital Platform
          </span>
        </div>
      </div>
    ),
  },

  siftr: {
    bgClass: "bg-[#1c1917] dark:bg-[#121110]",
    gradient: "linear-gradient(135deg, #292524 0%, #1c1917 60%, #0c0a09 100%)",
    innerBorderColor: "border-amber-500/25",
    badgeBorderColor: "border-amber-500/30",
    pattern: {
      backgroundImage: `
        linear-gradient(to right, rgba(244, 67, 12, 0.22) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(244, 67, 12, 0.22) 1px, transparent 1px),
        linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
      `,
      backgroundSize: "60px 60px, 60px 60px, 15px 15px, 15px 15px",
      opacity: 0.85,
    },
    renderLogo: (project) => (
      <div className="relative h-12 sm:h-14 w-44 sm:w-56 select-none">
        <Image
          src={
            project.logo || "/site-material/PNG/siftr-joynal-bin-tofajjal.png"
          }
          alt={project.name}
          fill
          className="object-contain brightness-0 invert drop-shadow-md"
        />
      </div>
    ),
  },

  buyerfinder: {
    bgClass: "bg-[#091124] dark:bg-[#050a16]",
    gradient: "linear-gradient(135deg, #0e1e4a 0%, #091124 55%, #030713 100%)",
    innerBorderColor: "border-sky-400/25",
    badgeBorderColor: "border-sky-400/30",
    pattern: {
      backgroundImage: `
        radial-gradient(circle at center, rgba(56, 189, 248, 0.25) 0%, transparent 70%),
        repeating-radial-gradient(circle at center, rgba(56, 189, 248, 0.14) 0, rgba(56, 189, 248, 0.14) 1px, transparent 2px, transparent 24px),
        linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)
      `,
      backgroundSize: "100% 100%, 100% 100%, 28px 28px, 28px 28px",
      opacity: 0.9,
    },
    renderLogo: (project) => (
      <div className="relative h-11 sm:h-13 w-48 sm:w-60 select-none">
        <Image
          src={project.logo || "/site-material/PNG/BuyerFinder.svg"}
          alt={project.name}
          fill
          className="object-contain brightness-0 invert drop-shadow-md"
        />
      </div>
    ),
  },
};

const renderDescription = (description: string) => {
  if (!description.includes("**") && !description.includes("- ")) {
    return (
      <p className="text-[14px] sm:text-[14.5px] leading-[1.75] text-zinc-800 dark:text-zinc-200">
        <FormattedText
          text={description}
          boldClassName="font-semibold text-zinc-950 dark:text-white"
        />
      </p>
    );
  }

  const lines = description.trim().split("\n");
  const nodes: React.ReactNode[] = [];
  let bulletGroup: string[] = [];

  const flushBullets = (key: string) => {
    if (bulletGroup.length > 0) {
      nodes.push(
        <ul key={key} className="flex flex-col gap-3.5 my-2.5 pl-0.5">
          {bulletGroup.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-[14px] sm:text-[14.5px] leading-[1.75] text-zinc-800 dark:text-zinc-200"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--claude-color,#f4430c)] mt-[9px] shrink-0" />
              <span className="flex-1">
                <FormattedText
                  text={item}
                  boldClassName="font-semibold text-zinc-950 dark:text-white"
                />
              </span>
            </li>
          ))}
        </ul>
      );
      bulletGroup = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushBullets(`flush-empty-${index}`);
      return;
    }

    if (
      trimmed.startsWith("- ") ||
      trimmed.startsWith("• ") ||
      trimmed.startsWith("* ")
    ) {
      bulletGroup.push(trimmed.replace(/^[-•*]\s+/, ""));
    } else {
      flushBullets(`flush-pre-${index}`);
      const cleanHeading = trimmed.replace(/^\*\*|\*\*$/g, "").replace(/:$/, "").trim();
      const isHeading =
        (trimmed.startsWith("**") && trimmed.endsWith("**")) ||
        cleanHeading.toLowerCase() === "contributions" ||
        cleanHeading.toLowerCase() === "application" ||
        cleanHeading.toLowerCase() === "overview";

      if (isHeading) {
        const rawHeading = cleanHeading;
        const isApp =
          rawHeading.toLowerCase().includes("application") ||
          rawHeading.toLowerCase().includes("overview");
        const isContrib = rawHeading.toLowerCase().includes("contribution");

        nodes.push(
          <div
            key={index}
            className={cn(
              "flex items-center gap-3",
              isContrib
                ? "pt-5 mt-4 border-t border-black/8 dark:border-white/10 mb-3"
                : "mb-2.5"
            )}
          >
            <span
              className={cn(
                "text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md",
                isContrib
                  ? "bg-[var(--claude-color,#f4430c)]/10 text-[var(--claude-color,#f4430c)]"
                  : isApp
                  ? "bg-black/6 dark:bg-white/10 text-[var(--color-text-1)]"
                  : "bg-black/5 dark:bg-white/10 text-[var(--color-text-1)]"
              )}
            >
              {isApp
                ? "Application Overview"
                : isContrib
                ? "Key Contributions"
                : rawHeading}
            </span>
            {isContrib && (
              <div className="h-px bg-black/8 dark:bg-white/10 flex-1" />
            )}
          </div>
        );
      } else {
        nodes.push(
          <p
            key={index}
            className="text-[14px] sm:text-[14.5px] leading-[1.75] text-zinc-800 dark:text-zinc-200 my-1.5"
          >
            <FormattedText
              text={trimmed}
              boldClassName="font-semibold text-zinc-950 dark:text-white"
            />
          </p>
        );
      }
    }
  });

  flushBullets("flush-end");

  return <div className="flex flex-col">{nodes}</div>;
};

interface ProjectsProps {
  items?: ProjectItem[];
}

export const Projects: React.FC<ProjectsProps> = ({
  items = PROJECTS_DATA,
}) => {
  const [openId, setOpenId] = useState<string | null>("talk4now");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="content-container border-l border-r border-black/20 divide-y divide-black/10 dark:divide-white/10">
      {items.map((project) => {
        const isOpen = openId === project.id;

        return (
          <div key={project.id} className="py-2">
            {/* ACCORDION ROW HEADER */}
            <button
              type="button"
              onClick={() => toggle(project.id)}
              data-cursor-text={isOpen ? "Close" : project.name}
              className="w-full flex items-center justify-between py-4 sm:py-5 group text-left select-none transition-colors"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-mono text-[13px] sm:text-[14px] text-[var(--color-text-3)] font-medium w-6">
                  {project.number}
                </span>
                <span className="text-[17px] sm:text-[19px] font-semibold text-[var(--color-text-1)] group-hover:text-[var(--claude-color,#f4430c)] transition-colors">
                  {project.name}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-[13px] sm:text-[14px] text-[var(--color-text-3)] font-medium">
                  {project.year}
                </span>
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200",
                    isOpen
                      ? "bg-[var(--claude-color,#f4430c)] text-white shadow-sm"
                      : "border border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.05] text-[var(--color-text-3)] group-hover:border-black/30 dark:group-hover:border-white/30"
                  )}
                >
                  {isOpen ? (
                    <X className="w-3.5 h-3.5 stroke-[2.5]" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  )}
                </div>
              </div>
            </button>

            {/* EXPANDABLE ACCORDION CONTENT */}
            <div
              className={cn(
                "grid transition-all duration-300 ease-in-out",
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-5 pt-1"
                  : "grid-rows-[0fr] opacity-0 pointer-events-none"
              )}
            >
              <div className="overflow-hidden">
                {/* PROJECT BRAND BANNER */}
                {(() => {
                  const theme = PROJECT_THEMES[project.id] || DEFAULT_THEME;
                  return (
                    <div
                      className={cn(
                        "relative w-full h-[150px] sm:h-[200px] md:h-[220px] rounded-[16px] sm:rounded-[20px] overflow-hidden flex items-center justify-center border shadow-inner select-none transition-all",
                        theme.bgClass,
                        theme.badgeBorderColor
                      )}
                      style={{ background: theme.gradient }}
                    >
                      {/* Custom Project Pattern */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: theme.pattern.backgroundImage,
                          backgroundSize: theme.pattern.backgroundSize,
                          backgroundPosition:
                            theme.pattern.backgroundPosition || "0 0",
                          opacity: theme.pattern.opacity ?? 0.8,
                        }}
                      />

                      {/* Inner border margin line */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-3 rounded-[10px] border pointer-events-none",
                          theme.innerBorderColor
                        )}
                      />

                      {/* Centered Project Banner Content */}
                      <div className="relative z-10 flex flex-col items-center justify-center gap-2.5 px-4 text-center">
                        {theme.renderLogo(project)}
                        <span className="font-mono text-[12px] sm:text-[13px] text-white/80 font-medium tracking-wide">
                          {project.year}
                        </span>
                      </div>
                    </div>
                  );
                })()}

                {/* DESCRIPTION CARD */}
                <div className="mt-5 mb-5 p-5 sm:p-6 rounded-[18px] bg-white/80 dark:bg-white/[0.03] border border-black/8 dark:border-white/10 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                  {renderDescription(project.description)}
                </div>

                {/* TECH STACK TAGS */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-[var(--color-text-1)] select-none"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-3 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-text="Live site"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--claude-color,#f4430c)] text-white text-[13px] font-medium hover:opacity-90 active:scale-95 transition-all shadow-sm"
                    >
                      <span>Live site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-text="Source"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/8 dark:bg-white/10 hover:bg-black/12 dark:hover:bg-white/15 text-[var(--color-text-1)] text-[13px] font-medium active:scale-95 transition-all"
                    >
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
