import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Legend } from "../components/Legend";
import { Pill } from "../components/Pill";
import { Title } from "../components/Title";
import { team, type Member } from "../data/team";
import { colors, fonts, lerp, prog, spacing } from "../theme";

const STAGGER = 6;
const LIST_START = 80;
const BLOCK_W = 810;

type Row = {
  kind: "talan" | "cma";
  label: string;
  /** Appearance order: Talan / CMA CGM alternate (T0, C0, T1, C1, ...). */
  rank: number;
  onDemand?: boolean;
  tight?: boolean;
};

const t = (m: Member, i: number, tight = false): Row => ({
  kind: "talan",
  label: m.role,
  rank: i * 2,
  onDemand: m.onDemand,
  tight,
});
const c = (name: string, i: number): Row => ({
  kind: "cma",
  label: name,
  rank: i * 2 + 1,
});

const businessRows = (): Row[] => {
  const { talan, cma } = team.business;
  // Product Owner and Proxy PO & QA stay adjacent and visually grouped.
  return [
    t(talan[0], 0),
    t(talan[1], 1, true),
    c(cma[0], 0),
    t(talan[2], 2),
    c(cma[1], 1),
    c(cma[2], 2),
    t(talan[3], 3),
  ];
};

const techRows = (): Row[] => {
  const { talan, cma } = team.tech;
  return [
    t(talan[0], 0),
    c(cma[0], 0),
    t(talan[1], 1),
    c(cma[1], 1),
    t(talan[2], 2),
    t(talan[3], 3),
  ];
};

const Block: React.FC<{ title: string; rows: Row[] }> = ({ title, rows }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, 56, 24);
  return (
    <div style={{ width: BLOCK_W }}>
      <div
        style={{
          fontFamily: fonts.sans,
          fontSize: 38,
          fontWeight: 600,
          color: colors.white,
          opacity: p,
          transform: `translateY(${(1 - p) * 14}px)`,
          paddingBottom: 14,
          marginBottom: 20,
          position: "relative",
        }}
      >
        {title}
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            height: 2,
            width: `${p * 100}%`,
            background: `linear-gradient(90deg,${colors.cyan},rgba(28,184,215,0))`,
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map((r, i) => (
          <Pill
            key={i}
            variant={r.kind}
            label={r.label}
            group={r.kind === "cma"}
            dashed={r.onDemand}
            tag={r.onDemand ? "on demand" : undefined}
            delay={LIST_START + r.rank * STAGGER}
            style={r.tight ? { marginTop: -8 } : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export const S3CoreTeam: React.FC = () => {
  const frame = useCurrentFrame();
  const line = lerp(frame, 34, 60, 0, 1);
  const { leads } = team;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: spacing.margin, top: 130, right: spacing.margin }}>
        <Title mono delay={0} size={26} weight={500} color={colors.cyan}>
          CORE TEAM
        </Title>
        <div style={{ height: 10 }} />
        <Title delay={8} size={76} weight={700}>
          One core team
        </Title>

        <div style={{ display: "flex", alignItems: "center", marginTop: 30 }}>
          <Pill
            variant="talan"
            label={`${leads.talan.name} — ${leads.talan.role}`}
            delay={20}
            size={30}
            iconSize={60}
          />
          <div
            style={{
              flex: 1,
              margin: "0 28px",
              display: "flex",
              alignItems: "center",
              opacity: line,
            }}
          >
            <svg width="100%" height="24" viewBox="0 0 300 24" preserveAspectRatio="none">
              <line x1="22" y1="12" x2={22 + 256 * line} y2="12" stroke={colors.cyan} strokeWidth="3" />
              <path d="M22 12 L34 4 M22 12 L34 20" stroke={colors.cyan} strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M278 12 L266 4 M278 12 L266 20" stroke={colors.cyan} strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <Pill variant="cma" label={leads.cma.name} delay={30} size={30} iconSize={60} />
        </div>

        <div style={{ display: "flex", gap: 60, marginTop: 34 }}>
          <Block title="Business" rows={businessRows()} />
          <Block title="Tech" rows={techRows()} />
        </div>
      </div>

      <div style={{ position: "absolute", left: spacing.margin, bottom: 60 }}>
        <Legend delay={150} />
      </div>
    </AbsoluteFill>
  );
};
