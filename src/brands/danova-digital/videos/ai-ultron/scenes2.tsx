import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CtaLogo } from "./marks";
import { Bot, Kita } from "./characters";
import { FAR, ICONS, Ico, Person, Pos, useTalk } from "./kit";
import { AIS, ROSTER, SKILLS } from "./scenes";
import { B, H, SCENES, SCENE_ORDER, T, clamp, lineAt, wordAt, wordOf } from "./theme";
import { Headline, Panel, Tag, abs, mono, popAt, popStyle, rise, useIn, usePop, win } from "./ui";
import { FenceVisual } from "./visuals";
import { Globe } from "./characters";
import { Alive, HulkbusterArt, TonyArt, UltronArt, VisionArt } from "./refs";

// ============================================================
// 5. ULTRON — salah satu AI buatan Tony berubah
// ============================================================
export const SceneUltron: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("ultron");
  const ph2 = lineAt("13") - 10;
  const turn = wordOf("12", "berubah");
  const aman = wordOf("14", "Ancaman") - 4;
  const mns = wordOf("14", "manusia.") - 4;
  const a = win(f, 0, ph2 + 8);
  const b = win(f, ph2, FAR);
  const redOn = f >= turn;
  const grow = interpolate(f, [turn, turn + 14], [0, 1], clamp);
  const shake = redOn && f < turn + 22 ? (f % 4 < 2 ? 9 : -9) : 0;
  const chain = [
    { t: "Lindungi bumi", c: T.green, at: lineAt("14") },
    { t: "Ancaman?", c: T.gold, at: aman },
    { t: "MANUSIA", c: T.red, at: mns },
  ];
  const lock = interpolate(f, [mns, mns + 16], [2.4, 1], clamp);
  const ps = [usePop(4), usePop(10), usePop(16), usePop(22)];
  const kinds: ("jarvis" | "friday" | "edith" | "ultron")[] = ["jarvis", "friday", "edith", "ultron"];
  const intro = useIn(ph2 + 4, 14, 100);
  return (
    <>
      <div style={{ opacity: a }}>
        <div style={{ ...abs(150, 330), width: 780, height: 420, borderRadius: 40, background: `${T.electric}0d` }} />
        {kinds.map((k, i) => {
          const isU = k === "ultron";
          const base = [250, 440, 630, 830][i];
          const x = isU ? base : base - grow * 40;
          const size = isU ? 200 + grow * 70 : 200;
          return (
            <div key={k} style={{ opacity: Math.min(1, ps[i] * 2), transform: `translateY(${(1 - ps[i]) * 120}px) translateX(${isU ? shake : 0}px)` }}>
              <Pos cx={x} top={isU ? 560 - grow * 70 : 560} w={size}>
                <Bot kind={k} size={size} mood={isU ? (redOn ? "angry" : "happy") : redOn ? "worried" : "happy"} eyeColor={isU && !redOn ? "#9FF0FF" : undefined} raiseL={isU && redOn ? 60 : 18} raiseR={isU && redOn ? 60 : 18} float={isU && redOn ? 3 : 7} blinkOffset={i * 13} />
              </Pos>
            </div>
          );
        })}
        <Headline size={64} style={{ ...abs(0, 880), width: 1080 }}>Ada satu yang</Headline>
        <Headline size={116} color={redOn ? T.red : T.white} style={{ ...abs(0, 970), width: 1080, textShadow: redOn ? `0 0 40px ${T.red}` : undefined }}>
          {redOn ? "BERUBAH" : "…"}
        </Headline>
      </div>

      <div style={{ opacity: b }}>
        <Pos cx={540} top={225 + (1 - intro) * 60} w={320} style={{ filter: `drop-shadow(0 0 50px ${T.red}88)` }}>
          <Alive f={f} amp={5} speed={22} sway={0.8}><UltronArt size={560} glow={0.75 + 0.25 * Math.sin(f / 4) + talk * 0.3} armL={20 + intro * 18 + Math.sin(f / 9) * 5} armR={20 + intro * 18 + Math.cos(f / 9) * 5} /></Alive>
        </Pos>
        <div style={{ ...abs(0, 835), width: 1080, textAlign: "center", opacity: f >= wordOf("13", "Dibuat") - 4 ? 1 : 0 }}>
          <Tag color={T.green} size={28}>Misi: lindungi bumi</Tag>
        </div>
        <Pos cx={540} top={905} w={240}>
          <div style={{ filter: f >= aman ? `drop-shadow(0 0 30px ${T.red})` : `drop-shadow(0 0 30px ${T.green})` }}>
            <Globe size={240} spin={f * 1.2} />
          </div>
        </Pos>
        {f >= aman && [[500, 990], [560, 1015], [610, 975]].map(([x, y], i) => <Person key={i} x={x} y={y} s={0.55} color={T.white} />)}
        {f >= mns - 10 && (
          <svg style={abs(540 - 90, 1020 - 90)} width={180} height={180} viewBox="-90 -90 180 180" opacity={interpolate(f, [mns - 10, mns], [0, 1], clamp)}>
            <g transform={`scale(${lock})`}>
              <circle r={70} fill="none" stroke={T.red} strokeWidth={6} />
              <path d="M-90 0H-50M50 0H90M0 -90V-50M0 50V90" stroke={T.red} strokeWidth={6} />
            </g>
          </svg>
        )}
        <div style={{ ...abs(150, 1172), width: 780, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {chain.map((c, i) => (
            <React.Fragment key={c.t}>
              {i > 0 && <div style={{ opacity: f < c.at ? 0 : 1 }}><Ico d={ICONS.arrow} size={40} color={T.sub} /></div>}
              <div style={{ opacity: f < c.at ? 0 : 1 }}>
                <Tag color={c.c} size={i === 2 ? 26 : 21} style={{ whiteSpace: "nowrap" }}>{c.t}</Tag>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
};

// ============================================================
// 6. ASK — gimana kalau AI kita jadi Ultron? nasib manusia?
// ============================================================
export const SceneAsk: React.FC = () => {
  const f = useCurrentFrame();
  const t1 = wordAt("15", 2) - 4;
  const t2 = wordAt("15", 5) - 4;
  const t3 = wordAt("15", 8) - 8;
  const crowdAt = wordAt("16", 0) - 6;
  const p1 = useIn(t1, 16, 130);
  const p2 = useIn(t2, 16, 130);
  const p3 = useIn(t3, 10, 200);
  const q = useIn(crowdAt, 14, 140);
  const cols = 9;
  const sweep = ((f - crowdAt) * 22) % 1500;
  return (
    <>
      <Headline size={64} style={{ ...abs(0, 250), width: 1080, ...rise(p1, 30), opacity: f < t1 ? 0 : 1 }}>Gimana kalau</Headline>
      <Headline size={64} style={{ ...abs(0, 330), width: 1080, ...rise(p2, 30), opacity: f < t2 ? 0 : 1 }}>AI kita jadi</Headline>
      <Headline size={176} color={T.red} style={{ ...abs(0, 410), width: 1080, textShadow: `0 0 60px ${T.red}`, letterSpacing: 3, transform: `scale(${0.7 + 0.3 * p3}) translateX(${f > t3 && f < t3 + 14 && f % 3 === 0 ? 10 : 0}px)`, opacity: f < t3 ? 0 : 1 }}>ULTRON?</Headline>
      <div style={{ opacity: interpolate(f, [lineAt("15") + 20, lineAt("15") + 50], [0, 0.6], clamp) + (f >= crowdAt ? 0.4 : 0) }}>
        {Array.from({ length: 27 }, (_, i) => {
          const cx = 150 + 50 + (i % cols) * 85;
          const cy = 790 + Math.floor(i / cols) * 80;
          const swept = f >= crowdAt && cx < sweep - 150 && cx > sweep - 560;
          return <Person key={i} x={cx} y={cy} s={0.8} color={swept ? T.red : T.electric} opacity={swept ? 0.35 + 0.65 * Math.abs(Math.sin(f / 3 + i)) : 1} />;
        })}
        {f >= crowdAt && <div style={{ ...abs(sweep - 166, 745), width: 6, height: 260, background: T.red, boxShadow: `0 0 40px ${T.red}`, opacity: sweep < 1000 ? 0.9 : 0 }} />}
      </div>
      <div style={{ ...abs(0, 660), width: 1080, textAlign: "center", ...rise(q, 20), opacity: f < crowdAt ? 0 : 1 }}>
        <Tag color={T.gold} size={36}>Nasib manusia?</Tag>
      </div>
      <Pos cx={540} top={985} w={230}>
        <Kita size={230} mood={f >= crowdAt ? "worried" : "surprised"} sweat raiseL={f >= crowdAt ? 100 : 30} raiseR={f >= crowdAt ? 100 : 30} />
      </Pos>
    </>
  );
};

// ============================================================
// 7. THINK — cara AI berpikir
// ============================================================
const Stepper: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ ...abs(150, 232), width: 780, display: "flex", justifyContent: "center", gap: 22 }}>
    {["1", "2", "3", "!"].map((s, i) => {
      const on = step === i + 1;
      const done = step > i + 1;
      const c = i === 3 ? T.gold : T.electric;
      return (
        <div key={s} style={{ width: 64, height: 64, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontWeight: 800, fontSize: 30, color: on ? T.void : c, background: on ? c : done ? `${c}33` : "transparent", border: `3px solid ${on || done ? c : `${c}44`}`, boxShadow: on ? `0 0 30px ${c}` : undefined }}>{s}</div>
      );
    })}
  </div>
);

const Gear: React.FC<{ x: number; y: number; size: number; rot: number; color: string }> = ({ x, y, size, rot, color }) => (
  <svg style={abs(x - size / 2, y - size / 2)} width={size} height={size} viewBox="-50 -50 100 100" transform={`rotate(${rot})`}>
    <circle r={34} fill="none" stroke={color} strokeWidth={18} strokeDasharray="13.4 13.4" />
    <circle r={28} fill="none" stroke={color} strokeWidth={10} />
    <circle r={9} fill={color} />
  </svg>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h?: number; children: React.ReactNode; color?: string; tail?: "l" | "r" }> = ({ x, y, w, h = 70, children, color = "#fff", tail = "l" }) => (
  <div style={{ ...abs(x, y), width: w, height: h, borderRadius: 24, background: color, color: "#0A1633", fontFamily: H, fontWeight: 700, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px", textAlign: "center", lineHeight: 1.1 }}>
    {children}
    <div style={{ position: "absolute", bottom: -14, [tail === "l" ? "left" : "right"]: 36, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `18px solid ${color}` }} />
  </div>
);

export const SceneThink: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("think");
  const s1 = lineAt("18") - 8;
  const s2 = lineAt("19") - 8;
  const s3 = lineAt("20") - 8;
  const s4 = lineAt("21") - 8;
  const p0 = win(f, 0, s1 + 8);
  const p1 = win(f, s1, s2 + 8);
  const p2 = win(f, s2, s3 + 8);
  const p3 = win(f, s3, s4 + 8);
  const p4 = win(f, s4, FAR);
  const step = f < s1 ? 0 : f < s2 ? 1 : f < s3 ? 2 : f < s4 ? 3 : 4;
  const inT = useIn(0, 16, 120);

  const guess = wordOf("18", "menebak");
  const pola = wordOf("18", "pola,");
  const preds = [
    { w: "cerah", p: 46, c: T.gold },
    { w: "mendung", p: 28, c: T.electric },
    { w: "biru", p: 13, c: T.electric },
    { w: "gelap", p: 8, c: T.electric },
    { w: "ramai", p: 5, c: T.electric },
  ];
  const tokens = ["kata", "buku", "berita", "kode", "resep", "puisi", "jurnal", "lagu", "artikel", "skripsi", "forum", "novel"];
  const tokP = win(f, wordOf("18", "tumpukan") - 4, guess, 8);

  // 2: boneka bertali
  const t2 = f - s2;
  const sway = Math.sin(t2 / 16) * 70;
  const barX = 540 + sway;
  const botX = 540 + sway * 0.8 + Math.sin(t2 / 16 - 0.6) * 14;
  const goalAt = wordOf("19", "Tujuannya") - s2;
  const goal = interpolate(t2, [goalAt, goalAt + 36], [0, 1], clamp);
  // 3: izin
  const kita = wordOf("20", "tangan");
  const t3 = f - s3;
  // 4: bahaya
  const risks = [
    { t: "Tujuan salah arah", at: wordOf("21", "tujuan") - 4, c: T.orange },
    { t: "Data yang bias", at: wordOf("21", "data") - 4, c: T.pink },
    { t: "Salah, tapi yakin", at: wordOf("21", "jawaban") - 4, c: T.red },
  ];
  const rw = (i: number) => win(f, risks[i].at, (risks[i + 1]?.at ?? FAR) + 6, 8);

  return (
    <>
      <div style={{ opacity: f < 8 ? 0 : 1 }}><Stepper step={step} /></div>

      {/* 0: intro — gear berputar di kepala robot */}
      <div style={{ opacity: p0 }}>
        <Pos cx={540} top={340} w={380}><Bot kind="jarvis" size={380} mood="happy" talk={talk} raiseL={20} raiseR={20} /></Pos>
        <Gear x={320} y={470} size={120} rot={f * 2} color={T.electric} />
        <Gear x={390} y={400} size={80} rot={-f * 3} color={T.gold} />
        <Gear x={760} y={440} size={110} rot={f * 2.4} color={T.electric} />
        <div style={{ ...abs(700, 330), width: 120, height: 120, borderRadius: 99, background: `${T.gold}33`, opacity: 0.5 + Math.sin(f / 5) * 0.4 }} />
        <Headline size={86} style={{ ...abs(0, 900), width: 1080, ...rise(inT, 30) }}>Cara AI berpikir</Headline>
        <div style={{ ...abs(0, 1030), width: 1080, textAlign: "center" }}><Tag color={T.electric} size={30}>Biar bisa nilai sendiri</Tag></div>
      </div>

      {/* 1: menebak kata berikutnya */}
      <div style={{ opacity: p1 }}>
        <Headline size={58} color={T.electric} style={{ ...abs(0, 320), width: 1080 }}>Menebak kata berikutnya</Headline>
        <div style={{ ...abs(150, 420), width: 780, height: 70, overflow: "hidden", opacity: tokP }}>
          <div style={{ display: "flex", gap: 18, transform: `translateX(${-((f - s1) * 6) % 600}px)`, width: 3000 }}>
            {[...tokens, ...tokens, ...tokens].map((t, i) => <Tag key={i} color={T.sub} size={26}>{t}</Tag>)}
          </div>
        </div>
        <Panel x={150} y={510} w={780} h={110} color={T.electric} glow={0.3} style={{ opacity: f >= wordAt("18", 2) ? 1 : 0 }}>
          <div style={{ ...abs(34, 26), fontFamily: mono, fontWeight: 700, fontSize: 48, color: T.white }}>
            Langit hari ini sangat <span style={{ color: T.gold, opacity: f % 30 < 18 ? 1 : 0.2 }}>▮</span>
          </div>
        </Panel>
        {preds.map((r, i) => {
          const at = guess + i * 5;
          const bw = interpolate(f, [at, at + 22], [0, r.p / 46], clamp);
          const top = i === 0 && f >= pola;
          return (
            <div key={r.w} style={{ ...abs(150, 650 + i * 78), width: 780, height: 64, opacity: f < at ? 0 : 1 }}>
              <div style={{ ...abs(0, 10), width: 160, fontFamily: mono, fontWeight: 700, fontSize: 32, color: top ? T.gold : T.white }}>{r.w}</div>
              <div style={{ ...abs(170, 8), width: 500, height: 46, borderRadius: 12, background: T.line, overflow: "hidden" }}>
                <div style={{ width: `${bw * 100}%`, height: "100%", background: top ? T.gold : `${r.c}cc`, boxShadow: top ? `0 0 30px ${T.gold}` : undefined }} />
              </div>
              <div style={{ ...abs(690, 10), fontFamily: mono, fontWeight: 700, fontSize: 32, color: top ? T.gold : T.sub }}>{Math.round(r.p * Math.min(1, (bw * 46) / r.p))}%</div>
            </div>
          );
        })}
        <Pos cx={230} top={1040} w={180}><Bot kind="chatgpt" size={180} mood={f >= pola ? "happy" : "neutral"} raiseR={f >= guess ? 100 : 20} raiseL={20} /></Pos>
        <div style={{ ...abs(420, 1110), width: 520, textAlign: "center", opacity: f >= pola ? 1 : 0 }}><Tag color={T.gold} size={32}>Pola, bukan niat</Tag></div>
        <div style={{ ...abs(420, 1190), width: 520, textAlign: "center", fontFamily: B, fontSize: 20, color: T.sub }}>*ilustrasi</div>
      </div>

      {/* 2: tanpa ego & ambisi — tujuan datang dari manusia (boneka bertali) */}
      <div style={{ opacity: p2 }}>
        <Headline size={58} color={T.electric} style={{ ...abs(0, 302), width: 1080 }}>Tanpa ego & ambisi</Headline>
        <svg style={abs(0, 0)} width={1080} height={1300}>
          {[-150, -55, 55, 150].map((p) => (
            <line key={p} x1={barX + p} y1={420} x2={botX + p * 0.3} y2={735} stroke={T.sub} strokeWidth={3} />
          ))}
          <rect x={barX - 190} y={408} width={380} height={22} rx={11} fill={T.gold} />
          <circle cx={barX + (botX - barX) * goal} cy={430 + 300 * goal} r={18} fill={T.green} opacity={goal > 0 && goal < 1 ? 1 : 0} style={{ filter: `drop-shadow(0 0 14px ${T.green})` }} />
        </svg>
        <Pos cx={barX} top={385} w={200}><Kita size={200} sit mood="happy" raiseL={165} raiseR={165} /></Pos>
        <Pos cx={botX} top={715} w={250}><Bot kind="jarvis" size={250} mood="happy" raiseL={30 + Math.sin(t2 / 16) * 20} raiseR={30 - Math.sin(t2 / 16) * 20} float={3} /></Pos>
        {[
          { t: "Ego", at: wordOf("19", "ego,") },
          { t: "Rasa takut", at: wordOf("19", "takut,") },
          { t: "Ambisi", at: wordOf("19", "ambisi.") },
        ].map((x, i) => {
          const p = popAt(f, x.at - 2);
          return (
            <div key={x.t} style={{ ...abs(150 + i * 270, 1120), width: 250, display: "flex", justifyContent: "center", opacity: f < x.at - 2 ? 0 : 1, transform: popStyle(p).transform }}>
              <div style={{ position: "relative" }}>
                <Tag color={T.sub} size={28} style={{ whiteSpace: "nowrap" }}>{x.t}</Tag>
                <div style={{ position: "absolute", left: -10, top: "50%", height: 7, marginTop: -3, borderRadius: 4, background: T.red, boxShadow: `0 0 14px ${T.red}`, width: `calc(${interpolate(f, [x.at, x.at + 8], [0, 1], clamp) * 100}% + 20px)` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3: hidup di dalam izin — pagar & kunci */}
      <div style={{ opacity: p3 }}>
        <Headline size={58} color={T.electric} style={{ ...abs(0, 302), width: 1080 }}>Hidup di dalam izin</Headline>
        <div style={abs(240, 380)}>
          <FenceVisual t={t3} flips={[wordOf("20", "Akses,") - s3, wordOf("20", "kunci,") - s3, wordOf("20", "dan") - s3, wordOf("20", "tombolnya") - s3]} ons={[true, true, false, false]} />
        </div>
        <Pos cx={540} top={440} w={220}><Bot kind="jarvis" size={220} mood="neutral" raiseL={25} raiseR={25} float={4} /></Pos>
        <Pos cx={540} top={915} w={190}>
          <Kita size={190} mood="happy" raiseL={12} raiseR={f >= kita ? 105 + Math.sin(f / 5) * 6 : 20} />
          <svg style={abs(150, 110)} width={70} height={36} viewBox="0 0 70 36" opacity={f >= kita - 8 ? 1 : 0}>
            <circle cx={14} cy={18} r={11} fill={T.gold} /><circle cx={14} cy={18} r={4} fill={T.void} /><rect x={22} y={14} width={44} height={8} rx={3} fill={T.gold} /><rect x={50} y={20} width={7} height={13} fill={T.gold} /><rect x={60} y={20} width={7} height={10} fill={T.gold} />
          </svg>
        </Pos>
        <div style={{ ...abs(0, 1190), width: 1080, textAlign: "center", opacity: f >= kita ? 1 : 0, ...rise(usePop(kita), 20) }}>
          <Tag color={T.gold} size={32}>Tombolnya ada di tangan kita</Tag>
        </div>
      </div>

      {/* 4: bahaya yang nyata */}
      <div style={{ opacity: p4 }}>
        <div style={{ ...abs(0, 305), width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
          <Ico d={ICONS.warn} size={64} color={T.gold} />
          <Headline size={56} color={T.gold}>Bahaya yang nyata</Headline>
        </div>
        {(() => {
          const t0 = lineAt("21") + 10;
          const bad = wordOf("21", "jahat.");
          const out = risks[0].at - 4;
          const o = interpolate(f, [t0, t0 + 10, out - 8, out], [0, 1, 1, 0], clamp);
          const strike = interpolate(f, [bad + 4, bad + 14], [0, 1], clamp);
          return (
            <div style={{ opacity: o }}>
              <Pos cx={540} top={430} w={300}><Bot kind="jarvis" size={300} mood={f >= bad + 14 ? "happy" : "neutral"} raiseL={20} raiseR={20} /></Pos>
              <div style={{ ...abs(0, 880), width: 1080, textAlign: "center" }}>
                <div style={{ position: "relative", display: "inline-block" }}>
                  <Headline size={130} color={T.red} style={{ textShadow: `0 0 50px ${T.red}88` }}>AI jahat?</Headline>
                  <div style={{ position: "absolute", left: -20, top: "52%", height: 14, borderRadius: 8, background: T.white, boxShadow: "0 0 24px #fff", width: `calc(${strike * 100}% + 40px)` }} />
                </div>
              </div>
              <div style={{ ...abs(0, 1080), width: 1080, textAlign: "center", opacity: f >= bad + 14 ? 1 : 0 }}><Tag color={T.gold} size={34}>Bukan itu masalahnya</Tag></div>
            </div>
          );
        })()}

        {/* a) tujuan salah arah */}
        {(() => {
          const t = f - risks[0].at;
          return (
            <div style={{ opacity: rw(0) }}>
              <Tag color={risks[0].c} size={30} style={{ ...abs(0, 385), left: 270 }}>{risks[0].t}</Tag>
              <Pos cx={250} top={560} w={250}><Bot kind="jarvis" size={250} mood="happy" raiseR={70} raiseL={20} /></Pos>
              <Pos cx={870} top={640} w={190}><Kita size={190} mood={t > 40 ? "surprised" : "neutral"} sweat={t > 40} raiseL={t > 40 ? 150 : 15} raiseR={t > 40 ? 150 : 15} /></Pos>
              <Bubble x={640} y={520} w={340} h={84} tail="r">Kurangi spam ya</Bubble>
              <Bubble x={100} y={420} w={420} h={84} color={T.red}>Siap! Hapus SEMUA email</Bubble>
              {Array.from({ length: 8 }, (_, i) => {
                const p = (((t - 14) * 0.03 + i / 8) % 1 + 1) % 1;
                if (t < 14) return null;
                return (
                  <div key={i} style={{ ...abs(330 + p * 330, 700 + p * 190 - Math.sin(p * Math.PI) * 130), width: 54, height: 38, borderRadius: 6, background: "#fff", transform: `rotate(${p * 260}deg)`, opacity: 1 - p * 0.25 }}>
                    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0,100% 0,50% 60%)", background: "#C9D0E4", borderRadius: 6 }} />
                  </div>
                );
              })}
              <div style={{ ...abs(650, 880), width: 130, height: 170, background: "#9AA6C4", borderRadius: "10px 10px 24px 24px" }}>
                <div style={{ ...abs(-12, -22), width: 154, height: 26, borderRadius: 10, background: "#C9D0E4", transform: `rotate(${Math.sin(t / 5) * 6}deg)` }} />
              </div>
            </div>
          );
        })()}

        {/* b) data bias */}
        {(() => {
          const t = f - risks[1].at;
          const tilt = interpolate(t, [4, 26], [0, 17], clamp);
          return (
            <div style={{ opacity: rw(1) }}>
              <Tag color={risks[1].c} size={30} style={{ ...abs(0, 385), left: 330 }}>{risks[1].t}</Tag>
              <Pos cx={230} top={610} w={250}><Bot kind="jarvis" size={250} mood="worried" raiseR={80} raiseL={20} /></Pos>
              <svg style={abs(380, 520)} width={600} height={520} viewBox="0 0 600 520">
                <rect x={285} y={160} width={30} height={300} rx={8} fill={T.sub} /><rect x={200} y={450} width={200} height={24} rx={12} fill={T.sub} />
                <g transform={`rotate(${-tilt} 300 160)`}>
                  <rect x={30} y={150} width={540} height={20} rx={10} fill={T.gold} />
                  <g transform={`rotate(${tilt} 80 170)`}><path d="M20 170 80 170 140 170 120 290H40Z" fill={`${T.sub}`} opacity={0.3} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={46 + (i % 4) * 28} cy={276 - Math.floor(i / 4) * 30} r={11} fill={T.electric} />)}</g>
                  <g transform={`rotate(${tilt} 520 170)`}><path d="M460 170H580L560 290H480Z" fill={T.sub} opacity={0.3} />{[0, 1].map((i) => <circle key={i} cx={500 + i * 28} cy={276} r={11} fill={T.pink} />)}</g>
                </g>
              </svg>
              <div style={{ ...abs(0, 1080), width: 1080, textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 32, color: T.text }}>Data timpang → hasil ikut timpang</div>
            </div>
          );
        })()}

        {/* c) salah tapi yakin */}
        {(() => {
          const t = f - risks[2].at;
          return (
            <div style={{ opacity: rw(2) }}>
              <Tag color={risks[2].c} size={30} style={{ ...abs(0, 385), left: 330 }}>{risks[2].t}</Tag>
              <Pos cx={250} top={540} w={300}><Bot kind="jarvis" size={300} mood="happy" raiseR={95} raiseL={20} /></Pos>
              <div style={{ ...abs(420, 520), width: 400, height: 210, borderRadius: 18, background: "#fff", transform: "rotate(4deg)", boxShadow: "0 10px 30px #0006", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: H, fontWeight: 800, fontSize: 82, color: "#0A1633", opacity: Math.min(1, t / 8) }}>2 + 2 = 5</div>
              <div style={{ ...abs(710, 490), width: 150, height: 150, borderRadius: 99, background: T.red, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * Math.min(1, Math.max(0, (t - 8) / 8))})`, opacity: t > 8 ? 1 : 0 }}>
                <div style={{ fontFamily: H, fontWeight: 800, fontSize: 48, color: "#fff", lineHeight: 1 }}>99%</div>
                <div style={{ fontFamily: B, fontWeight: 700, fontSize: 24, color: "#fff" }}>yakin</div>
              </div>
              <Pos cx={810} top={780} w={200}><Kita size={200} mood="sad" sweat raiseL={160} raiseR={14} /></Pos>
              <div style={{ ...abs(0, 1090), width: 1080, textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 32, color: T.text }}>Makanya: selalu cek ulang</div>
            </div>
          );
        })()}
      </div>
    </>
  );
};

// ============================================================
// 8. VERDICT — tergantung kita
// ============================================================
export const SceneVerdict: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("verdict");
  const t2 = lineAt("23") - 10;
  const a = win(f, 0, t2 + 8);
  const b = win(f, t2, FAR);
  const checks = [
    { t: "Tujuan jelas", at: wordOf("22", "jelas") },
    { t: "Kontrol ketat", at: wordOf("22", "ketat") },
    { t: "Kritis cek jawaban", at: wordOf("22", "kritis") },
  ];
  const done = checks.filter((c) => f >= c.at).length;
  const wob = Math.sin(f / 5) * (0.1 - done * 0.03) * (done === 3 ? 0.2 : 1);
  const target = 0.66 - done * 0.18;
  const pos = done === 0 ? interpolate(f, [0, 28], [0.5, 0.66], clamp) : target;
  const px = 150 + (pos + wob) * 780;
  const needle = useIn(0, 14, 40);
  const inF = useIn(2, 16, 120);
  const pc = [usePop(checks[0].at - 8), usePop(checks[1].at - 8), usePop(checks[2].at - 8)];
  const tp = usePop(wordOf("23", "Tony") - 6);
  const jp = usePop(wordAt("23", 0) - 4);
  const bump = f >= wordOf("23", "Tony") - 6;
  const eye = done === 0 ? "#FF6B35" : done === 1 ? "#FFD23F" : undefined;
  return (
    <>
      <div style={{ opacity: a }}>
        <Headline size={64} style={{ ...abs(0, 245), width: 1080, ...rise(inF, 30) }}>Bisa jadi Ultron?</Headline>
        <div style={{ ...abs(150, 345), width: 780, display: "flex", justifyContent: "space-between", fontFamily: H, fontWeight: 800, fontSize: 40 }}>
          <span style={{ color: T.electric }}>JARVIS</span>
          <span style={{ color: T.red }}>ULTRON</span>
        </div>
        <div style={{ ...abs(150, 410), width: 780, height: 24, borderRadius: 99, background: `linear-gradient(90deg, ${T.electric}, ${T.gold} 50%, ${T.red})`, opacity: needle }} />
        <div style={{ ...abs(px - 5, 380), width: 10, height: 84, borderRadius: 6, background: "#fff", boxShadow: "0 0 24px #fff" }} />
        <Pos cx={250} top={520} w={300}>
          <Kita size={300} mood={done < 2 ? "worried" : "happy"} talk={talk} raiseL={14} raiseR={done >= 1 ? 85 : 40} sweat={done < 2} />
        </Pos>
        <Pos cx={830} top={520} w={300}>
          <Bot kind="jarvis" size={300} mood={done === 0 ? "worried" : "happy"} eyeColor={eye} raiseL={done === 3 ? 100 : 25} raiseR={20} />
        </Pos>
        <svg style={abs(380, 730)} width={320} height={60} viewBox="0 0 320 60">
          <path d="M0 30H320" stroke={done ? T.green : T.red} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-f * 2} strokeLinecap="round" />
        </svg>
        {checks.map((c, i) => {
          const ok = f >= c.at;
          return (
            <div key={c.t} style={{ ...abs(150 + i * 265, 960), width: 250, height: 110, opacity: f < c.at - 8 ? 0 : 1, transform: popStyle(pc[i]).transform }}>
              <Panel x={0} y={0} w={250} h={110} color={ok ? T.green : T.sub} glow={ok ? 0.5 : 0.05}>
                <div style={{ ...abs(14, 34), width: 42, height: 42, borderRadius: 99, background: ok ? T.green : "transparent", border: `3px solid ${ok ? T.green : T.sub}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {ok && <Ico d={ICONS.check} size={28} color={T.void} sw={3.6} />}
                </div>
                <div style={{ ...abs(66, 0), width: 170, height: 110, display: "flex", alignItems: "center", fontFamily: H, fontWeight: 700, fontSize: 26, color: T.white, lineHeight: 1.1 }}>{c.t}</div>
              </Panel>
            </div>
          );
        })}
      </div>

      <div style={{ opacity: b }}>
        <Pos cx={90} top={400} w={354} style={{ opacity: 0.32 }}>
          <Alive f={f} amp={3} speed={24} sway={0.5}><HulkbusterArt size={620} glow={0.6 + 0.4 * Math.sin(f / 10)} /></Alive>
        </Pos>
        <Pos cx={250} top={450} w={297}>
          <Alive f={f} amp={4} speed={16} sway={1.2}><TonyArt size={520} talk={talk} armL={4} armR={bump ? -50 - Math.sin(f / 4) * 4 : -8} /></Alive>
        </Pos>
        <Pos cx={540} top={560 + Math.sin(f / 12) * 10} w={220}>
          <Bot kind="jarvis" size={220} mood="happy" raiseL={bump ? 88 : 40} raiseR={14} />
        </Pos>
        <Pos cx={800} top={450} w={297}>
          <Alive f={f} amp={6} speed={20} sway={1}><VisionArt size={520} armL={bump ? 8 : 4} armR={bump ? 40 + Math.sin(f / 5) * 10 : 6} /></Alive>
        </Pos>
        {bump && <div style={{ ...abs(540 - 30, 640), width: 60, height: 60, borderRadius: 99, background: T.gold, opacity: Math.max(0, 1 - (f - (wordOf("23", "Tony") - 6)) / 16), transform: `scale(${1 + (f - (wordOf("23", "Tony") - 6)) / 6})`, boxShadow: `0 0 50px ${T.gold}` }} />}
        <Headline size={72} color={T.electric} style={{ ...abs(0, 990), width: 1080, textShadow: "0 4px 18px rgba(10,6,30,0.85)", ...popStyle(jp), opacity: f < wordAt("23", 0) - 4 ? 0 : 1 }}>Jarvis hebat,</Headline>
        <div style={{ ...abs(0, 1075), width: 1080, textAlign: "center", opacity: f < wordOf("23", "karena") - 4 ? 0 : 1, fontFamily: H, fontWeight: 800, fontSize: 70, color: T.white }}>
          karena ada <span style={{ color: T.gold, fontSize: 100, textShadow: `0 0 40px ${T.gold}`, display: "inline-block", transform: popStyle(tp).transform, opacity: f < wordOf("23", "Tony") - 6 ? 0 : 1 }}>TONY.</span>
        </div>
      </div>
    </>
  );
};

// ============================================================
// 9. CTA — pertanyaan penutup + logo Danova
// ============================================================
export const SceneCta: React.FC = () => {
  const f = useCurrentFrame();
  const talk = useTalk("cta");
  const s2 = lineAt("25") - 8;
  const jv = wordOf("24", "Jarvis,");
  const ul = wordOf("24", "Ultron?");
  const kom = wordOf("24", "Tulis");
  const pIn = useIn(0, 16, 110);
  const pk = usePop(kom - 4);
  const ps = usePop(s2);
  const lg = useIn(s2 + 24, 16, 90);
  const jAct = f >= jv && f < ul;
  const uAct = f >= ul;
  const bob = Math.sin(f / 5) * 8;
  return (
    <>
      <Headline size={62} style={{ ...abs(0, 245), width: 1080, ...rise(pIn, 30) }}>AI kamu bakal jadi…</Headline>
      <div style={{ opacity: jAct || f < jv ? 1 : 0.55 }}>
        <Pos cx={235} top={330} w={270}><Bot kind="jarvis" size={270} mood="happy" raiseR={jAct ? 120 + bob : 20} raiseL={20} /></Pos>
        <Headline size={44} color={T.electric} style={{ ...abs(100, 690), width: 270 }}>JARVIS</Headline>
      </div>
      <div style={{ opacity: uAct || f < ul ? 1 : 0.55 }}>
        <Pos cx={845} top={330} w={270}><Bot kind="ultron" size={270} mood={uAct ? "angry" : "neutral"} raiseL={uAct ? 120 + bob : 20} raiseR={20} /></Pos>
        <Headline size={44} color={T.red} style={{ ...abs(710, 690), width: 270 }}>ULTRON</Headline>
      </div>
      <Pos cx={540} top={340} w={250}>
        <Kita size={250} mood="think" talk={talk} raiseL={100 + (jAct ? bob : 0)} raiseR={100 + (uAct ? bob : 0)} />
      </Pos>
      <div style={{ ...abs(340, 408), width: 90, height: 90, borderRadius: 99, background: T.electric, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: H, fontWeight: 800, fontSize: 48, color: T.void, transform: `translateY(${jAct ? bob : 0}px)` }}>J</div>
      <div style={{ ...abs(650, 408), width: 90, height: 90, borderRadius: 99, background: T.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: H, fontWeight: 800, fontSize: 48, color: "#fff", transform: `translateY(${uAct ? bob : 0}px)` }}>U</div>

      <div style={{ ...abs(150, 780), width: 780, opacity: f < kom - 4 ? 0 : 1, transform: popStyle(pk).transform }}>
        <Panel x={0} y={0} w={780} h={110} color={T.electric} glow={0.4}>
          <div style={{ ...abs(26, 26) }}><Ico d={ICONS.chat} size={58} color={T.electric} /></div>
          <div style={{ ...abs(110, 26), fontFamily: H, fontWeight: 700, fontSize: 42, color: T.white }}>
            Tulis di komentar<span style={{ opacity: f % 24 < 14 ? 1 : 0, color: T.electric }}>|</span>
          </div>
        </Panel>
      </div>
      <div style={{ ...abs(150, 910), width: 780, opacity: f < s2 ? 0 : 1, transform: popStyle(ps).transform }}>
        <Panel x={0} y={0} w={780} h={110} color={T.gold} glow={0.4}>
          <div style={{ ...abs(26, 26) }}><Ico d={ICONS.share} size={58} color={T.gold} /></div>
          <div style={{ ...abs(110, 30), fontFamily: H, fontWeight: 700, fontSize: 38, color: T.white }}>Kirim ke temen yang takut AI</div>
        </Panel>
      </div>
      {/* CTA = logo saja (aturan brand Danova) */}
      <div style={{ ...abs(0, 1070), width: 1080, display: "flex", justifyContent: "center", opacity: f < s2 + 24 ? 0 : 1, transform: `translateY(${(1 - lg) * 30}px)` }}>
        <CtaLogo height={96} />
      </div>
    </>
  );
};

// ============================================================
// SFX
// ============================================================
export const sfxCues = (): [number, string, number][] => {
  const cues: [number, string, number][] = [];
  SCENE_ORDER.forEach((k, i) => {
    if (i === 0) return;
    const at0 = SCENES[k].from - 4;
    if (k === "ultron") cues.push([at0 - 20, "riser.wav", 0.55], [at0 + 6, "sting-ultron.wav", 0.8], [at0 + 6, "glitch.wav", 0.6]);
    else if (k === "ask") cues.push([at0, "impact.wav", 0.55]);
    else if (k === "verdict") cues.push([at0, "shimmer.wav", 0.5], [at0, "whoosh.wav", 0.5]);
    else cues.push([at0, "whoosh.wav", 0.6]);
  });
  const at = (k: keyof typeof SCENES, local: number) => SCENES[k].from + local;
  const sw = wordAt("02", 0) - 6;
  cues.push([at("hook", sw - 2), "glitch.wav", 0.5], [at("hook", sw + 20), "boot.wav", 0.7], [at("hook", 0), "heartbeat.wav", 0.35]);
  AIS.forEach((a) => cues.push([at("tony", wordAt(a.id, 0) - 8), "whoosh.wav", 0.35], [at("tony", wordAt(a.id, 0) - 4), "boot.wav", 0.5]));
  SKILLS.forEach((s2) => cues.push([at("power", wordOf("06", s2.word) - 3), "tick.wav", 0.55], [at("power", wordOf("06", s2.word) - 3), "typing.wav", 0.18]));
  ROSTER.forEach((r) => cues.push([at("roster", wordOf(r.id, r.w) - 4), "pop.wav", 0.5], [at("roster", wordOf(r.id, r.w) - 4), "shimmer.wav", 0.18]));
  cues.push([at("ultron", wordOf("12", "berubah")), "alarm.wav", 0.28], [at("ultron", wordOf("12", "berubah")), "servo.wav", 0.6]);
  cues.push([at("ultron", wordOf("14", "Ancaman") - 4), "metal-hit.wav", 0.55], [at("ultron", wordOf("14", "manusia.") - 4), "impact.wav", 0.8], [at("ultron", wordOf("14", "manusia.") - 4), "heartbeat.wav", 0.5]);
  cues.push([at("ask", wordAt("15", 8) - 8), "impact.wav", 0.9], [at("ask", wordAt("15", 8) - 8), "glitch.wav", 0.5], [at("ask", wordAt("16", 0)), "heartbeat.wav", 0.45]);
  cues.push([at("think", lineAt("18") - 8), "boot.wav", 0.35], [at("think", lineAt("19") - 8), "boot.wav", 0.35], [at("think", lineAt("20") - 8), "boot.wav", 0.35], [at("think", lineAt("21") - 8), "riser.wav", 0.4]);
  ["jelas", "ketat", "kritis"].forEach((w) => cues.push([at("verdict", wordOf("22", w)), "shimmer.wav", 0.45], [at("verdict", wordOf("22", w)), "tick.wav", 0.5]));
  cues.push([at("verdict", wordOf("23", "Tony") - 6), "impact.wav", 0.5], [at("verdict", wordOf("23", "Tony") - 6), "shimmer.wav", 0.6]);
  cues.push([at("cta", wordOf("24", "Tulis") - 4), "pop.wav", 0.5], [at("cta", lineAt("25") - 8), "shimmer.wav", 0.5]);
  return cues;
};

/** Bed ambient per scene (loop, di bawah VO). */
export const BEDS: Record<string, [string, number]> = {
  hook: ["bed-dawn.wav", 0.28],
  tony: ["bed-reactor.wav", 0.3],
  power: ["bed-dawn.wav", 0.25],
  roster: ["bed-reactor.wav", 0.22],
  ultron: ["bed-dark.wav", 0.6],
  ask: ["bed-wind.wav", 0.4],
  think: ["bed-reactor.wav", 0.28],
  verdict: ["bed-dawn.wav", 0.32],
  cta: ["bed-wind.wav", 0.22],
};
