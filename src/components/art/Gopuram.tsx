import { useId } from "react";
import { lathe } from "./geometry";

const TIERS = 7;
const CX = 200;

interface Tier {
  y: number;
  h: number;
  w: number;
}

const tiers: Tier[] = [];
let cursor = 470;
for (let i = 0; i < TIERS; i += 1) {
  const h = 58 - i * 4.6;
  cursor -= h;
  // Eased taper gives the gentle inward curve of a real tower.
  const w = 288 - 172 * Math.pow(i / (TIERS - 1), 0.86);
  tiers.push({ y: cursor, h, w });
}
const top = cursor;
const roofHalf = 50;

const f = (n: number) => Math.round(n * 10) / 10;

const kalasam = lathe(0, [
  [0, -34],
  [1.4, -26],
  [1, -22],
  [4.6, -15],
  [1.8, -9],
  [4, -6],
  [4, -4],
  [2.4, 0],
]);

/** One storey: cornice, a parapet of small domes, and a row of niches. */
function storey(tier: Tier, index: number): { niches: string; parapet: string; pilasters: string } {
  const { y, h, w } = tier;
  const count = index < 2 ? 9 : index < 5 ? 7 : 5;
  const gap = w / count;
  const base = y + h;
  let niches = "";
  let parapet = "";
  let pilasters = "";

  for (let i = 0; i < count; i += 1) {
    const x = CX - w / 2 + gap * (i + 0.5);
    const middle = i === (count - 1) / 2;
    const half = gap * (middle ? 0.36 : 0.24);
    const rise = h * (middle ? 0.86 : 0.72);
    niches += `M${f(x - half)} ${f(base)}V${f(base - rise * 0.55)}Q${f(x - half)} ${f(base - rise * 0.9)} ${f(x)} ${f(base - rise)}Q${f(x + half)} ${f(base - rise * 0.9)} ${f(x + half)} ${f(base - rise * 0.55)}V${f(base)}Z`;
    // Small horseshoe domes standing on the ledge.
    const dome = gap * 0.36;
    parapet += `M${f(x - dome)} ${f(y + 1)}C${f(x - dome * 1.15)} ${f(y - h * 0.16)} ${f(x - dome * 0.4)} ${f(y - h * 0.22)} ${f(x)} ${f(y - h * 0.34)}C${f(x + dome * 0.4)} ${f(y - h * 0.22)} ${f(x + dome * 1.15)} ${f(y - h * 0.16)} ${f(x + dome)} ${f(y + 1)}Z`;
    if (i > 0) pilasters += `M${f(x - gap / 2)} ${f(y + h * 0.26)}V${f(base)}`;
  }
  return { niches, parapet, pilasters };
}

const storeys = tiers.map(storey);

type Tone = "outline" | "solid";

interface GopuramProps {
  className?: string;
  /** "outline" is gold linework only; "solid" has flat, muted fills. */
  tone?: Tone;
}

/** The drawing itself, placed once per tone in ArtSprite. */
export function GopuramDefs({ tone }: { tone: Tone }) {
  const id = useId();
  const solid = tone === "solid";
  const body = solid ? `url(#${id}body)` : "none";
  const trim = solid ? "#8a2a2c" : "none";
  const niche = solid ? "#2d0710" : "none";

  return (
    <g
      id={`art-gopuram-${tone}`}
      stroke="#c8963e"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}body`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4d0e1a" />
          <stop offset=".5" stopColor="#8a2430" />
          <stop offset="1" stopColor="#4d0e1a" />
        </linearGradient>
        <path id={`${id}kalasam`} d={kalasam} fill={solid ? "#e9c46a" : "none"} />
      </defs>

      {/* Stone base with the entrance */}
      <path d="M44 530V482H356V530" fill={body} />
      <path d="M36 482V470H364V482Z" fill={trim} />
      <path d="M44 494H356M44 518H356" opacity=".55" />
      <path d="M62 530V500H84V530M108 530V500H130V530M270 530V500H292V530M316 530V500H338V530" fill={niche} />
      <path d="M170 530V498Q172 480 200 474Q228 480 230 498V530Z" fill={niche} />
      <path d="M180 530V502Q184 488 200 484Q216 488 220 502V530" stroke="#e9c46a" />

      {tiers.map((tier, index) => {
        const shape = storeys[index];
        const next = tiers[index + 1]?.w ?? roofHalf * 2 + 8;
        return (
          <g key={tier.y}>
            <path
              d={`M${f(CX - tier.w / 2)} ${f(tier.y + tier.h)}L${f(CX - next / 2 - 6)} ${f(tier.y)}H${f(CX + next / 2 + 6)}L${f(CX + tier.w / 2)} ${f(tier.y + tier.h)}Z`}
              fill={body}
            />
            <path d={shape.niches} fill={niche} strokeWidth="1.3" />
            <path d={shape.pilasters} strokeWidth="1" opacity=".6" />
            <path
              d={`M${f(CX - tier.w / 2 - 9)} ${f(tier.y + tier.h)}q2 -7 9 -8H${f(CX + tier.w / 2)}q7 1 9 8Z`}
              fill={trim}
            />
          </g>
        );
      })}
      {tiers.slice(1).map((tier, index) => (
        <path
          key={tier.y}
          d={storeys[index + 1].parapet}
          transform={`translate(0 ${f(tier.h - 8)})`}
          fill={trim}
          strokeWidth="1.1"
        />
      ))}

      {/* Barrel-vaulted roof with horseshoe gables */}
      <path d={`M${CX - roofHalf - 8} ${f(top)}h${roofHalf * 2 + 16}v-7h-${roofHalf * 2 + 16}z`} fill={trim} />
      <path
        d={`M${CX - roofHalf} ${f(top - 7)}C${CX - roofHalf - 12} ${f(top - 34)} ${CX - roofHalf + 4} ${f(top - 48)} ${CX - roofHalf + 14} ${f(top - 52)}H${CX + roofHalf - 14}C${CX + roofHalf - 4} ${f(top - 48)} ${CX + roofHalf + 12} ${f(top - 34)} ${CX + roofHalf} ${f(top - 7)}Z`}
        fill={body}
      />
      <path d={`M${CX - 24} ${f(top - 7)}C${CX - 34} ${f(top - 30)} ${CX - 12} ${f(top - 42)} ${CX} ${f(top - 58)}C${CX + 12} ${f(top - 42)} ${CX + 34} ${f(top - 30)} ${CX + 24} ${f(top - 7)}Z`} fill={trim} />
      <path d={`M${CX - 13} ${f(top - 7)}C${CX - 19} ${f(top - 22)} ${CX - 7} ${f(top - 32)} ${CX} ${f(top - 40)}C${CX + 7} ${f(top - 32)} ${CX + 19} ${f(top - 22)} ${CX + 13} ${f(top - 7)}Z`} fill={niche} stroke="#e9c46a" />
      {[-34, -17, 17, 34].map((x) => (
        <use key={x} href={`#${id}kalasam`} x={CX + x} y={f(top - 52)} />
      ))}
      <use href={`#${id}kalasam`} transform={`translate(${CX} ${f(top - 57)}) scale(1.25)`} />
    </g>
  );
}

/** Tiered temple tower with a row of kalasams along its barrel roof. */
export function Gopuram({ className, tone = "solid" }: GopuramProps) {
  return (
    <svg viewBox="0 0 400 530" className={className} aria-hidden="true">
      <use href={`#art-gopuram-${tone}`} />
    </svg>
  );
}
