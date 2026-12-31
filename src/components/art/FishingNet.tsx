import { useId } from "react";

/** Knotted fishing-net texture. Fills its box, in the current text colour. */
export function FishingNet({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id={`${id}net`} width="36" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 0Q18 4 18 15Q18 26 36 30M36 0Q18 4 18 15Q18 26 0 30" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <g fill="currentColor">
            <circle cx="18" cy="15" r="1.9" />
            <circle r="1.9" />
            <circle cx="36" r="1.9" />
            <circle cy="30" r="1.9" />
            <circle cx="36" cy="30" r="1.9" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}net)`} />
    </svg>
  );
}
