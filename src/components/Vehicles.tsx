import React from "react";
import { colors } from "../theme";
import { TalanLogo } from "./Logo";

const Livery: React.FC<{
  left: number;
  top: number;
  width: number;
}> = ({ left, top, width }) => (
  <div style={{ position: "absolute", left, top, opacity: 0.9 }}>
    <TalanLogo width={width} />
  </div>
);

/** Top-down minimal plane pointing right (+x). Fuselage stripe carries a tiny Talan logo. */
export const Plane: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 64 64">
      <g fill={colors.white}>
        <path d="M27 28 L38 28 L22 6 L15 6 Z" />
        <path d="M27 36 L38 36 L22 58 L15 58 Z" />
        <path d="M9 28 L16 28 L9 18 L5 18 Z" />
        <path d="M9 36 L16 36 L9 46 L5 46 Z" />
        <path d="M3 32 Q3 27 9 27 L52 27 Q60 27 62 32 Q60 37 52 37 L9 37 Q3 37 3 32 Z" />
      </g>
      <rect x="17" y="28.5" width="30" height="7" rx="3" fill={colors.logoBlue} />
    </svg>
    <Livery
      left={(19 / 64) * size}
      top={(32 / 64) * size - ((26 / 4.19) / 64) * size * 0.5}
      width={(26 / 64) * size}
    />
  </div>
);

/** Top-down minimal high-speed train pointing right (+x), 3 cars. */
export const Train: React.FC<{ size?: number }> = ({ size = 120 }) => {
  const h = size * 0.22;
  return (
    <div style={{ position: "relative", width: size, height: h }}>
      <svg width={size} height={h} viewBox="0 0 120 26">
        <g fill={colors.white}>
          <rect x="2" y="3" width="30" height="20" rx="5" />
          <rect x="35" y="3" width="42" height="20" rx="3" />
          <path d="M80 3 L100 3 Q118 5 118 13 Q118 21 100 23 L80 23 Z" />
        </g>
        <rect x="39" y="8" width="34" height="10" rx="3" fill={colors.logoBlue} />
        <path d="M104 6 Q112 8 112 13 Q112 18 104 20 Z" fill={colors.logoBlue} />
      </svg>
      <Livery
        left={(41 / 120) * size}
        top={h / 2 - ((30 / 4.19) / 26) * h * 0.5}
        width={(30 / 120) * size}
      />
    </div>
  );
};
