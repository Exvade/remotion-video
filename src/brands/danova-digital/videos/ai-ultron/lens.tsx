// ============================================================
// Mesin sinematik "AI: Jarvis atau Ultron?" (v9, ilustrasi FLAT 2D).
// Semua gambar = ilustrasi flat vektor di ai-ultron/art.tsx (digambar dari nol, bukan tracing).
//
// - Plate: foto sebagai "set", kamera virtual (keyframe fokus/zoom/rotasi) + whip-pan,
//   motion blur ARAH-GERAK asli (SVG feGaussianBlur sumbu x/y dari kecepatan kamera di layar),
//   chromatic aberration, rack focus, grading.
// - Cahaya di koordinat foto (ikut kamera): Pool (gelap-terang / relight), Glow, Eye.
// - Cahaya di layar: Sweep, Rays (volumetrik), Flicker, Dust (partikel DoF), Grain, Vignette, Flare.
// ============================================================

import React, { useId } from "react";
import { AbsoluteFill, Img, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { brandFile } from "../../../../shared/assets";
import { clamp, ease, easeOut, HGT, W } from "./theme";
import { FONTS } from "../../fonts";

export const img = (n: string) => brandFile("danova-digital", `images/ai-ultron/${n}`);

/** Bidang gambar untuk kamera: ilustrasi (el) berukuran w x h. */
export type Photo = { src?: string; el?: React.ReactNode; w: number; h: number };

// ---------------- kamera ----------------
/** fokus (x,y dalam px foto) diletakkan di tengah layar; z = zoom relatif terhadap "cover"; r = roll (derajat). */
export type Cam = { x: number; y: number; z: number; r?: number };
export type Key = [t: number, cam: Cam, e?: (x: number) => number];

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const camAt = (keys: Key[], t: number): Cam => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, c1, e = ease] = keys[i];
    const [t0, c0] = keys[i - 1];
    if (t <= t1) {
      const p = e((t - t0) / Math.max(1e-6, t1 - t0));
      return { x: lerp(c0.x, c1.x, p), y: lerp(c0.y, c1.y, p), z: lerp(c0.z, c1.z, p), r: lerp(c0.r ?? 0, c1.r ?? 0, p) };
    }
  }
  return keys[keys.length - 1][1];
};

export type Move = "cut" | "fade" | "whipL" | "whipR" | "whipU" | "whipD" | "zoom" | "focus" | "flash";

export const ENTER = 7; // frame transisi masuk (overlap dengan shot sebelumnya)

type Xform = { tx: number; ty: number; s: number; r: number };
/** Posisi foto di layar pada waktu t (termasuk whip / zoom transisi). */
const xform = (ph: Photo, keys: Key[], t: number, dur: number, enter: Move, exit: Move, fit: "cover" | "width", shake: number): Xform => {
  const c = camAt(keys, t);
  const base = fit === "cover" ? Math.max(W / ph.w, HGT / ph.h) : W / ph.w;
  // kamera TENANG: zoom dikompres (maks ~1.3x), rotasi diredam, tanpa whip/goyang
  const z = Math.min(1.32, 1 + (c.z - 1) * 0.35);
  let s = base * Math.max(1, z);
  // offset transisi (layar px): masuk dari arah berlawanan, keluar ke arah gerak
  const ei = Easing3(interpolate(t, [0, ENTER], [1, 0], clamp));
  if (enter !== "cut") s *= 1 + 0.03 * ei; // settle halus saat crossfade masuk
  // jaga supaya tepi foto tidak terlihat (hanya mode cover)
  let tx = W / 2 - c.x * s;
  let ty = HGT / 2 - c.y * s;
  if (fit === "cover") {
    tx = Math.min(0, Math.max(W - ph.w * s, tx));
    ty = Math.min(0, Math.max(HGT - ph.h * s, ty));
  }
  return { tx, ty, s, r: (c.r ?? 0) * 0.25 };
};
const Easing3 = (p: number) => p * p * p;

/** Konteks: elemen anak Plate (cahaya) ikut skala kamera. */
export const PlateScale = React.createContext(1);

export type PlateProps = {
  ph: Photo;
  keys: Key[];
  enter?: Move;
  exit?: Move;
  fit?: "cover" | "width";
  /** brightness dasar foto (bisa fungsi waktu) */
  bright?: number | ((t: number) => number);
  contrast?: number;
  sat?: number | ((t: number) => number);
  hue?: number | ((t: number) => number);
  /** chromatic aberration px */
  ca?: number | ((t: number) => number);
  /** blur kedalaman (rack focus): fungsi waktu -> px */
  dof?: (t: number) => number;
  shake?: number | ((t: number) => number);
  /** latar blur foto yang sama (untuk foto lebar yang tidak menutupi layar) */
  fill?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

const val = (v: number | ((t: number) => number) | undefined, t: number, d: number) => (v === undefined ? d : typeof v === "number" ? v : v(t));

/** Foto + kamera + motion blur arah gerak + CA + DoF. Anak = cahaya dalam koordinat foto. */
export const Plate: React.FC<PlateProps> = ({ ph, keys, enter = "cut", exit = "cut", fit = "cover", bright, contrast = 1.08, sat, hue, ca, dof, shake, children, style }) => {
  const t = useCurrentFrame();
  const { durationInFrames: dur } = useVideoConfig();
  const id = useId().replace(/:/g, "");
  const sh = val(shake, t, 0);
  const a = xform(ph, keys, t, dur, enter, exit, fit, sh);
  const caPx = Math.min(4, val(ca, t, 0)); // hanya glitch eksplisit, tanpa motion blur
  const depth = dof ? dof(t) : 0;
  const pin = interpolate(t, [0, ENTER], [0, 1], clamp);
  const opacity = enter === "cut" ? 1 : pin;
  const focusIn = 0;
  const needFilter = caPx > 0.4;
  const filters = [
    needFilter ? `url(#${id})` : "",
    `brightness(${val(bright, t, 1)}) contrast(${contrast}) saturate(${val(sat, t, 1)})`,
    val(hue, t, 0) ? `hue-rotate(${val(hue, t, 0)}deg)` : "",
    depth + focusIn > 0.3 ? `blur(${depth + focusIn}px)` : "",
  ].join(" ");
  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden", ...style }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceGraphic" dx={0} dy={0} result="mb" />
          <feColorMatrix in="mb" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          <feOffset in="r" dx={caPx} dy={0} result="r2" />
          <feColorMatrix in="mb" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb" />
          <feOffset in="gb" dx={-caPx * 0.6} dy={0} result="gb2" />
          <feBlend in="r2" in2="gb2" mode="screen" />
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: filters }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: ph.w, height: ph.h, transformOrigin: "0 0", transform: `translate(${a.tx}px, ${a.ty}px) rotate(${a.r}deg) scale(${a.s})` }}>
          {ph.el ?? (ph.src ? <Img src={ph.src} style={{ width: ph.w, height: ph.h, display: "block" }} /> : null)}
          <PlateScale.Provider value={a.s}>{children}</PlateScale.Provider>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- cahaya 2D (cel) di koordinat gambar ----------------
// Gaya ilustrasi: cahaya & bayangan BERTINGKAT TEGAS (hard stop), dan gelap diberi WARNA
// (indigo / ungu / merah tua sesuai scene), bukan hitam — gelap-terang dibedakan oleh variasi warna.

/** Warna bayangan default (indigo dingin). */
export const SHADE = "22,18,64";

/**
 * Gelap-terang: area di luar "kolam cahaya" (x,y,r) ditutup bayangan berwarna, 3 tingkat tegas.
 * dark 0..1 = kepekatan bayangan terluar. color = "r,g,b".
 */
export const Pool: React.FC<{ x: number; y: number; r: number; dark: number; color?: string; soft?: number }> = ({ x, y, r, dark, color = SHADE, soft = 1 }) => {
  const a = r * 0.55;
  const b = r * (0.55 + 0.45 * soft);
  const c = r * (1 + 0.6 * soft);
  const C = (o: number) => `rgba(${color},${(o * dark * 0.5).toFixed(3)})`;
  const e = Math.max(6, r * 0.04); // feather kecil supaya cincin tidak "patah"
  return (
    <div
      style={{
        position: "absolute",
        left: -6000,
        top: -6000,
        width: 12000,
        height: 12000,
        pointerEvents: "none",
        mixBlendMode: "multiply",
        background: `radial-gradient(circle at ${x + 6000}px ${y + 6000}px, transparent ${a}px, ${C(0.4)} ${a + e}px, ${C(0.4)} ${b}px, ${C(0.72)} ${b + e}px, ${C(0.72)} ${c}px, ${C(1)} ${c + e}px)`,
      }}
    />
  );
};

/** Sumber cahaya cel: inti putih + 2 cincin warna bertingkat (screen). */
export const Glow: React.FC<{ x: number; y: number; r: number; color: string; o?: number; blend?: React.CSSProperties["mixBlendMode"] }> = ({ x, y, r, color, o = 1, blend = "screen" }) =>
  o <= 0.001 ? null : (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, #ffffffdd 0, #ffffffdd 14%, ${color} 14%, ${color} 30%, ${color}77 30%, ${color}77 52%, ${color}26 52%, ${color}26 72%, transparent 72%)`,
        mixBlendMode: blend,
        opacity: o,
        pointerEvents: "none",
      }}
    />
  );

/** Kilau bintang 4 sudut (sparkle 2D). Ukuran dalam px layar. */
const Star: React.FC<{ x: number; y: number; size: number; color: string; o: number; rot?: number }> = ({ x, y, size, color, o, rot = 0 }) => (
  <svg width={size * 2} height={size * 2} viewBox="-1 -1 2 2" style={{ position: "absolute", left: x - size, top: y - size, opacity: o, mixBlendMode: "screen", transform: `rotate(${rot}deg)`, overflow: "visible", pointerEvents: "none" }}>
    <path d="M0,-1 C0.08,-0.15 0.15,-0.08 1,0 C0.15,0.08 0.08,0.15 0,1 C-0.08,0.15 -0.15,0.08 -1,0 C-0.15,-0.08 -0.08,-0.15 0,-1Z" fill={color} />
    <path d="M0,-0.55 C0.05,-0.08 0.08,-0.05 0.55,0 C0.08,0.05 0.05,0.08 0,0.55 C-0.05,0.08 -0.08,0.05 -0.55,0 C-0.08,-0.05 -0.05,-0.08 0,-0.55Z" fill="#fff" />
  </svg>
);

/** Mata menyala 2D: cincin cel + kilau bintang (ukuran tetap di layar walau kamera zoom). */
export const Eye: React.FC<{ x: number; y: number; o: number; color?: string; size?: number }> = ({ x, y, o, color = "#FF2A3D", size = 1 }) => {
  const s = React.useContext(PlateScale);
  const f = useCurrentFrame();
  if (o <= 0.001) return null;
  const k = size / s;
  return (
    <>
      <Glow x={x} y={y} r={150 * k} color={color} o={o} />
      <Star x={x} y={y} size={(130 + 20 * Math.sin(f * 0.3)) * k} color={color} o={o} rot={f * 0.6} />
    </>
  );
};

// ---------------- cahaya 2D di layar ----------------
/** Pita cahaya tegas menyapu layar (dua garis: tebal + tipis), seperti kilau kaca di ilustrasi. */
export const Sweep: React.FC<{ p: number; color?: string; ang?: number; width?: number; o?: number }> = ({ p, color = "#ffffff", ang = 70, width = 260, o = 0.6 }) => {
  if (p <= 0 || p >= 1) return null;
  const pos = -30 + p * 160;
  const w1 = width * 0.35;
  const g = width * 0.12;
  return (
    <AbsoluteFill
      style={{
        mixBlendMode: "screen",
        opacity: o,
        pointerEvents: "none",
        background: `linear-gradient(${ang}deg, transparent calc(${pos}% - ${w1}px), ${color}aa calc(${pos}% - ${w1}px), ${color}aa ${pos}%, transparent ${pos}%, transparent calc(${pos}% + ${g}px), ${color}66 calc(${pos}% + ${g}px), ${color}66 calc(${pos}% + ${g * 2}px), transparent calc(${pos}% + ${g * 2}px))`,
      }}
    />
  );
};

/** Sinar ala komik (sunburst tegas, tanpa blur) dari titik layar. */
export const Rays: React.FC<{ x: number; y: number; color: string; o?: number; spin?: number; spread?: number }> = ({ x, y, color, o = 0.5, spin = 0, spread = 1 }) => {
  const f = useCurrentFrame();
  const n = 18;
  const rays = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 360 + spin * f * 0.15;
    const w = (360 / n) * 0.42 * spread;
    return `${color} ${a}deg ${a + w}deg, transparent ${a + w}deg ${a + 360 / n}deg`;
  });
  const m = `radial-gradient(circle at ${x}px ${y}px, #000 0, #000 30%, #0008 30%, #0008 55%, transparent 55%)`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", opacity: o * 0.5, maskImage: m, WebkitMaskImage: m }}>
      <AbsoluteFill style={{ background: `conic-gradient(from 0deg at ${x}px ${y}px, ${rays.join(", ")})` }} />
    </AbsoluteFill>
  );
};

/** Grading warna layar penuh. */
export const Tint: React.FC<{ color: string; o: number; blend?: React.CSSProperties["mixBlendMode"] }> = ({ color, o, blend = "soft-light" }) =>
  o <= 0.001 ? null : <AbsoluteFill style={{ background: color, opacity: o, mixBlendMode: blend, pointerEvents: "none" }} />;

/** Rim light 2D: pita warna tegas bertingkat dari tepi layar. */
export const EdgeLight: React.FC<{ from: "left" | "right" | "top" | "bottom"; color: string; o: number; size?: number }> = ({ from, color, o, size = 55 }) => {
  const dir = { left: "90deg", right: "270deg", top: "180deg", bottom: "0deg" }[from];
  const a = size * 0.18;
  const b = size * 0.45;
  return o <= 0 ? null : (
    <AbsoluteFill style={{ background: `linear-gradient(${dir}, ${color}cc 0%, ${color}cc ${a}%, ${color}55 ${a}%, ${color}55 ${b}%, ${color}1a ${b}%, ${color}1a ${size}%, transparent ${size}%)`, mixBlendMode: "screen", opacity: o, pointerEvents: "none" }} />
  );
};

/** Lampu berkedip (alarm/neon rusak). */
export const flicker = (f: number, seed: string, rate = 0.25) => {
  const r = random(`${seed}-${Math.floor(f / 2)}`);
  return r < rate ? 0.25 + r : 1;
};

/** Partikel 2D: titik & kilau bintang tegas, ukuran sesuai kedalaman, bergerak parallax. */
export const Dust: React.FC<{ n?: number; color?: string; drift?: [number, number]; o?: number; seed?: string; size?: number }> = ({ n = 40, color = "#FFE7B0", drift = [0.3, -0.8], o = 0.8, seed = "d", size = 1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: o }}>
      {Array.from({ length: n }, (_, i) => {
        const z = random(`${seed}z${i}`);
        const sp = 0.4 + z * 1.8;
        const x = ((((random(`${seed}x${i}`) * (W + 200) + f * drift[0] * sp) % (W + 200)) + W + 200) % (W + 200)) - 100;
        const y = ((((random(`${seed}y${i}`) * (HGT + 200) + f * drift[1] * sp) % (HGT + 200)) + HGT + 200) % (HGT + 200)) - 100;
        const tw = 0.5 + 0.5 * Math.sin(f * 0.1 + i);
        if (i % 5 === 0) return <Star key={i} x={x} y={y} size={(10 + z * 22) * size * (0.6 + 0.4 * tw)} color={color} o={0.5 + 0.5 * tw} rot={i * 20} />;
        const r = (3 + z * 7) * size;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: "50%", background: color, opacity: 0.3 + 0.6 * tw, mixBlendMode: "screen" }} />;
      })}
    </AbsoluteFill>
  );
};

/** Lingkaran cahaya flat ber-outline (bokeh versi ilustrasi). */
export const Bokeh: React.FC<{ color: string; n?: number; o?: number; seed?: string }> = ({ color, n = 10, o = 0.45, seed = "b" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", opacity: o }}>
      {Array.from({ length: n }, (_, i) => {
        const r = 50 + random(`${seed}r${i}`) * 120;
        const x = random(`${seed}x${i}`) * W + Math.sin(f * 0.01 + i) * 40;
        const y = random(`${seed}y${i}`) * HGT + Math.cos(f * 0.012 + i) * 40;
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `4px solid ${color}88`, background: `${color}22` }} />;
      })}
    </AbsoluteFill>
  );
};

/** Flare 2D: kilau bintang besar + garis horizontal tegas + cincin. */
export const Flare: React.FC<{ x: number; y: number; color: string; o: number; len?: number }> = ({ x, y, color, o, len = 1 }) =>
  o <= 0.001 ? null : (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", opacity: o }}>
      <div style={{ position: "absolute", left: x - 700 * len, top: y - 4, width: 1400 * len, height: 8, borderRadius: 99, background: color }} />
      <div style={{ position: "absolute", left: x - 400 * len, top: y - 1.5, width: 800 * len, height: 3, background: "#fff" }} />
      <Star x={x} y={y} size={170} color={color} o={1} />
      {[0.35, 0.7, 1.3].map((k, i) => {
        const gx = x + (W / 2 - x) * 2 * k * 0.6;
        const gy = y + (HGT / 2 - y) * 2 * k * 0.6;
        const r = 26 + i * 22;
        return <div key={i} style={{ position: "absolute", left: gx - r, top: gy - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `5px solid ${color}88` }} />;
      })}
    </AbsoluteFill>
  );

/** Garis pindaian tegas. */
export const Scan: React.FC<{ p: number; color: string; o?: number }> = ({ p, color, o = 0.8 }) => {
  if (p <= 0 || p >= 1) return null;
  const y = p * HGT;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", opacity: o }}>
      <div style={{ position: "absolute", left: 0, top: y - 160, width: W, height: 160, background: `${color}22` }} />
      <div style={{ position: "absolute", left: 0, top: y - 60, width: W, height: 60, background: `${color}33` }} />
      <div style={{ position: "absolute", left: 0, top: y - 5, width: W, height: 10, background: color }} />
    </AbsoluteFill>
  );
};

/** Hologram diagram (gambar ber-latar putih) -> garis cahaya. */
export const Holo: React.FC<{ src: string; x: number; y: number; w: number; h: number; color: string; o: number; invert?: boolean; t: number }> = ({ src, x, y, w, h, color, o, t }) => {
  if (o <= 0.001) return null;
  const jitter = random(`hj${Math.floor(t / 3)}`) < 0.12 ? (random(`hx${t}`) - 0.5) * 18 : 0;
  return (
    <div style={{ position: "absolute", left: x - w / 2 + jitter, top: y - h / 2, width: w, height: h, opacity: o, mixBlendMode: "screen", pointerEvents: "none", transform: `scale(${0.94 + 0.06 * o})` }}>
      <div style={{ position: "absolute", inset: 0, filter: "invert(1) grayscale(1) contrast(3) brightness(1.2)" }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: color, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(180deg, transparent 0 5px, rgba(0,0,0,0.5) 5px 8px)`, backgroundPositionY: t * 2 }} />
    </div>
  );
};

/**
 * Logo AI sebagai "tile aplikasi" 2D bervolume: tebal (sisi bawah gelap), muka terang dengan kilau,
 * rim light warna brand, sapuan cahaya berjalan, bayangan di lantai, cincin orbit + label nama.
 */
export const LogoBadge: React.FC<{ src: string; mono?: boolean; color: string; x: number; y: number; size: number; o: number; t: number; name?: string; dark?: boolean; label?: boolean }> = ({ src, mono, color, x, y, size, o, t, name, dark, label = true }) => {
  if (o <= 0.001) return null;
  const pop = 0.55 + 0.45 * easeOut(Math.min(1, o));
  const r = size * 0.24;
  const depth = size * 0.07;
  const logo = size * 0.58;
  const face = dark ? "#16151F" : "#FFFFFF";
  const side = dark ? "#05050A" : "#C9CEE6";
  const bob = Math.sin(t * 0.08) * size * 0.025;
  const tilt = Math.sin(t * 0.05) * 4 + (1 - o) * -18;
  const sweep = ((t * 9) % (size * 4)) - size * 1.5;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: Math.min(1, o * 1.6) }}>
      {/* bayangan di lantai */}
      <div style={{ position: "absolute", left: size * 0.12, top: size * 1.12, width: size * 0.76, height: size * 0.12, borderRadius: "50%", background: "rgba(20,14,50,0.35)", transform: `scaleX(${1 - bob / size})` }} />
      {/* cincin orbit */}
      <svg width={size * 1.7} height={size * 1.7} style={{ position: "absolute", left: -size * 0.35, top: -size * 0.35, overflow: "visible" }}>
        <ellipse cx={size * 0.85} cy={size * 0.85} rx={size * 0.8} ry={size * 0.24} fill="none" stroke={color} strokeWidth={size * 0.012} opacity={0.55} transform={`rotate(-14 ${size * 0.85} ${size * 0.85})`} />
        {[0, 1, 2].map((i) => {
          const a = t * 0.06 + (i * Math.PI * 2) / 3;
          const ex = size * 0.85 + Math.cos(a) * size * 0.8;
          const ey = size * 0.85 + Math.sin(a) * size * 0.24;
          return <circle key={i} cx={ex} cy={ey} r={size * 0.025 * (1 + 0.4 * Math.sin(a))} fill={i === 0 ? "#fff" : color} transform={`rotate(-14 ${size * 0.85} ${size * 0.85})`} opacity={0.9} />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${bob}px) scale(${pop}) rotate(${tilt}deg)` }}>
        {/* tebal tile */}
        <div style={{ position: "absolute", left: 0, top: depth, width: size, height: size, borderRadius: r, background: side, boxShadow: `0 ${size * 0.04}px 0 0 ${color}` }} />
        {/* muka tile */}
        <div style={{ position: "absolute", inset: 0, borderRadius: r, overflow: "hidden", background: face }}>
          {/* sisi bayangan lembut (kanan-bawah) */}
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 30% 25%, transparent 55%, ${dark ? "rgba(0,0,0,0.5)" : "rgba(80,90,150,0.16)"} 100%)` }} />
          {/* rim light warna brand */}
          <div style={{ position: "absolute", inset: 0, borderRadius: r, boxShadow: `inset -${size * 0.035}px -${size * 0.035}px 0 0 ${color}88, inset 0 0 0 ${size * 0.012}px ${color}55` }} />
          {/* kilau atas */}
          <div style={{ position: "absolute", left: size * 0.08, top: size * 0.05, width: size * 0.5, height: size * 0.1, borderRadius: 99, background: "#fff", opacity: dark ? 0.18 : 0.9 }} />
          {/* sapuan cahaya */}
          <div style={{ position: "absolute", top: -size * 0.5, left: sweep, width: size * 0.25, height: size * 2, background: "rgba(255,255,255,0.35)", transform: "rotate(25deg)" }} />
          {mono ? (
            <div style={{ position: "absolute", left: (size - logo) / 2, top: (size - logo) / 2, width: logo, height: logo, background: dark ? "#FFFFFF" : "#0B0A1F", maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }} />
          ) : (
            <Img src={src} style={{ position: "absolute", left: (size - logo) / 2, top: (size - logo) / 2, width: logo, height: logo, objectFit: "contain" }} />
          )}
        </div>
      </div>
      {label && name && (
        <div style={{ position: "absolute", left: -size * 0.5, width: size * 2, top: size * 1.28, display: "flex", justifyContent: "center" }}>
          <div style={{ fontFamily: FONTS.heading, fontWeight: 800, fontSize: size * 0.15, color: "#fff", background: "rgba(14,12,40,0.72)", border: `3px solid ${color}`, borderRadius: 999, padding: `${size * 0.02}px ${size * 0.08}px`, letterSpacing: 1 }}>{name}</div>
        </div>
      )}
    </div>
  );
};

/** Garis kecepatan ala anime (dipakai saat whip-pan). v = kekuatan 0..1, arah horizontal/vertikal. */
export const SpeedLines: React.FC<{ v: number; vertical?: boolean; color?: string }> = ({ v, vertical, color = "#ffffff" }) => {
  const f = useCurrentFrame();
  if (v <= 0.05) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: Math.min(1, v), mixBlendMode: "screen" }}>
      {Array.from({ length: 26 }, (_, i) => {
        const p = random(`sl${i}-${Math.floor(f / 2)}`);
        const len = 300 + random(`sll${i}`) * 700;
        const th = 2 + random(`slt${i}`) * 6;
        const pos = random(`slp${i}-${Math.floor(f / 2)}`);
        return vertical ? (
          <div key={i} style={{ position: "absolute", left: pos * W, top: p * HGT - len / 2, width: th, height: len, background: color, opacity: 0.55 }} />
        ) : (
          <div key={i} style={{ position: "absolute", top: pos * HGT, left: p * W - len / 2, height: th, width: len, background: color, opacity: 0.55 }} />
        );
      })}
    </AbsoluteFill>
  );
};

/** Finishing ilustrasi: vignette bertingkat berwarna + tekstur halftone + tekstur kertas. */
export const LensFinish: React.FC<{ vignette?: number; grain?: number }> = ({ vignette = 0.3, grain = 0.06 }) => {
  const f = useCurrentFrame();
  const v = (o: number) => `rgba(${SHADE},${(o * vignette).toFixed(3)})`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ mixBlendMode: "multiply", background: `radial-gradient(ellipse 85% 70% at 50% 46%, transparent 55%, ${v(0.4)} 78%, ${v(0.85)} 100%)` }} />
      {/* bayangan atas untuk header & bawah untuk subtitle */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,8,30,0.6) 0%, transparent 16%, transparent 58%, rgba(10,8,30,0.5) 78%, rgba(10,8,30,0.3) 100%)` }} />
      {/* halftone di area gelap (titik-titik komik) */}
      <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: 0.1, backgroundImage: "radial-gradient(circle, rgba(10,8,40,0.9) 28%, transparent 30%)", backgroundSize: "12px 12px", maskImage: "radial-gradient(ellipse 70% 58% at 50% 48%, transparent 50%, #000 95%)", WebkitMaskImage: "radial-gradient(ellipse 70% 58% at 50% 48%, transparent 50%, #000 95%)" }} />
      <svg width={W} height={HGT} style={{ position: "absolute", inset: 0, opacity: grain, mixBlendMode: "overlay" }}>
        <filter id="paper-n">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={3} seed={Math.floor(f / 4) % 6} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={HGT} filter="url(#paper-n)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Kurva bantu: naik di [a,b], turun di [c,d]. */
export const env = (t: number, a: number, b: number, c = 1e9, d = 1e9 + 1) => interpolate(t, [a, b, c, d], [0, 1, 1, 0], clamp);
export { ease, easeOut };
