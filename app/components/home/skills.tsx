"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { DATA } from "@/app/data";

interface SkillsProps {
  toolkit?: typeof DATA.toolkit;
}

export const Skills: React.FC<SkillsProps> = ({ toolkit = DATA.toolkit }) => {
  const TOOLKIT_DATA = toolkit;
  const EXPLORING_ITEMS = toolkit.exploring;
  const MARQUEE_TECH_NAMES = toolkit.marquee;
  return (
    <div className="content-container border-l border-r border-black/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 py-6 sm:py-8">
        {/* 01. LANGUAGES */}
        <section
          data-cursor-text="Languages"
          className="md:col-span-5 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.languages.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.languages.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.languages.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.languages.items.map((item) => (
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

        {/* 02. FRAMEWORKS & RUNTIMES */}
        <section
          data-cursor-text="Frameworks"
          className="md:col-span-7 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.frameworks.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.frameworks.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.frameworks.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.frameworks.items.map((item) => (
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

        {/* 03. DATABASES */}
        <section
          data-cursor-text="Databases"
          className="md:col-span-5 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.databases.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.databases.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.databases.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.databases.items.map((item) => (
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

        {/* 04. ORM & ODM */}
        <section
          data-cursor-text="ORM & ODM"
          className="md:col-span-4 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.orm.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.orm.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.orm.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.orm.items.map((item) => (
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
            {TOOLKIT_DATA.experience.number}
          </span>
          <span className="text-white/95 text-[14px] sm:text-[15px] font-medium leading-snug mt-3">
            {TOOLKIT_DATA.experience.label}
          </span>
        </div>

        {/* 05. INFRASTRUCTURE */}
        <section
          data-cursor-text="Infrastructure"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--secondary)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.infrastructure.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.infrastructure.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-white tracking-tight">
              {TOOLKIT_DATA.infrastructure.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.infrastructure.items.map((item) => (
              <span
                key={item.name}
                data-cursor-text={item.isDailyDriver ? "Daily driver" : item.name}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[13px] select-none transition-transform hover:scale-105",
                  item.isDailyDriver
                    ? "bg-white text-[#18181b] font-semibold shadow-sm"
                    : "bg-transparent border border-white/20 text-white font-medium"
                )}
              >
                {item.name}
              </span>
            ))}
          </div>
        </section>

        {/* 06. TOOLS & DESIGN */}
        <section
          data-cursor-text="Tools & Design"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              {TOOLKIT_DATA.tools.number}
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              {TOOLKIT_DATA.tools.icon}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              {TOOLKIT_DATA.tools.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLKIT_DATA.tools.items.map((item) => (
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
