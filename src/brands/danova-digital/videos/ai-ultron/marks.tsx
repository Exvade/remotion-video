import React from "react";
import { Img, interpolate, useCurrentFrame } from "remotion";
import { brandFile } from "../../../../shared/assets";
import { FONTS } from "../../fonts";
import { SAFE, clamp } from "./theme";

// Logo ASLI Danova (dari danova-design/assets/logo): wordmark putih untuk latar gelap, favicon "D" biru.
export const LOGO_WHITE = brandFile("danova-digital", "logo/DanovaWhite.png");
export const LOGO_FAVICON = brandFile("danova-digital", "logo/DanovaFavicon.png");
export const SITE = "www.danovadigital.com";
const WORDMARK_RATIO = 2529 / 524;

/** Aturan header danova-design: logo kiri atas, ikon globe + alamat web kanan atas. Selalu ada. */
export const Header: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 18], [0, 1], clamp);
  const top = SAFE.top + 4;
  const h = 46;
  return (
    <div style={{ opacity: o }}>
      <Img src={LOGO_WHITE} style={{ position: "absolute", left: 120, top: top + 4, height: h, width: h * WORDMARK_RATIO, filter: "drop-shadow(0 3px 12px rgba(0,0,0,0.6))" }} />
      <div style={{ position: "absolute", right: 120, top, height: 54, display: "flex", alignItems: "center", gap: 10, fontFamily: FONTS.heading, fontWeight: 500, fontSize: 25, color: "rgba(255,255,255,0.92)", textShadow: "0 3px 12px rgba(0,0,0,0.7)" }}>
        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#9DB8FF" strokeWidth={2} strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg>
        {SITE}
      </div>
    </div>
  );
};

/** Watermark bawah-tengah: favicon asli, kecil, opacity 50%. */
export const Watermark: React.FC = () => (
  <Img src={LOGO_FAVICON} style={{ position: "absolute", bottom: 40, left: 540 - 20, width: 40, height: 40, borderRadius: 10, opacity: 0.5 }} />
);

/** Logo penutup (CTA): wordmark asli. */
export const CtaLogo: React.FC<{ height?: number }> = ({ height = 96 }) => <Img src={LOGO_WHITE} style={{ height, width: height * WORDMARK_RATIO }} />;
