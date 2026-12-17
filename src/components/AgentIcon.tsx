import React from "react";
import { colors } from "../theme";

type AgentIconProps = {
  size?: number;
  /** 0..1 activation level */
  glow?: number;
};

/** Minimal agent glyph: rounded plate with a friendly bot head. */
export const AgentIcon: React.FC<AgentIconProps> = ({ size = 64, glow = 0 }) => {
  const c = glow > 0.05 ? colors.cyan : colors.grey;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 16,
        background: `rgba(28,184,215,${0.05 + glow * 0.18})`,
        border: `2px solid ${c}`,
        boxShadow: `0 0 ${glow * 28}px rgba(28,184,215,${glow * 0.7})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 40 40">
        <line x1="20" y1="3" x2="20" y2="9" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="3.5" r="2.5" fill={c} />
        <rect x="6" y="9" width="28" height="23" rx="7" fill="none" stroke={c} strokeWidth="2.5" />
        <circle cx="14.5" cy="20" r="3" fill={glow > 0.05 ? colors.white : c} />
        <circle cx="25.5" cy="20" r="3" fill={glow > 0.05 ? colors.white : c} />
        <line x1="14" y1="27" x2="26" y2="27" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};
