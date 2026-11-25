import React from "react";
import { AbsoluteFill, Easing, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DanovaBadge } from "./characters";
import { LOGO_PATHS } from "./logo-paths";
import { B, CAPTION_TOP, CONTENT, H, HGT, LogoKey, SAFE, SAFE_BOX, Speaker, T, VO, W, clamp, shadow } from "./theme";

// ============================================================
// Motion helpers
// ============================================================
export const useIn = (delay = 0, damping = 18, stiffness = 130, mass = 0.8) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness, mass } });
};
export const usePop = (delay = 0) => useIn(delay, 12, 180, 0.7);
export const rise = (p: number, dist = 30): React.CSSProperties => ({ opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * dist}px)` });
export const popStyle = (p: number, rot = 0): React.CSSProperties => ({ opacity: Math.min(1, p * 2), transform: `scale(${p}) rotate(${(1 - p) * rot}deg)` });
export const float = (frame: number, amp = 8, speed = 30, phase = 0) => Math.sin(frame / speed + phase) * amp;
export const abs = (x: number, y: number, extra?: React.CSSProperties): React.CSSProperties => ({ position: "absolute", left: x, top: y, ...extra });

// ============================================================
// Primitives
// ============================================================
export const Chip: React.FC<{ children: React.ReactNode; at: number; bg?: string; color?: string; size?: number; dot?: string; style?: React.CSSProperties }> = ({
  children,
  at,
  bg = T.white,
  color = T.ink,
  size = 34,
  dot,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = usePop(at);
  if (frame < at) return null;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.35,
        padding: `${size * 0.4}px ${size * 0.66}px`,
        borderRadius: 999,
        background: bg,
        color,
        boxShadow: shadow(10),
        fontFamily: H,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1,
        whiteSpace: "nowrap",
        ...popStyle(p),
        ...style,
      }}
    >
      {dot && <span style={{ width: size * 0.36, height: size * 0.36, borderRadius: 99, background: dot, flexShrink: 0 }} />}
      {children}
    </div>
  );
};

export const Check: React.FC<{ size?: number; bg?: string }> = ({ size = 44, bg = T.green }) => (
  <div style={{ width: size, height: size, borderRadius: 99, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
      <path d="M5 12.5l4.2 4.2L19 7" stroke={T.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const Cross: React.FC<{ size?: number; bg?: string }> = ({ size = 44, bg = T.red }) => (
  <div style={{ width: size, height: size, borderRadius: 99, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke={T.white} strokeWidth={3.4} strokeLinecap="round" />
    </svg>
  </div>
);

// ============================================================
// Logo aplikasi — path resmi dari simple-icons (logo-paths.ts)
// ============================================================
type AnyLogo = LogoKey | "whatsapp" | "instagram";
const TILE: Record<AnyLogo, { bg: string; fg: string }> = {
  netflix: { bg: "#000000", fg: "#E50914" },
  spotify: { bg: "#121212", fg: "#1ED760" },
  youtube: { bg: "#FFFFFF", fg: "#FF0000" },
  applemusic: { bg: "linear-gradient(180deg,#FA5C70 0%,#FA243C 100%)", fg: "#FFFFFF" },
  duolingo: { bg: "#58CC02", fg: "#FFFFFF" },
  whatsapp: { bg: "#25D366", fg: "#FFFFFF" },
  instagram: { bg: "radial-gradient(circle at 30% 107%, #FDF497 0%, #FD5949 45%, #D6249F 60%, #285AEB 90%)", fg: "#FFFFFF" },
  canva: { bg: "linear-gradient(135deg,#00C4CC 0%,#7D2AE8 100%)", fg: "#FFFFFF" },
};

export const BrandLogo: React.FC<{ name: AnyLogo; size?: number; round?: boolean; style?: React.CSSProperties }> = ({ name, size = 120, round = false, style }) => {
  const t = TILE[name];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: round || name === "canva" ? 999 : size * 0.23,
        background: t.bg,
        boxShadow: `0 ${size * 0.03}px ${size * 0.08}px rgba(10,22,51,.12)`,
        border: name === "youtube" ? `1px solid ${T.line}` : undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...style,
      }}
    >
      {name === "canva" ? (
        <span style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive", fontStyle: "italic", fontWeight: 700, fontSize: size * 0.34, color: t.fg, transform: "translateY(-2%)" }}>
          Canva
        </span>
      ) : (
        <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24">
          <path d={LOGO_PATHS[name].path} fill={t.fg} />
        </svg>
      )}
    </div>
  );
};

/** HP tampak depan (untuk shot POV / insert layar). */
export const Phone: React.FC<{ width: number; height: number; screen?: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({
  width,
  height,
  screen = T.white,
  children,
  style,
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: width * 0.13,
      background: "linear-gradient(145deg,#2A3044,#10131C)",
      padding: width * 0.024,
      boxShadow: `0 18px 40px rgba(5,14,38,.18), inset 0 0 0 2px rgba(255,255,255,.08)`,
      ...style,
    }}
  >
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: width * 0.108, overflow: "hidden", background: screen }}>
      <div style={{ position: "absolute", top: width * 0.03, left: "50%", width: width * 0.26, height: width * 0.06, marginLeft: -width * 0.13, borderRadius: 99, background: "#0B0E16", zIndex: 20 }} />
      {children}
    </div>
  </div>
);

export const Sparkles: React.FC<{ at: number; x: number; y: number; color?: string; count?: number; spread?: number }> = ({ at, x, y, color = T.amber, count = 10, spread = 180 }) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 34) return null;
  const p = t / 34;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2 + i;
        const d = spread * (0.4 + 0.6 * Math.sqrt(p)) * (0.7 + (i % 3) * 0.15);
        const s = (1 - p) * (10 + (i % 3) * 5);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.cos(a) * d - s / 2,
              top: y + Math.sin(a) * d - s / 2,
              width: s,
              height: s,
              background: color,
              borderRadius: i % 2 ? 99 : 3,
              transform: `rotate(${45 + t * 6}deg)`,
              opacity: 1 - p * 0.6,
            }}
          />
        );
      })}
    </>
  );
};

// ============================================================
// Kamar Bila. night: 0 pagi .. 1 malam; sky: langit di jendela (bisa time-lapse)
// Komposisi simetris terhadap x=540: jendela di belakang Bila, rak kiri & kanan.
// ============================================================
export const Room: React.FC<{ night?: number; sky?: number; drift?: number }> = ({ night = 0, sky, drift = 0 }) => {
  const frame = useCurrentFrame();
  const s = sky ?? night;
  const wallTop = interpolateColors(night, [0, 1], [T.cream, "#1B2347"]);
  const wallBot = interpolateColors(night, [0, 1], [T.sand, "#131A38"]);
  const skyTop = interpolateColors(s, [0, 0.5, 1], ["#8EC2FF", "#F7A97B", "#0B1640"]);
  const skyBot = interpolateColors(s, [0, 0.5, 1], ["#DCEBFF", "#FFD9A0", "#263C8A"]);
  const sunY = interpolate(s, [0, 0.5, 1], [90, 230, 380]);
  const moonY = interpolate(s, [0.4, 1], [380, 80], clamp);
  const wood = interpolateColors(night, [0, 1], [T.wood, "#6B4A33"]);
  const woodTop = interpolateColors(night, [0, 1], [T.woodDeep, "#57392A"]);
  const shelf = interpolateColors(night, [0, 1], [T.woodDeep, "#57392A"]);
  const WX = 540 - 230;
  const WY = 260;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -900, right: -900, top: -900, bottom: -900, background: `linear-gradient(180deg, ${wallTop} 0%, ${wallTop} 45%, ${wallBot} 100%)` }} />
      {/* dekorasi dinding: bergeser `drift` px (parallax terhadap Bila & meja) */}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${drift}px)` }}>
      {/* jendela besar di belakang Bila */}
      <div style={abs(WX, WY, { width: 460, height: 520, borderRadius: 30, background: interpolateColors(night, [0, 1], ["#FFFFFF", "#2A3360"]), padding: 18, boxShadow: shadow(8, 0.06) })}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 16, overflow: "hidden", background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBot} 100%)` }}>
          <div style={abs(290, sunY, { width: 84, height: 84, borderRadius: 99, background: "#FFD27A", boxShadow: "0 0 70px #FFC24A", opacity: 1 - s })} />
          <div style={abs(70, moonY, { width: 60, height: 60, borderRadius: 99, background: "#F1F4FF", boxShadow: "0 0 40px rgba(241,244,255,.7)", opacity: s })} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} style={abs(20 + ((i * 61) % 380), 26 + ((i * 47) % 200), { width: 4, height: 4, borderRadius: 9, background: "#fff", opacity: s * (0.5 + 0.5 * Math.sin(frame / 6 + i)) })} />
          ))}
          <div style={abs(((frame * 0.5) % 560) - 140, 120, { width: 130, height: 36, borderRadius: 99, background: "rgba(255,255,255,.85)", opacity: 1 - s })} />
          {/* siluet gedung */}
          <svg width={424} height={160} viewBox="0 0 424 160" style={{ position: "absolute", bottom: 0, left: 0 }}>
            <path d="M0 160 V90 H40 V60 H80 V100 H120 V40 H170 V80 H210 V55 H250 V95 H300 V30 H350 V85 H390 V65 H424 V160 Z" fill={interpolateColors(s, [0, 1], ["#BFD3F2", "#0A1336"])} />
          </svg>
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 12, marginLeft: -6, background: interpolateColors(night, [0, 1], ["#FFFFFF", "#2A3360"]) }} />
        </div>
      </div>
      {/* gorden */}
      {[WX - 70, WX + 460 - 30].map((x, i) => (
        <div key={i} style={abs(x, WY - 30, { width: 100, height: 640, borderRadius: "0 0 50px 50px", background: interpolateColors(night, [0, 1], [i ? "#E9D3B6" : "#E2C8A6", "#3A3358"]) })} />
      ))}
      <div style={abs(WX - 100, WY - 44, { width: 660, height: 18, borderRadius: 99, background: shelf })} />
      {/* lampu tumblr */}
      {Array.from({ length: 11 }).map((_, i) => {
        const x = WX - 60 + i * 58;
        const y = WY - 10 + Math.sin((i / 10) * Math.PI) * 40;
        const on = 0.55 + 0.45 * Math.sin(frame / 9 + i * 1.7);
        return <div key={i} style={abs(x, y, { width: 14, height: 20, borderRadius: 99, background: "#FFD58A", boxShadow: `0 0 ${16 + night * 26}px rgba(255,190,90,${on * (0.4 + night * 0.6)})` })} />;
      })}
      {/* rak kiri: tanaman + buku */}
      <div style={abs(-20, 700, { width: 230, height: 16, borderRadius: 8, background: shelf })} />
      <div style={abs(40, 612, { width: 66, height: 88, borderRadius: "12px 12px 18px 18px", background: "#F4EEE6" })} />
      {[[-26, -8], [0, -14], [24, -4], [-12, -20], [12, -22]].map(([dx, r], i) => (
        <div key={i} style={abs(58 + dx, 530, { width: 30, height: 90, borderRadius: "50% 50% 50% 50% / 70% 70% 30% 30%", background: i % 2 ? "#6BAF7F" : "#4C9466", transform: `rotate(${r + Math.sin(frame / 30 + i) * 3}deg)`, transformOrigin: "50% 100%" })} />
      ))}
      {[T.blue, T.hijab, T.dress].map((c, i) => (
        <div key={i} style={abs(126 + i * 26, 610 + (i % 2) * 12, { width: 22, height: 90 - (i % 2) * 12, borderRadius: 4, background: c })} />
      ))}
      {/* rak kanan: bingkai foto + jam */}
      <div style={abs(870, 700, { width: 230, height: 16, borderRadius: 8, background: shelf })} />
      <div style={abs(900, 590, { width: 90, height: 110, borderRadius: 10, background: T.white, padding: 8, boxShadow: shadow(4, 0.05) })}>
        <div style={{ width: "100%", height: "100%", borderRadius: 6, background: `linear-gradient(160deg, ${T.blueLight}, ${T.hijab})` }} />
      </div>
      </div>
      {/* meja */}
      <div style={abs(-900, 1150, { width: W + 1800, height: 40, borderRadius: 14, background: woodTop })} />
      <div style={abs(-900, 1180, { width: W + 1800, height: HGT - 1180 + 900, background: wood })} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,190,110,.22) 0%, rgba(255,190,110,0) 55%)", opacity: night }} />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.35 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 55%, rgba(5,10,30,${strength}) 100%)`, pointerEvents: "none" }} />
);

// ============================================================
// Subtitle = motion text: kata muncul satu per satu, kata aktif membesar & berwarna (tanpa kotak)
// ============================================================
type Page = { words: string[]; start: number; times: number[] };
const paginate = (text: string, times: number[], max = 28): Page[] => {
  const words = text.split(" ");
  const pages: Page[] = [];
  let cur: Page = { words: [], start: times[0], times: [] };
  words.forEach((w, i) => {
    const len = [...cur.words, w].join(" ").length;
    const prev = cur.words[cur.words.length - 1] ?? "";
    const softBreak = cur.words.length > 0 && len > max * 0.5 && /[.?!]$/.test(prev);
    if (cur.words.length > 0 && (len > max || softBreak)) {
      pages.push(cur);
      cur = { words: [], start: times[i], times: [] };
    }
    cur.words.push(w);
    cur.times.push(times[i]);
  });
  pages.push(cur);
  return pages;
};

const SPEAKER: Record<Speaker, { name: string; color: string }> = {
  bila: { name: "Bila", color: T.amberDeep },
  danova: { name: "Danova", color: T.blue },
};

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const l = VO.find((v) => frame >= v.from - 3 && frame < v.from + v.frames + 8);
  if (!l) return null;
  const times = l.words.map((t) => l.from + t);
  const pages = paginate(l.text, times, 24);
  const pi = Math.max(0, pages.findIndex((p, i) => frame >= p.start - 3 && (i === pages.length - 1 || frame < pages[i + 1].start - 3)));
  const page = pages[pi];
  const sp = SPEAKER[l.speaker];
  const accent = l.speaker === "danova" ? T.electric : T.amber;
  const out = interpolate(frame, [l.from + l.frames + 2, l.from + l.frames + 8], [1, 0], clamp);
  const labelIn = interpolate(frame, [l.from - 3, l.from + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const size = 66;
  // teks putih tebal dengan outline gelap: terbaca di latar terang maupun gelap
  const stroke = "0 0 2px rgba(5,14,38,.95), 0 3px 0 rgba(5,14,38,.9), 0 6px 18px rgba(5,14,38,.55), 2px 0 0 rgba(5,14,38,.9), -2px 0 0 rgba(5,14,38,.9), 0 -2px 0 rgba(5,14,38,.9)";
  return (
    <div
      style={{
        position: "absolute",
        top: CAPTION_TOP - 40,
        left: CONTENT.x,
        width: CONTENT.w,
        height: HGT - SAFE.bottom - CAPTION_TOP + 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        zIndex: 40,
        opacity: out,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, opacity: labelIn, transform: `translateY(${(1 - labelIn) * 12}px)` }}>
        {l.speaker === "danova" ? <DanovaBadge size={34} /> : <div style={{ width: 12, height: 12, borderRadius: 99, background: accent, boxShadow: `0 0 0 4px rgba(5,14,38,.6)` }} />}
        <span style={{ fontFamily: H, fontWeight: 800, fontSize: 26, letterSpacing: 5, textTransform: "uppercase", color: accent, textShadow: stroke }}>{sp.name}</span>
      </div>
      <div style={{ textAlign: "center", lineHeight: 1.08, fontFamily: H, fontWeight: 800, fontSize: size, letterSpacing: -1 }}>
        {page.words.map((w, i) => {
          const t = page.times[i];
          const p = interpolate(frame, [t - 2, t + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
          const next = page.times[i + 1] ?? l.from + l.frames;
          const active = frame >= t - 1 && frame < next;
          const bump = active ? interpolate(frame, [t - 1, t + 3, t + 9], [1, 1.14, 1.06], clamp) : 1;
          if (frame < t - 2) return null; // kata yang belum diucapkan tidak memakan tempat -> baris selalu di tengah
          return (
            <span
              key={`${pi}-${i}`}
              style={{
                display: "inline-block",
                margin: "0 15px",
                color: active ? accent : T.white,
                textShadow: stroke,
                opacity: Math.min(1, p * 1.5),
                transform: `translateY(${(1 - p) * 26}px) scale(${(0.7 + p * 0.3) * bump}) rotate(${(1 - p) * -6}deg)`,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================
// Panduan safe area (preview saja — props showSafeArea)
// ============================================================
export const SafeAreaGuide: React.FC = () => {
  const zone = (style: React.CSSProperties, label: string) => (
    <div
      style={{
        position: "absolute",
        background: "repeating-linear-gradient(45deg, rgba(240,68,58,.28) 0 14px, rgba(240,68,58,.14) 14px 28px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontFamily: B,
        fontWeight: 700,
        fontSize: 24,
        textShadow: "0 1px 3px rgba(0,0,0,.6)",
        ...style,
      }}
    >
      {label}
    </div>
  );
  return (
    <AbsoluteFill style={{ zIndex: 100, pointerEvents: "none" }}>
      {zone({ left: 0, top: 0, width: W, height: SAFE.top }, "UI atas (username, tombol)")}
      {zone({ left: 0, top: HGT - SAFE.bottom, width: W, height: SAFE.bottom }, "Caption, musik, tombol aplikasi")}
      {zone({ left: W - SAFE.right, top: SAFE.top, width: SAFE.right, height: HGT - SAFE.top - SAFE.bottom, writingMode: "vertical-rl" }, "Like · Komen · Share")}
      {zone({ left: 0, top: SAFE.top, width: SAFE.left, height: HGT - SAFE.top - SAFE.bottom }, "")}
      <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top, width: SAFE_BOX.w, height: SAFE_BOX.h, border: "3px dashed #00E676", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: CONTENT.x, top: SAFE.top, width: CONTENT.w, height: SAFE_BOX.h, border: "2px dashed #38D6FF", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: W / 2 - 1, top: SAFE.top, width: 2, height: SAFE_BOX.h, background: "rgba(56,214,255,.5)" }} />
      <div style={{ position: "absolute", left: SAFE.left, top: CAPTION_TOP, width: SAFE_BOX.w, borderTop: "2px dashed #FFB020" }} />
    </AbsoluteFill>
  );
};
