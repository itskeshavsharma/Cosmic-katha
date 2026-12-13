"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Heart,
  Moon,
  Sparkles,
  Wand2,
} from "lucide-react";
import { tarotCategories, TarotCategory } from "@/data/services";
import { translations } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/celestial/SectionShell";

interface TarotSectionProps {
  onSelectCategory: (categoryId: string) => void;
}

const SYMBOL_ICONS: Record<TarotCategory["symbol"], React.ElementType> = {
  heart: Heart,
  briefcase: Briefcase,
  sparkles: Sparkles,
  compass: Compass,
  moon: Moon,
  wand: Wand2,
};

export function TarotSection({ onSelectCategory }: TarotSectionProps) {
  const { lang } = useLanguage();
  const t = translations[lang].tarot;

  return (
    <section
      id="tarot"
      className="relative overflow-hidden bg-[#08050D] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-[460px] w-[460px] rounded-full opacity-55 blur-[130px]"
        style={{ background: "rgba(133, 0, 245, 0.22)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />

        {/* Featured supplied tarot artwork showcase strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="cosmic-card mb-10 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="flex justify-center lg:col-span-4">
            <div className="relative w-44 sm:w-52">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
                style={{ background: "rgba(133, 0, 245, 0.35)" }}
              />
              <Image
                src="/images/tarot-cards.png"
                alt="Tarot deck artwork for Cosmic Katha"
                width={1626}
                height={1713}
                quality={100}
                unoptimized
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_18px_32px_rgba(8,5,13,0.9)]"
              />
            </div>
          </div>

          <div className="text-center lg:col-span-8 lg:text-left">
            <span className="inline-block rounded-full border border-[#30223D] bg-[#210B39]/60 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4C76A]">
              {t.showcaseBadge}
            </span>
            <h3 className="font-display mt-3 text-2xl font-normal text-white sm:text-3xl">
              {t.showcaseTitleStart}
              <span className="italic text-[#F4C76A]">
                {t.showcaseTitleHighlight}
              </span>
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[#B9B3C3] sm:text-base">
              {t.showcaseBody}
            </p>
          </div>
        </motion.div>

        {/* Interactive Tarot Category Cards (without Duration TBD / Fee) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tarotCategories.map((item, idx) => {
            const Icon = SYMBOL_ICONS[item.symbol];
            const cardTitle = lang === "hi" ? item.titleHi : item.title;
            const cardDesc =
              lang === "hi" ? item.descriptionHi : item.description;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="cosmic-card cosmic-card-hover group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#30223D] bg-[#210B39]/60 text-[#F4C76A] transition-colors duration-300 group-hover:border-[#A020F0]/60 group-hover:bg-[#8500F5]/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[#30223D] bg-[#08050D]/80 px-3 py-1 text-[11px] font-medium tracking-wide text-[#B9B3C3]">
                      {t.statusProposed}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-white transition-colors group-hover:text-[#F4C76A]">
                    {cardTitle}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#B9B3C3]">
                    {cardDesc}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#30223D]/70 pt-5">
                  <a
                    href="#book"
                    onClick={() => onSelectCategory(item.id)}
                    className="inline-flex w-full items-center justify-between rounded-full border border-[#30223D] bg-[#08050D]/70 px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-300 group-hover:border-[#A020F0]/70 group-hover:bg-[#8500F5]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
                  >
                    <span>{t.bookReading}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#F4C76A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#30223D] to-transparent"
      />
    </section>
  );
}
