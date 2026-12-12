"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { astrologyOfferings, tarotCategories } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeader } from "@/components/celestial/SectionShell";

interface BookingSectionProps {
  selectedCategory: string;
  onChangeCategory: (value: string) => void;
}

export function BookingSection({
  selectedCategory,
  onChangeCategory,
}: BookingSectionProps) {
  const [name, setName] = useState("");
  const [consultationMode, setConsultationMode] = useState<
    "Online Consultation" | "In-Person Visit"
  >("Online Consultation");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const categoryOptions = useMemo(
    () => [
      ...tarotCategories.map((c) => c.title),
      ...astrologyOfferings.map((a) => a.title),
      "General Inquiry / Undecided",
    ],
    []
  );

  const formattedMessage = useMemo(() => {
    const visitorName = name.trim() || "[Your Name]";
    const chosenCategory = selectedCategory || categoryOptions[0];
    const notes =
      details.trim() || "I would love to know your available consultation slots.";

    return [
      `Namaste ${siteConfig.guideName} (${siteConfig.brandName}),`,
      ``,
      `I would like to inquire about a consultation:`,
      `• Name: ${visitorName}`,
      `• Reading Category: ${chosenCategory}`,
      `• Consultation Mode: ${consultationMode}`,
      `• Preferred Consultation Details: ${notes}`,
      ``,
      `Thank you.`,
    ].join("\n");
  }, [name, selectedCategory, consultationMode, details, categoryOptions]);

  const cleanedNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="book"
      className="relative overflow-hidden bg-[#08050D] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(133,0,245,0.34) 0%, rgba(33,11,57,0.55) 45%, rgba(8,5,13,0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Book a Reading"
          title="Begin Your"
          highlight="Personal Session"
          description="Available both online and in-person. Select your preferred reading category and mode, then send your inquiry directly to Ms. Preeti Sharma via WhatsApp."
        />

        {/* Consultation Modes & Location Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div className="cosmic-card flex items-start gap-4 rounded-2xl p-5">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30223D] bg-[#210B39]/60 text-[#F4C76A]">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-medium text-white">
                Online Consultations
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#B9B3C3]">
                Connect comfortably from anywhere via phone, video call, or
                guided WhatsApp consultation.
              </p>
            </div>
          </div>

          <a
            href={siteConfig.mapsLocationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-card cosmic-card-hover group flex items-start gap-4 rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
          >
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30223D] bg-[#210B39]/60 text-[#F4C76A]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-medium text-white transition-colors group-hover:text-[#F4C76A]">
                  In-Person Studio Visit
                </h3>
                <ExternalLink
                  className="h-4 w-4 text-[#F4C76A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#B9B3C3]">
                Open the pinned studio location on Google Maps for in-person
                sessions by appointment.
              </p>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="cosmic-card mx-auto grid max-w-5xl grid-cols-1 gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="space-y-5 lg:col-span-7">
            <div>
              <label
                htmlFor="booking-category"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#F4C76A]"
              >
                Reading Category
              </label>
              <select
                id="booking-category"
                value={selectedCategory}
                onChange={(e) => onChangeCategory(e.target.value)}
                className="w-full rounded-2xl border border-[#30223D] bg-[#08050D]/90 px-4 py-3.5 text-sm text-white transition-colors focus:border-[#A020F0] focus:outline-none focus:ring-2 focus:ring-[#8500F5]/40"
              >
                {categoryOptions.map((option) => (
                  <option key={option} value={option} className="bg-[#100817]">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#F4C76A]">
                Consultation Mode
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(["Online Consultation", "In-Person Visit"] as const).map(
                  (mode) => {
                    const active = consultationMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setConsultationMode(mode)}
                        className={`rounded-2xl border px-4 py-3 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0] sm:text-sm ${
                          active
                            ? "border-[#A020F0] bg-[#210B39]/80 text-white shadow-[0_0_20px_rgba(133,0,245,0.28)]"
                            : "border-[#30223D] bg-[#08050D]/80 text-[#B9B3C3] hover:border-[#A020F0]/50 hover:text-white"
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#F4C76A]"
              >
                Your Name
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-[#30223D] bg-[#08050D]/90 px-4 py-3.5 text-sm text-white placeholder-[#B9B3C3]/45 transition-colors focus:border-[#A020F0] focus:outline-none focus:ring-2 focus:ring-[#8500F5]/40"
              />
            </div>

            <div>
              <label
                htmlFor="booking-details"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#F4C76A]"
              >
                Preferred Consultation Details
              </label>
              <textarea
                id="booking-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share your preferred day/time or brief context for your reading..."
                className="w-full resize-none rounded-2xl border border-[#30223D] bg-[#08050D]/90 px-4 py-3.5 text-sm leading-relaxed text-white placeholder-[#B9B3C3]/45 transition-colors focus:border-[#A020F0] focus:outline-none focus:ring-2 focus:ring-[#8500F5]/40"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#30223D] bg-[#08050D]/75 p-6 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4C76A]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Message Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#30223D] bg-[#100817] px-3 py-1 text-[11px] font-medium text-[#B9B3C3] transition-colors hover:border-[#A020F0] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A020F0]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#F4C76A]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl border border-[#30223D]/70 bg-[#100817]/80 p-4 font-sans-body text-xs leading-relaxed text-[#B9B3C3]">
                {formattedMessage}
              </pre>
            </div>

            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-violet-glow inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-semibold tracking-wide text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>

              <p className="mt-3 text-center text-xs leading-relaxed text-[#B9B3C3]">
                WhatsApp:{" "}
                <span className="font-medium text-[#F4C76A]">
                  {siteConfig.whatsappDisplay}
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#30223D] to-transparent"
      />
    </section>
  );
}
