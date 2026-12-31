/**
 * Builds a true "sikku" kolam: lines that weave around a grid of dots, crossing
 * between neighbouring dots and looping back around the outer ones.
 */

const SIDES = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
] as const;

export interface KolamShape {
  size: number;
  loops: string[];
  dots: Array<{ x: number; y: number }>;
}

/** Neighbours the strands do not cross between, which opens up the lattice. */
const TURN_BACKS = new Set(["0,1-0,2", "1,2-2,2", "0,3-1,3"]);

function turnsBack(x1: number, y1: number, x2: number, y2: number): boolean {
  const fold = (x: number, y: number) => {
    const [a, b] = [Math.abs(x), Math.abs(y)];
    return a < b ? [a, b] : [b, a];
  };
  // Folding both ends into one wedge gives the pattern eight-way symmetry.
  const ends = [fold(x1, y1), fold(x2, y2)].sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  return TURN_BACKS.has(ends.map((end) => end.join(",")).join("-"));
}

export function buildKolam(radiusSquared: number, spacing: number): KolamShape {
  const reach = Math.floor(Math.sqrt(radiusSquared));
  const inside = (x: number, y: number) => x * x + y * y <= radiusSquared;
  const size = (reach * 2 + 2.4) * spacing;
  const place = (n: number) => Math.round((size / 2 + n * spacing) * 10) / 10;
  const key = (x: number, y: number, side: number, turn: number) =>
    `${x},${y},${side},${turn}`;

  const dots: KolamShape["dots"] = [];
  for (let y = -reach; y <= reach; y += 1) {
    for (let x = -reach; x <= reach; x += 1) {
      if (inside(x, y)) dots.push({ x, y });
    }
  }

  const seen = new Set<string>();
  const loops: string[] = [];

  for (const dot of dots) {
    for (let startSide = 0; startSide < 4; startSide += 1) {
      if (seen.has(key(dot.x, dot.y, startSide, 1))) continue;

      let { x, y } = dot;
      let side = startSide;
      let turn = 1;
      let d = "";

      for (;;) {
        const id = key(x, y, side, turn);
        if (seen.has(id)) break;
        seen.add(id);
        // The same strand walked backwards is already drawn too.
        const next = (side + turn + 4) % 4;
        seen.add(key(x, y, next, -turn));

        const [ax, ay] = SIDES[side];
        const [bx, by] = SIDES[next];
        const edgeA = !inside(x + ax, y + ay);
        const edgeB = !inside(x + bx, y + by);
        const openA = edgeA || turnsBack(x, y, x + ax, y + ay);
        const openB = edgeB || turnsBack(x, y, x + bx, y + by);
        const da = edgeA ? 0.66 : openA ? 0.4 : 0.5;
        const db = edgeB ? 0.66 : openB ? 0.4 : 0.5;

        const p0 = [x + ax * da, y + ay * da];
        const p3 = [x + bx * db, y + by * db];
        // Crossings run at 45 degrees; turning points run along the outer edge.
        const c1 = openA
          ? [p0[0] + bx * 0.36, p0[1] + by * 0.36]
          : [p0[0] + (bx - ax) * 0.17, p0[1] + (by - ay) * 0.17];
        const c2 = openB
          ? [p3[0] + ax * 0.36, p3[1] + ay * 0.36]
          : [p3[0] + (ax - bx) * 0.17, p3[1] + (ay - by) * 0.17];

        if (!d) d = `M${place(p0[0])} ${place(p0[1])}`;
        d += `C${place(c1[0])} ${place(c1[1])} ${place(c2[0])} ${place(c2[1])} ${place(p3[0])} ${place(p3[1])}`;

        if (openB) {
          side = next;
        } else {
          x += bx;
          y += by;
          side = (next + 2) % 4;
          turn = -turn;
        }
      }
      if (d) loops.push(`${d}Z`);
    }
  }

  return {
    size,
    loops,
    dots: dots.map((dot) => ({ x: place(dot.x), y: place(dot.y) })),
  };
}
