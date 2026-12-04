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
- v7 (2026-12-04, konsep FOTO-SINEMA, semua visual lama dibuang): visual dibangun ulang dari foto di `images/ai-ultron/` (+ `film/`). File lama (atmos, characters, cinema, kit, refs, scenes, scenes2, visuals, art.ts) dihapus.
  - `ai-ultron/lens.tsx`: Plate (kamera keyframe fokus/zoom/roll, whip-pan, motion blur arah gerak via SVG feGaussianBlur x/y dari kecepatan layar, chromatic aberration, rack focus, grading), cahaya koordinat-foto (Pool gelap-terang, Glow, Eye mata Ultron + streak), cahaya layar (Sweep, Rays volumetrik, EdgeLight, Tint, Dust DoF, Bokeh, Flare, Scan, Holo), LensFinish (vignette + grain). Ukuran & koordinat foto di `PH`.
  - `ai-ultron/film.tsx`: satu reel global, shot dipotong di kata VO (`wa`/`wo`/`la`), overlap ENTER=7 frame untuk transisi. `ai-ultron/audio.ts`: SFX (whoosh tiap potongan) + BEDS.
  - Overlay hanya: logo Danova kiri atas + www.danovadigital.com kanan atas (`marks.tsx` Header) dan subtitle (`ui.tsx` Captions, gaya sinematik tanpa kotak). Watermark dihapus atas permintaan user.
  - Logo AI (openai/anthropic/googlegemini/deepseek .svg) jadi hologram via CSS mask; Grok/Copilot/Perplexity berupa nama neon (tak ada logo di folder).
- v8 (2026-12-04, ILUSTRASI 2D cel-shading): semua foto diubah jadi ilustrasi oleh `scripts/danova-digital/ai-ultron-illustrate.py` (cv2: mean-shift + bilateral, L diposterisasi 4 pita, hue/chroma asli dipertahankan, bayangan digeser ke warna dingin palet & cahaya ke warna hangat, garis tinta Canny + batas pita) -> `images/ai-ultron/illu/*.png` (ukuran sama dgn asli, koordinat PH tetap). Palet per gambar di dict `FILES`/`PAL`.
  - `lens.tsx`: PH menunjuk illu/*.png; cahaya cel (Pool bayangan indigo bertingkat multiply, Glow cincin tegas, Eye = cincin + kilau bintang, Rays sunburst tanpa blur, Flare bintang, Dust titik+kilau), SpeedLines anime otomatis saat whip, LensFinish = vignette berwarna + halftone + tekstur kertas. Motion blur arah gerak tetap.
  - Logo AI resmi 7 platform disalin dari danova-design/assets/logo/platforms -> `public/brands/danova-digital/logo/platforms/` (chatgpt & grok = currentColor -> dirender via mask), tampil di `LogoBadge` (lencana 2D cel).
- v9 (2026-12-04, ILUSTRASI FLAT 2D digambar dari nol): user menolak v8 ("seperti hasil tracing"). Folder illu/ & script illustrate dihapus.
  - `ai-ultron/art.tsx`: sistem cahaya facet — `<Light a k key shade>` + `F/S/Q` (poligon dengan arah hadap n; warna 3 tingkat dari sudut ke cahaya). Figur: Mech (hero/ultron/android), Man, Hand. Set 1080x1920: SetLab, SetOrb (Jarvis emas / hot=merah), SetHall (lorong server), SetFriday, SetEdith, SetCrowd, Neural, SetConsole, SetGlobe, SetMech, SetPortrait, SetTalk + konstanta anchor (LAB, MS, ORB, ...).
  - `film.tsx` ditulis ulang: tiap shot dibungkus `<Light>` yang arah/kekuatannya dianimasikan (lampu menyala, sapuan cahaya, underlight merah Ultron, kilat). `Plate` (lens.tsx) kini menerima `ph.el` (SVG).
  - Referensi komposisi tetap foto di images/ai-ultron (tidak dipakai di video).
- v10 (2026-12-04): user minta bentuk ROUNDED (bukan patah-patah). `art.tsx`: `rpath()` membulatkan semua sudut poligon (F memakai RoundCtx default 34, + stroke warna sama penutup celah); wajah/telinga Man lebih bulat. Tambah `SetDesk` (close-up Tony di meja: mengetik di keyboard, layar hologram di depan, cahaya layar cyan di wajah, kopi, lemari armor redup) — dipakai di shot "Jarvis, asisten…" & "Jarvis hebat karena ada Tony".
- v11 (2026-12-04): terlalu malam + bentuk anomali. Latar semua set dibuat terang/siang (lab berjendela, server putih, langit Edith siang, kantor terang, potret hangat); bayangan facet & Pool lebih ringan, vignette 0.3. Figur digambar ulang organik: `Vol` (bentuk dasar + bayangan bulan sabit mengikuti arah <Light> + kilau), helper `ell/cap/rr`; Man = kepala oval, rambut bervolume, mata ber-pupil, hidung/kumis/jenggot lengkung; Mech = anggota kapsul menyambung di sendi, bahu & tangan bulat; penonton tampak belakang (rambut menutup kepala, baju berwarna).

## v12 (2026-12-04) — wide shots kota + logo baru
- `art.tsx`: `SetCity` (+`CITY`) — skyline 3 lapis, menara bermahkota + landing pad, awan, teluk + pantulan, armor terbang; prop `sky` (siang→senja), `red`, `lights`, `ultron` (siluet raksasa).
- `film.tsx`: wide shot baru — hook "Tahun ini" (crane dari langit), establishing menara sebelum close-up Tony, timelapse 24 jam, roster di atas kota, "nasib manusia" kota merah + Ultron, CTA kota senja.
- `lens.tsx` `LogoBadge`: tile aplikasi 3D (tebal, kilau, rim warna brand, sapuan cahaya, orbit, label nama); logo yang selesai parkir mengecil di barisan atas.

## v13 (2026-12-04) — kamera tenang
- `lens.tsx` Plate: motion blur, auto-CA, speed lines, whip-pan, zoom-punch, shake dihapus; zoom keyframe dikompres (maks ~1.3x), rotasi x0.25; semua transisi = crossfade 7 frame.
- `art.tsx` SetCity: menara dihapus (kota skyline saja).

## v14 (2026-12-04) — rapikan
- SetCrowd: layar panggung kini berbingkai + isi (orb berdenyut, cincin, baris data), bukan kotak polos.
- Globe "melindungi bumi": Ultron & mata melayang dihapus (bumi + perisai saja).
- Verdict "Jarvis hebat karena Tony": flare/rays/glow diredam.

## v15 (2026-12-04) — rapikan sisa
- SetMech `scene`: lab (default) / city (kota merah, "Tapi dia menyimpulkan") / storm (awan + petir di kiri, "Jadi pertanyaannya").
- SetEdith: langit gradien + skyline 2 lapis + awan (bukan batang polos).
- CTA: split horizontal lurus tanpa goyang, Ultron digeser (translateY 680) supaya kepala & mata utuh di bawah garis.
