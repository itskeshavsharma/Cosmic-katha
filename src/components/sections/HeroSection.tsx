"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { translations } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { ZodiacWheel } from "@/components/celestial/ZodiacWheel";
import { Starfield } from "@/components/celestial/Starfield";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  const cardStageRef = useRef<HTMLDivElement>(null);
  const resetTimerRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 18 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [16, -16]);
  const translateX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const translateY = useTransform(springY, [-0.5, 0.5], [-12, 12]);

  const updateTiltFromPoint = (clientX: number, clientY: number) => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    const rect = cardStageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(
      -0.5,
      Math.min(0.5, (clientX - rect.left) / rect.width - 0.5)
    );
    const y = Math.max(
      -0.5,
      Math.min(0.5, (clientY - rect.top) / rect.height - 0.5)
    );
    mouseX.set(x);
    mouseY.set(y);
  };

  const resetTilt = (delayMs = 0) => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    if (delayMs > 0) {
      resetTimerRef.current = window.setTimeout(() => {
        mouseX.set(0);
        mouseY.set(0);
        resetTimerRef.current = null;
      }, delayMs);
    } else {
      mouseX.set(0);
      mouseY.set(0);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    updateTiltFromPoint(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updateTiltFromPoint(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    resetTilt(e.pointerType === "mouse" ? 0 : 450);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      updateTiltFromPoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      updateTiltFromPoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] overflow-hidden bg-[#08050D] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:flex lg:min-h-screen lg:items-center lg:pt-28 lg:pb-20"
    >
      {/* Atmospheric cosmic purple glows matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 -left-40 h-[540px] w-[640px] rounded-full opacity-90 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(133,0,245,0.42) 0%, rgba(33,11,57,0.68) 45%, rgba(8,5,13,0) 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-10%] h-[520px] w-[520px] rounded-full opacity-75 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(133,0,245,0.28) 0%, rgba(33,11,57,0.45) 50%, rgba(8,5,13,0) 78%)",
        }}
      />

      <Starfield />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#30223D] bg-[#100817]/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#B9B3C3] backdrop-blur-md shadow-[0_0_20px_rgba(33,11,57,0.5)]">
            <Sparkles className="h-3.5 w-3.5 text-[#F4C76A]" aria-hidden="true" />
            <span>{t.badge}</span>
          </div>

          <h1 className="font-display text-[2.65rem] font-normal leading-[1.12] tracking-[-0.015em] text-white sm:text-[3.5rem] lg:text-[4.15rem] xl:text-[4.55rem]">
            {t.headlineStart}
            <span className="italic font-light text-[#F4C76A]">
              {t.headlineGold}
            </span>
            {t.headlineMid}
            <span className="bg-gradient-to-r from-white via-[#F4C76A] to-[#B9B3C3] bg-clip-text text-transparent">
              {t.headlineGradient}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-[1.75] text-[#B9B3C3] sm:text-base lg:mx-0 lg:text-[17px]">
            {t.description}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#book"
              className="btn-violet-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide text-white sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
            >
              <span>{t.bookCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#tarot"
              className="inline-flex w-full items-center justify-center rounded-full border border-[#30223D] bg-[#100817]/75 px-7 py-3.5 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-[#A020F0]/70 hover:bg-[#210B39]/60 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
            >
              {t.exploreCta}
            </a>
          </div>
        </motion.div>

        {/* Right Celestial Card Stage — responsive to mouse, pointer, and touch */}
        <div
          ref={cardStageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => resetTilt(350)}
          onPointerLeave={() => resetTilt(0)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => resetTilt(450)}
          onTouchCancel={() => resetTilt(350)}
          className="relative flex touch-pan-y select-none items-center justify-center py-6 lg:col-span-6 lg:py-10"
          style={{ perspective: "1100px" }}
        >
          {/* Rotating Zodiac Wheel backdrop */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <ZodiacWheel
              size={620}
              opacity={0.34}
              duration={120}
              className="h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] lg:h-[580px] lg:w-[580px]"
            />
          </div>

          {/* Soft ambient purple glow directly behind cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full blur-[90px] sm:h-80 sm:w-80"
            style={{ background: "rgba(133, 0, 245, 0.35)" }}
          />

          {/* Floating touch- & mouse-responsive supplied tarot cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              rotateX,
              rotateY,
              x: translateX,
              y: translateY,
              transformStyle: "preserve-3d",
            }}
            className="relative z-10 w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[440px]"
          >
            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 1.02 }}
              className="relative drop-shadow-[0_28px_50px_rgba(8,5,13,0.9)]"
            >
              <Image
                src="/images/tarot-cards.png"
                alt="Original purple and gold celestial tarot cards for Cosmic Katha"
                width={1626}
                height={1713}
                quality={100}
                unoptimized
                priority
                draggable={false}
                className="h-auto w-full select-none object-contain"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#30223D] to-transparent"
      />
    </section>
  );
}
