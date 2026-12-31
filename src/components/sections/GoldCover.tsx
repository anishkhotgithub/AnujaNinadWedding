import { templeArch } from "@/components/art/geometry";

const ARCH = templeArch(4, 316, 4, 178, 416);

/** A pressed gold arch with a lattice and dots, like temple brasswork. */
export function GoldCover({ revealed, onReveal }: { revealed: boolean; onReveal: () => void }) {
  return (
    // Tapping the gold works too. The Reveal button is the accessible control.
    <svg
      viewBox="0 0 320 420"
      aria-hidden="true"
      onClick={onReveal}
      className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-700 ease-lamp ${
        revealed ? "pointer-events-none opacity-0" : ""
      }`}
    >
      <defs>
        <linearGradient id="gold-cover-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b98230" />
          <stop offset="0.28" stopColor="#f0d489" />
          <stop offset="0.5" stopColor="#c8963e" />
          <stop offset="0.74" stopColor="#eccb77" />
          <stop offset="1" stopColor="#a87428" />
        </linearGradient>
        <pattern id="gold-cover-lattice" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 0 32 32M32 0 0 32" stroke="#6e430b" strokeOpacity="0.38" strokeWidth="1.2" />
          <g fill="#6e430b" fillOpacity="0.45">
            <circle cx="16" cy="0" r="2.4" />
            <circle cx="16" cy="32" r="2.4" />
            <circle cx="0" cy="16" r="2.4" />
            <circle cx="32" cy="16" r="2.4" />
          </g>
        </pattern>
      </defs>
      <path d={ARCH} fill="url(#gold-cover-fill)" />
      <path d={ARCH} fill="url(#gold-cover-lattice)" stroke="#7a4e0e" strokeWidth="3" />
    </svg>
  );
}
