// ============================================================
// Video: "Restoran Pak Joko" — fullstack website dijelaskan lewat cerita tanpa logika (Danova Digital)
// 9:16, 1080x1920 @30fps. VO edge-tts (narator + Pak Joko + AI), SFX, musik latar pelan.
// Shot list: fullstack-resto/film.tsx · set: sets.tsx · pemeran: cast.tsx · timeline: vo.json.
// Overlay: logo Danova kiri atas, alamat web kanan atas, subtitle.
// ============================================================

import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";
import { brandFile, sharedAudio } from "../../../shared/assets";
import { Reel } from "./fullstack-resto/film";
import { LensFinish } from "./ai-ultron/lens";
import { BEDS, sfxCues } from "./fullstack-resto/audio";
import { Header } from "./ai-ultron/marks";
import { SCENES, SCENE_ORDER, TOTAL_FRAMES, VO, clamp } from "./fullstack-resto/theme";
import { Captions, SafeAreaGuide } from "./fullstack-resto/ui";

export const FULLSTACK_RESTO_FRAMES = TOTAL_FRAMES;

export const fullstackRestoSchema = z.object({ showSafeArea: z.boolean() });

const voFile = (id: string) => brandFile("danova-digital", `audio/fullstack-resto/vo-${id}.mp3`);
const sfxFile = (n: string) => brandFile("danova-digital", `audio/ai-ultron/sfx/${n}`);

const MUSIC_MAX = 0.14;
const MUSIC_UNDER_VO = 0.04;
const BedAudio: React.FC<{ file: string; vol: number; dur: number }> = ({ file, vol, dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, 24, dur - 24, dur], [0, 1, 1, 0], clamp) * vol;
  return <Audio src={sfxFile(file)} volume={v} loop />;
};
const voiceLevel = (f: number) => Math.max(0, ...VO.map((v) => interpolate(f, [v.from - 8, v.from, v.from + v.frames, v.from + v.frames + 12], [0, 1, 1, 0], clamp)));
const musicVolume = (f: number) => interpolate(f, [0, 30, TOTAL_FRAMES - 70, TOTAL_FRAMES], [0, 1, 1, 0], clamp) * (MUSIC_MAX - (MUSIC_MAX - MUSIC_UNDER_VO) * voiceLevel(f));

export const FullstackResto: React.FC<z.infer<typeof fullstackRestoSchema>> = ({ showSafeArea }) => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Reel />
    <LensFinish />
    <Header />
    <Captions />
    {showSafeArea && <SafeAreaGuide />}

    {SCENE_ORDER.map((k) => (
      <Sequence key={`bed-${k}`} from={SCENES[k].from} durationInFrames={SCENES[k].dur} layout="none" name={`bed ${k}`}>
        <BedAudio file={BEDS[k][0]} vol={BEDS[k][1]} dur={SCENES[k].dur} />
      </Sequence>
    ))}
    <Audio src={sharedAudio("music.mp3")} volume={musicVolume} loop name="Musik latar" />
    {VO.map((v) => (
      <Sequence key={v.id} from={v.from} durationInFrames={v.frames + 6} layout="none" name={`VO ${v.id}`}>
        <Audio src={voFile(v.id)} volume={1} />
      </Sequence>
    ))}
    {sfxCues().map(([f, src, vol], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(f))} durationInFrames={60} layout="none" name={`sfx ${src}`}>
        <Audio src={sfxFile(src)} volume={vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
