"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export type SkillCategory = "all" | "frontend" | "backend" | "cloud" | "design";

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  category: "frontend" | "backend" | "cloud" | "design";
  level: number; // 1 to 5
}

const CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud" },
  { id: "design", label: "Design" },
];

const SKILLS_DATA: SkillItem[] = [
  // Frontend
  {
    id: "nextjs",
    name: "Next.js",
    description: "App Router, RSC",
    category: "frontend",
    level: 5,
  },
  {
    id: "react",
    name: "React",
    description: "Hooks, state, patterns",
    category: "frontend",
    level: 5,
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Strict, end to end",
    category: "frontend",
    level: 5,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    description: "Design systems",
    category: "frontend",
    level: 4,
  },
  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    description: "APIs, workers",
    category: "backend",
    level: 4,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    description: "Schema, queries",
    category: "backend",
    level: 4,
  },
  {
    id: "prisma",
    name: "Prisma",
    description: "ORM, migrations",
    category: "backend",
    level: 4,
  },
  {
    id: "rest-trpc",
    name: "REST & tRPC",
    description: "Typed APIs",
    category: "backend",
    level: 4,
  },
  // Cloud
  {
    id: "aws",
    name: "AWS",
    description: "S3, EC2, Lambda",
    category: "cloud",
    level: 4,
  },
  {
    id: "docker",
    name: "Docker",
    description: "Containers, CI/CD",
    category: "cloud",
    level: 4,
  },
  {
    id: "vercel",
    name: "Vercel",
    description: "Deploy, edge",
    category: "cloud",
    level: 5,
  },
  // Design
  {
    id: "figma",
    name: "Figma",
    description: "UI, prototyping",
    category: "design",
    level: 4,
  },
];

const EXPLORING_TAGS = ["AI agents", "Rust", "Edge runtimes"];

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");
  const [selectedSkill, setSelectedSkill] = useState<string>("nextjs");

  const filteredSkills =
    activeCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory);

  return (
    <div className="content-container border-l border-r border-black/20 py-6 sm:py-8">
      {/* CATEGORY FILTER TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 sm:pb-6 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              data-cursor-text={cat.label}
              className={cn(
                "rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 select-none shrink-0",
                isActive
                  ? "bg-[var(--secondary,#18181b)] text-[var(--primary,#f8f7f3)] dark:bg-white dark:text-[#18181b] shadow-sm"
                  : "bg-transparent border border-black/10 dark:border-white/10 text-[var(--color-text-3)] hover:text-[var(--color-text-1)] hover:border-black/25 dark:hover:border-white/25"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* SKILLS CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {filteredSkills.map((skill) => {
          const isHighlighted = selectedSkill === skill.id;

          return (
            <div
              key={skill.id}
              onClick={() => setSelectedSkill(skill.id)}
              data-cursor-text={skill.name}
              className={cn(
                "rounded-[18px] sm:rounded-[20px] bg-[var(--card-bg)] p-4 sm:p-5 transition-all duration-200 cursor-pointer select-none",
                "border hover:-translate-y-0.5",
                isHighlighted
                  ? "border-[var(--claude-color,#f4430c)] shadow-[0_0_0_1px_rgba(244,67,12,0.25)]"
                  : "border-black/10 dark:border-white/10 hover:border-[var(--claude-color,#f4430c)]/60 hover:shadow-sm"
              )}
            >
              <h3 className="text-[15px] sm:text-[16px] font-semibold text-[var(--color-text-1)] tracking-tight">
                {skill.name}
              </h3>
              <p className="text-[13px] text-[var(--color-text-3)] font-medium mt-0.5">
                {skill.description}
              </p>

              {/* 5-SEGMENT PROFICIENCY DASHES */}
              <div className="flex items-center gap-1.5 mt-3.5" aria-label={`Proficiency: ${skill.level} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-[4.5px] w-5 sm:w-6 rounded-full transition-colors duration-200",
                      i < skill.level
                        ? "bg-[var(--claude-color,#f4430c)]"
                        : "bg-black/10 dark:bg-white/10"
                    )}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* CURRENTLY EXPLORING CARD */}
      <div className="mt-3 sm:mt-4 rounded-[18px] sm:rounded-[20px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all hover:border-black/20 dark:hover:border-white/20">
        <span className="text-[11px] font-mono font-semibold tracking-wider text-[var(--color-text-3)] uppercase block">
          CURRENTLY EXPLORING
        </span>
        <p className="text-[14px] sm:text-[15px] font-medium text-[var(--color-text-1)] mt-1.5 mb-3.5">
          Always tinkering with something new. Right now:
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {EXPLORING_TAGS.map((tag) => (
            <span
              key={tag}
              data-cursor-text="Tech"
              className="rounded-full border border-black/12 dark:border-white/12 bg-black/[0.03] dark:bg-white/[0.04] px-3.5 py-1 text-[12px] font-medium text-[var(--color-text-1)] hover:border-[var(--claude-color,#f4430c)]/60 transition-colors cursor-default select-none"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
