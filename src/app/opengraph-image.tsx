import { ImageResponse } from "next/og";
import { petals, scallop } from "@/components/art/geometry";
import { wedding } from "@/config/wedding";
import { displayFont, svgDataUri } from "@/lib/brand-image";

export const alt = `${wedding.couple.names}, ${wedding.date.short}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const { width, height } = size;

/** A row of stepped Kanjivaram triangles pointing down from y = 0. */
function teeth(): string {
  const step = 40;
  let shapes = "";
  for (let x = 0; x < width; x += step) {
    shapes +=
      `<path d="M${x + 2} 0V6H${x + 6}V12H${x + 10}V18H${x + 14}V24H${x + 18}V30H${x + 22}V24H${x + 26}V18H${x + 30}V12H${x + 34}V6H${x + 38}V0Z" fill="#c8963e"/>` +
      `<path d="M${x + 20} 5L${x + 25} 11L${x + 20} 17L${x + 15} 11Z" fill="#6e1423"/>`;
  }
  return shapes;
}

const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
<rect width="${width}" height="${height}" fill="#6e1423"/>
<g fill="none" stroke="#c8963e" stroke-width="3" opacity=".28">
<path d="${petals(600, 315, 210, 292, 28, 0.085)}"/>
<path d="${petals(600, 315, 206, 244, 28, 0.05, Math.PI / 28)}"/>
<circle cx="600" cy="315" r="200"/>
</g>
<rect width="${width}" height="26" fill="#3f0a14"/><rect y="${height - 26}" width="${width}" height="26" fill="#3f0a14"/>
<path d="M0 26H${width}M0 ${height - 26}H${width}" stroke="#e9c46a" stroke-width="3"/>
<g transform="translate(0 30)">${teeth()}</g>
<g transform="translate(0 ${height - 30}) scale(1 -1)">${teeth()}</g>
<g transform="translate(600 126)">
<path d="${petals(0, 0, 12, 40, 14, 0.2)}" fill="#8a1f2c" stroke="#e9c46a" stroke-width="1.5"/>
<path d="${petals(0, 0, 8, 28, 10, 0.27, 0.2)}" fill="#b7352d" stroke="#e9c46a" stroke-width="1.5"/>
<path d="${scallop(0, 0, 11, 11)}" fill="#e9c46a"/>
</g>
<path d="M340 126H530M670 126H860" stroke="#c8963e" stroke-width="2"/>
</svg>`;

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Marcellus",
          color: "#e9c46a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser */}
        <img
          src={svgDataUri(artwork)}
          alt=""
          width={width}
          height={height}
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 70,
          }}
        >
          <div style={{ fontSize: 38, color: "#fbf5e6" }}>{wedding.copy.gate.intro}</div>
          <div style={{ fontSize: 132, lineHeight: 1.2 }}>{wedding.couple.names}</div>
          <div style={{ fontSize: 46, color: "#fbf5e6" }}>{wedding.date.short}</div>
        </div>
      </div>
    ),
    { ...size, fonts: await displayFont() },
  );
}
