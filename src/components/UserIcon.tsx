import React, { useId } from "react";
import { colors } from "../theme";

type UserIconProps = {
  size?: number;
  kind: "talan" | "cma";
  /** "group" shows 3 overlapping silhouettes (several names on one line). */
  variant?: "solo" | "group";
  dashed?: boolean;
};

/** Minimal circular user icon: head + shoulders. */
export const UserIcon: React.FC<UserIconProps> = ({
  size = 44,
  kind,
  variant = "solo",
  dashed = false,
}) => {
  const clip = useId().replace(/:/g, "");
  const isTalan = kind === "talan";
  const ink = isTalan ? colors.cyan : colors.white;
  const gap = isTalan ? colors.night : colors.cma;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ flexShrink: 0 }}>
      <defs>
        <clipPath id={clip}>
          <circle cx="20" cy="20" r="19" />
        </clipPath>
      </defs>
      <circle
        cx="20"
        cy="20"
        r="19"
        fill={isTalan ? "rgba(28,184,215,0.12)" : colors.cma}
      />
      <g clipPath={`url(#${clip})`} fill={ink}>
        {variant === "group" ? (
          <>
            <g opacity={0.65}>
              <circle cx="9" cy="17" r="4.6" />
              <path d="M-1 37 C-1 29 3 26 9 26 S19 29 19 37 Z" />
              <circle cx="31" cy="17" r="4.6" />
              <path d="M21 37 C21 29 25 26 31 26 S41 29 41 37 Z" />
            </g>
            <g stroke={gap} strokeWidth="1.6">
              <circle cx="20" cy="14" r="6" />
              <path d="M8 38 C8 28 13 23 20 23 S32 28 32 38 Z" />
            </g>
          </>
        ) : (
          <>
            <circle cx="20" cy="15" r="6.5" />
            <path d="M7 38 C7 28 13 23.5 20 23.5 S33 28 33 38 Z" />
          </>
        )}
      </g>
      <circle
        cx="20"
        cy="20"
        r="19"
        fill="none"
        stroke={isTalan ? colors.cyan : "rgba(255,255,255,0.4)"}
        strokeWidth="1.8"
        strokeDasharray={dashed ? "4 3.2" : undefined}
      />
    </svg>
  );
};
