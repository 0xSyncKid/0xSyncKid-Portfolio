"use client";

import React from "react";
import Image from "next/image";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative w-full overflow-hidden">

      {/* 1. ANIMATED FOOTER CUTTING BOARD & STICKER SCENE */}
      <div className="relative mx-auto w-full max-w-[900px] aspect-[2086/769] select-none pointer-events-none px-4">
        {/* GREEN CUTTING BOARD BASE */}
        <div className="relative w-full h-full">
          <Image
            src="/site-material/PNG/footer-green-board-joynal-bin-tofajjal.png"
            alt="Footer cutting mat"
            fill
            className="object-contain select-none pointer-events-none inline-block animate-float-idle will-change-transform"
            priority
          />

          {/* VINTAGE / MODERN PHONE */}
          <div className="absolute top-[8%] left-[10%] w-[18%] aspect-[457/674] pointer-events-auto cursor-pointer group">
            <Image
              src="/site-material/PNG/phone.png"
              alt="Joynal's Phone"
              fill
              className="object-contain -rotate-12 group-hover:-rotate-6 group-hover:scale-105 transition-all duration-300 drop-shadow-md"
            />
          </div>

          {/* POST-IT NOTE / PAPER */}
          <div className="absolute top-[16%] left-[34%] w-[15%] aspect-[268/265] pointer-events-auto cursor-pointer group">
            <Image
              src="/site-material/PNG/paper.png"
              alt="Sticky note"
              fill
              className="object-contain rotate-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 drop-shadow-sm"
            />
          </div>

          {/* UNO CARDS (FANNED) */}
          <div className="absolute top-[12%] right-[22%] w-[22%] aspect-[417/371] pointer-events-auto cursor-pointer group">
            <div className="relative w-full h-full">
              {/* Back card */}
              <div className="absolute inset-0 -rotate-12 group-hover:-rotate-20 transition-transform duration-300">
                <Image
                  src="/site-material/PNG/uno-back.png"
                  alt="Uno card back"
                  fill
                  className="object-contain drop-shadow-md"
                />
              </div>
              {/* Front card */}
              <div className="absolute inset-0 rotate-6 group-hover:rotate-12 transition-transform duration-300">
                <Image
                  src="/site-material/PNG/uno-front.png"
                  alt="Uno wild card"
                  fill
                  className="object-contain drop-shadow-md"
                />
              </div>
            </div>
          </div>

          {/* SPROUTS / GRASS (ANIMATED SWAY) */}
          <div className="absolute bottom-[10%] left-[8%] w-[13%] aspect-[251/256] pointer-events-none">
            <Image
              src="/site-material/PNG/grass 1.png"
              alt="Decorative grass"
              fill
              className="object-contain animate-sway will-change-transform drop-shadow-sm"
            />
          </div>

          <div
            className="absolute bottom-[8%] right-[10%] w-[12%] aspect-[246/242] pointer-events-none"
            style={{ animationDelay: "-1.5s" }}
          >
            <Image
              src="/site-material/PNG/grass 2.png"
              alt="Decorative grass"
              fill
              className="object-contain animate-sway will-change-transform drop-shadow-sm"
            />
          </div>

          {/* SIGN / SEAL STAMP */}
          <div className="absolute bottom-[16%] right-[32%] w-[11%] aspect-[308/308] pointer-events-auto cursor-pointer group z-20">
            <Image
              src="/site-material/PNG/sign.png"
              alt="Quality seal"
              fill
              className="object-contain drop-shadow-md group-hover:rotate-45 group-hover:scale-110 transition-all duration-500"
            />
          </div>

          {/* FLAME STICKER */}
          <div className="absolute bottom-[22%] left-[26%] w-[9%] aspect-[70/70] pointer-events-auto cursor-pointer group z-20">
            <Image
              src="/site-material/PNG/flame-joynal-bin-tofajjal.png"
              alt="Flame sticker"
              fill
              className="object-contain drop-shadow-md animate-gentle-bounce will-change-transform group-hover:scale-125 transition-transform duration-200"
            />
          </div>
        </div>
      </div>


    </footer>
  );
};
