import { Easing, interpolate, spring } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
const mono = loadMono("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export const FPS = 30;

export const colors = {
  night: "#0C0F27",
  logoBlue: "#091045",
  cyan: "#1CB8D7",
  cyanBright: "#00AEFF",
  orange: "#FF7A00",
  grey: "#5B6B7F",
  lightGrey: "#E8F1F5",
  white: "#FFFFFF",
  cma: "#1D3E8F",
  success: "#3DBE8B",
};

export const fonts = {
  sans: inter.fontFamily,
  mono: mono.fontFamily,
};

export const spacing = {
  margin: 120,
};

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

/** 0 -> 1 critically damped spring (no bounce). */
export const prog = (frame: number, start: number, dur = 24): number =>
  spring({
    frame: Math.max(0, frame - start),
    fps: FPS,
    durationInFrames: dur,
    config: { damping: 200 },
  });

/** Clamped interpolate with ease-out. */
export const lerp = (
  frame: number,
  from: number,
  to: number,
  a: number,
  b: number,
  easing: (t: number) => number = easeOut,
): number =>
  interpolate(frame, [from, to], [a, b], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Scene boundaries (global frames). */
export const SCENES = [
  { id: "S1", from: 0, duration: 240 },
  { id: "S2", from: 240, duration: 510 },
  { id: "S3", from: 750, duration: 600 },
  { id: "S4", from: 1350, duration: 750 },
  { id: "S5", from: 2100, duration: 600 },
] as const;

export const TOTAL_FRAMES = 2700;
