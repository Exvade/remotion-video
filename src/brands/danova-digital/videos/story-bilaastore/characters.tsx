// ============================================================
// Karakter
//   <Bila>        — perempuan berhijab, flat 2D. Proporsi: hijab membungkus kepala (sedikit lebih
//                   lebar dari wajah), menjuntai menutup dada, lebih sempit dari bahu.
//                   Pose "phone": HP dipegang dua tangan, LAYAR MENGHADAP BILA — penonton melihat
//                   casing & kamera belakang. Isi layar ditampilkan lewat shot POV / over-shoulder.
//   <DanovaHero>  — Danova sebagai superhero: kepala = lingkaran logo D yang bercahaya (tanpa wajah),
//                   kostum biru, jubah berkibar.
//   <DanovaBadge> — emblem D kecil (subtitle, stepper).
// ============================================================

import React from "react";
import { useCurrentFrame } from "remotion";
import { H, T } from "./theme";

export type Mood = "neutral" | "smile" | "happy" | "tired" | "sad" | "surprised";
export type Pose = "idle" | "phone" | "wave" | "cheer" | "think";
export type Gaze = "front" | "down" | "up" | "side";

const VBW = 600;
const VBH = 800;

const Sleeve: React.FC<{ d: string; hand: [number, number] }> = ({ d, hand }) => (
  <g>
    <path d={d} stroke={T.dress} strokeWidth={36} strokeLinecap="round" fill="none" />
    <circle cx={hand[0]} cy={hand[1]} r={19} fill={T.skin} />
  </g>
);

/** Bagian belakang HP (yang terlihat penonton saat Bila menatap layarnya). */
const PhoneBack: React.FC = () => (
  <g transform="rotate(-4 300 600)">
    <rect x={244} y={494} width={112} height={210} rx={22} fill="#1A1F2E" />
    <rect x={244} y={494} width={112} height={210} rx={22} fill="url(#phoneSheen)" />
    {/* modul kamera belakang */}
    <rect x={254} y={506} width={46} height={52} rx={13} fill="#2A3044" />
    <circle cx={268} cy={521} r={8} fill="#0B0E16" stroke="#3B4560" strokeWidth={2.5} />
    <circle cx={268} cy={543} r={8} fill="#0B0E16" stroke="#3B4560" strokeWidth={2.5} />
    <circle cx={288} cy={532} r={4} fill="#E9E2C8" opacity={0.8} />
  </g>
);

export const Bila: React.FC<{
  size?: number;
  mood?: Mood;
  pose?: Pose;
  gaze?: Gaze;
  talk?: number; // 0..1 bukaan mulut
  tilt?: number; // kemiringan kepala (deg)
  screenLight?: number; // 0..1 cahaya layar HP di wajah
  blinkOffset?: number;
  style?: React.CSSProperties;
}> = ({ size = 600, mood = "neutral", pose = "idle", gaze, talk = 0, tilt = 0, screenLight, blinkOffset = 0, style }) => {
  const frame = useCurrentFrame();
  const g: Gaze = gaze ?? (pose === "phone" ? "down" : "front");
  const light = screenLight ?? (pose === "phone" ? 0.6 : 0);
  const cyc = (frame + blinkOffset) % 112;
  const blink = cyc < 5 ? Math.abs(cyc - 2.5) / 2.5 : 1;
  const breathe = Math.sin(frame / 24) * 3;
  const bob = talk > 0.05 ? Math.sin(frame / 3.1) * 1.4 : 0;
  const lid = mood === "tired" ? 0.5 : mood === "surprised" ? 1.12 : g === "down" ? 0.72 : 1;
  const eyeY = Math.max(0.08, blink * lid);
  const gx = g === "side" ? 6 : 0;
  const gy = g === "down" ? 5 : g === "up" ? -5 : 0;
  const wave = Math.sin(frame / 4.2) * 20;
  const brow: Record<Mood, [number, number]> = {
    neutral: [0, 0],
    smile: [-2, 0],
    happy: [-6, 0],
    tired: [3, -9],
    sad: [2, -13],
    surprised: [-12, 0],
  };
  const [bdy, brot] = brow[mood];

  const mouth = () => {
    if (talk > 0.06) {
      const ry = 4 + talk * 11;
      return (
        <g>
          <ellipse cx={300} cy={388} rx={14 + talk * 2} ry={ry} fill="#6E2335" />
          <ellipse cx={300} cy={388 + ry * 0.45} rx={8} ry={ry * 0.38} fill="#E07A8C" />
        </g>
      );
    }
    switch (mood) {
      case "happy":
        return <path d="M276 380 Q300 410 324 380 Q300 390 276 380 Z" fill="#6E2335" />;
      case "smile":
        return <path d="M282 382 Q300 398 318 382" stroke={T.lip} strokeWidth={6} strokeLinecap="round" fill="none" />;
      case "tired":
        return <path d="M288 392 Q300 389 312 391" stroke={T.lip} strokeWidth={5.5} strokeLinecap="round" fill="none" />;
      case "sad":
        return <path d="M284 396 Q300 382 316 396" stroke={T.lip} strokeWidth={6} strokeLinecap="round" fill="none" />;
      case "surprised":
        return <ellipse cx={300} cy={392} rx={10} ry={13} fill="#6E2335" />;
      default:
        return <path d="M287 387 Q300 393 313 387" stroke={T.lip} strokeWidth={5.5} strokeLinecap="round" fill="none" />;
    }
  };

  const back = () => {
    if (pose === "cheer")
      return (
        <>
          <Sleeve d={`M224 676 Q160 570 ${160 + wave * 0.2} 430`} hand={[160 + wave * 0.2, 420]} />
          <Sleeve d={`M376 676 Q440 570 ${440 - wave * 0.2} 430`} hand={[440 - wave * 0.2, 420]} />
        </>
      );
    if (pose === "wave") return <Sleeve d={`M376 676 Q460 590 ${450 + wave} 440`} hand={[450 + wave, 430]} />;
    return null;
  };
  const front = () => {
    if (pose === "phone")
      return (
        <>
          <PhoneBack />
          <Sleeve d="M216 800 Q218 726 256 690" hand={[254, 688]} />
          <Sleeve d="M384 800 Q382 726 344 690" hand={[346, 688]} />
          {/* jari yang membungkus sisi HP */}
          <ellipse cx={250} cy={632} rx={11} ry={20} fill={T.skin} />
          <ellipse cx={350} cy={622} rx={11} ry={20} fill={T.skin} />
        </>
      );
    if (pose === "think") return <Sleeve d="M404 800 Q456 610 356 470" hand={[354, 466]} />;
    return null;
  };

  return (
    <div style={{ width: size, height: (size * VBH) / VBW, ...style }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${VBW} ${VBH}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="phoneSheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.16} />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="screenGlow" cx="50%" cy="100%" r="80%">
            <stop offset="0%" stopColor="#9CC4FF" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#9CC4FF" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`translate(0 ${breathe * 0.5})`}>
          {/* badan */}
          <path d="M190 800 C192 660 214 560 300 556 C386 560 408 660 410 800 Z" fill={T.dress} />
          <path d="M300 600 C350 602 388 630 402 690 C378 662 346 640 300 640 Z" fill={T.dressDeep} opacity={0.6} />
          {back()}
          <g transform={`translate(0 ${breathe * 0.3 + bob}) rotate(${tilt} 300 320)`}>
            {/* hijab: membungkus kepala, menjuntai menutup dada */}
            <path
              d="M300 178 C368 178 402 230 402 306 C402 358 396 394 388 420 C400 462 406 510 408 562 C376 586 340 598 300 598 C260 598 224 586 192 562 C194 510 200 462 212 420 C204 394 198 358 198 306 C198 230 232 178 300 178 Z"
              fill={T.hijab}
            />
            <path d="M216 436 C238 504 266 550 300 566 C260 570 224 560 196 546 C200 506 206 470 216 436 Z" fill={T.hijabDeep} opacity={0.35} />
            <path d="M384 436 C364 500 340 546 312 564 C344 566 378 558 404 546 C400 506 394 470 384 436 Z" fill={T.hijabDeep} opacity={0.2} />
            <path d="M238 210 C256 188 278 182 300 182" stroke={T.hijabLight} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
            {/* bingkai wajah (ciput) */}
            <ellipse cx={300} cy={316} rx={80} ry={108} fill={T.hijabDeep} />
            {/* wajah */}
            <ellipse cx={300} cy={322} rx={71} ry={99} fill={T.skin} />
            <path d="M246 386 C258 412 278 420 300 420 C322 420 342 412 354 386 C342 404 322 411 300 411 C278 411 258 404 246 386 Z" fill={T.skinShade} opacity={0.5} />
            {/* hijab di dahi */}
            <path d="M226 316 C226 250 258 218 300 218 C342 218 374 250 374 316 C354 276 332 262 300 262 C268 262 246 276 226 316 Z" fill={T.hijab} />
            <path d="M234 302 C254 272 272 262 300 262 C328 262 346 272 366 302" stroke={T.hijabDeep} strokeWidth={3} fill="none" opacity={0.45} />
            {/* bros */}
            <circle cx={340} cy={444} r={8} fill={T.amber} />
            <circle cx={340} cy={444} r={3.5} fill="#FFE3A3" />
            {/* pipi */}
            <circle cx={254} cy={364} r={11} fill="#F09A9A" opacity={mood === "tired" ? 0.12 : 0.32} />
            <circle cx={346} cy={364} r={11} fill="#F09A9A" opacity={mood === "tired" ? 0.12 : 0.32} />
            {/* alis */}
            <rect x={250} y={286 + bdy} width={36} height={6.5} rx={3.2} fill={T.eye} transform={`rotate(${-brot} 268 ${289 + bdy})`} />
            <rect x={314} y={286 + bdy} width={36} height={6.5} rx={3.2} fill={T.eye} transform={`rotate(${brot} 332 ${289 + bdy})`} />
            {/* mata */}
            {mood === "happy" && talk < 0.06 ? (
              <>
                <path d="M256 326 Q268 313 280 326" stroke={T.eye} strokeWidth={6.5} strokeLinecap="round" fill="none" />
                <path d="M320 326 Q332 313 344 326" stroke={T.eye} strokeWidth={6.5} strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                {[268, 332].map((x) => (
                  <g key={x}>
                    <ellipse cx={x + gx} cy={322 + gy} rx={9} ry={12 * eyeY} fill={T.eye} />
                    {eyeY > 0.5 && <circle cx={x + gx + 3.5} cy={317 + gy} r={3.2} fill={T.white} />}
                    {/* bulu mata */}
                    <path d={x < 300 ? `M${x - 10} ${316 - 2} l-7 -5` : `M${x + 10} ${316 - 2} l7 -5`} stroke={T.eye} strokeWidth={3.5} strokeLinecap="round" />
                  </g>
                ))}
              </>
            )}
            {mood === "tired" && (
              <>
                <path d="M254 340 Q265 346 276 340" stroke="#C48B78" strokeWidth={3} fill="none" strokeLinecap="round" />
                <path d="M324 340 Q335 346 346 340" stroke="#C48B78" strokeWidth={3} fill="none" strokeLinecap="round" />
              </>
            )}
            <path d="M298 344 Q305 358 294 362" stroke={T.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
            {mouth()}
            {/* cahaya layar HP di wajah */}
            {light > 0 && <ellipse cx={300} cy={392} rx={74} ry={48} fill="url(#screenGlow)" opacity={light * 0.45} />}
          </g>
          {front()}
        </g>
      </svg>
    </div>
  );
};

/** Avatar bulat Bila (kepala), untuk chat / kartu. */
export const BilaAvatar: React.FC<{ size?: number; mood?: Mood; talk?: number; bg?: string }> = ({ size = 120, mood = "smile", talk = 0, bg = T.sand }) => (
  <div style={{ width: size, height: size, borderRadius: 999, background: bg, overflow: "hidden", position: "relative", flexShrink: 0 }}>
    <Bila size={size * 2} mood={mood} talk={talk} style={{ position: "absolute", left: -size * 0.5, top: -size * 0.32 }} />
  </div>
);

// ============================================================
// Danova — superhero
// ============================================================
export type HeroPose = "hips" | "point" | "land";

export const DanovaHero: React.FC<{
  size?: number; // lebar (px); tinggi = 2.05x
  pose?: HeroPose;
  talk?: number;
  power?: number; // 0..1 intensitas cahaya (kepala D, garis energi, rim light)
  id?: string;
  style?: React.CSSProperties;
}> = ({ size = 400, pose = "hips", talk = 0, power = 1, id = "h", style }) => {
  const frame = useCurrentFrame();
  const w1 = Math.sin(frame / 9) * 16;
  const w2 = Math.sin(frame / 9 + 1.2) * 26;
  const w3 = Math.sin(frame / 9 + 2.2) * 34;
  const w4 = Math.sin(frame / 7 + 0.5) * 14;
  const glow = power * (0.75 + talk * 0.25 + Math.sin(frame / 6) * 0.05);
  const land = pose === "land";
  const crouch = land ? 30 : 0;
  const breathe = land ? 0 : Math.sin(frame / 22) * 2;
  const g = (n: string) => `${id}-${n}`;
  const suit = `url(#${g("suit")})`;
  const limb = `url(#${g("limb")})`;
  // lengan: bahu -> siku -> kepalan
  const arm = (pts: [number, number, number, number, number, number], key: string) => {
    const [sx, sy, ex, ey, hx, hy] = pts;
    return (
      <g key={key}>
        <path d={`M${sx} ${sy} L${ex} ${ey}`} stroke={limb} strokeWidth={44} strokeLinecap="round" />
        <path d={`M${ex} ${ey} L${hx} ${hy}`} stroke={T.navy3} strokeWidth={40} strokeLinecap="round" />
        {/* sarung tangan bercahaya */}
        <path d={`M${ex + (hx - ex) * 0.45} ${ey + (hy - ey) * 0.45} L${hx} ${hy}`} stroke={T.blue} strokeWidth={42} strokeLinecap="round" />
        <path d={`M${ex + (hx - ex) * 0.5} ${ey + (hy - ey) * 0.5} L${ex + (hx - ex) * 0.85} ${ey + (hy - ey) * 0.85}`} stroke={T.electric} strokeWidth={5} strokeLinecap="round" opacity={0.9 * glow} />
        <circle cx={hx} cy={hy} r={25} fill={T.navy} />
        <circle cx={ex} cy={ey} r={20} fill={T.blueLight} />
      </g>
    );
  };
  return (
    <div style={{ position: "relative", width: size, height: size * 2.05, ...style }}>
      {/* aura */}
      <div style={{ position: "absolute", left: "-40%", right: "-40%", top: "-8%", bottom: "8%", borderRadius: 999, background: `radial-gradient(ellipse at 50% 34%, rgba(56,214,255,${0.32 * glow}) 0%, rgba(37,99,255,${0.16 * glow}) 34%, rgba(37,99,255,0) 66%)` }} />
      <svg width="100%" height="100%" viewBox="0 0 400 820" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <linearGradient id={g("suit")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7FA8FF" />
            <stop offset="40%" stopColor={T.blue} />
            <stop offset="100%" stopColor="#12307A" />
          </linearGradient>
          <linearGradient id={g("limb")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={T.blueLight} />
            <stop offset="100%" stopColor="#1C46B8" />
          </linearGradient>
          <linearGradient id={g("leg")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#123A9A" />
            <stop offset="100%" stopColor="#0B1F5C" />
          </linearGradient>
          <linearGradient id={g("cape")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B3C9E" />
            <stop offset="100%" stopColor="#081436" />
          </linearGradient>
          <linearGradient id={g("boot")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={T.blue} />
            <stop offset="100%" stopColor={T.electric} />
          </linearGradient>
          <filter id={g("glow")} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation={6 * glow} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g transform={`translate(0 ${crouch + breathe})`}>
          {/* jubah: lebar, berkibar ke dua sisi */}
          <path
            d={`M112 196 C${54 + w1} 360 ${16 + w2} 560 ${-22 + w3} 784 Q${96 + w4} 806 200 790 Q${304 - w4} 806 ${422 - w3 * 0.7} 784 C${384 - w2} 560 ${346 - w1} 360 288 196 Z`}
            fill={`url(#${g("cape")})`}
          />
          <path d={`M112 196 C${54 + w1} 360 ${16 + w2} 560 ${-22 + w3} 784 L${18 + w3} 784 C${56 + w2} 560 ${88 + w1} 380 138 210 Z`} fill={T.blueLight} opacity={0.22} />
          <path d={`M288 196 C${346 - w1} 360 ${384 - w2} 560 ${422 - w3 * 0.7} 784`} stroke={T.electric} strokeWidth={3} fill="none" opacity={0.45 * glow} />
          {/* kaki: kuda-kuda terbuka */}
          <path d="M150 426 L200 426 L188 560 C184 600 176 660 170 740 L118 740 C122 660 128 600 136 560 Z" fill={`url(#${g("leg")})`} />
          <path d="M250 426 L200 426 L212 560 C216 600 224 660 230 740 L282 740 C278 660 272 600 264 560 Z" fill={`url(#${g("leg")})`} />
          <path d="M156 440 L186 440 L178 548" stroke={T.blueLight} strokeWidth={4} fill="none" opacity={0.5} />
          {/* lutut */}
          <ellipse cx={160} cy={570} rx={24} ry={18} fill={T.blueLight} />
          <ellipse cx={240} cy={570} rx={24} ry={18} fill={T.blueLight} />
          {/* sepatu */}
          <path d="M126 640 L176 640 L172 742 L104 742 Q104 724 120 720 Z" fill={`url(#${g("boot")})`} />
          <path d="M274 640 L224 640 L228 742 L296 742 Q296 724 280 720 Z" fill={`url(#${g("boot")})`} />
          <path d="M126 650 L176 650" stroke={T.white} strokeWidth={4} opacity={0.6 * glow} />
          <path d="M224 650 L274 650" stroke={T.white} strokeWidth={4} opacity={0.6 * glow} />
          {/* badan: V-taper */}
          <path d="M94 200 C104 176 146 162 200 162 C254 162 296 176 306 200 L278 322 C268 362 256 398 252 432 L148 432 C144 398 132 362 122 322 Z" fill={suit} />
          {/* armor dada */}
          <path d="M126 214 C150 200 178 200 196 210 L194 286 C172 296 146 292 132 280 Z" fill="#8DB3FF" opacity={0.45} />
          <path d="M274 214 C250 200 222 200 204 210 L206 286 C228 296 254 292 268 280 Z" fill="#8DB3FF" opacity={0.3} />
          <path d="M200 208 L200 300 L176 330 M200 300 L224 330" stroke={T.electric} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9 * glow} filter={`url(#${g("glow")})`} />
          <path d="M168 346 L232 346 M172 376 L228 376 M176 404 L224 404" stroke="#0E2A78" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
          {/* tepi badan tersapu cahaya */}
          <path d="M94 200 C104 176 146 162 200 162 C254 162 296 176 306 200" stroke={T.electric} strokeWidth={4} fill="none" opacity={0.8 * glow} />
          <path d="M122 322 C132 362 144 398 148 432" stroke={T.electric} strokeWidth={3} fill="none" opacity={0.6 * glow} />
          {/* sabuk */}
          <path d="M144 418 L256 418 L254 446 L146 446 Z" fill={T.navy} />
          <rect x={184} y={420} width={32} height={24} rx={6} fill={T.electric} filter={`url(#${g("glow")})`} opacity={0.9} />
          {/* lengan */}
          {pose === "point"
            ? [arm([98, 214, 30, 300, 126, 398], "l"), arm([302, 214, 356, 140, 384, 66], "r")]
            : [arm([98, 214, 30, 300, 126, 398], "l"), arm([302, 214, 370, 300, 274, 398], "r")]}
          {/* pelindung bahu */}
          {[100, 300].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={206} rx={44} ry={34} fill={T.blueLight} />
              <path d={x < 200 ? "M60 210 Q100 168 142 196" : "M340 210 Q300 168 258 196"} stroke={T.white} strokeWidth={5} fill="none" opacity={0.55} />
            </g>
          ))}
          {/* leher + kerah */}
          <rect x={180} y={138} width={40} height={34} rx={10} fill="#12307A" />
          <path d="M150 170 Q200 196 250 170 L240 158 Q200 178 160 158 Z" fill={T.navy3} />
          {/* kepala = lingkaran logo D, sumber cahaya */}
          <circle cx={200} cy={96} r={72 + talk * 10} fill={T.electric} opacity={0.2 + talk * 0.3} />
          <g filter={`url(#${g("glow")})`}>
            <circle cx={200} cy={96} r={58} fill={T.white} stroke={T.electric} strokeWidth={6} />
            <text x={200} y={122} textAnchor="middle" fontFamily={H} fontWeight={800} fontSize={74} fill={T.blue}>
              D
            </text>
          </g>
          {talk > 0.05 && <circle cx={200} cy={96} r={66 + talk * 22} fill="none" stroke={T.electric} strokeWidth={3} opacity={talk * 0.8} />}
        </g>
      </svg>
    </div>
  );
};

/** Emblem D kecil. */
export const DanovaBadge: React.FC<{ size?: number; talk?: number; style?: React.CSSProperties }> = ({ size = 60, talk = 0, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 999,
      background: T.white,
      border: `${Math.max(2, size * 0.06)}px solid ${T.electric}`,
      boxShadow: `0 0 ${size * (0.2 + talk * 0.4)}px rgba(56,214,255,${0.5 + talk * 0.4})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: H,
      fontWeight: 800,
      fontSize: size * 0.56,
      color: T.blue,
      flexShrink: 0,
      transform: `scale(${1 + talk * 0.06})`,
      ...style,
    }}
  >
    D
  </div>
);
