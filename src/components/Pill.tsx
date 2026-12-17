import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fonts, prog } from "../theme";
import { UserIcon } from "./UserIcon";

type PillProps = {
  variant: "talan" | "cma";
  label: string;
  group?: boolean;
  dashed?: boolean;
  tag?: string;
  delay?: number;
  size?: number;
  iconSize?: number;
  style?: React.CSSProperties;
};

/** Team member line: user icon + text (no surrounding box). */
export const Pill: React.FC<PillProps> = ({
  variant,
  label,
  group = false,
  dashed = false,
  tag,
  delay = 0,
  size = 26,
  iconSize = 46,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, 20);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        height: iconSize + 6,
        color: colors.white,
        fontFamily: fonts.sans,
        fontSize: size,
        fontWeight: 500,
        whiteSpace: "nowrap",
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        ...style,
      }}
    >
      <UserIcon
        size={iconSize}
        kind={variant}
        variant={group ? "group" : "solo"}
        dashed={dashed}
      />
      <span>{label}</span>
      {tag ? (
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 20,
            letterSpacing: "0.06em",
            color: colors.lightGrey,
            border: `1.5px solid ${colors.grey}`,
            borderRadius: 20,
            padding: "2px 12px",
          }}
        >
          {tag}
        </span>
      ) : null}
    </div>
  );
};
