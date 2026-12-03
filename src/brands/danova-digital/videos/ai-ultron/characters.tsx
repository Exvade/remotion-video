import React from "react";
import { useCurrentFrame } from "remotion";
import { T } from "./theme";

// ============================================================
// Karakter 2D flat (gaya brand Danova: tanpa outline, kepala lingkaran, baju Danova Blue).
//   <Kita>  manusia (penonton / "Tony" versi kita)
//   <Bot>   robot AI melayang: jarvis, friday, edith, ultron, chatgpt, claude, gemini, deepseek, grok, copilot, perplexity
// Sudut lengan: 0 = menggantung, 90 = lurus ke samping, 180 = lurus ke atas.
// ============================================================
export type Mood = "happy" | "neutral" | "sad" | "worried" | "surprised" | "angry" | "think";

const SKIN = "#F4C99B";
const HAIR = "#4A3728";

const blinkOf = (f: number, off = 0) => {
  const c = (f + off) % 100;
  return c < 5 ? Math.max(0.1, Math.abs(c - 2.5) / 2.5) : 1;
};

const Arm: React.FC<{ x: number; y: number; deg: number; len?: number; w?: number; color: string; hand: string; r?: number }> = ({ x, y, deg, len = 60, w = 22, color, hand, r = 12, }) => (
  <g transform={`translate(${x} ${y}) rotate(${deg})`}>
    <rect x={-w / 2} y={-w / 2} width={w} height={len + w / 2} rx={w / 2} fill={color} />
    <circle cy={len + 4} r={r} fill={hand} />
  </g>
);

export const Kita: React.FC<{
  size?: number;
  mood?: Mood;
  talk?: number;
  raiseL?: number; // lengan di sisi kiri layar
  raiseR?: number;
  sit?: boolean;
  shirt?: string;
  hair?: string;
  skin?: string;
  hat?: boolean;
  glasses?: boolean;
  flip?: boolean;
  sweat?: boolean;
  sleep?: boolean;
  blinkOffset?: number;
  idle?: boolean;
  style?: React.CSSProperties;
}> = ({ size = 300, mood = "neutral", talk = 0, raiseL = 8, raiseR = 8, sit = false, shirt = T.blue, hair = HAIR, skin = SKIN, hat = false, glasses = false, flip = false, sweat = false, sleep = false, blinkOffset = 0, idle = true, style }) => {
  const f = useCurrentFrame();
  const br = idle ? Math.sin(f / 20) * 2 : 0;
  const eye = sleep ? 0.12 : blinkOf(f, blinkOffset);
  const m = talk > 0.06 ? 4 + talk * 9 : 0;
  const mouth = () => {
    if (m) return <ellipse cx={100} cy={84} rx={10} ry={m} fill="#7A2E2E" />;
    switch (mood) {
      case "happy": return <path d="M84 78Q100 96 116 78Q100 86 84 78Z" fill="#7A2E2E" />;
      case "sad": case "worried": return <path d="M88 88Q100 78 112 88" stroke="#333" strokeWidth={3.5} strokeLinecap="round" fill="none" />;
      case "surprised": return <ellipse cx={100} cy={86} rx={8} ry={10} fill="#7A2E2E" />;
      case "angry": return <path d="M88 88Q100 80 112 88" stroke="#333" strokeWidth={3.5} strokeLinecap="round" fill="none" />;
      case "think": return <circle cx={108} cy={84} r={5} fill="#333" />;
      default: return <path d="M88 82Q100 90 112 82" stroke="#333" strokeWidth={3.5} strokeLinecap="round" fill="none" />;
    }
  };
  const brows = () => {
    const c = { stroke: hair, strokeWidth: 3.5, strokeLinecap: "round" as const };
    if (mood === "worried" || mood === "sad") return <><line x1={76} y1={52} x2={92} y2={46} {...c} /><line x1={108} y1={46} x2={124} y2={52} {...c} /></>;
    if (mood === "angry") return <><line x1={76} y1={44} x2={92} y2={50} {...c} /><line x1={108} y1={50} x2={124} y2={44} {...c} /></>;
    if (mood === "surprised") return <><line x1={78} y1={42} x2={92} y2={40} {...c} /><line x1={108} y1={40} x2={122} y2={42} {...c} /></>;
    if (mood === "think") return <><line x1={78} y1={46} x2={92} y2={44} {...c} /><line x1={108} y1={40} x2={122} y2={46} {...c} /></>;
    return null;
  };
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 200 260" style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined, ...style }}>
      <g transform={`translate(0 ${br})`}>
        {!sit && (
          <>
            <rect x={66} y={186} width={28} height={52} rx={12} fill="#2D3748" />
            <rect x={106} y={186} width={28} height={52} rx={12} fill="#2D3748" />
            <rect x={60} y={230} width={38} height={16} rx={8} fill="#1A202C" />
            <rect x={102} y={230} width={38} height={16} rx={8} fill="#1A202C" />
          </>
        )}
        <Arm x={62} y={126} deg={raiseL} color={shirt} hand={skin} />
        <rect x={54} y={106} width={92} height={90} rx={26} fill={shirt} />
        <Arm x={138} y={126} deg={-raiseR} color={shirt} hand={skin} />
        <rect x={84} y={96} width={32} height={20} rx={8} fill={skin} />
        <circle cx={100} cy={62} r={44} fill={skin} />
        <ellipse cx={100} cy={32} rx={44} ry={22} fill={hair} />
        <ellipse cx={64} cy={48} rx={12} ry={20} fill={hair} />
        <ellipse cx={136} cy={48} rx={12} ry={20} fill={hair} />
        {hat && <><path d="M52 40Q100 -10 148 40Z" fill={T.orange} /><rect x={44} y={36} width={112} height={12} rx={6} fill="#C9501E" /></>}
        <ellipse cx={85} cy={64} rx={4.5} ry={5 * eye} fill="#333" />
        <ellipse cx={115} cy={64} rx={4.5} ry={5 * eye} fill="#333" />
        {glasses && <g fill="none" stroke="#222" strokeWidth={3}><circle cx={85} cy={64} r={13} /><circle cx={115} cy={64} r={13} /><path d="M98 64h4" /></g>}
        {brows()}
        {mouth()}
        {sweat && <path d="M144 40Q150 54 144 62Q138 54 144 40Z" fill={T.electric} opacity={0.5 + Math.sin(f / 6) * 0.3} transform={`translate(0 ${(f % 30) * 0.6})`} />}
      </g>
    </svg>
  );
};

// ---------- Bot ----------
export type BotKind = "jarvis" | "friday" | "edith" | "ultron" | "chatgpt" | "claude" | "gemini" | "deepseek" | "grok" | "copilot" | "perplexity";
export const BOT: Record<BotKind, { c: string; d: string; eye: string; accent: string }> = {
  jarvis: { c: "#3FB8FF", d: "#0B2A52", eye: "#9FF0FF", accent: T.gold },
  friday: { c: "#FF8A4C", d: "#4A1D0A", eye: "#FFE3B0", accent: "#FFD23F" },
  edith: { c: "#FF5C8A", d: "#4A0F26", eye: "#FFD0E0", accent: "#FFFFFF" },
  ultron: { c: "#8E9AB5", d: "#14192B", eye: "#FF2A3D", accent: "#FF2A3D" },
  chatgpt: { c: "#10C9A0", d: "#053A2F", eye: "#D6FFF4", accent: "#FFFFFF" },
  claude: { c: "#E8805A", d: "#4A2112", eye: "#FFE6D8", accent: "#FFF1E6" },
  gemini: { c: "#8E7CFF", d: "#221A5E", eye: "#E5E0FF", accent: "#B7ABFF" },
  deepseek: { c: "#4D7CFF", d: "#0F2160", eye: "#DCE6FF", accent: "#FFD23F" },
  grok: { c: "#C9D0E4", d: "#1B2033", eye: "#FFFFFF", accent: "#0B0F1E" },
  copilot: { c: "#2BD4FF", d: "#07374A", eye: "#E0FAFF", accent: "#2B7BFF" },
  perplexity: { c: "#2AC3C9", d: "#07393C", eye: "#D8FFFF", accent: "#FFFFFF" },
};

export const Bot: React.FC<{
  kind: BotKind;
  size?: number;
  mood?: Mood;
  talk?: number;
  raiseL?: number;
  raiseR?: number;
  float?: number; // amplitudo melayang
  eyeColor?: string;
  glow?: number;
  blinkOffset?: number;
  flip?: boolean;
  style?: React.CSSProperties;
}> = ({ kind, size = 300, mood = "happy", talk = 0, raiseL = 15, raiseR = 15, float = 7, eyeColor, glow = 1, blinkOffset = 0, flip = false, style }) => {
  const f = useCurrentFrame();
  const P = BOT[kind];
  const bob = Math.sin(f / 13 + blinkOffset) * float;
  const eye = blinkOf(f, blinkOffset);
  const ec = eyeColor ?? P.eye;
  const angry = mood === "angry";
  const m = talk > 0.06 ? 3 + talk * 8 : 0;
  const flame = 10 + Math.sin(f / 2.2) * 4;
  const eyes = () => {
    if (angry) return (
      <g fill={ec} style={{ filter: `drop-shadow(0 0 8px ${ec})` }}>
        <path d="M66 74 92 82 90 98 66 92Z" /><path d="M134 74 108 82 110 98 134 92Z" />
      </g>
    );
    if (mood === "happy") return <g stroke={ec} strokeWidth={6} strokeLinecap="round" fill="none"><path d="M70 90Q80 72 90 90" /><path d="M110 90Q120 72 130 90" /></g>;
    if (mood === "sad" || mood === "worried") return <g fill={ec}><ellipse cx={80} cy={86} rx={9} ry={12 * eye} /><ellipse cx={120} cy={86} rx={9} ry={12 * eye} /><path d="M68 70 92 76M132 70 108 76" stroke={ec} strokeWidth={4} /></g>;
    return <g fill={ec}><rect x={70} y={72 + (1 - eye) * 12} width={20} height={26 * eye} rx={10} /><rect x={110} y={72 + (1 - eye) * 12} width={20} height={26 * eye} rx={10} /></g>;
  };
  const mouth = () => {
    if (m) return <ellipse cx={100} cy={112} rx={11} ry={m} fill={ec} opacity={0.9} />;
    if (angry) return <path d="M80 116H120M86 110v12M96 110v12M106 110v12M116 110v12" stroke={ec} strokeWidth={4} strokeLinecap="round" />;
    if (mood === "sad" || mood === "worried") return <path d="M88 118Q100 108 112 118" stroke={ec} strokeWidth={5} strokeLinecap="round" fill="none" />;
    return <path d="M86 108Q100 122 114 108" stroke={ec} strokeWidth={5} strokeLinecap="round" fill="none" />;
  };
  const accHead = () => {
    switch (kind) {
      case "jarvis": return <ellipse cx={100} cy={36} rx={62} ry={11} fill="none" stroke={P.accent} strokeWidth={6} opacity={0.95} />;
      case "friday": return <><path d="M46 70Q100 -6 154 70" fill="none" stroke={P.accent} strokeWidth={8} strokeLinecap="round" /><path d="M46 70v22" stroke={P.accent} strokeWidth={8} strokeLinecap="round" /><path d="M46 92Q70 112 80 118" stroke={P.accent} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M150 52Q196 44 188 112Q176 82 148 84Z" fill="#E8661F" /></>;
      case "edith": return <g fill="#FF5C8A33" stroke="#FFFFFF" strokeWidth={4}><path d="M52 74Q52 62 66 62H92Q98 62 98 76Q98 100 74 100Q52 100 52 74Z" /><path d="M148 74Q148 62 134 62H108Q102 62 102 76Q102 100 126 100Q148 100 148 74Z" /></g>;
      case "ultron": return <path d="M50 44 64 12 82 40 100 6 118 40 136 12 150 44Z" fill="#5A667F" />;
      case "chatgpt": return <g transform="translate(120 -22)"><rect width={56} height={40} rx={14} fill="#fff" /><path d="M14 38 8 54 28 38Z" fill="#fff" /><circle cx={16} cy={20} r={4} fill={P.c} /><circle cx={28} cy={20} r={4} fill={P.c} /><circle cx={40} cy={20} r={4} fill={P.c} /></g>;
      case "claude": return <g><rect x={150} y={42} width={10} height={54} rx={4} fill="#FFD23F" transform="rotate(25 155 70)" /><path d="M170 96l-7 12-4-14Z" fill="#333" transform="translate(-10 0)" /></g>;
      case "gemini": return <path d="M100 -18Q106 14 130 20Q106 26 100 56Q94 26 70 20Q94 14 100 -18Z" fill={P.accent} transform={`rotate(${Math.sin(f / 18) * 10} 100 20)`} />;
      case "deepseek": return <g fill="#9FD0FF">{[0, 1, 2].map((i) => <path key={i} d={`M${72 + i * 28} ${10 - ((f * 0.8 + i * 12) % 26)} q8 14 0 20 q-8 -6 0 -20z`} opacity={0.9} />)}</g>;
      case "grok": return <rect x={52} y={70} width={96} height={26} rx={10} fill={P.accent} />;
      case "copilot": return <><path d="M44 70Q100 20 156 70" fill="none" stroke="#E8A52B" strokeWidth={9} strokeLinecap="round" /><circle cx={78} cy={52} r={15} fill="#B7E8FF" stroke="#E8A52B" strokeWidth={5} /><circle cx={122} cy={52} r={15} fill="#B7E8FF" stroke="#E8A52B" strokeWidth={5} /><path d="M30 80 6 66 24 100ZM170 80 194 66 176 100Z" fill="#FFFFFF" opacity={0.9} /></>;
      case "perplexity": return <path d="M100 -4V40M86 12 100 -4 114 12" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
  };
  const accBody = () => {
    switch (kind) {
      case "grok": return <path d="M90 168 110 192M110 168 90 192" stroke="#0B0F1E" strokeWidth={7} strokeLinecap="round" />;
      case "jarvis": return <path d="M100 148 82 140V156ZM100 148 118 140V156Z" fill={P.accent} />;
      case "deepseek": return <path d="M72 200q7-9 14 0t14 0 14 0 14 0" stroke="#9FD0FF" strokeWidth={5} fill="none" strokeLinecap="round" />;
      default: return null;
    }
  };
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 200 260" style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined, ...style }}>
      <ellipse cx={100} cy={252} rx={46 - bob} ry={8} fill="#000" opacity={0.28} />
      <g transform={`translate(0 ${bob - 6})`}>
        <path d={`M82 216h36l-8 ${flame}h-20z`} fill={P.accent} opacity={0.85 * glow} />
        {/* lengan */}
        <g>
          <Arm x={64} y={166} deg={raiseL} len={48} w={20} color={P.c} hand={P.accent === "#FFFFFF" || P.accent === "#0B0F1E" ? "#fff" : P.accent} r={11} />
          <g transform={`translate(136 166) rotate(${-raiseR})`}>
            <rect x={-10} y={-10} width={20} height={58 + 5} rx={10} fill={P.c} />
            <circle cy={52} r={11} fill={P.accent === "#FFFFFF" || P.accent === "#0B0F1E" ? "#fff" : P.accent} />
            {kind === "perplexity" && <g transform="translate(0 66)"><circle r={20} fill="#D8FFFF55" stroke="#fff" strokeWidth={6} /><path d="M14 14 32 32" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>}
          </g>
        </g>
        <rect x={62} y={146} width={76} height={72} rx={28} fill={P.c} />
        <circle cx={100} cy={182} r={14} fill={P.accent} opacity={0.35} />
        <circle cx={100} cy={182} r={8 + (kind === "ultron" ? Math.sin(f / 5) * 2 : 0)} fill={P.accent} style={{ filter: `drop-shadow(0 0 ${8 * glow}px ${P.accent})` }} />
        {accBody()}
        {/* antena + kepala */}
        {kind !== "gemini" && kind !== "chatgpt" && kind !== "perplexity" && kind !== "ultron" && kind !== "copilot" && kind !== "friday" && <><path d="M100 40V22" stroke={P.c} strokeWidth={6} /><circle cx={100} cy={18} r={8} fill={P.accent} /></>}
        <circle cx={34} cy={88} r={14} fill={P.accent} opacity={0.85} />
        <circle cx={166} cy={88} r={14} fill={P.accent} opacity={0.85} />
        <rect x={40} y={40} width={120} height={104} rx={40} fill={P.c} />
        <rect x={54} y={58} width={92} height={70} rx={30} fill={P.d} />
        {eyes()}
        {mouth()}
        {accHead()}
      </g>
    </svg>
  );
};

// ---------- Properti ----------
export const Globe: React.FC<{ size?: number; spin?: number }> = ({ size = 300, spin = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
    <defs><clipPath id="gl"><circle cx={100} cy={100} r={90} /></clipPath></defs>
    <circle cx={100} cy={100} r={90} fill="#1D6FD8" />
    <g clipPath="url(#gl)" transform={`translate(${(spin % 400) * 0.6 - 120} 0)`}>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${k * 240} 0)`} fill="#2BC46A">
          <path d="M60 60Q90 40 120 64T140 110Q120 130 100 110T60 100Z" />
          <path d="M150 120Q180 110 190 140T160 170Q140 150 150 120Z" />
          <path d="M20 130Q40 120 56 140T36 176Z" />
        </g>
      ))}
    </g>
    <circle cx={100} cy={100} r={90} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={4} />
    <ellipse cx={70} cy={60} rx={30} ry={16} fill="#fff" opacity={0.18} transform="rotate(-30 70 60)" />
  </svg>
);
