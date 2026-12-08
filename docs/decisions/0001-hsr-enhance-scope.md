# 0001 — Scope dan arah enhancement v2

Tanggal: 2026-12-08
Status: diterima

## Konteks
Pemilik ingin web portfolio v1 (tag `v1.0.0`) di-enhance supaya semirip mungkin dengan UI "As I've Written" di Honkai: Star Rail. Acuannya screenshot game, yang dideskripsikan di `docs/design/hsr-reference.md`.

## Keputusan
1. **Konsepnya tetap, tampilannya boleh berubah.** Desktop OS + app `.exe` + loader dipertahankan sebagai konsep, lalu tampilannya di-enhance semirip mungkin dengan referensi. Hub dua mode, app baru (Flame-Chaser, Catatan Admin), dan halaman dedikasi **tidak** masuk scope.
2. **Urutan kerja ikut tabel tahap 0 sampai 7 di `docs/ROADMAP.md`**, berurutan dari awal.
3. **Label UI pakai bahasa Inggris** ("Main Menu", "Continue", "Recap", "Previous", dst.), selaras dengan konten yang sekarang.
4. **Loader dicoba dulu** dengan usulan awal: sekitar 9 slide, sekitar 300 ms per slide, lalu disesuaikan setelah pemilik melihat hasilnya.

## Konsekuensi
- Struktur halaman (`app/page.tsx` + `SystemWindow` + `*App.tsx` + `data/*`) tetap jadi kerangka. Perubahannya di sisi presentasi.
- Jumlah slide dan kecepatan loader belum final, jadi dibuat gampang diubah (data slide dipisah dari komponen).
