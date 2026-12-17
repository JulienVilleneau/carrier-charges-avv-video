import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/** Subtle animated film grain. Freezes after `freezeAt` (for the final still). */
export const Grain: React.FC<{ freezeAt?: number }> = ({ freezeAt = 1e9 }) => {
  const frame = Math.min(useCurrentFrame(), freezeAt);
  const seed = Math.floor(frame / 2) % 97;
  return (
    <AbsoluteFill style={{ opacity: 0.045, pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>
    </AbsoluteFill>
  );
};
