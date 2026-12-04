// SFX ringan & lucu: whoosh halus di tiap potongan, pop/tick di momen komedi, shimmer di label penjelasan.
import { CUTS, la, wo } from "./film";
import { SCENES, SceneKey } from "./theme";

export const sfxCues = (): [number, string, number][] => {
  const c: [number, string, number][] = [];
  CUTS().forEach(({ at }, i) => i > 0 && c.push([at - 4, "whoosh.wav", 0.18]));
  c.push([wo("02", "megah") - 2, "shimmer.wav", 0.45], [la("03") + 2, "pop.wav", 0.45], [la("04"), "typing.wav", 0.3], [la("04") + 2, "pop.wav", 0.45]);
  c.push([wo("05", "Lampu") - 2, "shimmer.wav", 0.35], [wo("05", "menu") - 2, "riser.wav", 0.25]);
  c.push([wo("06", "lupa") - 2, "impact.wav", 0.55]);
  c.push([wo("07", "lari") - 2, "servo.wav", 0.35]);
  [0, 1].forEach((n) => c.push([wo("08", "bakar,", n) - 2, "pop.wav", 0.4]));
  c.push([wo("08", "bakar!") - 2, "impact.wav", 0.4]);
  c.push([wo("09", "kambing") - 2, "pop.wav", 0.4], [wo("10", "temen.") - 2, "pop.wav", 0.4]);
  c.push([wo("11", "digusur.") - 4, "metal-hit.wav", 0.45], [wo("12", "kuburan.") - 2, "glitch.wav", 0.3]);
  c.push([wo("13", "Kelaparan.") - 2, "heartbeat.wav", 0.3]);
  c.push([wo("14", "jual") - 2, "shimmer.wav", 0.45]);
  ["Dapur", "koki", "pelayan"].forEach((w) => c.push([wo("15", w) - 2, "tick.wav", 0.45]));
  ["Gudang", "resep", "pintu", "tanah", "papan"].forEach((w) => c.push([wo("16", w) - 2, "tick.wav", 0.4]));
  c.push([wo("17", "Cepat,") - 2, "shimmer.wav", 0.4]);
  c.push([SCENES.twist.from - 10, "riser.wav", 0.4], [wo("18", "website.") - 3, "impact.wav", 0.5]);
  c.push([wo("19", "frontend.") - 2, "pop.wav", 0.5], [wo("20", "backend.") - 2, "pop.wav", 0.5], [wo("21", "API.") - 2, "pop.wav", 0.5]);
  ["database.", "keamanan.", "Tanahnya", "papan"].forEach((w) => c.push([wo("22", w) - 2, "pop.wav", 0.45]));
  c.push([wo("23", "fullstack.") - 3, "shimmer.wav", 0.6], [wo("23", "fullstack.") - 3, "impact.wav", 0.35]);
  c.push([wo("24", "lapar.") - 2, "heartbeat.wav", 0.25], [la("25") - 4, "shimmer.wav", 0.35]);
  return c;
};

export const BEDS: Record<SceneKey, [string, number]> = {
  mimpi: ["bed-dawn.wav", 0.22],
  kacau: ["bed-wind.wav", 0.12],
  tolong: ["bed-dawn.wav", 0.22],
  twist: ["bed-reactor.wav", 0.18],
  cta: ["bed-dawn.wav", 0.2],
};
