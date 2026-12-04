// ============================================================
// "AI: Jarvis atau Ultron?" v9 — ILUSTRASI FLAT 2D (vektor, digambar dari nol, bukan tracing).
// Referensi komposisi: foto di public/brands/danova-digital/images/ai-ultron/.
//
// Sistem cahaya: setiap bidang (facet) punya arah hadap `n` (derajat, 0 = kanan, -90 = atas).
// Warna bidang dihitung dari arah cahaya <Light a=...>: menghadap cahaya -> warna terang hangat,
// samping -> warna dasar, membelakangi -> warna bayangan dingin. 3 tingkat tegas (cel / flat).
// Menggerakkan `a` menggeser gelap-terang objek; `k` = seberapa menyala lampunya.
// ============================================================

import React, { createContext, useContext, useId } from "react";
import { FONTS } from "../../fonts";

// ---------------- warna ----------------
const hx = (h: string) => {
  const s = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
export const mix = (a: string, b: string, t: number) => {
  const A = hx(a);
  const B = hx(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, "0")).join("");
};

// ---------------- cahaya ----------------
export type Lt = { a: number; key: string; shade: string; k: number };
export const LightCtx = createContext<Lt>({ a: -60, key: "#FFE7B8", shade: "#191643", k: 1 });
export const Light: React.FC<{ v: Partial<Lt>; children: React.ReactNode }> = ({ v, children }) => {
  const p = useContext(LightCtx);
  return <LightCtx.Provider value={{ ...p, ...v }}>{children}</LightCtx.Provider>;
};

export const toneFor = (c: string, n: number, L: Lt, front = 0) => {
  const d = Math.cos(((n - L.a) * Math.PI) / 180) * (1 - front) + front * 0.25;
  const step = d > 0.42 ? 2 : d > -0.3 ? 1 : 0;
  const dark = mix(c, L.shade, 0.42);
  const mid = mix(c, L.shade, 0.16);
  const lit = mix(mix(c, "#ffffff", 0.12), L.key, 0.36);
  const col = [dark, mid, lit][step];
  return mix(mix(c, L.shade, 0.5), col, 0.45 + 0.55 * L.k);
};

type P = number[][];
export const pts = (a: P) => a.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
const mir = (a: P): P => a.map(([x, y]) => [-x, y]);
const mn = (n: number) => 180 - n;

/** Facet: poligon dengan warna dari cahaya. */
/**
 * Path poligon dengan SUDUT MEMBULAT: tiap sudut diganti kurva (radius R, maks. setengah sisi).
 * Semua bentuk ilustrasi memakai ini -> gaya flat yang lembut, tidak patah-patah.
 */
export const rpath = (p: P, R = 36) => {
  const n = p.length;
  const seg = (a: number[], b: number[], k: number) => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const t = Math.min(0.5, k / len);
    return [a[0] + dx * t, a[1] + dy * t];
  };
  let d = "";
  for (let i = 0; i < n; i++) {
    const P0 = p[(i - 1 + n) % n];
    const P1 = p[i];
    const P2 = p[(i + 1) % n];
    const a = seg(P1, P0, R);
    const b = seg(P1, P2, R);
    d += `${i === 0 ? "M" : "L"}${a[0].toFixed(1)},${a[1].toFixed(1)} Q${P1[0].toFixed(1)},${P1[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} `;
  }
  return d + "Z";
};
/** Radius sudut default (bisa diubah per kelompok). */
export const RoundCtx = createContext(34);
const rd = (p: P) => rpath(p, 14);

export const F: React.FC<{ p: P; n: number; c: string; front?: number; o?: number; R?: number }> = ({ p, n, c, front, o, R }) => {
  const L = useContext(LightCtx);
  const rr = useContext(RoundCtx);
  const fill = toneFor(c, n, L, front);
  // garis tepi tipis warna sama menutup celah antar-bidang di sudut yang dibulatkan
  return <path d={rpath(p, R ?? rr)} fill={fill} stroke={fill} strokeWidth={3} strokeLinejoin="round" opacity={o} />;
};
/** Facet + cerminannya (kiri-kanan). */
export const S: React.FC<{ p: P; n: number; c: string; front?: number; R?: number }> = (pr) => (
  <>
    <F {...pr} />
    <F {...pr} p={mir(pr.p)} n={mn(pr.n)} />
  </>
);
/** Balok dibelah dua bidang (sisi luar & dalam) -> tampak bervolume. TL,TR,BR,BL. */
export const Q: React.FC<{ q: P; c: string; nl: number; nr: number }> = ({ q, c, nl, nr }) => {
  const [tl, tr, br, bl] = q;
  const m1 = [(tl[0] + tr[0]) / 2, (tl[1] + tr[1]) / 2];
  const m2 = [(bl[0] + br[0]) / 2, (bl[1] + br[1]) / 2];
  return (
    <>
      <F p={[tl, m1, m2, bl]} n={nl} c={c} />
      <F p={[m1, tr, br, m2]} n={nr} c={c} />
    </>
  );
};

/** Sumber cahaya (emisif) flat: inti + 2 cincin transparan. */
export const Lamp: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 1 }) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r * 3.2} fill={c} opacity={0.12} />
      <circle cx={x} cy={y} r={r * 1.9} fill={c} opacity={0.28} />
      <circle cx={x} cy={y} r={r} fill={mix(c, "#ffffff", 0.55)} />
    </g>
  );

// ---------------- bentuk organik bervolume ----------------
/** Path elips. */
export const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`;
/** Kapsul (lengan/kaki) dari titik A ke B dengan lebar w (ujung membulat). */
export const cap = (x1: number, y1: number, x2: number, y2: number, w1: number, w2 = w1) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const nx = -Math.sin(a);
  const ny = Math.cos(a);
  const r1 = w1 / 2;
  const r2 = w2 / 2;
  const p = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;
  return `M${p(x1 + nx * r1, y1 + ny * r1)} L${p(x2 + nx * r2, y2 + ny * r2)} A${r2},${r2} 0 0,0 ${p(x2 - nx * r2, y2 - ny * r2)} L${p(x1 - nx * r1, y1 - ny * r1)} A${r1},${r1} 0 0,0 ${p(x1 + nx * r1, y1 + ny * r1)} Z`;
};
/** Persegi membulat. */
export const rr = (x: number, y: number, w: number, h: number, r: number) => rpath([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r);

/**
 * Bentuk bervolume ala ilustrasi flat: warna dasar + bayangan "bulan sabit" di sisi yang membelakangi
 * cahaya + kilau kecil di sisi terang. Arah bayangan mengikuti <Light a>, jadi ikut bergerak.
 * off = ketebalan bayangan (px lokal), hi = ukuran kilau (0 = tanpa kilau).
 */
export const Vol: React.FC<{ d: string; c: string; off?: number; hi?: number; hx?: number; hy?: number }> = ({ d, c, off = 26, hi = 0, hx = 0, hy = 0 }) => {
  const L = useContext(LightCtx);
  const id = useId().replace(/:/g, "");
  const dx = Math.cos((L.a * Math.PI) / 180);
  const dy = Math.sin((L.a * Math.PI) / 180);
  const base = mix(mix(c, L.shade, 0.12), L.key, 0.1 * L.k);
  const dark = mix(c, L.shade, 0.38 + 0.12 * (1 - L.k));
  const lit = mix(mix(c, "#ffffff", 0.22), L.key, 0.3);
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill={dark} />
      <g clipPath={`url(#${id})`}>
        <path d={d} fill={base} transform={`translate(${dx * off * 1.1} ${dy * off * 1.1})`} />
        {hi > 0 && <ellipse cx={hx + dx * hi * 1.4} cy={hy + dy * hi * 1.4} rx={hi} ry={hi * 0.6} fill={lit} opacity={0.35 + 0.55 * L.k} transform={`rotate(${L.a + 90} ${hx + dx * hi * 1.4} ${hy + dy * hi * 1.4})`} />}
      </g>
    </g>
  );
};

// =====================================================================
// FIGUR (bentuk organik, sendi menyambung)
// =====================================================================

export type MechV = "hero" | "ultron" | "android";
/** Titik penting Mech (koordinat lokal; pinggul = 0,0). */
export const MECH = { eyeL: [-40, -640], eyeR: [40, -640], core: [0, -380], head: [0, -650] } as const;

/** Robot / armor / android dengan anggota tubuh kapsul yang menyambung di sendi. */
export const Mech: React.FC<{ v: MechV; c1: string; c2: string; glow: string; eye?: number; core?: number; skin?: string }> = ({ v, c1, c2, glow, eye = 1, core = 1, skin = "#C23A48" }) => {
  const limb = v === "hero" ? c1 : c1;
  const joint = v === "android" ? c1 : c2;
  return (
    <g>
      {v === "android" && <Vol d="M-200,-470 Q0,-500 200,-470 Q300,100 340,640 L-340,640 Q-300,100 -200,-470 Z" c={c2} off={40} />}
      {/* kaki */}
      {[-1, 1].map((s) => (
        <g key={`leg${s}`}>
          <Vol d={cap(s * 72, 10, s * 80, 300, 118, 104)} c={limb} off={22} hi={14} hx={s * 60} hy={120} />
          <Vol d={ell(s * 80, 305, 48, 40)} c={joint} off={12} />
          <Vol d={cap(s * 80, 315, s * 86, 570, 104, 92)} c={v === "hero" ? c2 : limb} off={20} hi={12} hx={s * 70} hy={420} />
          <Vol d={rr(s * 86 - 75, 565, 150, 75, 34)} c={limb} off={14} />
        </g>
      ))}
      {/* panggul */}
      <Vol d={ell(0, -20, 140, 64)} c={v === "ultron" ? c2 : joint} off={16} />
      {/* lengan */}
      {[-1, 1].map((s) => (
        <g key={`arm${s}`}>
          <Vol d={cap(s * 248, -440, s * 282, -205, 96, 86)} c={limb} off={18} hi={12} hx={s * 255} hy={-360} />
          <Vol d={ell(s * 283, -195, 42, 38)} c={joint} off={10} />
          <Vol d={cap(s * 284, -185, s * 292, 20, 90, 80)} c={v === "hero" ? c2 : limb} off={18} hi={10} hx={s * 280} hy={-110} />
          <Vol d={ell(s * 294, 68, 52, 58)} c={limb} off={14} />
        </g>
      ))}
      {/* badan */}
      <Vol d="M-205,-505 Q0,-540 205,-505 Q240,-380 160,-255 Q150,-150 125,-60 Q0,-35 -125,-60 Q-150,-150 -160,-255 Q-240,-380 -205,-505 Z" c={c1} off={34} hi={40} hx={-70} hy={-440} />
      {v === "hero" && <Vol d="M-150,-250 Q0,-275 150,-250 Q140,-150 118,-62 Q0,-44 -118,-62 Q-140,-150 -150,-250 Z" c={c2} off={20} />}
      {[-200, -150, -105].map((y) => (
        <path key={y} d={rr(-95, y, 190, 10, 5)} fill="#000" opacity={0.15} />
      ))}
      {v === "ultron" && [-1, 1].map((s) => <Vol key={s} d={cap(s * 60, -430, s * 160, -400, 34)} c="#6A1424" off={6} />)}
      {/* bahu */}
      {[-1, 1].map((s) => (
        <Vol key={`sh${s}`} d={ell(s * 232, -455, 88, 72)} c={v === "ultron" ? c1 : joint} off={22} hi={18} hx={s * 220} hy={-480} />
      ))}
      {/* leher */}
      <Vol d={rr(-46, -560, 92, 80, 30)} c={v === "android" ? skin : c2} off={14} />
      {/* kepala */}
      {v === "hero" && (
        <>
          <Vol d={ell(0, -655, 112, 132)} c={c1} off={30} hi={26} hx={-40} hy={-730} />
          <Vol d="M-74,-700 Q0,-720 74,-700 Q78,-620 52,-560 Q0,-540 -52,-560 Q-78,-620 -74,-700 Z" c={c2} off={16} />
          {[-1, 1].map((s) => (
            <path key={s} d={cap(s * 58, -646, s * 20, -640, 16)} fill={mix(glow, "#ffffff", 0.6)} opacity={eye} />
          ))}
        </>
      )}
      {v === "ultron" && (
        <>
          {[-1, 1].map((s) => (
            <Vol key={s} d={`M${s * 100},-700 Q${s * 175},-770 ${s * 170},-660 Q${s * 160},-610 ${s * 110},-600 Z`} c={c1} off={10} />
          ))}
          <Vol d="M0,-810 Q115,-800 118,-690 Q118,-580 50,-520 Q0,-505 -50,-520 Q-118,-580 -118,-690 Q-115,-800 0,-810 Z" c={c1} off={30} hi={24} hx={-40} hy={-760} />
          <path d="M-92,-668 Q-45,-690 0,-676 Q45,-690 92,-668 Q60,-655 0,-660 Q-60,-655 -92,-668 Z" fill={c2} opacity={0.8} />
          <path d={rr(-44, -588, 88, 50, 18)} fill="#2A1018" />
          {[-24, -8, 8, 24].map((x) => (
            <path key={x} d={rr(x - 4, -580, 8, 34, 4)} fill={glow} opacity={0.7 * eye} />
          ))}
          {[-1, 1].map((s) => (
            <path key={s} d={`M${s * 76},-656 Q${s * 46},-650 ${s * 18},-638 Q${s * 40},-626 ${s * 64},-628 Q${s * 80},-640 ${s * 76},-656 Z`} fill={glow} opacity={eye} />
          ))}
        </>
      )}
      {v === "android" && (
        <>
          <Vol d={ell(0, -650, 104, 128)} c={skin} off={28} hi={24} hx={-40} hy={-720} />
          {[-1, 1].map((s) => (
            <path key={s} d={cap(s * 48, -760, s * 40, -610, 26, 18)} fill="#3F8A5E" opacity={0.9} />
          ))}
          <path d={rpath([[0, -724], [22, -694], [0, -664], [-22, -694]], 8)} fill="#FFD34D" />
          <Lamp x={0} y={-694} r={10} c="#FFE27A" o={0.8 * core} />
          {[-1, 1].map((s) => (
            <g key={s}>
              <ellipse cx={s * 38} cy={-640} rx={15} ry={9} fill="#F2F6FF" />
              <circle cx={s * 38} cy={-640} r={6} fill="#5A9BD8" />
            </g>
          ))}
          <path d="M-22,-582 Q0,-574 22,-582" fill="none" stroke="#6A1820" strokeWidth={5} strokeLinecap="round" />
        </>
      )}
      {/* inti dada */}
      {v !== "android" && <Lamp x={0} y={-380} r={30} c={glow} o={core} />}
      {v === "ultron" && <Lamp x={0} y={-160} r={14} c={glow} o={0.7 * core} />}
    </g>
  );
};

/** Manusia (bust): kepala oval di (0,0), tubuh sampai y=620. Proporsi realistis-kartun. */
export const Man: React.FC<{ skin?: string; hair?: string; shirt?: string; jacket?: string; glasses?: boolean; reactor?: number; mouth?: number }> = ({
  skin = "#E8A882",
  hair = "#2A1C16",
  shirt = "#1C2030",
  jacket,
  glasses,
  reactor = 0,
  mouth = 0,
}) => {
  const lip = mix(skin, "#7A2A2A", 0.45);
  const line = mix(skin, "#3A1A10", 0.55);
  return (
    <g>
      {/* tubuh: bahu membulat */}
      <Vol d="M-265,640 L-282,330 Q-276,210 -150,188 Q0,176 150,188 Q276,210 282,330 L265,640 Z" c={jacket ?? shirt} off={36} hi={30} hx={-170} hy={240} />
      {jacket && (
        <>
          <path d="M-62,190 L62,190 L36,640 L-36,640 Z" fill={shirt} />
          {[-1, 1].map((s) => (
            <path key={s} d={`M${s * 64},188 Q${s * 30},290 ${s * 18},430 L${s * 70},360 Q${s * 110},260 ${s * 120},200 Z`} fill={mix(jacket, "#000000", 0.18)} />
          ))}
          <path d="M-14,200 L14,200 L22,420 Q0,450 -22,420 Z" fill="#2A2640" />
        </>
      )}
      {/* leher */}
      <Vol d={rr(-46, 70, 92, 150, 34)} c={skin} off={22} />
      <path d="M-46,150 Q0,190 46,150 L46,120 Q0,150 -46,120 Z" fill={mix(skin, "#000000", 0.2)} opacity={0.5} />
      {!jacket && <path d="M-70,188 Q0,260 70,188" fill={mix(skin, "#000000", 0.06)} />}
      {reactor > 0 && (
        <>
          <circle cx={0} cy={330} r={46} fill="#0D2A3A" />
          <Lamp x={0} y={330} r={30} c="#6FE7FF" o={reactor} />
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={-4} y={292} width={8} height={12} rx={3} fill="#CFF7FF" opacity={0.8 * reactor} transform={`rotate(${i * 36} 0 330)`} />
          ))}
        </>
      )}
      {/* telinga */}
      {[-1, 1].map((s) => (
        <Vol key={s} d={ell(s * 108, 12, 22, 34)} c={skin} off={8} />
      ))}
      {/* kepala oval */}
      <Vol d="M0,-132 C70,-132 112,-84 112,-10 C112,62 70,128 0,134 C-70,128 -112,62 -112,-10 C-112,-84 -70,-132 0,-132 Z" c={skin} off={30} hi={22} hx={-50} hy={-70} />
      {/* rambut bervolume */}
      <Vol d="M-116,-6 C-132,-96 -84,-162 -6,-168 C78,-172 132,-118 118,-6 C110,-46 96,-70 70,-82 C40,-64 0,-78 -20,-92 C-50,-72 -80,-74 -98,-56 C-108,-40 -112,-24 -116,-6 Z" c={hair} off={18} hi={18} hx={-30} hy={-140} />
      {/* alis */}
      {[-1, 1].map((s) => (
        <path key={s} d={cap(s * 68, -38, s * 20, -44, 13, 10)} fill={hair} />
      ))}
      {/* mata */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 42} cy={-6} rx={15} ry={10} fill="#FAF6F0" />
          <circle cx={s * 40} cy={-5} r={7.5} fill="#2A1A14" />
          <circle cx={s * 38} cy={-8} r={2.5} fill="#ffffff" />
          <path d={`M${s * 58},-12 Q${s * 42},-22 ${s * 26},-12`} fill="none" stroke={line} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      {/* hidung */}
      <path d="M2,-4 Q14,34 4,46 Q-4,50 -12,44" fill="none" stroke={line} strokeWidth={5} strokeLinecap="round" />
      {/* kumis, mulut, jenggot */}
      <path d="M-46,72 Q-24,58 0,66 Q24,58 46,72 Q24,74 0,72 Q-24,74 -46,72 Z" fill={hair} />
      {mouth > 0.05 ? <ellipse cx={0} cy={86} rx={18} ry={4 + mouth * 9} fill="#5A1E22" /> : <path d="M-20,84 Q0,92 20,84" fill="none" stroke={lip} strokeWidth={6} strokeLinecap="round" />}
      <path d="M-24,100 Q0,96 24,100 Q22,128 0,138 Q-22,128 -24,100 Z" fill={hair} />
      {glasses && (
        <g fill="none" stroke="#1E1620" strokeWidth={7}>
          <circle cx={-42} cy={-6} r={31} />
          <circle cx={42} cy={-6} r={31} />
          <path d="M-11,-8 Q0,-16 11,-8 M-73,-12 L-106,-16 M73,-12 L106,-16" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Tangan menunjuk (dari bawah). Ujung telunjuk di (0,0). */
export const Hand: React.FC<{ skin?: string; sleeve?: string }> = ({ skin = "#E0A07A", sleeve = "#4A5A86" }) => (
  <g>
    <Vol d={cap(140, 300, 230, 760, 190, 210)} c={sleeve} off={26} />
    <Vol d={ell(110, 210, 110, 95)} c={skin} off={20} />
    <Vol d={cap(10, 10, 40, 170, 46, 50)} c={skin} off={10} />
    {[0, 1, 2].map((i) => (
      <Vol key={i} d={cap(80 + i * 42, 150, 92 + i * 42, 200, 44)} c={skin} off={8} />
    ))}
    <Vol d={cap(30, 230, -30, 190, 46)} c={skin} off={8} />
  </g>
);

// =====================================================================
// SET (latar + komposisi). Semua 1080x1920, koordinat = koordinat kamera (cover zoom 1 = seluruh set).
// =====================================================================

export const ART_W = 1080;
export const ART_H = 1920;
export const Svg: React.FC<{ children: React.ReactNode; bg: string }> = ({ children, bg }) => (
  <svg width={ART_W} height={ART_H} viewBox={`0 0 ${ART_W} ${ART_H}`} style={{ display: "block" }}>
    <rect width={ART_W} height={ART_H} fill={bg} />
    {children}
  </svg>
);

/** Lab Tony: 3 lemari armor + Tony di meja + layar kaca. */
export const LAB = { face: [540, 1050], reactor: [540, 1545], cases: [[200, 545], [540, 545], [880, 545]] as number[][] };
export const SetLab: React.FC<{ lit?: number; t?: number; reactor?: number }> = ({ lit = 1, t = 0, reactor = 1 }) => {
  const suits: [string, string, string][] = [
    ["#B8212E", "#E9B640", "#BFF3FF"],
    ["#9AA3B5", "#4B5266", "#BFF3FF"],
    ["#B8212E", "#E9B640", "#BFF3FF"],
  ];
  return (
    <Svg bg="#9FB4D2">
      {/* dinding terang + jendela siang */}
      <F p={[[0, 0], [1080, 0], [1080, 1160], [0, 1160]]} n={90} c="#A9BCD8" />
      <rect x={0} y={60} width={1080} height={70} fill="#E9F3FF" />
      {LAB.cases.map(([cx], i) => (
        <g key={i}>
          <F p={[[cx - 160, 150], [cx + 160, 150], [cx + 130, 190], [cx - 130, 190]]} n={90} c="#6F84AC" />
          <F p={[[cx - 160, 150], [cx - 130, 190], [cx - 130, 1010], [cx - 160, 1060]]} n={0} c="#6F84AC" />
          <F p={[[cx + 160, 150], [cx + 130, 190], [cx + 130, 1010], [cx + 160, 1060]]} n={180} c="#6F84AC" />
          <F p={[[cx - 130, 190], [cx + 130, 190], [cx + 130, 1010], [cx - 130, 1010]]} n={-90} c="#4E6290" front={1} />
          <rect x={cx - 120} y={196} width={240} height={14} fill="#E6F6FF" opacity={0.25 + 0.75 * lit} />
          <path d={rd([[cx - 120, 210], [cx + 120, 210], [cx + 150, 1010], [cx - 150, 1010]])} fill="#BFE8FF" opacity={0.1 * lit} />
          <g transform={`translate(${cx} 860) scale(0.5)`}>
            <Mech v="hero" c1={suits[i][0]} c2={suits[i][1]} glow={suits[i][2]} core={0.3 + 0.7 * lit} eye={0.3 + 0.7 * lit} />
          </g>
        </g>
      ))}
      {/* lantai */}
      <F p={[[0, 1160], [1080, 1160], [1080, 1920], [0, 1920]]} n={-90} c="#7E8FAE" />
      {/* Tony */}
      <g transform="translate(540 1050) scale(1.5)">
        <Man shirt="#1A1E2C" reactor={reactor} />
      </g>
      {/* layar kaca hologram */}
      <path d={rd([[690, 1210], [1040, 1150], [1040, 1600], [690, 1630]])} fill="#56E0FF" opacity={0.16 + 0.1 * Math.sin(t * 0.2)} />
      {[0, 1, 2, 3, 4].map((i) => (
        <polyline key={i} points={pts([[720, 1290 + i * 60], [800, 1270 + i * 60 + Math.sin(t * 0.1 + i) * 18], [900, 1300 + i * 55], [1010, 1250 + i * 60]])} fill="none" stroke="#7FF0FF" strokeWidth={4} opacity={0.6} />
      ))}
      <path d={rd([[690, 1210], [1040, 1150], [1040, 1600], [690, 1630]])} fill="none" stroke="#9FF4FF" strokeWidth={5} opacity={0.7} />
      {/* meja */}
      <F p={[[-20, 1640], [1100, 1600], [1100, 1680], [-20, 1720]]} n={-90} c="#8C97AE" />
      <F p={[[-20, 1720], [1100, 1680], [1100, 1920], [-20, 1920]]} n={90} c="#4A5470" />
      <F p={[[180, 1540], [460, 1540], [480, 1650], [160, 1660]]} n={-90} c="#6B4A34" />
    </Svg>
  );
};

/** Bola hologram Jarvis (emas) / Ultron (merah). */
export const ORB = { c: [540, 860], r: 330 };
export const SetOrb: React.FC<{ t: number; hot?: number; figure?: boolean }> = ({ t, hot = 0, figure = true }) => {
  const col = mix("#FFC23C", "#FF2A3D", hot);
  const col2 = mix("#FFE7A0", "#FF8A7A", hot);
  const [cx, cy] = ORB.c;
  const r = ORB.r;
  return (
    <Svg bg={mix("#4A3622", "#3A1420", hot)}>
      <circle cx={cx} cy={cy} r={900} fill={col} opacity={0.06} />
      <circle cx={cx} cy={cy} r={600} fill={col} opacity={0.07} />
      <circle cx={cx} cy={cy} r={r * 1.05} fill={col} opacity={0.08} />
      <g fill="none" stroke={col} strokeWidth={3}>
        {Array.from({ length: 9 }, (_, i) => {
          const ph = (i / 9) * Math.PI + t * 0.02;
          return <ellipse key={`m${i}`} cx={cx} cy={cy} rx={Math.abs(Math.cos(ph)) * r} ry={r} opacity={0.35 + 0.4 * Math.abs(Math.sin(ph))} />;
        })}
        {[-0.7, -0.35, 0, 0.35, 0.7].map((k) => (
          <ellipse key={`p${k}`} cx={cx} cy={cy + k * r} rx={Math.sqrt(1 - k * k) * r} ry={Math.sqrt(1 - k * k) * r * 0.18} opacity={0.5} />
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r * (1.35 + i * 0.22)} ry={r * (0.32 + i * 0.05)} fill="none" stroke={col2} strokeWidth={6 - i * 1.5} strokeDasharray={`${180 + i * 60} ${60 + i * 40}`} strokeDashoffset={t * (4 + i * 2) * (i % 2 ? -1 : 1)} transform={`rotate(${-18 + i * 22} ${cx} ${cy})`} opacity={0.8} />
      ))}
      {Array.from({ length: 40 }, (_, i) => {
        const a = i * 2.39 + t * 0.01;
        const rr = r * (0.2 + ((i * 37) % 80) / 100);
        return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr * 0.95} r={4 + (i % 3) * 2} fill={col2} opacity={0.8} />;
      })}
      <Lamp x={cx} y={cy} r={70} c={col} />
      {figure && (
        <Light v={{ k: 0.25, a: -90, key: col2 }}>
          <g transform="translate(250 1560) scale(1.05)">
            <Man shirt="#141418" />
          </g>
        </Light>
      )}
      <F p={[[0, 1700], [1080, 1680], [1080, 1920], [0, 1920]]} n={-90} c={mix("#6A5038", "#5A2030", hot)} />
    </Svg>
  );
};

/** Lorong server: perspektif satu titik, LED berkedip. */
export const SetHall: React.FC<{ t: number; lit?: number; night?: number; vpY?: number }> = ({ t, lit = 1, night = 0, vpY = 860 }) => {
  const vx = 540;
  const N = 9;
  const sc = (i: number) => 1 / (1 + i * 0.55);
  const X = (i: number, side: number) => vx + side * 620 * sc(i);
  const Yt = (i: number) => vpY - 980 * sc(i);
  const Yb = (i: number) => vpY + 900 * sc(i);
  const rack = mix("#6A7CA4", "#2A3658", night);
  return (
    <Svg bg={mix("#C8D4E8", "#2A3452", night)}>
      <F p={[[0, 0], [1080, 0], [X(N, 1), Yt(N)], [X(N, -1), Yt(N)]]} n={90} c={mix("#DCE4F2", "#3A4566", night)} />
      <F p={[[0, 1920], [1080, 1920], [X(N, 1), Yb(N)], [X(N, -1), Yb(N)]]} n={-90} c={mix("#B8C4DA", "#3A4668", night)} />
      {/* lampu atap */}
      {Array.from({ length: N }, (_, i) => (
        <polygon key={`c${i}`} points={pts([[vx - 120 * sc(i), Yt(i) + 30 * sc(i)], [vx + 120 * sc(i), Yt(i) + 30 * sc(i)], [vx + 100 * sc(i + 0.4), Yt(i + 0.4) + 30 * sc(i + 0.4)], [vx - 100 * sc(i + 0.4), Yt(i + 0.4) + 30 * sc(i + 0.4)]])} fill="#EAF6FF" opacity={lit * (1 - night * 0.9)} />
      ))}
      {/* garis lantai */}
      {Array.from({ length: N }, (_, i) => (
        <line key={`f${i}`} x1={X(i, -1)} y1={Yb(i)} x2={X(i, 1)} y2={Yb(i)} stroke="#ffffff" strokeOpacity={0.08} strokeWidth={4 * sc(i)} />
      ))}
      <rect x={X(N, -1)} y={Yt(N)} width={X(N, 1) - X(N, -1)} height={Yb(N) - Yt(N)} fill="#BFE6FF" opacity={0.25 + 0.6 * lit * (1 - night)} />
      {[-1, 1].map((side) =>
        Array.from({ length: N }, (_, j) => {
          const i = N - 1 - j;
          const a = i;
          const b = i + 0.82;
          const face: P = [[X(a, side), Yt(a) + 40 * sc(a)], [X(b, side), Yt(b) + 40 * sc(b)], [X(b, side), Yb(b)], [X(a, side), Yb(a)]];
          return (
            <g key={`${side}${i}`}>
              <F p={face} n={side < 0 ? 0 : 180} c={rack} />
              <F p={[[X(a, side), Yt(a) + 40 * sc(a)], [X(a, side * 1.15), Yt(a)], [X(a, side * 1.15), Yb(a) + 30 * sc(a)], [X(a, side), Yb(a)]]} n={side < 0 ? -60 : -120} c={rack} />
              {Array.from({ length: 14 }, (_, k) => {
                const u = (k + 1) / 15;
                const yA = Yt(a) + 40 * sc(a) + (Yb(a) - Yt(a) - 40 * sc(a)) * u;
                const yB = Yt(b) + 40 * sc(b) + (Yb(b) - Yt(b) - 40 * sc(b)) * u;
                const on = Math.sin(t * (0.15 + ((i * 7 + k) % 5) * 0.06) + i * 3 + k * 1.7) > -0.2;
                const c = (i + k) % 4 === 0 ? "#5BFFA8" : (i + k) % 7 === 0 ? "#FFB347" : "#3FB0FF";
                return (
                  <g key={k}>
                    <line x1={X(a, side)} y1={yA} x2={X(b, side)} y2={yB} stroke="#000" strokeOpacity={0.25} strokeWidth={3 * sc(a)} />
                    <circle cx={X(a + 0.15, side)} cy={yA + (yB - yA) * 0.15 - 8 * sc(a)} r={7 * sc(a)} fill={c} opacity={on ? 0.35 + 0.65 * Math.max(lit, night) : 0.15} />
                  </g>
                );
              })}
            </g>
          );
        }),
      )}
    </Svg>
  );
};

/** Chip FRIDAY di tangan. */
export const FRIDAY = { chip: [540, 900] };
export const SetFriday: React.FC<{ t: number; lit?: number }> = ({ t, lit = 1 }) => (
  <Svg bg="#2E6FB0">
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={(i * 263) % 1080} cy={200 + ((i * 419) % 1500)} r={60 + (i % 3) * 40} fill="#2F8CFF" opacity={0.12} />
    ))}
    <g transform="translate(540 900) rotate(-12)">
      <F p={[[-230, -330], [230, -330], [250, 350], [-210, 350]]} n={-90} c="#3B6FB8" front={0.5} />
      <F p={[[230, -330], [262, -300], [282, 372], [250, 350]]} n={0} c="#3B6FB8" />
      <F p={[[-210, 350], [250, 350], [282, 372], [-180, 372]]} n={90} c="#3B6FB8" />
      <rect x={-170} y={-60} width={340} height={360} fill="#0B2E5A" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M ${-150 + i * 42} 290 L ${-150 + i * 42} ${120 - (i % 3) * 40} L ${-120 + i * 30} ${30 - (i % 2) * 40} L ${-120 + i * 30} -40`} fill="none" stroke="#5FE4FF" strokeWidth={7} opacity={0.4 + 0.6 * lit * (0.6 + 0.4 * Math.sin(t * 0.2 + i))} />
      ))}
      <F p={[[-190, -300], [190, -300], [180, -120], [-180, -120]]} n={-90} c="#F2EEE4" front={0.8} />
      <text x={0} y={-180} textAnchor="middle" fontFamily={FONTS.heading} fontWeight={800} fontStyle="italic" fontSize={92} fill="#1C1C26" letterSpacing={6}>
        FRIDAY
      </text>
    </g>
    <g transform="translate(380 1250) rotate(-20) scale(1.5)">
      <Hand />
    </g>
  </Svg>
);

/** Kacamata EDITH di depan kota senja. */
export const EDITH = { lensL: [330, 920], lensR: [750, 920] };
export const SetEdith: React.FC<{ t: number; hud?: number }> = ({ t, hud = 1 }) => (
  <Svg bg="#5AA8E8">
    <defs>
      <linearGradient id="edith-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5AA8E8" />
        <stop offset="0.75" stopColor="#E4F2FA" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#edith-sky)" />
    {[[180, 330, 1], [800, 260, 1.2], [620, 560, 0.8]].map(([x, y, k], i) => (
      <g key={i} transform={`translate(${x + ((t * 0.5) % 200)} ${y}) scale(${k})`} opacity={0.95}>
        <Vol d={`${ell(0, 0, 110, 46)} ${ell(-70, 14, 70, 34)} ${ell(80, 12, 80, 36)} ${ell(10, -30, 66, 46)}`} c="#FFFFFF" off={14} />
      </g>
    ))}
    <Skyline y={1380} n={16} seed={4} hMin={160} hMax={380} c="#9DB8DA" win={0} winC="#fff" wMin={70} wMax={130} />
    <Skyline y={1500} n={10} seed={5} hMin={220} hMax={520} c="#6A86B4" win={0.25} winC="#E4F2FA" wMin={110} wMax={190} />
    <rect x={0} y={1500} width={1080} height={420} fill="#4A5A7E" />
    {/* kacamata */}
    <defs>
      <clipPath id="edith-lens">
        <path d="M150,820 L500,820 L480,1030 Q330,1080 180,1020 Z M580,820 L930,820 L900,1020 Q750,1080 600,1030 Z" />
      </clipPath>
    </defs>
    <F p={[[120, 790], [960, 790], [960, 830], [120, 830]]} n={-90} c="#22222E" />
    <path d="M150,820 L500,820 L480,1030 Q330,1080 180,1020 Z M580,820 L930,820 L900,1020 Q750,1080 600,1030 Z" fill="#0E1A2E" />
    <g clipPath="url(#edith-lens)">
      <polygon points="150,820 360,820 220,1080 150,1080" fill="#ffffff" opacity={0.12} />
      <polygon points="580,820 790,820 650,1080 580,1080" fill="#ffffff" opacity={0.12} />
      {[EDITH.lensL, EDITH.lensR].map(([x, y], i) => (
        <g key={i} opacity={hud} stroke="#6FE2FF" fill="none" strokeWidth={4}>
          <circle cx={x} cy={y} r={70 + 10 * Math.sin(t * 0.1)} strokeDasharray="20 12" transform={`rotate(${t * 2} ${x} ${y})`} />
          <circle cx={x} cy={y} r={120} opacity={0.5} />
          <path d={`M${x - 140},${y + 50} Q${x},${y - 60} ${x + 140},${y + 40}`} opacity={0.7} />
          <rect x={x + 40} y={y - 90} width={30} height={14} fill="#6FE2FF" />
        </g>
      ))}
    </g>
    <F p={[[480, 840], [600, 840], [590, 870], [490, 870]]} n={-90} c="#22222E" />
  </Svg>
);

/** Kerumunan menghadap panggung besar. */
export const SetCrowd: React.FC<{ t: number; screen?: string; beam?: string }> = ({ t, screen = "#FFC94A", beam = "#FFE7B8" }) => (
  <Svg bg="#5A4A80">
    <F p={[[0, 0], [1080, 0], [1080, 1000], [0, 1000]]} n={90} c="#6A5A92" />
    {/* layar panggung: bingkai + isi (orb AI berdenyut + cincin + baris data) */}
    <rect x={124} y={214} width={832} height={492} rx={28} fill="#2A2040" />
    <rect x={140} y={230} width={800} height={460} rx={20} fill={mix(screen, "#1A1030", 0.55)} />
    <circle cx={540} cy={440} r={190} fill={screen} opacity={0.18} />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={540} cy={440} rx={150 + i * 10} ry={150 - i * 45} fill="none" stroke={mix(screen, "#ffffff", 0.4)} strokeWidth={4} opacity={0.7} transform={`rotate(${t * (0.6 + i * 0.3) + i * 60} 540 440)`} />
    ))}
    <circle cx={540} cy={440} r={70 + 6 * Math.sin(t * 0.15)} fill={mix(screen, "#ffffff", 0.55)} />
    {[[190, 250], [700, 210], [190, 160], [760, 120]].map(([x, w], i) => (
      <rect key={i} x={i % 2 ? 940 - 50 - w : x} y={i < 2 ? 600 : 640} width={w * (0.6 + 0.4 * Math.abs(Math.sin(t * 0.05 + i)))} height={18} rx={9} fill={mix(screen, "#ffffff", 0.3)} opacity={0.6} />
    ))}
    {[200, 540, 880].map((x, i) => (
      <polygon key={i} points={pts([[x - 20, 0], [x + 20, 0], [x + 260 - i * 260, 1500], [x - 260 - i * 260 + 520, 1500]])} fill={beam} opacity={0.08 + 0.04 * Math.sin(t * 0.08 + i)} />
    ))}
    <rect x={0} y={900} width={1080} height={1020} fill="#7A62A6" />
    <rect x={0} y={900} width={1080} height={300} fill={beam} opacity={0.18} />
    <F p={[[0, 820], [1080, 820], [1080, 900], [0, 900]]} n={-90} c="#6A4A8A" />
    <F p={[[0, 900], [1080, 900], [1080, 1000], [0, 1000]]} n={90} c="#3A2752" />
    {[0, 1, 2, 3, 4].map((row) => {
      const s = 0.6 + row * 0.28;
      const y = 1080 + row * 190;
      const n = Math.round(9 - row);
      return Array.from({ length: n + 1 }, (_, i) => {
        const x = ((i + (row % 2) * 0.5) / n) * 1080 + Math.sin(t * 0.05 + i + row) * 3;
        return (
          <g key={`${row}-${i}`} transform={`translate(${x} ${y}) scale(${s})`}>
            <Vol d="M -150 300 L -140 110 Q -120 60 -40 52 L 40 52 Q 120 60 140 110 L 150 300 Z" c={["#3A5A9A", "#8A3A4A", "#3A7A6A", "#6A5A8A"][(i * 2 + row) % 4]} off={22} />
            <rect x={-30} y={30} width={60} height={34} fill="#120A1E" />
            <Vol d={ell(0, -6, 58, 66)} c={["#C98A62", "#8A5A3E", "#E0A880", "#6A4430"][(i + row) % 4]} off={18} />
            <Vol d={`M-60,10 C-68,-60 -32,-80 0,-80 C32,-80 68,-60 60,10 C50,40 28,50 0,50 C-28,50 -50,40 -60,10 Z`} c={["#2A1C16", "#4A3020", "#1A1418", "#6A4A2A"][(i * 3 + row) % 4]} off={10} />
          </g>
        );
      });
    })}
  </Svg>
);

/** Jaringan saraf (lapisan transparan). */
export const Neural: React.FC<{ t: number; c?: string; o?: number }> = ({ t, c = "#5FE4FF", o = 1 }) => {
  const cols = [3, 5, 5, 2];
  const nodes = cols.map((n, ci) => Array.from({ length: n }, (_, i) => [200 + ci * 230, 860 + (i - (n - 1) / 2) * 150]));
  return (
    <svg width={ART_W} height={ART_H} style={{ position: "absolute", inset: 0, opacity: o }}>
      {nodes.slice(0, -1).map((col, ci) =>
        col.map(([x, y], i) =>
          nodes[ci + 1].map(([x2, y2], j) => {
            const p = (t * 0.03 + i * 0.3 + j * 0.17 + ci * 0.5) % 1;
            return (
              <g key={`${ci}-${i}-${j}`}>
                <line x1={x} y1={y} x2={x2} y2={y2} stroke={c} strokeWidth={3} opacity={0.3} />
                <circle cx={x + (x2 - x) * p} cy={y + (y2 - y) * p} r={6} fill="#fff" opacity={0.8} />
              </g>
            );
          }),
        ),
      )}
      {nodes.flat().map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={34} fill={c} opacity={0.2} />
          <circle cx={x} cy={y} r={20} fill="#0A1A2E" stroke={c} strokeWidth={6} />
        </g>
      ))}
    </svg>
  );
};

/** Panel kontrol + saklar besar + tangan manusia. */
export const CONSOLE = { sw: [540, 1000] };
export const SetConsole: React.FC<{ t: number; on?: number; press?: number }> = ({ on = 0, press = 0 }) => (
  <Svg bg="#9AAECE">
    <F p={[[0, 0], [1080, 0], [1080, 600], [0, 600]]} n={90} c="#A8BAD6" />
    <F p={[[0, 600], [1080, 600], [1080, 1920], [0, 1920]]} n={-60} c="#5E729A" />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={90 + (i % 6) * 160} y={680 + Math.floor(i / 6) * 90} width={90} height={40} rx={8} fill={i % 3 ? "#3FB0FF" : "#FFB347"} opacity={0.35 + 0.4 * ((i * 7) % 3 === 0 ? 1 : 0.4)} />
    ))}
    <g transform="translate(540 1000)">
      <F p={[[-180, -140], [180, -140], [200, 160], [-200, 160]]} n={-90} c="#4A5A86" front={0.6} />
      <F p={[[-200, 160], [200, 160], [210, 200], [-210, 200]]} n={90} c="#4A5A86" />
      <rect x={-60} y={-100} width={120} height={220} rx={60} fill="#101828" />
      <g transform={`rotate(${-28 + 56 * on} 0 10)`}>
        <F p={[[-26, 10], [26, 10], [20, -150], [-20, -150]]} n={0} c="#C8D2E8" />
        <circle cx={0} cy={-160} r={40} fill={mix("#C8D2E8", "#5BFFA8", on)} />
      </g>
      <Lamp x={0} y={-160 + 0} r={0.1} c="#5BFFA8" o={0} />
    </g>
    <Lamp x={540} y={1250} r={24} c={on > 0.5 ? "#5BFFA8" : "#FF4A5A"} />
    <g transform={`translate(${600 - press * 30} ${1180 - press * 60}) rotate(-25) scale(1.6)`}>
      <Hand />
    </g>
  </Svg>
);

/** Bumi + kubah pelindung, Ultron menjulang di belakang. */
export const GLOBE = { c: [540, 1150], r: 360, eyeL: [494, 404], eyeR: [586, 404] };
export const SetGlobe: React.FC<{ t: number; shield?: string; menace?: number }> = ({ t, shield = "#5FE4FF", menace = 1 }) => (
  <Svg bg="#05060F">
    {Array.from({ length: 70 }, (_, i) => (
      <circle key={i} cx={(i * 337) % 1080} cy={(i * 761) % 1920} r={1.5 + (i % 3)} fill="#fff" opacity={0.5} />
    ))}
    <g transform="translate(540 1440) scale(1.15)" opacity={menace}>
      <Light v={{ k: 0.35 }}>
        <Mech v="ultron" c1="#5A6075" c2="#262A38" glow="#FF2A3D" />
      </Light>
    </g>
    <circle cx={540} cy={1150} r={400} fill={shield} opacity={0.12} />
    <circle cx={540} cy={1150} r={360} fill="#1E6FD0" />
    {[
      [[380, 1000], [500, 960], [560, 1050], [470, 1130], [390, 1100]],
      [[600, 1180], [720, 1150], [760, 1260], [680, 1340], [610, 1290]],
      [[300, 1200], [380, 1180], [420, 1280], [340, 1320]],
    ].map((p, i) => (
      <F key={i} p={p} n={-120} c="#3FA86A" />
    ))}
    <path d="M 540 790 A 360 360 0 0 1 540 1510 A 230 360 0 0 0 540 790 Z" fill="#0A1030" opacity={0.55} />
    <g fill="none" stroke={shield} strokeWidth={3} opacity={0.7}>
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse key={i} cx={540} cy={1150} rx={400 * Math.abs(Math.cos((i / 7) * Math.PI + t * 0.02))} ry={400} />
      ))}
      <circle cx={540} cy={1150} r={400} strokeWidth={6} />
    </g>
  </Svg>
);

/** Panggung mech besar (armor / Ultron / android) dengan latar industri. */
export const mechAt = (x: number, y: number, s: number, p: readonly number[]) => [x + p[0] * s, y + p[1] * s];
export const MECH_STAGE = { x: 540, y: 1290, s: 1.2 };
export const SetMech: React.FC<{ v: MechV; c1: string; c2: string; glow: string; bg?: string; eye?: number; core?: number; scene?: "lab" | "city" | "storm"; t?: number; bolt?: number }> = ({ v, c1, c2, glow, bg = "#5A6888", eye, core, scene = "lab", t = 0, bolt = 0 }) => (
  <Svg bg={bg}>
    {scene === "lab" &&
      Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <F p={[[i * 200 - 40, 0], [i * 200 + 60, 0], [i * 200 + 60, 1500], [i * 200 - 40, 1500]]} n={0} c={mix(bg, "#5A6A9A", 0.35)} />
          <F p={[[i * 200 + 60, 0], [i * 200 + 100, 0], [i * 200 + 100, 1500], [i * 200 + 60, 1500]]} n={180} c={mix(bg, "#5A6A9A", 0.35)} />
        </g>
      ))}
    {scene === "city" && (
      <>
        <rect width={1080} height={1920} fill={mix(bg, "#FF6A4E", 0.35)} />
        <Lamp x={820} y={520} r={90} c="#FF9A6A" o={0.8} />
        <Skyline y={1500} n={14} seed={7} hMin={200} hMax={620} c={mix(bg, "#2A0E1E", 0.45)} win={0.7} winC="#FF8A6A" wMin={90} wMax={170} />
      </>
    )}
    {scene === "storm" && (
      <>
        {[[200, 260, 1.4], [760, 200, 1.6], [520, 420, 1.2], [960, 520, 1]].map(([x, y, k], i) => (
          <g key={i} transform={`translate(${x + Math.sin(t * 0.02 + i) * 30} ${y}) scale(${k})`}>
            <Vol d={`${ell(0, 0, 150, 60)} ${ell(-90, 20, 90, 46)} ${ell(100, 16, 100, 50)} ${ell(10, -40, 90, 60)}`} c={mix(bg, "#8A6A9A", 0.35)} off={18} />
          </g>
        ))}
        {bolt > 0 && <path d="M190 0 L130 260 L190 260 L100 560 L160 560 L60 900" fill="none" stroke="#F4F7FF" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={bolt} />}
        <Skyline y={1500} n={14} seed={9} hMin={120} hMax={360} c={mix(bg, "#120610", 0.5)} win={0.4} winC="#FF8A6A" wMin={80} wMax={150} />
      </>
    )}
    <F p={[[0, 1500], [1080, 1500], [1080, 1920], [0, 1920]]} n={-90} c={mix(bg, "#7080A8", 0.3)} />
    <ellipse cx={540} cy={2060} rx={360} ry={40} fill="#000" opacity={0.4} />
    <g transform={`translate(${MECH_STAGE.x} ${MECH_STAGE.y}) scale(${MECH_STAGE.s})`}>
      <Mech v={v} c1={c1} c2={c2} glow={glow} eye={eye} core={core} />
    </g>
  </Svg>
);
/** Titik mata/inti mech di SetMech (koordinat set). */
export const MS = {
  eyeL: mechAt(MECH_STAGE.x, MECH_STAGE.y, MECH_STAGE.s, MECH.eyeL),
  eyeR: mechAt(MECH_STAGE.x, MECH_STAGE.y, MECH_STAGE.s, MECH.eyeR),
  core: mechAt(MECH_STAGE.x, MECH_STAGE.y, MECH_STAGE.s, MECH.core),
  head: mechAt(MECH_STAGE.x, MECH_STAGE.y, MECH_STAGE.s, MECH.head),
};

/** Potret pria berkacamata & jas (bagian kesimpulan). */
export const PORTRAIT = { face: [540, 820] };
export const SetPortrait: React.FC<{ t: number }> = ({ t }) => (
  <Svg bg="#E6D2B4">
    {Array.from({ length: 8 }, (_, i) => (
      <circle key={i} cx={(i * 211) % 1080} cy={180 + ((i * 337) % 900)} r={70 + (i % 3) * 50} fill="#FFFFFF" opacity={0.25 + 0.08 * Math.sin(t * 0.05 + i)} />
    ))}
    <g transform="translate(540 820) scale(3.1)">
      <Man jacket="#3A3550" shirt="#6A7FA8" glasses />
    </g>
  </Svg>
);

/** Orang bicara ke asisten AI (gelombang suara ke orb kecil). */
export const TALK = { mouth: [340, 1146], orb: [800, 640] };
export const SetTalk: React.FC<{ t: number; talk?: number }> = ({ t, talk = 1 }) => (
  <Svg bg="#D6E4F4">
    <F p={[[0, 0], [1080, 0], [1080, 1300], [0, 1300]]} n={90} c="#DCE8F6" />
    <F p={[[0, 1300], [1080, 1300], [1080, 1920], [0, 1920]]} n={-90} c="#9EB0CE" />
    <rect x={620} y={1200} width={420} height={260} rx={16} fill="#0E1A30" />
    <rect x={640} y={1220} width={380} height={220} rx={10} fill="#3FB0FF" opacity={0.35} />
    <g transform="translate(340 1060) scale(1.4)">
      <Man shirt="#E0E6F5" hair="#1A1410" skin="#C98A62" mouth={talk * (0.5 + 0.5 * Math.sin(t * 0.9))} />
    </g>
    <Lamp x={800} y={640} r={60} c="#3FD0FF" />
    {Array.from({ length: 14 }, (_, i) => {
      const x = 430 + i * 26;
      const y = 1146 - (i / 13) * 500;
      const h = (20 + 60 * Math.abs(Math.sin(t * 0.5 + i * 0.8))) * talk;
      return <rect key={i} x={x} y={y - h / 2} width={12} height={h} rx={6} fill="#7FE0FF" opacity={0.85} />;
    })}
  </Svg>
);

/** CLOSE-UP Tony di meja kerja: mengetik di keyboard, layar hologram di depan, wajah disinari layar. */
export const DESK = { face: [540, 640], reactor: [540, 1366], screen: [330, 1330], hands: [540, 1600] };
export const SetDesk: React.FC<{ t: number; screen?: number; typing?: number }> = ({ t, screen = 1, typing = 1 }) => {
  const sc = "#5FE4FF";
  return (
    <Svg bg="#8EA2C4">
      {/* latar lab terang: lemari armor & lampu bokeh */}
      <F p={[[0, 0], [1080, 0], [1080, 1250], [0, 1250]]} n={90} c="#9CB0D0" />
      {[130, 950].map((x, i) => (
        <g key={i} opacity={0.55}>
          <F p={[[x - 150, 120], [x + 150, 120], [x + 150, 1150], [x - 150, 1150]]} n={-90} c="#6A7EA8" front={1} R={30} />
          <g transform={`translate(${x} 900) scale(0.55)`}>
            <Mech v="hero" c1="#8A1A22" c2="#B88A30" glow="#BFF3FF" core={0.6} eye={0.6} />
          </g>
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} cx={(i * 173 + 60) % 1080} cy={150 + ((i * 271) % 500)} r={40 + (i % 3) * 22} fill={i % 2 ? "#FFC27A" : "#6FD8FF"} opacity={0.1} />
      ))}
      {/* Tony */}
      <g transform="translate(540 640) scale(2.2)">
        <Man shirt="#151A28" reactor={1} />
      </g>
      {/* cahaya layar di wajah & dada (screen) */}
      <ellipse cx={420} cy={700} rx={260} ry={320} fill={sc} opacity={0.12 * screen} />
      {/* meja */}
      <F p={[[-40, 1480], [1120, 1450], [1120, 1560], [-40, 1590]]} n={-90} c="#9AA4BC" R={20} />
      <F p={[[-40, 1590], [1120, 1560], [1120, 1920], [-40, 1920]]} n={90} c="#3C4660" R={10} />
      {/* keyboard */}
      <F p={[[230, 1520], [850, 1505], [880, 1640], [200, 1660]]} n={-90} c="#2A3044" R={26} />
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 11 }, (_, i) => {
          const x = 250 + i * 54 + row * 6;
          const y = 1530 + row * 30;
          const lit = Math.sin(t * 0.9 + i * 1.3 + row * 2.1) > 0.75 ? 1 : 0;
          return <rect key={`${row}-${i}`} x={x} y={y} width={44} height={22} rx={7} fill={lit && typing ? "#9FF4FF" : "#4A5470"} />;
        }),
      )}
      {/* tangan mengetik */}
      {[-1, 1].map((side) => {
        const bob = typing * Math.max(0, Math.sin(t * 1.1 + (side > 0 ? 1.6 : 0))) * 14;
        return (
          <g key={side} transform={`translate(${540 + side * 170} ${1560 - bob})`}>
            <F p={[[-90 * side, 150], [70 * side, 130], [80 * side, 330], [-110 * side, 360]]} n={side < 0 ? 200 : -20} c="#151A28" R={40} />
            <F p={[[-80, -10], [80, -10], [90, 110], [-90, 120]]} n={-90} c="#E0A07A" R={46} />
            {[-54, -18, 18, 54].map((fx) => (
              <rect key={fx} x={fx - 15} y={-46 + (Math.sin(t * 1.4 + fx) > 0.4 ? 8 : 0) * typing} width={30} height={60} rx={15} fill="#D49270" />
            ))}
          </g>
        );
      })}
      {/* cangkir kopi */}
      <g transform="translate(960 1440)">
        <F p={[[-55, -90], [55, -90], [48, 40], [-48, 40]]} n={-20} c="#E8E2D8" R={22} />
        <path d="M55,-60 q50,0 40,50 q-8,30 -45,26" fill="none" stroke="#C8C2B8" strokeWidth={14} strokeLinecap="round" />
        {[0, 1].map((i) => (
          <path key={i} d={`M${-15 + i * 30},-110 q${-14 + i * 6},-30 0,-60 q14,-30 0,-60`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.25 + 0.15 * Math.sin(t * 0.1 + i)} transform={`translate(0 ${-(t * 0.6 + i * 40) % 40})`} />
        ))}
      </g>
      {/* layar hologram (di depan Tony, kita melihat dari belakang layar) */}
      <g opacity={screen}>
        <path d={rpath([[40, 1060], [640, 1010], [660, 1520], [60, 1560]], 30)} fill={sc} opacity={0.16} />
        <path d={rpath([[40, 1060], [640, 1010], [660, 1520], [60, 1560]], 30)} fill="none" stroke={sc} strokeWidth={6} opacity={0.85} />
        <g stroke={sc} fill="none" strokeWidth={5} strokeLinecap="round" opacity={0.85}>
          <circle cx={200} cy={1210} r={70} strokeDasharray="30 14" transform={`rotate(${t * 3} 200 1210)`} />
          <circle cx={200} cy={1210} r={40} />
          <polyline points={pts(Array.from({ length: 9 }, (_, i) => [320 + i * 34, 1240 - 60 * Math.abs(Math.sin(t * 0.08 + i * 0.9))]))} />
          {Array.from({ length: 5 }, (_, i) => {
            const y = 1330 + ((i * 38 + t * 2) % 190);
            return <line key={i} x1={110} y1={y} x2={110 + 200 + ((i * 97) % 260)} y2={y - 6} opacity={0.7} />;
          })}
        </g>
      </g>
    </Svg>
  );
};

// =====================================================================
// KOTA (wide / establishing). sky: 0 siang -> 1 senja, red: langit merah (Ultron),
// lights: lampu jendela, ultron: siluet raksasa di balik menara, flyers: armor terbang.
// =====================================================================
export const CITY = { top: [540, 640], emblem: [540, 700], pad: [700, 770], base: [540, 1560], sky: [540, 360] };

const bld = (i: number, s: number) => {
  const r = (k: number) => {
    const x = Math.sin(i * 127.1 + s * 311.7 + k * 74.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return r;
};

export const Skyline: React.FC<{ y: number; n: number; seed: number; hMin: number; hMax: number; c: string; win: number; winC: string; wMin: number; wMax: number; skipMid?: number }> = ({ y, n, seed, hMin, hMax, c, win, winC, wMin, wMax, skipMid = 0 }) => {
  const out: React.ReactNode[] = [];
  let x = -40;
  let i = 0;
  while (x < 1120 && i < n * 3) {
    const r = bld(i, seed);
    const w = wMin + r(1) * (wMax - wMin);
    const h = hMin + r(2) * (hMax - hMin);
    const cx = x + w / 2;
    const inMid = skipMid > 0 && Math.abs(cx - 540) < skipMid;
    if (!inMid) {
      const top = y - h;
      const roof = r(3);
      out.push(
        <g key={i}>
          <Vol d={rr(x, top, w, h + 400, Math.min(18, w * 0.18))} c={c} off={w * 0.22} />
          {roof > 0.7 && <rect x={cx - 3} y={top - 50} width={6} height={52} rx={3} fill={c} />}
          {roof > 0.85 && <circle cx={cx} cy={top - 52} r={6} fill="#FF5A5A" opacity={0.8} />}
          {win > 0.01 &&
            Array.from({ length: Math.floor(h / 46) }, (_, a) =>
              Array.from({ length: Math.max(1, Math.floor((w - 20) / 34)) }, (_, b) =>
                bld(a * 13 + b, seed + i)(5) > 0.45 ? <rect key={`${a}-${b}`} x={x + 14 + b * 34} y={top + 24 + a * 46} width={18} height={24} rx={5} fill={winC} opacity={win * (0.55 + 0.45 * bld(a, b + i)(7))} /> : null,
              ),
            )}
        </g>,
      );
    }
    x += w + 6 + r(4) * 20;
    i++;
  }
  return <>{out}</>;
};

export const SetCity: React.FC<{ t: number; sky?: number; red?: number; lights?: number; ultron?: number; flyers?: number }> = ({ t, sky = 0, red = 0, lights = 0, ultron = 0, flyers = 1 }) => {
  const id = useId().replace(/:/g, "");
  const c = (day: string, dusk: string, rd: string) => mix(mix(day, dusk, sky), rd, red);
  const top = c("#5FB8F2", "#4C4E94", "#3A0F2C");
  const bot = c("#D6F1FF", "#FFB683", "#FF6A4E");
  const haze = c("#BFE3F7", "#E9A089", "#C8474A");
  const far = mix(haze, top, 0.25);
  const mid = c("#7F9CC4", "#5E4E86", "#5A2236");
  const near = c("#4E6A98", "#3A3466", "#3A1426");
  const sunY = 520 + sky * 640;
  const win = Math.max(lights, sky * 0.8);
  const winC = mix("#FFE49A", "#FF8A6A", red);
  return (
    <Svg bg={top}>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.75" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#sky${id})`} />
      {/* matahari */}
      <Lamp x={240} y={sunY} r={70} c={c("#FFF4C8", "#FFD27A", "#FF9A6A")} o={1 - red * 0.6} />
      {/* awan */}
      {[
        [200, 300, 1],
        [760, 220, 1.3],
        [520, 470, 0.8],
        [930, 520, 0.9],
      ].map(([x, y, s], i) => {
        const cx = ((x + t * (0.4 + i * 0.15)) % 1400) - 160;
        const cc = c("#FFFFFF", "#FFC9B0", "#C86070");
        return (
          <g key={i} transform={`translate(${cx} ${y}) scale(${s})`} opacity={0.92}>
            <Vol d={`${ell(0, 0, 110, 46)} ${ell(-70, 14, 70, 34)} ${ell(80, 12, 80, 36)} ${ell(10, -30, 66, 46)}`} c={cc} off={14} />
          </g>
        );
      })}
      {/* siluet Ultron raksasa */}
      {ultron > 0.01 && (
        <g transform={`translate(${800 - 20 * ultron} ${1620 - 80 * ultron}) scale(1.55)`} opacity={ultron}>
          <Light v={{ k: 0.25, shade: "#14040E" }}>
            <Mech v="ultron" c1="#5A3A48" c2="#2A1420" glow="#FF2A3D" eye={ultron} core={ultron} />
          </Light>
        </g>
      )}
      {/* lapisan kota jauh (berkabut) */}
      <Skyline y={1430} n={16} seed={1} hMin={160} hMax={420} c={far} win={win * 0.5} winC={winC} wMin={70} wMax={130} />
      <rect y={1300} width={1080} height={300} fill={haze} opacity={0.35} />
      {/* lapisan kota tengah & depan */}
      <Skyline y={1590} n={10} seed={2} hMin={220} hMax={520} c={mid} win={win * 0.8} winC={winC} wMin={110} wMax={190} />
      <Skyline y={1760} n={7} seed={3} hMin={360} hMax={880} c={near} win={win} winC={winC} wMin={170} wMax={260} />
      {/* teluk + pantulan */}
      <rect y={1760} width={1080} height={160} fill={mix(bot, near, 0.45)} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={((i * 233 + t * 2) % 1200) - 100} y={1785 + (i % 5) * 26} width={90 + (i % 3) * 50} height={5} rx={3} fill="#fff" opacity={0.3} />
      ))}
      {/* armor terbang */}
      {flyers > 0 &&
        [0, 1, 2].map((i) => {
          const p = ((t * (2.2 + i * 0.7) + i * 400) % 1500) - 200;
          const x = i === 1 ? 1080 - p : p;
          const y = 820 + i * 170 + Math.sin(t * 0.07 + i) * 30;
          const dir = i === 1 ? 1 : -1;
          return (
            <g key={i} opacity={flyers}>
              <line x1={x} y1={y} x2={x + dir * 160} y2={y + 10} stroke="#FFF3C8" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
              <circle cx={x} cy={y} r={10} fill={i === 0 ? "#C8283A" : "#D6DCE8"} />
              <circle cx={x + dir * 8} cy={y + 4} r={6} fill="#FFE49A" />
            </g>
          );
        })}
    </Svg>
  );
};
