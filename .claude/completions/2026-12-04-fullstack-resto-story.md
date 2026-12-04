# 2026-12-04 — Video "Restoran Pak Joko" (fullstack website dalam cerita)

Branch `feat/fullstack-resto-story` (dibuat dari `feat/ai-jarvis-vs-ultron` untuk memakai mesin visualnya).

- Naskah: `scripts/danova-digital/fullstack-resto-naskah.md` (26 baris, 5 babak: mimpi, kacau, tolong, twist, cta).
- VO: `fullstack-resto-vo.py` — edge-tts, narator Ardi, Pak Joko = Ardi pitch +22Hz, AI = Gadis. Output `audio/fullstack-resto/`, `fullstack-resto/vo.json`. ±2:28.
- Visual flat 2D rounded, siang, kamera tenang (Plate mengompres zoom), crossfade.
  - `cast.tsx`: Person/Joko (peci, kumis, buncit), Parrot, Goat, Cat, Plate, Wok, Motor.
  - `sets.tsx`: Parkir, Dream, Phone, Dining, NoKitchen, Ojek, Parrot, Bed, Cats, Futsal, Sign/kuburan, Dizzy, Build, House (potongan vertikal: papan=domain, ruang makan=frontend, dapur=backend, lift pelayan=API, gudang=database+keamanan, tanah=server). House digambar 0.9x turun 150px agar tidak menabrak header.
  - Babak twist: bingkai browser `rmjoko.com`, sorot zona + label pil, banner FULLSTACK.
- SFX memakai `audio/ai-ultron/sfx/`.
- `ai-ultron/art.tsx`: `Svg` & `Skyline` sekarang diekspor.
