import { useId } from "react";

const bud = "M0 0C-6 -2 -9 -8 -7 -14C-3 -13 1 -8 0 0Z";

/** A strung strand of jasmine buds. Fills the height of its box. */
export function JasmineString({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} width="28" height="100%" aria-hidden="true">
      <defs>
        <pattern id={`${id}strand`} width="28" height="22" patternUnits="userSpaceOnUse">
          <path d="M14 0V22" stroke="#6f9a68" strokeWidth="1.6" />
          <g fill="#fffdf4" stroke="#c9b98c" strokeWidth=".7" strokeLinejoin="round">
            <path d={bud} transform="translate(14 13)" />
            <path d={bud} transform="translate(14 13) scale(-1 1)" />
            <path d={bud} transform="translate(14 21) rotate(-38) scale(.86)" />
            <path d={bud} transform="translate(14 21) scale(-1 1) rotate(-38) scale(.86)" />
          </g>
          <circle cx="14" cy="13" r="1.8" fill="#6f9a68" />
        </pattern>
      </defs>
      <rect width="28" height="100%" fill={`url(#${id}strand)`} />
    </svg>
  );
}
