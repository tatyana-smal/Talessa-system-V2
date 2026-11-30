"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

interface HeroVideoProps {
  poster: string;
  pauseLabel: string;
  playLabel: string;
}

/**
 * Фонове відео в hero: без звуку, по колу. Для відвідувачів, які просять менше руху,
 * лишається постер; кнопка в куті зупиняє й запускає відео.
 */
export function HeroVideo({ poster, pauseLabel, playLabel }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const wanted = choice ?? !reduced;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (wanted) video.play().catch(() => setPlaying(false)); // браузер може заборонити автозапуск
    else video.pause();
  }, [wanted]);

  return (
    <>
      <video
        ref={ref}
        className="about-hero__video"
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/videos/about-hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        className="about-pause about-hero__pause"
        aria-label={playing ? pauseLabel : playLabel}
        onClick={() => setChoice(!playing)}
      >
        <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      </button>
    </>
  );
}
