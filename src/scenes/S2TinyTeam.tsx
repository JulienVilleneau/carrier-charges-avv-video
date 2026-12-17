import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Counter } from "../components/Counter";
import { TalanLogo } from "../components/Logo";
import { Title } from "../components/Title";
import { Plane, Train } from "../components/Vehicles";
import { colors, easeInOut, fonts, lerp, prog, spacing } from "../theme";

// Simplified outline of mainland France as [lon, lat], clockwise from Dunkirk.
const FRANCE: [number, number][] = [
  [2.37, 51.05], [1.85, 50.95], [1.6, 50.72], [1.55, 50.2], [1.08, 49.93],
  [0.1, 49.5], [0.2, 49.43], [-0.4, 49.35], [-1.2, 49.4], [-1.95, 49.72],
  [-1.62, 49.65], [-1.6, 48.9], [-1.5, 48.64], [-2.0, 48.65], [-2.32, 48.68],
  [-3.05, 48.78], [-3.5, 48.83], [-3.98, 48.73], [-4.77, 48.5], [-4.78, 48.33],
  [-4.73, 48.04], [-4.37, 47.8], [-3.37, 47.73], [-3.1, 47.48], [-2.2, 47.27],
  [-2.15, 46.95], [-1.78, 46.5], [-1.15, 46.15], [-1.1, 45.6], [-1.25, 44.65],
  [-1.4, 44.0], [-1.55, 43.5], [-1.78, 43.37], [-0.73, 42.85], [0.7, 42.8],
  [1.45, 42.45], [1.75, 42.5], [2.0, 42.35], [3.17, 42.43], [3.03, 42.7],
  [3.2, 43.1], [3.7, 43.4], [4.2, 43.5], [4.8, 43.35], [5.37, 43.3],
  [5.93, 43.1], [6.65, 43.2], [7.0, 43.55], [7.27, 43.7], [7.5, 43.78],
  [6.9, 44.2], [6.75, 44.5], [7.05, 44.85], [6.75, 45.1], [7.1, 45.5],
  [6.85, 45.8], [6.1, 46.2], [6.45, 46.45], [7.0, 47.0], [7.6, 47.6],
  [7.6, 48.0], [8.2, 48.95], [7.0, 49.15], [6.4, 49.5], [5.8, 49.55],
  [4.85, 50.15], [4.2, 49.95], [3.6, 50.4], [3.1, 50.78], [2.6, 50.85],
];
const MARSEILLE: [number, number] = [5.37, 43.3];
const MAP_K = 66;
const project = ([lon, lat]: [number, number]) => ({
  x: 100 + (lon + 5) * Math.cos((46.5 * Math.PI) / 180) * MAP_K,
  y: 24 + (51.1 - lat) * MAP_K,
});
const OUTLINE =
  FRANCE.map((p, i) => {
    const { x, y } = project(p);
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ") + " Z";
const DOT = project(MARSEILLE);

type P = { x: number; y: number };
type Cubic = [P, P, P, P];
const mix = (a: P, b: P, k: number): P => ({
  x: a.x + (b.x - a.x) * k,
  y: a.y + (b.y - a.y) * k,
});
const bezierAt = ([a, b, c, d]: Cubic, k: number): P => {
  const ab = mix(a, b, k), bc = mix(b, c, k), cd = mix(c, d, k);
  return mix(mix(ab, bc, k), mix(bc, cd, k), k);
};
const bezierAngle = (c: Cubic, k: number): number => {
  const a = bezierAt(c, Math.max(0, k - 0.01));
  const b = bezierAt(c, Math.min(1, k + 0.01));
  return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
};
/** First part [0..k] of a cubic as an SVG path (de Casteljau). */
const bezierHead = ([a, b, c, d]: Cubic, k: number): string => {
  const ab = mix(a, b, k), bc = mix(b, c, k), cd = mix(c, d, k);
  const abc = mix(ab, bc, k), bcd = mix(bc, cd, k);
  const m = mix(abc, bcd, k);
  return `M${a.x} ${a.y} C${ab.x} ${ab.y} ${abc.x} ${abc.y} ${m.x} ${m.y}`;
};

const NANTES = project([-1.55, 47.22]);
const LYON = project([4.84, 45.76]);
const PLANE_PATH: Cubic = [
  NANTES,
  { x: NANTES.x + 50, y: NANTES.y - 130 },
  { x: DOT.x - 60, y: DOT.y - 290 },
  DOT,
];
// Roughly follows the Rhône valley, then bends east into Marseille.
const TRAIN_PATH: Cubic = [
  LYON,
  { x: LYON.x - 30, y: LYON.y + 70 },
  { x: DOT.x - 40, y: DOT.y - 50 },
  DOT,
];
const PLANE_FLIGHT = { start: 150, dur: 80 };
const TRAIN_FLIGHT = { start: 170, dur: 150 };
const CITY_DOT = { r: 7 };

const travel = (frame: number, f: { start: number; dur: number }) => {
  const k = lerp(frame, f.start, f.start + f.dur, 0, 1, easeInOut);
  const visible =
    lerp(frame, f.start, f.start + 8, 0, 1) *
    lerp(frame, f.start + f.dur, f.start + f.dur + 12, 1, 0);
  return { k, visible };
};

const Clock: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width="64" height="64" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="28" fill="none" stroke={colors.cyan} strokeWidth="3" />
    <line
      x1="32"
      y1="32"
      x2="32"
      y2="14"
      stroke={colors.white}
      strokeWidth="3"
      strokeLinecap="round"
      transform={`rotate(${frame * 1.2} 32 32)`}
    />
    <line
      x1="32"
      y1="32"
      x2="44"
      y2="32"
      stroke={colors.cyan}
      strokeWidth="3"
      strokeLinecap="round"
      transform={`rotate(${frame * 0.1} 32 32)`}
    />
    <circle cx="32" cy="32" r="3" fill={colors.white} />
  </svg>
);

export const S2TinyTeam: React.FC = () => {
  const frame = useCurrentFrame();
  const mapP = prog(frame, 30, 40);
  const coastP = lerp(frame, 40, 130, 0, 1);
  const dotP = prog(frame, 120, 20);
  const labelP = prog(frame, 140, 24);
  const clockP = prog(frame, 150, 24);
  const ring = (offset: number) => {
    const t = (((frame - offset) % 70) + 70) % 70;
    return { r: 10 + t * 0.6, o: (1 - t / 70) * 0.6 };
  };
  const rings = [ring(0), ring(35)];
  const cityP = prog(frame, 100, 24);
  const plane = travel(frame, PLANE_FLIGHT);
  const train = travel(frame, TRAIN_FLIGHT);
  const planePos = bezierAt(PLANE_PATH, plane.k);
  const trainPos = bezierAt(TRAIN_PATH, train.k);
  const logoP = prog(frame, 24, 26);
  // Arrival pulses: one stronger pulse per vehicle reaching Marseille.
  const arrivals = [
    PLANE_FLIGHT.start + PLANE_FLIGHT.dur,
    TRAIN_FLIGHT.start + TRAIN_FLIGHT.dur,
  ].map((a) => lerp(frame, a, a + 32, 0, 1, (x) => x));
  const arrivalRings = arrivals.filter((a) => a > 0 && a < 1);
  const dotScale =
    1 + arrivals.reduce((s, a) => s + (a > 0 && a < 1 ? Math.sin(a * Math.PI) * 0.6 : 0), 0);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: spacing.margin, top: 110 }}>
        <Title delay={6} size={92} weight={700}>
          Tiny team. Big impact.
        </Title>
      </div>

      <div
        style={{
          position: "absolute",
          left: spacing.margin + 6,
          top: 268,
          opacity: logoP,
          transform: `translateY(${(1 - logoP) * 20}px)`,
        }}
      >
        <TalanLogo width={260} />
      </div>
      <div style={{ position: "absolute", left: spacing.margin, top: 350 }}>
        <Counter to={8} label="FTE" start={30} duration={70} size={300} />
      </div>

      <div
        style={{
          position: "absolute",
          left: spacing.margin,
          top: 800,
          display: "flex",
          alignItems: "center",
          gap: 22,
          opacity: clockP,
          transform: `translateY(${(1 - clockP) * 16}px)`,
        }}
      >
        <Clock frame={frame} />
        <span
          style={{
            fontFamily: fonts.sans,
            fontSize: 40,
            fontWeight: 500,
            color: colors.lightGrey,
          }}
        >
          Same time zone · CET
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 1000,
          top: 250,
          width: 800,
          height: 680,
          opacity: mapP,
          transform: `translateX(${(1 - mapP) * 40}px)`,
          borderRadius: 24,
          border: "2px solid rgba(91,107,127,0.45)",
          background: "linear-gradient(160deg,rgba(9,16,69,0.7),rgba(12,15,39,0.4))",
          overflow: "hidden",
        }}
      >
        <svg width="800" height="680" viewBox="0 0 800 680">
          <defs>
            <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="rgba(232,241,245,0.12)" />
            </pattern>
          </defs>
          <rect width="800" height="680" fill="url(#dots)" />
          <path d={OUTLINE} fill={`rgba(232,241,245,${0.06 * coastP})`} />
          <path
            d={OUTLINE}
            fill="none"
            stroke={colors.lightGrey}
            strokeWidth="3"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - coastP}
          />
          {[
            { c: NANTES, label: "Nantes", dx: 14, dy: 40 },
            { c: LYON, label: "Lyon", dx: 16, dy: -12 },
          ].map((city) => (
            <g key={city.label} opacity={cityP}>
              <circle
                cx={city.c.x}
                cy={city.c.y}
                r={CITY_DOT.r}
                fill={colors.grey}
                stroke={colors.lightGrey}
                strokeWidth="1.5"
              />
              <text
                x={city.c.x + city.dx}
                y={city.c.y + city.dy}
                fill={colors.lightGrey}
                fontFamily={fonts.sans}
                fontSize="26"
                fontWeight="500"
              >
                {city.label}
              </text>
            </g>
          ))}
          {[
            { path: PLANE_PATH, k: plane.k },
            { path: TRAIN_PATH, k: train.k },
          ].map(({ path, k }, i) =>
            k > 0 ? (
              <path
                key={i}
                d={bezierHead(path, k)}
                fill="none"
                stroke={colors.cyan}
                strokeWidth="3"
                strokeDasharray="9 10"
                strokeLinecap="round"
                opacity={0.9}
              />
            ) : null,
          )}
          <line
            x1={DOT.x}
            y1={DOT.y}
            x2={DOT.x}
            y2={DOT.y + 70 * labelP}
            stroke={colors.cyan}
            strokeWidth="2"
          />
          {rings.map((r, i) => (
            <circle
              key={i}
              cx={DOT.x}
              cy={DOT.y}
              r={r.r * dotP}
              fill="none"
              stroke={colors.cyan}
              strokeWidth="2"
              opacity={r.o * dotP}
            />
          ))}
          {arrivalRings.map((a, i) => (
            <circle
              key={`a${i}`}
              cx={DOT.x}
              cy={DOT.y}
              r={12 + a * 62}
              fill="none"
              stroke={colors.cyan}
              strokeWidth="3.5"
              opacity={(1 - a) * 0.9}
            />
          ))}
          <circle cx={DOT.x} cy={DOT.y} r={9 * dotP * dotScale} fill={colors.cyan} />
        </svg>
        {[
          { pos: planePos, angle: bezierAngle(PLANE_PATH, plane.k), v: plane.visible, el: <Plane size={76} />, w: 76, h: 76 },
          { pos: trainPos, angle: bezierAngle(TRAIN_PATH, train.k), v: train.visible, el: <Train size={120} />, w: 120, h: 26 },
        ].map((veh, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: veh.pos.x - veh.w / 2,
              top: veh.pos.y - veh.h / 2,
              opacity: veh.v,
              transform: `rotate(${veh.angle}deg)`,
              filter: "drop-shadow(0 0 8px rgba(0,174,255,0.6))",
            }}
          >
            {veh.el}
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: DOT.x - 220,
            top: DOT.y + 80,
            width: 440,
            textAlign: "center",
            fontFamily: fonts.sans,
            fontWeight: 600,
            fontSize: 30,
            color: colors.white,
            opacity: labelP,
            transform: `translateY(${(1 - labelP) * 12}px)`,
          }}
        >
          CMA CGM Tower, Marseille
        </div>
      </div>
    </AbsoluteFill>
  );
};
