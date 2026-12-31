import { scallop } from "./geometry";

/** The drawing itself, placed once in ArtSprite. */
export function MarigoldDefs() {
  return (
    <g id="art-marigold">
      <path d={scallop(50, 50, 49, 17)} fill="#c9761a" />
      <path d={scallop(50, 50, 41, 16)} fill="#d98a1f" stroke="#a85f10" strokeWidth=".8" />
      <path d={scallop(50, 50, 32, 14)} fill="#e0a526" stroke="#b97a18" strokeWidth=".8" />
      <path d={scallop(50, 50, 22, 12)} fill="#ecba45" stroke="#b97a18" strokeWidth=".8" />
      <path d={scallop(50, 50, 12, 9)} fill="#c9761a" />
      <circle cx="50" cy="50" r="4.5" fill="#b7352d" />
    </g>
  );
}

/** A single marigold in layered petals. */
export function Marigold({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <use href="#art-marigold" />
    </svg>
  );
}
