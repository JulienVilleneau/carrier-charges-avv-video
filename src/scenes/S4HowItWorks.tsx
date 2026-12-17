import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AgentIcon } from "../components/AgentIcon";
import { CodeBlock, Gate } from "../components/Gate";
import { Pipeline } from "../components/Pipeline";
import { Title } from "../components/Title";
import { colors, fonts, lerp, prog, spacing } from "../theme";

const COL_W = 420;
const CX = [0, 1, 2, 3].map((i) => spacing.margin + COL_W / 2 + i * COL_W);
const CY = 660;
const STARTS = [30, 200, 370, 540];
const NAMES = [
  "Knowledge",
  "AI agents",
  "CMA CGM quality & security gates",
  "Agentic DevOps",
];
const CARDS = ["Rules", "Mockups", "Specs", "Legacy code"];

const StepLabel: React.FC<{ i: number }> = ({ i }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, STARTS[i], 26);
  return (
    <div
      style={{
        position: "absolute",
        left: CX[i] - COL_W / 2 + 10,
        top: 250,
        width: COL_W - 40,
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px)`,
      }}
    >
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 26,
          color: colors.cyan,
          letterSpacing: "0.2em",
          marginBottom: 8,
        }}
      >
        0{i + 1}
      </div>
      <div
        style={{
          fontFamily: fonts.sans,
          fontSize: 36,
          fontWeight: 600,
          lineHeight: 1.2,
          color: colors.white,
        }}
      >
        {NAMES[i]}
      </div>
    </div>
  );
};

const Knowledge: React.FC = () => {
  const frame = useCurrentFrame();
  const s = STARTS[0] + 10;
  const nodeP = prog(frame, s, 24);
  const t = (((frame - s) % 110) + 110) % 110;
  const hits = CARDS.map((_, i) => lerp(t, 50 + i * 6, 74 + i * 6, 0, 1));
  const absorbed = hits.reduce((a, b) => a + b, 0) / CARDS.length;
  const pulse = Math.sin((frame / 30) * Math.PI * 2 * 0.8) * 0.5 + 0.5;
  return (
    <>
      {CARDS.map((c, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x0 = CX[0] + (col ? 100 : -100);
        const y0 = CY - 215 + row * 76;
        const enter = frame >= s ? prog(t, i * 5, 18) : 0;
        const h = hits[i];
        const x = x0 + (CX[0] - x0) * h;
        const y = y0 + (CY - y0) * h;
        return (
          <div
            key={c}
            style={{
              position: "absolute",
              left: x - 95,
              top: y - 28,
              width: 190,
              height: 56,
              boxSizing: "border-box",
              borderRadius: 12,
              border: `2px solid ${colors.lightGrey}`,
              background: "rgba(232,241,245,0.08)",
              color: colors.white,
              fontFamily: fonts.sans,
              fontSize: 26,
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: enter * (1 - h),
              transform: `scale(${1 - h * 0.6})`,
            }}
          >
            {c}
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: CX[0] - 50,
          top: CY - 50,
          width: 100,
          height: 100,
          borderRadius: 100,
          background: `radial-gradient(circle,${colors.cyanBright},${colors.cyan})`,
          boxShadow: `0 0 ${24 + absorbed * 30 + pulse * 14}px rgba(0,174,255,${0.45 + absorbed * 0.3})`,
          opacity: nodeP,
          transform: `scale(${nodeP * (1 + absorbed * 0.06)})`,
        }}
      />
    </>
  );
};

const Agents: React.FC = () => {
  const frame = useCurrentFrame();
  const s = STARTS[1] + 10;
  return (
    <div
      style={{
        position: "absolute",
        left: CX[1] - 190,
        top: CY - 76,
        width: 380,
        display: "grid",
        gridTemplateColumns: "repeat(5, 64px)",
        gap: 16,
      }}
    >
      {Array.from({ length: 10 }).map((_, i) => {
        const appear = prog(frame, s + i * 3, 16);
        const order = [3, 7, 1, 9, 5, 0, 8, 2, 6, 4][i];
        const on = lerp(frame, s + 24 + order * 6, s + 36 + order * 6, 0, 1);
        const breathe =
          on * (0.7 + 0.3 * Math.sin((frame / 30) * Math.PI * 2 * 0.6 + i));
        return (
          <div
            key={i}
            style={{
              opacity: appear,
              transform: `scale(${0.7 + appear * 0.3})`,
            }}
          >
            <AgentIcon glow={breathe} />
          </div>
        );
      })}
    </div>
  );
};

const GateStep: React.FC = () => {
  const frame = useCurrentFrame();
  const s = STARTS[2] + 10;
  const gateP = prog(frame, s, 28);
  const capP = prog(frame, s + 40, 24);
  const BLOCKS = 3;
  const PERIOD = 100;
  const items = Array.from({ length: BLOCKS }).map((_, i) => {
    const u = (((frame - s - 30 - (i * PERIOD) / BLOCKS) % PERIOD) + PERIOD) % PERIOD / PERIOD;
    const started = frame - s - 30 - (i * PERIOD) / BLOCKS >= 0;
    return { u, started };
  });
  const pulse = Math.max(
    ...items.map((it) => (it.started ? Math.max(0, 1 - Math.abs(it.u - 0.5) * 6) : 0)),
  );
  return (
    <>
      {items.map((it, i) => {
        const x = CX[2] - 195 + 390 * it.u;
        const passed = it.u > 0.5;
        const edge = Math.min(1, it.u * 8, (1 - it.u) * 8);
        const visibleCross = Math.abs(it.u - 0.5) < 0.1 ? 0.35 : 1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 32,
              top: CY - 24,
              opacity: it.started ? edge * visibleCross : 0,
              zIndex: 2,
            }}
          >
            <CodeBlock
              color={passed ? colors.cyan : colors.lightGrey}
              fill={passed ? 0.2 : 0.08}
            />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: CX[2] - 100,
          top: CY - 140,
          opacity: gateP,
          transform: `translateY(${(1 - gateP) * 24}px)`,
          zIndex: 1,
        }}
      >
        <Gate pulse={pulse} />
      </div>
      <div
        style={{
          position: "absolute",
          left: CX[2] - 250,
          width: 500,
          top: CY + 170,
          textAlign: "center",
          fontFamily: fonts.sans,
          fontSize: 28,
          fontWeight: 500,
          color: colors.lightGrey,
          opacity: capP,
          transform: `translateY(${(1 - capP) * 12}px)`,
        }}
      >
        Your controls. Your compliance.
      </div>
    </>
  );
};

export const S4HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const lineTotal = CX[3] - CX[0];
  const grown = [1, 2, 3].reduce(
    (acc, i) => acc + COL_W * prog(frame, STARTS[i] - 8, 40),
    0,
  );
  const drawn = Math.min(grown, lineTotal);
  const trackP = prog(frame, 20, 30);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: spacing.margin, top: 100 }}>
        <Title delay={4} size={84} weight={700}>
          How it works
        </Title>
      </div>

      <div
        style={{
          position: "absolute",
          left: CX[0],
          top: CY - 1.5,
          width: lineTotal,
          height: 3,
          borderTop: "3px dashed rgba(91,107,127,0.5)",
          opacity: trackP,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: CX[0],
          top: CY - 2,
          width: drawn,
          height: 4,
          background: `linear-gradient(90deg,${colors.cyan},${colors.cyanBright})`,
          boxShadow: "0 0 14px rgba(0,174,255,0.6)",
        }}
      />
      {Array.from({ length: 12 }).map((_, k) => {
        const x = (((frame * 3.2 + k * (lineTotal / 12)) % lineTotal) + lineTotal) % lineTotal;
        if (x > drawn) return null;
        const fadeEnd = Math.min(1, (drawn - x) / 30, x / 30);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: CX[0] + x - 6,
              top: CY - 6,
              width: 12,
              height: 12,
              borderRadius: 12,
              background: colors.white,
              boxShadow: `0 0 12px ${colors.cyanBright}`,
              opacity: 0.9 * fadeEnd,
            }}
          />
        );
      })}

      {[0, 1, 2, 3].map((i) => (
        <StepLabel key={i} i={i} />
      ))}
      <Knowledge />
      <Agents />
      <GateStep />
      <div
        style={{
          position: "absolute",
          left: CX[3] - 180,
          top: CY - 20,
          width: 360,
        }}
      >
        <Pipeline start={STARTS[3] + 14} />
      </div>
    </AbsoluteFill>
  );
};
