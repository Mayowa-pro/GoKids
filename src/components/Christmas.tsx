/**
 * Christmas decorations: fairy lights under the header, a Santa hat on the logo and gentle snow in the purple banners.
 * Switch them all on or off with SITE.christmas in src/lib/site.ts.
 * They are decoration only: screen readers skip them, and the snow stays still for people who turn off motion.
 */
import { SITE } from "@/lib/site";

const BULBS = ["#FF6B6B", "#FFD23F", "#4CC9A0", "#5B9BFF"];

/** A string of fairy lights in the site colours, hanging under the header. */
export function FairyLights() {
  if (!SITE.christmas) return null;
  const count = 40;
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-[18px] overflow-hidden">
      <div className="absolute inset-x-0 top-0 border-t-2 border-[#2E7D4F]" />
      <div className="flex justify-between px-3">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={`xmas-bulb relative block h-3 w-2 rounded-b-full ${i % 2 ? "mt-[5px]" : "mt-[3px]"} ${i >= 16 ? "max-sm:hidden" : ""} ${i >= 28 ? "max-lg:hidden" : ""}`}
            style={{ background: BULBS[i % BULBS.length], color: BULBS[i % BULBS.length], animationDelay: `${(i % 5) * 0.4}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * A Santa hat drawn inside the rainbow logo, sitting on the outer red stripe on the upper left.
 * The white brim curves to follow the rainbow, so it sits snugly on it.
 */
export function SantaHat() {
  if (!SITE.christmas) return null;
  // Point on the outside edge of the red stripe (centre 50,58, outer edge radius 46), 124 degrees round from the right.
  const angle = 124;
  const r = 46;
  const x = 50 + r * Math.cos((angle * Math.PI) / 180);
  const y = 58 - r * Math.sin((angle * Math.PI) / 180);
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${90 - angle})`}>
      <path d="M-10 -1 C-9 -10 -3 -16.5 6 -17 C12 -17.5 15.5 -14.5 16.5 -10 C13 -12.5 9.5 -12 8 -9.5 C6.8 -7 8.5 -4 10 -1 Z" fill="#E03131" />
      <path d="M-13 1.35 A46.5 46.5 0 0 1 13 1.35" fill="none" stroke="#D9D2F2" strokeWidth="6.2" strokeLinecap="round" />
      <path d="M-13 1.35 A46.5 46.5 0 0 1 13 1.35" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <circle cx="16.5" cy="-9.5" r="3.2" fill="#FFFFFF" stroke="#D9D2F2" strokeWidth="0.6" />
    </g>
  );
}

// Fixed positions so the page looks the same every time (no random numbers).
const FLAKES = [
  [3, 0, 11, 18], [10, 4, 14, 10], [17, 1.5, 12, 14], [25, 6, 15, 9], [32, 2, 13, 20], [40, 7.5, 11, 11],
  [48, 1, 14, 16], [55, 5, 12, 10], [62, 3, 15, 22], [70, 8, 13, 12], [77, 0.5, 11, 15], [85, 4.5, 14, 9], [93, 6.5, 12, 17],
] as const;

/** Soft snowflakes drifting down inside a purple banner. Put it first inside a `relative overflow-hidden` section. */
export function Snow() {
  if (!SITE.christmas) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {FLAKES.map(([left, delay, dur, size], i) => (
        <span
          key={i}
          className="xmas-flake absolute -top-6 block leading-none text-white/40"
          style={{ left: `${left}%`, fontSize: size, animationDelay: `-${delay}s`, animationDuration: `${dur}s` }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
