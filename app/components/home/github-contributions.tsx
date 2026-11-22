"use client";

import React from "react";
import ContributionSkyline from "@/components/ui/contribution-skyline";
import { DATA } from "@/app/data";
import { ArrowUpRight, GitCommit, Sparkles } from "lucide-react";

export const GithubContributions: React.FC = () => {
  const githubSocial = DATA.social.find((s) => s.id === "github");
  const githubUrl = githubSocial?.href || "https://github.com/ibntofajjal";
  const githubHandle = githubSocial?.handle || "github.com/ibntofajjal";

  return (
    <div className="content-container border-l border-r border-black/20">
      <div className="py-6 sm:py-8">
        <div
          data-cursor-text="Skyline"
          className="rounded-[20px] sm:rounded-[24px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] p-4 sm:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/20 shadow-sm"
        >
          {/* HEADER / INFO */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
                <GitCommit className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-[15px] sm:text-[16px] text-[var(--color-text-1)]">
                    Contribution Skyline
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="h-3 w-3" />
                    3D Isometric
                  </span>
                </div>
                <p className="text-[12px] sm:text-[13px] text-[var(--color-text-3)]">
                  Interactive heat map folding into an isometric cityscape. Drag to orbit, toggle 2D/3D.
                </p>
              </div>
            </div>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="GitHub"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-[var(--color-background)] px-3 py-1.5 text-[12px] sm:text-[13px] font-medium text-[var(--color-text-1)] transition-colors hover:border-black/30 dark:hover:border-white/30"
            >
              <span>{githubHandle.replace("https://", "")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-text-3)]" />
            </a>
          </div>

          {/* SKYLINE GRAPH */}
          <div className="w-full overflow-hidden">
            <ContributionSkyline
              defaultView="3d"
              orbit={true}
              palette="github"
              className="border-0 shadow-none bg-transparent p-0 sm:p-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
