"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Feather, Heart, Instagram, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { translations } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/celestial/SectionShell";

const PILLAR_ICONS = [Feather, Heart, Sparkles];

export function GuideSection() {
  const { lang } = useLanguage();
  const t = translations[lang].guide;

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
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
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
                  alt={`${siteConfig.guideName} — Tarot Reader and Spiritual Guide at Cosmic Katha`}
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08050D]/90 via-[#08050D]/40 to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                  <div>
                    {/* Guide name stays in English as requested */}
                    <p className="font-display text-2xl font-medium text-white">
                      {siteConfig.guideName}
                    </p>
                    <p className="text-xs tracking-wider uppercase text-[#F4C76A]">
                      {t.roleLabel}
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#30223D] bg-[#08050D]/80 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#B9B3C3]">
              {t.introBadge}
            </div>

            <h3 className="font-display mt-4 text-3xl font-normal leading-snug text-white sm:text-4xl">
              {t.quoteStart}
              <span className="italic text-[#F4C76A]">{t.quoteHighlight}</span>
              {t.quoteEnd}
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-[1.8] text-[#B9B3C3] sm:text-base">
              <p>
                {t.bio1Prefix}
                {t.bio1Rest}
              </p>
              <p>{t.bio2}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] ?? Sparkles;
                return (
                  <div
                    key={idx}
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
                  {t.instaPrefix} ({siteConfig.socialLinks.instagramHandle})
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
