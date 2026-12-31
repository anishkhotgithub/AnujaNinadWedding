"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { WeddingConfig } from "@/config/wedding";

type Units = WeddingConfig["copy"]["countdown"]["units"];

interface CountdownClockProps {
  targetIso: string;
  endIso: string;
  heading: string;
  units: Units;
  during: string;
  after: string;
  frame: ReactNode;
}

const order: ReadonlyArray<keyof Units> = ["days", "hours", "minutes", "seconds"];

function split(milliseconds: number): Record<keyof Units, string> {
  const seconds = Math.floor(milliseconds / 1000);
  const pad = (value: number) => String(value).padStart(2, "0");
  return {
    days: pad(Math.floor(seconds / 86400)),
    hours: pad(Math.floor(seconds / 3600) % 24),
    minutes: pad(Math.floor(seconds / 60) % 60),
    seconds: pad(seconds % 60),
  };
}

const placeholder: Record<keyof Units, string> = {
  days: "--",
  hours: "--",
  minutes: "--",
  seconds: "--",
};

export function CountdownClock(props: CountdownClockProps) {
  // Null on the server and on first render, so both produce the same markup.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const current = Date.now();
      setNow(current);
      // Wake just after each whole second, so no second is skipped.
      timer = window.setTimeout(tick, 1000 - (current % 1000) + 5);
    };
    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const target = Date.parse(props.targetIso);
  const end = Date.parse(props.endIso);

  if (now !== null && now >= target) {
    return (
      <p className="py-6 text-center font-display text-heading leading-tight text-balance text-silk">
        {now < end ? props.during : props.after}
      </p>
    );
  }

  const values = now === null ? placeholder : split(target - now);

  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-card text-silk">{props.heading}</h2>
      <div role="timer" aria-live="off" className="mt-6 grid grid-cols-4 gap-2 xs:gap-4 md:gap-6">
        {order.map((unit) => (
          <div key={unit}>
            <div className="relative grid aspect-[120/150] place-items-center">
              {props.frame}
              <span className="relative flex justify-center pt-[34%] font-display text-[clamp(1.75rem,8.6vw,3.75rem)] leading-none text-gold-light">
                {values[unit].split("").map((digit, index) => (
                  <span key={index} className="inline-block w-[0.66em] text-center">
                    {digit}
                  </span>
                ))}
              </span>
            </div>
            <span className="mt-2 block text-base text-ink sm:text-lg">{props.units[unit]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
