# Referensi visual — UI "As I've Written" (HSR)

Dokumen ini adalah deskripsi tertulis dari screenshot game (resolusi 1280×720, UI berbahasa Indonesia) yang dipakai pemilik sebagai acuan. Screenshot aslinya **nggak disimpan di repo** karena isinya aset game berhak cipta. Kalau pemilik menaruh file-nya di folder `ref/` di luar repo, lihat langsung ke sana. Kalau nggak ada, pakai deskripsi ini.

Aturan: semua bentuk di bawah dibuat ulang sendiri pakai CSS/SVG. Artwork karakter (kartu tarot, potret) **jangan** ditiru. Ganti dengan foto/gambar milik pemilik.

## Elemen yang dipakai di semua layar

- **Breadcrumb kiri atas:** ikon logo kecil berbentuk buku/simbol emas, lalu dua baris teks. Baris atas "Seperti yang Kutulis" (warna emas/krem, kecil), baris bawah nama layar atau app (putih).
- **Kanan atas:** tombol ✕ (di hub/desktop) atau ↩ kembali (di dalam app). Ikonnya garis tipis putih.
- **Kiri bawah:** teks kecil abu-abu "UID:802292033".
- **Bingkai monitor (mode OS):** persegi panjang dengan garis ganda tipis putih/abu dan sudut tegas. Isinya layar yang bertekstur scanline. Di luar bingkai: awan putih kebiruan / lantai terang, plus kotak-kotak piksel biru kecil yang berkedip.
- **Partikel:** kelopak pink-ungu bercahaya dan serpihan kristal biru yang melayang pelan.

## 1. Desktop OS — "Melampaui Mitologi"
- Di dalam bingkai monitor, latarnya langit malam ungu dengan kelopak bercahaya.
- **Grid ikon 3×2** di tengah. Tiap ikon: kotak persegi gelap semi-transparan (sekitar 105 px, sudut sedikit membulat), ikon putih/biru muda di tengah, nama `.exe` putih di bawahnya.
- Nama app di game: Kronik Pahlawan Amphoreus.exe, Jalan Takdir Flame-Chaser.exe, Mem.exe, Catatan Admin.wav, δ-me13.exe, Kotak Pesan.exe.
- **Bar bawah di dalam bingkai:** teks "Menu Utama" dan jam "01:22", rata kanan, abu terang.
- Kiri bawah: tombol bulat besar dengan ikon hadiah ("Imbalan Penulis"), cincin biru bercahaya.
- Kanan atas: tombol pil gelap "⇄ Buka 'Seperti yang Kutulis'" (buat pindah ke mode buku).

## 2. Chrome jendela app (mode OS)
- App dibuka **penuh di dalam bingkai monitor yang sama**, bukan modal pop-up.
- Breadcrumb berubah jadi "Seperti yang Kutulis / NamaApp.exe". Tombol kanan atas jadi ↩.

## 3. δ-me13.exe → acuan untuk Projects (PRIORITAS PEMILIK)
- **Latar:** gradien vertikal, navy hampir hitam di atas sampai biru-lavender terang (sekitar `#a9b4f0`) di bawah. Ada kolom digit biner 0/1 samar yang "jatuh" di bagian atas kanan. Kotak-kotak glitch biru (persegi panjang kecil solid) muncul dan hilang secara acak.
- **Header kategori** di bagian atas: teks besar putih-biru "Dasar Eksperimen", diikuti garis tipis panjang sampai ke kategori berikutnya ("Progres Eksperimen", terpotong di tepi kanan, artinya rak bisa di-scroll horizontal). Ada garis pembatas vertikal tipis antar kategori.
- **Rak folder:**
  - Deretan **panel kaca tipis berdiri tegak**, rapat seperti kartu indeks dilihat dari samping (tinggi sekitar 100 px, lebar sekitar 25 px, ada celah kecil).
  - Outline putih transparan, isi biru gelap transparan, sedikit perspektif/skew.
  - Panel "pengisi" warnanya redup.
- **Kelompok file:** 3–4 panel yang lebih terang dan outline-nya lebih putih. Di panel tengahnya ada tab folder kecil berbentuk persegi putih. Label teks putih di atas kelompok ("Logika Algoritma", "Tindakan Pencegahan", "Arsip Eksperimen").
- **Kelompok aktif:**
  - Panel-panelnya **mekar/terbuka ke depan secara 3D**, dengan cahaya cyan-putih dan partikel kecil.
  - Ikon folder putih menyala di tengah.
  - Label di atasnya masuk ke kotak abu-biru ("Informasi Dasar"), dengan segitiga kecil ▼ di bawah label.
- **Kursor:** garis vertikal tipis putih dari kelompok aktif turun menembus progress bar. Ada segitiga ▲ putih di bawah progress bar.
- **Progress bar:** selebar layar, tinggi sekitar 28 px, border tipis. Kiri: kotak gelap berisi "0%" besar putih. Sisanya: pola **garis diagonal** (hatch) gelap.
- **Panel bawah**, dua kolom dengan border tipis dan latar semi-transparan:
  - **Kiri (sekitar 1/3 lebar):** daftar tree. Item induk aktif diblok **biru muda solid (sekitar `#6db8ff`)** dengan teks gelap tebal. Sub-item ("Tongkat Kuasa δ-me13", "Lygus", "Irontomb") menjorok ke dalam, dengan garis vertikal tipis di sebelah kirinya.
  - **Kanan:** header "⊕ Informasi Dasar" diikuti garis tipis. Di bawahnya kotak konten inset dengan border tipis, tekstur scanline horizontal samar, dan teks putih-abu.
- **Mapping ke web:**
  - kategori = `folderName`;
  - kelompok file = satu project, label = `title`;
  - persentase = posisi project aktif;
  - tree = project → Overview / Core Specifications / Tech / Gallery / Repository;
  - panel kanan = isi bagian yang dipilih.

## 4. Catatan Admin.wav → acuan gaya untuk Contact / panel kaca
- Panel kaca dengan latar awan ungu-pink-biru blur dan scanline horizontal.
- Judul putih di tengah atas.
- Baris-baris teks diawali `>>>`, dikelompokkan per blok. Tiap blok punya ikon speaker ◀ kecil di kiri, dan garis vertikal tipis menghubungkan antar blok. Blok yang aktif/disorot diberi border tipis persegi.
- Ada scrollbar tipis vertikal di kanan.

## 5. Mem.exe → acuan untuk Resume
- Buku terbuka dengan bingkai kayu/perunggu gelap di sudut, dan **trim emas bergelombang** (pola lingkaran/gulungan berulang) di tepi atas.
- Kiri: Mem besar (maskot chibi pink-ungu bersayap, dengan bintang dan pena bulu). Repo udah punya `public/mem.webp`.
- Kanan atas: judul "Hari-Hari Bersamamu" di antara dua garis tipis, plus tombol pil emas "Rekap" di kanan.
- **Kotak dialog:** krem terang dengan border tipis dan sudut sedikit membulat, berisi satu kalimat. Tombol pil coklat kecil "Lanjutkan ◆" di kanan bawah kotak.
- Kiri bawah: tombol pil coklat panjang "◆ Ganti".
- Latar kertas krem dengan motif titik/segitiga samar dan siluet matahari di sudut.
- **Mapping:** item timeline = baris dialog (satu per klik, efek mengetik). "Recap" = tampilkan semua timeline. "Switch" = ganti bahasa CV ID/EN. Tombol sertifikat muncul di dialog kalau item itu punya sertifikat.

## 6. Penulis Penciptaan → acuan untuk Profile
- Buku dua halaman, dengan **pita terakota (sekitar `#b5583a`)** di tepi atas dan bawah, ornamen ✦ putih di keempat sudut, dan lipatan tengah yang samar.
- **Kiri:**
  - teks kecil terakota di atas judul;
  - judul besar sans-serif coklat tua "Penulis Penciptaan";
  - garis bawah terakota;
  - quote rata tengah di bawahnya.
- **Kanan:** **kartu bergaya art-nouveau**:
  - bingkai emas dengan bagian atas melengkung;
  - medali-medali bulat di sekeliling lengkungan;
  - pilar tipis di kedua sisi;
  - pita nama di bawah dengan ornamen bulu;
  - tombol 🔍 bulat di pojok kanan atas kartu.
  - Foto pemilik masuk ke bagian ini.
- **Latar halaman:** siluet pilar Yunani di kedua tepi, awan bergaya flat, dan figur bersujud. Semuanya warna krem-coklat muda yang samar.

## 7. Kronik / Bab → acuan untuk Chronicles
- **Daftar bab:**
  - Kiri: kartu besar.
  - Kanan: "Bab 1" kecil, judul bab, dan ornamen garis "—∞—".
  - Di bawahnya 5 baris pil krem: ikon ✓ abu, angka Romawi merah (I–V), judul, dan tombol panah coklat di ujung kanan.
- **Tab di sisi kanan buku:** tab-tab bulat krem bertumpuk vertikal. Tab paling atas berisi logo, sisanya I, II, III, IV, V (dengan ✓ kecil). Tab aktif menonjol keluar.
- **Tab "Daftar Isi":** tab persegi oranye-terakota yang menempel di tepi atas buku, kanan.
- **Halaman cerita:**
  - Kiri: label pil emas "1-1", lalu paragraf serif rata tengah dengan beberapa baris italic coklat-merah.
  - Kanan: ilustrasi dengan tepi pudar/sobek (sepia), caption italic merah-coklat bergaris bawah di bawahnya, dan ikon ▶ kecil di pojok kanan atas.
  - Tombol oranye "‹ Sebelumnya" di kiri bawah, tombol "›" di kanan bawah, titik halaman di tengah bawah.
- **Daftar Isi (grid):** halaman krem dengan pita terakota vertikal di tepi kiri dan siluet pilar + figur. Judul besar "Daftar Isi" dengan garis terakota. Grid 6×2 potret persegi berbingkai tipis dengan nomor besar di pojok kiri atas, teks kecil dan judul dua baris di bawahnya, dan garis bawah tipis. Ada potret highlight lebih besar di kanan atas.
- **Mapping:** pengalaman di `data/experiences.ts` = bab (tab I–VI). Foto dokumentasi masuk ke halaman cerita. Grid Daftar Isi menampilkan semua bab.

## 8. Lainnya (nggak dipakai sekarang, buat ide yang ditunda)
- **Hub sampul buku:** buku tebal perak-biru dengan lingkaran zodiak dan matahari bercahaya, berdiri di atas permukaan air ungu yang memantulkan bayangan. Kiri: dua entri berikon bulat ("Jalan Takdir Flame-Chaser", "Kronik Pahlawan Amphoreus"). Kanan: "Cerita ini sudah tamat ✓".
- **Dedikasi:** halaman krem dengan medali bulat berisi "Buku ini didedikasikan untuk …", dua figur mengangkat tangan ke arah medali, dan pilar di tepi.
- **Flame-Chaser:** peta konstelasi. Lingkaran biru berlapis dengan 12 node potret bulat berbingkai emas di cincin luar, dihubungkan garis emas melengkung ke potret di pusat. Ada slider zoom (− ● +) di bawah.

## Loader (pengganti `components/Preloader.tsx`)

Sumber: artifact milik pemilik https://claude.ai/code/artifact/94fc6dd0-c6dc-4a66-8f9b-8997c1717366 (bisa dibaca pakai tool artifact kalau akunnya sama).

- Montase sapaan "Hello, World" multibahasa dengan **potongan keras tanpa fade**, sekitar 250–380 ms per slide. Tiap bahasa punya "layar" sendiri:
  1. grid teks "Hello, World!" berulang yang bergeser;
  2. 你好，世界! di atas noise piksel warna-warni (canvas), label hitam miring;
  3. Привет, мир! dengan glitch irisan horizontal;
  4. Bonjour le monde! di latar langit biru muda;
  5. Hallo, Welt! gaya terminal monospace dengan glow + scanline + kursor berkedip;
  6. Xin Chào, Thế Giới! italic di atas gradien biru miring;
  7. Halo, Dunia! dengan RGB split yang bergetar;
  8. Γειά σας, κόσμε! di layar CRT putih melengkung;
  9. slide akhir "Hello, World!" ditahan sekitar 1.6× lebih lama, lalu konten muncul.
- Ada progress bar tipis di bawah.
- **Penyesuaian buat web ini:**
  - Teal di artifact diganti palet Amphoreus: indigo/ungu kosmik, cyan, pink kelopak `#f498b8`, krem/terakota.
  - Font lewat `next/font`, bukan `<link>` Google Fonts.
  - Pertahankan klik-untuk-skip dan `sessionStorage` `hasSeenIntro` (cuma muncul sekali per session).
  - Kalau `prefers-reduced-motion`, langsung ke slide akhir.
