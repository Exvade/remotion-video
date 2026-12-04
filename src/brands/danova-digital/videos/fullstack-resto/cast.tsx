// ============================================================
// "Restoran Pak Joko" — PEMERAN (ilustrasi flat 2D rounded, bayangan ikut <Light>).
// Semua figur: titik (0,0) = pinggul. Kepala di (0,-330). Tinggi ±620 pada skala 1.
// ============================================================

import React from "react";
import { Vol, cap, ell, mix, rr } from "../ai-ultron/art";

export type Mood = "smile" | "grin" | "shock" | "sad" | "dizzy" | "talk";
export type Hat = "peci" | "chef" | "helmet" | "cap" | "none";

const SKIN = "#E3A47C";

const Face: React.FC<{ mood: Mood; skin: string; t: number; mustache?: boolean; hair?: string }> = ({ mood, skin, t, mustache, hair = "#2A1C16" }) => {
  const line = mix(skin, "#3A1A10", 0.6);
  const blink = Math.floor(t) % 90 < 3;
  return (
    <g>
      {/* mata */}
      {[-1, 1].map((s) =>
        mood === "dizzy" ? (
          <path key={s} d={`M${s * 34 - 12},-342 l24,24 M${s * 34 + 12},-342 l-24,24`} stroke={line} strokeWidth={6} strokeLinecap="round" />
        ) : mood === "shock" ? (
          <g key={s}>
            <circle cx={s * 34} cy={-332} r={17} fill="#FFFDF8" />
            <circle cx={s * 34} cy={-332} r={6} fill="#2A1A14" />
          </g>
        ) : blink ? (
          <path key={s} d={`M${s * 34 - 12},-330 Q${s * 34},-324 ${s * 34 + 12},-330`} fill="none" stroke={line} strokeWidth={5} strokeLinecap="round" />
        ) : mood === "grin" ? (
          <path key={s} d={`M${s * 34 - 13},-326 Q${s * 34},-342 ${s * 34 + 13},-326`} fill="none" stroke={line} strokeWidth={6} strokeLinecap="round" />
        ) : (
          <g key={s}>
            <ellipse cx={s * 34} cy={-332} rx={10} ry={12} fill="#2A1A14" />
            <circle cx={s * 34 - 3} cy={-336} r={3.5} fill="#fff" />
          </g>
        ),
      )}
      {/* alis */}
      {[-1, 1].map((s) => (
        <path key={s} d={cap(s * 52, mood === "sad" ? -356 : mood === "shock" ? -372 : -362, s * 18, mood === "sad" ? -366 : -364, 11, 9)} fill={hair} />
      ))}
      {/* pipi */}
      {[-1, 1].map((s) => (
        <ellipse key={s} cx={s * 56} cy={-300} rx={18} ry={11} fill="#FF8A7A" opacity={0.35} />
      ))}
      {/* hidung */}
      <ellipse cx={0} cy={-306} rx={14} ry={11} fill={mix(skin, "#B5603A", 0.35)} />
      {/* mulut */}
      {mood === "shock" ? (
        <ellipse cx={0} cy={-262} rx={16} ry={22} fill="#5A1E22" />
      ) : mood === "talk" ? (
        <ellipse cx={0} cy={-268} rx={20} ry={5 + 10 * Math.abs(Math.sin(t * 0.8))} fill="#5A1E22" />
      ) : mood === "grin" ? (
        <path d="M-34,-282 Q0,-236 34,-282 Z" fill="#5A1E22" stroke={line} strokeWidth={3} strokeLinejoin="round" />
      ) : mood === "sad" || mood === "dizzy" ? (
        <path d="M-22,-258 Q0,-276 22,-258" fill="none" stroke={line} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <path d="M-26,-276 Q0,-252 26,-276" fill="none" stroke={line} strokeWidth={6} strokeLinecap="round" />
      )}
      {mustache && <path d="M-52,-286 Q-28,-306 0,-292 Q28,-306 52,-286 Q40,-272 0,-282 Q-40,-272 -52,-286 Z" fill={hair} />}
    </g>
  );
};

const HatShape: React.FC<{ hat: Hat; c?: string }> = ({ hat, c }) => {
  if (hat === "peci") return <Vol d={`M-82,-398 Q-84,-448 -70,-452 L70,-452 Q84,-448 82,-398 Q0,-412 -82,-398 Z`} c={c ?? "#1E1A24"} off={10} hi={8} hx={-40} hy={-440} />;
  if (hat === "chef")
    return (
      <g>
        <Vol d={`${ell(-48, -470, 48, 44)} ${ell(48, -470, 48, 44)} ${ell(0, -498, 56, 50)}`} c="#FFFFFF" off={12} />
        <Vol d={rr(-76, -452, 152, 64, 18)} c="#F2F4F8" off={8} />
      </g>
    );
  if (hat === "helmet") return <Vol d={`M-104,-392 Q-104,-480 0,-484 Q104,-480 104,-392 L124,-386 Q124,-374 110,-372 L-110,-372 Q-124,-374 -124,-386 Z`} c={c ?? "#FFC02E"} off={14} hi={12} hx={-40} hy={-450} />;
  if (hat === "cap") return <Vol d={`M-96,-394 Q-96,-470 0,-472 Q96,-470 96,-394 L170,-388 Q170,-374 150,-372 L-96,-376 Z`} c={c ?? "#3366FF"} off={12} />;
  return null;
};

/**
 * Orang. arm = sudut lengan (derajat, 0 = lurus ke bawah, 90 = ke samping, 170 = ke atas).
 * belly = perut buncit (Pak Joko). hold = benda di tangan kanan (digambar di ujung lengan kanan).
 */
export const Person: React.FC<{
  t?: number;
  mood?: Mood;
  skin?: string;
  hair?: string;
  shirt: string;
  pants?: string;
  hat?: Hat;
  hatC?: string;
  armL?: number;
  armR?: number;
  belly?: number;
  mustache?: boolean;
  bald?: boolean;
  vest?: string;
  apron?: string;
  walk?: number;
  hold?: React.ReactNode;
  holdL?: React.ReactNode;
}> = ({ t = 0, mood = "smile", skin = SKIN, hair = "#2A1C16", shirt, pants = "#3A3F5A", hat = "none", hatC, armL = 12, armR = 12, belly = 0, mustache, bald, vest, apron, walk = 0, hold, holdL }) => {
  const sw = walk ? Math.sin(t * 0.45) * 22 * walk : 0;
  const bw = 112 + belly * 40;
  const arm = (s: number, deg: number) => {
    const a = ((deg + (s < 0 ? sw : -sw)) * Math.PI) / 180;
    const x0 = s * (bw - 14);
    const y0 = -196;
    return { x0, y0, x1: x0 + s * Math.sin(a) * 210, y1: y0 + Math.cos(a) * 210 };
  };
  const L = arm(-1, armL);
  const R = arm(1, armR);
  return (
    <g>
      {/* kaki */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <Vol d={cap(s * 42, -10, s * 46 + (s < 0 ? sw : -sw), 250, 70, 60)} c={pants} off={14} />
          <Vol d={ell(s * 52 + (s < 0 ? sw : -sw), 262, 46, 22)} c="#2A2430" off={8} />
        </g>
      ))}
      {/* lengan kiri (di belakang badan) */}
      <Vol d={cap(L.x0, L.y0, L.x1, L.y1, 56, 48)} c={vest ?? shirt} off={12} />
      <Vol d={ell(L.x1, L.y1, 30, 30)} c={skin} off={8} />
      {holdL && <g transform={`translate(${L.x1} ${L.y1})`}>{holdL}</g>}
      {/* badan */}
      <Vol d={`M${-bw + 10},-214 Q${-bw - 10},-120 ${-bw + 4 - belly * 10},-20 Q${-bw + 20},28 0,30 Q${bw - 20},28 ${bw - 4 + belly * 10},-20 Q${bw + 10},-120 ${bw - 10},-214 Q0,-246 ${-bw + 10},-214 Z`} c={shirt} off={30} hi={24} hx={-50} hy={-170} />
      {vest && (
        <>
          <path d={`M${-bw + 14},-210 Q${-bw - 4},-120 ${-bw + 8},-10 L-30,20 L-40,-220 Z`} fill={vest} />
          <path d={`M${bw - 14},-210 Q${bw + 4},-120 ${bw - 8},-10 L30,20 L40,-220 Z`} fill={vest} />
          <rect x={-bw + 6} y={-110} width={bw * 2 - 12} height={18} rx={9} fill="#E8F0FF" opacity={0.75} />
        </>
      )}
      {apron && <Vol d={`M-78,-150 L78,-150 Q92,-40 84,40 Q0,56 -84,40 Q-92,-40 -78,-150 Z`} c={apron} off={14} />}
      {/* leher + kepala */}
      <Vol d={rr(-32, -262, 64, 60, 24)} c={skin} off={10} />
      {[-1, 1].map((s) => (
        <Vol key={s} d={ell(s * 96, -322, 18, 26)} c={skin} off={6} />
      ))}
      <Vol d={ell(0, -330, 96, 104)} c={skin} off={26} hi={18} hx={-40} hy={-390} />
      {!bald && hat === "none" && <Vol d="M-98,-340 C-108,-420 -50,-446 0,-446 C60,-446 108,-420 98,-340 C88,-380 60,-396 20,-394 C-20,-380 -60,-392 -98,-340 Z" c={hair} off={12} />}
      {!bald && hat !== "none" && <path d="M-98,-350 C-100,-390 -80,-400 -60,-400 L60,-400 C80,-400 100,-390 98,-350 C80,-376 -80,-376 -98,-350 Z" fill={hair} />}
      <Face mood={mood} skin={skin} t={t} mustache={mustache} hair={hair} />
      <HatShape hat={hat} c={hatC} />
      {/* lengan kanan (di depan) */}
      <Vol d={cap(R.x0, R.y0, R.x1, R.y1, 56, 48)} c={vest ?? shirt} off={12} />
      <Vol d={ell(R.x1, R.y1, 30, 30)} c={skin} off={8} />
      {hold && <g transform={`translate(${R.x1} ${R.y1})`}>{hold}</g>}
    </g>
  );
};

/** Pak Joko: peci, kumis tebal, perut buncit, batik cokelat. */
export const Joko: React.FC<Omit<React.ComponentProps<typeof Person>, "shirt"> & { shirt?: string }> = (p) => (
  <Person skin="#D9956A" hair="#1E1612" shirt="#A0642E" pants="#2E2A40" hat="peci" belly={1} mustache {...p} />
);

/** Motif batik sederhana di atas baju (titik-titik). */
export const Batik: React.FC<{ c?: string }> = ({ c = "#F2C46A" }) => (
  <g opacity={0.5}>
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={-110 + (i % 4) * 72 + (Math.floor(i / 4) % 2) * 36} cy={-180 + Math.floor(i / 4) * 64} r={11} fill="none" stroke={c} strokeWidth={5} />
    ))}
  </g>
);

// ---------------- hewan & benda ----------------

/** Burung beo pelayan (berdiri di (0,0) = kaki). */
export const Parrot: React.FC<{ t: number; squawk?: number }> = ({ t, squawk = 0 }) => {
  const flap = Math.sin(t * 0.6) * 10;
  return (
    <g>
      <Vol d={cap(-10, 0, -20, -20, 12)} c="#F2A23A" off={4} />
      <Vol d={cap(24, 0, 20, -20, 12)} c="#F2A23A" off={4} />
      <Vol d={`M-30,-20 Q-120,40 -150,120 Q-90,60 -40,10 Z`} c="#2E7BD8" off={10} />
      <Vol d={ell(0, -110, 70, 100)} c="#2FB65A" off={22} hi={14} hx={-20} hy={-150} />
      <Vol d={`M-50,-120 Q-110,${-60 + flap} -70,${-10 + flap} Q-40,-50 -30,-110 Z`} c="#1F8A44" off={10} />
      <Vol d={ell(10, -220, 56, 54)} c="#E8473A" off={14} hi={10} hx={-6} hy={-240} />
      <circle cx={26} cy={-232} r={14} fill="#fff" />
      <circle cx={30} cy={-232} r={7} fill="#1A1410" />
      <path d={`M54,-226 Q100,-214 76,-180 Q66,${-196 + squawk * 18} 52,-200 Z`} fill="#3A3440" />
      {/* dasi kupu-kupu pelayan */}
      <path d="M-14,-168 L14,-158 L14,-178 Z M14,-168 L42,-158 L42,-178 Z" fill="#1A1A24" />
    </g>
  );
};

/** Kambing (berdiri, (0,0) = tengah bawah badan). */
export const Goat: React.FC<{ t: number; chef?: boolean }> = ({ t, chef }) => (
  <g>
    {[-80, -40, 50, 90].map((x, i) => (
      <Vol key={i} d={cap(x, 0, x + Math.sin(t * 0.1 + i) * 2, 120, 26, 22)} c="#E8E2D6" off={6} />
    ))}
    <Vol d={ell(0, -20, 150, 80)} c="#F4EFE6" off={20} hi={14} hx={-40} hy={-60} />
    <Vol d={cap(110, -60, 160, -150, 60, 50)} c="#F4EFE6" off={12} />
    <Vol d={ell(180, -180, 58, 46)} c="#F4EFE6" off={14} />
    <Vol d={`M150,-214 Q130,-270 160,-290 Q150,-250 168,-220 Z`} c="#B8A88E" off={6} />
    <Vol d={`M200,-214 Q210,-270 240,-280 Q220,-240 214,-212 Z`} c="#B8A88E" off={6} />
    <ellipse cx={150} cy={-180} rx={30} ry={14} fill="#E8E2D6" transform="rotate(-25 150 -180)" />
    <circle cx={188} cy={-190} r={7} fill="#1A1410" />
    <path d="M206,-140 Q214,-110 196,-100 Q204,-124 196,-140 Z" fill="#D8D0C2" />
    <ellipse cx={226} cy={-168} rx={8} ry={6} fill="#8A6A5A" />
    {chef && (
      <g transform="translate(180 -240) scale(0.55)">
        <Vol d={`${ell(-48, -40, 48, 44)} ${ell(48, -40, 48, 44)} ${ell(0, -68, 56, 50)}`} c="#FFFFFF" off={12} />
        <Vol d={rr(-76, -22, 152, 64, 18)} c="#F2F4F8" off={8} />
      </g>
    )}
  </g>
);

/** Kucing oranye (duduk/jalan), (0,0) = bawah. */
export const Cat: React.FC<{ t: number; fish?: boolean; c?: string }> = ({ t, fish, c = "#F29A3A" }) => (
  <g>
    <path d={`M60,-40 Q130,-60 120,${-140 + Math.sin(t * 0.3) * 20}`} fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" />
    <Vol d={ell(0, -50, 80, 52)} c={c} off={14} hi={10} hx={-20} hy={-80} />
    {[-50, -20, 20, 50].map((x, i) => (
      <Vol key={i} d={cap(x, -20, x + Math.sin(t * 0.5 + i * 2) * 8, 0, 20)} c={c} off={4} />
    ))}
    <Vol d={ell(-70, -110, 50, 44)} c={c} off={12} />
    <path d="M-108,-136 L-112,-180 L-82,-148 Z M-60,-148 L-36,-180 L-34,-136 Z" fill={c} />
    <circle cx={-86} cy={-114} r={6} fill="#1A1410" />
    <circle cx={-58} cy={-114} r={6} fill="#1A1410" />
    <path d="M-80,-96 Q-72,-90 -64,-96" fill="none" stroke="#5A2A1A" strokeWidth={4} strokeLinecap="round" />
    {fish && (
      <g transform="translate(-72 -88) rotate(-10)">
        <Vol d={`${ell(-30, 10, 46, 18)} M14,10 L44,-8 L44,28 Z`} c="#8FB8D8" off={6} />
        <circle cx={-56} cy={6} r={4} fill="#1A1410" />
      </g>
    )}
  </g>
);

/** Piring berisi nasi goreng (dipegang). */
export const Plate: React.FC<{ full?: boolean }> = ({ full = true }) => (
  <g>
    <Vol d={ell(0, 0, 80, 26)} c="#F4F6FA" off={8} />
    {full && <Vol d={`M-54,-4 Q-40,-50 0,-54 Q40,-50 54,-4 Z`} c="#D9883A" off={8} hi={8} hx={-10} hy={-36} />}
    {full && <ellipse cx={10} cy={-46} rx={22} ry={12} fill="#FFF4D0" />}
    {full && <circle cx={12} cy={-46} r={8} fill="#F2B21A" />}
  </g>
);

/** Wajan. */
export const Wok: React.FC = () => (
  <g>
    <Vol d={`M-90,-10 Q0,80 90,-10 Z`} c="#3A3A44" off={10} />
    <rect x={88} y={-16} width={90} height={14} rx={7} fill="#6A4A2A" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-40 + i * 40},-30 q-12,-24 0,-48 q12,-24 0,-48`} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    ))}
  </g>
);

/** Motor ojek (roda di y=0). */
export const Motor: React.FC<{ t: number; c?: string }> = ({ t, c = "#1FA64A" }) => (
  <g>
    {[-150, 150].map((x) => (
      <g key={x}>
        <Vol d={ell(x, 0, 62, 62)} c="#22202A" off={10} />
        <circle cx={x} cy={0} r={28} fill="#8A90A4" />
        <line x1={x} y1={0} x2={x + Math.cos(t * 0.8) * 26} y2={Math.sin(t * 0.8) * 26} stroke="#22202A" strokeWidth={6} />
      </g>
    ))}
    <Vol d={`M-200,-40 Q-160,-120 -40,-120 L80,-120 Q160,-120 190,-50 L150,-30 L-150,-30 Z`} c={c} off={16} hi={12} hx={-80} hy={-100} />
    <Vol d={rr(-120, -150, 180, 40, 18)} c="#22202A" off={8} />
    <Vol d={cap(150, -110, 200, -200, 18)} c="#4A4A54" off={4} />
    <Vol d={cap(170, -200, 240, -200, 16)} c="#22202A" off={4} />
    <circle cx={214} cy={-90} r={16} fill="#FFE49A" />
  </g>
);
