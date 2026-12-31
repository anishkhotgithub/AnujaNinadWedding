import { useId } from "react";
import { bananaLeaf } from "./geometry";

const back = [
  bananaLeaf([92, 236], [50, 90], [128, 12], 25, [0.4, 0.56, 0.72]),
  bananaLeaf([88, 244], [24, 150], [-34, 178], 25, [0.42, 0.6, 0.76]),
  bananaLeaf([98, 244], [214, 150], [258, 250], 27, [0.36, 0.5, 0.64, 0.78]),
];
const front = [
  bananaLeaf([96, 236], [140, 84], [238, 96], 29, [0.34, 0.5, 0.66, 0.8]),
  bananaLeaf([98, 250], [184, 226], [204, 388], 25, [0.4, 0.55, 0.7]),
  bananaLeaf([88, 250], [18, 226], [-14, 356], 25, [0.38, 0.54, 0.7]),
];

const hands = [
  { x: 134, y: 322 },
  { x: 137, y: 344 },
  { x: 139, y: 365 },
];

/** The drawing itself, placed once in ArtSprite. */
export function BananaTreeDefs() {
  const id = useId();
  const leaf = (shape: (typeof back)[number], fill: string, vein: string) => (
    <g key={shape.rib}>
      <path d={shape.blade} fill={fill} stroke="#16382a" strokeWidth="1" />
      <path d={shape.veins} stroke={vein} strokeWidth=".8" opacity=".5" />
      <path d={shape.rib} stroke="#c9cf8d" strokeWidth="2.6" />
    </g>
  );
  return (
    <g id="art-banana"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={`${id}trunk`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3d6a48" />
          <stop offset=".4" stopColor="#8aa765" />
          <stop offset="1" stopColor="#2f5a3f" />
        </linearGradient>
      </defs>
      {back.map((shape) => leaf(shape, "#275a40", "#8fb58a"))}
      <path d="M70 640C72 500 78 360 80 240H106C110 360 118 500 122 640Z" fill={`url(#${id}trunk)`} stroke="#16382a" />
      <path d="M84 250C84 380 88 500 104 640M102 262C98 380 92 520 80 640M95 300C100 420 110 540 114 640" stroke="#24513a" strokeWidth="1.4" opacity=".7" />
      <path d="M98 244C120 250 134 280 136 306L142 400" stroke="#7d9a57" strokeWidth="6" />
      {hands.map((hand) => (
        <g key={hand.y} fill="#d9b13c" stroke="#7a6a16" strokeWidth="1">
          {[-18, -9, 0, 9, 18].map((x) => (
            <path
              key={x}
              d={`M${hand.x + x * 0.5} ${hand.y - 6}C${hand.x + x * 1.5 - 4} ${hand.y} ${hand.x + x * 1.6 - 4} ${hand.y + 12} ${hand.x + x} ${hand.y + 19}C${hand.x + x * 1.4 + 6} ${hand.y + 12} ${hand.x + x * 1.2 + 6} ${hand.y} ${hand.x + x * 0.5 + 3} ${hand.y - 6}Z`}
            />
          ))}
        </g>
      ))}
      <path d="M142 396C128 408 128 428 144 446C158 428 158 408 142 396Z" fill="#7b1e2f" stroke="#3f0a14" />
      <path d="M142 398C138 412 139 430 144 444M147 402C151 414 150 430 145 442" stroke="#c0565c" strokeWidth="1.2" />
      {front.map((shape) => leaf(shape, "#36754f", "#b4d3a0"))}
    </g>
  );
}

/** Banana plant with fruit, as tied beside a doorway. Mirror it for the right. */
export function BananaTree({ className }: { className?: string }) {
  return (
    <svg viewBox="-44 0 310 640" className={className} aria-hidden="true">
      <use href="#art-banana" />
    </svg>
  );
}
