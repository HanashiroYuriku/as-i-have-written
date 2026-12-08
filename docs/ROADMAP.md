# Roadmap — Enhancement tema HSR

Tujuan: tampilan yang **udah ada** (desktop + 6 app + loader) di-enhance supaya semirip mungkin dengan UI "As I've Written" di Honkai: Star Rail. Acuan visualnya ada di [design/hsr-reference.md](design/hsr-reference.md).

Versi: web asli = tag `v1.0.0` / branch `v1` (dikunci). Hasil enhancement ini masuk ke `master` dan dirilis sebagai **`v2.0.0`**.

## Status tahap

| Tahap | Isi | Status |
|---|---|---|
| 0 | Fondasi: `npm install`, benerin bug kecil (lihat "Temuan") | ⏳ belum mulai |
| 1 | Loader montase multibahasa (ref: bagian "Loader" di hsr-reference) | ⏳ belum mulai |
| 2 | Bingkai monitor + chrome jendela (app penuh di dalam bingkai, breadcrumb, tombol ↩) + restyle desktop | ⏳ belum mulai |
| 3 | Projects → gaya δ-me13 (rak folder timeline, progress bar hatch, tree + panel detail) | ⏳ belum mulai |
| 4 | Profile → "Penulis Penciptaan" (bikin ornamen buku di sini, dipakai ulang di tahap 5) | ⏳ belum mulai |
| 5 | Chronicles → tab Romawi, Daftar Isi, halaman cerita | ⏳ belum mulai |
| 6 | Resume → Mem.exe (dialog Continue / Recap / Switch) | ⏳ belum mulai |
| 7 | Contact (Kotak Pesan) + Display → gaya panel kaca | ⏳ belum mulai |

Aturan main: satu tahap selesai → direview pemilik → baru lanjut ke tahap berikutnya.

## Keputusan yang masih terbuka

Belum dijawab pemilik. **Tanyakan dulu sebelum mulai tahap terkait.**

1. **Scope:** fokus ke yang udah ada aja (tanpa hub sampul buku dua mode, tanpa app baru)? Usulan: iya.
2. **Urutan:** ikut tabel di atas, atau Projects (tahap 3) duluan? Projects adalah bagian yang paling diinginkan pemilik.
3. **Bahasa label UI:** Inggris ("Main Menu", "Continue") seperti konten sekarang, atau Indonesia seperti di screenshot game?
4. **Loader:** jumlah slide sekitar 9 (usulan) atau tetap 15 sapaan? Kecepatan sekitar 300 ms per slide?

Ide yang ditunda (cuma dikerjakan kalau pemilik minta):
- Hub sampul buku dengan dua mode: "As I've Written" (mode buku) dan "Beyond Mythology" (mode OS).
- App baru **Flame-Chaser** (peta konstelasi skill/project) dan **Catatan Admin.wav** (log/changelog).
- Halaman dedikasi ("This book is dedicated to …").

Kalau sebuah keputusan udah dijawab, catat di `docs/decisions/NNNN-judul.md` (ADR singkat) dan update bagian ini.

## Temuan di kode (belum dibenerin)

Bug:
- `app/page.tsx` (sekitar baris 40): komentar `// 2. Komponen Image ...` ditulis di dalam JSX, jadi ikut kerender sebagai teks. Ganti ke `{/* */}`. → tahap 0
- `components/ProjectsApp.tsx` (sekitar baris 187): titik indikator "Visual System" nggak kelihatan waktu project punya gambar (class `border-...` tanpa `border`/`bg`). → tahap 0 (atau otomatis hilang di tahap 3)

Konten:
- `data/projects.ts` (Columbina, proj-10): deskripsi bilang unit test dan Docker belum ada, tapi daftar `features` menyantumkan keduanya. Tanyakan pemilik mana yang benar.
- `components/ProfileApp.tsx`: bio masih menyebut "Golang, PowerBI, and Next.js", padahal stack utama sekarang C#/.NET. Tanyakan pemilik.
- `data/song.ts` + `public/audio/shatter-the-gods-rown.mp3`: typo nama file ("crown").
- `components/ProjectsApp.tsx`: teks "Go to Repositori".
- `components/ExperienceApp.tsx`: tombol kiri berlabel NEXT tapi memanggil `handlePrev` (urutannya dari terbaru). Dibenerin di tahap 5.

Performa (dikerjakan bareng tahap terkait, jangan diselipkan):
- Video PV total sekitar 83 MB, dan `MusicPlayer.tsx` udah memanggil `load()` sebelum musik diputar. Sebaiknya dimuat waktu play aja.
- `ProfileApp`, `ExperienceApp`, `ResumeApp` masih pakai `<img>`, padahal README mengklaim `next/image`.
- `app/page.tsx`: texture stardust diambil dari transparenttextures.com (situs eksternal). Sebaiknya di-host sendiri atau dibuat pakai CSS.
- `next.config.ts`: `allowedDevOrigins` di-hardcode ke IP LAN `192.168.1.42`.
