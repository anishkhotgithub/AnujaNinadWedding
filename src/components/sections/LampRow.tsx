"use client";

import { useState } from "react";
import { templeArch } from "@/components/art/geometry";
import { Kuthuvilakku } from "@/components/art/Kuthuvilakku";

const LAMPS = 7;
const outer = templeArch(3, 117, 3, 66, 218);
const inner = templeArch(12, 108, 16, 68, 218);

interface LampRowProps {
  lampLabel: string;
  litStatus: string;
  allLit: string;
}

/** An arcade of seven shrine niches, each with a lamp to light. */
export function LampRow({ lampLabel, litStatus, allLit }: LampRowProps) {
  const [lit, setLit] = useState<readonly boolean[]>(() => Array<boolean>(LAMPS).fill(false));
  const count = lit.filter(Boolean).length;
  const complete = count === LAMPS;

  const toggle = (index: number) => {
    setLit((lamps) => lamps.map((on, i) => (i === index ? !on : on)));
  };

  return (
    <>
      <div className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-x-[2%] gap-y-4 md:max-w-none md:flex-nowrap md:gap-x-3">
        {lit.map((on, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={on}
            aria-label={`${lampLabel} ${index + 1}`}
            onClick={() => toggle(index)}
            className="relative aspect-[120/220] w-[23.5%] md:w-auto md:max-w-36 md:flex-1"
          >
            <svg viewBox="0 0 120 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d={outer} fill="#6e1423" stroke="#c8963e" strokeWidth="3" />
              <path d={inner} fill="#2d0710" stroke="#e9c46a" strokeWidth="1" />
              <path
                d={inner}
                fill="#b7352d"
                className="transition-opacity duration-700"
                opacity={on ? 0.55 : 0}
              />
              <path d="M3 206H117V218H3Z" fill="#8a2a2c" stroke="#c8963e" strokeWidth="1.5" />
            </svg>
            <Kuthuvilakku
              lit={on}
              className="absolute bottom-[7%] left-1/2 h-[68%] -translate-x-1/2"
            />
          </button>
        ))}
      </div>

      <div role="status" className="mt-8 grid min-h-20 place-items-center text-center">
        {complete ? (
          <p className="font-display text-card leading-snug text-balance text-silk">{allLit}</p>
        ) : (
          <p className={count === 0 ? "sr-only" : "text-lead text-gold-ink"}>
            {count} / {LAMPS} {litStatus}
          </p>
        )}
      </div>
    </>
  );
}
