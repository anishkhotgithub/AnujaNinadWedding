import { useId } from "react";
import { scallop, type Point } from "./geometry";

const f = (n: number) => Math.round(n * 10) / 10;

/** Flowers threaded along a U-shaped wedding garland. */
function garland(left: Point, right: Point, drop: number, count: number): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const u = 1 - t;
    const low = Math.max(left[1], right[1]) + drop;
    // Cubic with both handles pulled straight down gives a deep, natural hang.
    const x =
      u * u * u * left[0] + 3 * u * u * t * (left[0] + 1) + 3 * u * t * t * (right[0] - 1) + t * t * t * right[0];
    const y = u * u * u * left[1] + 3 * u * u * t * low + 3 * u * t * t * low + t * t * t * right[1];
    return [f(x), f(y)] as const;
  });
}

const groomGarland = garland([137, 142], [177, 142], 156, 25);
const brideGarland = garland([271, 176], [305, 176], 128, 22);

/** Faceless, stylised couple hand in hand. */
export function CouplePortrait({ className }: { className?: string }) {
  const id = useId();
  const flower = (points: Point[], size: number) =>
    points.map(([x, y], i) => (
      <use
        key={`${x}-${y}`}
        href={`#${id}${i % 4 === 3 ? "red" : "white"}`}
        transform={`translate(${x} ${y}) scale(${size})`}
      />
    ));

  return (
    <svg
      viewBox="0 0 440 560"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <g id={`${id}white`}>
          <path d={scallop(0, 0, 7.6, 9)} fill="#fffdf4" stroke="#cdbb8a" strokeWidth=".8" />
          <circle r="2.2" fill="#e9c46a" />
        </g>
        <g id={`${id}red`}>
          <path d={scallop(0, 0, 8.2, 10)} fill="#b7352d" stroke="#6e1423" strokeWidth=".8" />
          <circle r="2.6" fill="#e0a526" />
        </g>
        <linearGradient id={`${id}cream`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f0e0b6" />
          <stop offset=".45" stopColor="#fdf6e0" />
          <stop offset="1" stopColor="#ecd9aa" />
        </linearGradient>
        <linearGradient id={`${id}saree`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#1f5a3d" />
          <stop offset=".5" stopColor="#2f7a53" />
          <stop offset="1" stopColor="#1b4c34" />
        </linearGradient>
      </defs>

      {/* ---------------- Groom ---------------- */}
      <g>
        {/* Feet */}
        <path d="M118 520C108 524 102 534 108 538H140V520ZM176 520C188 524 196 534 190 538H158V520Z" fill="#a9683f" />
        <path d="M106 538H142M156 538H192" stroke="#5e3718" strokeWidth="4" />

        {/* Veshti: wrapped cloth with a pleated front fall */}
        <path d="M116 292C106 366 100 446 100 524Q150 534 200 524C200 446 196 366 188 292Z" fill={`url(#${id}cream)`} stroke="#b98a3a" strokeWidth="1.4" />
        <path d="M100 506Q150 516 200 506V524Q150 534 100 524Z" fill="#c8963e" />
        <path d="M100 511Q150 521 200 511" stroke="#6e1423" strokeWidth="2.4" />
        <path d="M146 292C140 366 138 450 140 529L172 528C172 450 168 366 164 292Z" fill="#fffaf0" stroke="#d2b374" />
        <path d="M164 292C168 366 172 450 172 528L160 529C160 450 158 366 156 292Z" fill="#c8963e" />
        <path d="M167 300C171 372 174 450 174 524" stroke="#6e1423" strokeWidth="1.8" />
        <path d="M126 304C118 370 114 440 114 500M136 304C130 370 126 440 127 502M182 306C187 370 189 440 189 498" stroke="#d2b374" strokeWidth="1.3" />

        {/* Neck and far arm */}
        <path d="M144 104V136Q157 146 170 136V104Z" fill="#a9683f" />
        <path d="M110 206C104 238 106 262 116 288C120 298 132 298 131 287C126 262 128 236 132 208Z" fill="#b97a4c" />

        {/* Silk shirt */}
        <path d="M143 126C126 132 108 136 102 150C96 168 96 190 99 214Q116 222 131 214L130 194C130 230 122 262 115 298Q152 308 189 298C184 262 184 230 184 194L186 216Q201 222 216 210C216 190 214 166 208 150C202 136 188 132 171 126Q157 142 143 126Z" fill={`url(#${id}cream)`} stroke="#b98a3a" strokeWidth="1.4" />
        <path d="M143 126Q146 140 157 148Q168 140 171 126" stroke="#c8963e" strokeWidth="3" />
        <path d="M157 148V300" stroke="#d2b374" strokeWidth="1.4" />
        <path d="M99 207Q116 215 131 207M186 208Q201 214 216 203" stroke="#c8963e" strokeWidth="3" />
        <path d="M184 194C184 178 182 168 178 160M130 194C130 180 132 170 135 162" stroke="#d2b374" strokeWidth="1.4" />

        {/* Near arm, reaching to the bride */}
        <path d="M190 214C194 244 206 270 226 292C232 298 241 292 238 284C226 262 216 238 214 211Q202 219 190 214Z" fill="#b97a4c" />

        {/* Angavastram over the shoulder */}
        <path d="M126 129C112 134 105 142 103 152C108 220 108 300 100 372L130 376C138 300 140 210 142 130Q134 126 126 129Z" fill="#fff8e6" stroke="#b98a3a" strokeWidth="1.3" />
        <path d="M134 128C133 210 130 300 122 375L130 376C138 300 140 210 142 130Z" fill="#c8963e" />
        <path d="M103 152C108 220 108 300 100 372L105 373C113 300 113 214 109 144Z" fill="#c8963e" />
        <path d="M101 358L131 362M102 350L132 354" stroke="#6e1423" strokeWidth="2" />
        <path d="M101 373v10M107 374v10M113 375v10M119 375v10M125 376v10" stroke="#c8963e" strokeWidth="1.8" />

        {/* Garland */}
        {flower(groomGarland, 1.02)}

        {/* Head, turned a little towards the bride */}
        <path d="M132 82C130 86 131 95 136 97M182 84C184 88 183 95 179 97" stroke="#a9683f" strokeWidth="5" />
        <path d="M134 74C133 52 142 40 158 40C174 40 183 52 182 74C181 98 172 116 159 116C145 116 135 98 134 74Z" fill="#c68a5c" />
        <path d="M133 82C126 58 134 30 158 28C182 27 191 48 184 80C183 70 180 62 175 57C164 62 150 60 143 55C137 62 135 72 133 82Z" fill="#24130f" />
        <path d="M144 36C152 31 166 31 174 38M140 44C150 38 168 38 179 47" stroke="#5a3a2c" strokeWidth="1.2" />
        <path d="M160 65V78" stroke="#b7352d" strokeWidth="2.6" />
        <path d="M155 66H165" stroke="#e9c46a" strokeWidth="1.6" />
      </g>

      {/* ---------------- Bride ---------------- */}
      <g>
        {/* Feet and anklets */}
        <path d="M252 526C244 530 240 538 246 541H270V526ZM312 526C322 530 326 538 320 541H296V526Z" fill="#b97a4c" />
        <path d="M250 527H270M296 527H314" stroke="#e9c46a" strokeWidth="3" />

        {/* Nauvari saree: nine yards tucked between the legs */}
        <path d="M262 318C244 356 236 430 244 522Q258 530 275 524C278 484 281 452 284 430C287 452 290 484 292 524Q308 530 322 522C332 430 326 356 310 318Z" fill={`url(#${id}saree)`} stroke="#123524" strokeWidth="1.4" />
        <path d="M244 507Q258 515 276 509L275 524Q258 530 244 522ZM291 509Q308 515 323 507L322 522Q308 530 292 524Z" fill="#c8963e" />
        <path d="M244 512Q259 520 275 514M292 514Q308 520 322 512" stroke="#6e1423" strokeWidth="2" />
        {/* Front tuck and pleats */}
        <path d="M276 318C270 352 272 396 284 432C297 396 300 352 296 318Z" fill="#286b49" stroke="#123524" />
        <path d="M281 320C277 352 278 388 284 420M291 320C294 352 292 388 286 418" stroke="#8fc29b" strokeWidth="1.1" opacity=".8" />
        <path d="M276 318C270 352 272 396 284 432" stroke="#e9c46a" strokeWidth="3" />
        <path d="M262 330C250 370 246 430 252 498M310 330C322 370 324 430 316 498M268 356C258 396 258 450 263 498M306 356C312 396 311 450 306 498" stroke="#8fc29b" strokeWidth="1.1" opacity=".55" />
        <path d="M248 392C262 398 276 412 283 432M322 392C308 398 294 412 285 432" stroke="#c8963e" strokeWidth="2.4" />

        {/* Neck */}
        <path d="M276 140V168Q287 176 298 168V140Z" fill="#b97a4c" />

        {/* Far arm resting by the side */}
        <path d="M322 214C330 244 330 272 322 302C319 312 308 310 310 299C312 274 310 246 304 218Z" fill="#c68a5c" />

        {/* Blouse */}
        <path d="M275 164C260 169 246 172 241 184C236 198 236 210 238 222Q250 229 263 223L264 212C265 232 262 246 260 258H314C311 246 309 232 310 212L307 222Q318 228 327 220C329 206 327 194 322 184C316 172 312 169 299 164Q287 184 275 164Z" fill="#8a1f2c" stroke="#4f0d19" strokeWidth="1.3" />
        <path d="M238 215Q250 222 263 216M307 215Q318 221 328 213" stroke="#e9c46a" strokeWidth="3" />

        {/* Waist and pallu drawn across to the left shoulder */}
        <path d="M260 254C257 278 258 300 260 322Q286 332 312 322C315 300 316 278 314 254Z" fill={`url(#${id}saree)`} stroke="#123524" strokeWidth="1.2" />
        <path d="M259 292C262 246 280 200 300 163C311 166 319 172 323 182C322 230 316 262 313 300Q284 312 259 292Z" fill="#2f7a53" stroke="#123524" strokeWidth="1.3" />
        <path d="M259 292C262 246 280 200 300 163L307 165C288 204 270 248 267 297Z" fill="#c8963e" />
        <path d="M264 290C268 246 284 204 303 166" stroke="#6e1423" strokeWidth="1.6" />
        <path d="M280 296C284 256 298 212 314 172M296 300C300 262 310 220 320 180" stroke="#8fc29b" strokeWidth="1.1" opacity=".7" />
        {/* Pallu falling behind the shoulder */}
        <path d="M322 180C338 210 344 262 338 332L322 330C326 280 326 230 318 190Z" fill="#286b49" stroke="#123524" />
        <path d="M322 318L339 320L338 332L322 330Z" fill="#c8963e" />
        {/* Waist belt */}
        <path d="M260 314Q286 325 312 314" stroke="#e9c46a" strokeWidth="5" />
        <path d={scallop(286, 320, 7, 8)} fill="#c8963e" stroke="#7a4e0e" />

        {/* Near arm, hand in hand */}
        <path d="M241 218C238 244 232 264 222 282C217 292 226 301 234 295C250 280 260 252 262 221Q251 226 241 218Z" fill="#c68a5c" />
        <path d="M232 268L247 276M230 273L244 281M227 278L241 286" stroke="#e9c46a" strokeWidth="2.6" />
        <path d="M234 264L249 271" stroke="#2f7a53" strokeWidth="3" />
        <path d="M311 284L325 285M310 290L324 291" stroke="#e9c46a" strokeWidth="2.6" />
        <path d="M311 278L326 279" stroke="#2f7a53" strokeWidth="3" />

        {/* Bun with jasmine, behind the head */}
        <circle cx="315" cy="110" r="17" fill="#24130f" />
        <path d="M304 100C312 96 324 100 327 112" stroke="#5a3a2c" strokeWidth="1.2" />
        {[
          [303, 92],
          [313, 89],
          [324, 92],
          [332, 101],
          [335, 112],
          [331, 123],
          [322, 130],
          [311, 131],
        ].map(([x, y], i) => (
          <use key={x} href={`#${id}${i % 3 === 1 ? "red" : "white"}`} transform={`translate(${x} ${y}) scale(.86)`} />
        ))}

        {/* Head */}
        <path d="M264 114C263 94 271 82 285 82C300 82 308 94 307 114C306 136 298 152 285 152C273 152 265 136 264 114Z" fill="#cf9567" />
        <path d="M263 120C256 96 264 72 287 71C309 71 317 92 308 122C308 108 302 98 284 88C272 96 264 106 263 120Z" fill="#24130f" />
        <path d="M284 72V88" stroke="#e9c46a" strokeWidth="2" />
        <circle cx="284" cy="91" r="3.2" fill="#e9c46a" />
        <path d="M265 106C270 98 277 94 284 92C292 94 300 98 306 106" stroke="#fffdf4" strokeWidth="2.6" strokeDasharray=".1 4.2" />
        <path d="M284 101a2.6 2.6 0 0 1 .1 5.2a2.6 2.6 0 0 1 -.1 -5.2Z" fill="#b7352d" />
        <path d="M306 122C310 126 310 132 306 136M264 122C261 126 261 131 264 135" stroke="#e9c46a" strokeWidth="3.4" />

        {/* Necklaces, then garland */}
        <path d="M275 160Q287 172 299 160" stroke="#e9c46a" strokeWidth="4.5" />
        <path d="M273 166Q287 192 301 166" stroke="#e9c46a" strokeWidth="2.2" />
        {flower(brideGarland, 0.9)}
      </g>

      {/* Joined hands */}
      <path d="M221 281C216 288 218 298 227 301C237 304 243 296 240 286C236 278 226 274 221 281Z" fill="#c68a5c" stroke="#8a5230" strokeWidth="1.2" />
      <path d="M226 292Q231 296 238 292" stroke="#8a5230" strokeWidth="1.2" />
    </svg>
  );
}
