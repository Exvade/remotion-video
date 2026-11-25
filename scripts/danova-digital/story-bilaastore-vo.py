"""Generate the StoryBilaaStore voiceover: a dialog between Bila and Danova, one clip per line.

Voices: Microsoft Edge neural TTS via `edge-tts`
    Bila   -> id-ID-GadisNeural (female)
    Danova -> id-ID-ArdiNeural  (male)

edge-tts also reports when every word starts (used for the subtitles). Each clip is trimmed,
its pauses are shortened (`silencedetect` + `atrim`/`concat`, all available in the ffmpeg bundled
with Remotion) and it is loudness-normalised.
Output:
    public/brands/danova-digital/audio/story-bilaastore/vo-XX.mp3
    src/brands/danova-digital/videos/story-bilaastore/vo.json   (frames + word timings for subtitles)

    python scripts/danova-digital/story-bilaastore-vo.py           # all lines
    python scripts/danova-digital/story-bilaastore-vo.py 03 07     # only these clips (others keep their vo.json timing)
    python scripts/danova-digital/story-bilaastore-vo.py --import=<folder berisi 01.mp3..17.mp3>
        # VO dari website ElevenLabs (naskah: scripts/danova-digital/story-bilaastore-naskah.md)

On this machine: C:/laragon/bin/python/python-3.10/python.exe (has edge-tts).
"""
import asyncio
import json
import math
import re
import shutil
import subprocess
import sys
from pathlib import Path

try:
    import edge_tts
except ImportError:  # only needed without --import
    edge_tts = None

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/brands/danova-digital/audio/story-bilaastore"
META = ROOT / "src/brands/danova-digital/videos/story-bilaastore/vo.json"
FPS = 30
_BIN = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc"
FFMPEG = shutil.which("ffmpeg") or str(_BIN / "ffmpeg.exe")
FFPROBE = shutil.which("ffprobe") or str(_BIN / "ffprobe.exe")

# --import=DIR: use clips made by hand on the ElevenLabs website: DIR/01.mp3 ... DIR/17.mp3 (or .wav)
IMPORT = next((Path(a.split("=", 1)[1]) for a in sys.argv[1:] if a.startswith("--import=")), None)
# --split=FILE (dialog lengkap 01..17) / --split-bila=FILE / --split-danova=FILE:
# satu rekaman panjang dengan [long pause] antar baris; dipotong di jeda-jeda terpanjang.
# --cut=A-B (detik, boleh berulang): buang bagian rekaman --split sebelum dipotong per baris
CUTS = [tuple(float(v) for v in a.split("=", 1)[1].split("-")) for a in sys.argv[1:] if a.startswith("--cut=")]
SPLIT = {k: Path(a.split("=", 1)[1]) for a in sys.argv[1:] for k in ("all", "bila", "danova") if a.startswith(f"--split{'' if k == 'all' else '-' + k}=")}


def split_long(src: Path, ids: list[str], dest: Path) -> None:
    """Potong `src` jadi len(ids) klip, simpan sebagai dest/<id>.wav.

    Jeda antar-baris dari ElevenLabs tidak selalu lebih panjang dari jeda dalam kalimat, jadi titik potong
    dipilih dengan dynamic programming: kombinasi jeda yang membuat panjang tiap potongan paling cocok
    dengan perkiraan panjang kalimatnya (jumlah huruf), dengan bonus untuk jeda yang panjang.
    """
    total = duration(src)
    det = subprocess.run([FFMPEG, "-hide_banner", "-i", str(src), "-af", f"silencedetect=noise={SILENCE_DB}dB:d=0.3", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    s0 = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", det)]
    s1 = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", det)]
    inner = [(a, b) for a, b in zip(s0, s1) if a > 0.05 and b < total - 0.05]
    n = len(ids)
    if len(inner) < n - 1:
        sys.exit(f"{src.name}: cuma ketemu {len(inner)} jeda, butuh {n - 1}. Perpanjang [long pause] antar baris.")
    text = {cid: t for cid, _, _, t in LINES}
    weight = [len(re.sub(r"[^\w]", "", text[c])) + 4 * len(re.findall(r"[.,?!]", text[c])) for c in ids]
    expect = [w * total / sum(weight) for w in weight]
    pts = [0.0] + [(a + b) / 2 for a, b in inner] + [total]
    gap = [0.0] + [b - a for a, b in inner] + [0.0]
    m = len(pts)
    inf = float("inf")
    dp = [[inf] * m for _ in range(n + 1)]
    back = [[-1] * m for _ in range(n + 1)]
    dp[0][0] = 0.0
    for k in range(1, n + 1):
        for j in range(1, m):
            if (k == n) != (j == m - 1):
                continue
            for i in range(j):
                if dp[k - 1][i] == inf:
                    continue
                v = dp[k - 1][i] + math.log((pts[j] - pts[i]) / expect[k - 1]) ** 2 - 0.6 * gap[j]
                if v < dp[k][j]:
                    dp[k][j], back[k][j] = v, i
    cuts, j = [], m - 1
    for k in range(n, 0, -1):
        cuts.append(j)
        j = back[k][j]
    edges = [0.0] + [pts[c] for c in reversed(cuts)]
    dest.mkdir(parents=True, exist_ok=True)
    for cid, a, b in zip(ids, edges, edges[1:]):
        subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(src), "-af", f"atrim=start={a:.3f}:end={b:.3f}", str(dest / f"{cid}.wav")], check=True)
        print(f"  potong {cid}: {a:6.2f}s - {b:6.2f}s  ({b - a:4.2f}s)")


def find_import(cid: str) -> Path:
    hits = sorted(IMPORT.glob(f"{cid}*.mp3")) + sorted(IMPORT.glob(f"{cid}*.wav"))
    if not hits:
        sys.exit(f"--import: tidak ada file {cid}.mp3 di {IMPORT}")
    return hits[0]


VOICES = {
    "bila": dict(voice="id-ID-GadisNeural", rate="+16%", pitch="+0Hz"),
    "danova": dict(voice="id-ID-ArdiNeural", rate="+12%", pitch="-2Hz"),
}
PAD_IN, PAD_OUT = 0.04, 0.22  # seconds kept before the first word / after the last word
# pauses inside a clip are shortened to at most this long (s): sentence end / comma or breath
MAX_STOP, MAX_PAUSE = 0.32, 0.16
SILENCE_DB = -38

# id, scene, speaker, text
LINES = [
    ("01", "hook", "bila", "Namaku Bila. Aku jualan akun premium. Netflix, Spotify, Canva."),
    ("02", "hook", "bila", "Tiap pagi, desain poster di Canva, terus upload ke story WhatsApp dan Instagram."),
    ("03", "expire", "bila", "Gampang sih. Tapi story cuma hidup 24 jam."),
    ("04", "expire", "bila", "Besoknya hilang. Kalau aku nggak upload lagi, nggak ada yang tahu aku jualan."),
    ("05", "loop", "bila", "Jadi tiap hari, upload lagi. Upload lagi."),
    ("06", "loop", "bila", "Rasanya kayak jualan di papan yang tiap malam dihapus."),
    ("07", "meet", "bila", "Akhirnya aku cerita ke Danova. Aku cuma mau website yang bisa cepat dipakai."),
    ("08", "meet", "danova", "Bisa, Kak Bila. Kita bikin yang sederhana, tapi kerja terus."),
    ("09", "plan", "danova", "Satu, halaman yang menampilkan semua aplikasi yang kamu jual."),
    ("10", "plan", "danova", "Dua, detail tiap produk. Durasi, harga, garansi."),
    ("11", "plan", "danova", "Tiga, mau tanya atau bayar, tinggal klik. Langsung masuk ke WhatsApp kamu."),
    ("12", "live", "bila", "Besoknya, websiteku udah jalan."),
    ("13", "live", "bila", "Pembeli tinggal buka link, pilih akun, lalu chat aku. Story boleh hilang, tokonya tetap buka."),
    ("14", "growth", "danova", "Dan penjualannya? Naik terus, tiap bulan."),
    ("15", "growth", "bila", "Sekarang aku nggak perlu update story tiap hari lagi."),
    ("16", "cta", "danova", "Jualanmu masih bergantung sama story 24 jam?"),
    ("17", "cta", "danova", "DM website ke Danova Digital. Konsultasi gratis."),
]


def duration(path: Path) -> float:
    out = subprocess.run(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


def norm(s: str) -> str:
    return re.sub(r"[^\w]", "", s.lower())


def align(text: str, marks: list[tuple[str, float]]) -> list[float]:
    """Start time (s) of every space-separated token in `text`, from edge-tts word boundaries."""
    tokens = text.split(" ")
    times: list[float] = []
    j = 0
    for tok in tokens:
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


async def make(cid: str, speaker: str, text: str) -> list[float]:
    """Make vo-<cid>.mp3; returns the start time (s) of every word in the finished clip."""
    raw = OUT / f"vo-{cid}.raw{'.wav' if IMPORT and str(find_import(cid)).endswith('.wav') else '.mp3'}"
    marks: list[tuple[str, float, float]] = []  # word, start, end (s) — only known for edge-tts
    if IMPORT:
        shutil.copyfile(find_import(cid), raw)
    else:
        v = VOICES[speaker]
        com = edge_tts.Communicate(text, v["voice"], rate=v["rate"], pitch=v["pitch"], boundary="WordBoundary")
        audio = bytearray()
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                audio += chunk["data"]
            elif chunk["type"] == "WordBoundary":
                s = chunk["offset"] / 1e7
                marks.append((chunk["text"], s, s + chunk["duration"] / 1e7))
        raw.write_bytes(bytes(audio))
    total = duration(raw)
    # find real pauses in the audio (edge-tts word durations swallow the pause after a comma/period)
    det = subprocess.run(
        [FFMPEG, "-hide_banner", "-i", str(raw), "-af", f"silencedetect=noise={SILENCE_DB}dB:d=0.12", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    s0 = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", det)]
    s1 = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", det)]
    silences = list(zip(s0, s1 + [total] * (len(s0) - len(s1))))
    lead = silences[0][1] if silences and silences[0][0] <= 0.02 else 0.0
    head = max(0.0, (marks[0][1] if marks else lead) - PAD_IN)
    # end = where the trailing silence begins (if the clip ends in silence), plus a little air
    speech_end = silences[-1][0] if silences and silences[-1][1] >= total - 0.05 else total
    tail = min(total, speech_end + PAD_OUT)
    # keep speech, shrink every inner pause to MAX_PAUSE (or MAX_STOP for long ones = sentence ends)
    segs: list[list[float]] = [[head, 0.0]]
    for a, b in silences:
        if a <= head + 0.05 or b >= tail - PAD_OUT:
            continue
        keep = MAX_STOP if b - a > 0.45 else MAX_PAUSE
        if b - a > keep:
            segs[-1][1] = a + keep / 2
            segs.append([b - keep / 2, 0.0])
    segs[-1][1] = tail

    def remap(t: float) -> float:
        out = 0.0
        for a, b in segs:
            if t < b:
                return out + max(0.0, t - a)
            out += b - a
        return out

    parts = "".join(f"[0:a]atrim=start={a:.3f}:end={b:.3f},asetpts=PTS-STARTPTS[s{k}];" for k, (a, b) in enumerate(segs))
    fc = parts + "".join(f"[s{k}]" for k in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1,loudnorm=I=-15:TP=-1.5:LRA=11[out]"
    subprocess.run(
        [FFMPEG, "-y", "-v", "error", "-i", str(raw), "-filter_complex", fc, "-map", "[out]", "-ar", "44100", "-b:a", "192k",
         str(OUT / f"vo-{cid}.mp3")],
        check=True,
    )
    raw.unlink()
    if marks:
        return [remap(t) for t in align(text, [(w, a) for w, a, _ in marks])]
    # imported clip: spread the words over the spoken time, weighted by length, punctuation = pause
    out_len = sum(b - a for a, b in segs) - PAD_OUT
    toks = text.split(" ")
    weight = [len(norm(t)) + 2 + (6 if re.search(r"[.?!]$", t) else 3 if re.search(r"[,…]$", t) else 0) for t in toks]
    acc, res = 0.0, []
    for w in weight:
        res.append(PAD_IN + acc / sum(weight) * (out_len - PAD_IN))
        acc += w
    return res


async def main() -> None:
    global IMPORT
    OUT.mkdir(parents=True, exist_ok=True)
    only = {a for a in sys.argv[1:] if not a.startswith("--")}
    if SPLIT:
        IMPORT = OUT / "_split"
        if IMPORT.exists():
            shutil.rmtree(IMPORT)
        for k, f in SPLIT.items():
            if CUTS:
                keep, t0 = [], 0.0
                for a, b in sorted(CUTS):
                    keep.append((t0, a))
                    t0 = b
                keep.append((t0, duration(f)))
                fc = "".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[k{i}];" for i, (a, b) in enumerate(keep))
                fc += "".join(f"[k{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1[o]"
                edited = IMPORT.parent / f"_edited-{k}.wav"
                IMPORT.mkdir(parents=True, exist_ok=True)
                subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(f), "-filter_complex", fc, "-map", "[o]", str(edited)], check=True)
                print(f"{f.name}: dibuang {', '.join(f'{a}-{b}s' for a, b in CUTS)}")
                f = edited
            ids = [cid for cid, _, spk, _ in LINES if k == "all" or spk == k]
            print(f"{f.name} -> {len(ids)} baris ({k})")
            split_long(f, ids, IMPORT)
            only |= set(ids)  # hanya baris yang ada di rekaman ini yang diganti
    # word timings of clips that are not regenerated come from the previous vo.json
    old = {m["id"]: m for m in json.loads(META.read_text(encoding="utf8"))} if META.exists() else {}
    meta = []
    for cid, scene, speaker, text in LINES:
        if not only or cid in only:
            words = await make(cid, speaker, text)
        else:
            words = [w / FPS for w in old[cid]["words"]]
        f = OUT / f"vo-{cid}.mp3"
        meta.append({
            "id": cid, "scene": scene, "speaker": speaker, "text": text,
            "frames": round(duration(f) * FPS),
            "words": [round(t * FPS, 1) for t in words],  # frame of each word, relative to the clip
        })
        print(f"vo-{cid} {speaker:<6} {meta[-1]['frames']:>4}f  {text}")
    META.parent.mkdir(parents=True, exist_ok=True)
    META.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
    print("total VO frames:", sum(m["frames"] for m in meta))
    if SPLIT:
        shutil.rmtree(IMPORT)
        for e in OUT.glob("_edited-*.wav"):
            e.unlink()


asyncio.run(main())
