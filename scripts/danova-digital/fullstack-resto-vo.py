"""Voiceover "Restoran Pak Joko" (fullstack dalam cerita) — narator + Pak Joko (Ardi, nada tinggi) + AI (Gadis).

Tiap klip: dipotong di awal/akhir (silencedetect), dinormalkan loudness, dan dicatat timing tiap kata
(untuk subtitle) ke vo.json.

Output:
    public/brands/danova-digital/audio/fullstack-resto/vo-XX.mp3
    src/brands/danova-digital/videos/fullstack-resto/vo.json

    C:/laragon/bin/python/python-3.10/python.exe scripts/danova-digital/fullstack-resto-vo.py [id ...]
"""
import asyncio
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/brands/danova-digital/audio/fullstack-resto"
META = ROOT / "src/brands/danova-digital/videos/fullstack-resto/vo.json"
FPS = 30
_BIN = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc"
FFMPEG = shutil.which("ffmpeg") or str(_BIN / "ffmpeg.exe")
FFPROBE = shutil.which("ffprobe") or str(_BIN / "ffprobe.exe")

PAD_IN, PAD_OUT = 0.04, 0.2
SILENCE_DB = -38

# id, scene, voice, text   (scene harus sama dengan SCENE_ORDER di fullstack-resto/theme.ts)
LINES = [
    ("01", "mimpi", "N", "Ini Pak Joko. Pensiunan tukang parkir di Cikarang, yang tiba-tiba punya mimpi besar."),
    ("02", "mimpi", "N", "Bikin restoran paling megah se-Asia Tenggara. Modalnya? Tanya AI."),
    ("03", "mimpi", "J", "AI, gimana cara bikin restoran?"),
    ("04", "mimpi", "A", "Pertama, buat ruang makan yang cantik."),
    ("05", "kacau", "N", "Maka Pak Joko bikin ruang makan termewah. Lampu kristal, kursi emas, menu sepanjang tiga meter."),
    ("06", "kacau", "N", "Masalahnya, dia lupa bikin dapur."),
    ("07", "kacau", "N", "Pengunjung pesan nasi goreng. Pak Joko lari ke rumah tetangga, masak di sana, balik lagi naik ojek."),
    ("08", "kacau", "N", "Pelayannya? Burung beo. Pesanan ayam bakar, sampai dapur jadi ayam bakar, bakar, bakar!"),
    ("09", "kacau", "N", "Bahan makanan disimpan di bawah kasur. Resepnya cuma diingat sama kambing peliharaan."),
    ("10", "kacau", "N", "Pintu gudang nggak dikunci. Kucing tetangga tiap malam ambil ikan, sambil bawa temen."),
    ("11", "kacau", "N", "Restorannya dibangun di tanah sewaan, yang ternyata lapangan futsal. Tiap Sabtu, digusur."),
    ("12", "kacau", "N", "Papan namanya ditulis tangan, alamatnya salah. Ojek online nyasar ke kuburan."),
    ("13", "kacau", "N", "Pengunjung datang, kagum, lalu pulang. Kelaparan."),
    ("14", "tolong", "N", "Pak Joko pusing. Sampai ada yang bilang, Pak, ada kok yang jual jasa buat ngurusin semua ini."),
    ("15", "tolong", "N", "Datanglah tim yang beresin satu per satu. Dapur dibangun, koki dilatih, pelayan diganti manusia."),
    ("16", "tolong", "N", "Gudang dirapikan, resep dicatat, pintu dikunci, tanah dibeli resmi, papan nama dipasang yang benar."),
    ("17", "tolong", "N", "Sekarang pesanan masuk, dimasak, diantar. Cepat, rapi, aman. Pengunjung pulang kenyang."),
    ("18", "twist", "N", "Nah. Restoran itu, sebenarnya, adalah website."),
    ("19", "twist", "N", "Ruang makan yang cantik itu frontend. Semua yang dilihat dan diklik pengunjung."),
    ("20", "twist", "N", "Dapur dan kokinya itu backend. Tempat semua pesanan diproses."),
    ("21", "twist", "N", "Pelayan yang bolak-balik itu API. Yang nyambungin depan dan belakang."),
    ("22", "twist", "N", "Gudang dan buku resep itu database. Kunci pintunya, keamanan. Tanahnya server, papan namanya domain."),
    ("23", "twist", "N", "Kalau semuanya dikerjain dari depan sampai belakang, itu namanya fullstack."),
    ("24", "twist", "N", "Website cantik tanpa backend, ya sama kayak restoran Pak Joko. Keren, tapi bikin lapar."),
    ("25", "cta", "N", "Mau restoran digitalmu jalan dari depan sampai dapur? Danova Digital bantu urus semuanya."),
    ("26", "cta", "N", "Komen, bagian mana dari restoran Pak Joko yang paling mirip website kamu sekarang?"),
]
VOICES = {
    "N": dict(voice="id-ID-ArdiNeural", rate="+10%", pitch="-2Hz"),
    "J": dict(voice="id-ID-ArdiNeural", rate="+18%", pitch="+22Hz"),
    "A": dict(voice="id-ID-GadisNeural", rate="-4%", pitch="-6Hz"),
}


def duration(path: Path) -> float:
    out = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def norm(s: str) -> str:
    return re.sub(r"[^\w]", "", s.lower())


def align(text: str, marks: list[tuple[str, float]]) -> list[float]:
    times: list[float] = []
    j = 0
    for tok in text.split(" "):
        want = norm(tok)
        if not want or j >= len(marks):
            times.append(times[-1] if times else 0.0)
            continue
        times.append(marks[j][1])
        got = ""
        while j < len(marks) and len(got) < len(want):
            got += norm(marks[j][0])
            j += 1
    return times


async def make(cid: str, text: str, VOICE: dict) -> list[float]:
    raw = OUT / f"vo-{cid}.raw.mp3"
    for attempt in range(12):  # server edge-tts kadang menolak tanpa alasan -> ulangi
        audio, marks = bytearray(), []
        try:
            com = edge_tts.Communicate(text, VOICE["voice"], rate=VOICE["rate"], pitch=VOICE["pitch"], boundary="WordBoundary")
            async for chunk in com.stream():
                if chunk["type"] == "audio":
                    audio += chunk["data"]
                elif chunk["type"] == "WordBoundary":
                    marks.append((chunk["text"], chunk["offset"] / 1e7))
            break
        except edge_tts.exceptions.NoAudioReceived:
            await asyncio.sleep(2)
    else:
        sys.exit(f"vo-{cid}: edge-tts gagal")
    raw.write_bytes(bytes(audio))
    total = duration(raw)
    det = subprocess.run([FFMPEG, "-hide_banner", "-i", str(raw), "-af", f"silencedetect=noise={SILENCE_DB}dB:d=0.12", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    s0 = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", det)]
    s1 = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", det)]
    sil = list(zip(s0, s1 + [total] * (len(s0) - len(s1))))
    head = max(0.0, (marks[0][1] if marks else 0.0) - PAD_IN)
    end = sil[-1][0] if sil and sil[-1][1] >= total - 0.05 else total
    tail = min(total, end + PAD_OUT)
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(raw), "-af",
                    f"atrim=start={head:.3f}:end={tail:.3f},asetpts=PTS-STARTPTS,loudnorm=I=-15:TP=-1.5:LRA=11",
                    "-ar", "44100", "-b:a", "192k", str(OUT / f"vo-{cid}.mp3")], check=True)
    raw.unlink()
    return [max(0.0, t - head) for t in align(text, marks)]


async def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    only = set(a for a in sys.argv[1:])
    old = {m["id"]: m for m in json.loads(META.read_text(encoding="utf8"))} if META.exists() else {}
    meta = []
    for cid, scene, vk, text in LINES:
        if cid in only or cid not in old:
            words = await make(cid, text, VOICES[vk])
        else:
            words = [w / FPS for w in old[cid]["words"]]
        f = OUT / f"vo-{cid}.mp3"
        meta.append({"id": cid, "scene": scene, "voice": vk, "text": text, "frames": round(duration(f) * FPS),
                     "words": [round(t * FPS, 1) for t in words]})
        print(f"vo-{cid} {meta[-1]['frames']:>4}f  {text[:60]}")
        META.parent.mkdir(parents=True, exist_ok=True)  # simpan bertahap: kalau gagal di tengah, lanjutkan saja
        META.write_text(json.dumps(meta + [o for o in old.values() if o["id"] > cid], indent=2, ensure_ascii=False) + "\n", encoding="utf8")
    META.parent.mkdir(parents=True, exist_ok=True)
    META.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
    print("total VO frames:", sum(m["frames"] for m in meta))


asyncio.run(main())
