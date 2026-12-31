"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion, useGateState } from "@/lib/gate";

/** Evenly scattered but irregular looking values, the same on every render. */
const scatter = (index: number, step: number) => (index * step) % 1;

function JasminePetal({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M10 1C16 5 17 13 10 19C3 13 4 5 10 1Z"
        fill="#fffdf4"
        stroke="#e6d8b0"
        strokeWidth=".8"
      />
      <path d="M10 5V15" stroke="#e6d8b0" strokeWidth=".8" />
    </svg>
  );
}

/** Falling jasmine. Runs only while its box is on screen and the tab is visible. */
export function Petals() {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const gate = useGateState();

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    let onScreen = false;
    const update = () => {
      const full = window.innerWidth < 768 ? 12 : 24;
      setCount(onScreen && !document.hidden ? full : 0);
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-clip" aria-hidden="true">
      {gate !== "closed" &&
        Array.from({ length: count }, (_, index) => {
          const style = {
            left: `${scatter(index + 1, 0.618) * 100}%`,
            animationDuration: `${9 + scatter(index, 0.37) * 7}s`,
            animationDelay: `${scatter(index, 0.73) * 9}s`,
            "--drift": `${(scatter(index, 0.53) - 0.5) * 180}px`,
            "--spin": `${200 + scatter(index, 0.29) * 420}deg`,
            opacity: 0,
          } as CSSProperties;
          return (
            <span key={index} className="petal" style={style}>
              <JasminePetal size={11 + scatter(index, 0.41) * 9} />
            </span>
          );
        })}
    </div>
  );
}

/** One small burst of petals, played once when it mounts. */
export function PetalBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 motion-reduce:hidden" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => {
        const angle = (index / 14) * Math.PI * 2;
        const reach = 110 + scatter(index, 0.618) * 70;
        const style = {
          "--bx": `${Math.round(Math.cos(angle) * reach)}px`,
          "--by": `${Math.round(Math.sin(angle) * reach + 40)}px`,
          "--spin": `${120 + index * 40}deg`,
        } as CSSProperties;
        return (
          <span key={index} className="burst-petal" style={style}>
            <JasminePetal size={15} />
          </span>
        );
      })}
    </div>
  );
}
