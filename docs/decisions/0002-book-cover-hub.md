# 0002 — Hub sampul buku + mode buku

Tanggal: 2026-12-09
Status: diterima

## Konteks
Di [0001](0001-hsr-enhance-scope.md), hub dua mode sengaja dikeluarin dari scope. Setelah tahap 0–10 selesai, pemilik minta hub sampul buku dikerjain (ref: "Hub sampul buku" di `docs/design/hsr-reference.md` bagian 8).

## Keputusan
1. **Alur:** loader → hub → pilih mode. Hub muncul tiap halaman dibuka (termasuk pas loader di-skip).
2. **Hub layar penuh di luar monitor** (revisi pemilik, biar sesuai referensi): langit malam, siluet jauh, lantai air ungu, serpihan kelopak sakura pink menyala di belakang buku, buku berdiri di tengah. Monitor + desktop tetep ke-mount di belakang hub (di-`inert`), jadi musik yang lagi diputer gak putus.
3. **Dua mode:** "The Author's Desk" = desktop OS yang sekarang (gak diubah). "As I've Written" = mode buku. Nama "Beyond Mythology" dari referensi diganti karena kejauhan dari web portfolio; "The Author's Desk" langsung jelasin isinya (meja kerja penulis isi file-filenya).
4. **Mode buku pake ulang app yang udah bergaya buku**, disusun jadi satu buku berurutan: Dedication (baru) → Prologue (Profile) → Chapters (Chronicles) → Epilogue (Resume) → Afterword (baru: "still being written" + kontak + link ke Projects/Constellation). Konten tetep satu sumber di `data/`. Alternatif tampilan buku yang bener-bener baru ditolak: gede dan isinya dobel.
5. **Label kanan hub:** "This story is still being written…" dengan ikon pena (ganti "Cerita ini sudah tamat ✓" di referensi, karena kariernya masih jalan; nyambung sama judul "As I've Written").
6. **Balik ke hub dari desktop:** pil "⇄ Open 'As I've Written'" di pinggir kanan bingkai monitor (kayak referensi; di HP pindah ke bar atas), klik logo kiri atas, atau Esc. Tombol ✕ gak dipake (permintaan pemilik). Di hub sendiri gak ada pil, karena dobel sama entri "The Author's Desk".
7. **Mode buku (11b-1):** layar penuh juga (latar hub digelapin), halaman di tengah isinya app buku yang udah ada. Daftar isi = medali bergambar (matahari terbit / buku kebuka / bulan sabit) disambung benang emas di kanan halaman (HP: titik di bar bawah), pindah lewat tab / ‹ Previous · Next ›, sengaja tanpa panah keyboard (bentrok sama ←/→ di Chronicles + Resume). Halaman terakhir keinget selama sesi. Logo / Esc = balik ke hub. Pil "⇄ Open 'The Author's Desk'" langsung ke meja, posisinya di bar atas kanan (bukan pinggir kanan kayak di meja), soalnya di situ dia nutupin isi app buku. Buku di hub juga bisa diklik buat masuk.
7. **Buku:** 3D (CSS 3D, muka depan SVG), miring kayak referensi, gak ada animasi jalan sendiri; cuma ngelirik dikit ngikut kursor (mouse aja, diem di HP / reduced motion). Sampul: bingkai perak, pita lengkungan di atas, panel biru malam, cincin fase gerhana + matahari bintang (bukan zodiak), tutup sudut emas. Semua digambar sendiri pake SVG/CSS; komposisi + suasananya ngikut referensi, detail artwork-nya gak dijiplak.

## Konsekuensi
- Dikerjain bertahap: 11a hub + mode OS, 11b mode buku, 11c polish HP + animasi pindah mode. 11c dipecah: 11c-1 animasi pindah mode (buka buku = sampul 3D kebuka; masuk/keluar meja = monitor nyala/padam ala CRT; reduced motion = fade), 11c-2 polish HP mode buku + meja. Polish HP hub digabung ke 12f biar gak dobel kerja.
- Selama 11b belum jadi, entri mode buku di hub tampil tapi nonaktif ("coming soon"), soalnya pemilik push manual dan bisa ke-deploy di tengah jalan. Udah aktif sejak 11b-1 (Prologue / Chapters / Epilogue dulu); Dedication + Afterword masuk di 11b-2. Link app dari Afterword pindah ke meja dan app-nya kalo ditutup balik ke desktop, bukan ke buku: biar gak perlu state "asal" tambahan, halaman bukunya tetep keinget.
- Kalimat dedikasi nunggu dari pemilik; sementara pake placeholder.
