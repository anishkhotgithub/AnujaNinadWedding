import { useId } from "react";
import { lathe } from "./geometry";

const body = lathe(60, [
  [0, 6],
  [2.4, 18],
  [1.6, 24],
  [8.5, 36],
  [3, 47],
  [6.5, 51],
  [6.5, 54],
  [2.6, 60],
  [2.6, 78],
  [8, 83],
  [8, 87],
  [44, 88],
  [48, 91],
  [30, 104],
  [7, 110],
  [7, 114],
  [4, 119],
  [12, 131],
  [4, 143],
  [10, 147],
  [10, 151],
  [4, 156],
  [4, 170],
  [15, 189],
  [5, 208],
  [11, 212],
  [11, 216],
  [4, 221],
  [4, 240],
  [10, 252],
  [4, 264],
  [14, 268],
  [14, 272],
  [6, 277],
  [9, 290],
  [30, 302],
  [33, 305],
  [33, 309],
  [46, 321],
  [51, 325],
  [51, 334],
  [0, 334],
]);

const flames = [
  { x: 14, y: 88, s: 0.92 },
  { x: 106, y: 88, s: 0.92 },
  { x: 37, y: 91, s: 1 },
  { x: 83, y: 91, s: 1 },
  { x: 60, y: 93, s: 1.12 },
];

/** The parts every lamp shares, placed once in ArtSprite. */
export function KuthuvilakkuDefs() {
  const id = useId();
  return (
    <>
        <linearGradient id={`${id}brass`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7a4e0e" />
          <stop offset=".3" stopColor="#d9a94e" />
          <stop offset=".46" stopColor="#f6dd9a" />
          <stop offset=".62" stopColor="#c8963e" />
          <stop offset="1" stopColor="#6b430b" />
        </linearGradient>
        <radialGradient id="art-lamp-glow">
          <stop offset="0" stopColor="#ffdf8a" stopOpacity=".6" />
          <stop offset=".45" stopColor="#e0a526" stopOpacity=".2" />
          <stop offset="1" stopColor="#e0a526" stopOpacity="0" />
        </radialGradient>
        <g id="art-lamp-flame">
          <path d="M0 0C-7 -3 -7.5 -11 -3.5 -17C-1.5 -20.5 -.5 -24 0 -28C1.5 -23 4.5 -19 6 -14C8 -7 5 -1.5 0 0Z" fill="#e0862a" />
          <path d="M0 -1C-4.5 -3 -4.5 -9 -2 -13C-.7 -15.5 -.2 -18 0 -20C1 -16 3.5 -13 4 -9C4.7 -5 3 -2 0 -1Z" fill="#ffd977" />
          <path d="M0 -2C-2 -3.5 -1.8 -7 0 -10C1.8 -7 2 -3.5 0 -2Z" fill="#fffbe9" />
        </g>
      <g id="art-lamp-body">
      <path d={body} fill={`url(#${id}brass)`} stroke="#6b430b" strokeWidth="1" />
      <g fill="none" stroke="#6b430b" strokeLinecap="round" strokeWidth="1.1" opacity=".75">
        <path d="M54 52h12M52 85h16M53 112h14M50 149h20M49 214h22M46 270h28M27 307h66M10 328h100" />
        <path d="M14 93Q60 103 106 93" />
        <path d="M47 187q13 5 26 0M50 131q10 4 20 0" />
      </g>
      <path d="M56 58v18M57 158v10M55 182q-3 7 0 14M57 224v14M40 303q-12 6-20 17" stroke="#fff1c4" strokeWidth="1.7" strokeLinecap="round" fill="none" opacity=".8" />
      </g>
    </>
  );
}

interface KuthuvilakkuProps {
  className?: string;
  lit?: boolean;
}

/** Tall brass standing lamp with five wicks. */
export function Kuthuvilakku({ className, lit = true }: KuthuvilakkuProps) {
  return (
    <svg viewBox="0 0 120 340" className={className} aria-hidden="true" overflow="visible">
      <circle className="flame" cx="60" cy="80" r="88" fill="url(#art-lamp-glow)" opacity={lit ? 1 : 0} />
      <use href="#art-lamp-body" />
      {flames.map((flame, index) => (
        <g key={flame.x} transform={`translate(${flame.x} ${flame.y}) scale(${flame.s})`}>
          <g className="flame" opacity={lit ? 1 : 0}>
            <g className="flame-flicker" style={{ animationDelay: `${index * -0.7}s` }}>
              <use href="#art-lamp-flame" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
