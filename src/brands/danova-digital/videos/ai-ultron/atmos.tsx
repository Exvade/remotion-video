import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Img } from "remotion";
import { brandFile } from "../../../../shared/assets";
import { SceneKey, lineAt } from "./theme";

// ============================================================
// Latar suasana + pencahayaan per scene (sinematik flat, bukan HUD).
// `Atmos`    = latar penuh layar (langit/ruangan, siluet, berkas cahaya, lantai, debu).
// `Lighting` = overlay cahaya di atas karakter (key light, rim, vignette, kilat).
// ============================================================

type Cfg = {
  sky: [string, string, string];
  sun: { x: number; y: number; r: number; c: string; a: number };
  floor: [string, string];
  horizon: number;
  shaft: string;
  kind: "room" | "workshop" | "studio" | "stage" | "storm" | "city" | "lab" | "dawn" | "dusk";
  key: string; // warna key light
};

const CFG: Record<SceneKey, Cfg> = {
  hook: { sky: ["#1B1536", "#2A1C44", "#0E0B1C"], sun: { x: 300, y: 700, r: 700, c: "#FFB566", a: 0.28 }, floor: ["#1A1228", "#0A0712"], horizon: 1060, shaft: "#FFC98A", kind: "room", key: "#FFB566" },
  tony: { sky: ["#10202E", "#1A2F3F", "#091119"], sun: { x: 540, y: 560, r: 760, c: "#FFB347", a: 0.3 }, floor: ["#1B2A36", "#0A1117"], horizon: 1000, shaft: "#FFC067", kind: "workshop", key: "#FFB347" },
  power: { sky: ["#1E5B8F", "#3B87B8", "#12304F"], sun: { x: 800, y: 380, r: 820, c: "#FFF1B8", a: 0.42 }, floor: ["#173B5C", "#0B1F36"], horizon: 1060, shaft: "#FFF4C8", kind: "studio", key: "#FFF1B8" },
  roster: { sky: ["#1A1240", "#2A1B66", "#0B0720"], sun: { x: 540, y: 520, r: 780, c: "#8B7BFF", a: 0.35 }, floor: ["#241752", "#0A0620"], horizon: 1010, shaft: "#B6A8FF", kind: "stage", key: "#B6A8FF" },
  ultron: { sky: ["#200509", "#40080F", "#0A0204"], sun: { x: 540, y: 560, r: 820, c: "#FF2B3A", a: 0.42 }, floor: ["#2A070C", "#0A0204"], horizon: 1080, shaft: "#FF4B55", kind: "storm", key: "#FF3B48" },
  ask: { sky: ["#0D0F26", "#2A0F2E", "#07060F"], sun: { x: 540, y: 960, r: 760, c: "#FF3D57", a: 0.3 }, floor: ["#14122A", "#07060F"], horizon: 1060, shaft: "#FF6B7A", kind: "city", key: "#FF6B7A" },
  think: { sky: ["#0A2230", "#0F3A4A", "#061018"], sun: { x: 540, y: 600, r: 760, c: "#38E0FF", a: 0.26 }, floor: ["#0B2A38", "#050E14"], horizon: 1070, shaft: "#7FEAFF", kind: "lab", key: "#7FEAFF" },
  verdict: { sky: ["#3B2A5E", "#C0603E", "#FFC26B"], sun: { x: 540, y: 1000, r: 840, c: "#FFE08A", a: 0.55 }, floor: ["#2A1D3E", "#120B1E"], horizon: 1080, shaft: "#FFE9A8", kind: "dawn", key: "#FFD98A" },
  cta: { sky: ["#0C1030", "#1C2468", "#3A2E7A"], sun: { x: 975, y: 370, r: 700, c: "#BFD0FF", a: 0.3 }, floor: ["#141A4A", "#080B22"], horizon: 1070, shaft: "#BFD0FF", kind: "dusk", key: "#BFD0FF" },
};

const rnd = (i: number) => ((i * 9301 + 49297) % 233280) / 233280;

const Skyline: React.FC<{ f: number; y: number; seed: number; color: string; win: string; h: number; lit?: number }> = ({ f, y, seed, color, win, h, lit = 0.35 }) => {
  let x = -20;
  const els: React.ReactNode[] = [];
  let i = 0;
  while (x < 1100) {
    const w = 70 + rnd(seed + i) * 110;
    const bh = h * (0.4 + rnd(seed + i + 50) * 0.9);
    els.push(<rect key={`b${i}`} x={x} y={y - bh} width={w} height={bh + 4} fill={color} />);
    for (let wy = y - bh + 18; wy < y - 14; wy += 26) {
      for (let wx = x + 10; wx < x + w - 14; wx += 22) {
        const k = rnd(seed + wx * 3 + wy);
        if (k < lit) els.push(<rect key={`w${i}-${wx}-${wy}`} x={wx} y={wy} width={9} height={12} fill={win} opacity={0.35 + 0.6 * Math.abs(Math.sin(f / 40 + k * 20))} />);
      }
    }
    x += w + 4;
    i++;
  }
  return <>{els}</>;
};

const Ruins: React.FC<{ y: number; seed: number; color: string }> = ({ y, seed, color }) => {
  let x = -20;
  const pts: string[] = [`-20,${y + 6}`];
  let i = 0;
  while (x < 1100) {
    const w = 50 + rnd(seed + i) * 90;
    const bh = 90 + rnd(seed + i + 9) * 300;
    const slant = (rnd(seed + i + 3) - 0.5) * 60;
    pts.push(`${x},${y - bh}`, `${x + w * 0.5},${y - bh - slant}`, `${x + w},${y - bh * 0.6}`);
    x += w;
    i++;
  }
  pts.push(`1100,${y + 6}`);
  return <polygon points={pts.join(" ")} fill={color} />;
};

export const Atmos: React.FC<{ k: SceneKey }> = ({ k }) => {
  const f = useCurrentFrame();
  const c = CFG[k];
  const hz = c.horizon;
  const sway = Math.sin(f / 70) * 22;
  const pulse = 0.85 + 0.15 * Math.sin(f / 18);
  const lightning = k === "ultron" ? (f % 97 < 3 ? 0.55 : f % 61 < 2 ? 0.3 : 0) : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* langit / dinding */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.sky[0]} 0%, ${c.sky[1]} ${(hz / 1920) * 100}%, ${c.sky[2]} 100%)` }} />
      {/* sumber cahaya utama */}
      <div style={{ position: "absolute", left: c.sun.x - c.sun.r, top: c.sun.y - c.sun.r, width: c.sun.r * 2, height: c.sun.r * 2, borderRadius: "50%", background: `radial-gradient(circle, ${c.sun.c} 0%, ${c.sun.c}00 62%)`, opacity: c.sun.a * pulse }} />

      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* siluet per jenis */}
        {c.kind === "city" && (
          <>
            <Skyline f={f} y={hz} seed={11} color="#0B0A1C" win="#FFB86B" h={520} lit={0.3} />
            <Skyline f={f} y={hz + 10} seed={77} color="#06050F" win="#FF6B7A" h={340} lit={0.22} />
          </>
        )}
        {c.kind === "storm" && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={(i * 330 + f * 0.4) % 1500 - 200} cy={230 + (i % 2) * 120} rx={360} ry={90} fill="#12030A" opacity={0.75} />
            ))}
            <Ruins y={hz} seed={5} color="#0F0306" />
            <Ruins y={hz + 12} seed={31} color="#050102" />
          </>
        )}
        {c.kind === "dawn" && (
          <>
            <circle cx={540} cy={hz + 80 - Math.min(f, 120) * 3.3} r={110} fill="#FFF0B0" opacity={0.92} />
            <path d={`M-20 ${hz} Q200 ${hz - 160} 460 ${hz - 40} T1100 ${hz - 90} V${hz + 20} H-20Z`} fill="#4A2D55" />
            <path d={`M-20 ${hz + 20} Q300 ${hz - 70} 640 ${hz + 4} T1100 ${hz - 20} V${hz + 40} H-20Z`} fill="#2D1B42" />
          </>
        )}
        {c.kind === "dusk" && (
          <>
            {Array.from({ length: 46 }, (_, i) => (
              <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 99) * 900} r={1.4 + rnd(i + 5) * 2.2} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 30 + i))} />
            ))}
            <circle cx={975} cy={372} r={52} fill="#EAF0FF" opacity={0.95} />
            <circle cx={958} cy={362} r={52} fill={c.sky[1]} opacity={0.5} />
            <Skyline f={f} y={hz} seed={19} color="#0A0E2E" win="#FFD98A" h={300} lit={0.25} />
          </>
        )}
        {c.kind === "workshop" && (
          <>
            {[0, 1].map((r) => (
              <g key={r}>
                <rect x={60} y={420 + r * 250} width={960} height={14} fill="#3A2A1C" />
                {Array.from({ length: 9 }, (_, i) => {
                  const w = 60 + rnd(i + r * 20) * 60;
                  const h = 70 + rnd(i + r * 7 + 3) * 90;
                  return <rect key={i} x={80 + i * 105} y={420 + r * 250 - h} width={w} height={h} rx={6} fill={["#2A3D4F", "#4A3626", "#33485C", "#5A4130"][i % 4]} />;
                })}
              </g>
            ))}
            {[220, 540, 860].map((x) => (
              <g key={x}>
                <rect x={x - 2} y={0} width={4} height={160} fill="#0A1117" />
                <path d={`M${x - 46} 200 L${x - 22} 160 H${x + 22} L${x + 46} 200Z`} fill="#1F2B36" />
                <ellipse cx={x} cy={202} rx={36} ry={8} fill="#FFE2A6" opacity={0.95} />
              </g>
            ))}
          </>
        )}
        {c.kind === "studio" && (
          <>
            <rect x={470} y={250} width={500} height={520} rx={24} fill="#8FD0F5" opacity={0.55} />
            <path d="M720 250V770M470 510H970" stroke="#1C4E7C" strokeWidth={12} />
            <rect x={470} y={250} width={500} height={520} rx={24} fill="none" stroke="#1C4E7C" strokeWidth={14} />
            <ellipse cx={120} cy={hz - 70} rx={110} ry={26} fill="#0C2038" opacity={0.7} />
            <path d={`M120 ${hz - 70} Q60 ${hz - 220} 20 ${hz - 330} Q110 ${hz - 250} 130 ${hz - 70}Z M130 ${hz - 70} Q190 ${hz - 200} 250 ${hz - 290} Q180 ${hz - 190} 140 ${hz - 70}Z`} fill="#2E9E6A" />
          </>
        )}
        {c.kind === "stage" && (
          <>
            <path d="M-20 0 Q160 380 120 1010 H-20Z" fill="#3A1F7A" />
            <path d="M1100 0 Q920 380 960 1010 H1100Z" fill="#3A1F7A" />
            <path d="M-20 0 Q60 380 40 1010" stroke="#5B35B8" strokeWidth={10} fill="none" />
            <path d="M1100 0 Q1020 380 1040 1010" stroke="#5B35B8" strokeWidth={10} fill="none" />
          </>
        )}
        {c.kind === "lab" && (
          <>
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${i ? 1000 : 0} 300)`}>
                <rect x={0} y={0} width={80} height={760} fill="#04121A" />
                {Array.from({ length: 12 }, (_, r) => (
                  <g key={r}>
                    <rect x={8} y={14 + r * 62} width={64} height={46} rx={6} fill="#0B2B38" />
                    <circle cx={22} cy={37 + r * 62} r={4} fill={Math.sin(f / 9 + r * 1.7 + i) > 0 ? "#38E0FF" : "#1A5666"} />
                    <circle cx={38} cy={37 + r * 62} r={4} fill={Math.sin(f / 13 + r + i * 3) > 0.2 ? "#7CFFB0" : "#1A5666"} />
                  </g>
                ))}
              </g>
            ))}
          </>
        )}
        {c.kind === "room" && (
          <>
            <rect x={640} y={300} width={330} height={400} rx={14} fill="#0E1030" />
            <rect x={654} y={314} width={302} height={372} rx={8} fill="#1E2A6A" />
            <circle cx={880} cy={400} r={36} fill="#FFF3D1" opacity={0.9} />
            <path d="M805 314V686M654 500H956" stroke="#0E1030" strokeWidth={10} />
          </>
        )}

        {/* berkas cahaya */}
        {[0, 1, 2].map((i) => {
          const x0 = c.sun.x - 260 + i * 260 + sway * (i % 2 ? 1 : -1);
          return (
            <polygon key={i} points={`${x0},0 ${x0 + 90},0 ${x0 + 520 - i * 120},${hz + 120} ${x0 + 160 - i * 90},${hz + 120}`} fill={c.shaft} opacity={(0.05 + 0.04 * Math.sin(f / 26 + i * 2)) * (k === "ultron" ? 1.4 : 1)} />
          );
        })}
      </svg>

      {/* lantai */}
      <div style={{ position: "absolute", left: 0, top: hz, width: 1080, height: 1920 - hz, background: `linear-gradient(180deg, ${c.floor[0]}, ${c.floor[1]})` }} />
      <div style={{ position: "absolute", left: 0, top: hz - 4, width: 1080, height: 8, background: `linear-gradient(90deg, transparent, ${c.shaft}55, transparent)` }} />
      {/* pantulan cahaya di lantai */}
      <div style={{ position: "absolute", left: 140, top: hz + 20, width: 800, height: 200, borderRadius: "50%", background: `radial-gradient(ellipse, ${c.sun.c}55, transparent 70%)`, opacity: 0.55 * pulse }} />
      {/* spot panggung */}
      {c.kind === "stage" &&
        [200, 540, 880].map((x, i) => (
          <polygon key={i} points={`${x - 30},0 ${x + 30},0 ${x + 210},${hz} ${x - 210},${hz}`} fill="#C9BFFF" opacity={0.07 + 0.05 * Math.sin(f / 20 + i)} />
        ))}

      {/* debu / partikel hangat */}
      {Array.from({ length: 28 }, (_, i) => {
        const sp = 0.2 + rnd(i) * 0.5;
        const y = (((1920 - ((f * sp + i * 170) % 1920)) % 1920) + 1920) % 1920;
        const x = rnd(i + 7) * 1080 + Math.sin(f / 50 + i) * 20;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2, borderRadius: 9, background: c.shaft, opacity: 0.1 + rnd(i + 3) * 0.2 }} />;
      })}

      {k === "ultron" && (
        <AbsoluteFill style={{ opacity: interpolate(f, [lineAt("13") - 10, lineAt("13") + 24], [0, 0.62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), mixBlendMode: "luminosity" }}>
          <Img src={brandFile("danova-digital", "images/ai-ultron/film/ultron-body.jpg")} style={{ position: "absolute", height: 2100, width: "auto", left: -1500 + Math.min(f, 400) * 0.5, top: -90 }} />
        </AbsoluteFill>
      )}
      {k === "ultron" && <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A050B88, #0A0204CC)", mixBlendMode: "multiply" }} />}
      {lightning > 0 && <AbsoluteFill style={{ background: "#FFD9DC", opacity: lightning }} />}
    </AbsoluteFill>
  );
};

/** Overlay pencahayaan di atas semua karakter. Letakkan di bawah caption/header. */
export const Lighting: React.FC<{ k: SceneKey }> = ({ k }) => {
  const f = useCurrentFrame();
  const c = CFG[k];
  const flick = k === "ultron" ? 0.75 + 0.25 * Math.sin(f / 5) : 1;
  const inO = interpolate(f, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: inO }}>
      {/* key light dari kiri atas */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 18% 22%, ${c.key}38, transparent 55%)`, mixBlendMode: "screen", opacity: flick }} />
      {/* rim/fill dari kanan bawah */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 88% 70%, ${c.shaft}20, transparent 50%)`, mixBlendMode: "screen" }} />
      {/* vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, transparent 52%, rgba(0,0,0,0.62) 100%)" }} />
      {/* butiran film halus */}
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0 1px, transparent 1px 3px)" }} />
    </AbsoluteFill>
  );
};
