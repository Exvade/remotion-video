// ============================================================
// "AI: Jarvis atau Ultron?" — token visual, safe area, timeline (dari vo.json)
// VO: satu narator (scripts/danova-digital/ai-ultron-vo.py).
// ============================================================

import { Easing } from "remotion";
import { FONTS } from "../../fonts";
import voData from "./vo.json";

export const H = FONTS.heading; // Poppins
export const B = FONTS.body; // Inter

export const W = 1080;
export const HGT = 1920;

/** Safe area 9:16 (Reels/TikTok/Shorts). Semua teks penting di dalam kotak ini. */
export const SAFE = { top: 220, bottom: 440, left: 60, right: 150 } as const;
export const CAPTION_TOP = 1290;
export const CX = W / 2;

export const T = {
  void: "#04060E",
  deep: "#0A1022",
  panel: "#0F1830",
  panel2: "#16213F",
  line: "#243256",
  white: "#FFFFFF",
  text: "#E8EEFF",
  sub: "#8A97B8",
  faint: "#55618361",
  // brand Danova
  blue: "#3366FF",
  electric: "#00D4FF",
  // dunia Tony
  gold: "#FFC93C",
  orange: "#FF6B35",
  pink: "#FF3D71",
  green: "#00E676",
  // Ultron
  red: "#FF2A3D",
  redDeep: "#7A0A18",
  steel: "#8E9AB5",
} as const;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const ease = Easing.bezier(0.45, 0, 0.2, 1);

// ---------- Timeline ----------
export type SceneKey = "hook" | "tony" | "power" | "roster" | "ultron" | "ask" | "think" | "verdict" | "cta";
export const SCENE_ORDER: SceneKey[] = ["hook", "tony", "power", "roster", "ultron", "ask", "think", "verdict", "cta"];

/** Warna aksen dominan tiap scene (latar berubah mengikuti ini). */
export const SCENE_TONE: Record<SceneKey, string> = {
  hook: T.gold,
  tony: T.electric,
  power: T.electric,
  roster: T.blue,
  ultron: T.red,
  ask: T.red,
  think: T.electric,
  verdict: T.gold,
  cta: T.electric,
};

const LEAD: Record<SceneKey, number> = { hook: 20, tony: 14, power: 14, roster: 14, ultron: 16, ask: 14, think: 14, verdict: 14, cta: 14 };
const GAP = 10;
const EXTRA_BEFORE: Record<string, number> = { "02": 14, "07": 6, "08": 6, "14": 8, "16": 10, "18": 6, "19": 6, "20": 6, "21": 8, "23": 14, "25": 6 };
const TAIL: Record<SceneKey, number> = { hook: 16, tony: 20, power: 18, roster: 22, ultron: 20, ask: 22, think: 26, verdict: 26, cta: 96 };

type VoRow = { id: string; scene: string; text: string; frames: number; words: number[] };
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

export const line = (id: string) => {
  const l = VO.find((v) => v.id === id);
  if (!l) throw new Error(`VO ${id} tidak ada di vo.json`);
  return l;
};
/** Frame lokal scene saat kata ke-i dari kalimat `id` mulai diucapkan. */
export const wordAt = (id: string, i: number) => {
  const l = line(id);
  return l.at + l.words[Math.min(i, l.words.length - 1)];
};
/** Frame lokal scene saat kata yang diawali `prefix` (mis. "Claude,") diucapkan. */
export const wordOf = (id: string, prefix: string) => {
  const l = line(id);
  const i = l.text.split(" ").findIndex((w) => w.toLowerCase().startsWith(prefix.toLowerCase()));
  if (i < 0) throw new Error(`kata "${prefix}" tidak ada di VO ${id}`);
  return wordAt(id, i);
};
export const lineAt = (id: string) => line(id).at;
export const lineEnd = (id: string) => line(id).at + line(id).frames;

/** Kalimat VO yang sedang aktif pada frame absolut (0..1: seberapa "bicara"). Dipakai denyut orb. */
export const talking = (f: number): number => {
  for (const v of VO) {
    if (f >= v.from && f <= v.from + v.frames) {
      const rel = f - v.from;
      const near = v.words.some((w) => rel >= w && rel <= w + 7);
      return near ? 1 : 0.35;
    }
  }
  return 0;
};

export const sceneAt = (f: number): SceneKey => {
  let cur: SceneKey = "hook";
  for (const k of SCENE_ORDER) if (f >= SCENES[k].from) cur = k;
  return cur;
};
