"use client";

import React from "react";
import { motion } from "framer-motion";

const STARS = [
  { top: "8%", left: "12%", size: 2, delay: 0, duration: 5.5, gold: true },
  { top: "14%", left: "34%", size: 1.5, delay: 1.2, duration: 6.2, gold: false },
  { top: "22%", left: "68%", size: 2.5, delay: 0.4, duration: 4.8, gold: true },
  { top: "19%", left: "88%", size: 1.5, delay: 2.1, duration: 7.0, gold: false },
  { top: "38%", left: "6%", size: 2, delay: 1.7, duration: 5.8, gold: false },
  { top: "46%", left: "48%", size: 1.5, delay: 0.8, duration: 6.5, gold: true },
  { top: "54%", left: "92%", size: 2.2, delay: 1.5, duration: 5.2, gold: true },
  { top: "68%", left: "18%", size: 1.8, delay: 2.4, duration: 6.0, gold: false },
  { top: "74%", left: "58%", size: 2.2, delay: 0.3, duration: 5.4, gold: true },
  { top: "83%", left: "82%", size: 1.6, delay: 1.9, duration: 6.8, gold: false },
  { top: "88%", left: "31%", size: 2, delay: 0.9, duration: 5.9, gold: false },
  { top: "31%", left: "24%", size: 1.5, delay: 2.8, duration: 6.1, gold: true },
];

export function Starfield() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {STARS.map((star, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.gold ? "#F4C76A" : "#FFFFFF",
            boxShadow: star.gold
              ? "0 0 8px rgba(244, 199, 106, 0.7)"
              : "0 0 6px rgba(160, 32, 240, 0.7)",
          }}
          animate={{
            opacity: [0.18, 0.85, 0.2],
            scale: [0.9, 1.35, 0.9],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
