import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fonts, lerp } from "../theme";

type CounterProps = {
  to: number;
  label: string;
  start?: number;
  duration?: number;
  size?: number;
};

export const Counter: React.FC<CounterProps> = ({
  to,
  label,
  start = 0,
  duration = 60,
  size = 300,
}) => {
  const frame = useCurrentFrame();
  const value = Math.round(lerp(frame, start, start + duration, 0, to));
  const fade = lerp(frame, start, start + 15, 0, 1);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 28,
        opacity: fade,
      }}
    >
      <span
        style={{
          fontFamily: fonts.sans,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1,
          color: colors.white,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.04em",
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: fonts.mono,
          fontWeight: 500,
          fontSize: size * 0.16,
          letterSpacing: "0.2em",
          color: colors.cyan,
        }}
      >
        {label}
      </span>
    </div>
  );
};
