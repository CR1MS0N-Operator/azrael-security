interface WingMarkProps {
  className?: string;
  animated?: boolean;
}

/** Original geometric wings: paired flight feathers around a crimson core. */
export default function WingMark({
  className = "",
  animated = false,
}: WingMarkProps) {
  return (
    <svg
      viewBox="0 0 96 72"
      fill="none"
      aria-hidden="true"
      className={`wing-mark block h-auto w-full ${animated ? "wing-mark-animated" : ""} ${className}`}
    >
      <g className="wing-left" fill="currentColor">
        <path d="m43 31-39-24 9 23 28 13 2-12Z" />
        <path d="m40 46-25-10 9 17 17 3-1-10Z" />
        <path d="m42 59-15-3 9 13 10-6-4-4Z" />
      </g>
      <g className="wing-right" fill="currentColor">
        <path d="M53 31 92 7l-9 23-28 13-2-12Z" />
        <path d="m56 46 25-10-9 17-17 3 1-10Z" />
        <path d="m54 59 15-3-9 13-10-6 4-4Z" />
      </g>
      <path
        className="wing-core"
        d="m48 25 8 22-8 21-8-21 8-22Z"
        fill="var(--crimson)"
      />
    </svg>
  );
}
