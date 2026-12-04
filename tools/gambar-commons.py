#!/usr/bin/env python3
"""Cari dan pasang gambar soal dari Wikimedia Commons (hanya CC0, domain publik, CC BY).

  python3 tools/gambar-commons.py cari "drip irrigation" [jumlah]
  python3 tools/gambar-commons.py ambil "File:Drip irrigation.jpg" nogyo-10-04 "teks alt singkat"

`cari` menyaring lisensi lewat API (CC BY-SA dan lisensi lain dibuang). `ambil` mengunduh lewat
upload.wikimedia.org (thumb.wikimedia.org diblokir proxy sesi), mengecilkan ke WebP lebar 560 px
(<= 40 KB) di web/x/data/img/ dan mencetak potongan JSON `g`, `ga`, `gc` untuk soal.
Commons membatasi laju (HTTP 429): skrip menunggu dan mengulang. Panduan: docs/prompt-cari-gambar-soal.md
"""
import json, os, re, sys, time, urllib.parse, urllib.request, urllib.error, io

UA = {"User-Agent": "kisi-nihon-bot/1.0 (situs belajar, kontak lewat situs)"}
OK = re.compile(r'^(CC0|Public domain|PD\b|CC BY \d)', re.I)

def get(url, tries=6):
    for k in range(tries):
        try:
            time.sleep(3)
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(15 * (k + 1))
    sys.exit("Commons membatasi laju terus. Coba lagi nanti.")

def api(p):
    return json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)))

def info(r):
    out = []
    for pg in (r.get("query", {}).get("pages", {}) or {}).values():
        ii = (pg.get("imageinfo") or [None])[0]
        if not ii: continue
        m = ii["extmetadata"]
        lic = m.get("LicenseShortName", {}).get("value", "")
        if not OK.match(lic) or "SA" in lic: continue
        art = re.sub(r"<[^>]+>", "", m.get("Artist", {}).get("value", "")).replace("&amp;", "&").strip()
        out.append((pg["title"], lic, art[:60], ii["thumburl"]))
    return out

def cari(q, n=20):
    r = api({"action": "query", "format": "json", "generator": "search", "gsrsearch": q + " filetype:bitmap",
             "gsrnamespace": 6, "gsrlimit": n, "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 960})
    for t, lic, art, _ in info(r):
        print(f"{t} | {lic} | {art}")

def ambil(judul, nama, alt):
    from PIL import Image
    r = api({"action": "query", "format": "json", "titles": judul, "prop": "imageinfo",
             "iiprop": "url|extmetadata", "iiurlwidth": 960})
    c = info(r)
    if not c: sys.exit("Lisensi tidak diterima (hanya CC0, domain publik, CC BY) atau berkas tidak ada.")
    t, lic, art, thumb = c[0]
    u = re.sub(r"^https://thumb\.wikimedia\.org", "https://upload.wikimedia.org", thumb).split("?")[0]
    im = Image.open(io.BytesIO(get(u))).convert("RGB")
    os.makedirs("web/x/data/img", exist_ok=True)
    out = f"web/x/data/img/{nama}.webp"
    for w in (560, 480, 400):
        im2 = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
        for q in (80, 72, 64, 56, 48, 40):
            im2.save(out, "WEBP", quality=q, method=6)
            if os.path.getsize(out) <= 40000: break
        if os.path.getsize(out) <= 40000: break
    print(json.dumps({"g": nama + ".webp", "ga": alt, "gc": f"Foto: {art}, {lic}, Wikimedia Commons"}, ensure_ascii=False))
    print(f"ukuran {os.path.getsize(out)} B | tambahkan ke docs/kredit-gambar-pertanian.md:")
    print(f"| {nama}.webp | {t.replace('File:', '')} | {art} | {lic} | https://commons.wikimedia.org/wiki/{urllib.parse.quote(t.replace(' ', '_'))} |")

if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) >= 2 and a[0] == "cari": cari(a[1], int(a[2]) if len(a) > 2 else 20)
    elif len(a) == 4 and a[0] == "ambil": ambil(*a[1:])
    else: sys.exit(__doc__)
