"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { PetalBurst } from "@/components/ui/Petals";

const ScratchFoil = dynamic(() => import("./ScratchFoil").then((module) => module.ScratchFoil), {
  ssr: false,
});

interface ScratchCardProps {
  children: ReactNode;
  revealLabel: string;
  message: string;
}

/** The answer is ordinary page content. The foil is laid over it once scripts load. */
export function ScratchCard({ children, revealLabel, message }: ScratchCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "700px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <div className="relative">
        {children}
        {near && <ScratchFoil revealed={revealed} onReveal={() => setRevealed(true)} />}
        {revealed && <PetalBurst />}
      </div>
      <div className="mt-5 min-h-12">
        {near && !revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className={buttonClass("outline-light", "min-w-36")}
          >
            {revealLabel}
          </button>
        )}
        <p role="status" className="sr-only">
          {revealed ? message : ""}
        </p>
      </div>
    </div>
  );
}
