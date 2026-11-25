# Naskah VO — Story BilaaStore (ElevenLabs v3)

Model: **Eleven v3** (audio tag dalam kurung siku seperti `[whispers]` hanya dibaca oleh v3; model v2 akan
mengucapkannya). Tag tidak ikut ke subtitle — subtitle diambil dari teks bersih di `story-bilaastore-vo.py`.

## Dua suara

| Speaker | Suara | Karakter | Setting v3 |
|---|---|---|---|
| 🟠 **BILA** | Siti (sama dengan Story Budi) | perempuan muda, hangat, curhat santai | Stability: **Creative** / Natural |
| 🔵 **DANOVA** | pria dewasa, berat, berwibawa (cari "deep", "hero", "narrator" — bahasa Indonesia) | tenang, yakin, heroik — bukan teriak | Stability: **Natural** |

## Cara generate (pilih salah satu)

**A. Satu file dialog (paling cepat)** — menu *Text to Dialogue*, pasang BILA = Siti dan DANOVA = suara pria,
tempel blok "Naskah lengkap" di bawah. Unduh jadi satu file, lalu:
```
C:/laragon/bin/python/python-3.10/python.exe scripts/danova-digital/story-bilaastore-vo.py --split=<file.mp3>
```

**B. Satu file per suara** — di *Text to Speech*, generate semua baris BILA (pakai Siti) jadi satu file, lalu semua
baris DANOVA jadi satu file:
```
... story-bilaastore-vo.py --split-bila=<bila.mp3> --split-danova=<danova.mp3>
```

**C. Satu file per baris** — `01.mp3` … `17.mp3` di satu folder: `... story-bilaastore-vo.py --import=<folder>`

`[long pause]` di akhir tiap baris = penanda pemisah. Script memotong di jeda-jeda **terpanjang** sebanyak
jumlah baris, jadi jeda di dalam kalimat tidak masalah. Kalau ElevenLabs menjeda terlalu pendek, ganti
`[long pause]` dengan `[long pause] ...` — yang penting jeda antar-baris lebih panjang dari jeda dalam kalimat.

---

## Naskah lengkap (untuk cara A — urutan wajib sama)

```
BILA: [cheerfully] Namaku Bila. Aku jualan akun premium. Netflix, Spotify, Canva. [long pause]
BILA: [casually] Tiap pagi, desain poster di Canva, terus upload ke story WhatsApp dan Instagram. [long pause]
BILA: [light laugh] Gampang sih. [pause] [sighs] Tapi story cuma hidup 24 jam. [long pause]
BILA: [disappointed] Besoknya hilang. Kalau aku nggak upload lagi, nggak ada yang tahu aku jualan. [long pause]
BILA: [tired] Jadi tiap hari, upload lagi. [exhales] Upload lagi. [long pause]
BILA: [whispers] Rasanya kayak jualan di papan yang tiap malam dihapus. [long pause]
BILA: [hopeful] Akhirnya aku cerita ke Danova. Aku cuma mau website yang bisa cepat dipakai. [long pause]
DANOVA: [confident, warm] Bisa, Kak Bila. Kita bikin yang sederhana, tapi kerja terus. [long pause]
DANOVA: [firm] Satu, halaman yang menampilkan semua aplikasi yang kamu jual. [long pause]
DANOVA: [firm] Dua, detail tiap produk. [pause] Durasi, harga, garansi. [long pause]
DANOVA: [building up] Tiga, mau tanya atau bayar, tinggal klik. [excited] Langsung masuk ke WhatsApp kamu. [long pause]
BILA: [excited] Besoknya, websiteku udah jalan! [long pause]
BILA: [happy] Pembeli tinggal buka link, pilih akun, lalu chat aku. [softly] Story boleh hilang, tokonya tetap buka. [long pause]
DANOVA: [proud] Dan penjualannya? [pause] Naik terus, tiap bulan. [long pause]
BILA: [laughs softly] Sekarang aku nggak perlu update story tiap hari lagi. [long pause]
DANOVA: [serious, to the viewer] Jualanmu masih bergantung sama story 24 jam? [long pause]
DANOVA: [heroic, inviting] DM website ke Danova Digital. Konsultasi gratis.
```

## Per suara (untuk cara B — urutan wajib sama)

### 🟠 BILA — 10 baris (01–07, 12, 13, 15)
```
[cheerfully] Namaku Bila. Aku jualan akun premium. Netflix, Spotify, Canva. [long pause]
[casually] Tiap pagi, desain poster di Canva, terus upload ke story WhatsApp dan Instagram. [long pause]
[light laugh] Gampang sih. [pause] [sighs] Tapi story cuma hidup 24 jam. [long pause]
[disappointed] Besoknya hilang. Kalau aku nggak upload lagi, nggak ada yang tahu aku jualan. [long pause]
[tired] Jadi tiap hari, upload lagi. [exhales] Upload lagi. [long pause]
[whispers] Rasanya kayak jualan di papan yang tiap malam dihapus. [long pause]
[hopeful] Akhirnya aku cerita ke Danova. Aku cuma mau website yang bisa cepat dipakai. [long pause]
[excited] Besoknya, websiteku udah jalan! [long pause]
[happy] Pembeli tinggal buka link, pilih akun, lalu chat aku. [softly] Story boleh hilang, tokonya tetap buka. [long pause]
[laughs softly] Sekarang aku nggak perlu update story tiap hari lagi.
```

### 🔵 DANOVA — 7 baris (08–11, 14, 16, 17)
```
[confident, warm] Bisa, Kak Bila. Kita bikin yang sederhana, tapi kerja terus. [long pause]
[firm] Satu, halaman yang menampilkan semua aplikasi yang kamu jual. [long pause]
[firm] Dua, detail tiap produk. [pause] Durasi, harga, garansi. [long pause]
[building up] Tiga, mau tanya atau bayar, tinggal klik. [excited] Langsung masuk ke WhatsApp kamu. [long pause]
[proud] Dan penjualannya? [pause] Naik terus, tiap bulan. [long pause]
[serious, to the viewer] Jualanmu masih bergantung sama story 24 jam? [long pause]
[heroic, inviting] DM website ke Danova Digital. Konsultasi gratis.
```

## Peta baris (untuk cek hasil potongan)

| # | Suara | Scene | Teks (tanpa tag) |
|---|---|---|---|
| 01 | 🟠 Bila | hook | Namaku Bila. Aku jualan akun premium. Netflix, Spotify, Canva. |
| 02 | 🟠 Bila | hook | Tiap pagi, desain poster di Canva, terus upload ke story WhatsApp dan Instagram. |
| 03 | 🟠 Bila | expire | Gampang sih. Tapi story cuma hidup 24 jam. |
| 04 | 🟠 Bila | expire | Besoknya hilang. Kalau aku nggak upload lagi, nggak ada yang tahu aku jualan. |
| 05 | 🟠 Bila | loop | Jadi tiap hari, upload lagi. Upload lagi. |
| 06 | 🟠 Bila | loop | Rasanya kayak jualan di papan yang tiap malam dihapus. |
| 07 | 🟠 Bila | meet | Akhirnya aku cerita ke Danova. Aku cuma mau website yang bisa cepat dipakai. |
| 08 | 🔵 Danova | meet | Bisa, Kak Bila. Kita bikin yang sederhana, tapi kerja terus. |
| 09 | 🔵 Danova | plan | Satu, halaman yang menampilkan semua aplikasi yang kamu jual. |
| 10 | 🔵 Danova | plan | Dua, detail tiap produk. Durasi, harga, garansi. |
| 11 | 🔵 Danova | plan | Tiga, mau tanya atau bayar, tinggal klik. Langsung masuk ke WhatsApp kamu. |
| 12 | 🟠 Bila | live | Besoknya, websiteku udah jalan. |
| 13 | 🟠 Bila | live | Pembeli tinggal buka link, pilih akun, lalu chat aku. Story boleh hilang, tokonya tetap buka. |
| 14 | 🔵 Danova | growth | Dan penjualannya? Naik terus, tiap bulan. |
| 15 | 🟠 Bila | growth | Sekarang aku nggak perlu update story tiap hari lagi. |
| 16 | 🔵 Danova | cta | Jualanmu masih bergantung sama story 24 jam? |
| 17 | 🔵 Danova | cta | DM website ke Danova Digital. Konsultasi gratis. |
