import React from "react";

export default function SubnetDiagram() {
  return (
    <div
      className="mt-10 pt-8 border-t border-white/10 max-w-xs"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Connection hairlines from core platform to independent initiatives */}
        <line
          x1="48"
          y1="60"
          x2="168"
          y2="24"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <line
          x1="48"
          y1="60"
          x2="168"
          y2="60"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <line
          x1="48"
          y1="60"
          x2="168"
          y2="96"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Core platform node */}
        <circle
          cx="48"
          cy="60"
          r="18"
          fill="#0A0F17"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle cx="48" cy="60" r="3.5" fill="#F1F2F3" />

        {/* Initiative 01 node */}
        <circle
          cx="168"
          cy="24"
          r="6"
          fill="#05070A"
          stroke="#C02990"
          strokeWidth="1.5"
        />
        <text
          x="184"
          y="27"
          fill="#9CA3AF"
          fontSize="9.5"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          INITIATIVE 01
        </text>

        {/* Initiative 02 node */}
        <circle
          cx="168"
          cy="60"
          r="6"
          fill="#05070A"
          stroke="#22C55E"
          strokeWidth="1.5"
        />
        <text
          x="184"
          y="63"
          fill="#9CA3AF"
          fontSize="9.5"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          INITIATIVE 02
        </text>

        {/* Next initiative node */}
        <circle
          cx="168"
          cy="96"
          r="6"
          fill="#05070A"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <text
          x="184"
          y="99"
          fill="#6B7280"
          fontSize="9.5"
          fontFamily="var(--font-space-mono), monospace"
          letterSpacing="0.08em"
        >
          NEXT SUBNET
        </text>
      </svg>
    </div>
  );
}
