"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Orbit, Sparkles } from "lucide-react";
import { astrologyOfferings } from "@/data/services";
import { SectionHeader } from "@/components/celestial/SectionShell";
import { ZodiacWheel } from "@/components/celestial/ZodiacWheel";

interface AstrologySectionProps {
  onSelectCategory: (categoryTitle: string) => void;
}

export function AstrologySection({ onSelectCategory }: AstrologySectionProps) {
  return (
    <section
      id="astrology"
      className="relative overflow-hidden bg-[#100817] py-20 sm:py-28"
    >
      {/* Background rotating Zodiac wheel accent */}
      <div className="pointer-events-none absolute top-1/2 -left-48 -translate-y-1/2 opacity-60 sm:-left-32">
        <ZodiacWheel size={560} opacity={0.18} duration={140} />
      </div>

      {/* Subtle purple & gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full opacity-50 blur-[130px]"
        style={{ background: "rgba(133, 0, 245, 0.24)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Astrology Consultations"
          title="Celestial Patterns &"
          highlight="Personal Timing"
          description="Thoughtful astrology consultations shaped around clarity and reflection. Service titles, descriptions, and fees below are cleanly structured for easy customization."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {astrologyOfferings.map((offering, idx) => (
            <motion.article
              key={offering.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="cosmic-card cosmic-card-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-8"
            >
              {/* Subtle constellation lines inside card */}
              <svg
                viewBox="0 0 120 60"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-14 w-28 opacity-30 transition-opacity duration-300 group-hover:opacity-65"
              >
                <path
                  d="M8 44 L38 18 L72 34 L110 10"
                  stroke="#F4C76A"
                  strokeWidth="0.9"
                  strokeDasharray="2 3"
                />
                <circle cx="8" cy="44" r="1.8" fill="#F4C76A" />
                <circle cx="38" cy="18" r="2.2" fill="#A020F0" />
                <circle cx="72" cy="34" r="1.8" fill="#F4C76A" />
                <circle cx="110" cy="10" r="2" fill="#FFFFFF" />
              </svg>

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#30223D] bg-[#210B39]/70 text-[#F4C76A]">
                    <Orbit className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#30223D] bg-[#08050D]/80 px-3 py-1 text-[11px] font-medium text-[#B9B3C3]">
                    {offering.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-medium text-white sm:text-[1.65rem]">
                  {offering.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.75] text-[#B9B3C3]">
                  {offering.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#30223D]/70 pt-5">
                <div className="mb-5 flex items-center justify-between text-xs">
                  <span className="text-[#B9B3C3]">
                    {offering.durationPlaceholder}
                  </span>
                  <span className="font-semibold text-[#F4C76A]">
                    {offering.pricePlaceholder}
                  </span>
                </div>

                <a
                  href="#book"
                  onClick={() => onSelectCategory(offering.title)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#30223D] bg-[#08050D]/80 px-5 py-3 text-xs font-semibold tracking-wide text-white transition-all duration-300 group-hover:border-[#A020F0] group-hover:bg-[#8500F5]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
                >
                  <Sparkles
                    className="h-3.5 w-3.5 text-[#F4C76A]"
                    aria-hidden="true"
                  />
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#30223D] to-transparent"
      />
    </section>
  );
}
