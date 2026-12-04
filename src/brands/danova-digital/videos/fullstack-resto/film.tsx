// ============================================================
// "Restoran Pak Joko" — daftar shot. Kamera tenang (Plate mengompres zoom), crossfade lembut.
// Waktu shot absolut (frame video); keyframe kamera = frame lokal shot.
// ============================================================

import React from "react";
import { Sequence, interpolate, useCurrentFrame } from "remotion";
import { Light } from "../ai-ultron/art";
import { Dust, ENTER, Glow, Key, Plate, Photo, env, ease, easeOut } from "../ai-ultron/lens";
import { FONTS } from "../../fonts";
import { SetBed, SetBuild, SetCats, SetDining, SetDizzy, SetDream, SetFutsal, SetHouse, SetNoKitchen, SetOjek, SetParkir, SetParrot, SetPhone, SetSign, ZONE, ZoneKey, PARKIR } from "./sets";
import { SCENES, TOTAL_FRAMES, VO, clamp } from "./theme";

// ---------------- waktu absolut dari VO ----------------
const ln = (id: string) => {
  const l = VO.find((v) => v.id === id);
  if (!l) throw new Error(`VO ${id}`);
  return l;
};
export const la = (id: string) => ln(id).from;
export const le = (id: string) => ln(id).from + ln(id).frames;
export const wa = (id: string, i: number) => {
  const l = ln(id);
  return Math.round(l.from + l.words[Math.min(i, l.words.length - 1)]);
};
export const wo = (id: string, prefix: string, nth = 0) => {
  const l = ln(id);
  const ws = l.text.split(" ");
  let seen = -1;
  const i = ws.findIndex((w) => w.toLowerCase().startsWith(prefix.toLowerCase()) && ++seen === nth);
  if (i < 0) throw new Error(`kata "${prefix}" (#${nth}) tidak ada di VO ${id}`);
  return wa(id, i);
};

// ---------------- shot ----------------
type ShotFC = React.FC<{ L: (abs: number) => number }>;
type Shot = { at: number; C: ShotFC; name: string };
const shots: Shot[] = [];
const shot = (name: string, at: number, C: ShotFC) => shots.push({ name, at: Math.round(at), C });

const k = (t: number, x: number, y: number, z: number, r = 0, e?: (x: number) => number): Key => [t, { x, y, z, r }, e];
const A = (el: React.ReactNode): Photo => ({ el, w: 1080, h: 1920 });
const up = (t: number, a: number, b = a + 12) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: easeOut });

const DAY = { key: "#FFE9B8", shade: "#5A4A7A", a: -120, k: 1 };
const NIGHT = { key: "#CFE0FF", shade: "#1E2450", a: -60, k: 0.6 };

// ============================== MIMPI ==============================
shot("mimpi·Pak Joko tukang parkir", 0, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(le("01")) + 10;
  return (
    <Light v={{ ...DAY, a: interpolate(t, [0, end], [-140, -110]) }}>
      <Plate ph={A(<SetParkir t={t} mood={t > L(wo("01", "mimpi")) ? "grin" : "smile"} />)} keys={[k(0, 540, 1100, 1.0), k(end, PARKIR.face[0], PARKIR.face[1] + 120, 1.8, 0, ease)]} />
      <Dust color="#FFF4D8" o={0.3} seed="p1" />
    </Light>
  );
});

shot("mimpi·restoran megah (gelembung)", la("02") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const p = up(t, ENTER, ENTER + 24);
  return (
    <Light v={{ ...DAY, a: -90 }}>
      <Plate ph={A(<SetDream t={t} p={p} />)} keys={[k(0, 540, 1200, 1.2), k(L(wo("02", "Modalnya?")), 540, 800, 1.3, 0, ease)]} enter="fade" />
      <Dust color="#FFE08A" o={0.6} seed="p2" />
    </Light>
  );
});

shot("mimpi·tanya AI", wo("02", "Modalnya?") - 2, ({ L }) => {
  const t = useCurrentFrame();
  const q = up(t, L(la("03")) + 4, L(la("03")) + 16);
  const a = up(t, L(la("04")), L(la("04")) + 14);
  return (
    <Light v={{ ...DAY, a: -100 }}>
      <Plate ph={A(<SetPhone t={t} q={q} a={a} typing={t > L(le("03")) - 6 ? 1 : 0} />)} keys={[k(0, 540, 1100, 1.0), k(L(le("04")) + 10, 540, 860, 1.6, 0, ease)]} enter="fade">
        <Glow x={540} y={820} r={420} color="#7FB8FF" o={0.25} />
      </Plate>
    </Light>
  );
});

// ============================== KACAU ==============================
shot("kacau·ruang makan termewah", SCENES.kacau.from, ({ L }) => {
  const t = useCurrentFrame();
  const menu = up(t, L(wo("05", "menu")) - 4, L(wo("05", "menu")) + 40);
  return (
    <Light v={{ key: "#FFE0A0", shade: "#4A1A3A", a: -90, k: 0.95 }}>
      <Plate ph={A(<SetDining t={t} menu={menu} />)} keys={[k(0, 540, 500, 1.4), k(L(wo("05", "Lampu")), 540, 600, 1.4, 0, ease), k(L(wo("05", "menu")), 540, 1200, 1.2, 0, ease), k(L(le("05")) + 10, 540, 1300, 1.25, 0, ease)]} enter="fade" />
      <Dust color="#FFE08A" o={0.7} seed="k5" />
    </Light>
  );
});

shot("kacau·lupa bikin dapur", la("06") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const open = up(t, L(wo("06", "lupa")) - 2, L(wo("06", "lupa")) + 12);
  return (
    <Light v={{ key: "#FFE0A0", shade: "#4A1A3A", a: -120, k: 0.9 }}>
      <Plate ph={A(<SetNoKitchen t={t} open={open} />)} keys={[k(0, 540, 1000, 1.0), k(L(le("06")) + 10, 600, 1100, 1.2, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·pengunjung pesan", la("07") - 4, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ key: "#FFE0A0", shade: "#4A1A3A", a: -90, k: 0.95 }}>
      <Plate ph={A(<SetDining t={t} guests={up(t, ENTER, ENTER + 10)} mood="shock" />)} keys={[k(0, 540, 1400, 1.25), k(L(wo("07", "Pak")), 400, 1350, 1.4, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·naik ojek bawa wajan", wo("07", "Pak") - 2, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...DAY, a: -150 }}>
      <Plate ph={A(<SetOjek t={t} />)} keys={[k(0, 540, 1300, 1.3), k(L(le("07")) + 10, 540, 1300, 1.5, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·pelayan burung beo", la("08") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const b0 = L(wo("08", "bakar,", 0));
  const b1 = L(wo("08", "bakar,", 1));
  const b2 = L(wo("08", "bakar!"));
  const flames = (t > b0 - 2 ? 1 / 3 : 0) + (t > b1 - 2 ? 1 / 3 : 0) + (t > b2 - 2 ? 1 / 3 : 0);
  const squawk = [b0, b1, b2].some((b) => t > b - 2 && t < b + 8) ? 1 : 0;
  return (
    <Light v={{ ...DAY, a: -110 }}>
      <Plate ph={A(<SetParrot t={t} flames={flames} squawk={squawk} />)} keys={[k(0, 400, 1250, 1.6), k(L(wo("08", "Pesanan")), 540, 1000, 1.1, 0, ease), k(L(le("08")) + 10, 600, 900, 1.25, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·bawah kasur + kambing", la("09") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const lift = up(t, ENTER, ENTER + 20);
  const think = up(t, L(wo("09", "Resepnya")) - 2, L(wo("09", "Resepnya")) + 12);
  return (
    <Light v={{ ...DAY, a: -60 }}>
      <Plate ph={A(<SetBed t={t} lift={lift} think={think} />)} keys={[k(0, 400, 1300, 1.5), k(L(wo("09", "Resepnya")), 640, 1200, 1.2, 0, ease), k(L(le("09")) + 10, 680, 1150, 1.3, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·gudang + kucing", la("10") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const n = t > L(wo("10", "temen.")) - 4 ? 4 : t > L(wo("10", "Kucing")) ? 2 : 0;
  return (
    <Light v={NIGHT}>
      <Plate ph={A(<SetCats t={t} n={n} />)} keys={[k(0, 420, 1100, 1.3), k(L(wo("10", "Kucing")), 640, 1400, 1.25, 0, ease), k(L(le("10")) + 10, 700, 1450, 1.3, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·lapangan futsal digusur", la("11") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const doze = up(t, L(wo("11", "Tiap")), L(wo("11", "digusur.")) + 20);
  return (
    <Light v={{ ...DAY, a: -130 }}>
      <Plate ph={A(<SetFutsal t={t} doze={doze} />)} keys={[k(0, 540, 1300, 1.3), k(L(wo("11", "lapangan")), 540, 1200, 1.0, 0, ease), k(L(le("11")) + 10, 640, 1350, 1.2, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·papan nama salah", la("12") - 4, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...DAY, a: -120 }}>
      <Plate ph={A(<SetSign t={t} />)} keys={[k(0, 380, 800, 1.5), k(L(wo("12", "Ojek")), 540, 1000, 1.1, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·nyasar ke kuburan", wo("12", "Ojek") - 2, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ key: "#E8E8FF", shade: "#3A3A6A", a: -100, k: 0.7 }}>
      <Plate ph={A(<SetSign t={t} grave={1} />)} keys={[k(0, 540, 1300, 1.2), k(L(le("12")) + 10, 540, 1400, 1.35, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("kacau·pulang kelaparan", la("13") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const leave = interpolate(t, [L(wo("13", "pulang.")) - 6, L(SCENES.tolong.from)], [0, 1.2], clamp);
  return (
    <Light v={{ key: "#FFE0A0", shade: "#4A1A3A", a: -90, k: 0.8 }}>
      <Plate ph={A(<SetDining t={t} guests={1} leave={leave} mood="sad" />)} keys={[k(0, 540, 1450, 1.2), k(L(SCENES.tolong.from), 640, 1400, 1.1, 0, ease)]} enter="fade" />
    </Light>
  );
});

// ============================== TOLONG ==============================
shot("tolong·Joko pusing", SCENES.tolong.from, ({ L }) => {
  const t = useCurrentFrame();
  const helper = up(t, L(wo("14", "Sampai")), L(wo("14", "jual")));
  return (
    <Light v={{ ...DAY, a: -100 }}>
      <Plate ph={A(<SetDizzy t={t} helper={helper} />)} keys={[k(0, 400, 1000, 1.5), k(L(wo("14", "Sampai")), 540, 1150, 1.15, 0, ease), k(L(le("14")) + 10, 600, 1150, 1.2, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("tolong·tim membangun dapur", la("15") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const p = interpolate(t, [L(wo("15", "Dapur")) - 6, L(le("15"))], [0, 1], clamp);
  return (
    <Light v={{ ...DAY, a: -110 }}>
      <Plate ph={A(<SetBuild t={t} p={p} />)} keys={[k(0, 540, 1300, 1.2), k(L(le("15")) + 10, 540, 1150, 1.1, 0, ease)]} enter="fade" />
      <Dust color="#FFF4D8" o={0.4} seed="t15" />
    </Light>
  );
});

shot("tolong·semua dirapikan (turun ke gudang)", la("16") - 4, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...DAY, a: -120 }}>
      <Plate ph={A(<SetHouse t={t} busy={0.3} />)} keys={[k(0, 540, 1400, 1.5), k(L(wo("16", "tanah")), 540, 1500, 1.4, 0, ease), k(L(le("16")) + 10, 540, 500, 1.4, 0, ease)]} enter="fade" />
    </Light>
  );
});

shot("tolong·restoran hidup", la("17") - 4, ({ L }) => {
  const t = useCurrentFrame();
  return (
    <Light v={{ ...DAY, a: interpolate(t, [0, 200], [-140, -100]) }}>
      <Plate ph={A(<SetHouse t={t} busy={1} />)} keys={[k(0, 540, 700, 1.4), k(L(le("17")) + 10, 540, 960, 1.0, 0, ease)]} enter="fade" />
      <Dust color="#FFF4D8" o={0.4} seed="t17" />
    </Light>
  );
});

// ============================== TWIST ==============================
/** Bingkai jendela browser di atas restoran (koordinat set). */
const Browser: React.FC<{ o: number }> = ({ o }) =>
  o <= 0 ? null : (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
      <rect x={12} y={60} width={1056} height={1848} rx={40} fill="none" stroke="#1E2240" strokeWidth={14} />
      <path d="M12,100 Q12,60 52,60 L1028,60 Q1068,60 1068,100 L1068,150 L12,150 Z" fill="#1E2240" />
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c, i) => (
        <circle key={c} cx={60 + i * 40} cy={105} r={13} fill={c} />
      ))}
      <rect x={200} y={80} width={760} height={50} rx={25} fill="#2E3460" />
      <text x={580} y={115} textAnchor="middle" fontFamily={FONTS.body} fontSize={28} fill="#C9D2E6">
        rmjoko.com
      </text>
    </svg>
  );

const LABEL: Record<ZoneKey, [string, string]> = {
  dining: ["FRONTEND", "#3366FF"],
  kitchen: ["BACKEND", "#FF6B35"],
  lift: ["API", "#00B894"],
  storage: ["DATABASE", "#9B59FF"],
  sign: ["DOMAIN", "#E8473A"],
  land: ["SERVER", "#6A4A2A"],
};
/** Label pil di zona (koordinat set, ikut kamera). */
const Tag: React.FC<{ z: ZoneKey; o: number; text?: string; color?: string; dx?: number; dy?: number }> = ({ z, o, text, color, dx = 0, dy = 0 }) => {
  if (o <= 0.01) return null;
  const [name, c] = LABEL[z];
  const Z = ZONE[z];
  return (
    <div style={{ position: "absolute", left: Z.x + dx, top: Z.y + dy, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * o})`, opacity: Math.min(1, o * 1.4) }}>
      <div style={{ fontFamily: FONTS.heading, fontWeight: 900, fontSize: 56, color: "#fff", background: color ?? c, padding: "10px 34px", borderRadius: 999, border: "6px solid #fff", boxShadow: "0 10px 0 rgba(20,14,50,0.35)", whiteSpace: "nowrap", letterSpacing: 2 }}>{text ?? name}</div>
    </div>
  );
};

/** Kamera fokus zona (zoom sudah dikompres oleh Plate). */
const focus = (z: ZoneKey | null): [number, number, number] => (z ? [ZONE[z].x, ZONE[z].y, 2.2] : [540, 960, 1.0]);

shot("twist·restoran = website", SCENES.twist.from, ({ L }) => {
  const t = useCurrentFrame();
  const web = up(t, L(wo("18", "website.")) - 4, L(wo("18", "website.")) + 14);
  return (
    <Light v={{ ...DAY, a: -110 }}>
      <Plate ph={A(<SetHouse t={t} busy={1} />)} keys={[k(0, 540, 960, 1.2), k(L(le("18")) + 10, 540, 960, 1.0, 0, ease)]} enter="fade">
        <Browser o={web} />
      </Plate>
    </Light>
  );
});

/** Satu shot penjelasan: sorot zona yang sedang dibicarakan + label. */
const explain = (name: string, at: number, steps: { at: number; z: ZoneKey; text?: string; dx?: number; dy?: number }[], endAt: number, keep: ZoneKey[] = []) =>
  shot(name, at, ({ L }) => {
    const t = useCurrentFrame();
    let cur = -1;
    steps.forEach((s, i) => {
      if (t >= L(s.at) - 4) cur = i;
    });
    const z = cur >= 0 ? steps[cur].z : null;
    const keys: Key[] = [k(0, ...focus(steps[0].z))];
    steps.forEach((s, i) => i > 0 && keys.push(k(L(s.at) - 4, ...focus(steps[i - 1].z)), k(L(s.at) + 12, ...focus(s.z), 0, ease)));
    keys.push(k(L(endAt), ...focus(z), 0, ease));
    return (
      <Light v={{ ...DAY, a: -110 }}>
        <Plate ph={A(<SetHouse t={t} busy={1} dim={1} hi={z} />)} keys={keys} enter="fade">
          <Browser o={1} />
          {keep.map((kz) => (
            <Tag key={kz} z={kz} o={0.85} />
          ))}
          {steps.map((s, i) => (
            <Tag key={i} z={s.z} text={s.text} dx={s.dx} dy={s.dy} o={i === cur ? up(t, L(s.at) - 2, L(s.at) + 10) : i < cur && s.z !== z ? 0.85 : 0} />
          ))}
        </Plate>
      </Light>
    );
  });

explain("twist·frontend", la("19") - 4, [{ at: wo("19", "frontend."), z: "dining" }], le("19"));
explain("twist·backend", la("20") - 4, [{ at: wo("20", "backend."), z: "kitchen" }], le("20"));
explain("twist·API", la("21") - 4, [{ at: wo("21", "API."), z: "lift" }], le("21"));
explain(
  "twist·database, keamanan, server, domain",
  la("22") - 4,
  [
    { at: wo("22", "database."), z: "storage", dy: -200 },
    { at: wo("22", "keamanan."), z: "storage", text: "KEAMANAN", dy: -80 },
    { at: wo("22", "Tanahnya"), z: "land" },
    { at: wo("22", "papan"), z: "sign" },
  ],
  le("22"),
);

shot("twist·fullstack (semua label)", la("23") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const fs = up(t, L(wo("23", "fullstack.")) - 4, L(wo("23", "fullstack.")) + 12);
  const zs: ZoneKey[] = ["sign", "dining", "kitchen", "lift", "storage", "land"];
  return (
    <Light v={{ ...DAY, a: -110 }}>
      <Plate ph={A(<SetHouse t={t} busy={1} />)} keys={[k(0, 540, 960, 1.15), k(L(le("23")) + 10, 540, 960, 1.0, 0, ease)]} enter="fade">
        <Browser o={1} />
        {zs.map((z, i) => (
          <Tag key={z} z={z} dy={z === "storage" ? -175 : 0} o={up(t, ENTER + i * 5, ENTER + i * 5 + 10) * (1 - 0.4 * fs)} />
        ))}
        {fs > 0 && (
          <div style={{ position: "absolute", left: 540, top: 960, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * fs}) rotate(-4deg)`, opacity: fs }}>
            <div style={{ fontFamily: FONTS.heading, fontWeight: 900, fontSize: 120, color: "#fff", background: "linear-gradient(90deg,#3366FF,#00D4FF)", padding: "18px 60px", borderRadius: 40, border: "10px solid #fff", boxShadow: "0 16px 0 rgba(20,14,50,0.35)" }}>FULLSTACK</div>
          </div>
        )}
      </Plate>
    </Light>
  );
});

shot("twist·cantik tapi bikin lapar", la("24") - 4, ({ L }) => {
  const t = useCurrentFrame();
  const leave = interpolate(t, [L(wo("24", "Keren,")), L(le("24")) + 10], [0, 1.2], clamp);
  return (
    <Light v={{ key: "#FFE0A0", shade: "#4A1A3A", a: -90, k: 0.85 }}>
      <Plate ph={A(<SetDining t={t} guests={1} leave={leave} mood={leave > 0.1 ? "sad" : "grin"} />)} keys={[k(0, 540, 900, 1.3), k(L(le("24")) + 10, 540, 1300, 1.15, 0, ease)]} enter="fade" />
    </Light>
  );
});

// ============================== CTA ==============================
shot("cta·restoran digital jalan", SCENES.cta.from, ({ L }) => {
  const t = useCurrentFrame();
  const end = L(TOTAL_FRAMES);
  return (
    <Light v={{ ...DAY, a: interpolate(t, [0, end], [-150, -100]), k: interpolate(t, [end - 30, end], [1, 0.6], clamp) }}>
      <Plate ph={A(<SetHouse t={t} busy={1} />)} keys={[k(0, 540, 700, 1.5), k(L(la("26")), 540, 960, 1.0, 0, ease), k(end, 540, 960, 1.05)]} enter="fade">
        <Browser o={env(t, ENTER, ENTER + 20)} />
      </Plate>
      <Dust color="#FFF4D8" o={0.5} seed="cta" />
    </Light>
  );
});

// ---------------- reel ----------------
shots.sort((a, b) => a.at - b.at);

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

export const CUTS = () => shots.map((s) => ({ at: s.at, name: s.name }));
