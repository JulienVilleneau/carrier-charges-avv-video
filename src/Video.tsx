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
import { FPS, SCENES, TOTAL_FRAMES, audio, colors, easeInOut } from "./theme";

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

const AUDIO_EXTENSIONS = ["mp3", "m4a", "wav"];

/** First existing file among public/audio/<base>.{mp3,m4a,wav}, or null. */
const findAudio = (available: Set<string>, base: string): string | null => {
  for (const ext of AUDIO_EXTENSIONS) {
    const name = `audio/${base}.${ext}`;
    if (available.has(name)) return name;
  }
  return null;
};

export const Video: React.FC = () => {
  const available = new Set(getStaticFiles().map((f) => f.name));
  const voFiles = SCENES.map((_, i) => findAudio(available, `vo-s${i + 1}`));
  const musicFile = findAudio(available, "music");
  const { musicVolume: base, duckedVolume, duckRamp, voOffset } = audio;

  const musicVolume = (f: number) => {
    let ducked = 0;
    SCENES.forEach((s, i) => {
      if (!voFiles[i]) return;
      const a = s.from + voOffset;
      const b = a + Math.ceil(audio.voDurations[i] * FPS);
      ducked = Math.max(
        ducked,
        interpolate(f, [a - duckRamp, a, b, b + duckRamp], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeInOut,
        }),
      );
    });
    const fade = interpolate(
      f,
      [0, audio.musicFadeIn, TOTAL_FRAMES - audio.musicFadeOut, TOTAL_FRAMES],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return (base + (duckedVolume - base) * ducked) * fade;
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
              {voFiles[i] ? (
                <Sequence from={audio.voOffset}>
                  <Audio src={staticFile(voFiles[i])} />
                </Sequence>
              ) : null}
            </Series.Sequence>
          );
        })}
      </Series>
      {musicFile ? (
        <Sequence from={0} durationInFrames={TOTAL_FRAMES}>
          <Audio src={staticFile(musicFile)} volume={musicVolume} />
        </Sequence>
      ) : null}
      <Grain freezeAt={TOTAL_FRAMES - 45} />
    </AbsoluteFill>
  );
};
