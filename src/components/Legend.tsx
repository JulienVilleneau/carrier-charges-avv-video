import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fonts, prog } from "../theme";
import { UserIcon } from "./UserIcon";

export const Legend: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, 24);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        fontFamily: fonts.mono,
        fontSize: 26,
        color: colors.lightGrey,
        letterSpacing: "0.04em",
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
      }}
    >
      <UserIcon size={34} kind="talan" />
      <span>Talan</span>
      <span style={{ color: colors.grey }}>·</span>
      <UserIcon size={34} kind="cma" />
      <span>CMA CGM</span>
    </div>
  );
};
