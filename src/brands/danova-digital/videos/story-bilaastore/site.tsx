// ============================================================
// Layar di dalam HP (semua timing = frame lokal scene pemanggil)
//   Poster, CanvaEditor, StoryView        — rutinitas lama Bila
//   SiteCatalog, SiteDetail, WaChat       — website BilaaStore -> WhatsApp
//   WaInbox                               — chat order yang masuk ke WA Bila
// Identitas BilaaStore di mockup: krem + navy + aksen amber.
// ============================================================

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BilaAvatar } from "./characters";
import { B, H, PRODUCTS, STORE, STORE_URL, T, clamp, ease, easeOut, shadow } from "./theme";
import { BrandLogo, Check, popStyle, rise, useIn, usePop } from "./ui";

const STORE_BG = "#FBF6EF";

/** Poster promo buatan Bila. at: frame mulai [judul, daftar, catatan, tombol]. */
export const Poster: React.FC<{ width: number; at?: number[]; style?: React.CSSProperties }> = ({ width, at = [-99, -99, -99, -99], style }) => {
  const u = width / 400;
  const p0 = useIn(at[0]);
  const p1 = useIn(at[1]);
  const p2 = useIn(at[2]);
  const p3 = usePop(at[3]);
  return (
    <div style={{ position: "relative", width, height: width * 1.6, borderRadius: 24 * u, overflow: "hidden", background: `linear-gradient(170deg, ${T.navy3} 0%, ${T.navy2} 55%, ${T.navy} 100%)`, ...style }}>
      <div style={{ position: "absolute", right: -70 * u, top: -70 * u, width: 240 * u, height: 240 * u, borderRadius: 999, background: "rgba(56,214,255,.14)" }} />
      <div style={{ position: "absolute", left: 30 * u, top: 40 * u, right: 30 * u, ...rise(p0, 30 * u) }}>
        <div style={{ fontFamily: B, fontWeight: 700, fontSize: 19 * u, color: T.amber, letterSpacing: 3 * u }}>OPEN ORDER · {STORE.toUpperCase()}</div>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 56 * u, lineHeight: 1, color: T.white, marginTop: 10 * u }}>
          Akun
          <br />
          Premium
        </div>
      </div>
      <div style={{ position: "absolute", left: 26 * u, right: 26 * u, top: 196 * u, display: "flex", flexDirection: "column", gap: 10 * u, ...rise(p1, 40 * u) }}>
        {PRODUCTS.slice(0, 4).map((p) => (
          <div key={p.key} style={{ display: "flex", alignItems: "center", gap: 12 * u, background: "rgba(255,255,255,.96)", borderRadius: 14 * u, padding: `${8 * u}px ${12 * u}px` }}>
            <BrandLogo name={p.key} size={40 * u} />
            <div style={{ flex: 1, fontFamily: H, fontWeight: 700, fontSize: 22 * u, color: T.ink }}>{p.name}</div>
            <div style={{ fontFamily: H, fontWeight: 800, fontSize: 22 * u, color: T.navy3 }}>{p.price}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 84 * u, display: "flex", justifyContent: "center", ...popStyle(p3) }}>
        <div style={{ padding: `${12 * u}px ${28 * u}px`, borderRadius: 99, background: T.amber, fontFamily: H, fontWeight: 800, fontSize: 24 * u, color: T.ink }}>Order via DM</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 34 * u, textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 18 * u, color: "rgba(255,255,255,.75)", ...rise(p2, 10) }}>
        Garansi full · Proses 5 menit
      </div>
    </div>
  );
};

export const CanvaEditor: React.FC<{ poster: number[] }> = ({ poster }) => (
  <div style={{ position: "absolute", inset: 0, background: "#EDEFF5" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 128, background: "linear-gradient(90deg,#00C4CC,#7D2AE8)", display: "flex", alignItems: "flex-end", padding: "0 22px 18px", gap: 14 }}>
      <BrandLogo name="canva" size={52} style={{ boxShadow: "none", border: "2px solid rgba(255,255,255,.6)" }} />
      <div style={{ fontFamily: H, fontWeight: 700, fontSize: 24, color: T.white, paddingBottom: 10 }}>Poster Story · 1080×1920</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, display: "flex", justifyContent: "center" }}>
      <Poster width={340} at={poster} style={{ boxShadow: shadow(16, 0.15) }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 110, background: T.white, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
      {["Template", "Teks", "Elemen", "Upload"].map((s) => (
        <div key={s} style={{ textAlign: "center", fontFamily: B, fontWeight: 600, fontSize: 17, color: T.sub }}>
          <div style={{ width: 36, height: 36, margin: "0 auto 6px", borderRadius: 10, background: "#E3E6EF" }} />
          {s}
        </div>
      ))}
    </div>
  </div>
);

export const StoryView: React.FC<{ at: number; width: number }> = ({ at, width }) => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame - at, [0, 150], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#0B0B10" }}>
      <div style={{ position: "absolute", left: 16, right: 16, top: 48, height: 5, borderRadius: 9, background: "rgba(255,255,255,.3)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${bar * 100}%`, background: T.white }} />
      </div>
      <div style={{ position: "absolute", left: 18, top: 68, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: 3, borderRadius: 99, background: "linear-gradient(45deg,#FDF497,#FD5949,#D6249F)" }}>
          <BilaAvatar size={48} bg={T.white} />
        </div>
        <div style={{ fontFamily: H, fontWeight: 700, fontSize: 21, color: T.white }}>
          bilaastore <span style={{ fontFamily: B, fontWeight: 500, color: "rgba(255,255,255,.6)" }}>· 1 dtk</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 140, display: "flex", justifyContent: "center" }}>
        <Poster width={width - 40} />
      </div>
    </div>
  );
};

export const UploadSheet: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const o = interpolate(frame, [at - 2, at, at + 18, at + 22], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: "42%", padding: 24, borderRadius: 24, background: T.white, boxShadow: shadow(20, 0.2), opacity: o }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: H, fontWeight: 700, fontSize: 24, color: T.ink, marginBottom: 14 }}>
        <BrandLogo name="instagram" size={40} /> Membagikan ke story… {Math.round(p * 100)}%
      </div>
      <div style={{ height: 12, borderRadius: 9, background: T.ice, overflow: "hidden" }}>
        <div style={{ width: `${p * 100}%`, height: "100%", background: T.blue }} />
      </div>
    </div>
  );
};

const SiteHeader: React.FC<{ u: number }> = ({ u }) => (
  <div style={{ padding: `${60 * u}px ${24 * u}px ${16 * u}px`, background: T.white, borderBottom: `1px solid ${T.line}` }}>
    <div style={{ fontFamily: B, fontSize: 15 * u, color: T.faint, textAlign: "center", marginBottom: 12 * u }}>{STORE_URL}</div>
    <div style={{ display: "flex", alignItems: "center", gap: 12 * u }}>
      <div style={{ width: 46 * u, height: 46 * u, borderRadius: 14 * u, background: T.navy2, display: "flex", alignItems: "center", justifyContent: "center", color: T.amber, fontFamily: H, fontWeight: 800, fontSize: 26 * u }}>B</div>
      <div style={{ fontFamily: H, fontWeight: 800, fontSize: 29 * u, color: T.ink, flex: 1 }}>
        Bilaa<span style={{ color: T.amberDeep }}>Store</span>
      </div>
      <BrandLogo name="whatsapp" size={42 * u} round />
    </div>
  </div>
);

export const SiteCatalog: React.FC<{ width: number; tilesAt: number[]; tapIndex?: number; tapAt?: number }> = ({ width, tilesAt, tapIndex = 0, tapAt = 99999 }) => {
  const frame = useCurrentFrame();
  const u = width / 474;
  const heroP = useIn(tilesAt[0] - 12);
  return (
    <div style={{ position: "absolute", inset: 0, background: STORE_BG }}>
      <SiteHeader u={u} />
      <div style={{ padding: `${20 * u}px ${24 * u}px 0`, ...rise(heroP, 20) }}>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 33 * u, lineHeight: 1.1, color: T.ink }}>
          Akun premium,
          <br />
          <span style={{ color: T.amberDeep }}>siap kapan aja.</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 * u, padding: `${20 * u}px ${24 * u}px` }}>
        {PRODUCTS.map((p, i) => {
          const at = tilesAt[i] ?? tilesAt[tilesAt.length - 1];
          const pp = interpolate(frame, [at, at + 12], [0, 1], { ...clamp, easing: easeOut });
          const sel = i === tapIndex && frame >= tapAt;
          const press = i === tapIndex ? interpolate(frame, [tapAt, tapAt + 4, tapAt + 10], [1, 0.94, 1], clamp) : 1;
          return (
            <div
              key={p.key}
              style={{
                background: T.white,
                borderRadius: 20 * u,
                padding: 16 * u,
                boxShadow: shadow(6, 0.05),
                border: sel ? `${3 * u}px solid ${T.amber}` : `1px solid ${T.line}`,
                opacity: pp,
                transform: `translateY(${(1 - pp) * 40}px) scale(${(0.92 + pp * 0.08) * press})`,
              }}
            >
              <BrandLogo name={p.key} size={60 * u} />
              <div style={{ fontFamily: H, fontWeight: 700, fontSize: 21 * u, color: T.ink, marginTop: 10 * u, whiteSpace: "nowrap" }}>{p.name}</div>
              <div style={{ fontFamily: B, fontSize: 15 * u, color: T.sub }}>{p.plan}</div>
              <div style={{ fontFamily: H, fontWeight: 800, fontSize: 20 * u, color: T.navy3, marginTop: 6 * u }}>{p.price}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SiteDetail: React.FC<{ width: number; hl: [number, number, number]; btnAt: [number, number]; tapAt: number }> = ({ width, hl, btnAt, tapAt }) => {
  const frame = useCurrentFrame();
  const u = width / 474;
  const p = PRODUCTS[0];
  const rows: [string, string, number][] = [
    ["Durasi", p.dur, hl[0]],
    ["Harga", "Rp25.000", hl[1]],
    ["Garansi", "Full selama aktif", hl[2]],
  ];
  const btn = (label: string, at: number, primary: boolean) => {
    const on = interpolate(frame, [at, at + 8], [0, 1], clamp);
    const press = primary ? interpolate(frame, [tapAt, tapAt + 4, tapAt + 10], [1, 0.92, 1], clamp) : 1;
    return (
      <div
        style={{
          flex: primary ? 1.5 : 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10 * u,
          padding: `${18 * u}px 0`,
          borderRadius: 18 * u,
          background: primary ? T.green : T.white,
          border: primary ? "none" : `${2 * u}px solid ${T.line}`,
          color: primary ? T.white : T.ink,
          fontFamily: H,
          fontWeight: 700,
          fontSize: 20 * u,
          transform: `scale(${press})`,
          boxShadow: on > 0 ? `0 0 0 ${on * 7 * u}px ${primary ? "rgba(37,211,102,.25)" : "rgba(37,99,255,.18)"}` : undefined,
        }}
      >
        {primary && (
          <svg width={26 * u} height={26 * u} viewBox="0 0 24 24">
            <path d={"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"} fill="rgba(255,255,255,.25)" />
          </svg>
        )}
        {label}
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", inset: 0, background: STORE_BG }}>
      <SiteHeader u={u} />
      <div style={{ padding: `${22 * u}px ${24 * u}px` }}>
        <div style={{ height: 190 * u, borderRadius: 24 * u, background: "linear-gradient(140deg,#1A1A1A 0%,#000 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <BrandLogo name="netflix" size={120 * u} style={{ boxShadow: "none" }} />
        </div>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 33 * u, color: T.ink, marginTop: 18 * u }}>
          {p.name} {p.plan}
        </div>
        <div style={{ fontFamily: B, fontSize: 17 * u, color: T.sub, marginTop: 4 * u }}>Akun sharing · aktif dalam 5 menit</div>
        <div style={{ marginTop: 18 * u, display: "flex", flexDirection: "column", gap: 10 * u }}>
          {rows.map(([k, v, at]) => {
            const h = interpolate(frame, [at, at + 8], [0, 1], clamp);
            return (
              <div
                key={k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12 * u,
                  padding: `${14 * u}px ${16 * u}px`,
                  borderRadius: 16 * u,
                  background: h > 0.5 ? "#FFF3DA" : T.white,
                  border: `${2 * u}px solid ${h > 0.5 ? T.amber : T.line}`,
                  transform: `scale(${1 + h * 0.03 * (1 - Math.min(1, (frame - at) / 24))})`,
                }}
              >
                <Check size={30 * u} bg={h > 0.5 ? T.amberDeep : T.faint} />
                <div style={{ fontFamily: B, fontWeight: 600, fontSize: 19 * u, color: T.sub, width: 110 * u }}>{k}</div>
                <div style={{ fontFamily: H, fontWeight: 700, fontSize: 21 * u, color: T.ink }}>{v}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 24 * u, right: 24 * u, bottom: 30 * u, display: "flex", gap: 12 * u }}>
        {btn("Tanya dulu", btnAt[0], false)}
        {btn("Beli via WhatsApp", btnAt[1], true)}
      </div>
    </div>
  );
};

const WA_WALL: React.CSSProperties = {
  background: "#EFE7DD",
  backgroundImage:
    "radial-gradient(rgba(120,100,80,.07) 2px, transparent 2.5px), radial-gradient(rgba(120,100,80,.05) 1.5px, transparent 2px)",
  backgroundSize: "34px 34px, 22px 22px",
  backgroundPosition: "0 0, 11px 11px",
};

const WaHeader: React.FC<{ u: number; title: string; sub: string }> = ({ u, title, sub }) => (
  <div style={{ padding: `${58 * u}px ${18 * u}px ${14 * u}px ${10 * u}px`, background: "#075E54", display: "flex", alignItems: "center", gap: 12 * u }}>
    <svg width={26 * u} height={26 * u} viewBox="0 0 24 24">
      <path d="M15 5l-7 7 7 7" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <BilaAvatar size={50 * u} bg={T.sand} />
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: H, fontWeight: 700, fontSize: 23 * u, color: T.white }}>{title}</div>
      <div style={{ fontFamily: B, fontSize: 16 * u, color: "rgba(255,255,255,.8)" }}>{sub}</div>
    </div>
    <svg width={30 * u} height={30 * u} viewBox="0 0 24 24">
      <rect x={2} y={6} width={13} height={12} rx={3} fill="#fff" />
      <path d="M16 10l6-3v10l-6-3z" fill="#fff" />
    </svg>
    <svg width={26 * u} height={26 * u} viewBox="0 0 24 24" style={{ marginLeft: 10 * u }}>
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" fill="#fff" />
    </svg>
  </div>
);

export const WaChat: React.FC<{ width: number; at: number }> = ({ width, at }) => {
  const frame = useCurrentFrame();
  const u = width / 474;
  const typed = "Halo Kak Bila, mau order Netflix Premium 1 bulan ya";
  const n = Math.floor(interpolate(frame, [at + 6, at + 38], [0, typed.length], clamp));
  const sent = frame > at + 46;
  const sendP = usePop(at + 46);
  const replyP = usePop(at + 70);
  return (
    <div style={{ position: "absolute", inset: 0, ...WA_WALL }}>
      <WaHeader u={u} title={STORE} sub="online" />
      <div style={{ padding: `${24 * u}px ${18 * u}px`, display: "flex", flexDirection: "column", gap: 14 * u }}>
        <div style={{ alignSelf: "center", fontFamily: B, fontWeight: 600, fontSize: 14 * u, color: T.sub, background: "#E1F2FB", borderRadius: 8 * u, padding: `${5 * u}px ${12 * u}px` }}>HARI INI</div>
        <div style={{ alignSelf: "center", textAlign: "center", fontFamily: B, fontSize: 14 * u, color: "#7A6A3A", background: "#FFF3C4", borderRadius: 8 * u, padding: `${6 * u}px ${12 * u}px`, maxWidth: "86%" }}>Pesan dari tombol WhatsApp di {STORE_URL}</div>
        {sent && (
          <div style={{ alignSelf: "flex-end", maxWidth: "82%", background: "#D9FDD3", borderRadius: `${16 * u}px ${4 * u}px ${16 * u}px ${16 * u}px`, padding: `${14 * u}px ${16 * u}px`, fontFamily: B, fontSize: 20 * u, color: T.ink, ...popStyle(sendP), transformOrigin: "100% 100%" }}>
            {typed}
            <div style={{ textAlign: "right", fontSize: 13 * u, color: "#34B7F1", marginTop: 4 * u }}>09.12 ✓✓</div>
          </div>
        )}
        {frame > at + 70 && (
          <div style={{ alignSelf: "flex-start", maxWidth: "80%", background: T.white, borderRadius: `${4 * u}px ${16 * u}px ${16 * u}px ${16 * u}px`, padding: `${14 * u}px ${16 * u}px`, fontFamily: B, fontSize: 20 * u, color: T.ink, ...popStyle(replyP), transformOrigin: "0 100%" }}>
            Siap kak! Ini detail pembayarannya ya.
          </div>
        )}
      </div>
      <div style={{ position: "absolute", left: 14 * u, right: 14 * u, bottom: 22 * u, display: "flex", gap: 10 * u, alignItems: "center" }}>
        <div style={{ flex: 1, minHeight: 56 * u, borderRadius: 30 * u, background: T.white, padding: `${14 * u}px ${18 * u}px`, fontFamily: B, fontSize: 18 * u, color: sent ? T.faint : T.ink, lineHeight: 1.3 }}>
          {sent ? "Ketik pesan" : typed.slice(0, n)}
          {!sent && <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: T.greenDeep }}>|</span>}
        </div>
        <BrandLogo name="whatsapp" size={56 * u} round />
      </div>
    </div>
  );
};

const Anon: React.FC<{ size: number; bg?: string }> = ({ size, bg = "#C7CFDB" }) => (
  <div style={{ width: size, height: size, borderRadius: 99, background: bg, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
    <svg width={size * 0.82} height={size * 0.82} viewBox="0 0 24 24">
      <circle cx={12} cy={9} r={4.4} fill="#FFFFFF" />
      <path d="M3 24c.6-5 4.3-8 9-8s8.4 3 9 8z" fill="#FFFFFF" />
    </svg>
  </div>
);

/** Daftar chat WA Bila: order dari website masuk di atas chat lama. */
export const WaInbox: React.FC<{ width: number; at: number[] }> = ({ width, at }) => {
  const frame = useCurrentFrame();
  const u = width / 474;
  const fresh = [
    { n: "Rina", m: "Kak, mau Netflix 1 bulan", t: "09.12" },
    { n: "Dimas", m: "Spotify Premium masih ada?", t: "09.20" },
    { n: "Sari", m: "Order Canva Pro 1 bulan ya", t: "09.31" },
    { n: "Yoga", m: "YouTube Premium 3 bulan bisa?", t: "09.47" },
  ];
  const old = [
    { n: "Mama", m: "Jangan lupa makan ya nak", t: "Kemarin" },
    { n: "Grup Arisan RT 05", m: "Bu Ani: Besok kumpul jam 4", t: "Kemarin" },
    { n: "Nadia", m: "Makasih kak, akunnya aman", t: "Senin" },
    { n: "Supplier Akun", m: "Stok Netflix ready 20", t: "Senin" },
  ];
  const n = fresh.filter((_, i) => frame >= (at[i] ?? 99999)).length;
  const row = (c: { n: string; m: string; t: string }, isNew: boolean, p = 1, key = "") => (
    <div key={key} style={{ display: "flex", alignItems: "center", gap: 14 * u, padding: `${15 * u}px ${20 * u}px`, borderBottom: `1px solid #EEF1F4`, background: isNew && p < 1 ? "#E7FBEC" : T.white, opacity: p, transform: `translateY(${(1 - p) * -24}px)` }}>
      <Anon size={54 * u} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: H, fontWeight: 700, fontSize: 21 * u, color: T.ink }}>{c.n}</span>
          <span style={{ fontFamily: B, fontSize: 14 * u, color: isNew ? T.green : T.faint }}>{c.t}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 * u }}>
          <div style={{ flex: 1, fontFamily: B, fontSize: 17 * u, color: isNew ? T.ink : T.sub, fontWeight: isNew ? 600 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.m}</div>
          {isNew && <div style={{ minWidth: 24 * u, height: 24 * u, borderRadius: 99, background: T.green, color: T.white, fontFamily: B, fontWeight: 700, fontSize: 14 * u, display: "flex", alignItems: "center", justifyContent: "center" }}>1</div>}
        </div>
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: T.white }}>
      <div style={{ padding: `${58 * u}px ${22 * u}px ${12 * u}px`, background: "#075E54" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: H, fontWeight: 800, fontSize: 28 * u, color: T.white }}>WhatsApp</div>
          <div style={{ minWidth: 30 * u, height: 30 * u, padding: `0 ${8 * u}px`, borderRadius: 99, background: T.green, color: T.white, fontFamily: B, fontWeight: 700, fontSize: 16 * u, display: "flex", alignItems: "center", justifyContent: "center", opacity: n ? 1 : 0 }}>{n}</div>
        </div>
        <div style={{ display: "flex", gap: 22 * u, marginTop: 14 * u, fontFamily: B, fontWeight: 700, fontSize: 16 * u, color: "rgba(255,255,255,.7)" }}>
          <span style={{ color: T.white, borderBottom: `3px solid ${T.white}`, paddingBottom: 6 * u }}>CHAT</span>
          <span>STATUS</span>
          <span>PANGGILAN</span>
        </div>
      </div>
      {fresh
        .map((c, i) => ({ c, i, p: interpolate(frame, [at[i] ?? 99999, (at[i] ?? 99999) + 10], [0, 1], { ...clamp, easing: easeOut }) }))
        .filter((x) => x.p > 0)
        .reverse()
        .map((x) => row(x.c, true, x.p, `f${x.i}`))}
      {old.map((c, i) => row(c, false, 1, `o${i}`))}
    </div>
  );
};
