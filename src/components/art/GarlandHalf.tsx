import { useId } from "react";
import { scallop } from "./geometry";

const COUNT = 46;
const LENGTH = 600;

const flowers = Array.from({ length: COUNT }, (_, i) => {
  const t = i / (COUNT - 1);
  // Half a hanging curve: high at the outer edge, lowest where the halves meet.
  const y = 14 + 74 * (1 - Math.pow(1 - t, 2.1));
  return { x: Math.round(t * LENGTH * 10) / 10, y: Math.round(y * 10) / 10 };
});

/** The drawing itself, placed once in ArtSprite. */
export function GarlandHalfDefs() {
  const id = useId();
  return (
    <g id="art-garland"
    >
      <defs>
        <g id={`${id}jasmine`}>
          <path d="M-9 4C-12 12 -10 18 -6 22C-3 17 -3 10 -5 4ZM7 4C10 11 9 17 5 21C2 16 2 10 3 4Z" fill="#fffdf4" stroke="#cdbb8a" strokeWidth=".8" />
          <path d={scallop(0, 0, 10, 9)} fill="#fffdf4" stroke="#cdbb8a" />
          <circle r="2.8" fill="#8fb58a" />
        </g>
        <g id={`${id}marigold`}>
          <path d={scallop(0, 0, 13, 13)} fill="#d07f1c" stroke="#8a4c0c" strokeWidth=".6" />
          <path d={scallop(0, 0, 9, 10)} fill="#e0a526" />
          <path d={scallop(0, 0, 4.6, 7)} fill="#b7352d" />
        </g>
      </defs>
      {flowers.map((flower, i) => (
        <use
          key={flower.x}
          href={`#${id}${i % 6 === 5 ? "marigold" : "jasmine"}`}
          x={flower.x}
          y={flower.y}
        />
      ))}
    </g>
  );
}

/** The left half of a jasmine garland. Mirror it for the right half. */
export function GarlandHalf({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${LENGTH} 130`} preserveAspectRatio="xMaxYMin meet" overflow="visible" className={className} aria-hidden="true">
      <use href="#art-garland" />
    </svg>
  );
}
