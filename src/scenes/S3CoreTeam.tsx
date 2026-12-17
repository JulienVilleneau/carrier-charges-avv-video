import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Legend } from "../components/Legend";
import { TalanLogo } from "../components/Logo";
import { Title } from "../components/Title";
import { UserIcon } from "../components/UserIcon";
import { team } from "../data/team";
import { colors, easeInOut, fonts, lerp, prog, spacing } from "../theme";

const CX = 960;
const CY = 555;
const R = 205; // sphere radius
const GAP = 16;
const CMA_W = 470;
const STACK_GAP = 12;

type Item = {
  kind: "talan" | "cma";
  label: string;
  group?: boolean;
  onDemand?: boolean;
  height: number;
  width?: number;
  /** Unrotated anchor: inner edge (x, towards the sphere) and vertical centre. */
  base: { x: number; y: number };
  side: "L" | "R";
  order: number;
};

const ellipseOffset = (dy: number) =>
  262 * Math.sqrt(1 - Math.min(0.98, (dy / 440) ** 2));

const layoutColumn = (heights: number[], side: "L" | "R") => {
  const total = heights.reduce((a, b) => a + b, 0) + GAP * (heights.length - 1);
  let top = CY - total / 2;
  return heights.map((h) => {
    const y = top + h / 2;
    top += h + GAP;
    const off = ellipseOffset(y - CY);
    return { x: side === "L" ? CX - off : CX + off, y };
  });
};

const talanLabels = [
  `${team.leads.talan.name} —\n${team.leads.talan.role}`,
  ...team.business.talan.map((m) => m.role),
  ...team.tech.talan.map((m) => m.role),
];
const talanOnDemand = [
  false,
  ...team.business.talan.map((m) => !!m.onDemand),
  ...team.tech.talan.map((m) => !!m.onDemand),
];
const cmaLabels = [
  team.leads.cma.name,
  ...team.business.cma,
  ...team.tech.cma,
];

const talanH = talanLabels.map((_, i) => (i === 0 ? 84 : 56));
const cmaH = cmaLabels.map((_, i) => (i === 0 ? 56 : 84));
const talanPos = layoutColumn(talanH, "L");
const cmaPos = layoutColumn(cmaH, "R");

const ITEMS: Item[] = [
  ...talanLabels.map(
    (label, i): Item => ({
      kind: "talan",
      label,
      onDemand: talanOnDemand[i],
      height: talanH[i],
      base: talanPos[i],
      side: "L",
      order: i,
    }),
  ),
  ...cmaLabels.map(
    (label, i): Item => ({
      kind: "cma",
      label,
      group: i > 0,
      height: cmaH[i],
      width: i === 0 ? 330 : CMA_W,
      base: cmaPos[i],
      side: "R",
      order: i,
    }),
  ),
];

// Vertical stack the CMA CGM profiles slide in on, right-aligned on the safe margin.
const stackTotal =
  cmaH.reduce((a, b) => a + b, 0) + STACK_GAP * (cmaH.length - 1);
const stackY: number[] = [];
{
  let top = CY - stackTotal / 2;
  cmaH.forEach((h) => {
    stackY.push(top + h / 2);
    top += h + STACK_GAP;
  });
}

const STARS = Array.from({ length: 70 }, (_, i) => {
  const a = Math.sin(i * 127.1) * 43758.5453;
  const b = Math.sin(i * 311.7) * 12345.678;
  return {
    x: (a - Math.floor(a)) * 1920,
    y: (b - Math.floor(b)) * 1080,
    r: 1 + ((i * 7) % 3) * 0.6,
    ph: i,
  };
});

type P = { x: number; y: number };
const rotate = (p: P, deg: number): P => {
  const a = (deg * Math.PI) / 180;
  const dx = p.x - CX;
  const dy = p.y - CY;
  return {
    x: CX + dx * Math.cos(a) - dy * Math.sin(a),
    y: CY + dx * Math.sin(a) + dy * Math.cos(a),
  };
};
const quad = (a: P, c: P, b: P, k: number): P => ({
  x: (1 - k) ** 2 * a.x + 2 * (1 - k) * k * c.x + k ** 2 * b.x,
  y: (1 - k) ** 2 * a.y + 2 * (1 - k) * k * c.y + k ** 2 * b.y,
});

const START_TALAN = 60;
const STACK_IN = 220;
const DETACH = 262;
const FLIGHT = 42;

const Pill: React.FC<{ item: Item; style: React.CSSProperties }> = ({
  item,
  style,
}) => {
  const lines = item.label.split("\n");
  return (
    <div
      style={{
        position: "absolute",
        boxSizing: "border-box",
        height: item.height,
        width: item.width,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "0 22px 0 14px",
        borderRadius: item.height / 2,
        background: "rgba(12,15,39,0.85)",
        border: "1px solid rgba(255,255,255,0.15)",
        color: colors.white,
        fontFamily: fonts.mono,
        fontSize: 26,
        lineHeight: 1.25,
        whiteSpace: item.kind === "talan" ? "nowrap" : "normal",
        ...style,
      }}
    >
      <UserIcon
        size={40}
        kind={item.kind}
        variant={item.group ? "group" : "solo"}
        dashed={item.onDemand}
      />
      <span style={{ textWrap: "balance" } as React.CSSProperties}>
        {lines.map((l, i) => (
          <React.Fragment key={i}>
            {i > 0 ? <br /> : null}
            {l}
          </React.Fragment>
        ))}
      </span>
      {item.onDemand ? (
        <span
          style={{
            fontSize: 20,
            letterSpacing: "0.06em",
            color: colors.lightGrey,
            border: `1.5px solid ${colors.grey}`,
            borderRadius: 20,
            padding: "2px 12px",
          }}
        >
          on demand
        </span>
      ) : null}
    </div>
  );
};

export const S3CoreTeam: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = lerp(frame, START_TALAN, 600, -3, 3, (t) => t);
  const sphereP = prog(frame, 0, 40);
  const ringP = prog(frame, 10, 40);
  const pulse = frame > 360 ? Math.sin(((frame - 360) / 30) * Math.PI * 0.8) : 0;
  const swapOut = lerp(frame, 220, 270, 0, 1);
  const swapIn = lerp(frame, 240, 300, 0, 1);

  const lines: React.ReactNode[] = [];
  const pills: React.ReactNode[] = [];

  ITEMS.forEach((it, idx) => {
    const slot = rotate(it.base, rot);
    const dx = slot.x - CX;
    const dy = slot.y - CY;
    const len = Math.hypot(dx, dy);
    const S: P = { x: CX + (dx / len) * (R - 4), y: CY + (dy / len) * (R - 4) };
    const isTalan = it.kind === "talan";
    const tone = isTalan ? colors.cyan : colors.lightGrey;

    let lineP: number;
    let pillStyle: React.CSSProperties;
    if (isTalan) {
      const start = START_TALAN + it.order * 8;
      lineP = prog(frame, start - 6, 20);
      const p = prog(frame, start + 4, 20);
      const slide = (1 - p) * 40;
      pillStyle = {
        right: 1920 - slot.x - slide,
        top: slot.y - it.height / 2,
        opacity: p,
      };
    } else {
      const w = it.width ?? CMA_W;
      const enter = prog(frame, STACK_IN + it.order * 4, 24);
      const d0 = DETACH + it.order * 8;
      const k = lerp(frame, d0, d0 + FLIGHT, 0, 1, easeInOut);
      const from: P = { x: 1800 - w + (1 - enter) * 140, y: stackY[it.order] };
      const to: P = { x: slot.x, y: slot.y };
      const ctrl: P = {
        x: (from.x + to.x) / 2,
        y: from.y + (to.y - from.y) * 0.15 - 70,
      };
      const pos = k <= 0 ? from : quad(from, ctrl, to, k);
      lineP = prog(frame, d0 + FLIGHT - 4, 18);
      pillStyle = {
        left: pos.x,
        top: pos.y - it.height / 2,
        opacity: enter,
      };
    }

    const end: P = {
      x: S.x + (slot.x - S.x) * lineP,
      y: S.y + (slot.y - S.y) * lineP,
    };
    if (lineP > 0.001) {
      const u = (frame * 0.008 + idx * 0.137) % 1;
      lines.push(
        <g key={`l${idx}`}>
          <line
            x1={S.x}
            y1={S.y}
            x2={end.x}
            y2={end.y}
            stroke={tone}
            strokeOpacity={0.35}
            strokeWidth={1.5}
          />
          {lineP > 0.98 ? (
            <>
              <circle cx={slot.x} cy={slot.y} r={6} fill={tone} opacity={0.9} />
              <circle cx={slot.x} cy={slot.y} r={12} fill={tone} opacity={0.2} />
              <circle
                cx={S.x + (slot.x - S.x) * u}
                cy={S.y + (slot.y - S.y) * u}
                r={3.5}
                fill={tone}
                opacity={0.9}
              />
            </>
          ) : null}
        </g>,
      );
    }
    pills.push(<Pill key={`p${idx}`} item={it} style={pillStyle} />);
  });

  return (
    <AbsoluteFill>
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={colors.lightGrey}
            opacity={0.12 + 0.25 * (0.5 + 0.5 * Math.sin((frame / 30) * 0.8 + s.ph))}
          />
        ))}
        <g opacity={ringP}>
          <circle
            cx={CX}
            cy={CY}
            r={232}
            fill="none"
            stroke={colors.cyan}
            strokeOpacity={0.5}
            strokeWidth={1.5}
            strokeDasharray="5 12"
            transform={`rotate(${frame * 0.18} ${CX} ${CY})`}
          />
          <circle
            cx={CX}
            cy={CY}
            r={254}
            fill="none"
            stroke={colors.cyanBright}
            strokeOpacity={0.55}
            strokeWidth={3}
            strokeDasharray="190 70 90 70"
            transform={`rotate(${-frame * 0.3} ${CX} ${CY})`}
          />
          <circle
            cx={CX}
            cy={CY}
            r={292}
            fill="none"
            stroke={colors.lightGrey}
            strokeOpacity={0.1}
            strokeWidth={1}
          />
        </g>
        {lines}
      </svg>

      <div
        style={{
          position: "absolute",
          left: CX - R,
          top: CY - R,
          width: R * 2,
          height: R * 2,
          borderRadius: R,
          background:
            "radial-gradient(circle at 40% 35%, #1F5FA8 0%, #14397a 45%, #091045 100%)",
          boxShadow: `0 0 ${90 + pulse * 25}px rgba(0,174,255,${0.32 + pulse * 0.1}), inset 0 0 60px rgba(0,174,255,0.18)`,
          transform: `scale(${sphereP * (1 + pulse * 0.012)})`,
          opacity: sphereP,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            opacity: 1 - swapOut,
            filter: `blur(${swapOut * 10}px)`,
          }}
        >
          <TalanLogo width={110} />
          <div style={{ height: 8 }} />
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 44, color: colors.white, lineHeight: 1.1 }}>
            Agentic
          </div>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 40, color: colors.cyan, lineHeight: 1.1 }}>
            Delivery Factory
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            opacity: swapIn,
            filter: `blur(${(1 - swapIn) * 10}px)`,
          }}
        >
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 42, color: colors.white, lineHeight: 1.1 }}>
            Carrier Charges
          </div>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 56, color: colors.cyan, lineHeight: 1.1 }}>
            Team
          </div>
        </div>
      </div>

      {pills}

      <div style={{ position: "absolute", left: spacing.margin, top: spacing.margin }}>
        <Title mono delay={0} size={26} weight={500} color={colors.cyan}>
          CORE TEAM
        </Title>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 60,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Legend delay={150} />
      </div>
    </AbsoluteFill>
  );
};
