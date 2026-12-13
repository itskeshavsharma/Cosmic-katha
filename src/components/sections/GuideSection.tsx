"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Feather, Heart, Instagram, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeader } from "@/components/celestial/SectionShell";

const PHILOSOPHY_PILLARS = [
  {
    icon: Feather,
    title: "Calm & Grounded Clarity",
    description:
      "Readings are never meant to create fear or dependency. Each session centers on helping you see your options with steadiness and peace.",
  },
  {
    icon: Heart,
    title: "Personal, Attentive Presence",
    description:
      "Every conversation is approached with warmth, patience, and genuine listening—honoring your unique questions without judgment.",
  },
  {
    icon: Sparkles,
    title: "Reflective Spiritual Insight",
    description:
      "Tarot and astrology are offered as thoughtful mirrors for inner awareness, empowering you to move forward with conscious intention.",
  },
];

export function GuideSection() {
  return (
    <section
      id="guide"
      className="relative overflow-hidden bg-[#100817] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-55 blur-[130px]"
        style={{ background: "rgba(33, 11, 57, 0.75)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Meet Your Guide"
          title="The Heart Behind"
          highlight="Cosmic Katha"
          description="An intimate, personal space built on independent study, quiet intuition, and a sincere wish to help people find clarity."
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Supplied Unaltered Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative rounded-[2rem] border border-[#30223D] bg-[#100817] p-3 shadow-[0_24px_64px_rgba(8,5,13,0.95)]">
              {/* Celestial gold corner accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 h-6 w-6 rounded-full border border-[#F4C76A]/60 bg-[#08050D] shadow-[0_0_16px_rgba(244,199,106,0.45)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 rounded-full border border-[#A020F0]/70 bg-[#08050D]"
              />

              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] border border-[#30223D]/70">
                <Image
                  src="/images/guide-portrait.jpg"
                  alt={`${siteConfig.guideName} — Tarot Reader and Astrology Guide at Cosmic Katha`}
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover object-top"
                />
                {/* Soft bottom vignette for nameplate legibility only */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08050D]/90 via-[#08050D]/40 to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                  <div>
                    <p className="font-display text-2xl font-medium text-white">
                      {siteConfig.guideName}
                    </p>
                    <p className="text-xs tracking-wider uppercase text-[#F4C76A]">
                      {siteConfig.guideRoleLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Personal Biography & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#30223D] bg-[#100817] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#B9B3C3]">
              Personal Introduction
            </div>

            <h3 className="font-display mt-4 text-3xl font-normal leading-snug text-white sm:text-4xl">
              “Guidance should feel like a{" "}
              <span className="italic text-[#F4C76A]">warm conversation</span>,
              never a performance.”
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-[1.8] text-[#B9B3C3] sm:text-base">
              <p>
                Welcome to Cosmic Katha. My relationship with tarot and
                astrology grew out of personal reflection—reading, questioning,
                and slowly learning how quiet inner listening brings light to
                uncertain seasons.
              </p>
              <p>
                Rather than offering dramatic claims or rigid predictions, I
                approach every reading as a gentle, collaborative exploration.
                My focus is simple: to help you feel heard, gain thoughtful
                perspective, and reconnect with your own inner clarity.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PHILOSOPHY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="cosmic-card rounded-2xl p-5"
                  >
                    <Icon
                      className="mb-3 h-4.5 w-4.5 text-[#F4C76A]"
                      aria-hidden="true"
                    />
                    <h4 className="font-display text-lg font-medium text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B9B3C3]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#30223D] bg-[#08050D]/80 px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:border-[#A020F0] hover:bg-[#210B39]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
              >
                <Instagram className="h-4 w-4 text-[#F4C76A]" aria-hidden="true" />
                <span>
                  See Our Tarot Work on Instagram ({siteConfig.socialLinks.instagramHandle})
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#B9B3C3]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#30223D] to-transparent"
      />
    </section>
  );
}
