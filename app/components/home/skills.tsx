"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SkillPill {
  name: string;
  isDailyDriver?: boolean;
}

interface ToolkitGroup {
  number: string;
  title: string;
  icon: string;
  items: SkillPill[];
}

const TOOLKIT_DATA: {
  frontend: ToolkitGroup;
  backend: ToolkitGroup;
  cloud: ToolkitGroup;
  design: ToolkitGroup;
} = {
  frontend: {
    number: "01",
    title: "Frontend",
    icon: "🎨",
    items: [
      { name: "TypeScript", isDailyDriver: true },
      { name: "Next.js", isDailyDriver: true },
      { name: "tanStack", isDailyDriver: true },
      { name: "React", isDailyDriver: true },
      { name: "Tailwind", isDailyDriver: true },
      { name: "Framer Motion", isDailyDriver: false },
      { name: "Zustand", isDailyDriver: false },
    ],
  },
  backend: {
    number: "02",
    title: "Backend",
    icon: "⚙️",
    items: [
      { name: "Node.js", isDailyDriver: true },
      { name: "Golang", isDailyDriver: true },
      { name: "PostgreSQL", isDailyDriver: true },
      { name: "Prisma", isDailyDriver: true },
      { name: "Mongodb", isDailyDriver: false },
      { name: "tRPC", isDailyDriver: false },
      { name: "Redis", isDailyDriver: false },
      { name: "REST", isDailyDriver: false },
    ],
  },
  cloud: {
    number: "03",
    title: "Cloud & Infra",
    icon: "☁️",
    items: [
      { name: "AWS", isDailyDriver: false },
      { name: "Docker", isDailyDriver: false },
      { name: "Vercel", isDailyDriver: false },
      { name: "CI/CD", isDailyDriver: false },
    ],
  },
  design: {
    number: "04",
    title: "Design",
    icon: "✨",
    items: [{ name: "Claude", isDailyDriver: true }, { name: "Figma", isDailyDriver: false }],
  },
};

const EXPLORING_ITEMS = ["AI agents", "Rust", "Edge runtimes"];

const MARQUEE_TECH_NAMES = [
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Tailwind",
  "Next.js",
  "Golang",
  "Prisma",
  "GraphQL",
  "Redis",
  "tRPC",
  "Figma",
  "Zustand",
  "Framer Motion",
];

export const Skills: React.FC = () => {
  return (
    <div className="content-container border-l border-r border-black/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 py-6 sm:py-8">
        {/* 01. FRONTEND */}
        <section
          data-cursor-text="Frontend"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.frontend.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.frontend.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.frontend.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.frontend.items.map((item) => (
              <span
                key={item.name}
                data-cursor-text={item.isDailyDriver ? "Daily driver" : item.name}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[13px] select-none transition-transform hover:scale-105",
                  item.isDailyDriver
                    ? "bg-[#18181b] text-white dark:bg-white dark:text-[#18181b] font-semibold shadow-sm"
                    : "bg-transparent border border-black/15 dark:border-white/15 text-[var(--color-text-3)] hover:text-[var(--color-text-1)] hover:border-black/30 dark:hover:border-white/30 font-medium"
                )}
              >
                {item.name}
              </span>
            ))}
          </div>
        </section>

        {/* 02. BACKEND */}
        <section
          data-cursor-text="Backend"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.backend.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.backend.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.backend.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.backend.items.map((item) => (
              <span
                key={item.name}
                data-cursor-text={item.isDailyDriver ? "Daily driver" : item.name}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[13px] select-none transition-transform hover:scale-105",
                  item.isDailyDriver
                    ? "bg-[#18181b] text-white dark:bg-white dark:text-[#18181b] font-semibold shadow-sm"
                    : "bg-transparent border border-black/15 dark:border-white/15 text-[var(--color-text-3)] hover:text-[var(--color-text-1)] hover:border-black/30 dark:hover:border-white/30 font-medium"
                )}
              >
                {item.name}
              </span>
            ))}
          </div>
        </section>

        {/* 4+ YEARS STAT CARD */}
        <div
          data-cursor-text="Experience"
          className="md:col-span-3 rounded-[20px] sm:rounded-[22px] bg-[var(--claude-color,#f4430c)] p-5 sm:p-6 flex flex-col justify-between text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 select-none min-h-[140px]"
        >
          <span className="text-[44px] sm:text-[50px] font-bold tracking-tight leading-none">
            4+
          </span>
          <span className="text-white/95 text-[14px] sm:text-[15px] font-medium leading-snug mt-3">
            years shipping real products
          </span>
        </div>

        {/* 03. CLOUD & INFRA */}
        <section
          data-cursor-text="Cloud & Infra"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--secondary)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.cloud.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.cloud.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-white tracking-tight">
              {TOOLKIT_DATA.cloud.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.cloud.items.map((item) => (
              <span
                key={item.name}
                data-cursor-text={item.isDailyDriver ? "Daily driver" : item.name}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[13px] select-none transition-transform hover:scale-105",
                  item.isDailyDriver
                    ? "bg-[#18181b] text-white dark:bg-white dark:text-[#18181b] font-semibold shadow-sm"
                    : "bg-transparent border border-white/15 text-white font-medium"
                )}
              >
                {item.name}
              </span>
            ))}
          </div>
        </section>

        {/* 04. DESIGN */}
        <section
          data-cursor-text="Design"
          className="md:col-span-3 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.design.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.design.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.design.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.design.items.map((item) => (
              <span
                key={item.name}
                data-cursor-text={item.isDailyDriver ? "Daily driver" : item.name}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[13px] select-none transition-transform hover:scale-105",
                  item.isDailyDriver
                    ? "bg-[var(--secondary)] text-white dark:bg-white dark:text-[#18181b] font-semibold shadow-sm"
                    : "bg-transparent border border-black/15 dark:border-white/15 text-[var(--color-text-3)] hover:text-[var(--color-text-1)] hover:border-black/30 dark:hover:border-white/30 font-medium"
                )}
              >
                {item.name}
              </span>
            ))}
          </div>
        </section>

        {/* CURRENTLY EXPLORING & LEGEND */}
        <div className="md:col-span-12 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all hover:border-black/20 dark:hover:border-white/20">
          <span className="text-[11px] font-mono font-semibold tracking-wider text-[var(--color-text-3)] uppercase block mb-1">
            CURRENTLY EXPLORING
          </span>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-[16px] select-none" aria-hidden="true">
              🔭
            </span>
            <p className="text-[15px] sm:text-[16px] font-semibold text-[var(--color-text-1)]">
              {EXPLORING_ITEMS.join(" · ")}
            </p>
          </div>

          {/* LEGEND */}
          <div className="flex items-center gap-2 pt-2 border-t border-black/8 dark:border-white/8 text-[12px] text-[var(--color-text-3)]">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#18181b] dark:bg-white"
              aria-hidden="true"
            />
            <span>filled chips = daily drivers</span>
          </div>
        </div>
      </div>

      {/* FADING TECH NAMES MARQUEE */}
      <div
        className="-mx-6 px-6 border-t border-black/20 relative overflow-hidden select-none py-4 sm:py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-label="Technologies"
      >
        <div className="animate-marquee flex items-center shrink-0 motion-reduce:animate-none">
          <div className="flex items-center shrink-0 gap-8 sm:gap-12 md:gap-14 pr-8 sm:pr-12 md:pr-14">
            {MARQUEE_TECH_NAMES.map((tech, index) => (
              <span
                key={index}
                data-cursor-text={tech}
                className="text-lg sm:text-xl font-extrabold text-[var(--color-text-3)] hover:text-[var(--color-text-1)] dark:hover:text-white transition-colors duration-200 shrink-0 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
          <div
            className="flex items-center shrink-0 gap-8 sm:gap-12 md:gap-14 pr-8 sm:pr-12 md:pr-14"
            aria-hidden="true"
          >
            {MARQUEE_TECH_NAMES.map((tech, index) => (
              <span
                key={index}
                data-cursor-text={tech}
                className="text-lg sm:text-xl font-extrabold text-[var(--color-text-3)] hover:text-[var(--color-text-1)] dark:hover:text-white transition-colors duration-200 shrink-0 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
