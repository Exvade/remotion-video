// ============================================================
// Video: "Story Bila — jualan nggak ikut hilang 24 jam" — studi kasus Danova Digital
// Reels/TikTok/Shorts 9:16, 1080x1920 @30fps. VO dialog Bila <-> Danova, SFX, musik latar pelan.
//
// Cerita: Bila jualan akun premium lewat story WA/IG + poster Canva (hook) -> story cuma
// hidup 24 jam (expire) -> upload lagi tiap hari, kayak papan yang dihapus tiap malam (loop)
// -> curhat ke Danova, simbol D menjawab (meet) -> website simpel: katalog, detail, ke WhatsApp
// (plan) -> besoknya live, order masuk WA (live) -> penjualan naik tiap bulan (growth) -> CTA.
//
// Gaya: selang-seling scene ilustrasi penuh (Bila berhijab di kamarnya: hook, loop, live)
// dan scene latar solid (expire, meet, plan, growth, cta). Kamera virtual (dolly, whip pan,
// rack focus, shake) di story-bilaastore/camera.tsx.
// Semua teks penting di dalam SAFE (theme.ts); props showSafeArea menampilkan panduannya.
// Timeline dari story-bilaastore/vo.json, hasil scripts/danova-digital/story-bilaastore-vo.py.
// ============================================================

import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate } from "remotion";
import { z } from "zod";
import { brandFile, sharedAudio } from "../../../shared/assets";
import { Flash, Shell, Trans } from "./story-bilaastore/camera";
import { IMPACT } from "./story-bilaastore/scenes";
import { SceneCta, SceneExpire, SceneGrowth, SceneHook, SceneLive, SceneLoop, SceneMeet, ScenePlan, sfxCues } from "./story-bilaastore/scenes";
import { SCENES, SCENE_ORDER, SceneKey, T, TOTAL_FRAMES, VO, clamp } from "./story-bilaastore/theme";
import { Captions, SafeAreaGuide } from "./story-bilaastore/ui";

export const STORY_BILAASTORE_FRAMES = TOTAL_FRAMES;

export const storyBilaaStoreSchema = z.object({
  showSafeArea: z.boolean(),
});

const voFile = (id: string) => brandFile("danova-digital", `audio/story-bilaastore/vo-${id}.mp3`);

// Musik latar: pelan (maks 12%), turun ke 5% saat ada VO, fade-in/out.
const MUSIC_MAX = 0.12;
const MUSIC_UNDER_VO = 0.05;
const voiceLevel = (f: number) =>
  Math.max(0, ...VO.map((v) => interpolate(f, [v.from - 8, v.from, v.from + v.frames, v.from + v.frames + 12], [0, 1, 1, 0], clamp)));
const musicVolume = (f: number) =>
  interpolate(f, [0, 30, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, 1, 1, 0], clamp) * (MUSIC_MAX - (MUSIC_MAX - MUSIC_UNDER_VO) * voiceLevel(f));

const SCENE_EL: Record<SceneKey, React.FC> = {
  hook: SceneHook,
  expire: SceneExpire,
  loop: SceneLoop,
  meet: SceneMeet,
  plan: ScenePlan,
  live: SceneLive,
  growth: SceneGrowth,
  cta: SceneCta,
};

// transisi masuk / keluar tiap scene (pasangan yang bersambung dibuat sama)
const TRANS: Record<SceneKey, [Trans, Trans]> = {
  hook: ["fade", "zoom"],
  expire: ["zoom", "whip"],
  loop: ["whip", "whipUp"],
  meet: ["whipUp", "zoom"],
  plan: ["zoom", "whip"],
  live: ["whip", "drop"],
  growth: ["drop", "whipUp"],
  cta: ["iris", "fade"],
};

export const StoryBilaaStore: React.FC<z.infer<typeof storyBilaaStoreSchema>> = ({ showSafeArea }) => {
  return (
    <AbsoluteFill style={{ background: T.cream, overflow: "hidden" }}>
      {SCENE_ORDER.map((k) => {
        const El = SCENE_EL[k];
        const [a, b] = TRANS[k];
        return (
          <Sequence key={k} from={SCENES[k].from} durationInFrames={SCENES[k].dur} name={k}>
            <Shell dur={SCENES[k].dur} enterWith={a} exitWith={b}>
              <El />
            </Shell>
          </Sequence>
        );
      })}

      <Flash at={SCENES.meet.from} strength={0.35} />
      <Flash at={SCENES.live.from} strength={0.6} />
      <Flash at={SCENES.cta.from} strength={0.4} />

      <Captions />
      {showSafeArea && <SafeAreaGuide />}

      {/* ---------- Audio: musik latar (pelan, ducking di bawah VO) + VO + SFX ---------- */}
      <Audio src={sharedAudio("music.mp3")} volume={musicVolume} loop name="Musik latar" />
      {VO.map((v) => (
        <Sequence key={v.id} from={v.from} durationInFrames={v.frames + 6} layout="none" name={`VO ${v.id} (${v.speaker})`}>
          <Audio src={voFile(v.id)} volume={1} />
        </Sequence>
      ))}
      {sfxCues().map(([f, src, vol], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(f))} durationInFrames={60} layout="none" name={`sfx ${src}`}>
          <Audio src={src === IMPACT ? brandFile("danova-digital", "audio/story-bilaastore/sfx-impact.wav") : sharedAudio(src)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
