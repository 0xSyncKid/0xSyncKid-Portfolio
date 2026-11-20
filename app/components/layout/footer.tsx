"use client";

import React from "react";
import Image from "next/image";

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full pb-0 [clip-path:inset(-160px_0px_0px_0px)]">
      {/* CUTTING BOARD SCENE */}
      <div className="relative mx-auto w-full max-w-[880px] aspect-[2086/769] select-none pointer-events-none translate-y-3 sm:translate-y-4">
        {/* GREEN CUTTING BOARD BASE */}
        <div className="relative w-full h-full">
          <Image
            src="/site-material/PNG/footer-green-board-joynal-bin-tofajjal.png"
            alt="Footer cutting mat"
            fill
            className="object-contain object-bottom select-none pointer-events-none inline-block drop-shadow-sm"
            priority
          />

          {/* 1. TORN NOTEBOOK PAPER (BOTTOM-LEFT UNDER PHONE) */}
          <div className="absolute bottom-2 left-[-2%] sm:left-[0%] w-[40%] aspect-[718/531] pointer-events-auto z-10">
            <Image
              src="/site-material/PNG/paper.png"
              alt="Ripped paper note"
              fill
              className="object-contain object-bottom -rotate-[3deg] drop-shadow-sm select-none"
            />
          </div>

          {/* 2. RED "START" OCTAGONAL STICKER (BEHIND TOP-RIGHT OF PHONE) */}
          <div className="absolute top-[-22%] left-[17%] sm:left-[19%] w-[16%] aspect-[240/260] pointer-events-auto cursor-pointer group z-15">
            <div className="relative w-full h-full rotate-[6deg] group-hover:rotate-[12deg] group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/site-material/SVG/start-sticker.svg"
                alt="Start sticker"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>
          </div>

          {/* 3. NOKIA PHONE (RESTING ON TOP OF PAPER, TILTED RIGHT) */}
          <div className="absolute bottom-[4%] left-[6%] sm:left-[8%] w-[20%] aspect-[457/674] pointer-events-auto cursor-pointer group z-20">
            <div className="relative w-full h-full rotate-[6deg] group-hover:rotate-[2deg] group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/site-material/PNG/phone.png"
                alt="Joynal's Phone"
                fill
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>

          {/* 4. CENTER LOGO / MONOGRAM STICKER */}
          <div className="absolute top-[28%] left-1/2 -translate-x-1/2 w-[12%] aspect-[1024/564] pointer-events-auto cursor-pointer group z-20">
            <div className="relative w-full h-full group-hover:scale-110 transition-transform duration-300">
              <Image
                src="/site-material/PNG/j-joynal-bin-tofajjal.png"
                alt="Joynal logo"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>
          </div>

          {/* 5. WHITE COPYRIGHT LABEL STICKER (UNDER CENTER LOGO) */}
          <div className="absolute bottom-[28%] left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
            <div className="bg-white text-[#18181b] px-3 sm:px-4 py-1 sm:py-1.5 rounded-[4px] border border-black/15 shadow-[0px_2px_8px_rgba(0,0,0,0.08)] select-none whitespace-nowrap">
              <p className="text-[10px] sm:text-[11.5px] font-mono tracking-tight font-medium">
                Copyright © {new Date().getFullYear()} Joynal Bin Tofajjal. All rights reserved.
              </p>
            </div>
          </div>

          {/* 6. UNO CARDS STACK (RIGHT SIDE, STANDING TALL & TILTED LEFT) */}
          <div className="absolute top-[-26%] right-[14%] sm:right-[16%] w-[26%] aspect-[301/437] pointer-events-auto cursor-pointer group z-20">
            <div className="relative w-full h-full">
              {/* Black Uno Card (Back) */}
              <div className="absolute inset-0 w-[80%] aspect-[301/437] -rotate-[16deg] group-hover:-rotate-[22deg] transition-transform duration-300 origin-bottom-right">
                <Image
                  src="/site-material/PNG/uno-back.png"
                  alt="Uno card back"
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>

              {/* Blue Uno Reverse Card (Front) */}
              <div className="absolute inset-0 w-[80%] aspect-[294/437] -rotate-[8deg] translate-x-[30%] translate-y-[15%] group-hover:translate-x-[36%] group-hover:-rotate-[4deg] transition-all duration-300 origin-bottom-left z-10">
                <Image
                  src="/site-material/PNG/uno-front.png"
                  alt="Uno reverse card"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7. FEATURED ON WALL OF PORTFOLIOS BADGE (BOTTOM-RIGHT) */}
      <div className="absolute right-4 sm:right-8 bottom-3 sm:bottom-4 z-30 pointer-events-auto">
        <a
          href="https://wallofportfolios.com"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-text="WOP"
          title="Featured on Wall of Portfolios"
          className="relative inline-block hover:scale-105 active:scale-95 transition-transform duration-200"
        >
          <Image
            src="/site-material/SVG/WOP_Featured_Badge_White.svg"
            alt="Featured on Wall of Portfolios"
            width={106}
            height={50}
            className="w-[90px] sm:w-[102px] h-auto drop-shadow-sm"
          />
        </a>
      </div>
    </footer>
  );
};
