import { petals, scallop } from "./geometry";

/** Lotus and jasmine tassel that ties the two halves of the garland. */
export function LotusKnot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 170" className={className} aria-hidden="true" strokeLinejoin="round">
      {[44, 60, 76].map((x, i) => (
        <g key={x} fill="#fffdf4" stroke="#cdbb8a">
          {Array.from({ length: i === 1 ? 5 : 4 }, (_, n) => (
            <path key={n} d={scallop(x, 88 + n * 14, 7.5, 8)} />
          ))}
          <path d={scallop(x, i === 1 ? 160 : 146, 8.5, 10)} fill="#e0a526" stroke="#8a4c0c" />
        </g>
      ))}
      <path d={petals(60, 52, 18, 50, 14, 0.2)} fill="#8a1f2c" stroke="#e9c46a" strokeWidth="1.3" />
      <path d={petals(60, 52, 12, 37, 10, 0.27, 0.2)} fill="#b7352d" stroke="#e9c46a" strokeWidth="1.3" />
      <path d={scallop(60, 52, 14, 12)} fill="#e9c46a" stroke="#7a4e0e" />
      <circle cx="60" cy="52" r="5.5" fill="#6e1423" />
    </svg>
  );
}
