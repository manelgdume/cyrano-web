/** Cyrano’s mark: a rose drawn in one stroke, for Roxane. Its bud is a drop, the same on both sides. */
export function Logo({ className, animated = false }: { className?: string; animated?: boolean }) {
  const unwind = animated ? "unwind" : undefined;
  return (
    <svg
      aria-hidden="true"
      viewBox="4 4 92 92"
      fill="none"
      stroke="currentColor"
      strokeWidth={7.5}
      strokeLinecap="round"
      className={className}
    >
      {/* Turned so that it starts where the other line reaches it. */}
      <circle className={unwind} pathLength={1} transform="rotate(196 50 50)" cx="50" cy="50" r="42" />
      <path
        className={unwind}
        pathLength={1}
        transform="rotate(16 50 50)"
        d="M8 50A34.5 34.5 0 0 1 77 50A26 26 0 1 1 27.83 38.2A14.5 14.5 0 0 1 48.26 32.38A26 26 0 0 1 49.64 75.96"
      />
    </svg>
  );
}
