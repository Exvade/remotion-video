import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Bot, BotKind, Kita } from "./characters";
import { FAR, Pos, Room, Steam, useTalk } from "./kit";
import { B, H, T, clamp, lineAt, wordAt, wordOf } from "./theme";
import { Headline, Tag, abs, inAt, mono, popAt, rise, useIn, usePop, win } from "./ui";
import { AI_VISUALS, SKILL_VISUALS } from "./visuals";
import { Img } from "remotion";
import { brandFile } from "../../../../shared/assets";
import { Alive, TonyArt } from "./refs";

const film = (n: string) => brandFile("danova-digital", `images/ai-ultron/film/${n}`);

// ============================================================
// 1. HOOK — dulu nonton Iron Man (2008) -> sekarang punya Jarvis (2026)
// ============================================================
export const SceneHook: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("hook");
  const sw = wordAt("02", 0) - 6;
  const rev = interpolate(f, [sw - 2, sw + 26], [0, 1], clamp);
  const year = Math.round(interpolate(f, [sw - 4, sw + 26], [2008, 2026], clamp));
  const iron = wordOf("01", "Iron");
  const punya = wordOf("01", "Punya");
  const cheer = f >= iron && f < punya + 12 ? 150 + Math.sin(f / 3) * 14 : 12;
  const pBub = usePop(punya);
  const inH = useIn(0, 16, 120);
  const flick = 0.8 + 0.2 * Math.sin(f / 3) + (f % 37 < 2 ? -0.3 : 0);
  const wave = 100 + Math.sin(f / 4) * 26;
  const on = f >= sw + 24;
  return (
    <>
      <div style={{ ...abs(0, 245), width: 1080, textAlign: "center", ...rise(inH, 20) }}>
        <Tag color={on ? T.electric : T.gold} size={30}>
          {on ? "SEKARANG" : "IRON MAN"} · {year}
        </Tag>
      </div>

      {/* A: 2008 — Kita di depan TV */}
      <div style={{ opacity: 1 - rev }}>
        <Room />
        <div style={{ ...abs(90, 330), width: 210, height: 260, borderRadius: 18, background: "#0A1030", border: "8px solid #2A335E" }}>
          {[[40, 50], [140, 90], [90, 160], [160, 200], [50, 210]].map(([x, y], i) => <div key={i} style={{ ...abs(x, y), width: 6, height: 6, borderRadius: 9, background: "#fff", opacity: 0.5 + Math.sin(f / 8 + i) * 0.4 }} />)}
          <div style={{ ...abs(110, 24), width: 54, height: 54, borderRadius: 99, background: "#EEF3FF" }} />
        </div>
        <div style={{ ...abs(610, 590), width: 340, height: 250, borderRadius: 24, background: "#2A335E" }} />
        <div style={{ ...abs(628, 608), width: 304, height: 214, borderRadius: 14, background: "#0A0F22", overflow: "hidden", boxShadow: `0 0 70px ${T.gold}66` }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle, ${T.gold}55, transparent 70%)`, opacity: flick }} />
          <div style={{ ...abs(0, 0), width: 304, height: 214, overflow: "hidden", opacity: flick }}>
            <Img src={film("tony-stark.jpg")} style={{ width: 460, height: 214, objectFit: "cover", objectPosition: "30% 30%", transform: `scale(${1.05 + f * 0.0004})`, opacity: flick }} />
          </div>
        </div>
        <div style={{ ...abs(740, 840), width: 80, height: 40, background: "#2A335E" }} />
        <div style={{ ...abs(690, 874), width: 180, height: 14, borderRadius: 7, background: "#2A335E" }} />
        <Pos cx={330} top={1060 - 1.3 * 330} w={330}>
          <Kita size={330} mood="happy" talk={talk} raiseL={cheer} raiseR={cheer} />
        </Pos>
        {f >= punya && (
          <div style={{ opacity: Math.min(1, pBub * 2), transform: `scale(${0.5 + 0.5 * pBub})`, transformOrigin: "330px 700px" }}>
            <div style={{ ...abs(215, 380), width: 230, height: 190, borderRadius: 110, background: "#fff" }} />
            <div style={{ ...abs(318, 575), width: 30, height: 30, borderRadius: 30, background: "#fff" }} />
            <div style={{ ...abs(335, 612), width: 18, height: 18, borderRadius: 30, background: "#fff" }} />
            <Pos cx={330} top={392} w={120}><Bot kind="jarvis" size={120} mood="happy" float={4} /></Pos>
          </div>
        )}
      </div>

      {/* B: 2026 — Kita + Jarvis di meja kerja */}
      <div style={{ clipPath: `circle(${rev * 1500}px at 540px 780px)` }}>
        <Room day={1} />
        <div style={{ ...abs(760, 320), width: 230, height: 270, borderRadius: 20, background: "linear-gradient(#5B8CFF,#9FD0FF)", border: "8px solid #2F3F86" }}>
          <div style={{ ...abs(110, 30), width: 70, height: 70, borderRadius: 99, background: T.gold, boxShadow: `0 0 40px ${T.gold}` }} />
          <div style={{ ...abs(20, 150), width: 110, height: 40, borderRadius: 30, background: "#fff", opacity: 0.9 }} />
        </div>
        <Pos cx={290} top={1000 - 274 - 4} w={300}>
          <Kita size={300} sit mood="happy" talk={talk} raiseL={on ? 130 + Math.sin(f / 5) * 12 : 10} raiseR={12} />
        </Pos>
        <div style={{ ...abs(60, 1000), width: 520, height: 36, borderRadius: 10, background: "#3A4FA8" }} />
        <div style={{ ...abs(90, 1036), width: 26, height: 150, background: "#2A3C86" }} />
        <div style={{ ...abs(520, 1036), width: 26, height: 150, background: "#2A3C86" }} />
        <div style={{ ...abs(330, 900), width: 190, height: 100, borderRadius: 10, background: "#C9D0E4" }} />
        <div style={{ ...abs(330, 990), width: 210, height: 14, borderRadius: 7, background: "#9AA6C4" }} />
        <Pos cx={790} top={560} w={330}>
          <Bot kind="jarvis" size={330} mood="happy" talk={talk} raiseR={wave} raiseL={20} />
        </Pos>
        <div style={{ ...abs(0, 1195), width: 1080, textAlign: "center", opacity: on ? 1 : 0 }}>
          <Tag color={T.green} size={30}>J.A.R.V.I.S. ▸ ONLINE</Tag>
        </div>
        {on && [0, 1, 2, 3, 4, 5].map((i) => {
          const t = f - (sw + 24);
          const a = (i / 6) * Math.PI * 2;
          const r = Math.min(120, t * 6);
          return <div key={i} style={{ ...abs(790 + Math.cos(a) * (140 + r), 780 + Math.sin(a) * (140 + r) * 0.9), width: 14, height: 14, background: T.gold, transform: "rotate(45deg)", opacity: Math.max(0, 1 - t / 30) }} />;
        })}
      </div>
    </>
  );
};

// ============================================================
// 2. TONY — Jarvis, Friday, Edith
// ============================================================
export const AIS: { id: string; kind: BotKind; name: string; role: string; color: string }[] = [
  { id: "03", kind: "jarvis", name: "J.A.R.V.I.S.", role: "Asisten serba bisa", color: T.electric },
  { id: "04", kind: "friday", name: "F.R.I.D.A.Y.", role: "Penerus Jarvis. Sigap & santai", color: T.orange },
  { id: "05", kind: "edith", name: "E.D.I.T.H.", role: "Terhubung ke satelit dunia", color: T.pink },
];
const PLATES: Record<string, { file: string; pos: string }> = {
  jarvis: { file: "jarvis-gold.png", pos: "50% 50%" },
  friday: { file: "friday-ai.png", pos: "50% 40%" },
  edith: { file: "edith.png", pos: "50% 55%" },
};
/** Cuplikan film asli (aset dari user di danova-design) dalam bingkai berpendar. */
const FilmPlate: React.FC<{ kind: BotKind; t: number; color: string }> = ({ kind, t, color }) => {
  const pl = PLATES[kind];
  const p = Math.min(1, Math.max(0, t / 14));
  return (
    <div style={{ ...abs(668, 560 + (1 - p) * 30), width: 262, height: 190, borderRadius: 18, overflow: "hidden", opacity: p, boxShadow: `0 0 50px ${color}66, 0 14px 30px rgba(0,0,0,0.5)`, border: `3px solid ${color}88` }}>
      <Img src={film(pl.file)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pl.pos, transform: `scale(${1.04 + t * 0.0012})` }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${color}22, transparent 60%)`, mixBlendMode: "screen" }} />
    </div>
  );
};
export const SceneTony: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("tony");
  const starts = AIS.map((a) => wordAt(a.id, 0) - 8);
  return (
    <>
      {AIS.map((a, i) => {
        const s = starts[i];
        const e = (starts[i + 1] ?? FAR) + 8;
        const o = win(f, s, e, 10);
        const t = f - s;
        const p = inAt(f, s, 14, 110);
        const slide = (1 - p) * (i % 2 ? -420 : 420);
        const wave = t < 50 ? 105 + Math.sin(t / 3) * 24 : 22;
        return (
          <div key={a.id} style={{ opacity: o }}>
            <div style={{ ...abs(250, 925), width: 580, height: 70, borderRadius: 999, background: `${a.color}33`, boxShadow: `0 0 60px ${a.color}55` }} />
            <Pos cx={540} top={400} w={420} style={{ transform: `translateX(${slide}px)` }}>
              <Bot kind={a.kind} size={420} mood="happy" talk={f >= wordAt(a.id, 0) ? talk : 0} raiseR={wave} raiseL={14} blinkOffset={i * 20} />
            </Pos>
            <FilmPlate kind={a.kind} t={t} color={a.color} />
            <Pos cx={190} top={790} w={229}>
              <Alive f={f} amp={4} speed={16} sway={1.4}><TonyArt size={400} talk={t < 40 ? Math.abs(Math.sin(t / 2.5)) : 0} armR={t > 8 ? 70 + Math.sin(t / 4) * 14 : 8} armL={4} /></Alive>
            </Pos>
            <div style={{ ...abs(0, 1015), width: 1080, textAlign: "center", fontFamily: mono, fontWeight: 800, fontSize: 56, color: a.color, letterSpacing: 6, textShadow: `0 0 30px ${a.color}99` }}>{a.name}</div>
            <div style={{ ...abs(0, 1105), width: 1080, textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 36, color: T.text }}>{a.role}</div>
          </div>
        );
      })}
    </>
  );
};

// ============================================================
// 3. POWER — Jarvis mengerjakan apa saja
// ============================================================
export const SKILLS: { t: string; c: string; word: string }[] = [
  { t: "Nulis", c: T.electric, word: "Nulis," },
  { t: "Ngoding", c: T.green, word: "ngoding," },
  { t: "Desain", c: T.pink, word: "desain," },
  { t: "Riset", c: T.gold, word: "riset," },
  { t: "Terjemah", c: T.orange, word: "terjemah," },
  { t: "Bikin video", c: T.red, word: "video," },
  { t: "Belajar skill baru", c: T.blue, word: "belajar" },
];
export const ScenePower: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("power");
  const bStart = lineAt("07") - 6;
  const cStart = lineAt("08") - 6;
  const a = win(f, 0, bStart + 6);
  const b = win(f, bStart, cStart + 6);
  const c = win(f, cStart, FAR);
  const starts = SKILLS.map((s) => wordOf("06", s.word) - 4);
  const cur = Math.max(0, starts.filter((s) => f >= s).length - 1);
  const hard = wordOf("07", "berhari");
  const menit = wordOf("07", "menit");
  const crossed = interpolate(f, [hard, menit - 6], [0, 28], clamp);
  const sw = interpolate(f, [menit - 2, menit + 22], [0, 360], clamp);
  const done = f >= menit - 4;
  const c1 = lineAt("08") - 4;
  const c2 = wordOf("08", "nggak") - 4;
  const c3 = wordOf("08", "Dan") - 4;
  const people: { shirt: string; hair: string; hat?: boolean; glasses?: boolean; bot: BotKind }[] = [
    { shirt: T.pink, hair: "#2A1B12", glasses: true, bot: "chatgpt" },
    { shirt: T.orange, hair: "#6B3A1E", hat: true, bot: "friday" },
    { shirt: T.green, hair: "#1B1B1B", bot: "claude" },
    { shirt: T.gold, hair: "#8A5A2B", glasses: true, bot: "gemini" },
    { shirt: T.electric, hair: "#3A2A1E", hat: true, bot: "copilot" },
  ];
  const pops = people.map((_, i) => popAt(f, c3 + i * 6));
  return (
    <>
      <div style={{ opacity: a }}>
        <div style={{ ...abs(0, 215), width: 1080, textAlign: "center" }}>
          <Tag color={T.electric} size={28}>Tinggal ngomong</Tag>
        </div>
        {SKILLS.map((s, i) => {
          const V = SKILL_VISUALS[i];
          const st = starts[i];
          const o = win(f, st, (starts[i + 1] ?? bStart + 6) + 6, 8);
          return (
            <div key={s.t} style={{ opacity: o }}>
              <div style={{ ...abs(306, 262), width: 600, height: 600, transform: `scale(${interpolate(f - st, [0, 10], [0.6, 0.78], clamp)})`, transformOrigin: "50% 0" }}>
                <V t={f - st} />
              </div>
              <Headline size={58} color={s.c} style={{ ...abs(0, 745), width: 1080, textShadow: `0 0 30px ${s.c}88` }}>{s.t}</Headline>
            </div>
          );
        })}
        <Pos cx={270} top={1060 - 274} w={280}>
          <Kita size={280} sit mood="happy" raiseL={f - starts[cur] < 14 ? 150 : 14} raiseR={f - starts[cur] < 14 ? 150 : 14} />
        </Pos>
        <div style={{ ...abs(70, 1060), width: 440, height: 30, borderRadius: 10, background: "#3A4FA8" }} />
        <div style={{ ...abs(300, 965), width: 150, height: 95, borderRadius: 8, background: "#C9D0E4" }} />
        <Pos cx={820} top={820} w={260}>
          <Bot kind="jarvis" size={260} mood="happy" talk={talk} raiseR={125 + Math.sin(f / 5) * 8} raiseL={20} />
        </Pos>
      </div>

      <div style={{ opacity: b }}>
        {[{ x: 300, tag: "DULU", c: T.red }, { x: 780, tag: "SEKARANG", c: T.green }].map((col) => (
          <div key={col.tag} style={{ ...abs(col.x - 200, 240), width: 400, textAlign: "center" }}>
            <Tag color={col.c} size={28}>{col.tag}</Tag>
          </div>
        ))}
        <div style={{ opacity: done ? 0.3 : 1 }}>
          <Pos cx={300} top={345} w={250}>
            <Kita size={250} sit mood="sad" sweat raiseL={110} raiseR={30} />
          </Pos>
          <div style={{ ...abs(110, 585), width: 380, height: 24, borderRadius: 8, background: "#3A4FA8" }} />
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ ...abs(130 + i * 6, 565 - i * 14), width: 90, height: 18, borderRadius: 4, background: "#EEF3FF", transform: `rotate(${i % 2 ? 3 : -2}deg)` }} />)}
          {Array.from({ length: 28 }, (_, i) => {
            const d = crossed > i;
            return <div key={i} style={{ ...abs(104 + (i % 7) * 57, 660 + Math.floor(i / 7) * 46), width: 50, height: 40, borderRadius: 9, background: d ? `${T.red}30` : T.panel, border: `2px solid ${d ? T.red : T.line}`, display: "flex", alignItems: "center", justifyContent: "center", color: d ? T.red : T.sub, fontFamily: mono, fontWeight: 700, fontSize: 20 }}>{d ? "✕" : i + 1}</div>;
          })}
        </div>
        <Pos cx={740} top={345} w={250}>
          <Kita size={250} sit mood={done ? "happy" : "neutral"} raiseL={done ? 100 : 20} raiseR={20} blinkOffset={30} />
        </Pos>
        <div style={{ ...abs(580, 585), width: 380, height: 24, borderRadius: 8, background: "#3A4FA8" }} />
        <div style={{ ...abs(660, 540), width: 38, height: 46, borderRadius: "6px 6px 14px 14px", background: "#fff" }} />
        {done && <Steam x={676} y={528} />}
        <Pos cx={900} top={330} w={150}>
          <Bot kind="jarvis" size={150} mood="happy" raiseL={done ? 150 : 30} raiseR={done ? 150 : 30} />
        </Pos>
        <svg style={abs(680, 650)} width={200} height={200} viewBox="-100 -100 200 200">
          <circle r={86} fill={T.panel} stroke={done ? T.green : T.line} strokeWidth={8} />
          <rect x={-10} y={-108} width={20} height={14} rx={4} fill={done ? T.green : T.line} />
          <path d="M0 -86A86 86 0 1 1 -0.01 -86" fill="none" stroke={T.green} strokeWidth={8} strokeLinecap="round" strokeDasharray={540} strokeDashoffset={540 * (1 - sw / 360)} opacity={sw > 0 ? 1 : 0} />
          <line y2={-62} stroke={done ? T.green : T.sub} strokeWidth={6} strokeLinecap="round" transform={`rotate(${sw})`} />
          <circle r={8} fill="#fff" />
        </svg>
        <div style={{ ...abs(80, 900), width: 440, textAlign: "center", fontFamily: H, fontWeight: 800, fontSize: 42, color: T.red, whiteSpace: "nowrap" }}>berhari-hari</div>
        <div style={{ ...abs(560, 900), width: 440, textAlign: "center", fontFamily: H, fontWeight: 800, fontSize: 54, color: T.green, opacity: done ? 1 : 0 }}>menit</div>
      </div>

      <div style={{ opacity: c }}>
        {(() => {
          const o = win(f, c1, c2 + 6, 8);
          const t = f - c1;
          const ph = (t / 70) % 1;
          const night = Math.sin(ph * Math.PI * 2) < 0;
          const ang = ph * Math.PI * 2;
          return (
            <div style={{ opacity: o }}>
              <div style={{ ...abs(330, 240), width: 420, height: 260, borderRadius: 24, overflow: "hidden", border: "8px solid #3A4FA8", background: night ? "linear-gradient(#0A1030,#1B2A6B)" : "linear-gradient(#5B8CFF,#9FD0FF)" }}>
                <div style={{ ...abs(180 + Math.cos(ang) * 150, 150 - Math.sin(ang) * 120 - 20), width: 64, height: 64, borderRadius: 99, background: night ? "#EEF3FF" : T.gold, boxShadow: `0 0 40px ${night ? "#9FD0FF" : T.gold}` }} />
                <div style={{ ...abs(0, 190), width: 420, height: 80, background: night ? "#0B1030" : "#2BC46A" }} />
              </div>
              <div style={{ ...abs(0, 520), width: 1080, textAlign: "center" }}><Tag color={T.electric} size={34}>24/7</Tag></div>
              <Pos cx={270} top={1040 - 274} w={280}>
                <Kita size={280} sit sleep mood="neutral" raiseL={10} raiseR={10} />
              </Pos>
              <div style={{ ...abs(70, 1040), width: 440, height: 30, borderRadius: 10, background: "#3A4FA8" }} />
              {[0, 1, 2].map((i) => <div key={i} style={{ ...abs(330 + i * 30, 740 - ((t * 1.2 + i * 25) % 90)), fontFamily: H, fontWeight: 800, fontSize: 36 + i * 12, color: T.electric, opacity: 1 - ((t * 1.2 + i * 25) % 90) / 90 }}>z</div>)}
              <Pos cx={790} top={640} w={300}>
                <Bot kind="jarvis" size={300} mood="happy" raiseL={30 + Math.abs(Math.sin(t / 5)) * 50} raiseR={30 + Math.abs(Math.sin(t / 5 + 1.5)) * 50} />
              </Pos>
            </div>
          );
        })()}
        {(() => {
          const o = win(f, c2, c3 + 6, 8);
          const t = f - c2;
          return (
            <div style={{ opacity: o }}>
              <Pos cx={290} top={620} w={280}>
                <Kita size={280} sit mood="sad" sweat raiseL={90} raiseR={25} />
              </Pos>
              <div style={{ ...abs(70, 894), width: 440, height: 30, borderRadius: 10, background: "#3A4FA8" }} />
              <div style={{ ...abs(380, 850), width: 38, height: 46, borderRadius: "6px 6px 14px 14px", background: "#fff" }} />
              <Pos cx={760} top={400} w={360}>
                <Bot kind="jarvis" size={360} mood="happy" raiseL={115 + Math.sin(t / 4) * 8} raiseR={115 + Math.sin(t / 4) * 8} glow={1.3} />
              </Pos>
              <div style={{ ...abs(660, 300), width: 200, height: 90, borderRadius: 16, border: `7px solid ${T.green}`, display: "flex", gap: 8, padding: 8 }}>
                {[0, 1, 2, 3].map((i) => <div key={i} style={{ flex: 1, borderRadius: 6, background: T.green, opacity: 0.6 + 0.4 * Math.abs(Math.sin(t / 8 + i)) }} />)}
              </div>
              <Headline size={52} color={T.green} style={{ ...abs(0, 1000), width: 1080 }}>Nggak capek, nggak ngeluh</Headline>
            </div>
          );
        })()}
        <div style={{ opacity: win(f, c3, FAR, 8) }}>
          {people.map((p, i) => {
            const x = 190 + i * 175;
            return (
              <div key={i} style={{ opacity: f < c3 + i * 6 ? 0 : 1, transform: `translateY(${(1 - pops[i]) * 80}px)` }}>
                <Pos cx={x} top={640} w={160}>
                  <Kita size={160} mood="happy" shirt={p.shirt} hair={p.hair} hat={p.hat} glasses={p.glasses} raiseL={120} raiseR={20} blinkOffset={i * 17} />
                </Pos>
                <Pos cx={x} top={470 + Math.sin(f / 12 + i) * 8} w={110}>
                  <Bot kind={p.bot} size={110} mood="happy" float={3} blinkOffset={i * 9} />
                </Pos>
              </div>
            );
          })}
          <Headline size={54} color={T.gold} style={{ ...abs(0, 960), width: 1080 }}>Pelajar sampai pemilik warung</Headline>
        </div>
      </div>
    </>
  );
};

// ============================================================
// 4. ROSTER — tiap AI punya karakter & aksi khas
// ============================================================
export const ROSTER: { name: string; kind: BotKind; role: string; tag?: string; c: string; id: string; w: string }[] = [
  { name: "ChatGPT", kind: "chatgpt", role: "Si serba bisa", tag: "≈ JARVIS", c: "#10C9A0", id: "09", w: "ChatGPT," },
  { name: "Claude", kind: "claude", role: "Nulis & ngoding, rapi dan teliti", c: "#E8805A", id: "09", w: "Claude," },
  { name: "Gemini", kind: "gemini", role: "Riset, gambar, dan video", c: "#8E7CFF", id: "10", w: "Gemini," },
  { name: "DeepSeek", kind: "deepseek", role: "Bernalar, biaya murah", c: "#4D7CFF", id: "10", w: "DeepSeek," },
  { name: "Grok", kind: "grok", role: "Nyambung ke obrolan di X", c: "#E5E9F5", id: "11", w: "Grok," },
  { name: "Copilot", kind: "copilot", role: "Nempel di kerjaan kantor", c: "#2BD4FF", id: "11", w: "Copilot," },
  { name: "Perplexity", kind: "perplexity", role: "Jawaban lengkap + sumbernya", c: "#2AC3C9", id: "11", w: "Perplexity," },
];
export const SceneRoster: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("roster");
  const ats = ROSTER.map((r) => wordOf(r.id, r.w) - 4);
  const ps = ROSTER.map((_, i) => inAt(f, ats[i], 14, 110));
  const qs = ROSTER.map((_, i) => popAt(f, ats[i] + 8));
  return (
    <>
      <div style={{ ...abs(150, 238), width: 780, display: "flex", justifyContent: "center", gap: 18 }}>
        {ROSTER.map((r, i) => (
          <div key={r.name} style={{ width: 22, height: 22, borderRadius: 99, background: f >= ats[i] ? r.c : "transparent", border: `3px solid ${r.c}`, opacity: f >= ats[i] ? 1 : 0.4, boxShadow: f >= ats[i] && f < (ats[i + 1] ?? FAR) ? `0 0 16px ${r.c}` : undefined }} />
        ))}
      </div>
      {ROSTER.map((r, i) => {
        const V = AI_VISUALS[i];
        const s = ats[i];
        const o = win(f, s, (ats[i + 1] ?? FAR) + 6, 8);
        const active = f >= s && f < (ats[i + 1] ?? FAR);
        return (
          <div key={r.name} style={{ opacity: o }}>
            <div style={{ ...abs(80, 860), width: 440, height: 56, borderRadius: 999, background: `${r.c}33` }} />
            <Pos cx={300} top={340} w={400} style={{ transform: `translateX(${(1 - ps[i]) * -500}px)` }}>
              <Bot kind={r.kind} size={400} mood="happy" talk={active ? talk : 0} raiseR={90 + Math.sin((f - s) / 4) * 14} raiseL={15} blinkOffset={i * 11} />
            </Pos>
            <div style={{ ...abs(520, 360), width: 600, height: 600, transform: `scale(${0.66 * (0.5 + 0.5 * qs[i])})`, transformOrigin: "0 0", opacity: qs[i] }}>
              <V t={f - s - 6} />
            </div>
            <Headline size={84} color={r.c} style={{ ...abs(0, 975), width: 1080, textShadow: `0 0 36px ${r.c}88` }}>{r.name}</Headline>
            <div style={{ ...abs(0, 1085), width: 1080, textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 34, color: T.text }}>
              {r.role}
              {r.tag ? <span style={{ marginLeft: 16 }}><Tag color={T.gold} size={22}>{r.tag}</Tag></span> : null}
            </div>
          </div>
        );
      })}
    </>
  );
};
