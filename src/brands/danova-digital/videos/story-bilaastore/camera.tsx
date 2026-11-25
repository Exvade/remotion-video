// ============================================================
// Kamera virtual + transisi scene
//   <Camera keys=[...]>  — pan / zoom / rotate / blur antar keyframe (koordinat dunia 1080x1920)
//   handheld(), shake()  — getaran halus / hentakan
//   <Shell>              — transisi masuk/keluar tiap scene (whip, zoom, drop, iris)
// ============================================================

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ANCHOR, HGT, W, clamp, ease } from "./theme";

export type CamKey = {
  f: number; // frame lokal scene
  x?: number; // titik dunia yang ditaruh di ANCHOR layar (default ANCHOR = tanpa geser)
  y?: number;
  z?: number; // zoom
  r?: number; // rotasi (deg)
  blur?: number; // rack focus / depth (px)
};

const resolve = (keys: CamKey[], frame: number) => {
  const filled: Required<CamKey>[] = [];
  let prev: Required<CamKey> = { f: 0, x: ANCHOR.x, y: ANCHOR.y, z: 1, r: 0, blur: 0 };
  for (const k of keys) {
    prev = { f: k.f, x: k.x ?? prev.x, y: k.y ?? prev.y, z: k.z ?? prev.z, r: k.r ?? prev.r, blur: k.blur ?? prev.blur };
    filled.push(prev);
  }
  if (filled.length === 1) return filled[0];
  const fs = filled.map((k) => k.f);
  const get = (p: "x" | "y" | "z" | "r" | "blur") =>
    interpolate(
      frame,
      fs,
      filled.map((k) => k[p]),
      { ...clamp, easing: ease },
    );
  return { f: frame, x: get("x"), y: get("y"), z: get("z"), r: get("r"), blur: get("blur") };
};

/** Getaran tangan (handheld) — sangat halus, deterministik. */
export const handheld = (frame: number, amp = 1) => ({
  x: (Math.sin(frame / 37) * 5 + Math.sin(frame / 13.7) * 1.6) * amp,
  y: (Math.cos(frame / 41) * 4 + Math.sin(frame / 17.3) * 1.4) * amp,
  r: Math.sin(frame / 53) * 0.35 * amp,
});

/** Hentakan kamera yang meluruh, mulai di `at`. */
export const shake = (frame: number, at: number, amp = 18, dur = 16) => {
  const t = frame - at;
  if (t < 0 || t > dur) return { x: 0, y: 0, r: 0 };
  const k = (1 - t / dur) ** 2;
  return { x: Math.sin(t * 2.9) * amp * k, y: Math.cos(t * 3.7) * amp * 0.7 * k, r: Math.sin(t * 2.3) * amp * 0.05 * k };
};

type Offset = { x: number; y: number; r: number };
const add = (...o: Offset[]) => o.reduce((a, b) => ({ x: a.x + b.x, y: a.y + b.y, r: a.r + b.r }), { x: 0, y: 0, r: 0 });

export const Camera: React.FC<{
  keys: CamKey[];
  hand?: number;
  jolts?: Offset[];
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ keys, hand = 0, jolts = [], children, style }) => {
  const frame = useCurrentFrame();
  const c = resolve(keys, frame);
  const o = add(handheld(frame, hand), ...jolts);
  return (
    <AbsoluteFill style={{ overflow: "hidden", ...style }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: HGT,
          transformOrigin: "0 0",
          transform: `translate(${ANCHOR.x + o.x}px, ${ANCHOR.y + o.y}px) rotate(${c.r + o.r}deg) scale(${c.z}) translate(${-c.x}px, ${-c.y}px)`,
          filter: c.blur > 0.2 ? `blur(${c.blur}px)` : undefined,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Lapisan parallax di dalam Camera: geser relatif terhadap fokus kamera. depth <1 = jauh. */
export const Parallax: React.FC<{ depth: number; x: number; y?: number; children: React.ReactNode }> = ({ depth, x, y = 0, children }) => (
  <AbsoluteFill style={{ transform: `translate(${x * (1 - depth)}px, ${y * (1 - depth)}px)` }}>{children}</AbsoluteFill>
);

// ============================================================
// Transisi scene
// ============================================================
export type Trans = "whip" | "whipUp" | "zoom" | "drop" | "iris" | "fade";
const IN = 12;
const OUT = 10;

const enter = (t: Trans, p: number): React.CSSProperties => {
  const q = 1 - p; // 1 -> 0
  switch (t) {
    case "whip":
      return { transform: `translateX(${q * 520}px) skewX(${-q * 8}deg)`, filter: `blur(${q * 26}px)` };
    case "whipUp":
      return { transform: `translateY(${q * 700}px)`, filter: `blur(${q * 24}px)` };
    case "zoom":
      return { transform: `scale(${1 + q * 0.55}) rotate(${q * 4}deg)`, filter: `blur(${q * 18}px)`, opacity: p };
    case "drop":
      return { transform: `translateY(${-q * 260}px) scale(${1 + q * 0.1})`, opacity: p };
    case "iris":
      return { clipPath: `circle(${p * 120}% at 50% 45%)` };
    default:
      return { opacity: p };
  }
};

const exit = (t: Trans, p: number): React.CSSProperties => {
  // p: 0 -> 1 saat keluar
  switch (t) {
    case "whip":
      return { transform: `translateX(${-p * 520}px) skewX(${p * 8}deg)`, filter: `blur(${p * 26}px)` };
    case "whipUp":
      return { transform: `translateY(${-p * 700}px)`, filter: `blur(${p * 24}px)` };
    case "zoom":
      return { transform: `scale(${1 + p * 1.4})`, filter: `blur(${p * 20}px)`, opacity: 1 - p };
    case "drop":
      return { transform: `translateY(${p * 300}px) scale(${1 - p * 0.08})`, opacity: 1 - p };
    case "iris":
      return { clipPath: `circle(${(1 - p) * 120}% at 50% 45%)` };
    default:
      return { opacity: 1 - p };
  }
};

/** Bungkus scene: animasi masuk di awal, keluar di akhir. */
export const Shell: React.FC<{ dur: number; enterWith: Trans; exitWith: Trans; children: React.ReactNode }> = ({
  dur,
  enterWith,
  exitWith,
  children,
}) => {
  const frame = useCurrentFrame();
  const pIn = interpolate(frame, [0, IN], [0, 1], { ...clamp, easing: ease });
  const pOut = interpolate(frame, [dur - OUT, dur], [0, 1], { ...clamp, easing: ease });
  const a = frame < IN ? enter(enterWith, pIn) : {};
  const b = frame > dur - OUT ? exit(exitWith, pOut) : {};
  return <AbsoluteFill style={{ ...a, ...b, overflow: "hidden" }}>{children}</AbsoluteFill>;
};

/** Kilatan putih singkat di titik potong (dipasang di root). */
export const Flash: React.FC<{ at: number; strength?: number }> = ({ at, strength = 0.7 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at - 3, at, at + 7], [0, strength, 0], clamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: "#FFFFFF", opacity: o, pointerEvents: "none" }} />;
};
