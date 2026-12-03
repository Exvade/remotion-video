import React from "react";
import { Img } from "remotion";
import { brandFile } from "../../../../shared/assets";
import { ArtKey, GEMINI_ART } from "./art";

/** Jika PNG Gemini tersedia untuk `key`, tampilkan itu (tinggi = size) — selain itu null. */
const Gem: React.FC<{ k: ArtKey; size: number }> = ({ k, size }) => {
  const file = GEMINI_ART[k];
  return file ? <Img src={brandFile("danova-digital", `images/ai-ultron/gemini/${file}`)} style={{ height: size, width: "auto", display: "block" }} /> : null;
};

// ============================================================
// Ilustrasi flat 2D (tanpa outline) yang meniru foto referensi di
// public/brands/danova-digital/images/ai-ultron/:
//   Ultron (dragoncon/nycc), Iron Man (nycc/sdcc), Hulkbuster, Vision, Tony Stark (RDJ 2008).
// Semua viewBox 400x700, kaki di y=690. `glow` 0..1 menghidupkan lampu/mata.
// ============================================================

const Svg: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <svg width={size * (400 / 700)} height={size} viewBox="0 0 400 700" style={{ overflow: "visible" }}>
    {children}
  </svg>
);

const Glow: React.FC<{ id: string; c: string }> = ({ id, c }) => (
  <radialGradient id={id}>
    <stop offset="0" stopColor="#fff" />
    <stop offset="0.35" stopColor={c} />
    <stop offset="1" stopColor={c} stopOpacity={0} />
  </radialGradient>
);

// ---------------- ULTRON ----------------
export const UltronArt: React.FC<{ size?: number; glow?: number; fist?: boolean; armL?: number; armR?: number }> = ({ size = 700, glow = 1, fist = true, armL = 0, armR = 0 }) => {
  if (GEMINI_ART.ultron) return <Gem k="ultron" size={size} />;
  const S = "#B8BEC8", S2 = "#8D95A3", S3 = "#6B7385", R = "#FF2B3A";
  return (
    <Svg size={size}>
      {/* jubah merah */}
      <path d="M92 250 L40 560 Q120 600 200 590 Q280 600 360 560 L308 250Z" fill="#B3122B" />
      <path d="M200 250 L200 590 Q280 600 360 560 L308 250Z" fill="#8E0D22" />
      {/* kaki */}
      <rect x={140} y={470} width={56} height={190} rx={22} fill={S2} />
      <rect x={204} y={470} width={56} height={190} rx={22} fill={S2} />
      <rect x={130} y={640} width={74} height={46} rx={16} fill={S3} />
      <rect x={196} y={640} width={74} height={46} rx={16} fill={S3} />
      <rect x={146} y={530} width={44} height={40} rx={14} fill={S} />
      <rect x={210} y={530} width={44} height={40} rx={14} fill={S} />
      {/* perut berusuk */}
      <rect x={140} y={340} width={120} height={140} rx={20} fill={S3} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={146} y={350 + i * 21} width={108} height={12} rx={6} fill={i % 2 ? S2 : S} />
      ))}
      {/* sabuk */}
      <path d="M130 462 Q200 520 270 462 L262 440 Q200 490 138 440Z" fill={S} />
      {/* bahu + duri */}
      <path d="M78 232 Q120 196 160 236 L150 300 Q104 304 74 292Z" fill={S} />
      <path d="M322 232 Q280 196 240 236 L250 300 Q296 304 326 292Z" fill={S} />
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <path d={`M${68 - i * 3} ${262 + i * 22} l-26 6 l26 10z`} fill={S3} />
          <path d={`M${332 + i * 3} ${262 + i * 22} l26 6 l-26 10z`} fill={S3} />
        </React.Fragment>
      ))}
      {/* lengan */}
      <g transform={`rotate(${armL} 78 296)`}>
      <rect x={52} y={286} width={52} height={104} rx={22} fill={S2} />
      {fist && (
        <>
          <circle cx={78} cy={410} r={32} fill={S} />
          {[-1, 0, 1].map((i) => <circle key={i} cx={78 + i * 14} cy={430} r={7} fill={S3} />)}
        </>
      )}
      </g>
      <g transform={`rotate(${-armR} 322 296)`}>
      <rect x={296} y={286} width={52} height={104} rx={22} fill={S2} />
      {fist && (
        <>
          <circle cx={322} cy={410} r={32} fill={S} />
          {[-1, 0, 1].map((i) => <circle key={i} cx={322 + i * 14} cy={430} r={7} fill={S3} />)}
        </>
      )}
      </g>
      {/* dada */}
      <path d="M118 248 Q200 224 282 248 L270 346 Q200 362 130 346Z" fill={S} />
      <path d="M200 240 V350" stroke={S3} strokeWidth={5} />
      <path d="M134 280 L186 292 L186 306 L134 298Z" fill={R} opacity={0.35 + 0.65 * glow} />
      <path d="M266 280 L214 292 L214 306 L266 298Z" fill={R} opacity={0.35 + 0.65 * glow} />
      {/* leher + kerah */}
      <rect x={176} y={214} width={48} height={40} fill={S3} />
      <path d="M150 232 Q200 212 250 232 L236 250 Q200 236 164 250Z" fill={S2} />
      {/* antena melengkung */}
      <path d="M118 120 Q96 60 128 30 Q112 80 140 126Z" fill={S2} />
      <path d="M282 120 Q304 60 272 30 Q288 80 260 126Z" fill={S2} />
      {/* helm */}
      <path d="M200 20 Q262 20 272 96 L266 150 Q262 206 200 218 Q138 206 134 150 L128 96 Q138 20 200 20Z" fill={S} />
      <path d="M200 20 Q214 20 218 34 L218 130 L182 130 L182 34 Q186 20 200 20Z" fill={S2} />
      <circle cx={200} cy={44} r={7} fill={S3} />
      {/* mata */}
      <path d="M142 112 L184 130 L180 150 L142 138Z" fill="#150608" />
      <path d="M258 112 L216 130 L220 150 L258 138Z" fill="#150608" />
      <path d="M148 120 L178 132 L176 142 L148 132Z" fill={R} opacity={0.45 + 0.55 * glow} />
      <path d="M252 120 L222 132 L224 142 L252 132Z" fill={R} opacity={0.45 + 0.55 * glow} />
      {/* rongga mulut merah */}
      <path d="M160 160 Q200 150 240 160 L232 196 Q200 208 168 196Z" fill="#2A0A10" />
      <path d="M172 178 H228" stroke={R} strokeWidth={8} strokeLinecap="round" strokeDasharray="10 6" opacity={0.4 + 0.6 * glow} />
    </Svg>
  );
};

// ---------------- IRON MAN ----------------
export const IronManArt: React.FC<{ size?: number; glow?: number; palm?: boolean; gold?: string; red?: string; wave?: number }> = ({
  size = 700, glow = 1, palm = true, wave = 0, gold = "#F2B632", red = "#C4202E",
}) => {
  if (GEMINI_ART.ironman) return <Gem k="ironman" size={size} />;
  const D = "#8E1620";
  return (
    <Svg size={size}>
      <defs><Glow id="irA" c="#9FE8FF" /></defs>
      {/* kaki */}
      <rect x={138} y={440} width={58} height={200} rx={24} fill={red} />
      <rect x={204} y={440} width={58} height={200} rx={24} fill={red} />
      <rect x={140} y={470} width={54} height={60} rx={20} fill={gold} />
      <rect x={206} y={470} width={54} height={60} rx={20} fill={gold} />
      <path d="M120 690 L120 628 Q165 612 196 628 L196 690Z" fill={gold} />
      <path d="M280 690 L280 628 Q235 612 204 628 L204 690Z" fill={gold} />
      {/* pinggang */}
      <rect x={140} y={384} width={120} height={70} rx={20} fill={D} />
      {/* lengan kiri (viewer) turun, lengan kanan angkat telapak */}
      <rect x={56} y={262} width={52} height={150} rx={24} fill={red} />
      <rect x={58} y={330} width={48} height={60} rx={18} fill={gold} />
      <circle cx={82} cy={432} r={28} fill={gold} />
      {palm ? (
        <g transform={`rotate(${wave} 300 262)`}>
          <rect x={290} y={230} width={118} height={48} rx={22} fill={red} transform="rotate(-38 296 262)" />
          <circle cx={366} cy={150} r={40} fill={gold} />
          <circle cx={366} cy={150} r={22} fill="url(#irA)" opacity={0.5 + 0.5 * glow} />
        </g>
      ) : (
        <>
          <rect x={292} y={262} width={52} height={150} rx={24} fill={red} />
          <circle cx={318} cy={432} r={28} fill={gold} />
        </>
      )}
      {/* torso */}
      <path d="M106 238 Q200 214 294 238 L276 396 Q200 416 124 396Z" fill={red} />
      <path d="M142 338 Q200 322 258 338 L248 392 Q200 404 152 392Z" fill={gold} />
      {/* bahu */}
      <ellipse cx={104} cy={252} rx={38} ry={30} fill={gold} />
      <ellipse cx={296} cy={252} rx={38} ry={30} fill={gold} />
      {/* arc reactor */}
      <circle cx={200} cy={292} r={46} fill="url(#irA)" opacity={0.35 + 0.55 * glow} />
      <circle cx={200} cy={292} r={24} fill="#EFFFFF" />
      <circle cx={200} cy={292} r={24} fill="none" stroke="#7FD6F2" strokeWidth={5} />
      {/* helm */}
      <rect x={180} y={206} width={40} height={34} fill={D} />
      <path d="M200 56 Q262 56 268 124 Q268 190 238 222 Q200 238 162 222 Q132 190 132 124 Q138 56 200 56Z" fill={red} />
      <path d="M156 98 Q200 84 244 98 L252 164 Q246 204 226 222 Q200 232 174 222 Q154 204 148 164Z" fill={gold} />
      <path d="M160 130 L192 136 L190 150 L160 144Z" fill="#EAFBFF" opacity={0.6 + 0.4 * glow} />
      <path d="M240 130 L208 136 L210 150 L240 144Z" fill="#EAFBFF" opacity={0.6 + 0.4 * glow} />
      <path d="M200 156 V204 M182 190 H218" stroke="#B07A12" strokeWidth={4} strokeLinecap="round" />
    </Svg>
  );
};

// ---------------- HULKBUSTER ----------------
export const HulkbusterArt: React.FC<{ size?: number; glow?: number }> = ({ size = 700, glow = 1 }) => {
  if (GEMINI_ART.hulkbuster) return <Gem k="hulkbuster" size={size} />;
  const R = "#B3202C", R2 = "#8A1620", G = "#D9A93A";
  return (
    <Svg size={size}>
      <defs><Glow id="hbA" c="#FFF1B8" /></defs>
      {/* kaki tebal */}
      <rect x={104} y={420} width={86} height={230} rx={30} fill={R} />
      <rect x={210} y={420} width={86} height={230} rx={30} fill={R} />
      <path d="M92 690 L92 630 Q150 610 192 630 L192 690Z" fill={R2} />
      <path d="M308 690 L308 630 Q250 610 208 630 L208 690Z" fill={R2} />
      <rect x={96} y={476} width={98} height={46} rx={14} fill={G} />
      <rect x={206} y={476} width={98} height={46} rx={14} fill={G} />
      {[[150, 560, 26], [250, 548, 22], [150, 604, 12]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * 1.7} fill="url(#hbA)" opacity={0.3 + 0.7 * glow} />
      ))}
      {/* lengan raksasa */}
      <rect x={6} y={240} width={96} height={190} rx={36} fill={R} />
      <rect x={298} y={240} width={96} height={190} rx={36} fill={R} />
      <rect x={10} y={300} width={88} height={34} rx={12} fill={G} />
      <rect x={302} y={300} width={88} height={34} rx={12} fill={G} />
      <circle cx={52} cy={450} r={40} fill={R2} />
      <circle cx={348} cy={450} r={40} fill={R2} />
      {/* torso */}
      <path d="M86 218 Q200 186 314 218 L300 410 Q200 440 100 410Z" fill={R} />
      <rect x={120} y={380} width={160} height={36} rx={12} fill={G} />
      {/* bahu */}
      <path d="M36 224 Q86 176 148 214 L140 280 Q80 296 30 270Z" fill={R2} />
      <path d="M364 224 Q314 176 252 214 L260 280 Q320 296 370 270Z" fill={R2} />
      <rect x={52} y={226} width={30} height={20} rx={6} fill={G} />
      <rect x={318} y={226} width={30} height={20} rx={6} fill={G} />
      {/* reaktor besar */}
      <circle cx={200} cy={308} r={58} fill="url(#hbA)" opacity={0.3 + 0.6 * glow} />
      <circle cx={200} cy={308} r={28} fill="#FFFDF0" />
      {/* helm kecil di tengah bahu */}
      <path d="M200 52 Q262 52 270 112 Q270 168 244 190 Q200 202 156 190 Q130 168 130 112 Q138 52 200 52Z" fill={G} />
      <path d="M154 96 L190 104 L188 118 L154 110Z" fill="#CFF3FF" opacity={0.6 + 0.4 * glow} />
      <path d="M246 96 L210 104 L212 118 L246 110Z" fill="#CFF3FF" opacity={0.6 + 0.4 * glow} />
      <path d="M200 126 V176" stroke="#8A6414" strokeWidth={5} />
    </Svg>
  );
};

// ---------------- VISION ----------------
export const VisionArt: React.FC<{ size?: number; glow?: number; armL?: number; armR?: number }> = ({ size = 700, armL = 0, armR = 0 }) => {
  if (GEMINI_ART.vision) return <Gem k="vision" size={size} />;
  const SK = "#E0305B", SUIT = "#2B8C9C", SUIT2 = "#B8244F", GOLD = "#F0C65A", BOOT = "#A3224A";
  return (
    <Svg size={size}>
      {/* jubah krem */}
      <path d="M96 244 L42 640 Q120 670 200 660 Q280 670 358 640 L304 244Z" fill="#F4E3A8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${86 - i * 6} ${300 + i * 60} L${70 + i * 2} ${330 + i * 60}`} stroke={GOLD} strokeWidth={5} opacity={0.8} />
      ))}
      <path d="M96 244 L60 640" stroke={SUIT2} strokeWidth={14} />
      <path d="M304 244 L340 640" stroke={SUIT2} strokeWidth={14} />
      {/* kaki + sepatu */}
      <rect x={146} y={440} width={50} height={210} rx={22} fill={SUIT} />
      <rect x={204} y={440} width={50} height={210} rx={22} fill={SUIT} />
      <rect x={138} y={620} width={64} height={68} rx={20} fill={BOOT} />
      <rect x={198} y={620} width={64} height={68} rx={20} fill={BOOT} />
      {/* sabuk */}
      <rect x={140} y={396} width={120} height={28} rx={10} fill={GOLD} />
      {/* lengan + pelindung tangan tembaga */}
      <g transform={`rotate(${armL} 86 270)`}><rect x={64} y={262} width={44} height={150} rx={20} fill={SUIT} /><rect x={58} y={360} width={56} height={62} rx={16} fill="#E4784A" /><circle cx={84} cy={444} r={24} fill={SK} /></g>
      <g transform={`rotate(${-armR} 314 270)`}><rect x={292} y={262} width={44} height={150} rx={20} fill={SUIT} /><rect x={286} y={360} width={56} height={62} rx={16} fill="#E4784A" /><circle cx={316} cy={444} r={24} fill={SK} /></g>
      {/* torso */}
      <path d="M104 240 Q200 218 296 240 L274 408 Q200 424 126 408Z" fill={SUIT} />
      <path d="M104 240 L150 250 L134 330 L104 300Z" fill={SUIT2} opacity={0.8} />
      <path d="M296 240 L250 250 L266 330 L296 300Z" fill={SUIT2} opacity={0.8} />
      {/* kerah emas V */}
      <path d="M96 232 Q150 206 200 244 Q250 206 304 232 L270 262 L200 318 L130 262Z" fill={GOLD} />
      <path d="M200 262 L172 280 L200 330 L228 280Z" fill={SUIT2} />
      {/* leher + wajah merah (lingkaran) */}
      <rect x={182} y={196} width={36} height={40} fill={SK} />
      <circle cx={200} cy={124} r={78} fill={SK} />
      <path d="M126 112 Q124 52 200 46 Q276 52 274 112 Q268 82 200 80 Q132 82 126 112Z" fill="#9CA3B0" />
      <path d="M192 54 L200 74 L208 54Z" fill={GOLD} />
      <circle cx={174} cy={128} r={6} fill="#1A1020" />
      <circle cx={226} cy={128} r={6} fill="#1A1020" />
      <path d="M180 164 Q200 172 220 164" stroke="#8E1A3C" strokeWidth={5} fill="none" strokeLinecap="round" />
    </Svg>
  );
};

// ---------------- TONY STARK (blazer kotak-kotak, janggut, dasi hitam) ----------------
export const TonyArt: React.FC<{ size?: number; smile?: boolean; armR?: number; armL?: number; talk?: number }> = ({ size = 700, smile = true, armR = 0, armL = 0, talk = 0 }) => {
  if (GEMINI_ART.tony) return <Gem k="tony" size={size} />;
  const J = "#A9A79A", J2 = "#8C8A7E", HAIR = "#3A2A22";
  return (
    <Svg size={size}>
      {/* kaki celana gelap */}
      <rect x={150} y={470} width={48} height={200} rx={18} fill="#1E2030" />
      <rect x={202} y={470} width={48} height={200} rx={18} fill="#1E2030" />
      <rect x={142} y={656} width={62} height={30} rx={12} fill="#0E0F18" />
      <rect x={196} y={656} width={62} height={30} rx={12} fill="#0E0F18" />
      {/* lengan blazer */}
      <g transform={`rotate(${armL} 90 270)`}><rect x={60} y={252} width={58} height={190} rx={26} fill={J} /><circle cx={90} cy={456} r={24} fill="#E8B98F" /></g>
      <g transform={`rotate(${-armR} 310 270)`}><rect x={282} y={252} width={58} height={190} rx={26} fill={J} /><circle cx={310} cy={456} r={24} fill="#E8B98F" /></g>
      {/* badan blazer */}
      <path d="M104 236 Q200 212 296 236 L292 500 Q200 520 108 500Z" fill={J} />
      {/* pola kotak halus */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${120 + i * 26} 250 V500`} stroke={J2} strokeWidth={2} opacity={0.6} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M110 ${262 + i * 28} H290`} stroke={J2} strokeWidth={2} opacity={0.6} />
      ))}
      {/* kemeja + dasi */}
      <path d="M170 236 L230 236 L214 330 L200 350 L186 330Z" fill="#F1EEF8" />
      <path d="M192 248 L208 248 L214 270 L206 440 L200 448 L194 440 L186 270Z" fill="#14141C" />
      {/* kerah lapel */}
      <path d="M150 232 L186 250 L160 360 L130 270Z" fill={J2} />
      <path d="M250 232 L214 250 L240 360 L270 270Z" fill={J2} />
      {/* kancing + saku */}
      <circle cx={170} cy={410} r={6} fill="#4A4A52" />
      <circle cx={170} cy={466} r={6} fill="#4A4A52" />
      <rect x={118} y={430} width={34} height={12} rx={4} fill="#101018" transform="rotate(-8 118 430)" />
      {/* leher + kepala bulat */}
      <rect x={182} y={200} width={36} height={44} fill="#E0AC82" />
      <circle cx={200} cy={130} r={76} fill="#EBB98E" />
      {/* rambut pendek */}
      <path d="M126 116 Q122 52 200 50 Q278 52 274 116 Q262 82 200 80 Q138 82 126 116Z" fill={HAIR} />
      {/* janggut */}
      <path d="M132 134 Q134 210 200 214 Q266 210 268 134 Q250 170 200 170 Q150 170 132 134Z" fill="#6A4A38" />
      <circle cx={172} cy={118} r={6} fill="#2A1A14" />
      <circle cx={228} cy={118} r={6} fill="#2A1A14" />
      <path d="M170 146 H230" stroke="#4A2E22" strokeWidth={3} opacity={0.4} />
      {smile ? (
        <path d={`M172 158 Q200 ${176 + talk * 18} 228 158 Q200 170 172 158Z`} fill="#fff" />
      ) : (
        <path d="M178 162 Q200 168 222 162" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </Svg>
  );
};

/** Napas + goyang halus supaya figur statis terasa hidup. */
export const Alive: React.FC<{ children: React.ReactNode; f: number; amp?: number; speed?: number; sway?: number; origin?: string }> = ({ children, f, amp = 6, speed = 18, sway = 1.2, origin = "50% 100%" }) => (
  <div style={{ transform: `translateY(${Math.sin(f / speed) * amp}px) rotate(${Math.sin(f / (speed * 1.7)) * sway}deg) scale(${1 + Math.sin(f / speed) * 0.006})`, transformOrigin: origin }}>{children}</div>
);
