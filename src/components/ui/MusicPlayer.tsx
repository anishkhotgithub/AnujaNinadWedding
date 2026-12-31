"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GATE_OPEN_EVENT, useGateState } from "@/lib/gate";

const TARGET_VOLUME = 0.4;
const FADE_MS = 1800;

interface MusicPlayerProps {
  src: string;
  playLabel: string;
  pauseLabel: string;
}

export function MusicPlayer({ src, playLabel, pauseLabel }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const gate = useGateState();

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelAnimationFrame(fadeRef.current);
    // iOS ignores volume changes and simply plays at the device volume.
    audio.volume = 0;
    audio.play().then(
      () => {
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, Math.max(0, (now - start) / FADE_MS));
          audio.volume = TARGET_VOLUME * progress;
          if (progress < 1) fadeRef.current = requestAnimationFrame(step);
        };
        fadeRef.current = requestAnimationFrame(step);
      },
      () => setPlaying(false),
    );
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    let resume = false;
    const onVisibility = () => {
      if (!audio) return;
      if (document.hidden) {
        resume = !audio.paused;
        audio.pause();
      } else if (resume) {
        resume = false;
        play();
      }
    };
    window.addEventListener(GATE_OPEN_EVENT, play);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener(GATE_OPEN_EVENT, play);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(fadeRef.current);
    };
  }, [play]);

  const Icon = playing ? Pause : Play;

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {gate !== "closed" && (
        <button
          type="button"
          onClick={() => (playing ? audioRef.current?.pause() : play())}
          aria-label={playing ? pauseLabel : playLabel}
          className="on-dark fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-13 place-items-center rounded-full border-2 border-gold bg-silk-deep text-gold-light shadow-[0_4px_14px_rgb(46_26_20/0.4)]"
        >
          <Icon className="size-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
