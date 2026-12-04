// SFX & bed ambient v7: whoosh di setiap whip-pan, hit/sting di momen cahaya utama.
import { CUTS, la, wo } from "./film";
import { SCENES, SceneKey } from "./theme";

export const sfxCues = (): [number, string, number][] => {
  const c: [number, string, number][] = [];
  CUTS().forEach(({ at }, i) => i > 0 && c.push([at - 6, "whoosh.wav", 0.4]));
  c.push([0, "heartbeat.wav", 0.35], [wo("01", "Iron") - 4, "boot.wav", 0.6], [wo("01", "Jarvis.") - 6, "shimmer.wav", 0.55], [wo("02", "kita") - 4, "servo.wav", 0.35]);
  ["03", "04", "05"].forEach((id) => c.push([la(id) - 4, "boot.wav", 0.45]));
  ["Nulis", "ngoding", "desain", "riset", "terjemah", "bikin", "belajar"].forEach((w) => c.push([wo("06", w) - 3, "tick.wav", 0.5]));
  c.push([wo("07", "sekarang") - 2, "riser.wav", 0.45]);
  ["ChatGPT", "Claude"].forEach((w) => c.push([wo("09", w) - 4, "pop.wav", 0.45], [wo("09", w) - 4, "shimmer.wav", 0.2]));
  ["Gemini", "DeepSeek"].forEach((w) => c.push([wo("10", w) - 4, "pop.wav", 0.45], [wo("10", w) - 4, "shimmer.wav", 0.2]));
  ["Grok", "Copilot", "Perplexity"].forEach((w) => c.push([wo("11", w) - 4, "pop.wav", 0.45]));
  c.push([SCENES.ultron.from - 20, "riser.wav", 0.55], [SCENES.ultron.from + 2, "sting-ultron.wav", 0.8]);
  c.push([wo("12", "berubah") - 4, "glitch.wav", 0.6], [wo("12", "berubah"), "alarm.wav", 0.25]);
  c.push([wo("13", "Ultron") - 3, "servo.wav", 0.6], [wo("13", "Ultron") - 2, "metal-hit.wav", 0.55]);
  c.push([wo("14", "Ancaman") - 4, "metal-hit.wav", 0.5], [wo("14", "manusia.") - 2, "impact.wav", 0.85], [wo("14", "manusia.") - 2, "heartbeat.wav", 0.5]);
  c.push([SCENES.ask.from + 28, "impact.wav", 0.45], [wo("15", "Ultron?") - 4, "glitch.wav", 0.5], [la("16"), "heartbeat.wav", 0.45]);
  ["18", "19", "20"].forEach((id) => c.push([la(id) - 6, "boot.wav", 0.35]));
  c.push([wo("20", "tangan") - 4, "shimmer.wav", 0.5], [la("21") - 4, "alarm.wav", 0.3], [la("21") - 4, "glitch.wav", 0.4]);
  ["jelas", "ketat", "kritis"].forEach((w) => c.push([wo("22", w), "shimmer.wav", 0.4]));
  c.push([wo("23", "Tony") - 6, "impact.wav", 0.45], [wo("23", "Tony") - 6, "shimmer.wav", 0.6]);
  c.push([wo("24", "Jarvis,") - 3, "shimmer.wav", 0.4], [wo("24", "Ultron?") - 3, "sting-ultron.wav", 0.35], [la("25") - 6, "shimmer.wav", 0.4]);
  return c;
};

/** Bed ambient per scene (loop, di bawah VO). */
export const BEDS: Record<SceneKey, [string, number]> = {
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
