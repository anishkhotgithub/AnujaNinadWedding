import { useId } from "react";

interface TempleBorderProps {
  className?: string;
  /** Colour of the triangles, normally that of the neighbouring section. */
  fill: string;
  /** Points hang down by default; flip to make them rise. */
  flip?: boolean;
}

/** Woven triangular Kanjivaram border. */
export function TempleBorder({ className, fill, flip = false }: TempleBorderProps) {
  const id = useId();
  return (
    <svg
      className={`block ${flip ? "-scale-y-100" : ""} ${className ?? ""}`}
      width="100%"
      height="44"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${id}tile`} width="36" height="44" patternUnits="userSpaceOnUse">
          <rect width="36" height="7" fill={fill} />
          <path d="M0 6H36L33 6V11H30V16H27V21H24V26H21V31H15V26H12V21H9V16H6V11H3V6Z" fill={fill} />
          <path d="M0 11H3V16H6V21H9V26H12V31H15V36H21V31H24V26H27V21H30V16H33V11H36" fill="none" stroke="#c8963e" strokeWidth="1.6" />
          <path d="M18 9L23 15L18 21L13 15Z" fill="#c8963e" />
          <path d="M18 12L20.5 15L18 18L15.5 15Z" fill="#b7352d" />
          <path d="M18 38.5V42.5" stroke="#c8963e" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M0 2.5H36" stroke="#c8963e" strokeWidth="1.2" />
        </pattern>
      </defs>
      <svg x="50%" overflow="visible">
        <rect x="-1998" width="3996" height="44" fill={`url(#${id}tile)`} />
      </svg>
    </svg>
  );
}
