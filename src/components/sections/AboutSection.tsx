"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Compass, HeartHandshake, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/celestial/SectionShell";

const STORY_CHAPTERS = [
  {
    icon: Sparkles,
    label: "Curiosity & Inner Inquiry",
    text: "Her path began quietly—with a personal longing to understand herself, her inner patterns, and the deeper currents beneath everyday life.",
  },
  {
    icon: BookOpen,
    label: "Independent Study & Reflection",
    text: "Through years of self-directed exploration, reading numerous books, and reflecting on timeless spiritual traditions, her understanding grew steadily and organically.",
  },
  {
    icon: Compass,
    label: "A Deepening Passion",
    text: "What started as quiet curiosity evolved into a heartfelt devotion to tarot symbolism and astrology as languages of awareness and timing.",
  },
  {
    icon: HeartHandshake,
    label: "Guiding Others with Care",
    text: "In time, she chose to share this learning—offering calm, grounded readings that help others pause, reflect, and find their own clarity.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#100817] py-20 sm:py-28"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-45 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(33,11,57,0.9) 0%, rgba(8,5,13,0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Story"
          title="Born from Quiet"
          highlight="Curiosity"
          description="Cosmic Katha is rooted in self-discovery, patient study, and the gentle intention to hold a grounded space for others."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Atmospheric Story Frame (ready for future personal photos) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="cosmic-card relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-[70px]"
                style={{ background: "rgba(133, 0, 245, 0.25)" }}
              />

              {/* Delicate constellation SVG motif */}
              <div className="mb-8 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4C76A]">
                  The Journey Within
                </span>
                <svg
                  width="54"
                  height="28"
                  viewBox="0 0 54 28"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 20 L18 8 L34 17 L50 5"
                    stroke="#F4C76A"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                  <circle cx="4" cy="20" r="2" fill="#F4C76A" />
                  <circle cx="18" cy="8" r="2.5" fill="#A020F0" />
                  <circle cx="34" cy="17" r="1.8" fill="#F4C76A" />
                  <circle cx="50" cy="5" r="2.2" fill="#FFFFFF" />
                </svg>
              </div>

              <blockquote className="font-display text-2xl font-normal italic leading-relaxed text-white sm:text-[1.75rem]">
                “Before offering guidance to anyone else, I first had to learn
                how to listen to my own questions with patience and honesty.”
              </blockquote>

              <p className="mt-6 text-sm leading-[1.8] text-[#B9B3C3]">
                This journey did not begin as a profession—it began with reading
                late into quiet evenings, exploring spiritual philosophies, and
                gradually discovering how tarot and astrology mirror the human
                experience.
              </p>

              {/* Reserved subtle photo slot indicator for future images */}
              <div className="mt-8 rounded-2xl border border-dashed border-[#30223D] bg-[#08050D]/60 px-4 py-3 text-xs text-[#B9B3C3]/80">
                Personal study &amp; behind-the-scenes photographs can be placed
                here whenever you are ready to add them.
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Chapters */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const Icon = chapter.icon;
              return (
                <motion.div
                  key={chapter.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="cosmic-card cosmic-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#30223D] bg-[#210B39]/50 text-[#F4C76A]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-white sm:text-2xl">
                    {chapter.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#B9B3C3]">
                    {chapter.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#30223D] to-transparent"
      />
    </section>
  );
}
