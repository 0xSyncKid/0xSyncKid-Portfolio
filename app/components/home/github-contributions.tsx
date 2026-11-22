"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import ContributionSkyline, {
  ContributionDay,
  ContributionStats,
  PaletteName,
  buildGrid,
  computeStats,
  dayMs,
  generateContributions,
} from "@/components/ui/contribution-skyline";
import { DATA } from "@/app/data";
import { ArrowUpRight, Flame, Sparkles, TrendingUp, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

// Fixed anchor date for deterministic SSR and static page prerender
const ANCHOR_DATE = "2026-11-22";

export const GithubContributions: React.FC = () => {
  const [palette, setPalette] = useState<PaletteName>("forest");

  // GitHub user profile information from centralized DATA
  const githubSocial = DATA.social.find((s) => s.id === "github");
  const githubUrl = githubSocial?.href || "https://github.com/ibntofajjal";
  const githubHandle = (githubSocial?.handle || "github.com/ibntofajjal").replace("https://", "");

  // Deterministic 1-year contribution dataset
  const days: ContributionDay[] = useMemo(() => {
    return generateContributions(dayMs(ANCHOR_DATE), 7);
  }, []);

  // Compute stats synchronously so bento cards and canvas are 100% in sync
  const stats: ContributionStats = useMemo(() => {
    const grid = buildGrid(days, dayMs(ANCHOR_DATE));
    return computeStats(grid.cells);
  }, [days]);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "—";
    const d = new Date(dayMs(dateStr));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  };

  const paletteOptions: { id: PaletteName; label: string; dot: string }[] = [
    { id: "claude", label: "Flame", dot: "#f4430c" },
    { id: "forest", label: "Grass", dot: "#2e7d56" },
    { id: "mono", label: "Mono", dot: "#52525b" },
  ];

  return (
    <div className="content-container border-l border-r border-black/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 py-6 sm:py-8">
        {/* ========================================================
            CARD 01: MAIN 3D SKYLINE ARENA (8 COLS ON DESKTOP)
           ======================================================== */}
        <section
          data-cursor-text="Orbit 3D"
          className="md:col-span-12 lg:col-span-8 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20 shadow-sm flex flex-col justify-between"
        >
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
                01
              </span>
              <span className="inline-block animate-float-idle will-change-transform">
                <Image
                  src="/site-material/PNG/grass-1.png"
                  alt="Grass"
                  width={22}
                  height={22}
                  className="object-contain"
                />
              </span>
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
                Activity Skyline
              </h3>

            </div>

            {/* Palette Switcher Pills */}
            <div className="flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] p-1">
              {paletteOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPalette(opt.id)}
                  data-cursor-text={opt.label}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-[12px] font-mono transition-all duration-200 select-none",
                    palette === opt.id
                      ? "bg-[#18181b] text-white dark:bg-white dark:text-[#18181b] font-semibold shadow-xs"
                      : "text-[var(--color-text-3)] hover:text-[var(--color-text-1)]"
                  )}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: opt.dot }}
                    aria-hidden="true"
                  />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Skyline Canvas */}
          <div className="w-full">
            <ContributionSkyline
              data={days}
              endDate={ANCHOR_DATE}
              cardWrapper={false}
              palette={palette}
              defaultView="3d"
              orbit={true}
              showStats={false}
              className="bg-transparent"
            />
          </div>
        </section>

        {/* ========================================================
            CARD 02: HIGH-IMPACT ANNUAL COMMITS (4 COLS ON DESKTOP)
           ======================================================== */}
        <div
          data-cursor-text="Impact"
          className="md:col-span-12 lg:col-span-4 rounded-[20px] sm:rounded-[22px] bg-[var(--claude-color,#f4430c)] p-5 sm:p-6 flex flex-col justify-between text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 select-none min-h-[220px] relative overflow-hidden group"
        >
          {/* Top Label & Floating Sticker */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] sm:text-[12px] text-white/80 font-semibold tracking-wider uppercase">
              1 Year Total Impact
            </span>
            <div className="relative w-10 h-10 -mr-1 -mt-1">
              <Image
                src="/site-material/PNG/flame-joynal-bin-tofajjal.png"
                alt="Flame sticker"
                fill
                className="object-contain animate-float-idle will-change-transform group-hover:scale-110 transition-transform"
              />
            </div>
          </div>

          {/* Big Number & Description */}
          <div className="mt-6 sm:mt-8">
            <div className="flex items-baseline gap-2">
              <span className="text-[48px] sm:text-[56px] font-bold tracking-tight leading-none font-mono tabular-nums">
                {stats.total.toLocaleString()}
              </span>
            </div>
            <p className="text-white/95 text-[14px] sm:text-[15px] font-medium leading-snug mt-2">
              contributions & ship log across open source and core platforms.
            </p>
          </div>
        </div>

        {/* ========================================================
            CARD 03: STREAKS & CONSISTENCY (6 COLS)
           ======================================================== */}
        <section
          data-cursor-text="Streaks"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20 shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
              02
            </span>
            <span className="text-[16px] select-none" aria-hidden="true">
              🔥
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
              Commit Consistency
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Longest Streak */}
            <div className="rounded-[14px] border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.015] dark:bg-white/[0.02] p-3.5 sm:p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-3)] mb-1">
                <TrendingUp className="w-3.5 h-3.5 text-[var(--claude-color,#f4430c)]" />
                <span>Longest Streak</span>
              </div>
              <div className="text-[26px] sm:text-[30px] font-bold font-mono tabular-nums text-[var(--color-text-1)]">
                {stats.longest.days}{" "}
                <span className="text-[13px] font-mono text-[var(--color-text-3)] font-normal">
                  days
                </span>
              </div>
              <div className="text-[11px] font-mono text-[var(--color-text-3)] mt-0.5 truncate">
                {formatDate(stats.longest.start)} — {formatDate(stats.longest.end)}
              </div>
            </div>

            {/* Current Streak */}
            <div className="rounded-[14px] border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.015] dark:bg-white/[0.02] p-3.5 sm:p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-3)] mb-1">
                <Flame className="w-3.5 h-3.5 text-emerald-500" />
                <span>Current Streak</span>
              </div>
              <div className="text-[26px] sm:text-[30px] font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                {stats.current.days}{" "}
                <span className="text-[13px] font-mono text-[var(--color-text-3)] font-normal">
                  days
                </span>
              </div>
              <div className="text-[11px] font-mono text-[var(--color-text-3)] mt-0.5 truncate">
                Active momentum
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            CARD 04: PEAK VELOCITY & GITHUB PROFILE (6 COLS)
           ======================================================== */}
        <section
          data-cursor-text="Velocity"
          className="md:col-span-6 rounded-[20px] sm:rounded-[22px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-5 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="font-mono text-[12px] text-[var(--color-text-3)] font-medium">
                03
              </span>
              <span className="text-[16px] select-none" aria-hidden="true">
                ⚡
              </span>
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--color-text-1)] tracking-tight">
                Peak Velocity
              </h3>
            </div>

            <div className="rounded-[14px] border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.015] dark:bg-white/[0.02] p-3.5 sm:p-4 mb-4">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-3)] mb-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Busiest Single Day</span>
              </div>
              <div className="text-[26px] sm:text-[30px] font-bold font-mono tabular-nums text-[var(--color-text-1)]">
                {stats.busiest.count}{" "}
                <span className="text-[13px] font-mono text-[var(--color-text-3)] font-normal">
                  contributions
                </span>
              </div>
              <div className="text-[11px] font-mono text-[var(--color-text-3)] mt-0.5">
                Recorded on {stats.busiest.date ? formatDate(stats.busiest.date) : "—"}
              </div>
            </div>
          </div>

          {/* GitHub Outlink Pill */}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="GitHub"
            className="flex items-center justify-between w-full px-4 py-2.5 rounded-full border border-black/15 dark:border-white/15 bg-[#18181b] text-white group font-mono text-[13px] font-medium"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>@{githubHandle.split("/").pop()}</span>
            </div>
            <div className="flex items-center gap-1 text-inherit transition-colors">
              <span className="text-[12px]">View Repositories</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>
        </section>
      </div>
    </div>
  );
};
