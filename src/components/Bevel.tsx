import React, { useId } from "react";

type BevelProps = {
  width: number;
  height: number;
  cut?: number;
  /** Solid/gradient fill from cyan to bright cyan, or outline only. */
  variant?: "fill" | "outline";
  color?: string;
  colorTo?: string;
  opacity?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
};

/** Talan diagonal-cut motif (top-left and bottom-right corners cut). */
export const Bevel: React.FC<BevelProps> = ({
  width,
  height,
  cut = 120,
  variant = "fill",
  color = "#1CB8D7",
  colorTo = "#00AEFF",
  opacity = 1,
  strokeWidth = 2,
  style,
}) => {
  const id = useId().replace(/:/g, "");
  const pts = `${cut},0 ${width},0 ${width},${height - cut} ${width - cut},${height} 0,${height} 0,${cut}`;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ opacity, ...style }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor={colorTo} />
        </linearGradient>
      </defs>
      {variant === "fill" ? (
        <polygon points={pts} fill={`url(#${id})`} />
      ) : (
        <polygon
          points={pts}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={strokeWidth}
        />
      )}
    </svg>
  );
};
