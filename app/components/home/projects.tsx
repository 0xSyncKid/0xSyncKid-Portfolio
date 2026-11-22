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

    if (trimmed.startsWith("- ")) {
      bulletGroup.push(trimmed.slice(2));
    } else {
      flushBullets(`flush-pre-${index}`);
      const isHeading = trimmed.startsWith("**") && trimmed.endsWith("**");
      if (isHeading) {
        const rawHeading = trimmed.slice(2, -2).replace(/:$/, "").trim();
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

export const Projects: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("talk4now");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="content-container border-l border-r border-black/20 divide-y divide-black/10 dark:divide-white/10">
      {PROJECTS_DATA.map((project) => {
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
                {/* GREEN CUTTING MAT BANNER */}
                <div className="relative w-full h-[150px] sm:h-[200px] md:h-[220px] rounded-[16px] sm:rounded-[20px] bg-[#1a6e45] dark:bg-[#145334] overflow-hidden flex items-center justify-center border border-black/15 dark:border-white/10 shadow-inner select-none">
                  {/* Cutting mat grid pattern */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  {/* Inner border margin line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-3 rounded-[10px] border border-white/20 pointer-events-none"
                  />

                  {/* Centered Project Banner Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-2 px-4 text-center">
                    {project.logo && (project.logo.endsWith(".png") || project.logo.startsWith("/site-material")) ? (
                      <div className="relative h-12 sm:h-14 w-44 sm:w-56">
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
                    )}
                    <span className="font-mono text-[12px] sm:text-[13px] text-white/80 font-medium tracking-wide">
                      {project.year}
                    </span>
                  </div>
                </div>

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
