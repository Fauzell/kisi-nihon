# vendor/ — alat penulisan buku pihak ketiga (MIT)

Disalin ke sini atas permintaan pemilik (2 Des 2026). Folder ini di luar `web/`, jadi **tidak ikut build dan tidak tayang**.

| Alat | Sumber | Versi | Lisensi |
| --- | --- | --- | --- |
| LibriScribe | https://github.com/guerra2fernando/libriscribe | commit `307b24e` | MIT |
| Book Genesis Studio | https://github.com/felipelobomotta-blip/book-genesis-studio | 5.1.0-beta.7 | MIT |

Yang disalin: kode, prompt, dan plugin (`docs/`, contoh, tes, dan aset besar sengaja tidak). Berkas `LICENSE` asli ada di tiap folder.

## Skill Claude Code (sudah terpasang di `.claude/skills/`)
`book-genesis`, `literary-agent-panel`, `editorial-package`, `beta-reader` (Book Genesis) dan `libriscribe-workflow` (LibriScribe, lewat MCP).

## Memakai LibriScribe
```bash
python -m venv .venv-libriscribe
.venv-libriscribe/bin/pip install -r vendor/libriscribe/requirements.txt
PYTHONPATH=vendor/libriscribe/src .venv-libriscribe/bin/python -m libriscribe.main start
```
Server MCP untuk skill `libriscribe-workflow`:
```bash
claude mcp add libriscribe -e PYTHONPATH=vendor/libriscribe/src -- .venv-libriscribe/bin/python -m libriscribe.mcp_server
```
Kunci API model (OpenAI, Mistral, OpenRouter, dll.) **hanya lewat variabel lingkungan atau berkas `.env` lokal**, tidak boleh masuk repo.

## Aturan proyek tetap menang
Teks modul KISI NIHON tetap mengikuti `CLAUDE.md`: semua kalimat dan soal ditulis sendiri, tiap bab punya tujuan belajar terukur, pakai skill `pengajaran-berbasis-riset`, konten Jepang diberi furigana dan terjemahan, dan hasil mesin ditandai PERLU DICEK. Book Genesis dikalibrasi untuk fiksi dan memoar (nonfiksi belum dikalibrasi).
