import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, random, useCurrentFrame } from "remotion";
import { Camera, shake } from "./camera";
import { Bila, BilaAvatar, DanovaBadge, DanovaHero, HeroPose } from "./characters";
import { CanvaEditor, Poster, SiteCatalog, SiteDetail, StoryView, UploadSheet, WaChat, WaInbox } from "./site";
import { B, CONTENT, DAYS, H, IG, MONTHS, SAFE, SCENES, STORE_URL, SceneKey, Speaker, T, W, clamp, ease, easeOut, line, lineEnd, shadow, talkAt, wordAt } from "./theme";
import { AmbientBg, CityDay, ColorGrade, LampLight, WindowLight } from "./light";
import { BrandLogo, Check, Chip, Cross, Phone, Room, Sparkles, Vignette, abs, float, popStyle, rise, useIn, usePop } from "./ui";

// ============================================================
// Aturan komposisi: semua dikunci ke sumbu tengah x = 540.
// Konten penting di kolom CONTENT (x 150..930), y 220..1270; di bawahnya pita subtitle.
// ============================================================
const CX = W / 2;
const TOP = SAFE.top + 16; // baris HUD teratas

const useTalk = (scene: SceneKey, who: Speaker) => talkAt(useCurrentFrame() + SCENES[scene].from, who);

/** Baris rata tengah. */
const Row: React.FC<{ y: number; children: React.ReactNode; gap?: number; style?: React.CSSProperties }> = ({ y, children, gap = 16, style }) => (
  <div style={{ position: "absolute", left: CONTENT.x, width: CONTENT.w, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap, ...style }}>{children}</div>
);

/** Muncul (pop) mulai frame `at`. */
const Pop: React.FC<{ at: number; children: React.ReactNode; rot?: number }> = ({ at, children, rot = 0 }) => {
  const frame = useCurrentFrame();
  const p = usePop(at);
  if (frame < at - 1) return null;
  return <div style={popStyle(p, rot)}>{children}</div>;
};

/** Potongan shot: tampil di [from, to). */
const Shot: React.FC<{ from: number; to: number; children: React.ReactNode; enter?: "cut" | "zoom" }> = ({ from, to, children, enter = "cut" }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const p = interpolate(frame, [from, from + 9], [0, 1], { ...clamp, easing: ease });
  const st: React.CSSProperties = enter === "zoom" ? { transform: `scale(${1.18 - p * 0.18})`, filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined } : {};
  return <AbsoluteFill style={st}>{children}</AbsoluteFill>;
};

const Label: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = T.white, size = 26 }) => (
  <div style={{ fontFamily: B, fontWeight: 700, fontSize: size, letterSpacing: size * 0.14, textTransform: "uppercase", color, textAlign: "center" }}>{children}</div>
);

const Desk: React.FC<{ night?: boolean }> = ({ night }) => (
  <>
    <div style={abs(-900, 1150, { width: 2880, height: 40, borderRadius: 14, background: night ? "#57392A" : T.woodDeep })} />
    <div style={abs(-900, 1180, { width: 2880, height: 1700, background: night ? "#6B4A33" : T.wood })} />
  </>
);

// ---------- penempatan Bila di kamar (dunia 1080x1920) ----------
const BILA = { size: 700, x: CX - 350, y: 300 };
const FACE = { x: CX, y: BILA.y + (320 * BILA.size) / 600 }; // ~ (540, 681)

/** HP POV (layar menghadap penonton) di tengah frame. */
const POV_PHONE = { w: 500, h: 980, x: CX - 250, y: 250 };
const PovBg: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${T.sand} 0%, #BFA283 100%)` }} />;

// ============================================================
// Pendaratan superhero: berkas cahaya -> benturan -> gelombang kejut -> berdiri
// ============================================================
const HeroLanding: React.FC<{ at: number; groundY: number; size: number; pose?: HeroPose; talk: number }> = ({ at, groundY, size, pose = "hips", talk }) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  const hit = 7;
  const h = size * 2.05;
  const fall = interpolate(t, [0, hit], [-1400, 0], { ...clamp, easing: (x) => x * x });
  const stand = interpolate(t, [hit + 6, hit + 20], [0, 1], { ...clamp, easing: easeOut });
  const flash = interpolate(t, [hit - 1, hit + 1, hit + 12], [0, 1, 0], clamp);
  const footY = groundY - h * (740 / 820);
  const headY = footY + h * (96 / 820);
  const chestY = footY + h * (260 / 820);
  // cahaya "sang penyelamat": meledak saat mendarat, lalu menetap & bernapas
  const holy = interpolate(t, [hit, hit + 4, hit + 30], [0, 1.25, 0.85], clamp) * (1 + Math.sin(frame / 10) * 0.06);
  const rayRot = frame * 0.35;
  if (t < 0) return null;
  return (
    <>
      {/* sorot cahaya dari langit ke tubuhnya */}
      {/* blur di wrapper, clip-path di dalam -> tepi sorot cahaya lembut */}
      <div style={abs(CX - size * 1.1, -800, { width: size * 2.2, height: groundY + 840, filter: "blur(22px)", opacity: holy, mixBlendMode: "screen" })}>
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "linear-gradient(180deg, rgba(190,240,255,.0) 0%, rgba(190,240,255,.28) 55%, rgba(120,220,255,.42) 96%, rgba(120,220,255,0) 100%)",
            clipPath: "polygon(40% 0, 60% 0, 92% 100%, 8% 100%)",
          }}
        />
      </div>
      {/* god rays memancar dari kepala */}
      <div
        style={abs(CX - 1100, headY - 1100, {
          width: 2200,
          height: 2200,
          borderRadius: 999,
          background: `repeating-conic-gradient(from ${rayRot}deg, rgba(200,245,255,.55) 0deg 4deg, rgba(200,245,255,0) 4deg 13deg)`,
          maskImage: "radial-gradient(circle, #000 4%, rgba(0,0,0,.55) 22%, transparent 52%)",
          WebkitMaskImage: "radial-gradient(circle, #000 4%, rgba(0,0,0,.55) 22%, transparent 52%)",
          opacity: holy * 0.9,
          mixBlendMode: "screen",
        })}
      />
      {/* cahaya latar di belakang tubuh */}
      <div style={abs(CX - 520, chestY - 560, { width: 1040, height: 1040, borderRadius: 999, background: "radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(140,230,255,.6) 14%, rgba(56,150,255,.25) 34%, rgba(37,99,255,0) 62%)", opacity: holy, mixBlendMode: "screen" })} />
      {/* pantulan cahaya di tanah */}
      <div style={abs(CX - 420, groundY - 60, { width: 840, height: 120, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(170,240,255,.85) 0%, rgba(56,214,255,.25) 40%, rgba(56,214,255,0) 70%)", opacity: holy })} />
      {/* partikel cahaya naik */}
      {t >= hit &&
        Array.from({ length: 26 }).map((_, i) => {
          const life = 70;
          const k = ((t - hit) * (0.8 + random(`pl${i}`) * 0.6) + random(`po${i}`) * life) % life;
          const x = CX + (random(`px${i}`) - 0.5) * size * 1.9 + Math.sin((t + i * 9) / 14) * 12;
          const y = groundY - 20 - k * (7 + random(`pv${i}`) * 5);
          const s = 4 + random(`ps${i}`) * 7;
          return <div key={`m${i}`} style={abs(x, y, { width: s, height: s, borderRadius: 99, background: i % 4 ? "#CFF6FF" : T.white, boxShadow: `0 0 ${s * 2}px ${T.electric}`, opacity: Math.sin((k / life) * Math.PI) * holy })} />;
        })}
      {t < hit + 6 && (
        <div style={abs(CX - 40, -400, { width: 80, height: groundY + 400, background: "linear-gradient(180deg, rgba(56,214,255,0), rgba(56,214,255,.9))", filter: "blur(6px)", opacity: interpolate(t, [0, hit, hit + 6], [0.4, 1, 0], clamp) })} />
      )}
      {[0, 6, 12].map((d) => {
        const k = interpolate(t, [hit + d, hit + d + 26], [0, 1], { ...clamp, easing: easeOut });
        if (k <= 0 || k >= 1) return null;
        return <div key={d} style={abs(CX - 520 * k, groundY - 70 * k, { width: 1040 * k, height: 140 * k, borderRadius: "50%", border: `${8 * (1 - k)}px solid rgba(56,214,255,${1 - k})` })} />;
      })}
      {t >= hit &&
        Array.from({ length: 18 }).map((_, i) => {
          const k = t - hit;
          const dir = random(`dx${i}`) > 0.5 ? 1 : -1;
          const vx = dir * (4 + random(`vx${i}`) * 14);
          const vy = -(6 + random(`vy${i}`) * 12);
          const s = 6 + random(`s${i}`) * 12;
          return <div key={i} style={abs(CX + vx * k, groundY - 10 + vy * k + 0.6 * k * k, { width: s, height: s, borderRadius: 3, background: i % 3 ? T.electric : T.white, opacity: interpolate(k, [0, 26], [1, 0], clamp), transform: `rotate(${k * 12}deg)` })} />;
        })}
      <div style={abs(CX - size / 2, footY + fall, { transformOrigin: "50% 100%", transform: `scaleY(${t < hit ? 1.15 : 1})` })}>
        <DanovaHero size={size} pose={stand < 0.5 ? "land" : pose} talk={talk} power={0.6 + stand * 0.4} />
      </div>
      {/* rim light: tepi tubuh tersapu cahaya dari belakang */}
      <div style={abs(CX - size / 2, footY + fall, { width: size, height: h, background: "radial-gradient(ellipse at 50% 30%, rgba(200,245,255,.0) 40%, rgba(200,245,255,.35) 70%, rgba(200,245,255,0) 80%)", mixBlendMode: "screen", opacity: holy * 0.7, pointerEvents: "none" })} />
      {/* flare horizontal di kepala */}
      <div style={abs(CX - 620, headY - 6, { width: 1240, height: 12, borderRadius: 99, background: "linear-gradient(90deg, rgba(56,214,255,0), rgba(220,250,255,.95), rgba(56,214,255,0))", filter: "blur(2px)", opacity: holy * 0.75, transform: `scaleX(${0.7 + holy * 0.3})`, mixBlendMode: "screen" })} />
      <div style={abs(CX - 70, headY - 70, { width: 140, height: 140, borderRadius: 999, background: "radial-gradient(circle, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 70%)", opacity: holy * 0.6, mixBlendMode: "screen" })} />
      <AbsoluteFill style={{ background: T.white, opacity: flash * 0.9, pointerEvents: "none" }} />
    </>
  );
};

/** Posisi kepala (lingkaran D) hero di dunia, untuk membidik close-up. */
const heroHeadY = (groundY: number, size: number) => groundY - size * 2.05 * (740 / 820) + size * 2.05 * (96 / 820);

/** Shot close-up Danova (sudah mendarat, cahaya penyelamat aktif). num = angka besar di belakangnya. */
const HeroCloseUp: React.FC<{ talk: number; from: number; num?: string; pose?: HeroPose; z?: number }> = ({ talk, from, num, pose = "hips", z = 2.0 }) => {
  const head = heroHeadY(1150, 410);
  return (
    <>
      <Camera keys={[{ f: from, x: CX - 20, y: head + 90, z: z - 0.25, r: -1.5 }, { f: from + 50, x: CX, y: head + 70, z, r: 0.5 }]} hand={0.6}>
        <CityDay sunY={head} />
        {num && (
          <div style={abs(0, head - 150, { width: W, height: 300, display: "flex", alignItems: "center", justifyContent: "center", gap: 190, fontFamily: H, fontWeight: 800, fontSize: 200, lineHeight: 1, color: "rgba(56,214,255,.16)", WebkitTextStroke: "4px rgba(150,235,255,.8)", textShadow: "0 0 40px rgba(56,214,255,.6)" })}>
            <span>{num}</span>
            <span>{num}</span>
          </div>
        )}
        <HeroLanding at={-60} groundY={1150} size={410} talk={talk} pose={pose} />
      </Camera>
      <Vignette strength={0.5} />
    </>
  );
};

// ============================================================
// 1. HOOK — kenalan dengan Bila; rutinitas: desain di Canva -> upload story
// ============================================================
const L2 = line("02");
const HOOK = {
  name: wordAt("01", 1),
  premium: wordAt("01", 4),
  logos: [wordAt("01", 6), wordAt("01", 7), wordAt("01", 8)],
  pov: wordAt("02", 2) - 3,
  poster: [wordAt("02", 2) + 6, wordAt("02", 3), wordAt("02", 5) + 4, wordAt("02", 6)],
  upload: wordAt("02", 7),
  posted: wordAt("02", 7) + 18,
  wa: wordAt("02", 10),
  ig: wordAt("02", 12),
};
const HOOK_LOGOS: ("netflix" | "spotify" | "canva")[] = ["netflix", "spotify", "canva"];

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const talk = useTalk("hook", "bila");
  const pose = frame < HOOK.premium ? "wave" : frame >= L2.at - 6 ? "phone" : "idle";
  return (
    <AbsoluteFill>
      {/* SHOT 1-2: kamar Bila (close-up -> medium -> push ke HP) */}
      <Shot from={0} to={HOOK.pov}>
        <Camera
          keys={[
            { f: 0, x: FACE.x, y: FACE.y + 10, z: 1.45, r: -1.5 },
            { f: HOOK.name + 8, x: CX, y: FACE.y + 40, z: 1.25, r: 0 },
            { f: HOOK.logos[0] - 6, x: CX, y: 745, z: 1.0 },
            { f: L2.at, x: CX, y: 760, z: 1.02 },
            { f: HOOK.pov, x: CX, y: 860, z: 1.32 },
          ]}
          hand={0.8}
        >
          <Room night={0} drift={-frame * 0.12} />
          <Bila size={BILA.size} mood="smile" pose={pose} talk={talk} style={abs(BILA.x, BILA.y)} />
          <Desk />
          <WindowLight night={0} />
        </Camera>
        <ColorGrade tint="#FFB86B" strength={0.18} />
        <Vignette strength={0.22} />
        <Row y={TOP}>
          <Chip at={HOOK.name} bg={T.navy2} color={T.white} size={36} dot={T.amber}>
            Bila · pemilik BilaaStore
          </Chip>
        </Row>
        <Row y={330} gap={40}>
          {HOOK_LOGOS.map((k, i) => (
            <Pop key={k} at={HOOK.logos[i]} rot={-10}>
              <div style={{ transform: `translateY(${float(frame, 6, 22, i)}px)` }}>
                <BrandLogo name={k} size={130} />
              </div>
            </Pop>
          ))}
        </Row>
      </Shot>

      {/* SHOT 3: POV layar HP Bila */}
      <Shot from={HOOK.pov} to={99999} enter="zoom">
        <PovBg />
        <div style={abs(POV_PHONE.x, POV_PHONE.y, { transform: `rotate(${Math.sin(frame / 40) * 0.6}deg)` })}>
          <Phone width={POV_PHONE.w} height={POV_PHONE.h}>
            {frame < HOOK.posted ? <CanvaEditor poster={HOOK.poster} /> : <StoryView at={HOOK.posted} width={POV_PHONE.w - 24} />}
            <UploadSheet at={HOOK.upload} />
          </Phone>
        </div>
        <div style={abs(CX - 250 - 130, 640, { width: 110 })}>
          <Pop at={HOOK.wa} rot={-12}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <BrandLogo name="whatsapp" size={110} round />
              <div style={{ padding: "6px 14px", borderRadius: 99, background: T.white, fontFamily: H, fontWeight: 700, fontSize: 22, color: T.ink, boxShadow: shadow(6) }}>Status</div>
            </div>
          </Pop>
        </div>
        <div style={abs(CX + 250 + 20, 640, { width: 110 })}>
          <Pop at={HOOK.ig} rot={12}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <BrandLogo name="instagram" size={110} />
              <div style={{ padding: "6px 14px", borderRadius: 99, background: T.white, fontFamily: H, fontWeight: 700, fontSize: 22, color: T.ink, boxShadow: shadow(6) }}>Story</div>
            </div>
          </Pop>
        </div>
        <Sparkles at={HOOK.posted} x={CX} y={700} color={T.amber} spread={320} count={14} />
        <AbsoluteFill style={{ background: T.white, opacity: interpolate(frame, [HOOK.posted - 2, HOOK.posted, HOOK.posted + 6], [0, 0.55, 0], clamp) }} />
      </Shot>
    </AbsoluteFill>
  );
};

// ============================================================
// 2. EXPIRE (latar solid) — story cuma hidup 24 jam
// ============================================================
const EXP = {
  easy: wordAt("03", 0),
  timerIn: wordAt("03", 2),
  count: wordAt("03", 6),
  gone: wordAt("04", 1),
  people: wordAt("04", 2) + 2,
  ask: [wordAt("04", 5), wordAt("04", 7), wordAt("04", 9)],
  leave: wordAt("04", 10),
};
const RING = { cx: CX, cy: 700, r: 215 };
const fmt = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), Math.floor(s % 60)].map((n) => String(n).padStart(2, "0")).join(":");

const Customer: React.FC<{ cx: number; letter: string; color: string; ask: string; askAt: number; inAt: number; leaveAt: number; i: number }> = ({ cx, color, ask, askAt, inAt, leaveAt, i }) => {
  const frame = useCurrentFrame();
  const p = usePop(inAt + i * 4);
  const bubble = usePop(askAt);
  const leave = interpolate(frame, [leaveAt + i * 4, leaveAt + i * 4 + 22], [0, 1], { ...clamp, easing: ease });
  if (frame < inAt - 1) return null;
  return (
    <div style={{ position: "absolute", left: cx - 60, top: 1080, width: 120, opacity: 1 - leave * 0.85, transform: `translateY(${leave * 50}px)` }}>
      {frame >= askAt && (
        <div style={{ position: "absolute", bottom: 136, left: "50%", whiteSpace: "nowrap", padding: "12px 18px", borderRadius: 18, background: T.white, boxShadow: shadow(10), fontFamily: H, fontWeight: 700, fontSize: 24, color: T.ink, transform: `translateX(-50%) scale(${bubble})`, transformOrigin: "50% 100%" }}>
          {ask}
        </div>
      )}
      <div style={{ width: 120, height: 120, borderRadius: 99, background: interpolateColors(leave, [0, 1], [color, "#C9CFDB"]), border: `6px solid ${T.white}`, boxShadow: shadow(10), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: H, fontWeight: 800, fontSize: 50, color: T.white, ...popStyle(p) }}>
        <svg width={70} height={70} viewBox="0 0 24 24">
          <circle cx={12} cy={8.5} r={4.2} fill="#FFFFFF" />
          <path d="M3.8 21c.8-4.3 4.2-6.6 8.2-6.6s7.4 2.3 8.2 6.6" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  );
};

const Disintegrate: React.FC<{ at: number; size: number }> = ({ at, size }) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  const n = 9;
  const cell = size / n;
  const colors = [T.navy3, T.blue, T.electric, T.amber, T.white];
  return (
    <>
      {Array.from({ length: n * n }).map((_, i) => {
        const cx = i % n;
        const cy = Math.floor(i / n);
        if (Math.hypot(cx + 0.5 - n / 2, cy + 0.5 - n / 2) > n / 2) return null;
        const k = Math.max(0, t - (cx / n) * 10 - random(`d${i}`) * 6);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx * cell + (random(`x${i}`) - 0.3) * 14 * k,
              top: cy * cell - (random(`y${i}`) * 9 + 3) * k + 0.25 * k * k,
              width: cell * 0.92,
              height: cell * 0.92,
              borderRadius: 4,
              background: colors[Math.floor(random(`c${i}`) * colors.length)],
              opacity: interpolate(k, [0, 30], [1, 0], clamp),
              transform: `rotate(${k * 9 * (random(`r${i}`) - 0.5)}deg) scale(${1 - k / 50})`,
            }}
          />
        );
      })}
    </>
  );
};

export const SceneExpire: React.FC = () => {
  const frame = useCurrentFrame();
  const secs = interpolate(frame, [EXP.count, EXP.gone], [86400, 0], { ...clamp, easing: (t) => t * t * 0.4 + t * 0.6 });
  const frac = secs / 86400;
  const gone = frame >= EXP.gone;
  const timerP = useIn(EXP.timerIn);
  const heat = interpolate(frac, [0, 0.3, 1], [1, 0.6, 0], clamp);
  const circ = 2 * Math.PI * RING.r;
  return (
    <AbsoluteFill>
      <AmbientBg colors={["#FFFDF8", "#F1E1CB", "rgba(255,214,150,.9)", "rgba(150,190,255,.55)"]} />
      <Camera keys={[{ f: 0, z: 1.1, y: 700 }, { f: EXP.gone, z: 1.0, y: 745 }, { f: EXP.people + 20, z: 1.0, y: 790 }]} jolts={[shake(frame, EXP.gone, 22, 18)]}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="storyRing" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FDF497" />
              <stop offset="40%" stopColor="#FD5949" />
              <stop offset="70%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke="rgba(10,22,51,.08)" strokeWidth={18} />
          <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke={gone ? "#C9CFDB" : "url(#storyRing)"} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${circ * (gone ? 0 : Math.max(frac, 0.002))} ${circ}`} transform={`rotate(-90 ${RING.cx} ${RING.cy})`} />
        </svg>
        <div style={abs(RING.cx - 180, RING.cy - 180, { width: 360, height: 360, borderRadius: 999, overflow: gone ? "visible" : "hidden" })}>
          {!gone ? <Poster width={360} style={{ marginTop: -40, filter: `saturate(${1 - heat * 0.6})` }} /> : <Disintegrate at={EXP.gone} size={360} />}
        </div>
        {[
          { cx: CX - 270, letter: "a", color: "#B9C3D4", ask: "Masih jualan?" },
          { cx: CX, letter: "b", color: "#AEB9CB", ask: "Story-nya mana?" },
          { cx: CX + 270, letter: "c", color: "#C3CCDA", ask: "Kak??" },
        ].map((c, i) => (
          <Customer key={c.letter} {...c} i={i} inAt={EXP.people} askAt={EXP.ask[i]} leaveAt={EXP.leave} />
        ))}
      </Camera>
      <div style={{ position: "absolute", left: CONTENT.x, width: CONTENT.w, top: TOP, ...rise(timerP, 30) }}>
        <Label color={gone ? T.red : T.blue}>{gone ? "Story kedaluwarsa" : "Story aktif"}</Label>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 116, lineHeight: 1.05, letterSpacing: -2, textAlign: "center", color: interpolateColors(heat, [0, 1], [T.ink, T.red]), fontVariantNumeric: "tabular-nums" }}>{fmt(secs)}</div>
      </div>
      {!gone && (
        <Row y={960}>
          <Chip at={EXP.easy} size={34}>
            <Check size={38} /> Gampang
          </Chip>
        </Row>
      )}
    </AbsoluteFill>
  );
};

// ============================================================
// 3. LOOP (malam, time-lapse) — upload lagi; papan yang dihapus tiap malam
// ============================================================
const L5 = line("05");
const L6 = line("06");
const LOOP = { cu: wordAt("05", 5), uploads: [wordAt("05", 3), wordAt("05", 5)], pan: L6.at - 10, erase: wordAt("06", 6), eraseEnd: lineEnd("06") + 4 };

const Calendar: React.FC<{ day: number }> = ({ day }) => (
  <div style={{ width: 160, borderRadius: 20, overflow: "hidden", background: T.white, boxShadow: shadow(10), textAlign: "center" }}>
    <div style={{ background: T.blue, color: T.white, fontFamily: H, fontWeight: 700, fontSize: 24, padding: "8px 0" }}>{DAYS[day % 7]}</div>
    <div style={{ fontFamily: H, fontWeight: 800, fontSize: 74, color: T.ink, lineHeight: 1.15 }}>{(day % 30) + 1}</div>
  </div>
);

const BOARD = [
  { t: "JUAL AKUN PREMIUM", size: 56, color: T.blue },
  { t: "Netflix ........ 25rb", size: 44, color: T.ink },
  { t: "Spotify ........ 18rb", size: 44, color: T.ink },
  { t: "Canva Pro ...... 15rb", size: 44, color: T.ink },
  { t: "DM aja ya kak!", size: 44, color: T.amberDeep },
];

const Whiteboard: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const BW = 760;
  const ex = interpolate(frame, [from, to], [-140, BW + 40], { ...clamp, easing: ease });
  const ey = 130 + Math.sin(frame / 2.2) * 80 + interpolate(frame, [from, to], [0, 140], clamp);
  return (
    <div style={{ position: "relative", width: BW, height: 600, borderRadius: 24, background: "#FDFDFB", border: "16px solid #C8CEDA", boxShadow: shadow(18), overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, padding: "46px 48px", display: "flex", flexDirection: "column", gap: 20, clipPath: `inset(0 0 0 ${Math.max(0, ex + 70)}px)` }}>
        {BOARD.map((l) => (
          <div key={l.t} style={{ fontFamily: H, fontWeight: 700, fontStyle: "italic", fontSize: l.size, color: l.color, whiteSpace: "pre" }}>
            {l.t}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: Math.max(0, ex + 70), background: "rgba(200,206,218,.12)" }} />
      {frame >= from && frame <= to + 8 && (
        <div style={{ position: "absolute", left: ex, top: ey, width: 150, height: 80, borderRadius: 14, background: T.navy2, transform: `rotate(${Math.sin(frame / 2.2) * 10}deg)`, boxShadow: shadow(10) }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 26, borderRadius: "0 0 14px 14px", background: "#E6E6E6" }} />
        </div>
      )}
    </div>
  );
};

/** Dinding kamar Bila sebelah kanan (dunia x 1080..2160): papan jualan di atas laci, disorot lampu gantung. */
const BoardWall: React.FC<{ eraseFrom: number; eraseTo: number; erased: boolean }> = ({ eraseFrom, eraseTo, erased }) => {
  const frame = useCurrentFrame();
  const X = 1080;
  const swing = Math.sin(frame / 28) * 2;
  return (
    <>
      <div style={abs(X, -900, { width: 1980, height: 3720, background: "linear-gradient(180deg, #232A55 0%, #232A55 30%, #171D40 70%, #111632 100%)" })} />
      {/* panel kayu dinding bawah */}
      <div style={abs(X, 1010, { width: 1980, height: 900, background: "#2A2449" })} />
      <div style={abs(X, 1006, { width: 1980, height: 8, background: "#3A3360" })} />
      {/* lampu tumblr */}
      {Array.from({ length: 12 }).map((_, i) => {
        const on = 0.55 + 0.45 * Math.sin(frame / 9 + i * 1.3);
        return <div key={i} style={abs(X + 60 + i * 84, 236 + Math.sin((i / 11) * Math.PI) * 34, { width: 13, height: 18, borderRadius: 99, background: "#FFD58A", boxShadow: `0 0 26px rgba(255,190,90,${on})` })} />;
      })}
      {/* jam dinding */}
      <div style={abs(X + 70, 330, { width: 120, height: 120, borderRadius: 99, background: "#F4EEE6", border: "8px solid #57392A" })}>
        <div style={{ position: "absolute", left: 48, top: 14, width: 6, height: 40, borderRadius: 9, background: T.ink, transformOrigin: "50% 100%", transform: `rotate(${erased ? 0 : -6}deg)` }} />
        <div style={{ position: "absolute", left: 49, top: 26, width: 5, height: 28, borderRadius: 9, background: T.red, transformOrigin: "50% 100%", transform: `rotate(${erased ? 0 : -3}deg)` }} />
      </div>
      {/* tali & lampu gantung */}
      <div style={abs(X + CX - 2, -300, { width: 4, height: 500, background: "#0B0F24" })} />
      <div style={abs(X + CX - 70, 190, { width: 140, height: 70, borderRadius: "70px 70px 10px 10px", background: "#0E1330", transform: `rotate(${swing}deg)`, transformOrigin: "50% -200px" })} />
      {/* papan */}
      <div style={abs(X + CX - 380, 360)}>
        <Whiteboard from={eraseFrom} to={eraseTo} />
      </div>
      {/* sticky notes */}
      {[
        [X + CX - 410, 340, "#FFD86B", -8],
        [X + CX + 330, 860, "#9FD8FF", 7],
      ].map(([x, y, c, rot], i) => (
        <div key={i} style={abs(x as number, y as number, { width: 90, height: 90, background: c as string, transform: `rotate(${rot}deg)` })} />
      ))}
      {/* laci + barang */}
      <div style={abs(X + CX - 320, 1040, { width: 640, height: 220, borderRadius: 14, background: "#4A3328" })}>
        {[0, 1].map((i) => (
          <div key={i} style={{ position: "absolute", left: 24, right: 24, top: 24 + i * 96, height: 76, borderRadius: 8, background: "#57392A" }}>
            <div style={{ position: "absolute", left: "50%", top: 32, width: 60, height: 10, marginLeft: -30, borderRadius: 9, background: "#C9A27E" }} />
          </div>
        ))}
      </div>
      <div style={abs(X + CX + 170, 960, { width: 70, height: 80, borderRadius: "10px 10px 18px 18px", background: "#F4EEE6" })} />
      {[-14, 0, 14].map((r, i) => (
        <div key={i} style={abs(X + CX + 186 + (i - 1) * 16, 890, { width: 30, height: 80, borderRadius: "50% 50% 50% 50% / 70% 70% 30% 30%", background: "#4C9466", transform: `rotate(${r}deg)`, transformOrigin: "50% 100%" })} />
      ))}
      {/* sorot lampu gantung ke papan */}
      <LampLight x={X + CX} y={250} length={1000} width={980} color="rgba(255,205,140,.5)" />
    </>
  );
};

export const SceneLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const talk = useTalk("loop", "bila");
  const lapse = Math.max(0, frame - (L5.at - 6));
  const sky = 0.5 - 0.5 * Math.cos(lapse / 7);
  const day = Math.floor(lapse / 14);
  const panBlur = interpolate(frame, [LOOP.pan, LOOP.pan + 7, LOOP.pan + 14], [0, 16, 0], clamp);
  const stampIdx = frame >= LOOP.uploads[1] ? 1 : frame >= LOOP.uploads[0] ? 0 : -1;
  const stampAt = stampIdx >= 0 ? LOOP.uploads[stampIdx] : 0;
  const stampP = interpolate(frame, [stampAt, stampAt + 6], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill style={{ filter: panBlur > 0.3 ? `blur(${panBlur}px)` : undefined }}>
      <Camera
        keys={[
          { f: 0, x: CX, y: 760, z: 1.08 },
          { f: LOOP.cu - 1, x: CX, y: 745, z: 1.16 },
          { f: LOOP.cu, x: CX, y: FACE.y + 40, z: 2.0 },
          { f: LOOP.pan, x: CX, y: FACE.y + 40, z: 2.15 },
          { f: LOOP.pan + 14, x: 1080 + CX, y: 690, z: 1.0 },
          { f: LOOP.eraseEnd, x: 1080 + CX, y: 680, z: 1.08 },
        ]}
        hand={1}
      >
        <Room night={0.7} sky={sky} drift={-frame * 0.1} />
        <div style={abs(70, 760)}>
          <Calendar day={day} />
        </div>
        <Bila size={BILA.size} mood="tired" pose="phone" talk={talk} tilt={3} screenLight={0.8} style={abs(BILA.x, BILA.y + 16)} />
        <div style={abs(-900, 1150, { width: 1980, height: 40, borderRadius: 14, background: "#57392A" })} />
        <div style={abs(-900, 1180, { width: 1980, height: 1700, background: "#6B4A33" })} />
        <WindowLight night={0.8} strength={0.8} />
        <LampLight x={880} y={760} length={600} width={520} strength={0.7} />
        {/* dinding kamar sebelah kanan: papan jualan di atas meja kerja */}
        <BoardWall eraseFrom={LOOP.erase} eraseTo={LOOP.eraseEnd} erased={frame >= LOOP.erase} />
      </Camera>
      <ColorGrade tint="#4D6BFF" strength={0.22} />
      <Vignette strength={0.4} />
      {frame < LOOP.pan && (
        <Row y={TOP}>
          <Chip at={L5.at} bg={T.white} size={34} dot={T.blue}>
            Upload story · hari ke-{day + 1}
          </Chip>
        </Row>
      )}
      {stampIdx >= 0 && frame < LOOP.pan && (
        <Row y={330}>
          <div style={{ padding: "12px 28px", border: `6px solid ${T.amber}`, borderRadius: 16, color: T.amber, background: "rgba(5,14,38,.55)", fontFamily: H, fontWeight: 800, fontSize: 46, letterSpacing: 3, transform: `rotate(${stampIdx ? 4 : -4}deg) scale(${2 - stampP})`, opacity: stampP }}>
            UPLOAD LAGI
          </div>
        </Row>
      )}
    </AbsoluteFill>
  );
};

// ============================================================
// 4. MEET — Bila curhat, Danova (superhero) datang
// ============================================================
const L7 = line("07");
const L8 = line("08");
const MEET = { call: wordAt("07", 4), cu: wordAt("07", 5), land: L8.at - 20, heroCu: wordAt("08", 3), heroMid: wordAt("08", 7), pills: [wordAt("08", 4), wordAt("08", 6), wordAt("08", 8)] };

export const SceneMeet: React.FC = () => {
  const frame = useCurrentFrame();
  const talkB = useTalk("meet", "bila");
  const talkD = useTalk("meet", "danova");
  const words = "Aku cuma mau website yang bisa cepat dipakai.".split(" ");
  const shown = words.filter((_, i) => frame >= wordAt("07", 5 + i)).length;
  const bubble = useIn(L7.at);
  const callGlow = interpolate(frame, [MEET.call, MEET.call + 6, MEET.land], [0, 1, 0.6], clamp);
  return (
    <AbsoluteFill>
      {/* SHOT 1: Bila menulis pesan ke Danova */}
      <Shot from={0} to={MEET.land}>
        <Camera keys={[{ f: 0, x: CX, y: 760, z: 1.02 }, { f: MEET.cu - 1, x: CX, y: 750, z: 1.1 }, { f: MEET.cu, x: CX, y: FACE.y + 40, z: 1.9 }, { f: MEET.land, x: CX, y: FACE.y + 30, z: 2.05 }]} hand={0.8}>
          <Room night={0.15} sky={0.42} drift={-frame * 0.12} />
          <Bila size={BILA.size} mood={frame > MEET.call ? "surprised" : "neutral"} pose="phone" talk={talkB} screenLight={0.3} gaze={frame > MEET.call + 4 ? "up" : "down"} style={abs(BILA.x, BILA.y)} />
          <Desk />
          <WindowLight night={0.1} strength={1.1} />
        </Camera>
        <ColorGrade tint="#FF9A5A" strength={0.2} />
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 22%, rgba(56,214,255,${callGlow * 0.3}) 0%, rgba(37,99,255,0) 38%)`, mixBlendMode: "screen" }} />
        <Vignette strength={0.45} />
        <Row y={TOP + 10}>
          <div style={{ maxWidth: 700, padding: "24px 30px", borderRadius: "30px 30px 30px 8px", background: T.white, boxShadow: shadow(18, 0.25), ...rise(bubble, 40) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: B, fontWeight: 700, fontSize: 22, color: T.sub, marginBottom: 8 }}>
              Ke: <DanovaBadge size={30} /> Danova Digital
            </div>
            <div style={{ fontFamily: H, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: T.ink, minHeight: 46 }}>
              {shown === 0 ? <span style={{ letterSpacing: 6, color: T.faint }}>{".".repeat(1 + (Math.floor(frame / 6) % 3))}</span> : words.slice(0, shown).join(" ")}
            </div>
          </div>
        </Row>
      </Shot>

      {/* SHOT 2: Danova mendarat (low angle) */}
      <Shot from={MEET.land} to={99999}>
        <Camera
          keys={[
            { f: MEET.land, x: CX, y: 1000, z: 1.25, r: -2 },
            { f: MEET.land + 30, x: CX, y: 780, z: 1.02, r: 0 },
            { f: MEET.heroCu - 1, x: CX, y: 770, z: 1.06 },
            { f: MEET.heroCu, x: CX, y: heroHeadY(1150, 410) + 70, z: 2.0 },
            { f: MEET.heroMid - 1, x: CX, y: heroHeadY(1150, 410) + 60, z: 2.15 },
            { f: MEET.heroMid, x: CX, y: 700, z: 1.35 },
            { f: MEET.heroMid + 90, x: CX, y: 720, z: 1.25 },
          ]}
          jolts={[shake(frame, MEET.land + 7, 28, 20)]}
        >
          <CityDay sunY={heroHeadY(1150, 410)} />
          <HeroLanding at={MEET.land} groundY={1150} size={410} talk={talkD} />
        </Camera>
        <Row y={TOP} gap={14}>
          {["Sederhana", "Cepat jadi", "Kerja terus"].map((s, i) => (
            <Chip key={s} at={MEET.pills[i]} bg={i === 1 ? T.electric : T.white} color={T.navy} size={32}>
              {s}
            </Chip>
          ))}
        </Row>
      </Shot>
    </AbsoluteFill>
  );
};

// ============================================================
// 5. PLAN (latar solid terang) — 1 katalog, 2 detail, 3 WhatsApp
// ============================================================
const L10 = line("10");
const L11 = line("11");
const PLAN = {
  tiles: [0, 1, 2, 3, 4, 5].map((i) => wordAt("09", 4) + i * 4),
  cuts: [
    [0, wordAt("09", 1)],
    [L10.at - 4, wordAt("10", 1)],
    [L11.at - 4, wordAt("11", 1)],
  ] as [number, number][],
  tap: wordAt("10", 1) + 4,
  toDetail: wordAt("10", 1) + 12,
  hl: [wordAt("10", 4), wordAt("10", 5), wordAt("10", 6)] as [number, number, number],
  btn: [wordAt("11", 2), wordAt("11", 4)] as [number, number],
  click: wordAt("11", 6),
  toWa: wordAt("11", 6) + 8,
  wa: wordAt("11", 10),
};
const PH = { w: 440, h: 820, x: CX - 220, y: 410 };

const Stepper: React.FC<{ step: number; talk: number }> = ({ step, talk }) => (
  <div style={{ position: "absolute", left: CONTENT.x, top: TOP - 6, width: CONTENT.w, display: "flex", alignItems: "center", gap: 10 }}>
    <DanovaBadge size={70} talk={talk} />
    {["Katalog", "Detail", "WhatsApp"].map((s, i) => {
      const on = i === step;
      const done = i < step;
      return (
        <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "14px 6px", borderRadius: 99, background: on ? T.blue : done ? "#DCE6FF" : T.white, color: on ? T.white : done ? T.blue : T.faint, fontFamily: H, fontWeight: 700, fontSize: 24, boxShadow: on ? `0 10px 30px rgba(37,99,255,.35)` : shadow(4, 0.04) }}>
          <span style={{ width: 32, height: 32, borderRadius: 99, background: on ? T.white : done ? T.blue : T.ice, color: on ? T.blue : done ? T.white : T.faint, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{done ? "✓" : i + 1}</span>
          {s}
        </div>
      );
    })}
  </div>
);

export const ScenePlan: React.FC = () => {
  const frame = useCurrentFrame();
  const talk = useTalk("plan", "danova");
  const step = frame < L10.at - 4 ? 0 : frame < L11.at - 4 ? 1 : 2;
  const phoneP = useIn(0, 16, 80, 1);
  const toDetail = interpolate(frame, [PLAN.toDetail, PLAN.toDetail + 12], [0, 1], { ...clamp, easing: ease });
  const toWa = interpolate(frame, [PLAN.toWa, PLAN.toWa + 12], [0, 1], { ...clamp, easing: ease });
  const inner = PH.w - PH.w * 0.048;
  const tilt = (1 - phoneP) * 28;
  return (
    <AbsoluteFill>
      <AmbientBg colors={["#F8FBFF", "#D6E3FF", "rgba(255,255,255,1)", "rgba(110,160,255,.55)"]} />
      <Camera
        keys={[
          { f: 0, z: 0.94, r: -1 },
          { f: PLAN.tiles[0], z: 1.0, r: 0 },
          { f: PLAN.hl[0] - 4, z: 1.05, r: 0.6 },
          { f: PLAN.toWa, z: 1.0, r: 0 },
          { f: PLAN.wa + 40, z: 1.03, r: -0.5 },
        ]}
        hand={0.3}
      >
        <div style={abs(PH.x, PH.y, { perspective: 1600 })}>
          <div style={{ transform: `rotateY(${-tilt + Math.sin(frame / 38) * 7}deg) rotateX(${tilt * 0.4 + 3}deg) translateY(${(1 - phoneP) * 300}px)`, opacity: phoneP }}>
            <Phone width={PH.w} height={PH.h}>
              <div style={{ position: "absolute", inset: 0, transform: `translateX(${-toDetail * 100}%)` }}>
                <SiteCatalog width={inner} tilesAt={PLAN.tiles} tapIndex={0} tapAt={PLAN.tap} />
              </div>
              {toDetail > 0 && (
                <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - toDetail) * 100 - toWa * 100}%)` }}>
                  <SiteDetail width={inner} hl={PLAN.hl} btnAt={PLAN.btn} tapAt={PLAN.click} />
                </div>
              )}
              {toWa > 0 && (
                <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - toWa) * 100}%)` }}>
                  <WaChat width={inner} at={PLAN.toWa + 6} />
                </div>
              )}
            </Phone>
          </div>
        </div>
        {[
          [PLAN.tap, PH.x + 115, PH.y + 440],
          [PLAN.click, PH.x + 300, PH.y + 775],
        ].map(([at, x, y], i) => {
          const o = interpolate(frame, [at - 10, at - 2, at + 8, at + 14], [0, 1, 1, 0], clamp);
          const press = interpolate(frame, [at - 2, at + 2, at + 8], [1, 0.8, 1], clamp);
          return o > 0 ? <div key={i} style={abs(x - 34, y - 34, { width: 68, height: 68, borderRadius: 99, background: "rgba(10,22,51,.25)", border: "4px solid rgba(255,255,255,.95)", opacity: o, transform: `scale(${press})` })} /> : null;
        })}
      </Camera>
      <Stepper step={step} talk={talk} />
      {PLAN.cuts.map(([a, b], i) => (
        <Shot key={i} from={a} to={b}>
          <HeroCloseUp talk={talk} from={a} num={String(i + 1)} pose={i === 2 ? "point" : "hips"} />
        </Shot>
      ))}
      {frame >= PLAN.wa - 1 && (
        <Row y={700}>
          <Pop at={PLAN.wa} rot={-4}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px 14px 14px", borderRadius: 99, background: T.green, color: T.white, fontFamily: H, fontWeight: 800, fontSize: 32, boxShadow: `0 16px 40px rgba(37,211,102,.4)` }}>
              <BrandLogo name="whatsapp" size={52} round style={{ boxShadow: "none", border: "2px solid rgba(255,255,255,.7)" }} /> Langsung ke WA Bila
            </div>
          </Pop>
        </Row>
      )}
    </AbsoluteFill>
  );
};

// ============================================================
// 6. LIVE — besoknya website jalan; order masuk WA; toko buka 24 jam
// ============================================================
const L12 = line("12");
const L13 = line("13");
const LIVE = {
  tomorrow: L12.at - 4,
  live: wordAt("12", 1),
  jalan: wordAt("12", 3),
  pov: L13.at - 4,
  chats: [wordAt("13", 2), wordAt("13", 4), wordAt("13", 7), wordAt("13", 8) + 6],
  back: wordAt("13", 9) - 4,
  storyGone: wordAt("13", 11),
  open: wordAt("13", 12),
};

export const SceneLive: React.FC = () => {
  const frame = useCurrentFrame();
  const talk = useTalk("live", "bila");
  const sign = interpolate(frame, [LIVE.open, LIVE.open + 3, LIVE.open + 5, LIVE.open + 8, LIVE.open + 10], [0, 1, 0.3, 1, 1], clamp);
  const signP = usePop(LIVE.open);
  const storyFade = interpolate(frame, [LIVE.storyGone, LIVE.storyGone + 12], [1, 0], clamp);
  const room = (pose: "cheer" | "phone" | "idle", mood: "happy" | "smile") => (
    <>
      <Room night={0} sky={0} drift={-frame * 0.12} />
      <Bila size={BILA.size} mood={mood} pose={pose} talk={talk} screenLight={pose === "phone" ? 0.35 : 0} gaze={pose === "phone" ? "down" : "front"} style={abs(BILA.x, BILA.y)} />
      <Desk />
      <WindowLight night={0} strength={1.25} />
    </>
  );
  return (
    <AbsoluteFill>
      {/* SHOT 1: besoknya — website live */}
      <Shot from={0} to={LIVE.pov}>
        <Camera keys={[{ f: 0, x: CX, y: FACE.y + 40, z: 1.95 }, { f: LIVE.jalan - 1, x: CX, y: FACE.y + 40, z: 2.1 }, { f: LIVE.jalan, x: CX, y: 745, z: 1.0 }, { f: LIVE.pov, x: CX, y: 760, z: 1.05 }]} hand={0.8}>
          {room(frame >= LIVE.jalan ? "cheer" : "idle", frame >= LIVE.jalan ? "happy" : "smile")}
          <Sparkles at={LIVE.jalan} x={FACE.x} y={FACE.y - 180} color={T.amber} spread={340} count={16} />
        </Camera>
        <Vignette strength={0.2} />
        <Row y={TOP}>
          <Chip at={LIVE.tomorrow} bg={T.amber} size={38}>
            Besoknya
          </Chip>
        </Row>
        <Row y={TOP + 90}>
          <Chip at={LIVE.live} bg={T.white} size={32} dot={T.green}>
            {STORE_URL} · LIVE
          </Chip>
        </Row>
      </Shot>

      {/* SHOT 2: POV HP Bila — order masuk ke WhatsApp */}
      <Shot from={LIVE.pov} to={LIVE.back} enter="zoom">
        <PovBg />
        <div style={abs(POV_PHONE.x, POV_PHONE.y)}>
          <Phone width={POV_PHONE.w} height={POV_PHONE.h}>
            <WaInbox width={POV_PHONE.w - 24} at={LIVE.chats} />
          </Phone>
        </div>
      </Shot>

      {/* SHOT 3: kembali ke Bila — story boleh hilang, toko tetap buka */}
      <Shot from={LIVE.back} to={99999}>
        <Camera keys={[{ f: LIVE.back, x: CX, y: 745, z: 1.12 }, { f: LIVE.back + 90, x: CX, y: 745, z: 1.02 }]} hand={0.8}>
          {room("phone", "smile")}
        </Camera>
        <Vignette strength={0.2} />
        {frame < LIVE.open && (
          <Row y={TOP + 20}>
            <div style={{ opacity: storyFade, transform: `scale(${0.7 + storyFade * 0.3})`, padding: 7, borderRadius: 99, background: "linear-gradient(45deg,#FDF497,#FD5949,#D6249F,#285AEB)" }}>
              <div style={{ width: 130, height: 130, borderRadius: 99, overflow: "hidden", border: `6px solid ${T.white}` }}>
                <Poster width={130} />
              </div>
            </div>
          </Row>
        )}
        <Sparkles at={LIVE.storyGone} x={CX} y={TOP + 90} color="#B8C2D8" spread={140} count={12} />
        {frame >= LIVE.open && (
          <Row y={TOP + 10}>
            <div
              style={{
                padding: "20px 42px",
                borderRadius: 28,
                background: T.navy,
                border: `5px solid rgba(56,214,255,${0.35 + sign * 0.65})`,
                boxShadow: `0 0 ${60 * sign}px rgba(56,214,255,.65), inset 0 0 ${26 * sign}px rgba(56,214,255,.45)`,
                fontFamily: H,
                fontWeight: 800,
                fontSize: 54,
                letterSpacing: 4,
                color: `rgba(214,246,255,${0.3 + sign * 0.7})`,
                textShadow: `0 0 ${18 * sign}px ${T.electric}`,
                transform: `scale(${signP})`,
                whiteSpace: "nowrap",
              }}
            >
              TOKO BUKA · 24 JAM
            </div>
          </Row>
        )}
      </Shot>
    </AbsoluteFill>
  );
};

// ============================================================
// 7. GROWTH (latar solid navy) — order naik tiap bulan
// ============================================================
const L15 = line("15");
const GROW = { cu: wordAt("14", 2), chartIn: wordAt("14", 2) - 4, bars: MONTHS.map((_, i) => wordAt("14", 2) + 6 + i * 5), arrow: wordAt("14", 4), rows: L15.at, strike: wordAt("15", 2), check: wordAt("15", 7) };

export const SceneGrowth: React.FC = () => {
  const frame = useCurrentFrame();
  const talkD = useTalk("growth", "danova");
  const talkB = useTalk("growth", "bila");
  const chart = useIn(GROW.chartIn, 16, 90, 1);
  const rowsP = useIn(GROW.rows);
  const checkP = usePop(GROW.check);
  const max = MONTHS[MONTHS.length - 1].v;
  const CH = { x: CONTENT.x, y: 340, w: CONTENT.w, h: 540 };
  const barW = 86;
  const gap = (CH.w - 80 - barW * MONTHS.length) / (MONTHS.length - 1);
  const draw = interpolate(frame, [GROW.arrow - 6, GROW.arrow + 18], [0, 1], { ...clamp, easing: ease });
  const strike = interpolate(frame, [GROW.strike, GROW.strike + 10], [0, 1], { ...clamp, easing: ease });
  const total = Math.round(interpolate(frame, [GROW.bars[0], GROW.bars[5] + 16], [0, max], clamp));
  const pts = MONTHS.map((m, i) => [40 + i * (barW + gap) + barW / 2, CH.h - 90 - (m.v / max) * 320 - 60]);
  return (
    <AbsoluteFill>
      <AmbientBg colors={[T.navy3, T.navy, "rgba(56,130,255,.6)", "rgba(56,214,255,.35)"]} />
      <Camera keys={[{ f: 0, y: 600, z: 1.12, r: -1.5 }, { f: GROW.arrow + 20, y: 650, z: 1.04, r: 0 }, { f: GROW.rows + 10, y: 745, z: 1.0 }]} hand={0.3}>
        <Row y={250} gap={14} style={{ opacity: chart }}>
          <DanovaBadge size={62} talk={talkD} />
          <div style={{ fontFamily: H, fontWeight: 800, fontSize: 40, color: T.white }}>Order BilaaStore</div>
          <div style={{ fontFamily: H, fontWeight: 800, fontSize: 40, color: T.electric, fontVariantNumeric: "tabular-nums" }}>{total}/bln</div>
        </Row>
        <div style={abs(CH.x, CH.y, { perspective: 1400 })}>
          <div style={{ position: "relative", width: CH.w, height: CH.h, borderRadius: 32, background: T.white, boxShadow: "0 30px 80px rgba(0,0,0,.35)", transform: `rotateX(${(1 - chart) * 40}deg)`, transformOrigin: "50% 100%", opacity: chart }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ position: "absolute", left: 30, right: 30, top: 120 + i * 100, height: 2, background: T.line }} />
            ))}
            {MONTHS.map((m, i) => {
              const p = interpolate(frame, [GROW.bars[i], GROW.bars[i] + 14], [0, 1], { ...clamp, easing: easeOut });
              const h = (m.v / max) * 320 * p;
              const left = 40 + i * (barW + gap);
              return (
                <div key={m.m}>
                  <div style={{ position: "absolute", left, bottom: 90, width: barW, height: h, borderRadius: "16px 16px 6px 6px", background: i === MONTHS.length - 1 ? T.blue : `rgba(37,99,255,${0.3 + i * 0.1})` }} />
                  <div style={{ position: "absolute", left, bottom: 98 + h, width: barW, textAlign: "center", fontFamily: H, fontWeight: 700, fontSize: 24, color: T.ink, opacity: p }}>{Math.round(m.v * p)}</div>
                  <div style={{ position: "absolute", left, bottom: 40, width: barW, textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 24, color: T.sub }}>{m.m}</div>
                </div>
              );
            })}
            <svg width={CH.w} height={CH.h} style={{ position: "absolute", inset: 0 }}>
              <path d={`M${pts.map(([x, y]) => `${x} ${y}`).join(" L")}`} fill="none" stroke={T.amber} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 * (1 - draw)} />
            </svg>
            <div style={{ position: "absolute", left: 30, top: 26 }}>
              <Chip at={GROW.arrow + 8} bg={T.amber} size={28}>
                ↑ naik tiap bulan
              </Chip>
            </div>
          </div>
        </div>
        {frame >= GROW.rows && (
          <div style={abs(CONTENT.x, 930, { width: CONTENT.w, ...rise(rowsP, 40) })}>
            <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
              <BilaAvatar size={150} mood={talkB > 0 ? "smile" : "happy"} talk={talkB} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "18px 22px", borderRadius: 22, background: "rgba(255,255,255,.12)", fontFamily: H, fontWeight: 700, fontSize: 29, color: interpolateColors(strike, [0, 1], [T.white, "rgba(255,255,255,.45)"]) }}>
                  {strike > 0.5 ? <Cross size={44} /> : <BrandLogo name="instagram" size={44} />}
                  Update story tiap hari
                  <div style={{ position: "absolute", left: 80, top: "50%", height: 5, width: `${strike * 68}%`, borderRadius: 9, background: T.red }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 22px", borderRadius: 22, background: T.white, fontFamily: H, fontWeight: 700, fontSize: 29, color: T.ink, ...popStyle(checkP) }}>
                  <Check size={44} />
                  Website jualan 24 jam
                </div>
              </div>
            </div>
          </div>
        )}
      </Camera>
      <Shot from={0} to={GROW.cu}>
        <HeroCloseUp talk={talkD} from={0} />
      </Shot>
    </AbsoluteFill>
  );
};

// ============================================================
// 8. CTA — pertanyaan ke penonton, Danova mendarat, ajakan DM
// ============================================================
const L17 = line("17");
const CTA = { wide: L17.at - 2, dm: wordAt("17", 0), handle: wordAt("17", 3), free: wordAt("17", 5) };
const CTA_GROUND = 880;
const CTA_SIZE = 300;

export const SceneCta: React.FC = () => {
  const frame = useCurrentFrame();
  const talk = useTalk("cta", "danova");
  const head = heroHeadY(CTA_GROUND, CTA_SIZE);
  return (
    <AbsoluteFill>
      <Camera
        keys={[
          { f: 0, x: CX, y: head + 40, z: 2.6 },
          { f: CTA.wide - 1, x: CX, y: head + 50, z: 2.35 },
          { f: CTA.wide, x: CX, y: 760, z: 1.18 },
          { f: CTA.wide + 20, x: CX, y: 745, z: 1.0 },
          { f: CTA.free + 60, x: CX, y: 745, z: 1.04 },
        ]}
        jolts={[shake(frame, CTA.wide, 18, 14)]}
        hand={0.6}
      >
        <CityDay sunY={head} ground={CTA_GROUND} />
        <HeroLanding at={-60} groundY={CTA_GROUND} size={CTA_SIZE} pose="point" talk={talk} />
        <div style={abs(CONTENT.x, 920, { width: CONTENT.w, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: interpolate(frame, [CTA.wide, CTA.wide + 10], [0, 1], clamp) })}>
          <div style={{ fontFamily: H, fontWeight: 800, fontSize: 52, color: T.navy }}>
            Danova <span style={{ color: T.blue }}>Digital</span>
          </div>
          <Chip at={CTA.dm} bg={T.amber} size={44}>
            DM “website”
          </Chip>
          <Chip at={CTA.handle} bg={T.white} color={T.blue} size={34}>
            {IG}
          </Chip>
          <Chip at={CTA.free} bg={T.blue} color={T.white} size={32} dot={T.green}>
            Konsultasi gratis
          </Chip>
        </div>
        <Sparkles at={CTA.dm} x={CX} y={1030} color={T.amber} spread={300} count={14} />
      </Camera>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ============================================================
// SFX (frame absolut) — tanpa musik latar. "impact" = sfx-impact.wav milik video ini.
// ============================================================
export const IMPACT = "impact";
export const sfxCues = (): [number, string, number][] => {
  const s = SCENES;
  const at = (k: SceneKey, f: number) => s[k].from + f;
  return [
    [at("hook", 2), "rise.wav", 0.2],
    [at("hook", HOOK.name), "pop.wav", 0.3],
    ...HOOK.logos.map((t): [number, string, number] => [at("hook", t), "pop.wav", 0.32]),
    [at("hook", HOOK.pov), "whoosh.wav", 0.4],
    [at("hook", HOOK.poster[0]), "pop.wav", 0.18],
    [at("hook", HOOK.poster[1]), "pop.wav", 0.18],
    [at("hook", HOOK.poster[3]), "pop.wav", 0.22],
    [at("hook", HOOK.upload), "rise.wav", 0.28],
    [at("hook", HOOK.posted), "ding.wav", 0.32],
    [at("hook", HOOK.wa), "pop.wav", 0.3],
    [at("hook", HOOK.ig), "pop.wav", 0.3],
    [at("expire", 0), "whoosh.wav", 0.35],
    [at("expire", EXP.easy), "pop.wav", 0.25],
    ...Array.from({ length: 14 }).map((_, i): [number, string, number] => [at("expire", EXP.count + i * ((EXP.gone - EXP.count) / 14)), "tick.wav", 0.2 + i * 0.012]),
    [at("expire", EXP.gone), IMPACT, 0.5],
    [at("expire", EXP.gone), "whoosh.wav", 0.35],
    ...EXP.ask.map((t): [number, string, number] => [at("expire", t), "pop.wav", 0.22]),
    [at("loop", 0), "whoosh.wav", 0.35],
    ...Array.from({ length: 8 }).map((_, i): [number, string, number] => [at("loop", L5.at - 6 + i * 14), "tick.wav", 0.16]),
    ...LOOP.uploads.map((t): [number, string, number] => [at("loop", t), IMPACT, 0.3]),
    [at("loop", LOOP.cu), "whoosh.wav", 0.22],
    [at("loop", LOOP.pan), "whoosh.wav", 0.45],
    [at("loop", LOOP.erase), "whoosh.wav", 0.2],
    [at("meet", 0), "whoosh.wav", 0.3],
    [at("meet", MEET.call), "rise.wav", 0.45],
    [at("meet", MEET.land), "whoosh.wav", 0.5],
    [at("meet", MEET.land + 7), IMPACT, 0.9],
    [at("meet", MEET.heroCu), "whoosh.wav", 0.25],
    [at("meet", MEET.heroMid), "whoosh.wav", 0.2],
    ...MEET.pills.map((t): [number, string, number] => [at("meet", t), "pop.wav", 0.3]),
    [at("plan", 0), "whoosh.wav", 0.35],
    ...PLAN.cuts.flatMap(([a, b]): [number, string, number][] => [[at("plan", a), "rise.wav", 0.25], [at("plan", b), "whoosh.wav", 0.3]]),
    ...PLAN.tiles.map((t): [number, string, number] => [at("plan", t), "pop.wav", 0.14]),
    [at("plan", PLAN.tap), "tick.wav", 0.4],
    [at("plan", PLAN.toDetail), "whoosh.wav", 0.2],
    ...PLAN.hl.map((t): [number, string, number] => [at("plan", t), "ding.wav", 0.15]),
    [at("plan", PLAN.click), "tick.wav", 0.4],
    [at("plan", PLAN.toWa), "whoosh.wav", 0.2],
    [at("plan", PLAN.toWa + 52), "pop.wav", 0.3],
    [at("plan", PLAN.wa), "ding.wav", 0.3],
    [at("live", 0), "whoosh.wav", 0.35],
    [at("live", LIVE.tomorrow), "pop.wav", 0.3],
    [at("live", LIVE.live), "pop.wav", 0.25],
    [at("live", LIVE.jalan), "rise.wav", 0.35],
    [at("live", LIVE.pov), "whoosh.wav", 0.3],
    ...LIVE.chats.map((t): [number, string, number] => [at("live", t), "ding.wav", 0.28]),
    [at("live", LIVE.back), "whoosh.wav", 0.25],
    [at("live", LIVE.storyGone), "whoosh.wav", 0.18],
    [at("live", LIVE.open), "cash.wav", 0.4],
    [at("growth", 0), "whoosh.wav", 0.35],
    [at("growth", GROW.cu), "whoosh.wav", 0.3],
    ...GROW.bars.map((t, i): [number, string, number] => [at("growth", t), "pop.wav", 0.14 + i * 0.03]),
    [at("growth", GROW.arrow + 8), "cash.wav", 0.4],
    [at("growth", GROW.strike), "whoosh.wav", 0.2],
    [at("growth", GROW.check), "ding.wav", 0.3],
    [at("cta", 0), "rise.wav", 0.3],
    [at("cta", CTA.wide), "whoosh.wav", 0.45],
    [at("cta", CTA.wide), IMPACT, 0.55],
    [at("cta", CTA.dm), "pop.wav", 0.4],
    [at("cta", CTA.handle), "pop.wav", 0.3],
    [at("cta", CTA.free), "ding.wav", 0.35],
  ];
};
