@AGENTS.md

# As I've Written — konvensi proyek

Web portfolio pribadi bertema UI "As I've Written" (Honkai: Star Rail, Amphoreus). Next.js 16 (App Router, dev pakai `--webpack`), React 19, TypeScript, Tailwind v4, Framer Motion, Lucide.

## Baca dulu sebelum kerja
- `docs/ROADMAP.md`: rencana enhancement, status tiap tahap, keputusan yang masih terbuka, dan temuan bug.
- `docs/design/hsr-reference.md`: deskripsi detail screenshot referensi game + spesifikasi loader. Screenshot aslinya **nggak ada di repo**, jadi dokumen ini satu-satunya acuan visual.
- `docs/decisions/`: catatan keputusan (ADR), kalau udah ada.

## Struktur
- `components/HomeShell.tsx`: shell situs (preloader, hub, mode buku, desktop, wallpaper, menu ikon, music player, jam, `SystemWindow`). Dipasang di `app/(site)/layout.tsx`, layar yang tampil ngikut URL.
- `lib/routes.ts` + `lib/navigation.ts`: daftar URL + pindah halaman (ADR 0003). Pindah layar/app selalu lewat sini, jangan pake state sendiri. Lapisan layar penuh baru (dialog, viewer) pake `lib/useOverlay.ts` biar Back nutup lapisannya.
- `components/PageText.tsx`: versi teks tiap halaman buat mesin pencari + tanpa JS. Nambah app / bagian buku = isi juga di sini (TypeScript yang ngingetin).
- `components/*App.tsx`: isi tiap "aplikasi" (Profile, Experience/Chronicles, Projects, Resume, Contact, Wallpaper/Display).
- `data/*.ts`: **semua konten** ada di sini. Update konten = edit data, bukan komponen.
- `context/WallpaperContext.tsx`: satu-satunya state global (wallpaper + flag video lagi diputar).
- `public/`: aset (audio, video, wallpaper, sertifikat, CV).

## Aturan
- Kerja bertahap sesuai `docs/ROADMAP.md`. Satu tahap selesai → tunggu review pemilik sebelum lanjut ke tahap berikutnya.
- Versi: web asli dikunci di tag `v1.0.0` + branch `v1` (jangan diubah). Enhancement masuk ke `master` dan akan dirilis sebagai `v2.0.0`. Kerjakan di branch `feat/...` atau langsung di `master` sesuai arahan pemilik.
- Ornamen bergaya game (bingkai, trim, pilar, medali, panel kaca) **dibuat sendiri pakai CSS/SVG**. Jangan ambil atau menjiplak artwork/aset game. Kartu tarot dan potret karakter diganti foto/gambar milik pemilik.
- Animasi berat (3D, partikel, hujan biner) dikurangi di mobile dan dimatikan kalau `prefers-reduced-motion`.
- Pesan commit pakai **bahasa Inggris** (format `feat: ... (stage N)`, `fix: ...`, `chore: ...`), tanpa baris co-author. Yang pakai bahasa Indonesia santai cuma komentar kode dan dokumen di `docs/`.
- Komentar pakai `//` gaya Indonesia santai, tanpa JSDoc. Di JSX pakai `{/* ... */}`, jangan `//` (itu kerender jadi teks).
- Refactor di luar scope tahap yang sedang dikerjakan dicatat dulu di ROADMAP, jangan diselipkan.
- Setelah tiap perubahan, laporkan lokasi perubahan per file dengan link `[file:line](path#Lline)` (nomor baris diambil lewat grep).
