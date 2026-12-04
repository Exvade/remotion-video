// ============================================================
// "Restoran Pak Joko" — SET (1080x1920, koordinat kamera). Flat 2D rounded, siang hari.
// ============================================================

import React from "react";
import { FONTS } from "../../fonts";
import { Lamp, Skyline, Svg, Vol, cap, ell, mix, rr } from "../ai-ultron/art";
import { Batik, Cat, Goat, Joko, Motor, Parrot, Person, Plate, Wok } from "./cast";

const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#FFFFFF" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vol d={`${ell(0, 0, 110, 46)} ${ell(-70, 14, 70, 34)} ${ell(80, 12, 80, 36)} ${ell(10, -30, 66, 46)}`} c={c} off={14} />
  </g>
);
const Sky: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = "#62BDF2", bot = "#DDF3FF" }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="0.8" stopColor={bot} />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#${id})`} />
  </>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h: number; o?: number; tail?: [number, number]; children?: React.ReactNode }> = ({ x, y, w, h, o = 1, tail, children }) =>
  o <= 0 ? null : (
    <g opacity={Math.min(1, o * 1.5)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * o}) translate(${-x} ${-y})`}>
      {tail && (
        <>
          <circle cx={tail[0]} cy={tail[1]} r={18} fill="#fff" />
          <circle cx={(tail[0] + x) / 2} cy={(tail[1] + y + h / 2) / 2} r={28} fill="#fff" />
        </>
      )}
      <Vol d={rr(x - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.35)} c="#FFFFFF" off={14} />
      {children}
    </g>
  );

// ---------------------------------------------------------------- 01 Parkir
export const PARKIR = { joko: [540, 1360], face: [540, 960] };
export const SetParkir: React.FC<{ t: number; mood?: "smile" | "grin" }> = ({ t, mood = "smile" }) => (
  <Svg bg="#62BDF2">
    <Sky id="sk-parkir" />
    <Lamp x={860} y={330} r={70} c="#FFF4C8" />
    <Cloud x={220 + ((t * 0.4) % 300)} y={300} />
    <Cloud x={760} y={520} s={0.7} />
    <Skyline y={1220} n={14} seed={11} hMin={140} hMax={420} c="#A9C6E6" win={0} winC="#fff" wMin={80} wMax={150} />
    <Skyline y={1300} n={9} seed={12} hMin={160} hMax={360} c="#7E9CC6" win={0.3} winC="#E6F2FF" wMin={120} wMax={200} />
    {/* ruko */}
    <Vol d={rr(-20, 900, 460, 420, 20)} c="#F2D7A8" off={20} />
    <Vol d={rr(-20, 880, 480, 60, 20)} c="#D8573A" off={10} />
    <rect x={40} y={1000} width={160} height={300} rx={12} fill="#6A5A7A" />
    <rect x={240} y={1000} width={160} height={180} rx={12} fill="#BFE3F7" />
    <rect y={1300} width={1080} height={620} fill="#8E93A8" />
    <rect y={1300} width={1080} height={30} fill="#C9CCD8" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={60 + i * 280} y={1560} width={200} height={14} rx={7} fill="#FFFFFF" opacity={0.85} />
    ))}
    {/* mobil */}
    <g transform="translate(900 1500)">
      <Vol d={rr(-220, -120, 440, 120, 50)} c="#E8473A" off={16} hi={12} hx={-120} hy={-100} />
      <Vol d={rr(-130, -200, 260, 100, 40)} c="#E8473A" off={12} />
      <rect x={-110} y={-186} width={100} height={70} rx={16} fill="#BFE3F7" />
      <rect x={10} y={-186} width={100} height={70} rx={16} fill="#BFE3F7" />
      {[-130, 130].map((x) => (
        <Vol key={x} d={ell(x, 0, 48, 48)} c="#22202A" off={8} />
      ))}
    </g>
    <g transform={`translate(${PARKIR.joko[0]} ${PARKIR.joko[1]}) scale(1.35)`}>
      <Joko t={t} mood={mood} shirt="#A0642E" vest="#FF8A1E" armR={150 + Math.sin(t * 0.25) * 18} armL={14} />
    </g>
  </Svg>
);

// ---------------------------------------------------------------- 02 Mimpi
export const DREAM = { bubble: [540, 640], joko: [540, 1500] };
export const SetDream: React.FC<{ t: number; p?: number }> = ({ t, p = 1 }) => (
  <Svg bg="#FFE9C8">
    <Sky id="sk-dream" top="#FFC98A" bot="#FFF1DA" />
    <rect y={1520} width={1080} height={400} fill="#E8B98A" />
    <Bubble x={540} y={640} w={900} h={760} o={p} tail={[600, 1100]}>
      {/* istana restoran */}
      <g transform="translate(540 900)" opacity={p}>
        <Vol d={rr(-340, -260, 680, 260, 24)} c="#FFF4DC" off={18} />
        {[-260, -130, 0, 130, 260].map((x) => (
          <Vol key={x} d={rr(x - 22, -250, 44, 250, 14)} c="#F2C46A" off={8} />
        ))}
        <Vol d={`M-380,-260 L0,-420 L380,-260 Z`} c="#E8473A" off={18} />
        {[-260, 0, 260].map((x, i) => (
          <g key={x}>
            <Vol d={ell(x, i === 1 ? -470 : -320, i === 1 ? 110 : 70, i === 1 ? 100 : 66)} c="#F2B21A" off={14} hi={14} hx={x - 30} hy={i === 1 ? -510 : -350} />
            <Vol d={cap(x, i === 1 ? -560 : -380, x, i === 1 ? -620 : -420, 10, 4)} c="#F2B21A" off={3} />
          </g>
        ))}
        <rect x={-60} y={-140} width={120} height={140} rx={60} fill="#6A3A2A" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${-420 + i * 168},${-560 + (i % 2) * 40} l10,24 l26,0 l-20,16 l8,26 l-24,-16 l-24,16 l8,-26 l-20,-16 l26,0 Z`} fill="#FFD23A" opacity={0.6 + 0.4 * Math.sin(t * 0.2 + i)} />
        ))}
      </g>
    </Bubble>
    {/* kursi plastik + Joko */}
    <g transform="translate(540 1560)">
      <Vol d={rr(-170, -200, 340, 40, 18)} c="#2E7BD8" off={8} />
      <Vol d={cap(-140, -170, -160, 40, 22)} c="#2E7BD8" off={4} />
      <Vol d={cap(140, -170, 160, 40, 22)} c="#2E7BD8" off={4} />
    </g>
    <g transform={`translate(${DREAM.joko[0]} ${DREAM.joko[1] - 60}) scale(1.15)`}>
      <Joko t={t} mood="grin" armL={30} armR={160} />
    </g>
  </Svg>
);

// ---------------------------------------------------------------- 02-04 Tanya AI (HP)
export const PHONE = { screen: [540, 760] };
export const SetPhone: React.FC<{ t: number; q?: number; a?: number; typing?: number }> = ({ t, q = 0, a = 0, typing = 0 }) => (
  <Svg bg="#CFE6F8">
    <Sky id="sk-phone" top="#9FD3F5" bot="#EAF6FF" />
    {/* kamar */}
    <rect y={1380} width={1080} height={540} fill="#C99A6A" />
    <Vol d={rr(700, 1060, 300, 340, 20)} c="#E8C9A0" off={14} />
    {/* Joko di belakang HP */}
    <g transform="translate(540 1960) scale(1.5)">
      <Joko t={t} mood={a > 0.5 ? "grin" : "talk"} armL={168} armR={168} />
    </g>
    {/* HP besar */}
    <g transform={`translate(540 760) scale(0.78) rotate(${Math.sin(t * 0.05) * 1.5})`}>
      <Vol d={rr(-260, -480, 520, 960, 70)} c="#22202A" off={18} />
      <rect x={-230} y={-440} width={460} height={880} rx={50} fill="#F4F7FC" />
      <rect x={-60} y={-430} width={120} height={22} rx={11} fill="#22202A" />
      {/* header AI */}
      <circle cx={-160} cy={-360} r={34} fill="#3366FF" />
      <path d="M-160,-384 L-154,-366 L-136,-360 L-154,-354 L-160,-336 L-166,-354 L-184,-360 L-166,-366 Z" fill="#fff" />
      <rect x={-110} y={-374} width={160} height={26} rx={13} fill="#C9D2E6" />
      {/* pertanyaan Joko (kanan) */}
      {q > 0 && (
        <g opacity={Math.min(1, q * 2)} transform={`translate(0 ${(1 - q) * 30})`}>
          <rect x={-40} y={-250} width={250} height={120} rx={36} fill="#2FB65A" />
          <rect x={-10} y={-222} width={190} height={20} rx={10} fill="#fff" opacity={0.85} />
          <rect x={-10} y={-186} width={130} height={20} rx={10} fill="#fff" opacity={0.85} />
        </g>
      )}
      {/* titik mengetik */}
      {typing > 0 && a <= 0 && (
        <g>
          <rect x={-210} y={-90} width={150} height={70} rx={35} fill="#E4E9F4" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-170 + i * 36} cy={-55 - Math.max(0, Math.sin(t * 0.4 - i)) * 10} r={10} fill="#8A97B8" />
          ))}
        </g>
      )}
      {/* jawaban AI (kiri) */}
      {a > 0 && (
        <g opacity={Math.min(1, a * 2)} transform={`translate(0 ${(1 - a) * 30})`}>
          <rect x={-210} y={-90} width={330} height={200} rx={40} fill="#E4E9F4" />
          {[250, 280, 210, 150].map((w, i) => (
            <rect key={i} x={-180} y={-60 + i * 38} width={w} height={20} rx={10} fill="#8A97B8" />
          ))}
          {/* sketsa meja makan di jawaban */}
          <g transform="translate(-40 300)">
            <rect x={-170} y={-120} width={340} height={200} rx={36} fill="#E4E9F4" />
            <Vol d={rr(-110, -30, 220, 30, 14)} c="#C98A5A" off={6} />
            <Vol d={cap(-90, 0, -90, 60, 12)} c="#C98A5A" off={3} />
            <Vol d={cap(90, 0, 90, 60, 12)} c="#C98A5A" off={3} />
            <Lamp x={0} y={-80} r={20} c="#FFE07A" />
          </g>
        </g>
      )}
    </g>
  </Svg>
);

// ---------------------------------------------------------------- 05 Ruang makan mewah
export const DINING = { joko: [300, 1500], menuEnd: [760, 1820], chandelier: [540, 420], door: [880, 1180] };
const GoldChair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vol d={rr(-50, -200, 100, 170, 40)} c="#F2B21A" off={10} hi={10} hx={-20} hy={-170} />
    <rect x={-34} y={-180} width={68} height={130} rx={28} fill="#B8324A" />
    <Vol d={rr(-60, -40, 120, 30, 12)} c="#F2B21A" off={6} />
    <Vol d={cap(-48, -10, -52, 80, 14)} c="#D89A12" off={3} />
    <Vol d={cap(48, -10, 52, 80, 14)} c="#D89A12" off={3} />
  </g>
);
const Table: React.FC<{ x: number; y: number; s?: number; food?: boolean }> = ({ x, y, s = 1, food }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vol d={`M-170,-20 L170,-20 L190,90 Q0,110 -190,90 Z`} c="#FFFFFF" off={12} />
    <Vol d={ell(0, -20, 170, 36)} c="#FFFFFF" off={8} />
    <Plate full={!!food} />
    <Vol d={cap(-110, -40, -110, -120, 8)} c="#F2D7A8" off={2} />
    <Lamp x={-110} y={-130} r={9} c="#FFC24A" />
  </g>
);
export const SetDining: React.FC<{ t: number; menu?: number; joko?: boolean; mood?: "grin" | "shock" | "sad" | "smile"; guests?: number; leave?: number }> = ({ t, menu = 0, joko = true, mood = "grin", guests = 0, leave = 0 }) => (
  <Svg bg="#7A3A52">
    {/* dinding merah anggur + panel emas */}
    <rect width={1080} height={1300} fill="#9A3E5A" />
    {[0, 1, 2, 3].map((i) => (
      <Vol key={i} d={rr(40 + i * 260, 640, 220, 560, 30)} c="#B24A68" off={14} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={60 + i * 260} y={660} width={180} height={520} rx={22} fill="none" stroke="#F2C46A" strokeWidth={6} opacity={0.8} />
    ))}
    <rect y={600} width={1080} height={26} fill="#F2C46A" />
    {/* lampu kristal */}
    <g transform={`translate(${DINING.chandelier[0]} ${DINING.chandelier[1]}) rotate(${Math.sin(t * 0.06) * 3})`}>
      <rect x={-4} y={-420} width={8} height={300} fill="#F2C46A" />
      <Vol d={ell(0, -100, 160, 40)} c="#F2C46A" off={8} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = -150 + i * 37.5;
        const y = -60 + Math.abs(i - 4) * -10;
        return (
          <g key={i}>
            <line x1={x} y1={-100} x2={x} y2={y + 40} stroke="#F2C46A" strokeWidth={3} />
            <path d={`M${x},${y + 30} l14,24 l-14,30 l-14,-30 Z`} fill="#DFF4FF" />
          </g>
        );
      })}
      <Lamp x={0} y={-60} r={44} c="#FFE9A8" />
    </g>
    {/* lantai marmer */}
    <rect y={1300} width={1080} height={620} fill="#F2E8DA" />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={i * 220 - 200} y1={1300} x2={i * 260 - 400} y2={1920} stroke="#D8C8B4" strokeWidth={4} />
    ))}
    <rect y={1300} width={1080} height={20} fill="#D8C8B4" />
    {/* pintu */}
    <Vol d={rr(780, 900, 200, 400, 90)} c="#6A3A2A" off={14} />
    <circle cx={810} cy={1110} r={10} fill="#F2C46A" />
    {/* meja-meja + kursi emas */}
    {[
      [250, 1440, 0.9],
      [800, 1500, 1],
    ].map(([x, y, s], i) => (
      <g key={i}>
        <GoldChair x={x - 220 * s} y={y + 40} s={s} />
        <GoldChair x={x + 220 * s} y={y + 40} s={s} />
        <Table x={x} y={y} s={s} />
      </g>
    ))}
    {/* tamu */}
    {guests > 0 &&
      [
        [180, 1560, "#3366FF", "#2A1C16"],
        [900, 1620, "#2FB65A", "#6A3A1A"],
        [560, 1700, "#F2A23A", "#1A1410"],
      ].map(([x, y, c, h], i) => (
        <g key={i} transform={`translate(${(x as number) + leave * (300 + i * 80)} ${y}) scale(0.75)`} opacity={guests}>
          <Person t={t + i * 20} shirt={c as string} hair={h as string} mood={leave > 0.05 ? "sad" : "shock"} armL={leave > 0.05 ? 20 : 150} armR={leave > 0.05 ? 20 : 150} walk={leave > 0.05 ? 1 : 0} />
          {leave > 0.05 && [0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 40},-60 q10,-10 0,-20 q-10,-10 0,-20`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.7} />)}
        </g>
      ))}
    {/* Joko + gulungan menu */}
    {joko && (
      <g transform={`translate(${DINING.joko[0]} ${DINING.joko[1]}) scale(1.05)`}>
        <Joko t={t} mood={mood} armR={menu > 0 ? 80 : 20} armL={menu > 0 ? 150 : 20} />
      </g>
    )}
    {menu > 0 && (
      <g>
        <Vol d={`M${DINING.joko[0] + 200},1300 L${DINING.joko[0] + 260},1300 Q${DINING.joko[0] + 300 + 200 * menu},${1300 + 500 * menu} ${DINING.joko[0] + 260 + 300 * menu},${1320 + 600 * menu} L${DINING.joko[0] + 200 + 300 * menu},${1340 + 600 * menu} Q${DINING.joko[0] + 240 + 200 * menu},${1320 + 500 * menu} ${DINING.joko[0] + 200},1300 Z`} c="#FFF4DC" off={12} />
        {Array.from({ length: Math.floor(10 * menu) }, (_, i) => (
          <rect key={i} x={DINING.joko[0] + 230 + i * 26 * menu} y={1330 + i * 56 * menu} width={60} height={10} rx={5} fill="#B8935A" opacity={0.8} />
        ))}
      </g>
    )}
  </Svg>
);

// ---------------------------------------------------------------- 06 Dapur? Tidak ada
export const SetNoKitchen: React.FC<{ t: number; open?: number }> = ({ t, open = 0 }) => (
  <Svg bg="#9A3E5A">
    <rect width={1080} height={1920} fill="#9A3E5A" />
    <rect y={1400} width={1080} height={520} fill="#F2E8DA" />
    {/* bingkai pintu: di baliknya cuma tembok bata */}
    <Vol d={rr(300, 520, 480, 900, 60)} c="#6A3A2A" off={16} />
    <rect x={330} y={550} width={420} height={850} rx={40} fill="#C9785A" />
    {Array.from({ length: 16 }, (_, r) =>
      Array.from({ length: 4 }, (_, c) => <rect key={`${r}-${c}`} x={336 + c * 104 + (r % 2) * 52 - 52} y={556 + r * 53} width={96} height={46} rx={8} fill="#B5603A" opacity={0.9} />),
    )}
    <rect x={330} y={550} width={420} height={850} rx={40} fill="none" stroke="#6A3A2A" strokeWidth={30} />
    {/* daun pintu terbuka */}
    <g transform={`translate(330 550) scale(${1 - 0.85 * open} 1)`}>
      <Vol d={rr(0, 0, 420, 850, 40)} c="#8A5A3A" off={14} />
      <rect x={60} y={80} width={300} height={260} rx={20} fill="#7A4A2A" />
      <rect x={60} y={420} width={300} height={340} rx={20} fill="#7A4A2A" />
      <text x={210} y={240} textAnchor="middle" fontFamily={FONTS.heading} fontWeight={900} fontSize={70} fill="#F2C46A">
        DAPUR
      </text>
    </g>
    <g transform="translate(800 1700) scale(1.05)">
      <Joko t={t} mood={open > 0.5 ? "shock" : "smile"} armL={open > 0.5 ? 160 : 20} armR={open > 0.5 ? 160 : 20} />
    </g>
    {open > 0.5 && <text x={800} y={1100} textAnchor="middle" fontFamily={FONTS.heading} fontWeight={900} fontSize={160} fill="#FFD23A" stroke="#5A1E22" strokeWidth={8}>?!</text>}
  </Svg>
);

// ---------------------------------------------------------------- 07 Naik ojek bawa wajan
export const SetOjek: React.FC<{ t: number }> = ({ t }) => {
  const sx = (t * 14) % 1400;
  return (
    <Svg bg="#62BDF2">
      <Sky id="sk-ojek" />
      <Cloud x={1100 - ((t * 3) % 1400)} y={360} />
      <g transform={`translate(${-sx} 0)`}>
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${k * 1400} 0)`}>
            <Skyline y={1250} n={12} seed={21} hMin={200} hMax={520} c="#8EAAD0" win={0.3} winC="#E6F2FF" wMin={120} wMax={220} />
          </g>
        ))}
      </g>
      <rect y={1250} width={1080} height={670} fill="#8E93A8" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={((i * 300 - t * 30) % 1500) + 1080 - 1500} y={1520} width={160} height={14} rx={7} fill="#fff" opacity={0.8} />
      ))}
      {/* garis angin halus */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={((i * 340 - t * 40) % 1400) + 1080 - 1400} y={1000 + i * 70} width={180} height={8} rx={4} fill="#fff" opacity={0.5} />
      ))}
      <g transform={`translate(540 ${1460 + Math.abs(Math.sin(t * 0.5)) * -8})`}>
        <Motor t={t * 3} />
        <g transform="translate(60 -120) scale(0.75)">
          <Person t={t} shirt="#1FA64A" hat="helmet" hatC="#1FA64A" armL={100} armR={100} mood="smile" />
        </g>
        <g transform="translate(-110 -110) scale(0.78)">
          <Joko t={t} mood="grin" armR={110} armL={20} hold={<g transform="rotate(-20) scale(0.9)"><Wok /></g>} />
        </g>
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- 08 Pelayan burung beo
export const PARROT = { bird: [400, 1280], bubble: [700, 700] };
export const SetParrot: React.FC<{ t: number; flames?: number; squawk?: number }> = ({ t, flames = 0, squawk = 0 }) => (
  <Svg bg="#F4E2C8">
    <rect width={1080} height={1920} fill="#F4E2C8" />
    {Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) => <rect key={`${r}-${c}`} x={c * 160 + (r % 2) * 80 - 40} y={r * 120} width={150} height={110} rx={14} fill="#EAD5B5" />),
    )}
    {/* jendela pesanan */}
    <Vol d={rr(80, 1300, 920, 120, 30)} c="#B5865A" off={14} />
    <Vol d={rr(60, 1400, 960, 520, 30)} c="#9A6A42" off={20} />
    <g transform={`translate(${PARROT.bird[0]} ${PARROT.bird[1] + 20}) scale(1.6)`}>
      <Parrot t={t} squawk={squawk} />
      {/* nampan */}
      <g transform="translate(-120 -110)">
        <Vol d={ell(0, 0, 90, 16)} c="#C9CCD8" off={6} />
        <g transform="translate(0 -6) scale(0.6)">
          <Plate />
        </g>
      </g>
    </g>
    <Bubble x={PARROT.bubble[0]} y={PARROT.bubble[1]} w={600} h={380} o={Math.min(1, flames * 3)} tail={[560, 1020]}>
      {/* ayam + api bertambah */}
      <g transform={`translate(${PARROT.bubble[0] - 150} ${PARROT.bubble[1] + 20})`}>
        <Vol d={`${ell(0, 0, 70, 54)} ${ell(56, -30, 30, 26)}`} c="#D9883A" off={10} />
        <Vol d={cap(-40, 40, -60, 80, 18)} c="#F4EFE6" off={4} />
      </g>
      {[0, 1, 2].map((i) => {
        const o = Math.max(0, Math.min(1, flames * 3 - i));
        const s = (0.6 + i * 0.3) * o;
        return (
          <g key={i} transform={`translate(${PARROT.bubble[0] + 10 + i * 100} ${PARROT.bubble[1] + 60}) scale(${s * (1 + 0.06 * Math.sin(t * 0.8 + i))})`}>
            <path d="M0,0 Q-50,-40 -10,-120 Q0,-70 20,-90 Q60,-40 30,0 Z" fill="#FF6A2A" />
            <path d="M6,0 Q-20,-30 4,-70 Q10,-40 22,-50 Q36,-24 20,0 Z" fill="#FFD23A" />
          </g>
        );
      })}
    </Bubble>
  </Svg>
);

// ---------------------------------------------------------------- 09 Bahan di bawah kasur + kambing
export const BED = { bed: [380, 1260], goat: [740, 1560], thought: [760, 820] };
export const SetBed: React.FC<{ t: number; lift?: number; think?: number }> = ({ t, lift = 1, think = 0 }) => (
  <Svg bg="#D6E4F4">
    <rect width={1080} height={1920} fill="#CFDDF0" />
    <Vol d={rr(620, 300, 340, 400, 30)} c="#BFE3F7" off={14} />
    <rect x={780} y={300} width={20} height={400} fill="#E8F0FF" />
    <rect y={1400} width={1080} height={520} fill="#B88A62" />
    {/* isi di bawah kasur */}
    <g>
      {[
        [130, 1390, "#F4EFE6"],
        [270, 1400, "#E8D9B0"],
      ].map(([x, y, c], i) => (
        <Vol key={i} d={rr((x as number) - 70, (y as number) - 120, 140, 130, 40)} c={c as string} off={10} />
      ))}
      <Vol d={ell(400, 1370, 46, 40)} c="#E8473A" off={8} />
      <Vol d={ell(460, 1380, 40, 34)} c="#FF8A1E" off={8} />
      <Vol d={`${ell(560, 1370, 60, 26)}`} c="#8FB8D8" off={6} />
      <Vol d={cap(620, 1380, 680, 1340, 26, 8)} c="#FF8A1E" off={4} />
    </g>
    {/* kasur terangkat */}
    <g transform={`translate(0 ${-160 * lift}) rotate(${-4 * lift} 640 1300)`}>
      <Vol d={rr(40, 1160, 700, 140, 40)} c="#F4F6FA" off={16} />
      <Vol d={rr(60, 1110, 220, 90, 40)} c="#FFFFFF" off={10} />
      <Vol d={rr(280, 1150, 460, 70, 30)} c="#3366FF" off={10} />
      <Vol d={rr(30, 1280, 740, 60, 24)} c="#8A5A3A" off={10} />
    </g>
    <Vol d={cap(60, 1340, 60, 1410, 26)} c="#6A3A2A" off={4} />
    <Vol d={cap(740, 1340, 740, 1410, 26)} c="#6A3A2A" off={4} />
    {/* kambing koki */}
    <g transform={`translate(${BED.goat[0]} ${BED.goat[1]}) scale(1.2)`}>
      <Goat t={t} chef />
    </g>
    <Bubble x={BED.thought[0]} y={BED.thought[1]} w={420} h={300} o={think} tail={[940, 1180]}>
      {/* buku resep corat-coret */}
      <g transform={`translate(${BED.thought[0]} ${BED.thought[1]})`}>
        <Vol d={rr(-130, -90, 260, 180, 20)} c="#F2C46A" off={10} />
        <rect x={-4} y={-90} width={8} height={180} fill="#B8935A" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M-110,${-50 + i * 40} q20,-14 40,0 t40,0`} stroke="#6A4A2A" strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M20,${-50 + i * 40} q20,${i % 2 ? 14 : -14} 40,0 t40,0`} stroke="#6A4A2A" strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
      </g>
    </Bubble>
  </Svg>
);

// ---------------------------------------------------------------- 10 Gudang tak terkunci + kucing
export const SetCats: React.FC<{ t: number; n?: number }> = ({ t, n = 3 }) => (
  <Svg bg="#3A4A7A">
    <Sky id="sk-cats" top="#2E3A6A" bot="#6A6AA0" />
    <Lamp x={820} y={300} r={60} c="#FFF4C8" />
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={i} cx={(i * 337) % 1080} cy={(i * 211) % 700} r={3} fill="#fff" opacity={0.6} />
    ))}
    {/* gudang */}
    <Vol d={rr(80, 700, 680, 760, 30)} c="#8A6A9A" off={24} />
    <Vol d={`M40,720 L420,480 L800,720 Z`} c="#6A4A7A" off={16} />
    <rect x={260} y={1000} width={320} height={460} rx={20} fill="#2A2040" />
    {/* rak ikan di dalam */}
    {[0, 1].map((i) => (
      <rect key={i} x={280} y={1100 + i * 140} width={280} height={14} rx={7} fill="#6A5A8A" />
    ))}
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={330 + i * 90} cy={1088} rx={36} ry={14} fill="#8FB8D8" opacity={0.8} />
    ))}
    {/* pintu terbuka + gembok terlepas */}
    <g transform="translate(580 1000) rotate(0)">
      <Vol d={rr(0, 0, 120, 460, 16)} c="#A07AB0" off={10} />
    </g>
    <g transform="translate(600 1490) rotate(30)">
      <rect x={-24} y={-10} width={48} height={40} rx={8} fill="#C9CCD8" />
      <path d="M-14,-10 Q-14,-40 14,-40" fill="none" stroke="#C9CCD8" strokeWidth={8} />
    </g>
    <rect y={1460} width={1080} height={460} fill="#4A5A7A" />
    {/* rombongan kucing bawa ikan */}
    {Array.from({ length: n }, (_, i) => {
      const x = 640 + i * 170 + ((t * 3) % 60);
      return (
        <g key={i} transform={`translate(${x} ${1640 + (i % 2) * 40}) scale(${-0.95 + i * 0.05} 0.95)`}>
          <Cat t={t + i * 9} fish c={["#F29A3A", "#E8E2D6", "#5A5A6A", "#C98A5A"][i % 4]} />
        </g>
      );
    })}
  </Svg>
);

// ---------------------------------------------------------------- 11 Lapangan futsal + gusur
export const SetFutsal: React.FC<{ t: number; doze?: number }> = ({ t, doze = 0 }) => (
  <Svg bg="#62BDF2">
    <Sky id="sk-futsal" />
    <Cloud x={300} y={340} />
    <Skyline y={1000} n={12} seed={31} hMin={120} hMax={320} c="#A9C6E6" win={0} winC="#fff" wMin={90} wMax={160} />
    {/* jaring futsal */}
    <rect x={0} y={560} width={1080} height={460} fill="none" />
    {Array.from({ length: 18 }, (_, i) => (
      <line key={i} x1={i * 64} y1={600} x2={i * 64} y2={1000} stroke="#2A3A4A" strokeWidth={2} opacity={0.3} />
    ))}
    {Array.from({ length: 7 }, (_, i) => (
      <line key={i} x1={0} y1={600 + i * 64} x2={1080} y2={600 + i * 64} stroke="#2A3A4A" strokeWidth={2} opacity={0.3} />
    ))}
    {/* lapangan */}
    <rect y={1000} width={1080} height={920} fill="#2FA65A" />
    {Array.from({ length: 5 }, (_, i) => (
      <rect key={i} y={1000 + i * 184} width={1080} height={92} fill="#38B866" />
    ))}
    <circle cx={540} cy={1460} r={180} fill="none" stroke="#fff" strokeWidth={10} />
    <line x1={0} y1={1460} x2={1080} y2={1460} stroke="#fff" strokeWidth={10} />
    {/* gawang */}
    <g transform="translate(110 1260)">
      <rect x={-10} y={-260} width={20} height={260} fill="#fff" />
      <rect x={-10} y={-260} width={230} height={20} fill="#fff" />
      <rect x={200} y={-260} width={20} height={260} fill="#fff" />
    </g>
    {/* restoran tenda di tengah lapangan */}
    <g transform={`translate(${540 - 120 * doze} 1420) rotate(${-6 * doze})`}>
      <Vol d={`M-300,-260 L0,-420 L300,-260 Z`} c="#E8473A" off={14} />
      {[-250, -125, 0, 125, 250].map((x) => (
        <path key={x} d={`M${x - 62},-260 q31,40 62,0`} fill="#FFF4DC" />
      ))}
      <Vol d={cap(-280, -260, -280, 40, 16)} c="#C9CCD8" off={3} />
      <Vol d={cap(280, -260, 280, 40, 16)} c="#C9CCD8" off={3} />
      <Table x={0} y={20} s={0.9} food />
      <GoldChair x={-200} y={60} s={0.8} />
      <GoldChair x={200} y={60} s={0.8} />
    </g>
    {/* buldoser */}
    <g transform={`translate(${1500 - 560 * doze} 1680)`}>
      <Vol d={rr(-200, -220, 320, 160, 30)} c="#FFC02E" off={16} hi={12} hx={-120} hy={-200} />
      <Vol d={rr(-120, -360, 180, 160, 24)} c="#FFC02E" off={12} />
      <rect x={-100} y={-340} width={140} height={100} rx={16} fill="#BFE3F7" />
      <Vol d={rr(-230, -70, 380, 80, 40)} c="#2A2830" off={10} />
      {[-180, -80, 20, 110].map((x) => (
        <circle key={x} cx={x} cy={-30} r={26} fill="#6A6A7A" />
      ))}
      <Vol d={`M-230,-160 L-360,-140 L-380,0 L-250,0 Z`} c="#8A8E9E" off={10} />
      <g transform="translate(-30 -270) scale(0.42)">
        <Person t={t} shirt="#3366FF" hat="helmet" mood="grin" />
      </g>
    </g>
    {doze > 0.3 && (
      <g transform="translate(240 1700) scale(0.8)">
        <Joko t={t} mood="shock" armL={160} armR={160} walk={1} />
      </g>
    )}
  </Svg>
);

// ---------------------------------------------------------------- 12 Papan nama salah + ojek nyasar ke kuburan
export const SetSign: React.FC<{ t: number; grave?: number }> = ({ t, grave = 0 }) => (
  <Svg bg="#62BDF2">
    {grave < 0.5 ? (
      <>
        <Sky id="sk-sign" />
        <Cloud x={760} y={360} />
        <rect y={1300} width={1080} height={620} fill="#9FC07A" />
        <Vol d={cap(300, 1500, 320, 700, 36)} c="#8A5A3A" off={8} />
        <g transform={`rotate(${-8 + Math.sin(t * 0.1) * 2} 320 760)`}>
          <Vol d={rr(60, 560, 620, 300, 20)} c="#F2E2C2" off={16} />
          <text x={370} y={700} textAnchor="middle" fontFamily="'Comic Sans MS', 'Segoe Print', cursive" fontWeight={700} fontSize={96} fill="#B8324A" transform="rotate(4 370 700)">
            RM. JOKO
          </text>
          <text x={370} y={800} textAnchor="middle" fontFamily="'Segoe Print', cursive" fontSize={44} fill="#4A3A2A">
            Jl. Ngga Tau No. ?
          </text>
        </g>
        {/* panah salah arah */}
        <g transform="translate(760 1100) rotate(160)">
          <Vol d={`M-120,-30 L60,-30 L60,-70 L140,0 L60,70 L60,30 L-120,30 Z`} c="#E8473A" off={10} />
        </g>
        <g transform="translate(820 1700) scale(0.9)">
          <Joko t={t} mood="grin" armR={120} armL={20} />
        </g>
      </>
    ) : (
      <>
        <Sky id="sk-grave" top="#8A8AB8" bot="#D8D8EA" />
        <Cloud x={300} y={360} c="#E8E8F2" />
        <rect y={1250} width={1080} height={670} fill="#7A9A6A" />
        {[
          [140, 1350],
          [380, 1300],
          [640, 1360],
          [900, 1310],
          [260, 1560],
          [780, 1580],
        ].map(([x, y], i) => (
          <g key={i}>
            <Vol d={`M${x - 60},${y} L${x - 60},${y - 140} Q${x},${y - 210} ${x + 60},${y - 140} L${x + 60},${y} Z`} c="#C9CCD8" off={12} />
            <rect x={x - 6} y={y - 150} width={12} height={70} fill="#9A9EB0" />
            <rect x={x - 30} y={y - 124} width={60} height={12} fill="#9A9EB0" />
          </g>
        ))}
        <g transform="translate(540 1760)">
          <Motor t={0} />
          <g transform="translate(40 -120) scale(0.75)">
            <Person t={t} shirt="#1FA64A" hat="helmet" hatC="#1FA64A" armL={20} armR={150} mood="shock" hold={<g transform="rotate(180) translate(-30 -30)"><Vol d={rr(0, 0, 60, 100, 12)} c="#22202A" off={4} /><rect x={8} y={8} width={44} height={76} rx={8} fill="#7FE0FF" /></g>} />
          </g>
          <g transform="translate(-140 -110) scale(0.6)">
            <Plate />
          </g>
        </g>
        <text x={760} y={900} textAnchor="middle" fontFamily={FONTS.heading} fontWeight={900} fontSize={150} fill="#fff" stroke="#3A3A5A" strokeWidth={8}>
          ???
        </text>
      </>
    )}
  </Svg>
);

// ---------------------------------------------------------------- 14 Joko pusing + ada yang menawarkan jasa
export const SetDizzy: React.FC<{ t: number; helper?: number }> = ({ t, helper = 0 }) => (
  <Svg bg="#F4E2C8">
    <Sky id="sk-dizzy" top="#FFD9A8" bot="#FFF1DA" />
    <rect y={1400} width={1080} height={520} fill="#C99A6A" />
    <g transform="translate(400 1560) scale(1.2)">
      <Joko t={t} mood={helper > 0.6 ? "smile" : "dizzy"} armL={helper > 0.6 ? 20 : 165} armR={helper > 0.6 ? 20 : 165} />
      {helper < 0.6 &&
        [0, 1, 2, 3].map((i) => {
          const a = t * 0.12 + (i * Math.PI) / 2;
          return <path key={i} transform={`translate(${Math.cos(a) * 130} ${-440 + Math.sin(a) * 34})`} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill="#FFD23A" />;
        })}
    </g>
    <g transform={`translate(${1300 - 520 * helper} 1600) scale(1.05)`}>
      <Person t={t} shirt="#3366FF" hair="#1A1410" skin="#C98A62" mood="smile" armR={100} walk={helper < 1 ? 1 : 0} hold={<g transform="rotate(-100) translate(-60 -40)"><Vol d={rr(0, 0, 140, 90, 16)} c="#FFFFFF" off={6} /><rect x={16} y={18} width={60} height={14} rx={7} fill="#3366FF" /><rect x={16} y={46} width={100} height={12} rx={6} fill="#C9D2E6" /></g>} />
    </g>
  </Svg>
);

// ---------------------------------------------------------------- 15 Tim membangun dapur
export const SetBuild: React.FC<{ t: number; p?: number }> = ({ t, p = 1 }) => (
  <Svg bg="#E8F0F8">
    <rect width={1080} height={1920} fill="#EAF2FA" />
    {Array.from({ length: 9 }, (_, r) =>
      Array.from({ length: 9 }, (_, c) => <rect key={`${r}-${c}`} x={c * 130} y={300 + r * 120} width={124} height={114} rx={10} fill="#DDE8F4" />),
    )}
    <rect y={1400} width={1080} height={520} fill="#C9CCD8" />
    {/* kompor + rak muncul bertahap */}
    <g opacity={Math.min(1, p * 2)}>
      <Vol d={rr(80, 1080, 520, 320, 30)} c="#B8C0D4" off={16} />
      {[200, 360, 500].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={1090} rx={56} ry={16} fill="#3A3A44" />
          <Lamp x={x} y={1080} r={16} c="#5FB0FF" o={p > 0.5 + i * 0.1 ? 1 : 0} />
        </g>
      ))}
      <g transform="translate(360 1030)">
        <Wok />
      </g>
      <Vol d={rr(660, 700, 340, 40, 16)} c="#B5865A" off={8} />
      {[0, 1, 2].map((i) => (
        <Vol key={i} d={ell(720 + i * 110, 664, 44, 40)} c={["#E8473A", "#2FB65A", "#F2B21A"][i]} off={8} />
      ))}
    </g>
    {/* koki */}
    <g transform="translate(300 1640) scale(0.95)">
      <Person t={t} shirt="#FFFFFF" apron="#E8EEF8" hat="chef" mood="grin" armR={120 + Math.sin(t * 0.4) * 15} hold={<g transform="rotate(-30)"><rect x={-6} y={-90} width={12} height={90} rx={6} fill="#8A5A3A" /><ellipse cx={0} cy={-100} rx={30} ry={16} fill="#C9CCD8" /></g>} />
    </g>
    {/* tukang */}
    <g transform="translate(800 1660) scale(0.95)">
      <Person t={t} shirt="#3366FF" vest="#FF8A1E" hat="helmet" mood="smile" armR={150 + Math.sin(t * 0.5) * 20} hold={<g><rect x={-8} y={-110} width={16} height={110} rx={8} fill="#6A4A2A" /><Vol d={rr(-40, -150, 80, 50, 12)} c="#8A8E9E" off={6} /></g>} />
    </g>
  </Svg>
);

// ---------------------------------------------------------------- 16-23 RESTORAN UTUH (potongan vertikal)
/** Zona restoran (koordinat set) — untuk label & sorotan di babak plot twist. */
const RAW = {
  sign: { x: 540, y: 250, w: 760, h: 170 },
  dining: { x: 540, y: 620, w: 1000, h: 420 },
  lift: { x: 930, y: 1000, w: 160, h: 820 },
  kitchen: { x: 460, y: 1060, w: 820, h: 320 },
  storage: { x: 460, y: 1390, w: 820, h: 300 },
  land: { x: 540, y: 1790, w: 1080, h: 240 },
} as const;
export type ZoneKey = keyof typeof RAW;
/** Restoran digambar mengecil 0.9 & turun 150px supaya papan nama tidak menabrak header. */
const HX = 54;
const HY = 150;
const HS = 0.9;
export const ZONE = Object.fromEntries(
  Object.entries(RAW).map(([k, z]) => [k, { x: HX + z.x * HS, y: HY + z.y * HS, w: z.w * HS, h: z.h * HS }]),
) as Record<ZoneKey, { x: number; y: number; w: number; h: number }>;

export const SetHouse: React.FC<{ t: number; busy?: number; dim?: number; hi?: ZoneKey | null }> = ({ t, busy = 1, dim = 0, hi = null }) => {
  const lift = Math.sin(t * 0.06) * 0.5 + 0.5; // pelayan naik-turun
  const liftY = 760 + lift * 560;
  return (
    <Svg bg="#62BDF2">
      <Sky id="sk-house" />
      <Cloud x={160} y={200} s={0.6} />
      <Cloud x={900} y={240} s={0.5} />
      <rect y={1700} width={1080} height={220} fill="#9A7A5A" />
      <g transform={`translate(${HX} ${HY}) scale(${HS})`}>
      {/* papan nama (domain) */}
      <Vol d={rr(180, 170, 720, 160, 40)} c="#FFFFFF" off={14} />
      <text x={540} y={278} textAnchor="middle" fontFamily={FONTS.heading} fontWeight={900} fontSize={84} fill="#B8324A">
        RM. JOKO
      </text>
      <Vol d={cap(260, 330, 260, 390, 16)} c="#8A8E9E" off={3} />
      <Vol d={cap(820, 330, 820, 390, 16)} c="#8A8E9E" off={3} />
      {/* gedung */}
      <Vol d={rr(20, 390, 1040, 1320, 30)} c="#F2D7A8" off={24} />
      {/* LANTAI 1: ruang makan (frontend) */}
      <rect x={50} y={420} width={980} height={400} rx={20} fill="#9A3E5A" />
      <rect x={50} y={420} width={980} height={30} fill="#F2C46A" />
      <g transform="translate(470 470) scale(0.5)">
        <Lamp x={0} y={0} r={50} c="#FFE9A8" />
      </g>
      <rect x={50} y={760} width={980} height={60} fill="#F2E8DA" />
      {[[240, 760], [600, 760]].map(([x, y], i) => (
        <g key={i}>
          <Table x={x} y={y - 10} s={0.55} food={busy > 0.5} />
          <g transform={`translate(${x - 140} ${y + 40}) scale(0.38)`}>
            <Person t={t + i * 11} shirt={i ? "#2FB65A" : "#3366FF"} hair="#2A1C16" mood={busy > 0.5 ? "grin" : "smile"} armR={busy > 0.5 ? 60 + Math.sin(t * 0.3 + i) * 20 : 15} />
          </g>
          <g transform={`translate(${x + 140} ${y + 40}) scale(0.38)`}>
            <Person t={t + i * 7} shirt={i ? "#F2A23A" : "#E8473A"} hair="#6A3A1A" mood="smile" />
          </g>
        </g>
      ))}
      {/* LANTAI 2: dapur (backend) */}
      <rect x={50} y={840} width={780} height={400} rx={20} fill="#EAF2FA" />
      <Vol d={rr(90, 1090, 700, 150, 20)} c="#B8C0D4" off={10} />
      {[200, 360, 520].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={1094} rx={46} ry={12} fill="#3A3A44" />
          <Lamp x={x} y={1086} r={12} c="#5FB0FF" o={busy} />
          {busy > 0.5 && <path d={`M${x},1060 q-12,-24 0,-48 q12,-24 0,-48`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6 + 0.3 * Math.sin(t * 0.3 + i)} strokeLinecap="round" />}
        </g>
      ))}
      {[[240, 1080], [640, 1080]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(0.5)`}>
          <Person t={t + i * 13} shirt="#FFFFFF" apron="#E8EEF8" hat="chef" mood="grin" armR={110 + Math.sin(t * 0.4 + i * 2) * 20} armL={60} />
        </g>
      ))}
      {/* LANTAI 3 (basement): gudang + buku resep + brankas (database + keamanan) */}
      <rect x={50} y={1260} width={780} height={420} rx={20} fill="#C9B8A0" />
      {[0, 1].map((r) => (
        <g key={r}>
          <rect x={90} y={1360 + r * 140} width={420} height={16} rx={8} fill="#8A5A3A" />
          {[0, 1, 2, 3, 4].map((c) => (
            <Vol key={c} d={rr(100 + c * 82, 1290 + r * 140, 70, 70, 16)} c={["#F4EFE6", "#E8D9B0", "#E8473A", "#2FB65A", "#F2B21A"][(c + r) % 5]} off={8} />
          ))}
        </g>
      ))}
      <Vol d={rr(560, 1320, 140, 180, 16)} c="#F2C46A" off={10} />
      <rect x={624} y={1320} width={12} height={180} fill="#B8935A" />
      {/* brankas/pintu terkunci */}
      <Vol d={rr(560, 1530, 230, 140, 20)} c="#7A8AA8" off={12} />
      <circle cx={675} cy={1600} r={36} fill="#C9CCD8" />
      <rect x={671} y={1570} width={8} height={30} fill="#5A6888" />
      {/* lift pelayan (API) */}
      <rect x={850} y={430} width={170} height={1240} rx={20} fill="#D8C4A0" />
      <rect x={930} y={430} width={10} height={1240} fill="#8A8E9E" />
      <g transform={`translate(935 ${liftY})`}>
        <g transform="scale(0.42)">
          <Person t={t} shirt="#22202A" vest="#FFFFFF" hair="#1A1410" mood="smile" armR={90} hold={<g transform="translate(40 -10) scale(0.8)"><Plate full={lift > 0.5} /></g>} />
        </g>
      </g>
      {/* tanah (server) */}
      <rect y={1700} width={1080} height={220} fill="#9A7A5A" />
      <rect y={1700} width={1080} height={40} fill="#6FB85A" />
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={i} cx={60 + i * 110} cy={1800 + (i % 2) * 50} rx={26} ry={12} fill="#7A5A3A" />
      ))}
      </g>
      {/* redup + sorot zona */}
      {dim > 0 && (
        <g>
          <defs>
            <mask id="hi-mask">
              <rect width={1080} height={1920} fill="#fff" />
              {hi && <rect x={ZONE[hi].x - ZONE[hi].w / 2} y={ZONE[hi].y - ZONE[hi].h / 2} width={ZONE[hi].w} height={ZONE[hi].h} rx={30} fill="#000" />}
            </mask>
          </defs>
          <rect width={1080} height={1920} fill="#0E1236" opacity={0.55 * dim} mask="url(#hi-mask)" />
          {hi && <rect x={ZONE[hi].x - ZONE[hi].w / 2} y={ZONE[hi].y - ZONE[hi].h / 2} width={ZONE[hi].w} height={ZONE[hi].h} rx={30} fill="none" stroke="#7FE0FF" strokeWidth={8} opacity={dim} />}
        </g>
      )}
    </Svg>
  );
};

export { mix, Batik };
