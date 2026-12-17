import React from "react";
import { colors } from "../theme";

/** Orange quality/security gate (accent #1). `pulse` 0..1 brightens the portal. */
export const Gate: React.FC<{ pulse?: number; opacity?: number }> = ({
  pulse = 0,
  opacity = 1,
}) => {
  const w = 200;
  const h = 280;
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{
        opacity,
        filter: `drop-shadow(0 0 ${14 + pulse * 26}px rgba(255,122,0,${0.35 + pulse * 0.5}))`,
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient id="gate-plane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colors.orange} stopOpacity={0.05} />
          <stop offset="0.5" stopColor={colors.orange} stopOpacity={0.18 + pulse * 0.3} />
          <stop offset="1" stopColor={colors.orange} stopOpacity={0.05} />
        </linearGradient>
      </defs>
      <rect x="28" y="30" width="144" height="220" fill="url(#gate-plane)" />
      <rect x="0" y="10" width="28" height="270" rx="6" fill={colors.orange} />
      <rect x="172" y="10" width="28" height="270" rx="6" fill={colors.orange} />
      <rect x="0" y="0" width="200" height="30" rx="8" fill={colors.orange} />
      <path
        d="M100 78 L132 90 V122 C132 144 118 158 100 166 C82 158 68 144 68 122 V90 Z"
        fill="none"
        stroke={colors.orange}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M85 120 L96 131 L117 106"
        fill="none"
        stroke={colors.orange}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Abstract "code block": window with line placeholders, no real text. */
export const CodeBlock: React.FC<{ color: string; fill?: number }> = ({
  color,
  fill = 0.12,
}) => (
  <div
    style={{
      width: 64,
      height: 48,
      borderRadius: 8,
      border: `2px solid ${color}`,
      background: `rgba(255,255,255,${fill})`,
      padding: "8px 8px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: 5,
    }}
  >
    <div style={{ height: 4, width: "80%", borderRadius: 2, background: color }} />
    <div style={{ height: 4, width: "55%", borderRadius: 2, background: color }} />
    <div style={{ height: 4, width: "68%", borderRadius: 2, background: color }} />
  </div>
);
