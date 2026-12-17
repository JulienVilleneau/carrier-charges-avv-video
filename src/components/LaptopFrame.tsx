import React from "react";
import { colors } from "../theme";

type LaptopFrameProps = {
  /** Screen width in px; height follows the screenshot aspect ratio. */
  width: number;
  aspect: number;
  rotateY?: number;
  rotateX?: number;
  children: React.ReactNode;
};

/** Pure-CSS laptop with slight 3D perspective. Children fill the screen area. */
export const LaptopFrame: React.FC<LaptopFrameProps> = ({
  width,
  aspect,
  rotateY = -12,
  rotateX = 4,
  children,
}) => {
  const height = width / aspect;
  const bezel = 18;
  return (
    <div style={{ perspective: 2600, perspectiveOrigin: "50% 40%" }}>
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
        }}
      >
        <div
          style={{
            width: width + bezel * 2,
            height: height + bezel * 2,
            boxSizing: "border-box",
            padding: bezel,
            borderRadius: 22,
            background: "linear-gradient(160deg,#1a1f45,#0e1230)",
            border: "2px solid #2d3566",
            boxShadow:
              "0 40px 120px rgba(0,174,255,0.18), 0 0 0 1px rgba(255,255,255,0.04)",
          }}
        >
          <div
            style={{
              position: "relative",
              width,
              height,
              borderRadius: 6,
              overflow: "hidden",
              background: colors.white,
            }}
          >
            {children}
          </div>
        </div>
        <div
          style={{
            width: width + bezel * 2 + 90,
            height: 24,
            marginLeft: -45,
            marginTop: -2,
            borderRadius: "4px 4px 28px 28px",
            background: "linear-gradient(#2b3260,#12163a)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              width: 200,
              height: 8,
              marginLeft: -100,
              borderRadius: "0 0 10px 10px",
              background: "#0a0d26",
            }}
          />
        </div>
      </div>
    </div>
  );
};
