import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fonts, lerp, prog } from "../theme";

const SEGMENTS = 5;
const SEG_W = 64;
const GAP = 10;

/** Segments build quickly left to right (local frame `start`), ending on a green "Deployed" check. */
export const Pipeline: React.FC<{ start?: number }> = ({ start = 0 }) => {
  const frame = useCurrentFrame();
  const checkP = prog(frame, start + SEGMENTS * 7 + 8, 18);
  const shimmer = ((frame - start) * 4) % 520;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <div style={{ display: "flex", gap: GAP, position: "relative" }}>
        {Array.from({ length: SEGMENTS }).map((_, i) => {
          const p = prog(frame, start + i * 7, 14);
          return (
            <div
              key={i}
              style={{
                width: SEG_W,
                height: 40,
                borderRadius: 8,
                clipPath: "polygon(0 0, 82% 0, 100% 50%, 82% 100%, 0 100%, 18% 50%)",
                background: `linear-gradient(90deg,${colors.cyan},${colors.cyanBright})`,
                opacity: p,
                transform: `translateX(${(1 - p) * -24}px)`,
              }}
            />
          );
        })}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: lerp(shimmer, 0, 520, -80, 420, (t) => t),
            width: 60,
            background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)",
            opacity: checkP,
            mixBlendMode: "overlay",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: checkP,
          transform: `translateY(${(1 - checkP) * 14}px)`,
        }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="28" fill={colors.success} />
          <path
            d="M17 31 L26 40 L43 21"
            fill="none"
            stroke={colors.night}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={40}
            strokeDashoffset={40 * (1 - checkP)}
          />
        </svg>
        <span
          style={{
            fontFamily: fonts.sans,
            fontWeight: 600,
            fontSize: 34,
            color: colors.white,
          }}
        >
          Deployed
        </span>
      </div>
    </div>
  );
};
