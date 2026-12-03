import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { B, CAPTION_TOP, CX, H, HGT, SAFE, SCENES, SCENE_ORDER, SCENE_TONE, T, VO, W, clamp, talking } from "./theme";

// ============================================================
// Motion helpers
// ============================================================
export const useIn = (delay = 0, damping = 18, stiffness = 130, mass = 0.8) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness, mass } });
};
export const usePop = (delay = 0) => useIn(delay, 12, 180, 0.7);
export const inAt = (frame: number, delay = 0, damping = 18, stiffness = 130, mass = 0.8) =>
  spring({ frame: frame - delay, fps: 30, config: { damping, stiffness, mass } });
export const popAt = (frame: number, delay = 0) => inAt(frame, delay, 12, 180, 0.7);
export const rise = (p: number, dist = 30): React.CSSProperties => ({ opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * dist}px)` });
export const popStyle = (p: number): React.CSSProperties => ({ opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})` });
/** 0..1 visible window: fade in at `a`, fade out ending at `b`. */
export const win = (f: number, a: number, b: number, fade = 10) =>
  interpolate(f, [a, a + fade, b - fade, b], [0, 1, 1, 0], clamp);
export const abs = (x: number, y: number, extra?: React.CSSProperties): React.CSSProperties => ({ position: "absolute", left: x, top: y, ...extra });
export const mono = `"SF Mono", "Cascadia Mono", Consolas, ${B}, monospace`;

// ============================================================
// Backdrop: grid perspektif, partikel, glow — warna mengikuti scene
// ============================================================
export const toneAt = (f: number): string => {
  let idx = 0;
  SCENE_ORDER.forEach((k, i) => {
    if (f >= SCENES[k].from) idx = i;
  });
  const k = SCENE_ORDER[idx];
  const prev = SCENE_TONE[SCENE_ORDER[Math.max(0, idx - 1)]];
  return interpolateColors(f, [SCENES[k].from, SCENES[k].from + 24], [prev, SCENE_TONE[k]]);
};

export const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const tone = toneAt(f);
  const vy = 760;
  const verticals = Array.from({ length: 19 }, (_, i) => -1620 + i * 200);
  const rows = 14;
  const scroll = (f * 0.012) % 1;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${T.deep} 0%, ${T.void} 72%)` }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 40%, ${tone}, transparent 55%)`, opacity: 0.16 }} />
      <svg width={W} height={HGT} style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
        <defs>
          <linearGradient id="gridfade" x1="0" y1="0" x2="0" y2="1">
            <stop offset={(vy / HGT).toFixed(3)} stopColor={tone} stopOpacity="0" />
            <stop offset="1" stopColor={tone} stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {verticals.map((x, i) => (
          <line key={`v${i}`} x1={CX} y1={vy} x2={x + 540} y2={HGT} stroke="url(#gridfade)" strokeWidth={1.4} />
        ))}
        {Array.from({ length: rows }, (_, i) => {
          const t = (i + scroll) / rows;
          const y = vy + (HGT - vy) * t * t;
          return <line key={`h${i}`} x1={0} y1={y} x2={W} y2={y} stroke={tone} strokeOpacity={0.05 + 0.35 * t} strokeWidth={1.4} />;
        })}
      </svg>
      {Array.from({ length: 36 }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const x = (seed / 233280) * W;
        const sp = 0.25 + ((i * 37) % 10) / 14;
        const y = (((HGT + 80 - ((f * sp + i * 91) % (HGT + 160))) % (HGT + 160)) + (HGT + 160)) % (HGT + 160) - 80;
        const s = 2 + (i % 4);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: 99, background: tone, opacity: 0.12 + (i % 5) * 0.06 }} />;
      })}
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};

// ============================================================
// Komponen HUD
// ============================================================
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; color?: string; glow?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({
  x,
  y,
  w,
  h,
  color = T.electric,
  glow = 0.25,
  children,
  style,
}) => (
  <div
    style={{
      ...abs(x, y),
      width: w,
      height: h,
      borderRadius: 26,
      background: `linear-gradient(160deg, ${T.panel2}ee, ${T.panel}ee)`,
      border: `2px solid ${color}55`,
      boxShadow: `0 0 ${60 * glow}px ${color}${Math.round(glow * 120).toString(16).padStart(2, "0")}, inset 0 0 40px ${color}10`,
      overflow: "hidden",
      ...style,
    }}
  >
    {/* sudut siku HUD */}
    {[0, 1, 2, 3].map((c) => (
      <div
        key={c}
        style={{
          position: "absolute",
          width: 26,
          height: 26,
          [c < 2 ? "top" : "bottom"]: 10,
          [c % 2 === 0 ? "left" : "right"]: 10,
          borderTop: c < 2 ? `3px solid ${color}` : undefined,
          borderBottom: c >= 2 ? `3px solid ${color}` : undefined,
          borderLeft: c % 2 === 0 ? `3px solid ${color}` : undefined,
          borderRight: c % 2 === 1 ? `3px solid ${color}` : undefined,
          opacity: 0.8,
        }}
      />
    ))}
    {children}
  </div>
);

export const Tag: React.FC<{ children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, color = T.electric, size = 26, style }) => (
  <div
    style={{
      display: "inline-block",
      fontFamily: mono,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: size * 0.14,
      textTransform: "uppercase",
      color,
      padding: `${size * 0.3}px ${size * 0.6}px`,
      border: `2px solid ${color}77`,
      background: `${color}14`,
      borderRadius: 10,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Headline: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 84, color = T.white, style }) => (
  <div style={{ fontFamily: H, fontWeight: 800, fontSize: size, lineHeight: 1.05, color, textAlign: "center", letterSpacing: -1, textShadow: "0 4px 30px rgba(0,0,0,0.6)", ...style }}>{children}</div>
);

export const ArcReactor: React.FC<{ size: number; color?: string; x: number; y: number; pulse?: number; spin?: number }> = ({ size, color = T.electric, x, y, pulse = 0, spin = 1 }) => {
  const f = useCurrentFrame();
  const beat = 1 + Math.sin(f / 9) * 0.02 + pulse * 0.05;
  return (
    <div style={{ ...abs(x - size / 2, y - size / 2), width: size, height: size, transform: `scale(${beat})` }}>
      <div style={{ position: "absolute", inset: -size * 0.25, borderRadius: 999, background: `radial-gradient(circle, ${color}66, transparent 62%)` }} />
      <svg viewBox="-100 -100 200 200" width={size} height={size} style={{ overflow: "visible" }}>
        <circle r={96} fill="none" stroke={color} strokeWidth={2} opacity={0.35} />
        <g transform={`rotate(${f * 0.5 * spin})`}>
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M-9 -88 L9 -88 L14 -66 L-14 -66 Z" fill={color} opacity={0.85} transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <circle r={58} fill="none" stroke={color} strokeWidth={6} opacity={0.9} />
        <circle r={50} fill="#001018" opacity={0.7} />
        <g transform={`rotate(${-f * 0.8 * spin})`}>
          <path d="M0 -44 L38 22 L-38 22 Z" fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" />
          <path d="M0 -44 L38 22 L-38 22 Z" fill={color} opacity={0.18} />
        </g>
        <circle r={16} fill="#fff" />
        <circle r={22} fill={color} opacity={0.5} />
      </svg>
    </div>
  );
};

/** Orb suara: cincin + bar waveform melingkar yang bergerak. */
export const Orb: React.FC<{ size: number; color: string; x: number; y: number; level?: number; seed?: number }> = ({ size, color, x, y, level = 0.6, seed = 0 }) => {
  const f = useCurrentFrame();
  const n = 40;
  return (
    <div style={{ ...abs(x - size / 2, y - size / 2), width: size, height: size }}>
      <div style={{ position: "absolute", inset: size * 0.18, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #fff, ${color} 35%, ${color}33 75%)`, boxShadow: `0 0 ${size * 0.3}px ${color}99`, transform: `scale(${1 + Math.sin(f / 5 + seed) * 0.04 * level})` }} />
      <svg viewBox="-100 -100 200 200" width={size} height={size} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2;
          const amp = 4 + (Math.sin(f / 4 + i * 0.9 + seed) * 0.5 + 0.5) * 14 * level;
          const r0 = 72;
          return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + amp)} y2={Math.sin(a) * (r0 + amp)} stroke={color} strokeWidth={3} strokeLinecap="round" opacity={0.85} />;
        })}
      </svg>
    </div>
  );
};

// ============================================================
// Subtitle (karaoke): potongan ≤ 6 kata, kata aktif disorot
// ============================================================
const CHUNK = 6;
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
      <div style={{ padding: "22px 34px", borderRadius: 26, background: "rgba(4,6,14,0.78)", border: `2px solid ${accent}44`, backdropFilter: "blur(6px)", display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 16, fontFamily: H, fontWeight: 700, fontSize: 56, lineHeight: 1.18, color: "#fff" }}>
        {slice.map((w, i) => {
          const gi = ci * per + i;
          const on = gi <= cur;
          const now = gi === cur;
          return (
            <span key={gi} style={{ color: now ? accent : on ? "#fff" : "#ffffff55" }}>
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

export { talking };
