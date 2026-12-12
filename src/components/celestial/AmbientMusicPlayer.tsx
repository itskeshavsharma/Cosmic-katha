"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const MAX_LOOP_SECONDS = 90; // Play up to 1:30, then repeat from 0:00

export function AmbientMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.28;

    const tryPlay = async () => {
      if (userMutedRef.current || !audioRef.current) return;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        // Browser blocked autoplay until first user interaction
      }
    };

    tryPlay();

    const onFirstInteraction = async (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) return;
      if (userMutedRef.current || !audioRef.current) return;

      if (audioRef.current.paused) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          // Ignore if still blocked
        }
      }
    };

    window.addEventListener("pointerdown", onFirstInteraction, { once: true });
    window.addEventListener("keydown", onFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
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

    if (!audio.paused) {
      audio.pause();
      userMutedRef.current = true;
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      try {
        if (audio.currentTime >= MAX_LOOP_SECONDS) {
          audio.currentTime = 0;
        }
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/tarot-meditation.mp3"
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {/* Very small floating mute/unmute button */}
      <button
        type="button"
        data-music-toggle="true"
        onClick={toggleMute}
        aria-label={isPlaying ? "Mute background music" : "Play background music"}
        title={isPlaying ? "Mute sound" : "Play cosmic music"}
        className="fixed right-3.5 bottom-3.5 z-50 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#30223D] bg-[#100817]/90 px-2.5 text-[10.5px] font-medium text-[#B9B3C3] shadow-[0_6px_20px_rgba(8,5,13,0.85)] backdrop-blur-md transition-all duration-200 hover:border-[#A020F0]/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C76A]"
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-3 w-3 text-[#F4C76A]" aria-hidden="true" />
            <span>Sound</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3 w-3 text-[#B9B3C3]" aria-hidden="true" />
            <span>Mute</span>
          </>
        )}
      </button>
    </>
  );
}
