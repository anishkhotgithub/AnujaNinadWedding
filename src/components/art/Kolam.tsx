import type { CSSProperties } from "react";
import { petals } from "./geometry";
import { buildKolam } from "./kolam-path";

const shape = buildKolam(13, 34);
const pad = 74;
const size = shape.size + pad * 2;
const centre = size / 2;
const outer = petals(centre, centre, shape.size / 2 + 4, centre - 12, 24, 0.085);
const ring = petals(centre, centre, shape.size / 2 + 2, shape.size / 2 + 30, 24, 0.05, Math.PI / 24);

interface KolamProps {
  className?: string;
  /** Draws itself, stroke by stroke. */
  animated?: boolean;
}

/** Dot-and-loop floor kolam inside a ring of lotus petals. */
export function Kolam({ className, animated = false }: KolamProps) {
  const lines = [...shape.loops.map((d) => ({ d, x: pad })), { d: ring, x: 0 }, { d: outer, x: 0 }];
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={`${animated ? "kolam-draw " : ""}${className ?? ""}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {lines.map((line, index) => (
        <path
          key={line.d.slice(0, 40)}
          d={line.d}
          pathLength={1}
          transform={line.x ? `translate(${line.x} ${line.x})` : undefined}
          style={{ "--i": index } as CSSProperties}
        />
      ))}
      <g fill="currentColor" stroke="none">
        {shape.dots.map((dot) => (
          <circle key={`${dot.x}-${dot.y}`} cx={dot.x + pad} cy={dot.y + pad} r="3.6" />
        ))}
      </g>
    </svg>
  );
}
