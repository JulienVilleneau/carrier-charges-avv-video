import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bevel } from "../components/Bevel";
import { CmaLogo } from "../components/Logo";
import { Title } from "../components/Title";
import { colors, easeInOut, fonts, lerp, prog, spacing } from "../theme";

export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const tagP = prog(frame, 10, 30);
  const sweep = lerp(frame, 0, 70, 1, 0);
  const drift = lerp(frame, 0, 330, 0, -40, (t) => t);
  const lineW = lerp(frame, 40, 110, 0, 220, easeInOut);

  return (
    <AbsoluteFill>
      <Bevel
        width={900}
        height={900}
        cut={210}
        color={colors.logoBlue}
        colorTo="#16206b"
        opacity={0.9}
        style={{
          position: "absolute",
          right: -120,
          top: 90,
          transform: `translateX(${sweep * 1500 + drift}px)`,
        }}
      />
      <Bevel
        width={700}
        height={700}
        cut={160}
        opacity={0.2}
        style={{
          position: "absolute",
          right: -40,
          top: 190,
          transform: `translateX(${lerp(frame, 6, 80, 1, 0) * 1500 + drift * 1.6}px)`,
        }}
      />
      <Bevel
        width={700}
        height={700}
        cut={160}
        variant="outline"
        strokeWidth={3}
        opacity={0.7}
        style={{
          position: "absolute",
          right: 20,
          top: 250,
          transform: `translateX(${lerp(frame, 12, 90, 1, 0) * 1500 + drift * 2.2}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: spacing.margin,
          top: spacing.margin,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: tagP,
          transform: `translateY(${(1 - tagP) * 20}px)`,
        }}
      >
        <CmaLogo height={64} />
        <div style={{ width: 2, height: 44, background: colors.cyan }} />
        <span
          style={{
            fontFamily: fonts.sans,
            fontSize: 36,
            fontWeight: 600,
            color: colors.white,
          }}
        >
          Carrier Charges
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: spacing.margin,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 26,
        }}
      >
        <Title delay={44} size={104} weight={600} color={colors.lightGrey}>
          A new delivery model.
        </Title>
        <Title delay={104} size={136} weight={700}>
          Built with <span style={{ color: colors.cyan }}>AI</span>.
        </Title>
        <div
          style={{
            height: 4,
            width: lineW,
            background: `linear-gradient(90deg,${colors.cyan},${colors.cyanBright})`,
            marginTop: 10,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
