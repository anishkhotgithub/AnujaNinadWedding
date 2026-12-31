import { useId } from "react";

interface SeaWavesProps {
  className?: string;
  /** Waves drift slowly from side to side. */
  animated?: boolean;
}

const layers = [
  { fill: "#2b7a80", line: "#a9d3cf", top: "0%", drift: "wave-drift-back", shift: 0 },
  { fill: "#17676e", line: "#8cc4c0", top: "22%", drift: "wave-drift", shift: -60 },
  { fill: "#0f5c63", line: "#e9c46a", top: "46%", drift: "wave-drift-back", shift: -110 },
];

/** Three layers of tileable waves. Fills the width and height of its box. */
export function SeaWaves({ className, animated = false }: SeaWavesProps) {
  const id = useId();
  return (
    <div className={`overflow-clip ${className ?? ""}`} aria-hidden="true">
      <div className="relative h-full w-full">
        {layers.map((layer, index) => (
          <div
            key={layer.fill}
            className="absolute bottom-0"
            style={{ top: layer.top, left: layer.shift - 60, width: "calc(100% + 340px)" }}
          >
            <svg
              width="100%"
              height="100%"
              className={animated ? layer.drift : undefined}
            >
              <defs>
                <pattern id={`${id}w${index}`} width="160" height="60" patternUnits="userSpaceOnUse">
                  <path d="M0 24C22 24 30 4 54 4C78 4 80 24 104 24C126 24 136 14 160 24V61H0Z" fill={layer.fill} />
                  <g fill="none" stroke={layer.line} strokeLinecap="round">
                    <path d="M0 24C22 24 30 4 54 4C78 4 80 24 104 24C126 24 136 14 160 24" strokeWidth="1.8" />
                    <path d="M14 30C30 28 38 13 54 13C68 13 72 24 82 29" strokeWidth="1.2" opacity=".7" />
                    <path d="M36 32C44 30 47 22 55 22C62 22 64 27 68 31" strokeWidth="1.1" opacity=".5" />
                    <path d="M112 32Q130 26 148 33M8 46Q24 40 40 46M88 46Q106 40 124 46" strokeWidth="1" opacity=".4" />
                  </g>
                </pattern>
              </defs>
              <rect width="100%" height="60" fill={`url(#${id}w${index})`} />
              <rect y="59" width="100%" height="100%" fill={layer.fill} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
