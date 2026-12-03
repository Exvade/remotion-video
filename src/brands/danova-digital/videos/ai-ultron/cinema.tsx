import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { SceneKey, lineAt, wordAt, wordOf } from "./theme";

// ============================================================
// Teknik sinematografi: kamera (push-in, pan, crane, tilt, dutch), shake saat impact,
// parallax latar, depth of field, shading volume karakter (SVG lighting), lens flare, bokeh, grain.
// ============================================================

export const SceneCtx = createContext<SceneKey>("hook");
export const useSceneKey = () => useContext(SceneCtx);

export type Cam = { s: number; x: number; y: number; r: number };
const ease = (a: number, b: number, f: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

const shake = (f: number, t0: number, amp = 14, dur = 18) => {
  const d = f - t0;
  if (d < 0 || d > dur) return { x: 0, y: 0, r: 0 };
  const k = Math.exp(-d / 6) * amp;
  return { x: Math.sin(d * 2.9) * k, y: Math.cos(d * 3.7) * k * 0.7, r: Math.sin(d * 2.1) * k * 0.05 };
};

/** Kamera per scene pada frame lokal f (dur = durasi scene). */
export const cameraFor = (k: SceneKey, f: number, dur: number): Cam => {
  const hand = { x: Math.sin(f / 37) * 3, y: Math.cos(f / 29) * 3, r: Math.sin(f / 61) * 0.18 }; // handheld halus
  let c: Cam = { s: 1, x: 0, y: 0, r: 0 };
  switch (k) {
    case "hook":
      c = { s: ease(0, dur, f, 1.0, 1.1), x: ease(0, dur, f, -12, 18), y: ease(0, dur, f, 10, -10), r: 0 };
      break;
    case "tony":
      c = { s: ease(0, dur, f, 1.02, 1.12), x: ease(0, dur, f, -30, 30), y: 0, r: ease(0, dur, f, -0.6, 0.6) };
      break;
    case "power":
      c = { s: ease(0, dur, f, 1.02, 1.08), x: Math.sin(f / 90) * 22, y: 0, r: Math.sin(f / 120) * 0.5 };
      break;
    case "roster":
      c = { s: ease(0, dur, f, 1.0, 1.09), x: Math.sin(f / 70) * 18, y: ease(0, dur, f, 0, -16), r: 0 };
      break;
    case "ultron": {
      const ph2 = lineAt("13") - 10;
      const b = f >= ph2;
      c = b
        ? { s: ease(ph2, ph2 + 60, f, 1.2, 1.04), x: 0, y: ease(ph2, ph2 + 70, f, 150, -10), r: ease(ph2, ph2 + 70, f, -2.2, 0) } // tilt-up: Ultron menjulang
        : { s: ease(0, ph2, f, 1.0, 1.08), x: 0, y: 0, r: 0 };
      const sh = shake(f, wordOf("12", "berubah"), 16, 22);
      const sh2 = shake(f, wordOf("14", "manusia.") - 4, 22, 26);
      c = { ...c, x: c.x + sh.x + sh2.x, y: c.y + sh.y + sh2.y, r: c.r + sh.r + sh2.r };
      break;
    }
    case "ask": {
      const sh = shake(f, wordAt("15", 8) - 8, 26, 28);
      c = { s: ease(0, dur, f, 1.16, 1.0), x: sh.x, y: ease(0, dur, f, 40, 0) + sh.y, r: sh.r };
      break;
    }
    case "think":
      c = { s: ease(0, dur, f, 1.0, 1.06), x: Math.sin(f / 110) * 16, y: 0, r: 0 };
      break;
    case "verdict": {
      const sh = shake(f, wordOf("23", "Tony") - 6, 8, 14);
      c = { s: ease(0, dur, f, 1.1, 1.0), x: sh.x, y: ease(0, dur, f, 90, -10) + sh.y, r: 0 };
      break;
    }
    case "cta":
      c = { s: ease(0, dur, f, 1.12, 1.0), x: 0, y: ease(0, dur, f, 30, 0), r: 0 };
      break;
  }
  return { s: c.s, x: c.x + hand.x, y: c.y + hand.y, r: c.r + hand.r };
};

export const camTransform = (c: Cam, depth = 1) =>
  `translate(${(-c.x * depth).toFixed(2)}px, ${(-c.y * depth).toFixed(2)}px) rotate(${(c.r * depth).toFixed(3)}deg) scale(${(1 + (c.s - 1) * depth).toFixed(4)})`;

// ---------- shading volume untuk karakter flat (SVG lighting dari alpha) ----------
const LIGHT: Record<SceneKey, { c: string; az: number; el: number }> = {
  hook: { c: "#FFC48A", az: 215, el: 52 },
  tony: { c: "#FFC067", az: 235, el: 50 },
  power: { c: "#FFF1C4", az: 300, el: 55 },
  roster: { c: "#C8BDFF", az: 270, el: 48 },
  ultron: { c: "#FF5A66", az: 270, el: 40 },
  ask: { c: "#FF8B96", az: 250, el: 45 },
  think: { c: "#8FEFFF", az: 230, el: 50 },
  verdict: { c: "#FFE3A0", az: 270, el: 45 },
  cta: { c: "#C6D4FF", az: 300, el: 50 },
};

const soft = (hex: string, k = 0.78) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * k));
  return `rgb(${ch.join(",")})`;
};

export const LitDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      {(Object.keys(LIGHT) as SceneKey[]).map((k) => (
        <filter key={k} id={`lit-${k}`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="bump" />
          <feDiffuseLighting in="bump" surfaceScale="5" diffuseConstant="1.05" lightingColor={soft(LIGHT[k].c)} result="light">
            <feDistantLight azimuth={LIGHT[k].az} elevation={LIGHT[k].el} />
          </feDiffuseLighting>
          <feComposite in="SourceGraphic" in2="light" operator="arithmetic" k1="1.25" k2="0" k3="0" k4="0" result="shaded" />
          <feComposite in="shaded" in2="SourceAlpha" operator="in" />
        </filter>
      ))}
    </defs>
  </svg>
);

// ---------- lensa: flare anamorfik, bokeh foreground, light leak, grain ----------
const rnd = (i: number) => ((i * 9301 + 49297) % 233280) / 233280;

export const Lens: React.FC<{ k: SceneKey; f: number; cam: Cam; flare: { x: number; y: number; c: string } }> = ({ k, f, cam, flare }) => {
  const fx = flare.x - cam.x * 1.4;
  const fy = flare.y - cam.y * 1.4;
  const breathe = 0.7 + 0.3 * Math.sin(f / 24);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* anamorphic streak */}
      <div style={{ position: "absolute", left: fx - 700, top: fy - 3, width: 1400, height: 6, background: `linear-gradient(90deg, transparent, ${flare.c}aa, #fff, ${flare.c}aa, transparent)`, opacity: 0.2 * breathe, filter: "blur(2px)", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: fx - 90, top: fy - 90, width: 180, height: 180, borderRadius: "50%", background: `radial-gradient(circle, #ffffffcc, ${flare.c}55 40%, transparent 70%)`, opacity: 0.5 * breathe, mixBlendMode: "screen" }} />
      {/* bokeh foreground (bergerak lebih cepat dari konten = parallax) */}
      {Array.from({ length: 9 }, (_, i) => {
        const size = 70 + rnd(i) * 150;
        const x = ((rnd(i + 5) * 1400 - 160 - cam.x * 2.2 + f * (0.15 + rnd(i + 9) * 0.3)) % 1300 + 1300) % 1300 - 110;
        const y = rnd(i + 17) * 1920 - cam.y * 2.2;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%", background: `radial-gradient(circle, ${flare.c}44, ${flare.c}10 60%, transparent 70%)`, filter: "blur(6px)", opacity: 0.35 + 0.25 * Math.sin(f / 30 + i), mixBlendMode: "screen" }} />;
      })}
      {/* light leak tepi */}
      <div style={{ position: "absolute", left: -200, top: 0, width: 500, height: 1920, background: `linear-gradient(90deg, ${flare.c}33, transparent)`, mixBlendMode: "screen", opacity: 0.5 * breathe }} />
      {/* grain film (animasi per frame) */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k === "ultron" ? 0.16 : 0.1, mixBlendMode: "overlay" }}>
        <filter id={`grain-${k}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 24} />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.4 -0.2" />
        </filter>
        <rect width={1080} height={1920} filter={`url(#grain-${k})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const FLARE: Record<SceneKey, { x: number; y: number; c: string }> = {
  hook: { x: 300, y: 700, c: "#FFB566" },
  tony: { x: 540, y: 200, c: "#FFD08A" },
  power: { x: 800, y: 380, c: "#FFF1B8" },
  roster: { x: 540, y: 0, c: "#B6A8FF" },
  ultron: { x: 540, y: 560, c: "#FF3B48" },
  ask: { x: 540, y: 960, c: "#FF6B7A" },
  think: { x: 540, y: 600, c: "#7FEAFF" },
  verdict: { x: 540, y: 764, c: "#FFE08A" },
  cta: { x: 975, y: 370, c: "#BFD0FF" },
};
