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

/** A small red Santa hat that sits on the top-left of the rainbow. */
export function SantaHat() {
  if (!SITE.christmas) return null;
  return (
    <svg aria-hidden="true" width="30" height="28" viewBox="0 0 30 28" className="pointer-events-none absolute -left-1 -top-3 -rotate-[18deg]">
      <path d="M4 22 C6 10 13 3 21 4 C26 5 27 10 26 14 C23 10 19 9 17 12 C16 15 22 18 24 22 Z" fill="#E03131" />
      <rect x="2" y="20" width="24" height="6" rx="3" fill="#FFFFFF" stroke="#E7E2F7" strokeWidth="0.8" />
      <circle cx="26" cy="15" r="3.6" fill="#FFFFFF" stroke="#E7E2F7" strokeWidth="0.8" />
    </svg>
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
