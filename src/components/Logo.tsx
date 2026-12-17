import React from "react";
import { Img, staticFile } from "remotion";
import { colors } from "../theme";

// talan-white.png is 8000x4501 with transparent padding; crop to the artwork bounds.
const IMG = { w: 8000, h: 4501 };
const BOX = { x: 696, y: 1464, w: 6608, h: 1576 };

/** Talan white logo, cropped to its artwork and never distorted. */
export const TalanLogo: React.FC<{ width: number }> = ({ width }) => {
  const height = (width * BOX.h) / BOX.w;
  const scale = width / BOX.w;
  return (
    <div style={{ width, height, position: "relative", overflow: "hidden" }}>
      <Img
        src={staticFile("logos/talan-white.png")}
        style={{
          position: "absolute",
          width: IMG.w * scale,
          height: IMG.h * scale,
          left: -BOX.x * scale,
          top: -BOX.y * scale,
          maxWidth: "none",
        }}
      />
    </div>
  );
};

/** Only a blue CMA CGM logo exists, so it sits on a light rounded plate. */
export const CmaLogo: React.FC<{ height: number }> = ({ height }) => (
  <div
    style={{
      height,
      width: height * 1.7,
      borderRadius: height * 0.12,
      background: colors.lightGrey,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Img
      src={staticFile("logos/cmacgm-blue.png")}
      style={{
        width: "76%",
        height: "76%",
        objectFit: "contain",
        mixBlendMode: "multiply",
      }}
    />
  </div>
);
