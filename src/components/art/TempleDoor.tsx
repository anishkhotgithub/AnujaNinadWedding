import { useId } from "react";
import { petals, scallop, templeArch } from "./geometry";

const studRows = Array.from({ length: 18 }, (_, i) => 34 + i * 43);
const rails = [218, 604];
const railStuds = [72, 104, 136, 168, 200, 232, 264];

/** The drawing itself, placed once in ArtSprite. */
export function TempleDoorDefs() {
  const id = useId();
  return (
    <g id="art-door"
      fill="none"
      stroke="#c8963e"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={`${id}wood`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4f0d19" />
          <stop offset=".55" stopColor="#741626" />
          <stop offset="1" stopColor="#5a101d" />
        </linearGradient>
        <linearGradient id={`${id}panel`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5e111f" />
          <stop offset="1" stopColor="#4a0c18" />
        </linearGradient>
        <radialGradient id={`${id}brass`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#f6dd9a" />
          <stop offset=".5" stopColor="#c8963e" />
          <stop offset="1" stopColor="#7a4e0e" />
        </radialGradient>
        <g id={`${id}stud`} stroke="none">
          <circle r="9" fill="#3f0a14" opacity=".55" cy="1.5" />
          <path d={scallop(0, 0, 9, 8)} fill="#a87428" />
          <circle r="5.4" fill={`url(#${id}brass)`} />
        </g>
        <pattern id={`${id}lattice`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M14 0L28 14L14 28L0 14Z" strokeWidth="1" />
          <circle cx="14" cy="14" r="2.2" fill="#c8963e" stroke="none" />
        </pattern>
        <pattern id={`${id}teeth`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0L4 8L16 16Z" fill="#c8963e" stroke="none" />
        </pattern>
      </defs>

      <rect width="320" height="800" fill={`url(#${id}wood)`} stroke="none" />
      <path d="M42 0V800M278 0V800" opacity=".7" />
      <path d="M48 0V800M272 0V800" strokeWidth="1" opacity=".5" />

      {/* Upper panel: lotus medallion in a cusped arch */}
      <rect x="60" y="24" width="200" height="172" fill={`url(#${id}panel)`} />
      <rect x="66" y="30" width="188" height="160" strokeWidth="1" opacity=".7" />
      <path d={templeArch(74, 246, 36, 112, 186)} fill="#6e1423" strokeWidth="2" />
      <path d={petals(160, 120, 24, 56, 16, 0.18)} fill="#8a2a2c" />
      <path d={petals(160, 120, 14, 42, 12, 0.22, 0.13)} fill="#b7352d" stroke="#e9c46a" strokeWidth="1.4" />
      <path d={scallop(160, 120, 15, 12)} fill="#c8963e" stroke="#e9c46a" />
      <circle cx="160" cy="120" r="6" fill="#6e1423" stroke="#e9c46a" />
      <path d="M74 44q14 2 14 16t-10 14q-6-2-5-8M246 44q-14 2-14 16t10 14q6-2 5-8" strokeWidth="1.5" />

      {/* Middle panel, kept calm so the names stay readable */}
      <rect x="60" y="242" width="200" height="336" fill={`url(#${id}panel)`} />
      <path d="M84 254H236Q236 268 248 268V552Q236 552 236 566H84Q84 552 72 552V268Q84 268 84 254Z" />
      <path d="M90 262H230Q231 274 240 275V545Q231 546 230 558H90Q89 546 80 545V275Q89 274 90 262Z" strokeWidth="1" opacity=".5" />

      {/* Lower panel: a row of niches with lamps over lattice */}
      <rect x="60" y="628" width="200" height="148" fill={`url(#${id}panel)`} />
      <rect x="66" y="634" width="188" height="136" fill={`url(#${id}lattice)`} opacity=".45" />
      {[104, 160, 216].map((x) => (
        <g key={x}>
          <path d={templeArch(x - 24, x + 24, 648, 694, 764)} fill="#6e1423" strokeWidth="1.8" />
          <path d={petals(x, 744, 5, 26, 5, 0.32, 0)} fill="#b7352d" stroke="#e9c46a" strokeWidth="1.1" clipPath={`url(#${id}low)`} />
          <path d={`M${x - 17} 748q17 12 34 0M${x - 10} 757h20`} stroke="#e9c46a" strokeWidth="1.5" />
        </g>
      ))}
      <clipPath id={`${id}low`}>
        <rect x="60" y="640" width="200" height="106" />
      </clipPath>

      {rails.map((y) => (
        <g key={y}>
          <path d={`M0 ${y - 14}H320M0 ${y + 14}H320`} opacity=".7" />
          {railStuds.map((x) => (
            <use key={x} href={`#${id}stud`} x={x} y={y} />
          ))}
        </g>
      ))}
      {studRows.map((y) => (
        <g key={y}>
          <use href={`#${id}stud`} x={21} y={y} />
          <use href={`#${id}stud`} x={293} y={y} />
        </g>
      ))}
      <rect x="306" width="14" height="800" fill="#3f0a14" stroke="none" />
      <rect x="304" width="16" height="800" fill={`url(#${id}teeth)`} stroke="none" />
      <path d="M305 0V800M319 0V800" />
    </g>
  );
}

/** One carved door panel. The seam is on the right; mirror it for the pair. */
export function TempleDoor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 800" preserveAspectRatio="xMaxYMid slice" className={className} aria-hidden="true">
      <use href="#art-door" />
    </svg>
  );
}
