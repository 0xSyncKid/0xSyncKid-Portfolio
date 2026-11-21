"use client";

import React from "react";
import Image from "next/image";
import { DATA } from "@/app/data";

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full pointer-events-none overflow-x-clip mt-8 sm:mt-12 pb-0">
      <div className="relative pointer-events-none overflow-x-clip z-10 -mt-5">
        <div className="relative mx-auto w-full max-w-[900px] aspect-[2086/769]">
          {/* GREEN BOARD */}
          <Image
            src="/site-material/PNG/footer-green-board-joynal-bin-tofajjal.png"
            alt="Green cutting board"
            fill
            className="object-contain object-bottom select-none pointer-events-none inline-block"
            priority
          />

          {/* TORN NOTEBOOK PAPER (BOTTOM-LEFT UNDER PHONE) */}
          <Image
            src="/site-material/PNG/paper.png"
            alt="Torn paper note"
            width={718}
            height={531}
            className="object-contain absolute bottom-3 left-[1%] sm:left-[3%] w-[150px] sm:w-[250px] md:w-[340px] -rotate-3 hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto select-none"
            priority
          />

          {/* NOKIA PHONE (RESTING ON PAPER) */}
          <Image
            src="/site-material/PNG/phone.png"
            alt={`${DATA.personal.shortName}'s Phone`}
            width={457}
            height={674}
            data-cursor-text="Call"
            className="object-contain absolute bottom-[6%] left-[7%] sm:left-[10%] w-[90px] sm:w-[145px] md:w-[195px] rotate-6 hover:rotate-2 hover:scale-105 hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto select-none cursor-pointer z-10"
            priority
          />

          {/* RED "START" OCTAGONAL STICKER */}
          <Image
            src="/site-material/SVG/start-sticker.svg"
            alt={`${DATA.personal.shortName} badge`}
            width={200}
            height={110}
            data-cursor-text={DATA.personal.shortName}
            className="object-contain absolute top-[28%] sm:top-[22%] left-1/2 -translate-x-1/2 w-[75px] sm:w-[110px] md:w-[140px] hover:scale-110 hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto select-none cursor-pointer"
            priority
          />

          {/* COPYRIGHT LABEL STICKER (UNDER CENTER LOGO) */}
          <div className="absolute bottom-[24%] sm:bottom-[26%] left-1/2 -translate-x-1/2 pointer-events-auto select-none z-10">
            <div className="bg-white text-[#18181b] px-3 sm:px-4 py-1 sm:py-1.5 rounded-[4px] border border-black/15 shadow-[0px_2px_8px_rgba(0,0,0,0.08)] hover:drop-shadow-[4px_4px_6px_rgba(0,0,0,0.25)] transition-all">
              <p className="text-[9px] sm:text-[11.5px] font-mono tracking-tight font-medium whitespace-nowrap">
                {DATA.footer.copyright.replace("2026", new Date().getFullYear().toString())}
              </p>
            </div>
          </div>

          {/* BLACK UNO CARD (BACK) */}
          <Image
            src="/site-material/PNG/uno-back.png"
            alt="Uno card back"
            width={301}
            height={437}
            data-cursor-text="Uno"
            className="object-contain absolute top-[-10%] sm:top-[-14%] right-[16%] sm:right-[18%] w-[85px] sm:w-[140px] md:w-[185px] -rotate-14 hover:-rotate-18 hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto select-none cursor-pointer"
            priority
          />

          {/* BLUE UNO CARD (FRONT) */}
          <Image
            src="/site-material/PNG/uno-front.png"
            alt="Uno reverse card"
            width={294}
            height={437}
            data-cursor-text="Uno"
            className="object-contain absolute top-[6%] sm:top-[4%] right-[7%] sm:right-[9%] w-[85px] sm:w-[140px] md:w-[185px] rotate-10 hover:rotate-14 hover:scale-105 hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto select-none cursor-pointer z-10"
            priority
          />
        </div>
      </div>

    </footer>
  );
};
