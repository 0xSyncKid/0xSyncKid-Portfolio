"use client";

import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  tags: string[];
}

// Edit this list to change what appears in the Projects section.
const PROJECTS: ProjectItem[] = [
  {
    id: "pagifye",
    name: "Pagifye",
    description: "Product engineering for a document-first web platform.",
    logo: "/site-material/PNG/pagifye-joynal-bin-tofajjal.png",
    logoAlt: "Pagifye logo",
    logoWidth: 256,
    logoHeight: 68,
    tags: ["Frontend", "Web App"],
  },
  {
    id: "reestify",
    name: "Reestify",
    description: "Interfaces and full-stack features built to ship fast.",
    logo: "/site-material/PNG/reestify-logo-joynal-bin-tofajjal.png",
    logoAlt: "Reestify logo",
    logoWidth: 344,
    logoHeight: 104,
    tags: ["Full Stack", "UI"],
  },
  {
    id: "siftr",
    name: "Siftr",
    description: "User-focused product work across design and engineering.",
    logo: "/site-material/PNG/siftr-joynal-bin-tofajjal.png",
    logoAlt: "Siftr logo",
    logoWidth: 2048,
    logoHeight: 936,
    tags: ["Product", "Frontend"],
  },
  {
    id: "sco",
    name: "SCO",
    description: "Web application work spanning frontend, backend, and cloud.",
    logo: "/site-material/PNG/sco-joynal-bin-tofajjal.png",
    logoAlt: "SCO logo",
    logoWidth: 260,
    logoHeight: 93,
    tags: ["Cloud", "Backend"],
  },
];

const TILTS = ["-1.6deg", "1.2deg", "1.1deg", "-1.3deg"];

export const Projects: React.FC = () => {
  return (
    <div className="content-container border-l border-r border-black/20">
      <div className="relative overflow-x-clip pb-6 pt-2">
        {/* subtle board grain + green spill, matching the hero/footer boards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.09)_1px,transparent_1px)] [background-size:18px_18px] opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(31,118,76,0.13),transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 bottom-4 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(31,118,76,0.1),transparent_70%)] blur-2xl"
        />

        <div className="relative grid grid-cols-1 gap-x-6 gap-y-12 px-3 py-9 sm:grid-cols-2 sm:px-6">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              data-cursor-text={project.name}
              style={{ rotate: TILTS[index] } as React.CSSProperties}
              className="group relative rounded-[12px] border border-black/15 bg-[#fffefb] p-5 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.28)] transition-[transform,box-shadow] duration-300 ease-out hover:z-10 hover:-translate-y-2 hover:shadow-[0_22px_44px_-18px_rgba(0,0,0,0.32)] sm:p-6"
            >
              {/* washi tape */}
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 border border-black/10 bg-white/75 shadow-[0_2px_4px_rgba(0,0,0,0.08)] backdrop-blur-sm [clip-path:polygon(2%_0,98%_3%,100%_92%,4%_100%,0_45%)]"
              />
              {/* green push pin */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 right-5 h-3 w-3 rounded-full border border-black/25 bg-[#1f764c] shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-3)]">
                  No. {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-3)]">
                  Selected
                </span>
              </div>

              <div className="mt-5 flex h-14 items-center justify-center rounded-lg border border-black/[0.07] bg-black/[0.02] px-3">
                <Image
                  src={project.logo}
                  alt={project.logoAlt}
                  width={project.logoWidth}
                  height={project.logoHeight}
                  className="max-h-9 w-auto object-contain"
                />
              </div>

              <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.025em] text-[var(--color-text-1)]">
                {project.name}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-text-3)]">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-black/15 pt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/10 bg-white px-2 py-0.5 text-[10px] font-medium text-[var(--color-text-3)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="relative flex items-center justify-center gap-2 pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-3)]">
          <Sparkles size={12} strokeWidth={1.8} aria-hidden="true" />
          pinned with care, always adding more
        </p>
      </div>
    </div>
  );
};
