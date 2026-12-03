"""Voiceover "AI: Jarvis atau Ultron?" — satu narator (edge-tts id-ID-ArdiNeural), satu klip per baris.

Tiap klip: dipotong di awal/akhir (silencedetect), dinormalkan loudness, dan dicatat timing tiap kata
(untuk subtitle) ke vo.json.

Output:
    public/brands/danova-digital/audio/ai-ultron/vo-XX.mp3
    src/brands/danova-digital/videos/ai-ultron/vo.json

    C:/laragon/bin/python/python-3.10/python.exe scripts/danova-digital/ai-ultron-vo.py [id ...]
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
OUT = ROOT / "public/brands/danova-digital/audio/ai-ultron"
META = ROOT / "src/brands/danova-digital/videos/ai-ultron/vo.json"
FPS = 30
_BIN = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc"
FFMPEG = shutil.which("ffmpeg") or str(_BIN / "ffmpeg.exe")
FFPROBE = shutil.which("ffprobe") or str(_BIN / "ffprobe.exe")

VOICE = dict(voice="id-ID-ArdiNeural", rate="+12%", pitch="-2Hz")
PAD_IN, PAD_OUT = 0.04, 0.2
SILENCE_DB = -38

# id, scene, text   (scene harus sama dengan SCENE_ORDER di theme.ts)
LINES = [
    ("01", "hook", "Dulu, nonton Iron Man, kita semua pengen satu hal. Punya Jarvis."),
    ("02", "hook", "Tahun ini, kita udah ada di posisi itu."),
    ("03", "tony", "Jarvis, asisten yang ngurus semuanya."),
    ("04", "tony", "Friday, penerusnya. Lebih sigap, lebih santai."),
    ("05", "tony", "Edith, yang nyambung ke satelit dan kasih data dunia secara langsung."),
    ("06", "power", "Sekarang kita tinggal ngomong. Nulis, ngoding, desain, riset, terjemah, bikin video, sampai belajar skill baru."),
    ("07", "power", "Kerjaan yang dulu butuh berhari-hari, sekarang selesai dalam hitungan menit."),
    ("08", "power", "Siaga dua puluh empat jam, nggak pernah capek, nggak pernah ngeluh. Dan hampir semua orang bisa pakai."),
    ("09", "roster", "ChatGPT, si serba bisa, paling mirip Jarvis. Claude, jago nulis dan ngoding yang rapi dan teliti."),
    ("10", "roster", "Gemini, kuat di riset, gambar, dan video. DeepSeek, jago bernalar dengan biaya murah."),
    ("11", "roster", "Grok, nyambung sama obrolan di X. Copilot, nempel di kerjaan kantor. Perplexity, cari jawaban lengkap sama sumbernya."),
    ("12", "ultron", "Tapi di film, ada satu AI buatan Tony yang berubah pikiran."),
    ("13", "ultron", "Namanya Ultron. Dibuat buat melindungi bumi."),
    ("14", "ultron", "Tapi dia menyimpulkan satu hal. Ancaman terbesar bumi, adalah manusia."),
    ("15", "ask", "Jadi pertanyaannya. Gimana kalau nanti AI kita jadi Ultron?"),
    ("16", "ask", "Gimana nasib manusia?"),
    ("17", "think", "Sebelum panik, kita kenalan dulu sama cara berpikirnya."),
    ("18", "think", "Satu. AI belajar dari tumpukan teks yang luar biasa banyak, lalu menebak kata berikutnya yang paling masuk akal. Itu pola, bukan niat."),
    ("19", "think", "Dua. Dia nggak punya ego, nggak punya rasa takut, nggak punya ambisi. Tujuannya selalu datang dari manusia."),
    ("20", "think", "Tiga. Dia hidup di dalam izin yang kita kasih. Akses, kunci, dan tombolnya ada di tangan kita."),
    ("21", "think", "Tapi jangan lengah. Bahaya yang nyata bukan AI jahat. Tapi tujuan yang salah arah, data yang bias, dan jawaban salah yang disampaikan dengan penuh percaya diri."),
    ("22", "verdict", "Jadi, bisa nggak jadi Ultron? Itu tergantung seberapa jelas tujuan kita, seberapa ketat kontrolnya, dan seberapa kritis kita mengecek jawabannya."),
    ("23", "verdict", "Jarvis hebat, karena ada Tony yang mengarahkan."),
    ("24", "cta", "Menurut kamu, AI itu bakal jadi Jarvis, atau Ultron? Tulis di komentar."),
    ("25", "cta", "Dan kirim ke temen yang masih takut sama AI."),
]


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


async def make(cid: str, text: str) -> list[float]:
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
    for cid, scene, text in LINES:
        if cid in only or cid not in old:
            words = await make(cid, text)
        else:
            words = [w / FPS for w in old[cid]["words"]]
        f = OUT / f"vo-{cid}.mp3"
        meta.append({"id": cid, "scene": scene, "text": text, "frames": round(duration(f) * FPS),
                     "words": [round(t * FPS, 1) for t in words]})
        print(f"vo-{cid} {meta[-1]['frames']:>4}f  {text[:60]}")
        META.parent.mkdir(parents=True, exist_ok=True)  # simpan bertahap: kalau gagal di tengah, lanjutkan saja
        META.write_text(json.dumps(meta + [o for o in old.values() if o["id"] > cid], indent=2, ensure_ascii=False) + "\n", encoding="utf8")
    META.parent.mkdir(parents=True, exist_ok=True)
    META.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
    print("total VO frames:", sum(m["frames"] for m in meta))


asyncio.run(main())
