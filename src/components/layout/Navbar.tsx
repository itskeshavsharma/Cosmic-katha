"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { translations } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { CosmicLogo } from "@/components/celestial/CosmicLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].nav;

  const navItems = [
    { label: t.home, href: "#home" },
    { label: t.about, href: "#about" },
    { label: t.tarot, href: "#tarot" },
    { label: t.guide, href: "#guide" },
    { label: t.testimonials, href: "#testimonials" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((item) => item.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(`#${id}`);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.replace(/^#/, "");
    setMobileOpen(false);
    setActiveId(href);

    window.setTimeout(() => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    }, 140);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#30223D]/80 bg-[#08050D]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(8,5,13,0.75)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
          aria-label="Cosmic Katha Home"
        >
          <CosmicLogo />
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-7">
          {navItems.map((item) => {
            const isActive = activeId === item.href;
            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  className={`relative rounded py-1.5 text-[13.5px] font-medium tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0] ${
                    isActive
                      ? "text-white"
                      : "text-[#B9B3C3] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#8500F5] via-[#A020F0] to-[#F4C76A]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#book"
            className="btn-violet-glow hidden rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-white sm:inline-flex sm:items-center sm:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
          >
            {t.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30223D] bg-[#100817]/90 text-white transition-colors hover:border-[#A020F0] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-b border-[#30223D] bg-[#08050D]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pt-2 pb-6 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeId === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-[#30223D] bg-[#210B39]/70 text-white"
                        : "text-[#B9B3C3] hover:bg-[#100817] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#book"
                onClick={(e) => handleMobileNavClick(e, "#book")}
                className="btn-violet-glow mt-3 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                {t.bookCta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
