"use client";

import React from "react";

interface CosmicLogoProps {
  compact?: boolean;
}

export function CosmicLogo({ compact = false }: CosmicLogoProps) {
  return (
    <span className="group inline-flex items-center gap-3 select-none">
      {/* Delicate crescent moon & four-point star emblem */}
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#30223D] bg-[#100817]/80 shadow-[0_0_20px_rgba(133,0,245,0.28)] transition-colors duration-300 group-hover:border-[#A020F0]/60">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path
            d="M21.5 8.2A9.8 9.8 0 1 0 27.8 23.4A8.2 8.2 0 1 1 21.5 8.2Z"
            stroke="#F4C76A"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 11.5L24.3 13.7L26.5 14.5L24.3 15.3L23.5 17.5L22.7 15.3L20.5 14.5L22.7 13.7L23.5 11.5Z"
            fill="#F4C76A"
          />
          <circle cx="13" cy="25.5" r="0.9" fill="#A020F0" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-medium tracking-[0.06em] text-white transition-colors duration-300 group-hover:text-[#F4C76A] sm:text-[1.6rem]">
          Cosmic{" "}
          <span className="italic font-normal text-[#F4C76A]">Katha</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.28em] text-[#B9B3C3]/80">
            Tarot &amp; Astrology
          </span>
        )}
      </span>
    </span>
  );
}
