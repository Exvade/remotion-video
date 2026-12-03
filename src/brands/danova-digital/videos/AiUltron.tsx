// ============================================================
// Video: "AI: Jarvis atau Ultron?" — konten sharing (bukan jualan) Danova Digital
// Reels/TikTok/Shorts 9:16, 1080x1920 @30fps. Satu narator (VO edge-tts), SFX, musik latar pelan.
//
// Alur: hook (dulu pengen Jarvis, sekarang ada) -> Jarvis/Friday/Edith -> apa yang bisa AI sekarang
// -> peran tiap AI (ChatGPT, Claude, Gemini, DeepSeek, Grok, Copilot, Perplexity) -> Ultron
// -> "gimana kalau AI kita jadi Ultron?" -> cara AI berpikir (3 fakta + bahaya nyata)
// -> verdict (tergantung kita) -> ajak komentar & share.
// Timeline dari ai-ultron/vo.json (scripts/danova-digital/ai-ultron-vo.py).
// ============================================================

import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";
import { brandFile, sharedAudio } from "../../../shared/assets";
import { SceneHook, ScenePower, SceneRoster, SceneTony } from "./ai-ultron/scenes";
import { BEDS, SceneAsk, SceneCta, SceneThink, SceneUltron, SceneVerdict, sfxCues } from "./ai-ultron/scenes2";
import { Header, Watermark } from "./ai-ultron/marks";
import { Atmos, Lighting } from "./ai-ultron/atmos";
import { FLARE, Lens, LitDefs, SceneCtx, cameraFor, camTransform } from "./ai-ultron/cinema";
import { SCENES, SCENE_ORDER, SceneKey, T, TOTAL_FRAMES, VO, clamp } from "./ai-ultron/theme";
import { Captions, SafeAreaGuide } from "./ai-ultron/ui";

export const AI_ULTRON_FRAMES = TOTAL_FRAMES;

export const aiUltronSchema = z.object({ showSafeArea: z.boolean() });

const voFile = (id: string) => brandFile("danova-digital", `audio/ai-ultron/vo-${id}.mp3`);

const MUSIC_MAX = 0.1;
const MUSIC_UNDER_VO = 0.04;
const sfxFile = (n: string) => brandFile("danova-digital", `audio/ai-ultron/sfx/${n}`);
const BedAudio: React.FC<{ file: string; vol: number; dur: number }> = ({ file, vol, dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, 24, dur - 24, dur], [0, 1, 1, 0], clamp) * vol;
  return <Audio src={sfxFile(file)} volume={v} loop />;
};
const voiceLevel = (f: number) => Math.max(0, ...VO.map((v) => interpolate(f, [v.from - 8, v.from, v.from + v.frames, v.from + v.frames + 12], [0, 1, 1, 0], clamp)));
const musicVolume = (f: number) => interpolate(f, [0, 30, TOTAL_FRAMES - 70, TOTAL_FRAMES], [0, 1, 1, 0], clamp) * (MUSIC_MAX - (MUSIC_MAX - MUSIC_UNDER_VO) * voiceLevel(f));

const SCENE_EL: Record<SceneKey, React.FC> = {
  hook: SceneHook,
  tony: SceneTony,
  power: ScenePower,
  roster: SceneRoster,
  ultron: SceneUltron,
  ask: SceneAsk,
  think: SceneThink,
  verdict: SceneVerdict,
  cta: SceneCta,
};

/** Transisi antar scene: fade + sedikit zoom; saat masuk scene Ultron/Ask ada glitch merah. */
const Shell: React.FC<{ dur: number; k: SceneKey; children: React.ReactNode }> = ({ dur, k, children }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 12], [0, 1], clamp);
  const outP = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const o = Math.min(inP, outP);
  const glitch = k === "ultron" && f < 16 && f % 4 < 2 ? (f % 3 - 1) * 16 : 0;
  const cam = cameraFor(k, f, dur);
  return (
    <SceneCtx.Provider value={k}>
      <AbsoluteFill style={{ opacity: o }}>
        {/* latar: parallax 45% + depth of field (blur ringan) */}
        <AbsoluteFill style={{ transform: camTransform(cam, 0.45), filter: "blur(2.5px)" }}>
          <Atmos k={k} />
        </AbsoluteFill>
        <AbsoluteFill style={{ transform: `translateX(${glitch}px) ${camTransform(cam, 1)}` }}>
          {/* konten diperkecil 8% ke arah bawah supaya ada ruang header logo + alamat web di dalam safe area */}
          <div style={{ position: "absolute", inset: 0, transform: `scale(${0.92 * (1.04 - 0.04 * inP + (1 - outP) * 0.03)})`, transformOrigin: "50% 1250px" }}>{children}</div>
        </AbsoluteFill>
        <Lighting k={k} />
        <Lens k={k} f={f} cam={cam} flare={FLARE[k]} />
      </AbsoluteFill>
    </SceneCtx.Provider>
  );
};

const Flash: React.FC<{ at: number; color?: string; strength?: number }> = ({ at, color = "#fff", strength = 0.5 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 3, at + 14], [0, strength, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} /> : null;
};

export const AiUltron: React.FC<z.infer<typeof aiUltronSchema>> = ({ showSafeArea }) => {
  return (
    <AbsoluteFill style={{ background: T.void, overflow: "hidden" }}>
      <LitDefs />
      {SCENE_ORDER.map((k) => {
        const El = SCENE_EL[k];
        return (
          <Sequence key={k} from={SCENES[k].from} durationInFrames={SCENES[k].dur} name={k}>
            <Shell dur={SCENES[k].dur} k={k}>
              <El />
            </Shell>
          </Sequence>
        );
      })}
      <Flash at={SCENES.ultron.from + 2} color={T.red} strength={0.5} />
      <Flash at={SCENES.verdict.from} color={T.gold} strength={0.18} />

      {/* watermark logo: bottom-center, opacity 50% (aturan brand); CTA memakai logo penuh sendiri */}
      <Sequence durationInFrames={SCENES.cta.from} layout="none"><Watermark /></Sequence>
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
};
