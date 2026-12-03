import React from "react";
import { interpolate } from "remotion";
import { T, clamp } from "./theme";
import { mono } from "./ui";

// ============================================================
// Ilustrasi SVG kontekstual. Semua murni fungsi dari `t` (frame sejak elemen muncul).
// Kanvas: 600x600 (viewBox) kecuali dinyatakan lain.
// ============================================================
const pr = (t: number, a: number, d: number) => interpolate(t, [a, a + d], [0, 1], clamp);
const Svg: React.FC<{ size?: number; children: React.ReactNode; vb?: string }> = ({ size = 600, vb = "0 0 600 600", children }) => (
  <svg width={size} height={size * (vb === "0 0 600 600" ? 1 : 1)} viewBox={vb} style={{ overflow: "visible" }}>
    {children}
  </svg>
);

// ---------- Helm Iron Man (viewBox 200x240) ----------
export const Helmet: React.FC<{ color?: string; wire?: boolean; size?: number }> = ({ color = T.gold, wire = false, size = 400 }) => {
  const stroke = wire ? { fill: "none", stroke: color, strokeWidth: 2.5 } : {};
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="hRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E23B3B" />
          <stop offset="1" stopColor="#8E1620" />
        </linearGradient>
        <linearGradient id="hGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset="1" stopColor="#D79A1E" />
        </linearGradient>
      </defs>
      <path d="M100 8C152 8 178 46 174 104L166 172C160 202 130 226 100 234 70 226 40 202 34 172L26 104C22 46 48 8 100 8Z" fill={wire ? "none" : "url(#hRed)"} {...stroke} />
      <path d="M58 66H142L152 122 139 192 100 218 61 192 48 122Z" fill={wire ? "none" : "url(#hGold)"} {...stroke} />
      <path d="M62 98 93 106 88 120 60 112ZM138 98 107 106 112 120 140 112Z" fill={wire ? color : "#EAFBFF"} stroke={wire ? color : "none"} />
      <path d="M100 120V168M84 188H116" stroke={wire ? color : "#9A6A10"} strokeWidth={3} fill="none" opacity={0.8} />
    </svg>
  );
};

// ---------- Jarvis: helm + HUD cincin ----------
export const JarvisVisual: React.FC<{ t: number }> = ({ t }) => {
  const sweep = ((t * 3) % 160) / 160;
  return (
    <Svg>
      <g transform="translate(300 300)">
        <circle r={280} fill="none" stroke={T.electric} strokeWidth={2} strokeDasharray="6 14" opacity={0.7} transform={`rotate(${t * 0.6})`} />
        <circle r={248} fill="none" stroke={T.electric} strokeWidth={5} strokeDasharray="90 40 20 40" opacity={0.85} transform={`rotate(${-t * 1.1})`} />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1={0} y1={-216} x2={0} y2={i % 5 === 0 ? -196 : -206} stroke={T.electric} strokeWidth={i % 5 === 0 ? 3 : 1.5} opacity={0.6} transform={`rotate(${i * 6 + t * 0.3})`} />
        ))}
        <circle r={190} fill={`${T.electric}10`} stroke={T.electric} strokeOpacity={0.4} />
      </g>
      <g transform="translate(200 120)">
        <Helmet size={200} color={T.gold} />
      </g>
      {/* garis pindai */}
      <rect x={160} y={80 + sweep * 420} width={280} height={4} fill={T.electric} opacity={0.9} style={{ filter: `drop-shadow(0 0 10px ${T.electric})` }} />
      {/* gauge melayang */}
      {[
        [60, 110],
        [490, 150],
        [40, 440],
        [500, 450],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity={pr(t, 6 + i * 5, 10)}>
          <circle r={34} fill="none" stroke={T.electric} strokeWidth={4} opacity={0.3} />
          <path d={`M0 -34 A34 34 0 ${((Math.sin(t / 14 + i) * 0.5 + 0.5) * 300) > 180 ? 1 : 0} 1 ${34 * Math.sin(((Math.sin(t / 14 + i) * 0.5 + 0.5) * 300 * Math.PI) / 180)} ${-34 * Math.cos(((Math.sin(t / 14 + i) * 0.5 + 0.5) * 300 * Math.PI) / 180)}`} fill="none" stroke={T.electric} strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
    </Svg>
  );
};

// ---------- Friday: hologram helm dari proyektor ----------
export const FridayVisual: React.FC<{ t: number }> = ({ t }) => {
  const flick = 0.85 + Math.sin(t * 1.7) * 0.08 + (t % 23 < 2 ? -0.3 : 0);
  return (
    <Svg>
      <defs>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={T.orange} stopOpacity="0.55" />
          <stop offset="1" stopColor={T.orange} stopOpacity="0" />
        </linearGradient>
        <clipPath id="holoClip">
          <rect x={0} y={0} width={600} height={600} />
        </clipPath>
      </defs>
      <path d="M170 520 L430 520 L520 90 L80 90Z" fill="url(#beam)" opacity={0.6 * pr(t, 0, 14)} />
      <ellipse cx={300} cy={530} rx={170} ry={34} fill={T.panel2} stroke={T.orange} strokeWidth={4} />
      <ellipse cx={300} cy={530} rx={120} ry={22} fill="none" stroke={T.orange} strokeWidth={3} strokeDasharray="10 8" transform={`rotate(0 300 530)`} opacity={0.9} />
      <g transform="translate(160 70)" opacity={flick * pr(t, 8, 14)} style={{ filter: `drop-shadow(0 0 16px ${T.orange})` }}>
        <Helmet size={280} color={T.orange} wire />
      </g>
      {Array.from({ length: 14 }, (_, i) => {
        const y = 100 + (((i * 33 + t * 5) % 420) + 420) % 420;
        return <line key={i} x1={150} y1={y} x2={450} y2={y} stroke={T.orange} strokeWidth={2} opacity={0.25} />;
      })}
      {/* partikel naik */}
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={190 + ((i * 53) % 220)} cy={510 - ((t * (1.2 + (i % 4) * 0.4) + i * 40) % 420)} r={3 + (i % 3)} fill={T.orange} opacity={0.7} />
      ))}
    </Svg>
  );
};

// ---------- Edith: kacamata + globe + satelit ----------
export const EdithVisual: React.FC<{ t: number }> = ({ t }) => {
  const spin = t * 0.8;
  const lens = "M-250 0Q-250 -62 -150 -62L-40 -62Q-18 -62 -18 0Q-18 82 -140 82Q-250 82 -250 0Z";
  const sat = (t * 2.2) % 360;
  const sx = 300 + Math.cos((sat * Math.PI) / 180) * 280;
  const sy = 360 + Math.sin((sat * Math.PI) / 180) * 80;
  const targets = [
    [230, 330],
    [350, 290],
    [320, 420],
  ];
  return (
    <Svg>
      <g transform="translate(300 90)" opacity={pr(t, 0, 12)}>
        <path d={lens} fill={`${T.pink}33`} stroke={T.pink} strokeWidth={6} />
        <path d={lens} fill={`${T.pink}33`} stroke={T.pink} strokeWidth={6} transform="scale(-1 1)" />
        <path d="M-18 0Q0 -14 18 0" fill="none" stroke={T.pink} strokeWidth={6} />
        <path d="M-200 -30L-120 -48M120 -48L200 -30" stroke="#fff" strokeWidth={4} opacity={0.5 + Math.sin(t / 5) * 0.3} />
      </g>
      <g transform="translate(300 360)">
        <circle r={170} fill={`${T.electric}12`} stroke={T.electric} strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((i) => {
          const rx = Math.abs(Math.cos(((spin + i * 36) * Math.PI) / 180)) * 170;
          return <ellipse key={i} rx={rx} ry={170} fill="none" stroke={T.electric} strokeWidth={1.6} opacity={0.5} />;
        })}
        {[-110, -55, 0, 55, 110].map((y) => (
          <ellipse key={y} cy={y} rx={Math.sqrt(170 * 170 - y * y)} ry={14 + Math.abs(y) * 0.02} fill="none" stroke={T.electric} strokeWidth={1.6} opacity={0.45} />
        ))}
      </g>
      <ellipse cx={300} cy={360} rx={280} ry={80} fill="none" stroke={T.pink} strokeWidth={2} strokeDasharray="4 10" opacity={0.7} />
      <g transform={`translate(${sx} ${sy})`}>
        <rect x={-14} y={-8} width={28} height={16} rx={3} fill="#fff" />
        <rect x={-44} y={-5} width={26} height={10} fill={T.pink} />
        <rect x={18} y={-5} width={26} height={10} fill={T.pink} />
      </g>
      {targets.map(([x, y], i) => {
        const p = pr(t, 22 + i * 12, 10);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${2 - p})`} opacity={p}>
            <circle r={16} fill="none" stroke={T.pink} strokeWidth={3} />
            <path d="M-26 0H-10M10 0H26M0 -26V-10M0 10V26" stroke={T.pink} strokeWidth={3} />
            <circle r={4} fill={T.pink} />
          </g>
        );
      })}
    </Svg>
  );
};

// ============================================================
// Skill: tiap kemampuan = animasi mini
// ============================================================
const Stage: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => (
  <>
    <rect x={20} y={20} width={560} height={560} rx={36} fill={`${T.panel}ee`} stroke={color} strokeOpacity={0.6} strokeWidth={3} />
    {children}
  </>
);

export const SkillWrite: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color={T.electric}>
      <rect x={110} y={60} width={380} height={480} rx={14} fill="#EAF0FF" />
      <rect x={150} y={100} width={150 * pr(t, 4, 12)} height={22} rx={6} fill={T.blue} />
      {Array.from({ length: 8 }, (_, i) => {
        const p = pr(t, 14 + i * 7, 12);
        const w = [300, 280, 300, 220, 300, 290, 260, 150][i] * p;
        return <rect key={i} x={150} y={160 + i * 44} width={w} height={12} rx={6} fill="#8A97B8" />;
      })}
      {(() => {
        const i = Math.min(7, Math.max(0, Math.floor((t - 14) / 7)));
        const x = 150 + [300, 280, 300, 220, 300, 290, 260, 150][i] * pr(t, 14 + i * 7, 12);
        return <g transform={`translate(${x + 10} ${150 + i * 44}) rotate(35)`}><rect width={14} height={70} rx={4} fill={T.gold} /><path d="M0 70h14l-7 16z" fill="#333" /></g>;
      })()}
    </Stage>
  </Svg>
);

export const SkillCode: React.FC<{ t: number }> = ({ t }) => {
  const rows = [
    [0, 90, T.pink, 140, T.electric],
    [1, 60, T.gold, 190, T.green],
    [1, 130, T.electric, 80, T.orange],
    [2, 170, T.green, 100, T.sub],
    [2, 70, T.pink, 160, T.electric],
    [1, 110, T.gold, 120, T.green],
    [0, 60, T.pink, 0, T.sub],
  ];
  return (
    <Svg>
      <Stage color={T.green}>
        <rect x={50} y={60} width={500} height={50} rx={14} fill={T.panel2} />
        {[0, 1, 2].map((i) => <circle key={i} cx={85 + i * 28} cy={85} r={8} fill={[T.red, T.gold, T.green][i]} />)}
        {rows.map(([ind, w1, c1, w2, c2], i) => {
          const p = pr(t, 6 + i * 8, 10);
          const y = 150 + i * 56;
          return (
            <g key={i} opacity={p ? 1 : 0}>
              <text x={74} y={y + 14} fontFamily={mono} fontSize={22} fill={T.sub}>{i + 1}</text>
              <rect x={110 + (ind as number) * 36} y={y} width={(w1 as number) * p} height={18} rx={9} fill={c1 as string} />
              {(w2 as number) > 0 && <rect x={110 + (ind as number) * 36 + (w1 as number) + 14} y={y} width={(w2 as number) * p} height={18} rx={9} fill={c2 as string} opacity={0.85} />}
            </g>
          );
        })}
        <rect x={120} y={150 + Math.min(6, Math.floor((t - 6) / 8)) * 56} width={14} height={22} fill="#fff" opacity={t % 20 < 11 ? 1 : 0} />
      </Stage>
    </Svg>
  );
};

export const SkillDesign: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color={T.pink}>
      <rect x={70} y={70} width={460} height={380} rx={18} fill="#F4F6FF" />
      <circle cx={190} cy={230} r={90 * pr(t, 4, 12)} fill={T.pink} />
      <rect x={280} y={150} width={170 * pr(t, 12, 12)} height={170 * pr(t, 12, 12)} rx={22} fill={T.blue} />
      <path d="M260 410 330 280 400 410Z" fill={T.gold} transform={`scale(${pr(t, 20, 12)})`} style={{ transformOrigin: "330px 340px" }} />
      <path d="M90 420Q200 360 300 420T510 400" fill="none" stroke={T.electric} strokeWidth={14} strokeLinecap="round" strokeDasharray={520} strokeDashoffset={520 * (1 - pr(t, 26, 24))} />
      {[T.pink, T.blue, T.gold, T.electric, T.green].map((c, i) => <circle key={c} cx={150 + i * 75} cy={510} r={22} fill={c} stroke="#fff" strokeWidth={i === Math.floor(t / 8) % 5 ? 5 : 0} />)}
    </Stage>
  </Svg>
);

export const SkillResearch: React.FC<{ t: number }> = ({ t }) => {
  const mx = 300 + Math.cos(t / 14) * 150;
  const my = 290 + Math.sin(t / 10) * 110;
  return (
    <Svg>
      <Stage color={T.gold}>
        {Array.from({ length: 26 }, (_, i) => {
          const x = 90 + ((i * 97) % 420);
          const y = 90 + ((i * 61) % 400);
          const hit = Math.hypot(x - mx, y - my) < 80;
          return <circle key={i} cx={x} cy={y} r={hit ? 14 : 8} fill={hit ? T.gold : T.sub} opacity={hit ? 1 : 0.6} style={hit ? { filter: `drop-shadow(0 0 8px ${T.gold})` } : undefined} />;
        })}
        <g transform={`translate(${mx} ${my})`}>
          <circle r={80} fill={`${T.gold}18`} stroke={T.gold} strokeWidth={9} />
          <path d="M57 57 120 120" stroke={T.gold} strokeWidth={16} strokeLinecap="round" />
        </g>
      </Stage>
    </Svg>
  );
};

export const SkillTranslate: React.FC<{ t: number }> = ({ t }) => {
  const flip = pr(t, 18, 8);
  return (
    <Svg>
      <Stage color={T.orange}>
        <g transform={`translate(80 120) scale(${pr(t, 2, 10)})`}>
          <rect width={300} height={130} rx={28} fill={T.blue} />
          <text x={150} y={82} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill="#fff">Hello</text>
        </g>
        <g transform={`translate(220 340) scale(${pr(t, 16, 10)})`}>
          <rect width={300} height={130} rx={28} fill={T.orange} />
          <text x={150} y={82} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill="#fff">Halo</text>
        </g>
        <g transform={`translate(300 300) rotate(${flip * 180})`} opacity={pr(t, 10, 8)}>
          <circle r={34} fill={T.panel2} stroke={T.electric} strokeWidth={4} />
          <path d="M-14 -6H14M6 -16l10 10-10 10M14 8H-14M-6 -2l-10 10 10 10" stroke={T.electric} strokeWidth={4} fill="none" strokeLinecap="round" transform="scale(0.8) translate(0 -2)" />
        </g>
      </Stage>
    </Svg>
  );
};

export const SkillVideo: React.FC<{ t: number }> = ({ t }) => {
  const shift = -((t * 6) % 220);
  const cols = [T.blue, T.pink, T.orange, T.green, T.electric, T.gold];
  return (
    <Svg>
      <Stage color={T.red}>
        <rect x={40} y={190} width={520} height={220} fill="#050810" />
        <g transform={`translate(${shift} 0)`}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`translate(${50 + i * 220} 210)`}>
              <rect width={200} height={180} rx={10} fill={cols[i]} opacity={0.9} />
              <circle cx={60} cy={110} r={30} fill="#fff" opacity={0.35} />
              <path d="M0 180 70 90 120 150 150 120 200 180Z" fill="#00000044" />
            </g>
          ))}
        </g>
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={50 + i * 44} y={196} width={22} height={10} fill="#222" />)}
        <g transform={`translate(300 300) scale(${0.9 + Math.sin(t / 6) * 0.05})`}>
          <circle r={70} fill="#000000aa" stroke="#fff" strokeWidth={5} />
          <path d="M-18 -30 32 0 -18 30Z" fill="#fff" />
        </g>
        <rect x={60} y={470} width={480} height={12} rx={6} fill={T.line} />
        <rect x={60} y={470} width={480 * ((t % 90) / 90)} height={12} rx={6} fill={T.red} />
      </Stage>
    </Svg>
  );
};

export const SkillLearn: React.FC<{ t: number }> = ({ t }) => {
  const p = pr(t, 8, 40);
  return (
    <Svg>
      <Stage color={T.blue}>
        {[0, 1, 2].map((i) => {
          const q = pr(t, 2 + i * 8, 12);
          return <rect key={i} x={170 - i * 12} y={420 - i * 62 - (1 - q) * 80} width={260 + (i % 2) * 24} height={50} rx={8} fill={[T.blue, T.pink, T.gold][i]} opacity={q} />;
        })}
        <g transform="translate(300 210)">
          <circle r={96} fill="none" stroke={T.line} strokeWidth={16} />
          <circle r={96} fill="none" stroke={T.green} strokeWidth={16} strokeLinecap="round" strokeDasharray={603} strokeDashoffset={603 * (1 - p)} transform="rotate(-90)" />
          <path d="M-30 4 -8 28 34 -22" fill="none" stroke={T.green} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={pr(t, 44, 6)} />
        </g>
      </Stage>
    </Svg>
  );
};
export const SKILL_VISUALS = [SkillWrite, SkillCode, SkillDesign, SkillResearch, SkillTranslate, SkillVideo, SkillLearn];

// ============================================================
// Roster AI: tiap AI punya visual khas
// ============================================================
export const AiChatGPT: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color="#10C9A0">
      <g transform={`translate(${280 - pr(t, 0, 10) * 0} 90)`} opacity={pr(t, 2, 8)}>
        <rect x={110} width={380} height={90} rx={28} fill={T.panel2} stroke={T.sub} />
        <rect x={140} y={34} width={240} height={14} rx={7} fill={T.sub} />
      </g>
      <g opacity={pr(t, 16, 8)}>
        <rect x={70} y={230} width={440} height={250} rx={30} fill="#10C9A0" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={105} y={270 + i * 46} width={[330, 300, 330, 190][i] * pr(t, 24 + i * 8, 12)} height={14} rx={7} fill="#05261F" />)}
      </g>
      {t < 24 && t > 14 && [0, 1, 2].map((i) => <circle key={i} cx={200 + i * 40} cy={355} r={10 + Math.sin(t / 3 + i) * 4} fill="#fff" />)}
    </Stage>
  </Svg>
);

export const AiClaude: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color="#E8805A">
      <rect x={70} y={70} width={460} height={340} rx={20} fill={T.void} stroke="#E8805A" strokeOpacity={0.5} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => {
        const p = pr(t, 4 + i * 8, 10);
        return <rect key={i} x={105 + (i % 2) * 30} y={105 + i * 56} width={[260, 200, 280, 150, 230][i] * p} height={18} rx={9} fill={[T.electric, "#E8805A", T.green, T.gold, T.electric][i]} />;
      })}
      {[0, 1, 2].map((i) => {
        const p = pr(t, 40 + i * 9, 8);
        return (
          <g key={i} transform={`translate(${130 + i * 150} 480)`} opacity={p}>
            <circle r={32 * p} fill={T.green} />
            <path d="M-14 0 -4 11 16 -10" fill="none" stroke={T.void} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </Stage>
  </Svg>
);

export const AiGemini: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color="#8E7CFF">
      <rect x={70} y={80} width={290} height={230} rx={20} fill="#2A2F63" opacity={pr(t, 2, 8)} />
      <circle cx={140} cy={150} r={32} fill={T.gold} opacity={pr(t, 6, 8)} />
      <path d="M70 310 170 200 240 270 290 220 360 310Z" fill="#8E7CFF" opacity={pr(t, 8, 10)} />
      <g transform="translate(300 330)" opacity={pr(t, 16, 8)}>
        <rect x={0} y={0} width={230} height={170} rx={20} fill="#111631" stroke="#8E7CFF" strokeWidth={3} />
        <path d="M85 40 165 85 85 130Z" fill="#fff" />
      </g>
      <g transform={`translate(470 110) rotate(${t * 2})`} opacity={pr(t, 12, 8)}>
        <path d="M0 -50Q6 -6 50 0 6 6 0 50-6 6-50 0-6-6 0-50Z" fill="#B7ABFF" />
      </g>
      <g transform="translate(110 400)" opacity={pr(t, 22, 8)}>
        <path d="M0 -26 24 0 0 26-24 0Z" fill="#8E7CFF" />
      </g>
    </Stage>
  </Svg>
);

export const AiDeepSeek: React.FC<{ t: number }> = ({ t }) => {
  const nodes = [
    [120, 130],
    [300, 90],
    [480, 150],
    [200, 300],
    [390, 320],
    [300, 480],
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 5], [4, 5]];
  return (
    <Svg>
      <Stage color="#4D7CFF">
        {edges.map(([a, b], i) => {
          const on = pr(t, 8 + i * 6, 8);
          return <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[a][0] + (nodes[b][0] - nodes[a][0]) * on} y2={nodes[a][1] + (nodes[b][1] - nodes[a][1]) * on} stroke="#4D7CFF" strokeWidth={6} strokeLinecap="round" />;
        })}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={30} fill={t > 6 + i * 6 ? "#4D7CFF" : T.panel2} stroke="#4D7CFF" strokeWidth={5} style={t > 6 + i * 6 ? { filter: "drop-shadow(0 0 12px #4D7CFF)" } : undefined} />
        ))}
        <g transform="translate(470 470)" opacity={pr(t, 44, 8)}>
          <circle r={44} fill={T.gold} />
          <text y={16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill="#5A3A00">$</text>
        </g>
      </Stage>
    </Svg>
  );
};

export const AiGrok: React.FC<{ t: number }> = ({ t }) => {
  const off = -((t * 3) % 150);
  return (
    <Svg>
      <Stage color="#E5E9F5">
        <clipPath id="feedClip"><rect x={50} y={50} width={500} height={500} rx={24} /></clipPath>
        <g clipPath="url(#feedClip)">
          <g transform={`translate(0 ${off})`}>
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i} transform={`translate(70 ${70 + i * 150})`}>
                <circle cx={32} cy={32} r={28} fill={[T.blue, T.pink, T.orange, T.green][i % 4]} />
                <rect x={80} y={8} width={150} height={14} rx={7} fill="#E5E9F5" />
                <rect x={80} y={40} width={380} height={12} rx={6} fill={T.sub} />
                <rect x={80} y={66} width={300} height={12} rx={6} fill={T.sub} />
                <rect x={0} y={120} width={460} height={2} fill={T.line} />
              </g>
            ))}
          </g>
        </g>
        <g transform="translate(470 100)">
          <circle r={46} fill="#000" stroke="#E5E9F5" strokeWidth={4} />
          <path d="M-18 -18 18 18M18 -18 -18 18" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </g>
      </Stage>
    </Svg>
  );
};

export const AiCopilot: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color="#2BD4FF">
      <rect x={70} y={80} width={460} height={430} rx={16} fill="#EAF6FF" />
      <rect x={70} y={80} width={460} height={52} rx={16} fill="#2B7BFF" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={90 + c * 112} y={150 + r * 44} width={104} height={36} fill={r === 0 ? "#BFD9FF" : "#fff"} stroke="#B7C8E8" />))}
      {[0, 1, 2, 3].map((i) => {
        const h = [90, 150, 110, 190][i] * pr(t, 10 + i * 7, 14);
        return <rect key={i} x={120 + i * 100} y={500 - h} width={56} height={h} rx={8} fill={["#2BD4FF", "#2B7BFF", "#8E7CFF", "#2BD4FF"][i]} opacity={0.92} />;
      })}
    </Stage>
  </Svg>
);

export const AiPerplexity: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Stage color="#2AC3C9">
      <rect x={70} y={70} width={460} height={80} rx={40} fill={T.panel2} stroke="#2AC3C9" strokeWidth={4} />
      <circle cx={120} cy={110} r={16} fill="none" stroke="#2AC3C9" strokeWidth={5} />
      <path d="M132 122 146 136" stroke="#2AC3C9" strokeWidth={5} strokeLinecap="round" />
      <rect x={170} y={102} width={200 * pr(t, 2, 12)} height={14} rx={7} fill={T.sub} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={80} y={200 + i * 46} width={[420, 380, 420, 250][i] * pr(t, 16 + i * 7, 12)} height={14} rx={7} fill={T.text} opacity={0.85} />)}
      {[1, 2, 3].map((n, i) => {
        const p = pr(t, 40 + i * 8, 8);
        return (
          <g key={n} transform={`translate(${110 + i * 150} 450) scale(${p})`}>
            <rect x={-60} y={-32} width={120} height={64} rx={14} fill="#2AC3C9" />
            <text y={14} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={38} fill={T.void}>[{n}]</text>
          </g>
        );
      })}
    </Stage>
  </Svg>
);
export const AI_VISUALS = [AiChatGPT, AiClaude, AiGemini, AiDeepSeek, AiGrok, AiCopilot, AiPerplexity];

// ============================================================
// Kontrol: boneka bertali (tujuan dari manusia) & pagar izin
// ============================================================
export const Robot: React.FC<{ x: number; y: number; s?: number; color?: string; tilt?: number }> = ({ x, y, s = 1, color = T.electric, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <rect x={-60} y={-60} width={120} height={104} rx={24} fill={`${color}22`} stroke={color} strokeWidth={6} />
    <circle cx={-24} cy={-14} r={10} fill={color} />
    <circle cx={24} cy={-14} r={10} fill={color} />
    <path d="M-22 20H22" stroke={color} strokeWidth={6} strokeLinecap="round" />
    <path d="M0 -60V-84" stroke={color} strokeWidth={6} /><circle cy={-90} r={8} fill={color} />
    <rect x={-48} y={54} width={96} height={80} rx={18} fill={`${color}22`} stroke={color} strokeWidth={6} />
    <path d="M-48 70H-90V126M48 70H90V126" stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

export const Puppet: React.FC<{ t: number; goalAt: number }> = ({ t, goalAt }) => {
  const sway = Math.sin(t / 16) * 70;
  const barX = 300 + sway;
  const rx = 300 + sway * 0.8 + Math.sin(t / 16 - 0.6) * 14;
  const pts = [-150, -60, 60, 150];
  const goal = pr(t, goalAt, 36);
  return (
    <Svg>
      <g transform={`translate(${barX} 70)`}>
        <rect x={-190} y={0} width={380} height={22} rx={11} fill={T.gold} />
        <g transform="translate(0 -60)">
          <circle r={36} fill={T.gold} /><path d="M-52 70Q0 20 52 70Z" fill={T.gold} transform="translate(0 -4)" />
        </g>
        {pts.map((p) => <line key={p} x1={p} y1={22} x2={p * 0.35 + (rx - barX)} y2={290} stroke={T.sub} strokeWidth={3} />)}
      </g>
      <Robot x={rx} y={380} s={1.25} tilt={Math.sin(t / 16) * 6} />
      <g transform={`translate(${barX + (rx - barX) * goal * 0.4} ${70 + 22 + goal * 230})`} opacity={goal > 0 && goal < 1 ? 1 : 0}>
        <circle r={20} fill={T.green} style={{ filter: `drop-shadow(0 0 14px ${T.green})` }} />
      </g>
    </Svg>
  );
};

export const FenceVisual: React.FC<{ t: number; flips: number[]; ons: boolean[] }> = ({ t, flips, ons }) => {
  const icons = [
    { d: "M5 3h10l4 4v14H5zM14 3v5h5", c: T.electric },
    { d: "M3 6h18v12H3zM3 7l9 7 9-7", c: T.electric },
    { d: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14", c: T.red },
    { d: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v10M9 10c0-2 6-2 6 0s-6 2-6 4 6 2 6 0", c: T.gold },
  ];
  return (
    <Svg>
      <rect x={40} y={40} width={520} height={450} rx={34} fill={`${T.electric}0c`} stroke={T.electric} strokeWidth={4} strokeDasharray="16 12" />
      {icons.map((ic, i) => {
        const flipped = t >= flips[i];
        const on = flipped && ons[i];
        const col = !flipped ? T.sub : on ? T.green : T.red;
        const x = 105 + i * 130;
        return (
          <g key={i} transform={`translate(${x} 410)`} opacity={pr(t, 6 + i * 3, 8)}>
            <circle r={52} fill={T.panel2} stroke={col} strokeWidth={6} />
            <g transform="translate(-26 -26) scale(2.17)"><path d={ic.d} fill="none" stroke={col} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></g>
            {flipped && (
              <g transform="translate(34 -40)">
                <circle r={22} fill={col} />
                {on ? <path d="M-9 0 -3 7 10 -7" fill="none" stroke={T.void} strokeWidth={5} strokeLinecap="round" /> : <path d="M-8 -8 8 8M8 -8 -8 8" stroke={T.void} strokeWidth={5} strokeLinecap="round" />}
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
};
