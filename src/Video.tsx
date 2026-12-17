import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Series,
  getStaticFiles,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Grain } from "./components/Grain";
import { S1Hook } from "./scenes/S1Hook";
import { S2TinyTeam } from "./scenes/S2TinyTeam";
import { S3CoreTeam } from "./scenes/S3CoreTeam";
import { S4HowItWorks } from "./scenes/S4HowItWorks";
import { S5Finish } from "./scenes/S5Finish";
import { SCENES, TOTAL_FRAMES, colors } from "./theme";

const COMPONENTS = [S1Hook, S2TinyTeam, S3CoreTeam, S4HowItWorks, S5Finish];

const SceneFade: React.FC<{ fadeOut: boolean; children: React.ReactNode }> = ({
  fadeOut,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [0, 10, durationInFrames - 10, durationInFrames],
    [0, 1, 1, fadeOut ? 0 : 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const MUSIC_VOLUME = 0.18;
const DUCKED_VOLUME = 0.1;
const VO_OFFSET = 10;

export const Video: React.FC = () => {
  const available = new Set(getStaticFiles().map((f) => f.name));
  const has = (name: string) => available.has(name);
  const voIdx = SCENES.map((_, i) => has(`audio/vo-s${i + 1}.mp3`));

  const musicVolume = (f: number) => {
    let ducked = 0;
    SCENES.forEach((s, i) => {
      if (!voIdx[i]) return;
      const a = s.from + VO_OFFSET;
      const b = s.from + s.duration;
      ducked = Math.max(
        ducked,
        interpolate(f, [a - 10, a, b - 10, b], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      );
    });
    return MUSIC_VOLUME + (DUCKED_VOLUME - MUSIC_VOLUME) * ducked;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: colors.night }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(9,16,69,0.95) 0%, rgba(12,15,39,0) 65%)",
        }}
      />
      <Series>
        {SCENES.map((s, i) => {
          const Scene = COMPONENTS[i];
          return (
            <Series.Sequence key={s.id} durationInFrames={s.duration}>
              <SceneFade fadeOut={i < SCENES.length - 1}>
                <Scene />
              </SceneFade>
              {voIdx[i] ? (
                <Sequence from={VO_OFFSET}>
                  <Audio src={staticFile(`audio/vo-s${i + 1}.mp3`)} />
                </Sequence>
              ) : null}
            </Series.Sequence>
          );
        })}
      </Series>
      {has("audio/music.mp3") ? (
        <Audio src={staticFile("audio/music.mp3")} loop volume={musicVolume} />
      ) : null}
      <Grain freezeAt={TOTAL_FRAMES - 45} />
    </AbsoluteFill>
  );
};
