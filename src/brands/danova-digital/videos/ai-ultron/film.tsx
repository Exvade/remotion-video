// ============================================================
// "AI: Jarvis atau Ultron?" v9 — daftar shot (ilustrasi FLAT 2D + kamera sinematik + cahaya bergerak).
// Satu reel global: tiap shot = set ilustrasi (art.tsx) + kamera + cahaya, dipotong tepat di kata VO.
// Waktu shot absolut (frame video); keyframe kamera di dalam shot = frame lokal shot.
// <Light a k key shade> mengatur arah & kekuatan cahaya -> gelap-terang setiap bidang objek ikut berubah.
// ============================================================

import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { brandFile } from "../../../../shared/assets";
import {
  CITY,
  CONSOLE,
  SetCity,
  DESK,
  SetDesk,
  EDITH,
  FRIDAY,
  LAB,
  Light,
  MS,
  Neural,
  ORB,
  PORTRAIT,
  SetConsole,
  SetCrowd,
  SetEdith,
  SetFriday,
  SetGlobe,
  SetHall,
  SetLab,
  SetMech,
  SetOrb,
  SetPortrait,
  SetTalk,
  TALK,
} from "./art";
import { Dust, EdgeLight, ENTER, Eye, Flare, Glow, Key, LogoBadge, Move, Photo, Plate, Pool, Rays, Scan, Sweep, Tint, env, flicker, ease, easeOut } from "./lens";
import { SCENES, TOTAL_FRAMES, VO, clamp, W, T } from "./theme";

// ---------------- waktu absolut dari VO ----------------
const ln = (id: string) => {
  const l = VO.find((v) => v.id === id);
  if (!l) throw new Error(`VO ${id}`);
  return l;
};
/** awal kalimat (absolut) */
export const la = (id: string) => ln(id).from;
/** akhir kalimat (absolut) */
export const le = (id: string) => ln(id).from + ln(id).frames;
/** kata ke-i (absolut) */
export const wa = (id: string, i: number) => {
  const l = ln(id);
  return Math.round(l.from + l.words[Math.min(i, l.words.length - 1)]);
};
/** kata berawalan prefix (absolut) */
export const wo = (id: string, prefix: string) => {
  const l = ln(id);
  const i = l.text.split(" ").findIndex((w) => w.toLowerCase().startsWith(prefix.toLowerCase()));
  if (i < 0) throw new Error(`kata "${prefix}" tidak ada di VO ${id}`);
  return wa(id, i);
};

// ---------------- shot ----------------
type ShotFC = React.FC<{ L: (abs: number) => number }>;
type Shot = { at: number; C: ShotFC; name: string };
const shots: Shot[] = [];
const shot = (name: string, at: number, C: ShotFC) => shots.push({ name, at: Math.round(at), C });

const k = (t: number, x: number, y: number, z: number, r = 0, e?: (x: number) => number): Key => [t, { x, y, z, r }, e];
const linear = (x: number) => x;
const A = (el: React.ReactNode): Photo => ({ el, w: 1080, h: 1920 });
const lerp = (t: number, a: number, b: number, from: number, to: number, e = ease) => interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

const WARM = { key: "#FFE6B0", shade: "#4A3E78" };
const COOL = { key: "#E6F8FF", shade: "#3A4A7A" };
const RED = { key: "#FFA08A", shade: "#4A1A3A" };

const ULTRON = { c1: "#A9B0C2", c2: "#30364A", glow: "#FF2A3D" };

// ============================== HOOK ==============================
shot("hook·lab gelap -> menyala", 0, ({ L }) => {
  const t = useCurrentFrame();
  const on = L(wa("01", 2)); // "Iron"
  const lit = interpolate(t, [on - 4, on + 22], [0, 1], clamp) * (t < on + 22 ? flicker(t, "lab", 0.35) : 1);
  const reactor = interpolate(t, [6, 40], [0, 1], clamp);
  return (
    <Light v={{ ...COOL, a: lerp(t, on, on + 60, -120, -60), k: 0.12 + 0.88 * lit }}>
      <Plate ph={A(<SetLab lit={lit} t={t} reactor={reactor} />)} keys={[k(0, 540, 1545, 2.6), k(on, 540, 1450, 2.1), k(L(wa("01", 6)), 540, 1100, 1.5), k(L(wa("01", 9)) + 6, 540, 1450, 1.9, 0, ease)]} exit="zoom" shake={0.8}>
        <Pool x={540} y={1100} r={520} dark={0.85 - 0.5 * lit} />
        <Glow x={LAB.reactor[0]} y={LAB.reactor[1]} r={120} color="#6FE7FF" o={reactor} />
      </Plate>
      <Dust color="#CFEFFF" drift={[0.2, -0.4]} o={0.3 + 0.4 * lit} seed="lab" />
    </Light>
  );
});

shot("hook·Jarvis emas", wa("01", 9) - 2, ({ L }) => {
  const t = useCurrentFrame();
  const bloom = env(t, ENTER, ENTER + 16);
  return (
    <Light v={{ ...WARM, a: -90, k: 0.6 }}>
      <Plate ph={A(<SetOrb t={t} />)} keys={[k(0, 540, 860, 1.5), k(L(le("01")) + 10, 540, 980, 1.05, 0, easeOut)]} enter="zoom" exit="whipL" />
      <Rays x={W / 2} y={ORB.c[1] - 40} color="#FFC93C" o={0.5 * bloom} spin={1} />
      <Flare x={W / 2} y={820} color="#FFB52E" o={bloom * 0.55} />
      <Dust color="#FFD98A" o={0.7} seed="gold" />
    </Light>
  );
});

shot("hook·kota (wide)", la("02") - 2, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(le("02")) + 20;
  return (
    <Light v={{ ...WARM, a: lerp(t, 0, end, -150, -120), k: 0.9 }}>
      <Plate ph={A(<SetCity t={t} />)} keys={[k(0, 540, 420, 1.6), k(end * 0.55, 540, 900, 1.05, 0, ease), k(end, 540, 980, 1.0, 0, linear)]} enter="whipL" exit="whipL" />
      <Flare x={240} y={500} color="#FFE7A0" o={0.45} />
      <Dust color="#FFF4D8" o={0.35} seed="city" />
    </Light>
  );
});

// ============================== TONY: Jarvis / Friday / Edith ==============================
shot("tony·kota (establishing)", la("03") - 8, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(wo("03", "asisten"));
  return (
    <Light v={{ ...WARM, a: -140, k: 0.85 }}>
      <Plate ph={A(<SetCity t={t + 200} sky={0.15} />)} keys={[k(0, 540, 1300, 1.15), k(end, CITY.top[0], CITY.top[1] + 60, 2.1, 0, ease)]} enter="whipL" exit="zoom" />
    </Light>
  );
});

shot("tony·Jarvis", wo("03", "asisten") - 2, ({ L }) => {
  const t = useCurrentFrame();
  return (
    // close-up Tony di komputer: cahaya layar (cyan, dari kiri-bawah) menerangi sisi wajah
    <Light v={{ key: "#9FF4FF", shade: "#0E1236", a: lerp(t, 0, 60, 200, 160), k: 0.95 }}>
      <Plate ph={A(<SetDesk t={t} />)} keys={[k(0, DESK.screen[0], DESK.screen[1], 1.9), k(L(wo("03", "asisten")), 520, 1000, 1.45, 0, ease), k(L(le("03")) + 14, 540, DESK.face[1] + 80, 1.7, 0, linear)]} enter="whipL" exit="whipR">
        <Glow x={DESK.reactor[0]} y={DESK.reactor[1]} r={90} color="#6FE7FF" o={0.9} />
      </Plate>
      <Dust color="#BFF3FF" o={0.4} seed="jv" />
    </Light>
  );
});

shot("tony·Friday (chip)", la("04") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const lebih = L(wo("04", "Lebih"));
  return (
    <Light v={{ ...COOL, a: lerp(t, 0, L(le("04")), -160, -20, linear), k: 1 }}>
      <Plate ph={A(<SetFriday t={t} />)} keys={[k(0, 540, 1000, 1.4, -5), k(L(le("04")) + 10, 540, 860, 1.7, 3, ease)]} enter="whipR" exit="whipD" dof={(x) => interpolate(x, [ENTER, ENTER + 20], [14, 0], { ...clamp, easing: easeOut })}>
        <Glow x={FRIDAY.chip[0]} y={FRIDAY.chip[1] + 100} r={200} color="#2FC8FF" o={0.4 + 0.2 * Math.sin(t * 0.3)} />
      </Plate>
      <Sweep p={interpolate(t, [lebih - 6, lebih + 30], [0, 1], clamp)} color="#C9F1FF" ang={60} o={0.6} />
    </Light>
  );
});

shot("tony·Edith (kacamata)", la("05") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const sat = L(wo("05", "satelit"));
  const data = L(wo("05", "data"));
  return (
    <Light v={{ key: "#FFC27A", shade: "#1B1240", a: -30, k: 1 }}>
      <Plate ph={A(<SetEdith t={t} hud={env(t, sat - 10, sat + 6)} />)} keys={[k(0, EDITH.lensL[0], 940, 1.6), k(sat, 540, 930, 1.3), k(L(le("05")) + 14, EDITH.lensR[0], 940, 1.6, 0, linear)]} enter="whipD" exit="whipU" />
      <Scan p={interpolate(t, [data, data + 40], [0, 1], clamp)} color="#6FD8FF" o={0.6} />
    </Light>
  );
});

// ============================== POWER ==============================
shot("power·tinggal ngomong", la("06") - 4, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...COOL, a: -30, k: 1 }}>
      <Plate ph={A(<SetTalk t={t} talk={env(t, ENTER, ENTER + 6)} />)} keys={[k(0, TALK.mouth[0] + 100, 1100, 1.25), k(L(wo("06", "Nulis")) + 4, 600, 900, 1.05, 0, linear)]} enter="whipU" exit="whipL">
        <Glow x={TALK.orb[0]} y={TALK.orb[1]} r={260} color="#3FD0FF" o={0.5} />
      </Plate>
    </Light>
  );
});

type Skill = { w: string; el: (t: number) => React.ReactNode; tone: string; focus: [number, number, number] };
const SKILLS: Skill[] = [
  { w: "Nulis", el: () => <SetMech v="hero" c1="#B8212E" c2="#E9B640" glow="#BFF3FF" />, tone: "#FFC93C", focus: [540, 700, 1.25] },
  { w: "ngoding", el: () => <SetMech v="hero" c1="#2C55B8" c2="#B8C4DA" glow="#7FD6FF" bg="#4E6A9E" />, tone: "#3366FF", focus: [540, 760, 1.2] },
  { w: "desain", el: () => <SetMech v="hero" c1="#8A1A22" c2="#D9A23A" glow="#FFE7B0" bg="#8A6A5A" />, tone: "#FF6B35", focus: [540, 820, 1.15] },
  { w: "riset", el: () => <SetMech v="android" c1="#2E6B4F" c2="#E8B53A" glow="#FFE27A" bg="#6A8A7E" />, tone: "#FFC93C", focus: [540, 620, 1.3] },
  { w: "terjemah", el: (t) => <SetTalk t={t} />, tone: "#8FD3FF", focus: [560, 1000, 1.1] },
  { w: "bikin", el: (t) => <SetCrowd t={t} />, tone: "#FFE0A0", focus: [540, 700, 1.15] },
  { w: "belajar", el: (t) => <SetHall t={t} night={0.6} />, tone: "#00E676", focus: [540, 880, 1.2] },
];
SKILLS.forEach((s, i) => {
  const next = SKILLS[i + 1] ? wo("06", SKILLS[i + 1].w) : le("06");
  shot(`power·${s.w}`, wo("06", s.w) - 3, ({ L }) => {
    const t = useCurrentFrame();
    const end = L(next) + 3;
    const dir: Move = i % 2 ? "whipR" : "whipL";
    const [x, y, z] = s.focus;
    return (
      <Light v={{ ...WARM, key: s.tone, a: lerp(t, 0, end, i % 2 ? -20 : -160, i % 2 ? -120 : -60, linear), k: 1 }}>
        <Plate ph={A(s.el(t))} keys={[k(0, x - 60, y + 40, z * 1.12, i % 2 ? 3 : -3), k(end, x + 40, y - 30, z, 0, linear)]} enter={dir} exit={i === SKILLS.length - 1 ? "zoom" : i % 2 ? "whipL" : "whipR"} />
        {s.w === "belajar" && <Neural t={t} c="#5BFFA8" o={env(t, ENTER, ENTER + 8)} />}
        <EdgeLight from={i % 2 ? "left" : "right"} color={s.tone} o={0.45} />
      </Light>
    );
  });
});

shot("power·berhari-hari -> menit", la("07") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const ramp = L(wo("07", "sekarang"));
  return (
    <Light v={{ ...COOL, a: -90, k: 0.8 + 0.2 * env(t, ramp, ramp + 8) }}>
      <Plate
        ph={A(<SetHall t={t * (t > ramp ? 6 : 1)} lit={1} />)}
        keys={[k(0, 540, 900, 1.0), k(ramp, 540, 880, 1.15, 0, linear), k(ramp + 16, 540, 860, 2.6, 0, (x) => x * x), k(L(le("07")) + 10, 540, 860, 3.0, 0, easeOut)]}
        enter="zoom"
        exit="whipU"
      />
      <Sweep p={interpolate(t, [ramp, ramp + 16], [0, 1], clamp)} color="#B8FFD9" ang={180} width={500} o={0.7} />
    </Light>
  );
});

shot("power·siaga 24 jam (timelapse kota)", la("08") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(wo("08", "Dan"));
  const sky = interpolate(t, [0, end * 0.45, end * 0.75, end], [0, 1, 1, 0.3], clamp);
  return (
    <Light v={{ ...WARM, a: lerp(t, 0, end, -160, -20), k: 1 - 0.5 * sky }}>
      <Plate ph={A(<SetCity t={t * 6} sky={sky} lights={sky} />)} keys={[k(0, 540, 1100, 1.25, 2), k(end, 540, 1000, 1.05, 0, linear)]} enter="whipU" exit="whipR" />
    </Light>
  );
});

shot("power·semua orang", wo("08", "Dan") - 2, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...WARM, a: -90, k: 1 }}>
      <Plate ph={A(<SetCrowd t={t} />)} keys={[k(0, 540, 1400, 1.2), k(L(le("08")) + 20, 540, 900, 1.05, 0, linear)]} enter="whipR" exit="whipL" />
      <Rays x={W / 2} y={300} color="#FFE9C0" o={0.4} />
      <Dust color="#FFE8B8" o={0.6} seed="crowd" />
    </Light>
  );
});

// ============================== ROSTER (logo resmi) ==============================
const logo = (n: string) => brandFile("danova-digital", `logo/platforms/${n}.svg`);
type R = { at: number; logo: string; mono?: boolean; color: string; name: string };
const rosterShot = (name: string, from: number, to: number, bg: (t: number) => React.ReactNode, keys: (end: number) => Key[], items: R[], enter: Move, exit: Move) =>
  shot(name, from, ({ L }) => {
    const t = useCurrentFrame();
    const end = L(to);
    return (
      <Light v={{ ...COOL, a: -90, k: 0.45 }}>
        <Plate ph={A(bg(t))} keys={keys(end)} enter={enter} exit={exit} dof={() => 4} />
        {items.map((it, i) => {
          const a = L(it.at) - 4;
          const b = items[i + 1] ? L(items[i + 1].at) - 6 : end;
          const o = env(t, a, a + 8, b - 6, b);
          const inn = interpolate(t, [a, a + 12], [0, 1], { ...clamp, easing: easeOut });
          // setelah gilirannya, logo turun ke barisan kecil di bawah
          const park = interpolate(t, [b - 6, b + 8], [0, 1], { ...clamp, easing: ease });
          const n = items.length;
          const px = W / 2 + (i - (n - 1) / 2) * 200;
          const x = W / 2 + (px - W / 2) * park;
          const y = 740 + (330 - 740) * park;
          const size = 380 - 230 * park;
          return (
            <React.Fragment key={it.logo}>
              <Rays x={W / 2} y={740} color={it.color} o={0.5 * o} spin={2} />
              <Glow x={W / 2} y={740} r={440} color={it.color} o={0.4 * o} />
              <LogoBadge src={it.logo} mono={it.mono} dark={it.mono} color={it.color} name={it.name} label={park < 0.5} x={x} y={y} size={size} o={t < a ? 0 : inn * (i + 1 < n || t < end - 2 ? 1 : env(t, a, a + 1, end - 6, end))} t={t + i * 30} />
            </React.Fragment>
          );
        })}
      </Light>
    );
  });

rosterShot(
  "roster·ChatGPT, Claude",
  la("09") - 4,
  le("09") + 6,
  (t) => <SetCity t={t + 600} sky={0.05} />,
  (e) => [k(0, 400, 900, 1.1), k(e, 680, 880, 1.4, 0, linear)],
  [
    { at: wo("09", "ChatGPT"), logo: logo("chatgpt"), name: "ChatGPT", mono: true, color: "#7DF9D4" },
    { at: wo("09", "Claude"), logo: logo("claude-color"), name: "Claude", color: "#FF9A6B" },
  ],
  "whipL",
  "whipU",
);
rosterShot(
  "roster·Gemini, DeepSeek",
  la("10") - 2,
  le("10") + 6,
  (t) => (
    <>
      <SetHall t={t} lit={0.3} night={0.7} />
      <Neural t={t} c="#8AB4FF" o={0.5} />
    </>
  ),
  (e) => [k(0, 540, 1200, 1.15), k(e, 540, 800, 1.3, 0, linear)],
  [
    { at: wo("10", "Gemini"), logo: logo("gemini-color"), name: "Gemini", color: "#8AB4FF" },
    { at: wo("10", "DeepSeek"), logo: logo("deepseek-color"), name: "DeepSeek", color: "#4D6BFE" },
  ],
  "whipU",
  "whipR",
);
rosterShot(
  "roster·Grok, Copilot, Perplexity",
  la("11") - 2,
  SCENES.ultron.from + 4,
  (t) => <SetCity t={t + 900} sky={0.35} lights={0.4} />,
  (e) => [k(0, 760, 900, 1.3), k(e, 380, 900, 1.3, 0, linear)],
  [
    { at: wo("11", "Grok"), logo: logo("grok"), name: "Grok", mono: true, color: "#E8EEFF" },
    { at: wo("11", "Copilot"), logo: logo("copilot-color"), name: "Copilot", color: "#38C6FF" },
    { at: wo("11", "Perplexity"), logo: logo("perplexity-color"), name: "Perplexity", color: "#20D3C2" },
  ],
  "whipR",
  "flash",
);

// ============================== ULTRON ==============================
shot("ultron·Jarvis berubah merah", SCENES.ultron.from, ({ L }) => {
  const t = useCurrentFrame();
  const turn = L(wo("12", "berubah"));
  const hot = interpolate(t, [turn - 4, turn + 14], [0, 1], clamp);
  const g = t >= turn - 4 && t <= turn + 18 ? flicker(t, "g12", 0.4) : 1;
  return (
    <Light v={{ ...WARM, a: -90, k: 0.5 * g }}>
      <Plate ph={A(<SetOrb t={t} hot={hot} figure={false} />)} keys={[k(0, 540, 900, 1.1), k(turn, 540, 870, 1.3, 0, linear), k(L(le("12")) + 14, 540, 860, 1.7, -4, ease)]} bright={(x) => (x >= turn - 4 && x <= turn + 18 ? flicker(x, "g12", 0.4) : 1)} ca={(x) => (x >= turn - 4 && x <= turn + 18 ? 10 : 0)} enter="flash" exit="zoom" shake={(x) => (x > turn ? 3 : 0.5)} />
      <EdgeLight from="bottom" color={T.red} o={0.5 * hot} />
    </Light>
  );
});

shot("ultron·namanya Ultron (crane ke wajah)", la("13") - 6, ({ L }) => {
  const t = useCurrentFrame();
  const name = L(wo("13", "Ultron"));
  const eyes = interpolate(t, [name - 2, name + 6], [0, 1], clamp) * (t < name + 10 ? flicker(t, "eye", 0.5) : 1);
  return (
    <Light v={{ ...RED, a: lerp(t, name - 10, name + 20, 120, 75), k: 0.25 + 0.75 * eyes }}>
      <Plate ph={A(<SetMech v="ultron" {...ULTRON} eye={eyes} core={eyes} bg="#5A3A4E" />)} keys={[k(0, 540, MS.core[1] + 300, 1.2), k(name, 540, MS.core[1], 1.5, 0, ease), k(L(wo("13", "Dibuat")) + 6, 540, MS.head[1], 2.2, 0, easeOut)]} enter="zoom" exit="whipR" shake={1.2}>
        <Eye x={MS.eyeL[0]} y={MS.eyeL[1]} o={eyes} size={0.8} />
        <Eye x={MS.eyeR[0]} y={MS.eyeR[1]} o={eyes} size={0.8} />
        <Pool x={540} y={MS.head[1]} r={600} dark={0.7} color="34,6,30" />
      </Plate>
      <EdgeLight from="bottom" color="#FF5A4A" o={0.5 * eyes} />
    </Light>
  );
});

shot("ultron·melindungi bumi", wo("13", "Dibuat") - 2, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...COOL, a: -150, k: 1 }}>
      <Plate ph={A(<SetGlobe t={t} menace={0} />)} keys={[k(0, 540, 1150, 1.2), k(L(le("13")) + 14, 540, 900, 1.0, 0, linear)]} enter="whipR" exit="whipD" />
      <Dust color="#9AD8FF" o={0.4} seed="ul2" />
    </Light>
  );
});

shot("ultron·menyimpulkan (mata)", la("14") - 4, ({ L }) => {
  const hit = L(wo("14", "Ancaman"));
  return (
    <Light v={{ ...RED, a: 90, k: 0.8 }}>
      <Plate ph={A(<SetMech v="ultron" {...ULTRON} bg="#5A2A3A" scene="city" />)} keys={[k(0, 540, MS.eyeL[1], 3.2, 0), k(hit, 540, MS.eyeL[1] + 10, 4.2, -6, linear)]} enter="whipD" exit="whipL" shake={1.5}>
        <Eye x={MS.eyeL[0]} y={MS.eyeL[1]} o={1} size={0.9} />
        <Eye x={MS.eyeR[0]} y={MS.eyeR[1]} o={1} size={0.9} />
      </Plate>
      <Tint color={T.red} o={0.2} blend="overlay" />
    </Light>
  );
});

shot("ultron·ancaman = manusia", wo("14", "Ancaman") - 2, ({ L }) => {
  const t = useCurrentFrame();
  const man = L(wo("14", "manusia."));
  return (
    <Light v={{ ...RED, a: -90, k: 0.8 }}>
      <Plate
        ph={A(<SetCrowd t={t} screen="#FF2A3D" beam="#FF7A6A" />)}
        keys={[k(0, 540, 1300, 1.2), k(man, 540, 1350, 1.35, 0, linear), k(man + 6, 540, 1400, 1.6, 2, easeOut), k(L(SCENES.ask.from) + 6, 540, 1420, 1.7)]}
        enter="whipL"
        exit="flash"
        shake={(x) => (x > man && x < man + 24 ? 18 * (1 - (x - man) / 24) : 1)}
        ca={(x) => (x > man && x < man + 16 ? 12 : 0)}
      />
      <Scan p={interpolate(t, [ENTER, man], [0, 1], clamp)} color="#FF2A3D" />
      <AbsoluteFill style={{ background: "#FF2A3D", opacity: interpolate(t, [man, man + 2, man + 12], [0, 0.6, 0], clamp), mixBlendMode: "screen" }} />
    </Light>
  );
});

// ============================== ASK ==============================
const STRIKES = [30, 32, 86, 88, 89];
shot("ask·Ultron dalam gelap", SCENES.ask.from, ({ L }) => {
  const t = useCurrentFrame();
  const ult = L(wo("15", "Ultron?"));
  const strike = STRIKES.includes(Math.floor(t)) ? 1 : 0;
  return (
    <Light v={{ key: strike ? "#E8F0FF" : "#FF6A5A", shade: "#14041A", a: strike ? -140 : 90, k: strike ? 1 : 0.45 + 0.3 * env(t, ult - 2, ult + 6) }}>
      <Plate ph={A(<SetMech v="ultron" {...ULTRON} bg="#3E2636" scene="storm" t={t} bolt={strike} />)} keys={[k(0, 540, 1100, 1.1), k(ult, 540, MS.head[1] + 80, 1.7, -7, linear), k(L(le("15")) + 16, 540, MS.head[1], 2.2, -9, easeOut)]} enter="flash" exit="whipD" shake={1}>
        <Eye x={MS.eyeL[0]} y={MS.eyeL[1]} o={0.6 + 0.4 * env(t, ult - 4, ult)} size={0.7} />
        <Eye x={MS.eyeR[0]} y={MS.eyeR[1]} o={0.6 + 0.4 * env(t, ult - 4, ult)} size={0.7} />
      </Plate>
      <EdgeLight from="bottom" color={T.red} o={0.5} size={45} />
      <Dust color="#FF6B6B" o={0.35} seed="ask" drift={[0.4, 0.6]} />
    </Light>
  );
});

shot("ask·nasib manusia (kota merah)", la("16") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(SCENES.think.from) + 6;
  return (
    <Light v={{ ...RED, a: -60, k: 0.55 }}>
      <Plate ph={A(<SetCity t={t} red={1} ultron={interpolate(t, [0, 20], [0.4, 1], clamp)} flyers={0} lights={0.6} />)} keys={[k(0, 540, 1000, 1.0), k(end, 560, 900, 1.15, 2, linear)]} enter="whipD" exit="fade" shake={1} />
      <EdgeLight from="bottom" color={T.red} o={0.4} />
      <Dust color="#FF6B6B" o={0.4} seed="redcity" drift={[0.3, -0.5]} />
    </Light>
  );
});

// ============================== THINK ==============================
shot("think·tenang dulu", SCENES.think.from, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...COOL, a: -90, k: 0.3 }}>
      <Plate
        ph={A(
          <>
            <SetHall t={t} lit={0.2} night={1} />
            <Neural t={t} o={env(t, 10, 30)} />
          </>,
        )}
        keys={[k(0, 540, 900, 1.0), k(L(la("18")) + 10, 540, 860, 1.12, 0, linear)]}
        enter="fade"
        exit="whipU"
      />
    </Light>
  );
});

shot("think·1 pola, bukan niat", la("18") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const guess = L(wo("18", "menebak"));
  return (
    <Light v={{ ...COOL, a: -90, k: 0.6 }}>
      <Plate
        ph={A(
          <>
            <SetHall t={t} lit={0.5} />
            <Neural t={t * (t > guess ? 3 : 1)} c="#8BE8FF" o={env(t, guess - 6, guess + 10)} />
          </>,
        )}
        keys={[k(0, 300, 900, 1.15), k(L(le("18")) + 10, 760, 860, 1.3, 0, linear)]}
        enter="whipU"
        exit="whipL"
      />
      {[0.15, 0.4, 0.65, 0.9].map((p, i) => (
        <Sweep key={i} p={(t * 0.012 + p) % 1} color="#5BE0FF" ang={90} width={120} o={0.35} />
      ))}
      <Flare x={W / 2} y={860} color="#4FD8FF" o={0.6 * env(t, guess - 2, guess + 6, guess + 20, guess + 50)} />
    </Light>
  );
});

shot("think·2 tanpa ego (android)", la("19") - 4, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...WARM, a: lerp(t, 0, L(le("19")), -150, -50, linear), k: 1 }}>
      <Plate ph={A(<SetMech v="android" c1="#2E6B4F" c2="#E8B53A" glow="#FFE27A" bg="#8A7EA0" />)} keys={[k(0, 540, 1100, 1.1), k(L(wo("19", "Tujuannya")), 540, MS.head[1] + 60, 1.9, 0, ease), k(L(le("19")) + 12, 540, MS.head[1] + 40, 2.1, 0, linear)]} enter="whipL" exit="whipR" />
      <EdgeLight from="left" color="#FFD27A" o={0.35} />
      <Dust color="#FFF0C8" o={0.5} seed="vis" drift={[0.1, -0.25]} />
    </Light>
  );
});

shot("think·3 izin di tangan kita", la("20") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const hand = L(wo("20", "tangan"));
  const on = interpolate(t, [hand - 4, hand + 4], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Light v={{ ...COOL, a: -90, k: 0.55 + 0.45 * on }}>
      <Plate ph={A(<SetConsole t={t} on={on} press={on} />)} keys={[k(0, 540, 900, 1.0), k(hand, CONSOLE.sw[0], CONSOLE.sw[1] + 100, 1.6, 0, ease), k(L(le("20")) + 14, CONSOLE.sw[0], CONSOLE.sw[1] + 120, 1.75)]} enter="whipR" exit="flash">
        <Pool x={CONSOLE.sw[0]} y={CONSOLE.sw[1]} r={360 + 200 * on} dark={0.6} />
        <Glow x={CONSOLE.sw[0]} y={CONSOLE.sw[1] - 160} r={160} color="#5BFFA8" o={on} />
      </Plate>
      <Rays x={W / 2} y={820} color="#BFFFD9" o={0.35 * on} />
    </Light>
  );
});

const DANGER: { w: string; c1: string; bg: string }[] = [
  { w: "Tapi", c1: "#A9B0C2", bg: "#5A3A4E" },
  { w: "tujuan", c1: "#7A8090", bg: "#4E3446" },
  { w: "data", c1: "#C0C6D4", bg: "#5E3A48" },
  { w: "jawaban", c1: "#5A6075", bg: "#46283A" },
];
DANGER.forEach((d, i) => {
  const at = i === 0 ? la("21") - 4 : wo("21", d.w) - 3;
  const next = DANGER[i + 1] ? wo("21", DANGER[i + 1].w) : SCENES.verdict.from + 4;
  shot(`think·bahaya ${d.w}`, at, ({ L }) => {
    const t = useCurrentFrame();
    const end = L(next);
    const alarm = 0.5 + 0.5 * Math.sin(t * 0.35);
    const fx = [540, 420, 660, 540][i];
    const fy = [MS.head[1] + 100, MS.core[1], MS.head[1], MS.core[1] - 100][i];
    return (
      <Light v={{ ...RED, a: i % 2 ? -20 + 40 * alarm : 200 - 40 * alarm, k: 0.4 + 0.5 * alarm }}>
        <Plate ph={A(<SetMech v="ultron" c1={d.c1} c2="#30364A" glow="#FF2A3D" bg={d.bg} />)} keys={[k(0, fx, fy + 60, 1.6, i % 2 ? 4 : -4), k(end, fx, fy - 40, 1.85, i % 2 ? -2 : 2, linear)]} enter={i === 0 ? "flash" : i % 2 ? "whipL" : "whipR"} exit={i === DANGER.length - 1 ? "fade" : i % 2 ? "whipR" : "whipL"} ca={3} shake={2}>
          <Eye x={MS.eyeL[0]} y={MS.eyeL[1]} o={0.8} size={0.6} />
          <Eye x={MS.eyeR[0]} y={MS.eyeR[1]} o={0.8} size={0.6} />
        </Plate>
        <EdgeLight from={i % 2 ? "left" : "right"} color={T.red} o={0.6 * alarm} />
      </Light>
    );
  });
});

// ============================== VERDICT ==============================
shot("verdict·cahaya naik di wajah", SCENES.verdict.from, ({ L }) => {
  const t = useCurrentFrame();
  const beats = ["jelas", "ketat", "kritis"].map((w) => L(wo("22", w)));
  const lift = interpolate(t, [0, beats[0] + 20], [0, 1], clamp);
  return (
    <Light v={{ ...WARM, a: lerp(t, 0, beats[0] + 20, 120, -60), k: 0.3 + 0.7 * lift }}>
      <Plate ph={A(<SetPortrait t={t} />)} keys={[k(0, 540, PORTRAIT.face[1] + 120, 1.05), k(L(wo("22", "kontrol")) + 4, 540, PORTRAIT.face[1], 1.3, 0, linear)]} enter="fade" exit="whipL">
        <Pool x={PORTRAIT.face[0]} y={PORTRAIT.face[1]} r={280 + 300 * lift} dark={0.7 - 0.4 * lift} />
      </Plate>
      <Sweep p={interpolate(t, [beats[0] - 4, beats[0] + 24], [0, 1], clamp)} color="#FFE3A0" ang={65} o={0.5} />
    </Light>
  );
});

shot("verdict·kontrol ketat", wo("22", "kontrol") - 2, ({ L }) => {
  const t = useCurrentFrame();
  const b = L(wo("22", "ketat"));
  return (
    <Light v={{ ...WARM, a: lerp(t, 0, b + 20, -170, -60), k: 1 }}>
      <Plate ph={A(<SetMech v="hero" c1="#8A1A22" c2="#D9A23A" glow="#FFE7B0" bg="#8A6A5A" />)} keys={[k(0, 540, 1500, 1.1), k(L(wo("22", "kritis")) + 4, 540, 900, 1.2, 0, linear)]} enter="whipL" exit="whipR" />
      <Sweep p={interpolate(t, [b - 4, b + 24], [0, 1], clamp)} color="#FFE3A0" ang={65} o={0.5} />
    </Light>
  );
});

shot("verdict·kritis mengecek", wo("22", "kritis") - 3, ({ L }) => {
  const t = useCurrentFrame();
  const b = ENTER + 3;
  return (
    <Light v={{ key: "#FFC27A", shade: "#1B1240", a: -30, k: 1 }}>
      <Plate ph={A(<SetEdith t={t} />)} keys={[k(0, EDITH.lensR[0], 940, 1.6), k(L(la("23")) + 10, EDITH.lensL[0], 940, 1.5, 0, linear)]} enter="whipR" exit="whipU" />
      <Sweep p={interpolate(t, [b - 4, b + 24], [0, 1], clamp)} color="#FFE3A0" ang={65} o={0.5} />
      <Scan p={interpolate(t, [b, b + 50], [0, 1], clamp)} color="#FFD27A" o={0.5} />
    </Light>
  );
});

shot("verdict·Jarvis hebat karena Tony", la("23") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const tony = L(wo("23", "Tony"));
  const glow = env(t, tony - 4, tony + 6);
  return (
    <Light v={{ ...WARM, a: lerp(t, 0, tony + 10, -150, -70), k: 1 }}>
      <Plate ph={A(<SetDesk t={t} />)} keys={[k(0, DESK.hands[0], DESK.hands[1], 2.0), k(tony, 540, DESK.face[1] + 60, 1.5, 0, ease), k(L(SCENES.cta.from) + 8, 540, 960, 1.0, 0, easeOut)]} enter="whipU" exit="flash">
        <Glow x={DESK.face[0]} y={DESK.face[1]} r={500} color="#FFC93C" o={0.15 * glow} />
      </Plate>
      <Rays x={W / 2} y={300} color="#FFC93C" o={0.15 * glow + 0.05} spin={1} />
      <Dust color="#FFD98A" o={0.4} seed="ver" />
    </Light>
  );
});

// ============================== CTA ==============================
shot("cta·Jarvis | Ultron", SCENES.cta.from, ({ L }) => {
  const t = useCurrentFrame();
  const j = L(wo("24", "Jarvis,"));
  const u = L(wo("24", "Ultron?"));
  const goldUp = env(t, j - 4, j + 6, u - 4, u + 10) * 0.5 + 0.5;
  const redUp = env(t, u - 4, u + 6) * 0.5 + 0.5;
  const mid = 960;
  const top = `polygon(0 0, 100% 0, 100% ${mid}px, 0 ${mid}px)`;
  const bottom = `polygon(0 ${mid}px, 100% ${mid}px, 100% 100%, 0 100%)`;
  return (
    <>
      <AbsoluteFill style={{ clipPath: top }}>
        <Light v={{ ...WARM, a: -90, k: goldUp }}>
          <Plate ph={A(<SetOrb t={t} figure={false} />)} keys={[k(0, 540, 1240, 1.1), k(L(la("25")) + 6, 540, 1260, 1.2, 0, linear)]} bright={0.6 + 0.5 * goldUp} enter="flash" />
        </Light>
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: bottom }}>
        <Light v={{ ...RED, a: 90, k: redUp }}>
          <Plate ph={A(<SetMech v="ultron" {...ULTRON} bg="#5A3A4E" />)} keys={[k(0, 540, 960, 1.0), k(L(la("25")) + 6, 540, 960, 1.15, 0, linear)]} bright={0.6 + 0.5 * redUp} enter="flash" style={{ transform: "translateY(680px)" }}>
            <Eye x={MS.eyeL[0]} y={MS.eyeL[1]} o={redUp} size={0.6} />
            <Eye x={MS.eyeR[0]} y={MS.eyeR[1]} o={redUp} size={0.6} />
          </Plate>
        </Light>
      </AbsoluteFill>
      <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={mid - 4} width={W} height={8} fill="#ffffff" opacity={0.9} />
      </svg>
    </>
  );
});

shot("cta·kirim ke teman (kota senja)", la("25") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(TOTAL_FRAMES);
  return (
    <Light v={{ ...WARM, a: -170, k: interpolate(t, [end - 40, end], [1, 0.3], clamp) }}>
      <Plate ph={A(<SetCity t={t + 400} sky={0.7} lights={0.5} />)} keys={[k(0, CITY.top[0], CITY.top[1] + 100, 1.9), k(end, 540, 1000, 1.0, 0, easeOut)]} enter="whipU" />
      <Flare x={240} y={900} color="#FFB060" o={0.4} />
      <Dust color="#FFE8B8" o={0.6} seed="end" />
    </Light>
  );
});

// ---------------- reel ----------------
shots.sort((a, b) => a.at - b.at);

/** Semua shot: tiap shot mulai ENTER frame sebelum titik potong (overlap untuk whip/zoom), selesai di potongan berikutnya. */
export const Reel: React.FC = () => (
  <>
    {shots.map((s, i) => {
      const from = Math.max(0, s.at - (i === 0 ? 0 : ENTER));
      const end = i + 1 < shots.length ? shots[i + 1].at : TOTAL_FRAMES;
      const C = s.C;
      return (
        <Sequence key={s.name} from={from} durationInFrames={Math.max(1, end - from)} name={s.name}>
          <C L={(abs) => abs - from} />
        </Sequence>
      );
    })}
  </>
);

/** Titik potong (absolut) — untuk SFX. */
export const CUTS = () => shots.map((s) => ({ at: s.at, name: s.name }));
