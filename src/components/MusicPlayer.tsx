"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Music } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";

export default function MusicPlayer() {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMounted(true);
    if (weddingConfig.music.enabled && weddingConfig.music.src) {
      audioRef.current = new Audio(weddingConfig.music.src);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.35;
    }
    return () => { audioRef.current?.pause(); };
  }, []);

  if (!mounted || !weddingConfig.music.enabled) return null;

  const togglePlay = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      setPlaybackError(false);
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      console.error("Wedding music is enabled, but no audio source is configured.");
      setPlaybackError(true);
      return;
    }

    setPlaybackError(false);
    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Unable to play the configured wedding song.", error);
      setIsPlaying(false);
      setPlaybackError(true);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.5 }} className="fixed bottom-5 right-5 z-50">
      <button type="button" onClick={togglePlay}
        className="relative flex items-center gap-3 px-4 py-3 rounded-full shadow-2xl transition-all cursor-pointer group hover:scale-[1.03]"
        style={{ background: "linear-gradient(135deg, #2A1712 0%, #641E2B 100%)", border: "1px solid rgba(231,201,122,0.4)", boxShadow: "0 10px 35px rgba(0,0,0,0.35), 0 0 20px rgba(196,154,69,0.15)" }}
        aria-label={isPlaying ? t.music.pauseLabel : t.music.playLabel}
        aria-pressed={isPlaying}
        title={isPlaying ? t.music.pauseLabel : t.music.playLabel}>
        <AnimatePresence>
          {isPlaying && [1, 2].map((ring) => (
            <motion.div key={ring} className="absolute inset-0 rounded-full pointer-events-none" style={{ border: "1px solid rgba(231,201,122,0.35)" }}
              initial={{ scale: 1, opacity: 0.6 }} animate={{ scale: 1.35 + ring * 0.2, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 2.2, delay: ring * 0.5, repeat: Infinity, ease: "easeOut" }} />
          ))}
        </AnimatePresence>
        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(196,154,69,0.18)" }}>
          {isPlaying ? (
            <div className="flex items-end gap-0.5 h-3.5 w-4">
              {[1, 2, 3, 4].map((bar) => (
                <motion.div key={bar} className="w-0.5 bg-[#F3DFAF] rounded-full" animate={{ height: ["25%", "100%", "45%", "85%", "25%"] }} transition={{ duration: 0.8, delay: bar * 0.12, repeat: Infinity }} style={{ minHeight: 3 }} />
              ))}
            </div>
          ) : <Music size={15} className="text-[#F3DFAF]" />}
        </div>
        <div className="hidden sm:block text-left pr-1">
          <p className="font-sans text-[#F3DFAF] text-[10px] font-semibold leading-tight tracking-[0.18em] uppercase">{isPlaying ? weddingConfig.music.title : t.music.pausedTitle}</p>
          <p aria-live="polite" className="font-serif italic text-white/65 text-[11px] leading-none mt-1">{playbackError ? t.music.playbackError : isPlaying ? weddingConfig.music.artist : t.music.pausedSubtitle}</p>
        </div>
        <div className="text-[#F3DFAF]/80 pl-1 border-l border-white/10">
          {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </div>
      </button>
    </motion.div>
  );
}
