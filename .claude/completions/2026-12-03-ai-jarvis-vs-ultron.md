# AI: Jarvis atau Ultron? (branch feat/ai-jarvis-vs-ultron)

- Komposisi `AiJarvisVsUltron` (Danova-Digital folder di Root.tsx), 9:16, ±150 dtk, konten sharing (bukan jualan).
- Kode: `src/brands/danova-digital/videos/AiUltron.tsx` + `ai-ultron/` (theme, ui, scenes, vo.json).
- VO: `scripts/danova-digital/ai-ultron-vo.py` -> `public/brands/danova-digital/audio/ai-ultron/`. Naskah: `ai-ultron-naskah.md`.
- edge-tts: pitch negatif ("-3Hz") sering ditolak server (NoAudioReceived); script sudah retry dan memakai -2Hz.
- Render: `npx remotion render AiJarvisVsUltron out/ai-jarvis-vs-ultron.mp4 --browser-executable=<Edge>`.
- v3: visual diganti animasi karakter flat 2D (bukan HUD/kartu): `ai-ultron/characters.tsx` (Kita, Bot), `kit.tsx` (Room, Person, dll), `scenes.tsx` + `scenes2.tsx`. Logo: watermark semua scene kecuali CTA, logo penuh di CTA.
- Sisa tak terpakai di `visuals.tsx`: JarvisVisual/FridayVisual/EdithVisual, Robot, Puppet (boleh dihapus).
- v4: `ai-ultron/refs.tsx` (UltronArt, IronManArt, HulkbusterArt, VisionArt, TonyArt, Alive) meniru foto di `public/brands/danova-digital/images/ai-ultron/`; dipasang di hook (TV Iron Man), tony (Tony Stark), ultron (UltronArt), verdict (Tony + Hulkbuster + Jarvis + Vision).
- Latar & cahaya: `ai-ultron/atmos.tsx` (Atmos per scene + Lighting overlay) menggantikan Backdrop HUD. Konten scene di-scale 0.92 (origin y=1250) agar ada ruang header.
- Header di `AiUltron.tsx`: logo Danova kiri atas, "danova.digital" kanan atas (SAFE.top+8, left 60, right 150). KOREKSI: alamat web = www.danovadigital.com (dari danova-design/CLAUDE.md), logo asli dipakai (logo/DanovaWhite.png, DanovaFavicon.png) lewat `ai-ultron/marks.tsx`; danova.digital dan "D" SVG buatan saya salah.
- Belum dirender ulang (sesuai permintaan); cek lewat still.
- v5 (sinematik): `ai-ultron/cinema.tsx` (kamera per scene: push-in/pan/crane/tilt/dutch + shake saat impact, parallax latar 45% + blur DoF, shading volume karakter via SVG feDiffuseLighting `lit-<scene>`, flare anamorfik, bokeh, grain). `Pos` di kit.tsx otomatis memakai filter lit.
- Sound design: `scripts/danova-digital/ai-ultron-sfx.py` (numpy) -> `public/brands/danova-digital/audio/ai-ultron/sfx/*.wav` (impact, riser, whoosh, glitch, heartbeat, boot, servo, sting-ultron, metal-hit, shimmer, typing, alarm + 4 bed ambient). `sfxCues()` & `BEDS` di scenes2.tsx; bed per scene dipasang di AiUltron.tsx; musik diturunkan.
- Aset Gemini: prompt di `scripts/danova-digital/ai-ultron-gemini-prompts.md`; isi `ai-ultron/art.ts` agar refs.tsx memakai PNG.
- v6 (riset danova-design): sumber kebenaran brand ada di `C:/laragon/www/danova-design` (CLAUDE.md, assets/logo, assets/photos, content/posts/12-jarvis-ultron). Aset disalin: logo -> public/brands/danova-digital/logo/, cuplikan film (tony-stark, jarvis-gold, friday-ai, edith, ultron-body, vision, dll) -> public/brands/danova-digital/images/ai-ultron/film/. Dipakai: TV hook (tony-stark), bingkai Jarvis/Friday/Edith, plate ultron-body di scene Ultron. Hak cuplikan film ada pada Marvel/Disney; risiko pemakaian ada pada user (lihat catatan di danova-design/content/posts/12-jarvis-ultron/caption.txt).
