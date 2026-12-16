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
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startSyntheticRomanticMusic = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }

      const chords = [
        [220.0, 277.18, 329.63, 440.0],
        [196.0, 246.94, 293.66, 392.0],
        [174.61, 220.0, 261.63, 349.23],
        [164.81, 207.65, 246.94, 329.63],
      ];

      let chordIdx = 0;

      const playChord = () => {
        if (!audioCtxRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const currentChord = chords[chordIdx % chords.length];

        currentChord.forEach((freq, noteIdx) => {
          const osc = audioCtxRef.current!.createOscillator();
          const gain = audioCtxRef.current!.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + noteIdx * 0.15);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.04, now + noteIdx * 0.15 + 0.5);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + noteIdx * 0.15 + 3.8);

          osc.connect(gain);
          gain.connect(audioCtxRef.current!.destination);

          osc.start(now + noteIdx * 0.15);
          osc.stop(now + noteIdx * 0.15 + 4.0);
        });

        chordIdx++;
      };

      playChord();
      synthIntervalRef.current = setInterval(playChord, 3800);
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  };

  const stopSyntheticRomanticMusic = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "running") {
      audioCtxRef.current.suspend();
    }
  };

  useEffect(() => {
    setMounted(true);
    if (weddingConfig.music.enabled && weddingConfig.music.src) {
      audioRef.current = new Audio(weddingConfig.music.src);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.35;
    }
    return () => {
      audioRef.current?.pause();
      stopSyntheticRomanticMusic();
    };
  }, []);

  if (!mounted || !weddingConfig.music.enabled) return null;

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      stopSyntheticRomanticMusic();
      setIsPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            startSyntheticRomanticMusic();
            setIsPlaying(true);
          });
      } else {
        startSyntheticRomanticMusic();
        setIsPlaying(true);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <button
        type="button"
        onClick={togglePlay}
        className="relative flex items-center gap-3 px-4 py-3 rounded-full shadow-2xl transition-all cursor-pointer group hover:scale-105"
        style={{
          background: "linear-gradient(135deg, #2a140b 0%, #4a1d2c 100%)",
          border: "1px solid rgba(232, 201, 122, 0.4)",
          boxShadow: "0 10px 35px rgba(0,0,0,0.5), 0 0 20px rgba(201,168,76,0.2)",
        }}
        aria-label={isPlaying ? t.music.pauseLabel : t.music.playLabel}
        title={isPlaying ? t.music.pauseLabel : t.music.playLabel}
      >
        {/* Animated glowing rings when playing */}
        <AnimatePresence>
          {isPlaying && (
            <>
              {[1, 2].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ border: "1px solid rgba(232,201,122,0.4)" }}
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.35 + ring * 0.25, opacity: 0 }}
                  transition={{ duration: 2, delay: ring * 0.5, repeat: Infinity, ease: "easeOut" }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Music icon with visualizer bars */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(201,168,76,0.2)" }}
        >
          {isPlaying ? (
            <div className="flex items-end gap-0.5 h-3.5 w-3.5">
              {[1, 2, 3].map((bar) => (
                <motion.div
                  key={bar}
                  className="w-1 bg-[#E8C97A] rounded-full"
                  animate={{ height: ["25%", "100%", "45%", "85%", "25%"] }}
                  transition={{ duration: 0.7, delay: bar * 0.15, repeat: Infinity }}
                  style={{ minHeight: 3 }}
                />
              ))}
            </div>
          ) : (
            <Music size={14} className="text-[#E8C97A]" />
          )}
        </div>

        {/* Song info */}
        <div className="hidden sm:block text-left pr-1">
          <p className="font-sans text-[#E8C97A] text-[11px] font-semibold leading-tight tracking-wider uppercase">
            {isPlaying ? t.music.playingTitle : t.music.pausedTitle}
          </p>
          <p className="font-serif italic text-white/65 text-xs leading-none mt-0.5">
            {isPlaying ? t.music.playingSubtitle : t.music.pausedSubtitle}
          </p>
        </div>

        {/* Audio state toggle icon */}
        <div className="text-[#E8C97A]/80 pl-1 border-l border-white/10">
          {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </div>
      </button>
    </motion.div>
  );
}
