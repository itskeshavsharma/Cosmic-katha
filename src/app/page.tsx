"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TarotSection } from "@/components/sections/TarotSection";
import { AstrologySection } from "@/components/sections/AstrologySection";
import { GuideSection } from "@/components/sections/GuideSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { AmbientMusicPlayer } from "@/components/celestial/AmbientMusicPlayer";
import { tarotCategories } from "@/data/services";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    tarotCategories[0].title
  );

  return (
    <div className="relative min-h-screen bg-[#08050D] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TarotSection onSelectCategory={setSelectedCategory} />
        <AstrologySection onSelectCategory={setSelectedCategory} />
        <GuideSection />
        <TestimonialsSection />
        <BookingSection
          selectedCategory={selectedCategory}
          onChangeCategory={setSelectedCategory}
        />
      </main>
      <Footer />
      <AmbientMusicPlayer />
    </div>
  );
}
