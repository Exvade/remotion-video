import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { CAPTION_TOP, H, HGT, SAFE, SCENES, SCENE_ORDER, SCENE_TONE, VO, W, clamp } from "./theme";

/** Warna aksen kata aktif mengikuti scene (emas Jarvis, merah Ultron, dst). */
export const toneAt = (f: number): string => {
  let idx = 0;
  SCENE_ORDER.forEach((k, i) => {
    if (f >= SCENES[k].from) idx = i;
  });
  const k = SCENE_ORDER[idx];
  const prev = SCENE_TONE[SCENE_ORDER[Math.max(0, idx - 1)]];
  return interpolateColors(f, [SCENES[k].from, SCENES[k].from + 24], [prev, SCENE_TONE[k]]);
};

const CHUNK = 6;

/** Subtitle sinematik: tanpa kotak, teks tebal dengan bayangan, kata yang diucapkan menyala. */
export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const v = VO.find((x) => f >= x.from - 2 && f <= x.from + x.frames + 8);
  if (!v) return null;
  const rel = f - v.from;
  const words = v.text.split(" ");
  let cur = 0;
  v.words.forEach((w, i) => {
    if (rel >= w - 1) cur = i;
  });
  const nChunks = Math.ceil(words.length / CHUNK);
  const per = Math.ceil(words.length / nChunks);
  const ci = Math.floor(cur / per);
  const slice = words.slice(ci * per, ci * per + per);
  const accent = toneAt(f);
  const fadeOut = interpolate(f, [v.from + v.frames, v.from + v.frames + 8], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: SAFE.left, width: W - SAFE.left - SAFE.right, top: CAPTION_TOP, height: 190, display: "flex", alignItems: "center", justifyContent: "center", opacity: fadeOut }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 16, fontFamily: H, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: "#fff", textAlign: "center", textShadow: "0 4px 18px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.9)" }}>
        {slice.map((w, i) => {
          const gi = ci * per + i;
          const on = gi <= cur;
          const now = gi === cur;
          const startAt = v.words[gi] ?? 0;
          const pop = interpolate(rel, [startAt - 1, startAt + 4], [0.92, 1], clamp);
          return (
            <span key={gi} style={{ color: now ? accent : on ? "#fff" : "#ffffff66", display: "inline-block", transform: `scale(${now ? pop * 1.04 : 1})`, textShadow: now ? `0 0 24px ${accent}aa, 0 4px 18px rgba(0,0,0,0.95)` : undefined }}>
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const SafeAreaGuide: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top, width: W - SAFE.left - SAFE.right, height: HGT - SAFE.top - SAFE.bottom, border: "3px dashed #00FF88", background: "rgba(0,255,136,0.05)" }} />
  </AbsoluteFill>
);
