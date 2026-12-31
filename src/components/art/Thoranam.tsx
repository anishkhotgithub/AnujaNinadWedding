import { useId } from "react";
import { scallop } from "./geometry";

const mangoLeaf = "M0 0C-11 12 -13 34 0 62C13 34 11 12 0 0Z";

/**
 * Mango leaves and marigolds on a rope. Tiles without a seam at any width, and
 * hangs a little smaller on phones.
 */
export function Thoranam({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`thoranam ${className ?? ""}`} height="108" aria-hidden="true">
      <defs>
        <g id={`${id}leaf`}>
          <path d={mangoLeaf} fill="#2f6a48" stroke="#17392a" strokeWidth="1" />
          <path d="M0 0V54M0 16l-6 8M0 16l6 8M0 28l-7 8M0 28l7 8M0 40l-5 6M0 40l5 6" stroke="#8fb58a" strokeWidth=".9" fill="none" opacity=".75" strokeLinecap="round" />
        </g>
        <g id={`${id}flower`}>
          <path d={scallop(0, 0, 11.5, 13)} fill="#d07f1c" />
          <path d={scallop(0, 0, 8.8, 11)} fill="#e0a526" />
          <path d={scallop(0, 0, 5.4, 8)} fill="#f0c558" />
          <circle r="2" fill="#b7352d" />
        </g>
        <g id={`${id}red`}>
          <path d={scallop(0, 0, 9, 11)} fill="#8a1f22" />
          <path d={scallop(0, 0, 6.4, 9)} fill="#b7352d" />
          <path d={scallop(0, 0, 3.4, 7)} fill="#e0a526" />
        </g>
        <pattern id={`${id}tile`} width="132" height="108" patternUnits="userSpaceOnUse">
          <g transform="translate(0 3)">
          <use href={`#${id}leaf`} transform="translate(22 11) rotate(6)" />
          <use href={`#${id}leaf`} transform="translate(110 11) rotate(-6)" />
          <use href={`#${id}leaf`} transform="translate(44 15) rotate(3)" />
          <use href={`#${id}leaf`} transform="translate(88 15) rotate(-3)" />
          <path d="M0 6Q66 24 132 6" fill="none" stroke="#c8963e" strokeWidth="3" />
          <path d="M66 15V88" stroke="#c8963e" strokeWidth="1.5" />
          <use href={`#${id}flower`} x="66" y="30" />
          <use href={`#${id}red`} x="66" y="48" />
          <use href={`#${id}flower`} x="66" y="66" />
          <path d="M66 74c-6 6-6 14 0 22c6-8 6-16 0-22Z" fill="#fbf5e6" stroke="#c8963e" strokeWidth=".8" />
          <use href={`#${id}flower`} x="0" y="10" />
          <use href={`#${id}flower`} x="132" y="10" />
          <use href={`#${id}red`} x="33" y="13" />
          <use href={`#${id}red`} x="99" y="13" />
          </g>
        </pattern>
      </defs>
      {/* A nested svg keeps the pattern centred, whatever the width. */}
      <svg x="50%" overflow="visible">
        <rect x="-1980" width="3960" height="107" fill={`url(#${id}tile)`} />
      </svg>
    </svg>
  );
}
