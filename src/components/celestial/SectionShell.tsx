"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      } mb-12 sm:mb-16`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[#30223D] bg-[#100817]/80 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F4C76A] ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#F4C76A] shadow-[0_0_8px_#F4C76A]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-normal tracking-[-0.01em] text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        {highlight && (
          <span className="italic font-light text-[#F4C76A]">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#B9B3C3] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
