"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { translations } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/celestial/SectionShell";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { lang } = useLanguage();
  const t = translations[lang].testimonials;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const current = testimonials[activeIndex];
  const quoteText = lang === "hi" ? current.quoteHi : current.quote;
  const clientName = lang === "hi" ? current.clientNameHi : current.clientName;
  const sessionType =
    lang === "hi" ? current.sessionTypeHi : current.sessionType;

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#08050D] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[130px]"
        style={{ background: "rgba(133, 0, 245, 0.25)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />

        {/* Featured Carousel Card */}
        <div className="mx-auto max-w-4xl">
          <div className="cosmic-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#30223D] bg-[#08050D]/80 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4C76A]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {t.badgeLabel}
              </span>
              <Quote
                className="h-7 w-7 text-[#F4C76A]/40"
                aria-hidden="true"
              />
            </div>

            <div className="min-h-[150px] sm:min-h-[125px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-${lang}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <p className="font-display text-xl font-normal italic leading-relaxed text-white sm:text-2xl lg:text-[1.75rem]">
                    “{quoteText}”
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#30223D]/70 pt-5">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {clientName}
                      </p>
                      <p className="text-xs text-[#B9B3C3]">{sessionType}</p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="flex items-center gap-1.5 text-[#F4C76A]/70"
                    >
                      <span className="text-xs">✦</span>
                      <span className="text-xs">✦</span>
                      <span className="text-xs">✦</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A] ${
                    idx === activeIndex
                      ? "w-8 bg-gradient-to-r from-[#8500F5] to-[#F4C76A]"
                      : "w-2 bg-[#30223D] hover:bg-[#A020F0]/60"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30223D] bg-[#100817]/90 text-white transition-colors hover:border-[#A020F0] hover:bg-[#210B39] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
              >
                <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30223D] bg-[#100817]/90 text-white transition-colors hover:border-[#A020F0] hover:bg-[#210B39] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
              >
                <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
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
