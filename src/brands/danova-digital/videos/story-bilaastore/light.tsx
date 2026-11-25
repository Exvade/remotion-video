// ============================================================
// Lighting & atmosfer
//   <AmbientBg>   — latar "solid" yang hidup: gradasi + gumpalan cahaya bergerak + grain
//   <Grain>       — butir film halus (mengurangi kesan flat/digital)
//   <WindowLight> — berkas cahaya dari jendela + debu melayang (pagi hangat / malam dingin)
//   <LampLight>   — kerucut cahaya lampu (malam)
//   <ColorGrade>  — pewarnaan akhir per suasana
//   <CityDay>     — dunia Danova di siang hari: matahari tepat di belakang kepalanya (sorot "on the spot")
// ============================================================

import React from "react";
import { AbsoluteFill, interpolateColors, random, useCurrentFrame } from "remotion";
import { T, W } from "./theme";
import { abs } from "./ui";

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grainF">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(frame / 2) % 50} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainF)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Latar bergradasi yang bernapas. colors: [dasar atas, dasar bawah, cahaya 1, cahaya 2]. */
export const AmbientBg: React.FC<{ colors: [string, string, string, string]; grain?: number }> = ({ colors, grain = 0.06 }) => {
  const frame = useCurrentFrame();
  const [top, bot, g1, g2] = colors;
  const blob = (x: number, y: number, r: number, c: string, o: number): React.CSSProperties =>
    abs(x - r, y - r, { width: r * 2, height: r * 2, borderRadius: 999, background: `radial-gradient(circle, ${c} 0%, transparent 68%)`, opacity: o });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -400, background: `linear-gradient(170deg, ${top} 0%, ${bot} 100%)` }} />
      <div style={blob(260 + Math.sin(frame / 70) * 120, 420 + Math.cos(frame / 90) * 90, 620, g1, 0.75)} />
      <div style={blob(860 + Math.cos(frame / 80) * 110, 1250 + Math.sin(frame / 60) * 120, 700, g2, 0.6)} />
      <div style={blob(620 + Math.sin(frame / 50) * 160, 820, 420, g1, 0.35)} />
      <Grain opacity={grain} />
    </AbsoluteFill>
  );
};

/** Berkas cahaya dari jendela (jendela kamar ada di x 310..770, y 260..780). */
export const WindowLight: React.FC<{ night?: number; strength?: number }> = ({ night = 0, strength = 1 }) => {
  const frame = useCurrentFrame();
  const warm = interpolateColors(night, [0, 1], ["rgba(255,226,170,.55)", "rgba(150,185,255,.28)"]);
  const sway = Math.sin(frame / 60) * 0.03 + 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", opacity: strength }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={abs(330 + i * 140, 300, { width: 150, height: 1400, filter: "blur(26px)", transformOrigin: "50% 0", transform: `rotate(${-14 + i * 6}deg) scaleX(${sway})` })}>
          <div style={{ width: "100%", height: "100%", background: `linear-gradient(180deg, ${warm} 0%, transparent 85%)`, clipPath: "polygon(25% 0, 75% 0, 100% 100%, 0 100%)" }} />
        </div>
      ))}
      {/* debu melayang di berkas cahaya */}
      {Array.from({ length: 34 }).map((_, i) => {
        const life = 240;
        const k = (frame * (0.5 + random(`dl${i}`) * 0.6) + random(`do${i}`) * life) % life;
        const x = 300 + random(`dx${i}`) * 520 + Math.sin((frame + i * 20) / 30) * 18;
        const y = 320 + random(`dy${i}`) * 820 - k * 0.6;
        const s = 2 + random(`ds${i}`) * 4;
        return <div key={i} style={abs(x, y, { width: s, height: s, borderRadius: 9, background: "#FFF6E0", opacity: Math.sin((k / life) * Math.PI) * (0.8 - night * 0.4) })} />;
      })}
    </AbsoluteFill>
  );
};

/** Lampu hangat: titik cahaya + kerucut ke bawah. */
export const LampLight: React.FC<{ x: number; y: number; length?: number; width?: number; color?: string; strength?: number }> = ({
  x,
  y,
  length = 900,
  width = 700,
  color = "rgba(255,200,120,.55)",
  strength = 1,
}) => {
  const frame = useCurrentFrame();
  const flick = 0.96 + Math.sin(frame / 3.3) * 0.02 + Math.sin(frame / 7.1) * 0.02;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", opacity: strength * flick }}>
      <div style={abs(x - width / 2, y, { width, height: length, filter: "blur(30px)" })}>
        <div style={{ width: "100%", height: "100%", background: `linear-gradient(180deg, ${color} 0%, transparent 95%)`, clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)" }} />
      </div>
      <div style={abs(x - 220, y - 220, { width: 440, height: 440, borderRadius: 999, background: `radial-gradient(circle, ${color} 0%, transparent 65%)` })} />
    </AbsoluteFill>
  );
};

export const ColorGrade: React.FC<{ tint: string; strength?: number }> = ({ tint, strength = 0.2 }) => (
  <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light", opacity: strength, pointerEvents: "none" }} />
);

/**
 * Dunia Danova di siang hari. sunY = posisi kepala Danova (matahari tepat di belakangnya).
 * Langit cerah, kota berkabut, plaza — cahaya matahari menyorot tepat ke dia.
 */
export const CityDay: React.FC<{ sunY: number; ground?: number }> = ({ sunY, ground = 1150 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -700, right: -700, top: -900, height: ground + 900, background: "linear-gradient(180deg, #2F6BFF 0%, #6FA4FF 40%, #BFDBFF 72%, #FFF1D8 100%)" }} />
      {/* matahari = halo di belakang kepala */}
      <div style={abs(W / 2 - 700, sunY - 700, { width: 1400, height: 1400, borderRadius: 999, background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,247,220,.9) 7%, rgba(255,236,190,.45) 18%, rgba(255,236,190,0) 48%)" })} />
      {/* awan */}
      {[
        [80, 260, 1],
        [720, 180, 0.8],
        [420, 520, 0.6],
        [900, 620, 0.7],
      ].map(([x, y, s], i) => (
        <div key={i} style={abs(((x + frame * (0.25 + i * 0.08)) % 1500) - 300, y, { width: 260 * s, height: 70 * s, borderRadius: 99, background: "rgba(255,255,255,.75)", filter: "blur(4px)" })} />
      ))}
      {/* kota berkabut (dua lapis) */}
      <svg width={2480} height={560} viewBox="0 0 2480 560" style={{ position: "absolute", left: -700, top: ground - 520 }}>
        <path d="M0 560 V300 H140 V220 H230 V320 H330 V170 H420 V280 H520 V210 H610 V330 H700 V150 H790 V260 H900 V200 H980 V300 H1090 V180 H1170 V290 H1280 V160 H1370 V260 H1460 V210 H1570 V320 H1680 V170 H1760 V280 H1870 V200 H1960 V300 H2080 V230 H2180 V290 H2300 V190 H2480 V560 Z" fill="#A9C6F2" opacity={0.7} />
        <path d="M0 560 V380 H180 V320 H290 V400 H420 V300 H540 V390 H660 V340 H800 V420 H1600 V340 H1720 V390 H1850 V300 H1980 V400 H2110 V320 H2240 V380 H2480 V560 Z" fill="#86A9E2" />
      </svg>
      {/* plaza */}
      <div style={abs(-700, ground, { width: 2480, height: 1500, background: "linear-gradient(180deg, #C9D9F5 0%, #9DB5E3 40%, #7E98CF 100%)" })} />
      <div style={abs(-700, ground - 2, { width: 2480, height: 4, background: "rgba(255,255,255,.8)" })} />
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

/** Warna dasar dunia Danova untuk scene yang perlu kontras teks putih. */
export const DANOVA_SKY = T.blue;
