import React from "react";

export default function CorridorGraphic() {
  return (
    <div className="w-full" aria-hidden="true">
      <svg
        viewBox="0 0 380 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Subtle latitude baseline */}
        <line
          x1="16"
          y1="88"
          x2="364"
          y2="88"
          stroke="#171310"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Origin & destination tick marks */}
        <line
          x1="64"
          y1="82"
          x2="64"
          y2="94"
          stroke="#171310"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <line
          x1="316"
          y1="82"
          x2="316"
          y2="94"
          stroke="#171310"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* South-to-South transfer arc */}
        <path
          d="M 64 88 C 128 16, 252 16, 316 88"
          stroke="#0E1B2B"
          strokeWidth="1.5"
          strokeDasharray="4 5"
        />

        {/* Midpoint directional chevron */}
        <path
          d="M 186 30 L 195 34 L 186 38"
          stroke="#C02990"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Origin node: Ghana */}
        <circle cx="64" cy="88" r="10" fill="#D99B26" fillOpacity="0.18" />
        <circle cx="64" cy="88" r="4.5" fill="#D99B26" />

        {/* Destination node: El Salvador */}
        <circle cx="316" cy="88" r="10" fill="#15803D" fillOpacity="0.16" />
        <circle cx="316" cy="88" r="4.5" fill="#15803D" />

        {/* Labels */}
        <text
          x="64"
          y="112"
          textAnchor="middle"
          fill="#171310"
          fontSize="11"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          GHANA
        </text>
        <text
          x="64"
          y="126"
          textAnchor="middle"
          fill="#171310"
          fillOpacity="0.52"
          fontSize="9"
          fontFamily="var(--font-space-mono), monospace"
        >
          ORIGIN
        </text>

        <text
          x="190"
          y="20"
          textAnchor="middle"
          fill="#171310"
          fillOpacity="0.55"
          fontSize="9"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.14em"
        >
          GLOBAL SOUTH → GLOBAL SOUTH
        </text>

        <text
          x="316"
          y="112"
          textAnchor="middle"
          fill="#171310"
          fontSize="11"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          EL SALVADOR
        </text>
        <text
          x="316"
          y="126"
          textAnchor="middle"
          fill="#171310"
          fillOpacity="0.52"
          fontSize="9"
          fontFamily="var(--font-space-mono), monospace"
        >
          PILOT SITE
        </text>
      </svg>
    </div>
  );
}
