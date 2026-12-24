/** Center and radius of the Moon in its picture. Everything here is measured in pixels of that picture. */
const MOON = { x: 430, y: 926, radius: 772 };
const COLORS = ["foreground", "foreground", "subtle", "subtle", "faint", "permission", "waiting", "done"];
/** The stars of a group turn on and off together. */
const GROUPS = 12;

interface Star {
  x: number;
  y: number;
  color: string;
}

/** A fixed random number between 0 and 1. */
function noise(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

function scatter(count: number, left: number, right: number, top: number, isFree: (x: number, y: number) => boolean) {
  const stars: Star[] = [];
  for (let seed = 1; stars.length < count; seed += 3) {
    const x = Math.floor(left + noise(seed) * (right - left));
    const y = Math.floor(top + noise(seed + 1) * (290 - top));
    const isSky = Math.hypot(x - MOON.x, y - MOON.y) > MOON.radius + 6;
    if (isSky && isFree(Math.abs(x - MOON.x), y))
      stars.push({ x, y, color: COLORS[Math.floor(noise(seed + 2) * COLORS.length)]! });
  }
  return stars;
}

// They leave room for the words, which on phones take almost the whole sky.
const WIDE = scatter(150, 0, 860, 34, (away, y) => y > 138 || away > (y > 50 && y < 106 ? 195 : 150));
const PHONE = scatter(34, 332, 528, -14, (away, y) => y < 4 || y > 137 || (y < 50 && away > 84));

/** Stars that turn on and off over the picture of the `moon` utility, each one a pixel of the same size. */
export function Stars() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <Sky stars={WIDE} className="max-sm:hidden" />
      <Sky stars={PHONE} className="sm:hidden" />
    </div>
  );
}

function Sky({ stars, className }: { stars: Star[]; className: string }) {
  return Array.from({ length: GROUPS }, (_, group) => (
    <span
      key={group}
      className={`star ${className}`}
      style={{
        animationDuration: `${(2.4 + 3.2 * noise(group + 1)).toFixed(2)}s`,
        animationDelay: `${(-9 * noise(group + 50)).toFixed(2)}s`,
        boxShadow: stars
          .filter((_, index) => index % GROUPS === group)
          .map(({ x, y, color }) => `calc(var(--cell) * ${x}px) calc(var(--cell) * ${y}px) var(--color-${color})`)
          .join(),
      }}
    />
  ));
}
