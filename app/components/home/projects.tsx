"use client";

import React, { useState } from "react";
import { Plus, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  year: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "pagifye",
    number: "01",
    name: "Pagifye",
    year: "2025",
    description:
      "Product engineering for a document-first web platform. Designed and shipped the real-time editor, collaboration workflows, and high-performance export pipelines.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    liveUrl: "https://pagifye.com",
    sourceUrl: "https://github.com/ibntofajjal",
  },
  {
    id: "restify",
    number: "02",
    name: "Restify",
    year: "2024",
    description:
      "Interfaces and full-stack features built to ship fast. High-performance RESTful services, typed API client generators, and developer productivity tools.",
    tags: ["React", "Node.js", "Tailwind CSS", "Docker"],
    liveUrl: "https://github.com/ibntofajjal",
    sourceUrl: "https://github.com/ibntofajjal",
  },
  {
    id: "wherever-vision",
    number: "03",
    name: "Wherever Vision",
    year: "2023",
    description:
      "Creative digital platform and media portfolio. Built responsive media presentation galleries, asset optimization, and buttery-smooth micro-interactions.",
    tags: ["Next.js", "TypeScript", "Prisma", "AWS"],
    liveUrl: "https://github.com/ibntofajjal",
    sourceUrl: "https://github.com/ibntofajjal",
  },
  {
    id: "side-projects",
    number: "04",
    name: "Side projects",
    year: "Ongoing",
    description:
      "A collection of open-source experiments, developer micro-tools, and UI interaction labs created while exploring new technologies.",
    tags: ["AI agents", "Rust", "tRPC", "Figma"],
    liveUrl: "https://github.com/ibntofajjal",
    sourceUrl: "https://github.com/ibntofajjal",
  },
];

export const Projects: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("pagifye");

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

                  {/* Centered Project Name */}
                  <span className="relative text-white font-bold text-[28px] sm:text-[36px] tracking-tight drop-shadow-md select-none">
                    {project.name}
                  </span>
                </div>

                {/* DESCRIPTION */}
                <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[var(--color-text-3)] mt-4 mb-3.5">
                  {project.description}
                </p>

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
