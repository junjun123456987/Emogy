"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { asset } from "@/components/ui";

type MotionGifProps = {
  src: string;
  poster: string;
  alt: string;
  badge: string;
  playLabel: string;
  pauseLabel: string;
  className?: string;
};

export function MotionGif({ src, poster, alt, badge, playLabel, pauseLabel, className = "" }: MotionGifProps) {
  const [playing, setPlaying] = useState(true);

  return (
    <div className={`group relative overflow-hidden bg-white ${className}`}>
      <img
        src={asset(playing ? src : poster)}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-2 text-[8px] font-bold uppercase tracking-[0.13em] text-white backdrop-blur">{badge}</span>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        className="absolute bottom-4 right-4 flex h-10 items-center gap-2 rounded-full bg-navy/90 px-4 text-[10px] font-bold text-white backdrop-blur transition hover:bg-navy"
        aria-label={playing ? pauseLabel : playLabel}
      >
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        <span className="hidden sm:inline">{playing ? pauseLabel : playLabel}</span>
      </button>
    </div>
  );
}
