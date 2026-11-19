"use client";

import React, { useEffect, useRef, useState } from "react";

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const currentLabelRef = useRef<string>("You");
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [label, setLabel] = useState<string>("You");

  useEffect(() => {
    // Inject global stylesheet to completely suppress all default & pointer cursors everywhere
    const styleEl = document.createElement("style");
    styleEl.id = "global-hide-cursor";
    styleEl.textContent = `
      *, *::before, *::after,
      *:hover, *:focus, *:active,
      html, body,
      a, a:hover, a:focus, a:active, a:any-link,
      button, button:hover, button:focus, button:active,
      [role="button"], [role="button"]:hover, [role="button"]:focus, [role="button"]:active,
      input, textarea, select, label,
      [type="button"], [type="reset"], [type="submit"] {
        cursor: none !important;
      }
    `;
    document.head.appendChild(styleEl);

    document.documentElement.style.cursor = "none";
    document.body.style.cursor = "none";

    const onMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      if (!isVisible) {
        setIsVisible(true);
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check hovered element for dynamic cursor label
      const target = e.target as HTMLElement | null;
      let newLabel = "You";

      if (target) {
        // 1. Explicit data-cursor-text
        const customText = target
          .closest<HTMLElement>("[data-cursor-text]")
          ?.getAttribute("data-cursor-text");

        // 2. Explicit data-cursor-id
        const cursorId = target
          .closest<HTMLElement>("[data-cursor-id]")
          ?.getAttribute("data-cursor-id");

        // 3. CTA kind
        const ctaEl = target.closest<HTMLElement>("[data-cursor-kind='cta']");

        // 4. Form inputs
        const inputEl = target.closest<HTMLElement>("input, textarea");

        // 5. Links & Buttons
        const linkEl = target.closest<HTMLAnchorElement>("a");
        const buttonEl = target.closest<HTMLButtonElement>("button, [role='button']");

        if (customText) {
          newLabel = customText;
        } else if (cursorId === "hero-work" || cursorId === "projects") {
          newLabel = "View";
        } else if (cursorId === "hero-resume" || cursorId === "resume") {
          newLabel = "Resume";
        } else if (cursorId) {
          newLabel = cursorId;
        } else if (inputEl) {
          newLabel = "Type";
        } else if (linkEl) {
          if (linkEl.getAttribute("target") === "_blank") {
            newLabel = "Open ↗";
          } else if (linkEl.getAttribute("href")?.startsWith("mailto:")) {
            newLabel = "Email";
          } else {
            newLabel = "View";
          }
        } else if (ctaEl || buttonEl) {
          newLabel = "Click";
        }
      }

      if (newLabel !== currentLabelRef.current) {
        currentLabelRef.current = newLabel;
        setLabel(newLabel);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      styleEl.remove();
      document.documentElement.style.cursor = "";
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible]);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[999999] transition-opacity duration-200 select-none will-change-transform ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        transform: "translate3d(-100px, -100px, 0)",
      }}
      aria-hidden="true"
    >
      <div
        className={`relative flex items-start transition-transform duration-100 origin-top-left ${
          isClicking ? "scale-90" : "scale-100"
        }`}
      >
        {/* Blue Pointer SVG */}
        <svg
          width="16"
          height="19"
          viewBox="128 65 319 382"
          aria-hidden="true"
          className="overflow-visible"
        >
          <path
            d="M128 112 Q128 65 172 65 Q188 65 202 76 L432 262 Q447 275 447 295 Q447 335 407 335 L330 335 Q292 335 266 366 L214 430 Q200 447 180 447 Q143 447 141 405 Z"
            fill="#0D99FF"
          />
        </svg>

        {/* Dynamic Label Pill */}
        <span className="absolute left-[13px] top-[13px] bg-[#0D99FF] text-white text-[12px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm leading-normal transition-all duration-150">
          {label}
        </span>
      </div>
    </div>
  );
};
