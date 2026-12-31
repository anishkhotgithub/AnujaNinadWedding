"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { templeArch } from "@/components/art/geometry";

const WIDTH = 320;
const HEIGHT = 420;
const BRUSH = 26;
const CELL = 14;
const CLEAR_AT = 0.5;
const ARCH = templeArch(4, 316, 4, 178, 416);

interface Stroke {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function paintFoil(ctx: CanvasRenderingContext2D) {
  const arch = new Path2D(ARCH);
  const gold = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gold.addColorStop(0, "#b98230");
  gold.addColorStop(0.28, "#f0d489");
  gold.addColorStop(0.5, "#c8963e");
  gold.addColorStop(0.74, "#eccb77");
  gold.addColorStop(1, "#a87428");

  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = gold;
  ctx.fill(arch);

  ctx.save();
  ctx.clip(arch);
  // A pressed lattice with a dot in every diamond, like temple brasswork.
  ctx.strokeStyle = "rgba(110, 67, 11, 0.38)";
  ctx.fillStyle = "rgba(110, 67, 11, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let x = -HEIGHT; x < WIDTH + HEIGHT; x += 32) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x + HEIGHT, HEIGHT);
    ctx.moveTo(x, 0);
    ctx.lineTo(x - HEIGHT, HEIGHT);
  }
  ctx.stroke();
  for (let row = 0; row * 16 < HEIGHT; row += 1) {
    for (let x = row % 2 === 0 ? 16 : 0; x <= WIDTH; x += 32) {
      ctx.beginPath();
      ctx.arc(x, row * 16, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  ctx.strokeStyle = "#7a4e0e";
  ctx.lineWidth = 3;
  ctx.stroke(arch);
}

function erase(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineCap = "round";
  ctx.lineWidth = BRUSH * 2;
  ctx.beginPath();
  ctx.moveTo(stroke.x1, stroke.y1);
  ctx.lineTo(stroke.x2, stroke.y2);
  ctx.stroke();
}

interface ScratchFoilProps {
  revealed: boolean;
  onReveal: () => void;
}

export function ScratchFoil({ revealed, onReveal }: ScratchFoilProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  /** Grid cells inside the arch that still have foil on them. */
  const remaining = useRef<Set<number>>(new Set());
  const total = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    if (total.current === 0) {
      const arch = new Path2D(ARCH);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let y = CELL / 2; y < HEIGHT; y += CELL) {
        for (let x = CELL / 2; x < WIDTH; x += CELL) {
          if (ctx.isPointInPath(arch, x, y)) remaining.current.add(Math.round(y) * 1000 + Math.round(x));
        }
      }
      total.current = remaining.current.size;
    }

    // Repainting replays earlier strokes, so a resize keeps the scratched area.
    const paint = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      canvas.width = Math.round(clientWidth * ratio);
      canvas.height = Math.round(clientHeight * ratio);
      ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
      paintFoil(ctx);
      strokes.current.forEach((stroke) => erase(ctx, stroke));
    };

    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const locate = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * WIDTH,
      y: ((event.clientY - box.top) / box.height) * HEIGHT,
    };
  };

  const scratchTo = (event: PointerEvent<HTMLCanvasElement>) => {
    const ctx = event.currentTarget.getContext("2d");
    if (!ctx || !last.current || revealed) return;
    const from = last.current;
    const to = locate(event);
    const stroke = { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
    strokes.current.push(stroke);
    erase(ctx, stroke);
    last.current = to;

    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (BRUSH / 2)));
    remaining.current.forEach((cell) => {
      const cx = cell % 1000;
      const cy = Math.floor(cell / 1000);
      for (let i = 0; i <= steps; i += 1) {
        const x = from.x + ((to.x - from.x) * i) / steps;
        const y = from.y + ((to.y - from.y) * i) / steps;
        if (Math.hypot(cx - x, cy - y) < BRUSH) {
          remaining.current.delete(cell);
          break;
        }
      }
    });
    if (1 - remaining.current.size / total.current >= CLEAR_AT) {
      last.current = null;
      onReveal();
    }
  };

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        last.current = locate(event);
        scratchTo(event);
      }}
      onPointerMove={scratchTo}
      onPointerUp={() => {
        last.current = null;
      }}
      onPointerCancel={() => {
        last.current = null;
      }}
      className={`absolute inset-0 h-full w-full cursor-grab touch-none transition-opacity duration-700 ease-lamp select-none active:cursor-grabbing ${
        revealed ? "pointer-events-none opacity-0" : ""
      }`}
    />
  );
}
