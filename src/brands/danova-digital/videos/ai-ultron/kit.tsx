import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES, SceneKey, T, talking } from "./theme";
import { useSceneKey } from "./cinema";

export const FAR = 99999;

/** Taruh anak (karakter) dengan titik tengah-atas (cx, top) dan lebar w. */
export const Pos: React.FC<{ cx: number; top: number; w: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ cx, top, w, children, style }) => {
  const k = useSceneKey();
  const extra = style?.filter ? `${style.filter} ` : "";
  return <div style={{ position: "absolute", left: cx - w / 2, top, width: w, ...style, filter: `${extra}url(#lit-${k})` }}>{children}</div>;
};

/** 0..1 seberapa "bicara" narator di frame lokal scene `k` (untuk mulut karakter). */
export const useTalk = (k: SceneKey) => {
  const f = useCurrentFrame();
  const t = talking(SCENES[k].from + f);
  return t * (0.45 + 0.55 * Math.abs(Math.sin(f / 2.6)));
};

export const Ico: React.FC<{ d: string; size?: number; color?: string; sw?: number }> = ({ d, size = 64, color = T.electric, sw = 2.4 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
export const ICONS = {
  lock: "M7 11V8a5 5 0 0110 0v3M5 11h14v10H5z",
  check: "M5 12.5l4.2 4.2L19 7",
  x: "M6 6l12 12M18 6L6 18",
  share: "M4 12v7h16v-7M12 3v12M7 8l5-5 5 5",
  chat: "M4 5h16v11H9l-5 4z",
  warn: "M12 4L2 20h20zM12 10v5M12 18h.01",
  arrow: "M5 12h14M13 6l6 6-6 6",
} as const;

export const Person: React.FC<{ x: number; y: number; s?: number; color: string; opacity?: number }> = ({ x, y, s = 1, color, opacity = 1 }) => (
  <svg style={{ position: "absolute", left: x - 30 * s, top: y - 36 * s }} width={60 * s} height={72 * s} viewBox="0 0 60 72" opacity={opacity}>
    <circle cx={30} cy={16} r={13} fill={color} />
    <path d="M6 70c0-20 9-32 24-32s24 12 24 32z" fill={color} />
  </svg>
);

/** Latar ruangan. day=0: lampu & lantai (dinding dari Atmos); day=1: ruang siang yang menutup penuh. Oversize karena konten di-scale. */
export const Room: React.FC<{ day?: number; top?: number; floor?: number }> = ({ day = 0, floor = 1060 }) => {
  const f = useCurrentFrame();
  return day ? (
    <>
      <div style={{ position: "absolute", left: -300, top: -700, width: 1680, height: floor + 700, background: "linear-gradient(180deg, #5D93DA 0%, #8DB9EE 50%, #6FA0E0 100%)" }} />
      <div style={{ position: "absolute", left: -300, top: floor, width: 1680, height: 900, background: "linear-gradient(180deg, #5A4A3A, #2E241C)" }} />
      <div style={{ position: "absolute", left: -300, top: floor - 10, width: 1680, height: 12, background: "#E9DFD0" }} />
      <div style={{ position: "absolute", left: 600, top: -200, width: 700, height: floor + 200, background: "linear-gradient(100deg, #FFF6CC66, transparent 70%)", transform: `skewX(-14deg) translateX(${Math.sin(f / 60) * 14}px)` }} />
    </>
  ) : (
    <>
      <div style={{ position: "absolute", left: 60, top: floor - 120, width: 520, height: 120, borderRadius: "50%", background: "radial-gradient(ellipse, #FFB56655, transparent 70%)" }} />
      <div style={{ position: "absolute", left: -300, top: floor - 10, width: 1680, height: 900, background: "linear-gradient(180deg, #2A1A30, #0C0710)" }} />
      <div style={{ position: "absolute", left: -300, top: floor - 10, width: 1680, height: 10, background: "#FFC98A33" }} />
    </>
  );
};

export const Steam: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: x + i * 14 - 14, top: y - ((f * 1.2 + i * 14) % 40), width: 8, height: 24, borderRadius: 8, background: "#fff", opacity: 0.35 - ((f * 1.2 + i * 14) % 40) / 140 }} />
      ))}
    </>
  );
};
