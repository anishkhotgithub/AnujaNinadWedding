import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";

export async function displayFont() {
  const data = await readFile(join(process.cwd(), "src/assets/Marcellus-Regular.ttf"));
  return [{ name: "Marcellus", data, style: "normal" as const, weight: 400 as const }];
}

export function svgDataUri(svg: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** Square "N & A" mark, used for the favicon, touch icon and manifest icons. */
export async function monogramIcon(size: number, padding = 0) {
  const inner = size * (1 - padding * 2);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#6e1423",
        }}
      >
        <div
          style={{
            width: inner,
            height: inner,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `${Math.max(2, Math.round(size * 0.035))}px solid #c8963e`,
            color: "#e9c46a",
            fontFamily: "Marcellus",
            fontSize: inner * 0.37,
            letterSpacing: "-0.04em",
          }}
        >
          {wedding.couple.monogram.replace(/ /g, "")}
        </div>
      </div>
    ),
    { width: size, height: size, fonts: await displayFont() },
  );
}
