# 2026-11-25 — Story BilaaStore (studi kasus Danova Digital)

- Composition baru `StoryBilaaStore` di folder **Danova-Digital** (Root.tsx), 9:16 1080x1920 @30fps,
  ±84,6 dtk (2538 frame, dihitung dari VO). Props `showSafeArea` (default false) = overlay panduan safe area.
- Kode: `src/brands/danova-digital/videos/StoryBilaaStore.tsx` + `story-bilaastore/`
  (`theme.ts` token/SAFE/timeline, `camera.tsx` kamera+transisi, `characters.tsx` Bila & DanovaMark,
  `ui.tsx` subtitle/ruangan/overlay, `site.tsx` poster+website+WA, `scenes.tsx` 8 scene + sfxCues).
- VO dialog dua suara (edge-tts): Bila = id-ID-GadisNeural, Danova = id-ID-ArdiNeural.
  `scripts/danova-digital/story-bilaastore-vo.py` -> `public/brands/danova-digital/audio/story-bilaastore/vo-XX.mp3`
  + `vo.json` (frames + timestamp tiap kata dari WordBoundary edge-tts -> subtitle & mulut sinkron).
  Python yang punya edge-tts: `C:/laragon/bin/python/python-3.10/python.exe` (python tidak ada di PATH).
  Jeda dipadatkan pakai `silencedetect` + `atrim/concat` (ada di ffmpeg bawaan Remotion; `silenceremove` tidak ada).
- Safe area (theme.ts `SAFE`): top 220, bottom 440, left 60, right 150. Subtitle di pita y 1270..1480.
  Kamera menaruh titik fokus di `ANCHOR` (495,745) = pusat area visual aman, bukan tengah frame.
- Tanpa musik; SFX dari `public/shared/audio` (pop, whoosh, ding, rise, tick, cash).
- Render lokal: Remotion gagal unduh Chrome headless (SELF_SIGNED_CERT_IN_CHAIN). Pakai Edge:
  `npx remotion render src/index.ts StoryBilaaStore out/story-bilaastore.mp4 --browser-executable="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"`
- Harga & angka order di video adalah ilustrasi cerita; brand guide Bilaastore (`src/brands/bilaastore/`) belum diisi,
  warna BilaaStore di video (rose/plum) hanya untuk mockup.

## Revisi 2 (feedback user: visual berantakan)
- Palet baru (theme.ts `T`): Danova = navy -> blue #2563FF -> electric; dunia Bila = krem/mocca; aksen tunggal amber.
- Komposisi dikunci ke tengah frame: `CONTENT` x 150..930, `ANCHOR` (540,745). Overlay showSafeArea juga menggambar kolom & sumbu tengah.
- Bila digambar ulang (proporsi kepala/hijab benar). Pose "phone": layar menghadap Bila, penonton melihat casing;
  isi layar lewat shot POV (`POV_PHONE`).
- Danova = superhero (`DanovaHero`, `HeroLanding` + `sfx-impact.wav` buatan sendiri). User awalnya ingin superhero —
  versi pertama salah baca brief.
- Logo asli: `logo-paths.ts` dari simple-icons 16.38.1 (Canva tidak ada di simple-icons -> wordmark di `BrandLogo`).
- VO final dibuat user di ElevenLabs: naskah `scripts/danova-digital/story-bilaastore-naskah.md`,
  import `story-bilaastore-vo.py --import=<folder>`. Saat ini masih VO edge-tts sementara.

## Revisi 3
- VO final ElevenLabs: `public/brands/danova-digital/audio/story-bilaastore/bilastore.mp3` (satu file dialog).
  Import: `story-bilaastore-vo.py --split=<bilastore.mp3> --cut=82.405-82.775` (cut = kata "kata" di baris 17).
  Split pakai DP (cocokkan panjang potongan dg panjang kalimat), diverifikasi lewat pitch (Bila 228-296 Hz, Danova 134-202 Hz).
- Subtitle = motion text tanpa kotak; kata yang belum diucapkan tidak dirender (baris tetap di tengah).
- Close-up Danova tiap dia bicara (`HeroCloseUp`), close-up Bila di momen emosional; kepala Danova = lingkaran D.
- Latar awal terang (root cream, scene expire terang). Musik latar `music.mp3` loop, maks 12%, 5% saat VO.

## Revisi 4
- `light.tsx`: AmbientBg (latar hidup + grain, pengganti SolidBg), WindowLight, LampLight, ColorGrade, CityDay.
- Danova muncul siang hari (CityDay), matahari tepat di belakang kepala D = sorot "on the spot".
- Papan jualan dipindah ke dinding kamar Bila (BoardWall) dengan lampu gantung; Room punya parallax `drift`.
- Bila dirampingkan; shadow global ditipiskan; avatar pembeli & inbox WA anonim; chat WA didesain ulang.
- Kamera scene plan tidak bergeser vertikal (HP tidak menabrak stepper).
