import { useId } from "react";

/** The drawing itself, placed once in ArtSprite. */
export function KoliBoatDefs() {
  const id = useId();
  return (
    <g id="art-boat"
      fill="none"
      stroke="#3b2110"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={`${id}hull`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#9a6231" />
          <stop offset="1" stopColor="#5e3718" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d="M14 150C70 206 130 214 210 214C300 214 372 200 430 118C424 196 396 268 344 290H96C52 274 24 214 14 150Z" />
        </clipPath>
        <pattern id={`${id}net`} width="12" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0L6 5L0 10M12 0L6 5L12 10" stroke="#efe0b8" strokeWidth=".9" />
        </pattern>
      </defs>

      {/* Mast, stays and flag */}
      <path d="M196 214V24" stroke="#5e3718" strokeWidth="7" />
      <path d="M196 214V24" stroke="#b98146" strokeWidth="3" />
      <path d="M196 40L34 164M196 40L418 136" stroke="#efe0b8" strokeWidth="1.2" />
      <path d="M198 26C218 16 232 38 262 26L254 44L264 62C234 72 220 50 198 62Z" fill="#b7352d" stroke="#6e1423" />
      <path d="M204 36C220 30 234 46 254 40" stroke="#e9c46a" strokeWidth="2" />
      <circle cx="196" cy="22" r="4.5" fill="#e9c46a" />
      {/* Pennants along the forestay */}
      <g strokeWidth="1">
        <path d="M232 56L246 62L236 76Z" fill="#e0a526" />
        <path d="M262 69L276 75L266 89Z" fill="#fbf5e6" />
        <path d="M292 82L306 88L296 102Z" fill="#b7352d" />
        <path d="M322 95L336 101L326 115Z" fill="#e0a526" />
        <path d="M352 108L366 114L356 128Z" fill="#fbf5e6" />
      </g>

      {/* Cabin and heaped net behind the gunwale */}
      <path d="M92 210V152H168V214Z" fill="#c78a48" />
      <path d="M82 152L92 138H170L180 152Z" fill="#6e1423" />
      <path d="M104 164h20v18h-20zM136 164h20v18h-20z" fill="#0f3d42" stroke="#e9c46a" />
      <path d="M224 216C228 184 250 172 276 178C300 168 326 180 336 204L330 212Z" fill="#17676e" />
      <path d="M224 216C228 184 250 172 276 178C300 168 326 180 336 204L330 212Z" fill={`url(#${id}net)`} />
      <g fill="#e0a526" strokeWidth="1">
        <ellipse cx="246" cy="192" rx="7" ry="5" transform="rotate(-24 246 192)" />
        <ellipse cx="282" cy="180" rx="7" ry="5" />
        <ellipse cx="318" cy="191" rx="7" ry="5" transform="rotate(24 318 191)" />
      </g>

      {/* Hull */}
      <path d="M14 150C70 206 130 214 210 214C300 214 372 200 430 118C424 196 396 268 344 290H96C52 274 24 214 14 150Z" fill={`url(#${id}hull)`} strokeWidth="2.2" />
      <g clipPath={`url(#${id}clip)`}>
        <path d="M10 152C70 216 130 226 210 226C300 226 374 210 434 122" stroke="#e9c46a" strokeWidth="5" />
        <path d="M12 166C72 230 130 240 210 240C302 240 380 222 432 138" stroke="#b7352d" strokeWidth="13" />
        <path d="M14 180C74 242 130 251 210 251C304 251 384 232 430 156" stroke="#fbf5e6" strokeWidth="3" />
        <path d="M26 206C84 256 140 264 210 264C296 264 372 250 424 190M44 238C96 272 150 277 210 277C290 277 350 268 404 226" stroke="#3b2110" strokeWidth="1.3" opacity=".8" />
        <path d="M110 214V290M168 214V290M226 214V290M284 214V290M340 204V290" stroke="#3b2110" strokeWidth="1" opacity=".4" />
      </g>
      {/* Painted lotus on the prow */}
      <g transform="translate(384 196) rotate(-34)" stroke="#6e1423" strokeWidth="1">
        <path d="M0 12C-16 10 -20 -2 -20 -8C-12 -8 -4 -2 0 12C4 -2 12 -8 20 -8C20 -2 16 10 0 12Z" fill="#fbf5e6" />
        <path d="M0 12C-9 2 -7 -10 0 -18C7 -10 9 2 0 12Z" fill="#e0a526" />
      </g>
      <path d="M430 118C434 108 432 98 424 92" stroke="#9a6231" strokeWidth="6" />
      <path d="M14 150C8 142 8 134 14 128" stroke="#9a6231" strokeWidth="6" />
    </g>
  );
}

/** High-prowed wooden Koli fishing boat with nets, floats and a small flag. */
export function KoliBoat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 320" className={className} aria-hidden="true">
      <use href="#art-boat" />
    </svg>
  );
}
