import type { Point } from "./geometry";

const f = (n: number) => Math.round(n * 10) / 10;

/** One feathered frond along a drooping curve. */
function frond(a: Point, b: Point, c: Point): { rib: string; leaflets: string } {
  let leaflets = "";
  for (let i = 2; i <= 20; i += 1) {
    const t = i / 20;
    const u = 1 - t;
    const x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0];
    const y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1];
    const dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0]);
    const direction = Math.sign(dx) || 1;
    const length = 34 * Math.sin(Math.PI * (0.18 + t * 0.72));
    leaflets += `M${f(x)} ${f(y)}Q${f(x + direction * 7)} ${f(y + length * 0.4)} ${f(x + direction * 5)} ${f(y + length)}`;
    leaflets += `M${f(x)} ${f(y)}Q${f(x + direction * 9)} ${f(y - length * 0.16)} ${f(x + direction * 17)} ${f(y + length * 0.2)}`;
  }
  return { rib: `M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`, leaflets };
}

const crown: Point = [120, 92];
const fronds = [
  frond(crown, [70, 10], [6, 74]),
  frond(crown, [170, 8], [236, 70]),
  frond(crown, [90, -10], [44, 14]),
  frond(crown, [150, -14], [200, 14]),
  frond(crown, [60, 60], [22, 142]),
  frond(crown, [180, 58], [218, 140]),
];

/** The drawing itself, placed once in ArtSprite. */
export function CoconutPalmDefs() {
  return (
    <g id="art-palm" fill="none" strokeLinecap="round">
      <path d="M74 420C84 300 96 190 114 92H126C114 190 106 300 106 420Z" fill="#6b4a2b" stroke="#3b2716" />
      <path d="M78 392q14 6 28 0M80 366q13 6 26 0M83 340q12 6 24 0M86 314q11 5 21 0M89 288q10 5 20 0M92 262q9 5 18 0M95 236q9 4 17 0M99 210q8 4 15 0M102 184q8 4 15 0M106 158q7 4 14 0M109 132q7 3 13 0" stroke="#c8963e" strokeWidth="1.3" opacity=".6" />
      {fronds.map((shape) => (
        <g key={shape.rib}>
          <path d={shape.leaflets} stroke="#2f6a48" strokeWidth="4" />
          <path d={shape.leaflets} stroke="#6f9a68" strokeWidth="1" />
          <path d={shape.rib} stroke="#c9cf8d" strokeWidth="2.4" />
        </g>
      ))}
      <g fill="#8a5a24" stroke="#4a2f12">
        <circle cx="110" cy="102" r="9" />
        <circle cx="128" cy="104" r="9.5" />
        <circle cx="119" cy="112" r="9" />
      </g>
    </g>
  );
}

/** Leaning coconut palm for the shore. */
export function CoconutPalm({ className }: { className?: string }) {
  return (
    <svg viewBox="-10 -4 264 424" className={className} aria-hidden="true">
      <use href="#art-palm" />
    </svg>
  );
}
