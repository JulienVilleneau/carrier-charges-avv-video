import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { LaptopFrame } from "../components/LaptopFrame";
import { CmaLogo, TalanLogo } from "../components/Logo";
import { Title } from "../components/Title";
import { colors, easeInOut, fonts, lerp, prog } from "../theme";

const SCREEN_W = 1000;
const ASPECT = 649 / 434;
// Selected row, in fractions of the screenshot.
const ROW = { top: 0.528, height: 0.05 };
const BADGE = { x: 0.862, y: ROW.top + ROW.height / 2 };

export const S5Finish: React.FC = () => {
  const frame = useCurrentFrame();

  const push = lerp(frame, 0, 240, 1, 1.4, easeInOut);
  const pull = lerp(frame, 240, 340, 0, 1, easeInOut);
  const scale = push + (0.9 - 1.4) * pull;
  const laptopOpacity = lerp(frame, 250, 340, 1, 0.1);
  const laptopIn = prog(frame, 0, 30);

  const bar = lerp(frame, 80, 120, 0, 1);
  const green = lerp(frame, 150, 180, 0, 1);
  const badgePop = 1 + Math.sin(Math.min(1, Math.max(0, (frame - 150) / 30)) * Math.PI) * 0.18;

  const cmaP = prog(frame, 265, 36);
  const talanP = prog(frame, 275, 36);
  const crossP = prog(frame, 310, 24);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "1230px 560px",
          opacity: laptopOpacity * laptopIn,
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 40,
        }}
      >
        <LaptopFrame width={SCREEN_W} aspect={ASPECT}>
          <Img
            src={staticFile("screens/rules-table.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
          <div
            style={{
              position: "absolute",
              left: "7%",
              width: `${88 * bar}%`,
              top: `${ROW.top * 100}%`,
              height: `${ROW.height * 100}%`,
              background: "rgba(28,184,215,0.22)",
              border: `2px solid ${colors.cyan}`,
              boxSizing: "border-box",
              boxShadow: "0 0 24px rgba(28,184,215,0.5)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: `${BADGE.x * 100}%`,
              top: `${BADGE.y * 100}%`,
              transform: `translate(-50%,-50%) scale(${badgePop})`,
              padding: "3px 12px",
              borderRadius: 20,
              fontFamily: fonts.sans,
              fontWeight: 600,
              fontSize: 15,
              color: green > 0.5 ? "#0b3d1f" : colors.white,
              background: green > 0.5 ? colors.success : colors.grey,
              opacity: bar,
              boxShadow: green > 0.5 ? "0 0 18px rgba(61,190,139,0.8)" : "none",
            }}
          >
            Active
          </div>
        </LaptopFrame>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 250,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 520,
            display: "flex",
            justifyContent: "center",
            opacity: cmaP,
            transform: `translateX(${(1 - cmaP) * -120}px)`,
          }}
        >
          <CmaLogo height={170} />
        </div>
        <div
          style={{
            width: 90,
            textAlign: "center",
            fontFamily: fonts.sans,
            fontWeight: 300,
            fontSize: 96,
            lineHeight: 1,
            color: colors.cyan,
            opacity: crossP,
            transform: `scale(${0.6 + crossP * 0.4})`,
          }}
        >
          ×
        </div>
        <div
          style={{
            width: 520,
            display: "flex",
            justifyContent: "center",
            opacity: talanP,
            transform: `translateX(${(1 - talanP) * 120}px)`,
          }}
        >
          <TalanLogo width={400} />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Title delay={430 - 0} size={92} weight={700}>
          One team.
        </Title>
        <Title delay={475} size={52} weight={500} color={colors.lightGrey}>
          Road to a new delivery model, accelerated by{" "}
          <span style={{ color: colors.orange, fontWeight: 700 }}>AI</span>.
        </Title>
      </div>
    </AbsoluteFill>
  );
};
