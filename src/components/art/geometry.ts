/** Small path builders shared by the illustrations. All return SVG path data. */

const r = (n: number) => Math.round(n * 10) / 10;

export type Point = readonly [number, number];

export function polar(cx: number, cy: number, radius: number, angle: number): Point {
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

/** A ruffled disc: the outline of a marigold layer. */
export function scallop(cx: number, cy: number, radius: number, count: number): string {
  const inner = radius * 0.86;
  const bump = r(inner * Math.sin(Math.PI / count) * 1.12);
  let d = "";
  for (let i = 0; i <= count; i += 1) {
    const [x, y] = polar(cx, cy, inner, (i * 2 * Math.PI) / count - Math.PI / 2);
    d += i === 0 ? `M${r(x)} ${r(y)}` : `A${bump} ${bump} 0 0 1 ${r(x)} ${r(y)}`;
  }
  return `${d}Z`;
}

/** A ring of pointed lotus petals. `spread` is half a petal's angular width. */
export function petals(
  cx: number,
  cy: number,
  from: number,
  to: number,
  count: number,
  spread: number,
  turn = 0,
): string {
  const belly = from + (to - from) * 0.55;
  let d = "";
  for (let i = 0; i < count; i += 1) {
    const a = turn + (i * 2 * Math.PI) / count - Math.PI / 2;
    const [ax, ay] = polar(cx, cy, from, a - spread * 0.6);
    const [bx, by] = polar(cx, cy, belly, a - spread * 1.25);
    const [tx, ty] = polar(cx, cy, to, a);
    const [ex, ey] = polar(cx, cy, belly, a + spread * 1.25);
    const [fx, fy] = polar(cx, cy, from, a + spread * 0.6);
    d += `M${r(ax)} ${r(ay)}Q${r(bx)} ${r(by)} ${r(tx)} ${r(ty)}Q${r(ex)} ${r(ey)} ${r(fx)} ${r(fy)}`;
  }
  return d;
}

/**
 * The outline of a lathe-turned object (lamp, kalasam) from a half profile of
 * [radius, y] points listed from top to bottom.
 */
export function lathe(cx: number, profile: readonly Point[]): string {
  const step = (from: Point, to: Point, side: 1 | -1) => {
    const x1 = r(cx + side * from[0]);
    const x2 = r(cx + side * to[0]);
    if (Math.abs(from[1] - to[1]) < 3) return `L${x2} ${r(to[1])}`;
    const mid = r((from[1] + to[1]) / 2);
    return `C${x1} ${mid} ${x2} ${mid} ${x2} ${r(to[1])}`;
  };
  const first = profile[0];
  let d = `M${r(cx + first[0])} ${r(first[1])}`;
  for (let i = 1; i < profile.length; i += 1) d += step(profile[i - 1], profile[i], 1);
  const last = profile[profile.length - 1];
  d += `L${r(cx - last[0])} ${r(last[1])}`;
  for (let i = profile.length - 1; i > 0; i -= 1) d += step(profile[i], profile[i - 1], -1);
  return `${d}Z`;
}

function quadratic(a: Point, b: Point, c: Point, t: number): { p: Point; n: Point } {
  const u = 1 - t;
  const p: Point = [
    u * u * a[0] + 2 * u * t * b[0] + t * t * c[0],
    u * u * a[1] + 2 * u * t * b[1] + t * t * c[1],
  ];
  const dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0]);
  const dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1]);
  const length = Math.hypot(dx, dy) || 1;
  return { p, n: [-dy / length, dx / length] };
}

export interface LeafShape {
  blade: string;
  rib: string;
  veins: string;
}

/** A long banana leaf along a curved midrib, with natural tears in the blade. */
export function bananaLeaf(
  a: Point,
  b: Point,
  c: Point,
  width: number,
  tears: readonly number[],
): LeafShape {
  const samples = 44;
  const left: Point[] = [];
  const right: Point[] = [];
  let veins = "";

  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const { p, n } = quadratic(a, b, c, t);
    const half = width * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.82)), 0.62);
    const torn = (offset: number) =>
      tears.some((tear) => Math.abs(tear + offset - t) < 0.5 / samples) ? 0.36 : 1;
    left.push([p[0] + n[0] * half * torn(0), p[1] + n[1] * half * torn(0)]);
    right.push([p[0] - n[0] * half * torn(0.07), p[1] - n[1] * half * torn(0.07)]);

    if (i > 3 && i < samples - 2 && i % 2 === 0) {
      const ahead = quadratic(a, b, c, Math.min(1, t + 0.045)).p;
      veins +=
        `M${r(p[0])} ${r(p[1])}L${r(ahead[0] + n[0] * half * 0.84)} ${r(ahead[1] + n[1] * half * 0.84)}` +
        `M${r(p[0])} ${r(p[1])}L${r(ahead[0] - n[0] * half * 0.84)} ${r(ahead[1] - n[1] * half * 0.84)}`;
    }
  }

  const outline = [...left, ...right.reverse()];
  return {
    blade: `M${outline.map(([x, y]) => `${r(x)} ${r(y)}`).join("L")}Z`,
    rib: `M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`,
    veins,
  };
}

/** A cusped temple arch whose feet stand on `bottom`. */
export function templeArch(
  left: number,
  right: number,
  top: number,
  spring: number,
  bottom: number,
): string {
  const cx = (left + right) / 2;
  const w = right - left;
  const h = spring - top;
  return (
    `M${r(left)} ${r(bottom)}V${r(spring)}` +
    `C${r(left)} ${r(spring - h * 0.34)} ${r(left + w * 0.1)} ${r(spring - h * 0.5)} ${r(left + w * 0.2)} ${r(spring - h * 0.52)}` +
    `C${r(left + w * 0.22)} ${r(spring - h * 0.76)} ${r(cx - w * 0.12)} ${r(top + h * 0.16)} ${r(cx)} ${r(top)}` +
    `C${r(cx + w * 0.12)} ${r(top + h * 0.16)} ${r(right - w * 0.22)} ${r(spring - h * 0.76)} ${r(right - w * 0.2)} ${r(spring - h * 0.52)}` +
    `C${r(right - w * 0.1)} ${r(spring - h * 0.5)} ${r(right)} ${r(spring - h * 0.34)} ${r(right)} ${r(spring)}` +
    `V${r(bottom)}Z`
  );
}
