"use client";

import React, { useEffect, useRef, useState } from "react";
import { Languages, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const MAX_LOOP_SECONDS = 90; // Play up to 1:30, then repeat from 0:00

export function AmbientMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;

    const unlockEvents = [
      "pointerdown",
      "pointerup",
      "touchend",
      "click",
      "keydown",
    ] as const;

    const cleanupListeners = () => {
      unlockEvents.forEach((evt) =>
        window.removeEventListener(evt, handleUnlock, true)
      );
      audio.removeEventListener("canplay", onMediaReady);
    };

    const tryStartPlayback = async () => {
      if (userMutedRef.current || !audioRef.current) return false;
      if (!audioRef.current.paused) {
        cleanupListeners();
        return true;
      }
      try {
        await audioRef.current.play();
        cleanupListeners();
        return true;
      } catch {
        return false;
      }
    };

    const onMediaReady = () => {
      tryStartPlayback();
    };

    const handleUnlock = async (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) return;
      if (userMutedRef.current) return;
      await tryStartPlayback();
    };

    audio.addEventListener("canplay", onMediaReady);
    // Attempt immediate playback without resetting preload stream
    tryStartPlayback();

    unlockEvents.forEach((evt) =>
      window.addEventListener(evt, handleUnlock, { capture: true, passive: true })
    );

    return () => {
      cleanupListeners();
    };
  }, []);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.currentTime >= MAX_LOOP_SECONDS) {
      audio.currentTime = 0;
      if (!userMutedRef.current && audio.paused) {
        audio.play().catch(() => {});
      }
    }
  };

  const handleEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    if (!userMutedRef.current) {
      audio.play().catch(() => {});
    }
  };

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isSoundOn) {
      audio.pause();
      userMutedRef.current = true;
      setIsSoundOn(false);
    } else {
      userMutedRef.current = false;
      setIsSoundOn(true);
      try {
        if (audio.currentTime >= MAX_LOOP_SECONDS) {
          audio.currentTime = 0;
        }
        await audio.play();
      } catch {
        // Armed for next interaction
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/tarot-meditation.mp3"
        autoPlay
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {/* Compact floating control bar (visible on both mobile & desktop) */}
      <div className="fixed right-3.5 bottom-3.5 z-50 flex items-center gap-2 sm:right-5 sm:bottom-5">
        <button
          type="button"
          onClick={toggleLang}
          aria-label={
            lang === "en" ? "Translate site to Hindi" : "Switch site to English"
          }
          title={lang === "en" ? "हिंदी में देखें" : "View in English"}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#30223D] bg-[#100817]/90 px-3 text-[11px] font-semibold text-[#F4C76A] shadow-[0_6px_20px_rgba(8,5,13,0.85)] backdrop-blur-md transition-all duration-200 hover:border-[#A020F0]/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
        >
          <Languages className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{lang === "en" ? "हिंदी" : "English"}</span>
        </button>

        <button
          type="button"
          data-music-toggle="true"
          onClick={toggleMute}
          aria-label={
            isSoundOn ? "Mute background music" : "Unmute background music"
          }
          title={isSoundOn ? "Mute sound" : "Turn sound on"}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#30223D] bg-[#100817]/90 px-2.5 text-[10.5px] font-medium text-[#B9B3C3] shadow-[0_6px_20px_rgba(8,5,13,0.85)] backdrop-blur-md transition-all duration-200 hover:border-[#A020F0]/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
        >
          {isSoundOn ? (
            <>
              <Volume2
                className="h-3 w-3 text-[#F4C76A]"
                aria-hidden="true"
              />
              <span>Sound</span>
            </>
          ) : (
            <>
              <VolumeX
                className="h-3 w-3 text-[#B9B3C3]"
                aria-hidden="true"
              />
              <span>Mute</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
