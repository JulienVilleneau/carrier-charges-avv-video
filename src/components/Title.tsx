import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fonts, prog } from "../theme";

type TitleProps = {
  children: React.ReactNode;
  delay?: number;
  size?: number;
  weight?: number;
  color?: string;
  mono?: boolean;
  letterSpacing?: string;
  style?: React.CSSProperties;
};

/** Masked slide-up (28px) + fade text reveal. */
export const Title: React.FC<TitleProps> = ({
  children,
  delay = 0,
  size = 84,
  weight = 600,
  color = colors.white,
  mono = false,
  letterSpacing,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, 28);
  return (
    <div
      style={{
        overflow: "hidden",
        paddingBottom: "0.18em",
        marginBottom: "-0.18em",
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: mono ? fonts.mono : fonts.sans,
          fontSize: size,
          fontWeight: weight,
          lineHeight: 1.1,
          color,
          letterSpacing: letterSpacing ?? (mono ? "0.2em" : "-0.02em"),
          opacity: p,
          transform: `translateY(${(1 - p) * 28}px)`,
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </div>
    </div>
  );
};
