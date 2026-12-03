// ============================================================
// Aset karakter/latar buatan Gemini. Taruh PNG transparan di
// public/brands/danova-digital/images/ai-ultron/gemini/ lalu isi nama berkasnya di sini.
// Selama kosong (undefined), video memakai ilustrasi SVG bawaan (refs.tsx). Prompt: scripts/danova-digital/ai-ultron-gemini-prompts.md
// ============================================================
export type ArtKey = "ultron" | "ironman" | "hulkbuster" | "vision" | "tony" | "jarvis" | "kita";

export const GEMINI_ART: Record<ArtKey, string | undefined> = {
  ultron: undefined, // contoh: "ultron.png"
  ironman: undefined,
  hulkbuster: undefined,
  vision: undefined,
  tony: undefined,
  jarvis: undefined,
  kita: undefined,
};
