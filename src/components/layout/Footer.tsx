import React from "react";
import { ExternalLink, Instagram, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CosmicLogo } from "@/components/celestial/CosmicLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#30223D] bg-[#08050D] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <CosmicLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B9B3C3]">
              {siteConfig.brandTagline} with{" "}
              <span className="text-white">{siteConfig.guideName}</span>. A calm
              sanctuary for intuitive tarot insight and reflective astrology
              guidance.
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#B9B3C3]">
              <p>{siteConfig.businessLocation}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F4C76A] transition-colors hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#B9B3C3] transition-colors hover:text-[#F4C76A]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#F4C76A]" aria-hidden="true" />
                  <span>{siteConfig.socialLinks.instagramHandle}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.mapsLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#B9B3C3] transition-colors hover:text-[#F4C76A]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#F4C76A]" aria-hidden="true" />
                  <span>View Studio on Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4C76A]">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#B9B3C3] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="text-[#F4C76A] transition-colors hover:text-white"
                >
                  Book a Reading
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4C76A]">
              Consultation Note
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#B9B3C3]/85">
              {siteConfig.consultationDisclaimer}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#30223D]/70 pt-6 text-xs text-[#B9B3C3]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <p>Crafted with quiet intention &amp; cosmic clarity.</p>
        </div>
      </div>
    </footer>
  );
}
