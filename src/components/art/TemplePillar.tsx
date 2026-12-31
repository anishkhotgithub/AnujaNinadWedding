import { useId } from "react";

/** Carved stone pillar that stretches to any height. */
export function TemplePillar({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}stone`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3f0a14" />
          <stop offset=".45" stopColor="#7b1e2f" />
          <stop offset="1" stopColor="#3f0a14" />
        </linearGradient>
        <pattern id={`${id}bands`} width="44" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#c8963e" strokeWidth="1.4">
            <path d="M0 3H44M0 9H44M0 60H44M0 66H44" />
            <path d="M22 15L36 34L22 54L8 34Z" />
            <path d="M22 23L30 34L22 45L14 34Z" fill="#b7352d" />
            <path d="M0 78Q11 68 22 78T44 78M0 88Q11 78 22 88T44 88" opacity=".7" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}stone)`} />
      <rect width="100%" height="100%" fill={`url(#${id}bands)`} />
      <rect width="1.5" height="100%" fill="#c8963e" />
      <rect x="100%" width="1.5" height="100%" fill="#c8963e" transform="translate(-1.5 0)" />
    </svg>
  );
}
