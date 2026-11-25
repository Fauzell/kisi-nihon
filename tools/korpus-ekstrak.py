"""Langkah 1 SOP istilah kerja: ekstrak teks buku resmi (PDF) menjadi korpus per halaman, tanpa furigana.

Pakai:  pip install pymupdf
        python3 tools/korpus-ekstrak.py <file.pdf> <nama> <peta-bab.json>
Hasil:  konten/korpus/<nama>.json  -> {"sumber": ..., "halaman": [{"hal": 7, "bab": "A2", "teks": "..."}]}

Cara kerja: furigana di PDF resmi berukuran <= 6 pt, teks utama >= 10 pt.
Hanya span >= 7 pt yang diambil, jadi furigana terbuang tanpa merusak kalimat.
Halaman tanpa kode bab di peta (sampul, daftar isi, daftar kode bandara) dilewati.
Teks JAEC boleh disalin untuk dipakai dengan menulis sumber (aturan 利用時のルール di setiap teks).
"""
import json
import re
import sys

import pymupdf

pdf, nama, peta_file = sys.argv[1:4]
peta = json.load(open(peta_file, encoding="utf-8"))[nama]  # {"bab": [[hal_awal, hal_akhir, "A1"], ...], "sumber": "..."}
BUANG = re.compile(r"公益社団法人\s*日本航空技術協会\s*\d*|特定\s*技能\s*評価\s*試験\s*テキスト\s*(安全\s*・\s*品質|グランドハンドリング)?|^\d+$")

def bab_hal(h):
    for a, b, kode in peta["bab"]:
        if a <= h <= b:
            return kode
    return None

out = []
for i, p in enumerate(pymupdf.open(pdf)):
    h = i + 1
    kode = bab_hal(h)
    if not kode:
        continue
    # setiap kata berfurigana menjadi blok sendiri di PDF, jadi satu halaman digabung utuh;
    # tanda 。 tetap jadi batas kalimat
    t = "".join(s["text"] for blk in p.get_text("dict", sort=True)["blocks"]
                for l in blk.get("lines", []) for s in l["spans"] if s["size"] >= 7)
    t = BUANG.sub("", re.sub(r"\s+", " ", t)).strip()
    out.append({"hal": h, "bab": kode, "teks": t})

json.dump({"sumber": peta["sumber"], "halaman": out},
          open(f"konten/korpus/{nama}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(f"{nama}: {len(out)} halaman, {sum(len(x['teks']) for x in out)} huruf")
