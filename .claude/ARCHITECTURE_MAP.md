# Architecture Map

Proyek Remotion untuk 3 brand: Danova Digital, Bilaastore, Tivity. Panduan lengkap: `BRANDS.md`.

## Directory Structure

```
public/brands/<brand>/   logo/ images/ fonts/ audio/   (file aset, dibaca lewat staticFile)
public/shared/audio/     sfx & musik bersama
src/Root.tsx             daftar Composition, dikelompokkan per brand (<Folder>)
src/shared/assets.ts     brandFile(brand, path), sharedAudio(file)
src/brands/<brand>/      README.md (brand guide), brand.ts (warna/font), videos/
src/_starter/            contoh bawaan Remotion
scripts/<brand>/         script pendukung (VO, dll.), scripts/shared/ untuk umum
```

## Key File Locations

- **Main entry**: `src/index.ts` -> `src/Root.tsx`
- **Danova Story Budi**: `src/brands/danova-digital/videos/StoryBudiWebsite.tsx` + `story-budi/` (timeline dari `vo.json`)
- **Danova Story BilaaStore**: `src/brands/danova-digital/videos/StoryBilaaStore.tsx` + `story-bilaastore/` (timeline dari `vo.json`, VO dialog Bila/Danova, safe area di `theme.ts`)
- **Danova AI Jarvis vs Ultron**: `src/brands/danova-digital/videos/AiUltron.tsx` + `ai-ultron/` (timeline dari `vo.json`, VO `scripts/danova-digital/ai-ultron-vo.py`) — v9 ilustrasi flat: `ai-ultron/art.tsx` (set v8 ilustrasi 2D (gambar: scripts/danova-digital/ai-ultron-illustrate.py -> images/ai-ultron/illu) figur vektor + sistem cahaya facet): `ai-ultron/film.tsx` (shot list), `ai-ultron/lens.tsx` (kamera, motion blur, cahaya)
- **Danova Restoran Pak Joko (fullstack dalam cerita)**: `src/brands/danova-digital/videos/FullstackResto.tsx` + `fullstack-resto/` (theme/vo.json, `cast.tsx` pemeran, `sets.tsx` set + ZONE, `film.tsx` shot list + label twist). Memakai mesin `ai-ultron/lens.tsx` & helper `ai-ultron/art.tsx`. VO `scripts/danova-digital/fullstack-resto-vo.py`, naskah `fullstack-resto-naskah.md`. Composition `FullstackRestoPakJoko`.
- **Tivity CostComparison**: `src/brands/tivity/videos/CostComparison/`
- **Brand <slug>**: `danova-digital` | `tivity` | `bilaastore`
