export default function BoundaryGraphic() {
  return (
    <div className="boundary-graphic" aria-hidden="true">
      <svg viewBox="0 0 700 700" fill="none">
        <defs>
          <radialGradient id="halo">
            <stop stopColor="#ed2448" stopOpacity=".24" />
            <stop offset="1" stopColor="#ed2448" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sphere" cx=".28" cy=".26" r=".8">
            <stop stopColor="#912235" />
            <stop offset=".35" stopColor="#270d15" />
            <stop offset=".8" stopColor="#09090b" />
            <stop offset="1" stopColor="#141014" />
          </radialGradient>
          <linearGradient
            id="edge"
            x1="100"
            y1="100"
            x2="550"
            y2="550"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ff6476" />
            <stop offset=".35" stopColor="#bb1b3d" />
            <stop offset="1" stopColor="#25151d" />
          </linearGradient>
          <clipPath id="sphere-clip">
            <circle cx="350" cy="350" r="218" />
          </clipPath>
        </defs>
        <circle cx="350" cy="350" r="345" fill="url(#halo)" />
        <g stroke="#967580" strokeOpacity=".18">
          <circle cx="350" cy="350" r="294" strokeDasharray="2 9" />
          <circle cx="350" cy="350" r="265" />
          <path d="M350 27v74m0 498v74M27 350h74m498 0h74" />
          <path d="M139 139l25 25m372 372 25 25M139 561l25-25m372-372 25-25" />
        </g>
        <g className="boundary-orbit">
          <ellipse
            cx="350"
            cy="350"
            rx="325"
            ry="89"
            transform="rotate(-32 350 350)"
            stroke="#b1334c"
            strokeOpacity=".5"
          />
          <circle cx="620" cy="188" r="4" fill="#ff3556" />
        </g>
        <circle
          cx="350"
          cy="350"
          r="218"
          fill="url(#sphere)"
          stroke="url(#edge)"
          strokeWidth="1.5"
        />
        <g
          clipPath="url(#sphere-clip)"
          stroke="url(#edge)"
          strokeWidth=".7"
          opacity=".65"
        >
          {Array.from({ length: 17 }, (_, i) => (
            <ellipse
              key={`lat-${i}`}
              cx="350"
              cy={145 + i * 25.6}
              rx={Math.sqrt(Math.max(0, 218 ** 2 - (205 - i * 25.6) ** 2))}
              ry="25"
            />
          ))}
          {[-170, -125, -75, -25, 25, 75, 125, 170].map((r) => (
            <ellipse
              key={r}
              cx="350"
              cy="350"
              rx={Math.abs(r)}
              ry="218"
              transform={`rotate(-24 350 350)`}
            />
          ))}
          <path d="M100 350h500M350 100v500" />
        </g>
        <ellipse
          cx="350"
          cy="350"
          rx="247"
          ry="35"
          transform="rotate(-32 350 350)"
          stroke="#ff3b59"
          strokeWidth="1.5"
        />
        <path
          d="m163 467-49 29H52m447-308 45-31h83"
          stroke="#a73e51"
          strokeWidth=".8"
        />
        <g fill="#b99ba3" fontSize="9" fontFamily="monospace" letterSpacing="1">
          <text x="52" y="513">
            TRUST BOUNDARY
          </text>
          <text x="545" y="145">
            LAYER_00
          </text>
        </g>
        <circle cx="164" cy="466" r="3" fill="#ff4964" />
      </svg>
    </div>
  );
}
