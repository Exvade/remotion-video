// ============================================================
// "Story Bila: Jualan Nggak Ikut Hilang 24 Jam" — tokens, safe area, timeline, data
// Dialog VO: Bila (id-ID-GadisNeural) <-> Danova (id-ID-ArdiNeural).
// Timeline & timing tiap kata dihitung dari vo.json (scripts/danova-digital/story-bilaastore-vo.py).
// ============================================================

import { Easing } from "remotion";
import { FONTS } from "../../fonts";
import voData from "./vo.json";

export const H = FONTS.heading; // Poppins
export const B = FONTS.body; // Inter

export const W = 1080;
export const HGT = 1920;

/**
 * Safe area 9:16 untuk Reels / TikTok / Shorts.
 * Di luar kotak ini bisa tertutup UI aplikasi: username & tombol atas (top),
 * caption + musik + tombol (bottom), kolom like/comment/share (right).
 * Semua teks & info penting wajib di dalam kotak ini; latar boleh full-bleed.
 */
export const SAFE = { top: 220, bottom: 440, left: 60, right: 150 } as const;
export const SAFE_BOX = {
  x: SAFE.left,
  y: SAFE.top,
  w: W - SAFE.left - SAFE.right, // 870
  h: HGT - SAFE.top - SAFE.bottom, // 1260
  cx: W / 2, // komposisi dikunci ke tengah frame
} as const;
/** Kolom konten simetris di tengah frame yang tetap di dalam safe area: x 150..930. */
export const CONTENT = { x: W / 2 - 390, w: 780 } as const;
/** Pita subtitle (bagian bawah safe area). Visual utama sebaiknya di atas CAPTION_TOP. */
export const CAPTION_TOP = 1270;
/** Titik layar tempat fokus kamera diletakkan = tengah horizontal, pusat area visual aman. */
export const ANCHOR = { x: W / 2, y: (SAFE.top + CAPTION_TOP) / 2 } as const; // (540, 745)

// Palet: Danova = biru (navy -> electric). Dunia Bila = krem hangat + mocca. Satu aksen: amber.
export const T = {
  ink: "#0A1633",
  sub: "#55627F",
  faint: "#9AA6BF",
  line: "#DDE4F0",
  white: "#FFFFFF",
  ice: "#EEF3FF",
  // Danova
  navy: "#050E26",
  navy2: "#0B1D4A",
  navy3: "#13306F",
  blue: "#2563FF",
  blueLight: "#5B8CFF",
  electric: "#38D6FF",
  // Bila
  hijab: "#C9A27E",
  hijabDeep: "#A9825F",
  hijabLight: "#DDBE9F",
  dress: "#1E2B57",
  dressDeep: "#16214A",
  skin: "#F3C9A6",
  skinShade: "#E2AD88",
  eye: "#231A1F",
  lip: "#B5526A",
  // ruangan
  cream: "#FBF4EA",
  sand: "#EFDFC9",
  wood: "#C99A6E",
  woodDeep: "#A97C53",
  // aksen & status
  amber: "#FFB020",
  amberDeep: "#E08A00",
  green: "#25D366", // WhatsApp
  greenDeep: "#128C7E",
  red: "#F0443A",
} as const;

/** Bayangan tipis saja (desain flat, profesional). */
export const shadow = (d = 12, a = 0.1) => `0 ${Math.round(d * 0.25)}px ${Math.round(d * 0.9)}px rgba(11, 27, 58, ${(0.04 + a * 0.25).toFixed(3)})`;

export const FPS = 30;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

// ---------- Timeline (dari vo.json) ----------
export type SceneKey = "hook" | "expire" | "loop" | "meet" | "plan" | "live" | "growth" | "cta";
export const SCENE_ORDER: SceneKey[] = ["hook", "expire", "loop", "meet", "plan", "live", "growth", "cta"];
/** Scene ilustrasi penuh (Bila di ruangannya) vs scene latar solid. */
export const FULL_SCENES: SceneKey[] = ["hook", "loop", "live"];

export type Speaker = "bila" | "danova";

const LEAD: Record<SceneKey, number> = { hook: 16, expire: 12, loop: 12, meet: 12, plan: 14, live: 14, growth: 12, cta: 12 };
const GAP = 8; // jeda antar kalimat
const EXTRA_BEFORE: Record<string, number> = { "02": 6, "06": 14, "08": 22, "13": 6, "17": 10 };
const TAIL: Record<SceneKey, number> = { hook: 18, expire: 22, loop: 20, meet: 18, plan: 20, live: 22, growth: 20, cta: 75 };

type VoRow = { id: string; scene: string; speaker: Speaker; text: string; frames: number; words: number[] };
export type VoLine = VoRow & { scene: SceneKey; at: number; from: number };

const build = () => {
  const rows = voData as VoRow[];
  const scenes = {} as Record<SceneKey, { from: number; dur: number }>;
  const lines: VoLine[] = [];
  let cursor = 0;
  for (const key of SCENE_ORDER) {
    let at = LEAD[key];
    for (const r of rows.filter((x) => x.scene === key)) {
      at += EXTRA_BEFORE[r.id] ?? 0;
      lines.push({ ...r, scene: key, at, from: cursor + at });
      at += r.frames + GAP;
    }
    const dur = at - GAP + TAIL[key];
    scenes[key] = { from: cursor, dur };
    cursor += dur;
  }
  return { scenes, lines, total: cursor };
};

const TL = build();
export const SCENES = TL.scenes;
export const VO = TL.lines;
export const TOTAL_FRAMES = TL.total;

/** Kalimat VO berdasarkan id ("01".."17"); `at` = frame lokal di dalam scene-nya. */
export const line = (id: string) => {
  const l = VO.find((v) => v.id === id);
  if (!l) throw new Error(`VO ${id} tidak ada di vo.json`);
  return l;
};

/** Frame lokal scene saat kata ke-i (dipisah spasi) dari kalimat `id` mulai diucapkan. */
export const wordAt = (id: string, i: number) => {
  const l = line(id);
  return l.at + l.words[Math.min(i, l.words.length - 1)];
};
export const lineEnd = (id: string) => line(id).at + line(id).frames;

/**
 * Seberapa "bicara" seorang speaker pada frame absolut (0..1) — dipakai untuk mulut Bila
 * dan denyut logo D Danova. Tanpa analisa audio: mengikuti timing kata dari vo.json.
 */
export const talkAt = (f: number, who: Speaker) => {
  const l = VO.find((v) => v.speaker === who && f >= v.from && f < v.from + v.frames - 4);
  if (!l) return 0;
  const local = f - l.from;
  const idx = l.words.findIndex((w, i) => local >= w && (i === l.words.length - 1 || local < l.words[i + 1]));
  if (idx < 0) return 0;
  const start = l.words[idx];
  const next = l.words[idx + 1] ?? l.frames - 6;
  const len = Math.min(next - start, 16); // jeda panjang = mulut menutup
  const p = (local - start) / Math.max(len, 1);
  if (p > 1) return 0;
  return Math.sin(p * Math.PI) * (0.55 + 0.45 * Math.abs(Math.sin(local * 0.9 + idx)));
};

// ---------- Data cerita ----------
export const STORE = "BilaaStore";
export const STORE_URL = "bilaastore.id";
export const IG = "@danovadigitalcom";

export type LogoKey = "netflix" | "spotify" | "canva" | "youtube" | "applemusic" | "duolingo";
export const PRODUCTS: { key: LogoKey; name: string; plan: string; dur: string; price: string }[] = [
  { key: "netflix", name: "Netflix", plan: "Premium", dur: "1 bulan", price: "Rp25rb" },
  { key: "spotify", name: "Spotify", plan: "Premium", dur: "1 bulan", price: "Rp18rb" },
  { key: "canva", name: "Canva", plan: "Pro", dur: "1 bulan", price: "Rp15rb" },
  { key: "youtube", name: "YouTube", plan: "Premium", dur: "1 bulan", price: "Rp20rb" },
  { key: "applemusic", name: "Apple Music", plan: "Individual", dur: "1 bulan", price: "Rp22rb" },
  { key: "duolingo", name: "Duolingo", plan: "Super", dur: "1 bulan", price: "Rp19rb" },
];

export const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

export const MONTHS = [
  { m: "Jan", v: 18 },
  { m: "Feb", v: 31 },
  { m: "Mar", v: 46 },
  { m: "Apr", v: 63 },
  { m: "Mei", v: 82 },
  { m: "Jun", v: 104 },
];
