import { useId } from "react";
import { petals, scallop } from "./geometry";

/** Round brass seal that holds the couple's monogram. */
export function BrassSeal({ monogram, className }: { monogram: string; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}brass`} cx=".36" cy=".28" r=".85">
          <stop offset="0" stopColor="#fbe7ae" />
          <stop offset=".45" stopColor="#d9a94e" />
          <stop offset="1" stopColor="#8f6222" />
        </radialGradient>
      </defs>
      <path d={scallop(70, 70, 68, 28)} fill={`url(#${id}brass)`} stroke="#5e3718" strokeWidth="1.5" />
      <path d={petals(70, 70, 46, 60, 24, 0.09)} fill="#8f6222" stroke="#5e3718" strokeWidth=".8" />
      <circle cx="70" cy="70" r="45" fill="#6e1423" stroke="#fbe7ae" strokeWidth="2" />
      <circle cx="70" cy="70" r="40.5" fill="none" stroke="#c8963e" strokeWidth="1" />
      <text
        x="70"
        y="79.5"
        textAnchor="middle"
        fill="#e9c46a"
        fontSize="27"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {monogram}
      </text>
    </svg>
  );
}
