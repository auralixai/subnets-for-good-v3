import React from "react";

interface CorridorGraphicProps {
  theme?: "cream" | "dark";
  topLabel?: string;
  leftLabel?: string;
  leftSublabel?: string;
  leftColor?: string;
  rightLabel?: string;
  rightSublabel?: string;
  rightColor?: string;
  chevronColor?: string;
}

export default function CorridorGraphic({
  theme = "cream",
  topLabel = "GLOBAL SOUTH → GLOBAL SOUTH",
  leftLabel = "GHANA",
  leftSublabel = "ORIGIN",
  leftColor = "#D99B26",
  rightLabel = "EL SALVADOR",
  rightSublabel = "PILOT SITE",
  rightColor = "#15803D",
  chevronColor = "#C02990",
}: CorridorGraphicProps) {
  const isDark = theme === "dark";
  const lineColor = isDark ? "#F1F2F3" : "#171310";
  const arcColor = isDark ? "#F1F2F3" : "#0E1B2B";
  const arcOpacity = isDark ? 0.45 : 1;
  const labelColor = isDark ? "#F1F2F3" : "#171310";
  const sublabelOpacity = isDark ? 0.6 : 0.52;
  const topLabelOpacity = isDark ? 0.65 : 0.55;

  return (
    <div className="w-full" aria-hidden="true">
      <svg
        viewBox="0 0 388 134"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Subtle horizontal baseline */}
        <line
          x1="16"
          y1="88"
          x2="372"
          y2="88"
          stroke={lineColor}
          strokeOpacity={isDark ? 0.16 : 0.14}
          strokeWidth="1"
        />

        {/* Origin & destination tick marks */}
        <line
          x1="68"
          y1="82"
          x2="68"
          y2="94"
          stroke={lineColor}
          strokeOpacity={isDark ? 0.3 : 0.28}
          strokeWidth="1"
        />
        <line
          x1="320"
          y1="82"
          x2="320"
          y2="94"
          stroke={lineColor}
          strokeOpacity={isDark ? 0.3 : 0.28}
          strokeWidth="1"
        />

        {/* Transfer arc */}
        <path
          d="M 68 88 C 132 16, 256 16, 320 88"
          stroke={arcColor}
          strokeOpacity={arcOpacity}
          strokeWidth="1.5"
          strokeDasharray="4 5"
        />

        {/* Midpoint directional chevron */}
        <path
          d="M 190 30 L 199 34 L 190 38"
          stroke={chevronColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left node */}
        <circle cx="68" cy="88" r="10" fill={leftColor} fillOpacity="0.2" />
        <circle cx="68" cy="88" r="4.5" fill={leftColor} />

        {/* Right node */}
        <circle cx="320" cy="88" r="10" fill={rightColor} fillOpacity="0.2" />
        <circle cx="320" cy="88" r="4.5" fill={rightColor} />

        {/* Labels */}
        <text
          x="68"
          y="112"
          textAnchor="middle"
          fill={labelColor}
          fontSize="11"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          {leftLabel}
        </text>
        <text
          x="68"
          y="126"
          textAnchor="middle"
          fill={labelColor}
          fillOpacity={sublabelOpacity}
          fontSize="9"
          fontFamily="var(--font-space-mono), monospace"
        >
          {leftSublabel}
        </text>

        <text
          x="194"
          y="20"
          textAnchor="middle"
          fill={labelColor}
          fillOpacity={topLabelOpacity}
          fontSize="9"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.14em"
        >
          {topLabel}
        </text>

        <text
          x="320"
          y="112"
          textAnchor="middle"
          fill={labelColor}
          fontSize="11"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          {rightLabel}
        </text>
        <text
          x="320"
          y="126"
          textAnchor="middle"
          fill={labelColor}
          fillOpacity={sublabelOpacity}
          fontSize="9"
          fontFamily="var(--font-space-mono), monospace"
        >
          {rightSublabel}
        </text>
      </svg>
    </div>
  );
}
