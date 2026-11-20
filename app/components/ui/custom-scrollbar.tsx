"use client";

import React, { useEffect, useState, useRef } from "react";

export const CustomScrollbar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const TRACK_HEIGHT = 160; // px
  const THUMB_HEIGHT = 36; // px

  useEffect(() => {
    const handleScrollOrResize = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const currentProgress = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
      setScrollProgress(currentProgress);

      // Show indicator on scroll
      setIsVisible(true);
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = setTimeout(() => {
        if (!isHovered && !isDragging) {
          setIsVisible(false);
        }
      }, 1800);
    };

    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [isHovered, isDragging]);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const targetProgress = Math.min(Math.max(clickY / rect.height, 0), 1);
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: targetProgress * totalHeight,
      behavior: "smooth",
    });
  };

  const handleThumbMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsDragging(true);

    const startY = e.clientY;
    const startProgress = scrollProgress;
    const usableTrack = TRACK_HEIGHT - THUMB_HEIGHT;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaY = moveEvent.clientY - startY;
      const deltaProgress = deltaY / usableTrack;
      const newProgress = Math.min(Math.max(startProgress + deltaProgress, 0), 1);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({
        top: newProgress * totalHeight,
      });
    };

    const onMouseUp = () => {
      setIsDragging(false);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const thumbOffset = scrollProgress * (TRACK_HEIGHT - THUMB_HEIGHT);

  return (
    <>
      {/* 1. Ultra-thin top reading progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none origin-left transition-transform duration-75"
        style={{
          transform: `scaleX(${scrollProgress})`,
          background:
            "linear-gradient(90deg, #f4430c 0%, #ff7849 50%, #f43f5e 100%)",
        }}
        aria-hidden="true"
      />

      {/* 2. Floating right-side capsule scrollbar track */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-cursor-text="Scroll"
        aria-hidden="true"
        className={`fixed right-2.5 top-1/2 -translate-y-1/2 z-40 w-2.5 rounded-full cursor-pointer transition-all duration-300 ${
          isVisible || isHovered || isDragging
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-2 pointer-events-none"
        } ${
          isHovered || isDragging
            ? "w-3.5 bg-black/10 dark:bg-white/10 backdrop-blur-md"
            : "bg-black/5 dark:bg-white/5"
        }`}
        style={{ height: `${TRACK_HEIGHT}px` }}
      >
        {/* Draggable Thumb */}
        <div
          onMouseDown={handleThumbMouseDown}
          className={`absolute left-0 right-0 rounded-full transition-colors duration-150 shadow-sm ${
            isDragging
              ? "bg-[#f4430c] shadow-[0_0_10px_rgba(244,67,12,0.5)] scale-105"
              : isHovered
              ? "bg-[#222222] dark:bg-white"
              : "bg-black/40 dark:bg-white/40"
          }`}
          style={{
            height: `${THUMB_HEIGHT}px`,
            transform: `translateY(${thumbOffset}px)`,
          }}
        />

        {/* Hover percentage badge */}
        {(isHovered || isDragging) && (
          <div
            className="absolute right-5 px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-[#18181b] text-white dark:bg-white dark:text-[#18181b] shadow-md pointer-events-none select-none transition-all"
            style={{
              top: `${thumbOffset + THUMB_HEIGHT / 2}px`,
              transform: "translateY(-50%)",
            }}
          >
            {Math.round(scrollProgress * 100)}%
          </div>
        )}
      </div>
    </>
  );
};
