"use client";

import React from "react";
import { motion } from "framer-motion";

interface ZodiacWheelProps {
  className?: string;
  size?: number;
  opacity?: number;
  duration?: number;
}

const ZODIAC_GLYPHS = [
  "♈",
  "♉",
  "♊",
  "♋",
  "♌",
  "♍",
  "♎",
  "♏",
  "♐",
  "♑",
  "♒",
  "♓",
];

export function ZodiacWheel({
  className = "",
  size = 640,
  opacity = 0.24,
  duration = 110,
}: ZodiacWheelProps) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  const sectors = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        duration,
        ease: "linear",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 600 600"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="wheelFade" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
          </radialGradient>
        </defs>

        {/* Concentric celestial rings */}
        <circle
          cx="300"
          cy="300"
          r="286"
          stroke="#B9B3C3"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle
          cx="300"
          cy="300"
          r="268"
          stroke="#F4C76A"
          strokeOpacity="0.32"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        <circle
          cx="300"
          cy="300"
          r="230"
          stroke="#B9B3C3"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <circle
          cx="300"
          cy="300"
          r="158"
          stroke="#B9B3C3"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle
          cx="300"
          cy="300"
          r="94"
          stroke="#F4C76A"
          strokeOpacity="0.3"
          strokeWidth="0.85"
        />
        <circle
          cx="300"
          cy="300"
          r="38"
          stroke="#B9B3C3"
          strokeOpacity="0.32"
          strokeWidth="0.85"
        />

        {/* Degree tick marks */}
        {ticks.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const isMajor = angle % 30 === 0;
          const r1 = isMajor ? 268 : 276;
          const r2 = 286;
          return (
            <line
              key={angle}
              x1={300 + r1 * Math.cos(rad)}
              y1={300 + r1 * Math.sin(rad)}
              x2={300 + r2 * Math.cos(rad)}
              y2={300 + r2 * Math.sin(rad)}
              stroke={isMajor ? "#F4C76A" : "#B9B3C3"}
              strokeOpacity={isMajor ? 0.55 : 0.25}
              strokeWidth={isMajor ? 1.2 : 0.7}
            />
          );
        })}

        {/* 12 zodiac house dividers, starbursts, and glyphs */}
        {sectors.map((angle, idx) => {
          const lineRad = (angle * Math.PI) / 180;
          const midRad = ((angle + 15) * Math.PI) / 180;
          const glyphX = 300 + 194 * Math.cos(midRad);
          const glyphY = 300 + 194 * Math.sin(midRad);
          const starX = 300 + 249 * Math.cos(midRad);
          const starY = 300 + 249 * Math.sin(midRad);

          return (
            <g key={angle}>
              <line
                x1={300 + 94 * Math.cos(lineRad)}
                y1={300 + 94 * Math.sin(lineRad)}
                x2={300 + 268 * Math.cos(lineRad)}
                y2={300 + 268 * Math.sin(lineRad)}
                stroke="#B9B3C3"
                strokeOpacity="0.28"
                strokeWidth="0.85"
              />
              {/* Small 4-point star in outer ring */}
              <path
                d={`M ${starX} ${starY - 5} L ${starX + 1.4} ${starY - 1.4} L ${starX + 5} ${starY} L ${starX + 1.4} ${starY + 1.4} L ${starX} ${starY + 5} L ${starX - 1.4} ${starY + 1.4} L ${starX - 5} ${starY} L ${starX - 1.4} ${starY - 1.4} Z`}
                fill="#F4C76A"
                fillOpacity="0.48"
              />
              <text
                x={glyphX}
                y={glyphY}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#B9B3C3"
                fillOpacity="0.58"
                fontSize="18"
                fontFamily="serif"
                transform={`rotate(${angle + 105}, ${glyphX}, ${glyphY})`}
              >
                {ZODIAC_GLYPHS[idx]}
              </text>
            </g>
          );
        })}

        {/* Sacred inner 12-point geometry */}
        <polygon
          points="300,152 340,260 448,300 340,340 300,448 260,340 152,300 260,260"
          stroke="#A020F0"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}
