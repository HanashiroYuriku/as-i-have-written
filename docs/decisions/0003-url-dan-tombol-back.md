# 0003 — URL per halaman + tombol Back

Tanggal: 2026-12-21
Status: diterima

## Konteks
Dulu semua perpindahan (hub, mode buku, meja, app) cuma disimpen di state React. URL-nya gak pernah berubah, jadi Back di HP langsung keluar dari web, refresh selalu balik ke sampul, dan gak bisa ngirim link langsung ke satu project.

## Keputusan
1. **URL berbentuk path, bukan query:** `/`, `/book/<bagian>`, `/desk/<app>`, `/desk/projects/<slug>`. Lebih enak dibaca, dan tiap URL bisa punya judul, preview link, sama HTML statis sendiri (15c). `slug` project disimpen di `data/projects.ts`, jangan diganti kalo linknya udah disebar.
2. **Back = naik satu tingkat, sama kayak Esc / ↩.** Tingkatnya: sampul → buku/meja → app → gambar layar penuh / Colophon (dua yang terakhir gak ngubah URL). Balik halaman buku, ganti project, sama pindah buku ↔ meja gak nambah riwayat, jadi Back gak mundur satu-satu.
3. **Projects yang dibuka dari Constellation** balik ke peta (bintang + zoom tetep). Yang dibuka dari Afterword balik ke desktop.
4. **Dateng dari link langsung:** Back = keluar ke tempat asal (gak dijebak), ↩ tetep ke desktop.
5. **Loader tetep tampil sekali tiap tab baru, di URL mana pun** (keputusan pemilik), abis itu langsung ke halaman tujuan tanpa lewat sampul.
6. Yang gak masuk URL: bab Chronicles, baris Resume, bintang yang kepilih.

## Cara kerja
- `lib/routes.ts` = daftar URL + ubah URL ↔ layar. `lib/navigation.ts` = pindah halaman lewat History API bawaan browser (didukung Next, `usePathname` ikut berubah), halaman gak dimuat ulang.
- `components/HomeShell.tsx` (dulunya `app/page.tsx`) baca layar + app dari URL. Dipasang di `app/(site)/layout.tsx`, **bukan** di page: abis refresh, Next nganggep URL lain sebagai page yang beda dan masang ulang isinya, jadi musiknya bisa keputus.

## Konsekuensi
- Nambah app / bagian buku = tambah juga id-nya di `lib/routes.ts`. Kalo kelewat, TypeScript yang ngingetin.
- URL di luar daftar = 404.
- Abis refresh di dalem app terus naik sampe sampul, kadang butuh Back sekali lagi buat keluar situs (catatan riwayat entri lama ikut kehapus Next). Dibiarin, efeknya kecil.
