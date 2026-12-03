# Prompt Gemini — aset visual "AI: Jarvis atau Ultron?"

Tujuan: karakter 2D berkualitas ilustrasi (bukan SVG blok) dengan cahaya yang konsisten. Hasilkan **satu per satu**, lalu simpan di
`public/brands/danova-digital/images/ai-ultron/gemini/` dan isi nama berkasnya di `src/brands/danova-digital/videos/ai-ultron/art.ts`.
Selama `art.ts` kosong, video memakai ilustrasi bawaan.

## Aturan umum (tempel di awal SETIAP prompt)

> Stylized 2D cinematic illustration, painterly flat shading with soft rim light, bold readable silhouette, consistent
> light direction from the upper-left (warm key light) and a cool/colored rim light from the right. Full body, front 3/4 view,
> standing pose, centered, feet visible. Transparent background (PNG, alpha), no ground shadow, no text, no watermark.
> Portrait canvas 1024x1792. Realistic proportions (adult human ≈ 7 heads tall), clean edges suitable for compositing.
> Original character design inspired by the reference description only; do not copy any logo or actor's likeness.

Catatan hak cipta: Iron Man, Ultron, Vision, Hulkbuster, JARVIS adalah karakter Marvel. Untuk konten publik, minta
Gemini "desain terinspirasi" (bukan salinan persis) dan jangan memakai wajah aktor. Tony Stark: pakai desain pria berjanggut
tipis generik, bukan wajah Robert Downey Jr.

## Karakter (nama berkas -> prompt khusus)

| Berkas | Prompt khusus (tempel setelah aturan umum) |
|---|---|
| `ultron.png` | Towering silver-pewter humanoid robot, domed helmet with a central ridge, two curved antennae on the sides, glowing red slanted eyes and a red-lit mouth grille, spiked shoulder pauldrons and knuckle spikes, ribbed segmented abdomen, red chevron glow on the chest, torn crimson cape. Menacing but elegant. Red under-light on the face. |
| `ironman.png` | Red-and-gold powered armor suit, glowing white-blue arc reactor on chest, white glowing eye slits, right palm raised with a repulsor glowing, left arm relaxed. Metallic reflections with warm key light. |
| `hulkbuster.png` | Massive bulky red-and-gold heavy armor (2.2x width of a normal suit), gold belt, shoulder pistons, three glowing orbs on the knees and chest, small gold helmet sunk between huge shoulders. Industrial wear and scratches. |
| `vision.png` | Android with crimson-red skin and a yellow gem on the forehead, grey skull cap, teal-green bodysuit with red shoulder panels, gold V-shaped collar, copper gauntlets, long cream cape with gold geometric stripes, maroon boots. Calm serene expression. |
| `tony.png` | Charming middle-aged man, short dark hair, trimmed goatee, warm confident smile, grey glen-plaid blazer over a white shirt with a slim black tie, dark trousers, hands relaxed (one hand gesturing). Generic likeness only. |
| `jarvis.png` | Friendly floating AI companion robot: round blue helmet-like head with a dark visor showing smiling cyan eyes, golden halo ring above the head, small bow-tie collar, glowing gold chest core, no legs (hover thruster glow). 1024x1024. |
| `kita.png` | Everyman viewer character: young Indonesian person, brown hair, blue (#3366FF) sweater, dark trousers and sneakers, expressive face. Neutral pose with arms slightly out. |

## Latar (opsional, 1080x1920, JPG/PNG, tanpa karakter)

1. **Kamar 2008 malam** — cozy teen room, warm lamp, CRT TV glow, night window with moon, soft volumetric light, shallow depth of field.
2. **Bengkel Tony** — high-tech workshop, hanging lamps, shelves of parts, warm amber vs teal shadows, dust in light beams.
3. **Studio terang 2026** — bright modern workspace, large window with sunlight shafts, plants, bokeh background.
4. **Panggung AI** — dark violet stage, curtains, three spotlight cones, reflective floor.
5. **Kota hancur merah** — ruined skyline under a red stormy sky, ominous glow, low-angle perspective.
6. **Kota malam** — night city skyline, lit windows, magenta horizon haze, rain mist.
7. **Lab AI** — cool cyan lab with server racks, floating light particles.
8. **Fajar** — sunrise over hills, golden rim light, calm hope.
9. **Senja berbintang** — dusk gradient sky, stars, crescent moon.

## Tips supaya konsisten

- Gunakan satu percakapan Gemini, minta "keep the exact same art style as the previous image".
- Minta varian pose terpisah bila perlu animasi (lengan terangkat, bicara) — nanti diganti per-frame lewat `art.ts`.
- Cek tepi alpha: hindari halo putih; minta "clean alpha matte, no fringing".
