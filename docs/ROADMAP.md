# Roadmap — Enhancement tema HSR

Tujuan: tampilan yang **udah ada** (desktop + 6 app + loader) di-enhance supaya semirip mungkin dengan UI "As I've Written" di Honkai: Star Rail. Acuan visualnya ada di [design/hsr-reference.md](design/hsr-reference.md).

Versi: web asli = tag `v1.0.0` / branch `v1` (dikunci). Hasil enhancement ini masuk ke `master` dan dirilis sebagai **`v2.0.0`** (udah dirilis: tag `v2.0.0`, tahap 0–9 selesai). Patch keamanan `next`/`sharp` dikerjain pemilik sendiri setelah rilis.

## Status tahap

| Tahap | Isi | Status |
|---|---|---|
| 0 | Fondasi: `npm install`, benerin bug kecil (lihat "Temuan") | ✅ selesai |
| 1 | Loader montase multibahasa (ref: bagian "Loader" di hsr-reference) | ✅ selesai |
| 2 | Bingkai monitor + chrome jendela (app penuh di dalam bingkai, breadcrumb, tombol ↩) + restyle desktop | ✅ selesai |
| 3 | Projects → gaya δ-me13 (rak folder timeline, progress bar hatch, tree + panel detail) | ✅ selesai |
| 4 | Profile → "Penulis Penciptaan" (bikin ornamen buku di sini, dipakai ulang di tahap 5) | ✅ selesai |
| 5 | Chronicles → tab Romawi, Daftar Isi, halaman cerita | ✅ selesai |
| 6 | Resume → Mem.exe (dialog Continue / Recap / Switch) | ✅ selesai |
| 7 | Contact (Kotak Pesan) + Display → gaya panel kaca, + Author's Reward jadi panel Colophon | ✅ selesai |
| 8 | Polish HP: tampilan HP berdiri (8a), HP miring/landscape (8b), warna bar loading Projects (8c) | ✅ selesai |
| 9 | Polish lanjutan: bar bawah baru (9a), keterangan fungsi ikon desktop (9b), judul buku Cormorant (9c), animasi buka-tutup app (9d), favicon + gambar preview link (9e) | ✅ selesai |
| 10 | Constellation.exe (peta skill gaya Flame-Chaser): peta statis + data (10a), pilih node + panel + sambungan ke Projects (10b), zoom + geser peta (10b-2), polish HP (10c) | 🔄 10a ✅, 10b selesai, nunggu review |

Aturan main: satu tahap selesai → direview pemilik → baru lanjut ke tahap berikutnya.

## Keputusan

Udah diputuskan, detailnya di [decisions/0001-hsr-enhance-scope.md](decisions/0001-hsr-enhance-scope.md):
1. Konsepnya tetap (desktop OS + app + loader), tampilannya di-enhance semirip mungkin dengan referensi.
2. Urutan kerja ikut tabel tahap 0 sampai 7.
3. Label UI pakai bahasa Inggris.
4. Loader dicoba dulu: sekitar 9 slide, sekitar 300 ms per slide, lalu disesuaikan. Setelah dicoba, pemilik minta durasinya lebih lama, jadi sekarang 17 bahasa. Ternyata 5,6 detik kelamaan, jadi tiap slide dipercepat ke 250 ms (total sekitar 4,6 detik).

Ide yang ditunda (cuma dikerjakan kalau pemilik minta):
- Hub sampul buku dengan dua mode: "As I've Written" (mode buku) dan "Beyond Mythology" (mode OS).
- ~~App baru **Flame-Chaser**~~ (dikerjain di tahap 10 sebagai `Constellation.exe`) dan **Catatan Admin.wav** (log/changelog; usulan agent: skip, gayanya udah dipake Contact).
- Hub sampul buku (dua mode) dikerjain **setelah** tahap 10 (keputusan pemilik 2026-12-09).
- Halaman dedikasi ("This book is dedicated to …").

Kalau sebuah keputusan udah dijawab, catat di `docs/decisions/NNNN-judul.md` (ADR singkat) dan update bagian ini.

Pilihan default di tahap 2 (diambil agent, belum dikonfirmasi pemilik, gampang diganti):
- Tombol bulat kiri bawah ("Author's Reward") membuka app Resume/CV. **Diputuskan pemilik (tahap 6):** isinya dobel dengan ikon Resume di desktop, jadi di tahap 7 diganti jadi panel **Colophon** (ucapan terima kasih, info situs v2.0.0 + stack + link repo, disclaimer fan-made tema HSR milik HoYoverse).
- Teks kiri bawah: `UID: HanashiroYuriku`.
- Tombol ✕ di desktop dan tombol pindah mode ("⇄ Open 'As I've Written'") nggak dibuat, karena belum ada mode buku. Tombol ↩ cuma muncul waktu app terbuka, dan Esc juga bisa dipakai buat kembali.
- Tagline "A Story about Tomorrow, dedicated to you." dan kutipan epilog tetap ada di dalam layar.
- Di HP: bingkai lebih tipis, tombol bulat dan UID disembunyikan, separuh kelopak dimatikan.

Pilihan default di tahap 4 (diambil agent, belum dikonfirmasi pemilik):
- Kartu foto ikut gaya kartu tarot referensi (bingkai garis runcing, tepi hologram, gradasi terakota). Atas permintaan pemilik, pita nama, busur medali di atas kepala, dan garis pilar putih di sisi foto dihapus.
- Viewer gambar fullscreen dipisah ke `components/ImageViewer.tsx` biar bisa dipake ulang (sekarang cuma Projects; zoom foto di Profile dihapus atas permintaan pemilik).
- Ornamen buku (`BookSpread`, `BookPillar`, `BookCloud`) ada di `components/BookSpread.tsx`, disiapin buat dipake ulang di tahap 5.

Pilihan default di tahap 5 (diambil agent, belum dikonfirmasi pemilik):
- Urutan bab dari yang paling lama: Bab I = Kumon, bab terakhir = Backend Engineer Intern. `data/experiences.ts` nggak diubah, dibalik di komponen.
- App dibuka di halaman Contents yang membentang di dua halaman (ikut referensi): judul + highlight bab terbaru di atas, deretan sampul semua bab di bawah, pita terakota + pilar di tepi kiri.
- Sampul bab di Contents pakai ilustrasi SVG gaya lukisan vas Yunani buatan sendiri (`components/ChapterArt.tsx`). Selang-seling figur hitam di atas terakota dan figur terakota di atas langit malam. Tiap bab jadi versi "mitos"-nya: lempeng sempoa + laurel (Kumon), Talos si raksasa perunggu (Robotics), amphora mengepul bertulis `{ }` (Java), labirin Daedalus + benang Ariadne (SAR), cendekiawan + pohon zaitun bercabang biner (Assistant Lecturer), kuil berpilar-server + api oracle (Backend Intern). Versi pertama (ikon flat warna-warni) diganti karena nggak nyambung sama tema. Bisa diganti gambar sendiri lewat kolom `cover` di `data/experiences.ts` (`{ src: '/chapters/xxx.png' }`).
- Tab "Contents" ada dua (tab terakota di atas buku + tab bulat paling atas), sama kayak referensi.
- Halaman cerita: kiri label "Chapter N", periode, judul, ornamen —∞—, role italic, deskripsi rata tengah. Kanan foto dokumentasi dengan tepi pudar, caption, dan tombol fullscreen (pakai `ImageViewer`, biar sertifikat tetap kebaca).
- Panah kiri/kanan keyboard buat pindah bab.
- `BookSpread` dapet prop `trim="gold"` (pita emas bergerigi).

Pilihan default di tahap 6 (diambil agent, belum dikonfirmasi pemilik):
- Mem nyeritain timeline CV dari yang paling lama ke terbaru (`data/resume.ts` nggak diubah, dibalik di komponen). Satu baris per klik dengan efek mengetik. Continue waktu teks lagi diketik = langsung tampilin semua. Abis baris terakhir tombolnya jadi "From the start".
- Enter / panah kanan = Continue. Kalau `prefers-reduced-motion`, teks langsung muncul tanpa efek mengetik.
- "Recap" = daftar semua baris dari yang terbaru ke terlama (atas permintaan pemilik), klik salah satu buat lompat ke sana.
- "Switch CV" = ganti bahasa CV (EN/ID) buat tombol "Download CV" di sebelahnya. Default EN. Labelnya awalnya cuma "Switch", diganti atas permintaan pemilik biar jelas.
- Deskripsi tiap baris (dialog + Recap) tampil kayak kutipan, sama kayak v1: serif italic dan diapit “...”. Tanda kutipnya ikut diketik. Atas permintaan pemilik.
- Tombol sertifikat + link "Verify" muncul di kotak dialog kalau barisnya punya. Sertifikat dibuka pakai `ImageViewer` (ID sertifikat ada di judul viewer). Modal sertifikat lama dihapus.
- Judul "ECHOES OF THE PAST" (awalnya "Days With You", diganti pemilik) pakai Cormorant Garamond semibold kapital (`--font-cormorant` dari `app/layout.tsx`) atas permintaan pemilik. Siluet matahari di sudut kiri atas.
- Ide, belum dikerjakan: judul buku lain (Contents, judul bab, nama di Profile) bisa ikut Cormorant biar seragam. Tunggu keputusan pemilik.

Pilihan default di tahap 7 (diambil agent, belum dikonfirmasi pemilik):
- Panel kaca bersama di `components/GlassPanel.tsx` (`GlassPanel`, `GlassBlock`, `glassRow`): awan ungu-pink-biru blur + scanline, judul putih kapital, blok `>>>` dengan ikon speaker dan garis vertikal penghubung, baris aktif/hover dapet bingkai persegi tipis.
- Contact: gabungan dua versi yang dicoba (atas persetujuan pemilik). Judul dan teks pembuka lama ("Signal Transmission"), kerangka blok `>>>` ala "Catatan Admin" (3 kelompok lewat kolom `group` di `data/contacts.tsx`: Professional / Chat / Social), dan isi tiap blok grid kartu 2 kolom ala versi lama dengan warna panel kaca. Ikon TikTok dan Line diganti versi garis tepi (bentuk ikon Tabler, MIT) atas permintaan pemilik.
- Display: latar panelnya wallpaper aktif yang di-blur (kalau wallpaper nyala). Toggle on/off pakai `role="switch"`.
- Colophon: panel bergaya halaman buku di atas desktop (bukan app baru), judulnya "See You Tomorrow" (pilihan pemilik), isinya dari `data/colophon.ts`. Esc / klik di luar = tutup. Di HP tombol Author's Reward yang bulat disembunyiin, jadi ada tombol 🎁 kecil di bar bawah.
- Judul layar utama di header: "A Story About Tomorrow, Dedicated to You" (pilihan pemilik, gantiin "Beyond Mythology" yang merupakan nama desktop di game). Tagline di dalam layar (`HeroHeader`) dihapus biar area desktop lebih lega.
- Ikon desktop diganti ilustrasi dua warna putih + biru periwinkle buatan sendiri (`components/DesktopIcons.tsx`), kotaknya gelap transparan bergradasi tanpa garis tepi, ikut gaya referensi.
- Aturan font (disetujui pemilik): **mode komputer/OS pakai mono** (JetBrains Mono): Contact, Display, Projects, label ikon desktop, breadcrumb header, UID, label Author's Reward, Main Menu, tanggal + jam, tagline, music player. **Mode buku tetap** pakai font buku (Profile, Chronicles, Resume, Colophon). Kutipan epilog tetap serif miring, loader tetap sans multibahasa.
- Versi di Colophon ditulis `2.0.0` di data. `package.json` udah disamain jadi `2.0.0` waktu rilis `v2.0.0`.
- Scrollbar global (cyan, warisan tema lama) disembunyiin di app buku (Profile, Chronicles, Resume) karena nggak nyambung. Daftar Recap pakai scrollbar tipis warna emas.

Tahap 8 (polish HP, hasil cek pakai Chrome headless di 390×844, 360×740, dan 844×390):
- 8a, HP berdiri: tombol Recap di Resume turun ke baris sendiri di bawah judul (sebelumnya kepotong/hilang). Tombol Switch CV + Download CV di HP numpuk di tengah dengan lebar sama, di desktop tetap sejajar di kiri bawah. Kartu Contact di HP lebih ramping dan isinya boleh turun baris (email dipotong per karakter), di desktop tetap dipotong. Tab bab Chronicles dikecilkan di bawah 640px biar 7 tab muat di 360px. Judul header di HP pakai 13px dan boleh dua baris. Angka Romawi di sampul bab digeser masuk ke dalam sampul dan diganti krem dengan bayangan gelap (atas permintaan pemilik).
- Ruang kosong di bawah halaman bab yang sempat kelihatan ternyata cuma efek scroll pas animasi ganti halaman, bukan bug (tinggi konten diam = tinggi wadah).
- 8b, HP miring: sebelumnya HP miring (lebar ≥768 tapi tinggi sekitar 390) kena layout desktop dua kolom dan rusak. Sekarang varian `md:` ditimpa di `app/globals.css` jadi butuh lebar ≥48rem **dan** tinggi ≥30rem (480px), jadi HP miring otomatis pakai layout HP (satu kolom, bisa di-scroll). Laptop pendek (varian `short:`, tinggi sampai 720px) tetap dapat layout desktop. Yang ikut disamain: titik snap rak Projects di JS (`MD_QUERY`) dan ukuran panel di `ProjectsApp.module.css`, karena dua-duanya harus cocok sama posisi garis kursor. Tambah varian `phone-land:` (lebar ≥40rem, tinggi <30rem) buat ngerapetin: 6 ikon desktop sebaris (desktop muat tanpa scroll) dan Mem dikecilin. Kartu Contact jadi 2 kolom mulai 640px.
- 8c, bar loading Projects (permintaan pemilik): warna isi abu di 0%, biru `#6db8ff` sekitar 25% (ditahan sampai 65%), lalu geser ke merah `#ff4d5e` di 100%. Campurannya pakai `color-mix` oklch biar transisinya lewat ungu-magenta. Mulai 85% masuk mode error: kotak persen, garis miring, kursor, glow folder, label, hujan biner, kotak glitch, dan kotak judul project jadi merah, ditambah lapisan merah di belakang konten dan kedip glitch merah tipis yang terus berulang pelan selama mode error (siklus 7 detik: kedip ganda di awal + satu di tengah), atas permintaan pemilik biar gak ganggu. Di 100% muncul label `[ERROR]` yang kedip pelan. Kedip dan animasi mati kalau `prefers-reduced-motion`.

Tahap 9 (disetujui pemilik, efek suara klik dibatalin karena bakal berisik, kotak glitch biru di luar bingkai dibiarin):
- 9a, bar bawah: pemutar musik ganti gaya "tray" tanpa kotak dan tanpa cyan (putih + periwinkle kayak ikon desktop), label "Phonograph.exe" dihapus, judul lagu geser pelan bolak-balik kalo kepanjangan (`@keyframes marquee` di `globals.css`, jaraknya diitung pake ResizeObserver; reduced motion = dipotong "..."). Pemutar musik + jam pindah ke kanan dipisah garis tipis, jam dua baris (jam di atas, tanggal kecil di bawah). Teks "Main Menu" dihapus karena di web ini gak ada fungsinya. Kiri bar dikosongin buat tombol Author's Reward. Awalan "[VID]" di judul lagu (`data/song.ts`) dihapus, gantinya ikon film kecil yang muncul otomatis kalo lagunya punya `video` (usulan agent, disetujui pemilik).
- 9b, keterangan fungsi di ikon desktop (`hint` di daftar `apps`, `components/DesktopMenu.tsx`): `// about me`, `// experience`, `// projects`, `// resume`, `// contact`, `// wallpaper`, mono periwinkle redup. Cuma disembunyiin di layar lebar yang pake mouse (`md:pointer-fine:`), muncul pas hover/fokus. Di HP dan tablet layar sentuh selalu keliatan karena gak ada hover. Tempatnya selalu disediain (cuma opacity yang berubah) biar ikon gak lompat.
- 9c, judul buku pake Cormorant (`components/ExperienceApp.tsx`): "Contents" kapital semibold dengan jarak huruf lebar (senada sama "Echoes of the Past" di loader dan "See You Tomorrow"), judul bab Cormorant semibold huruf biasa (bukan kapital, soalnya judulnya panjang) dan ukurannya dinaikin dikit karena huruf kecil Cormorant emang lebih mungil. Nama di Profile tetap serif v1.
- 9d, animasi buka-tutup app (`components/SystemWindow.tsx`, prop `variant`; daftar app buku ada di `BOOK_APPS` di `app/page.tsx`): app buku (Profile, Chronicles, Resume) kebuka kayak sampul, mulai dari tengah, agak kecil, miring dikit (rotateY + rotate tipis), terus rata dalam ~0.45 detik. App OS (Projects, Contact, Display) pake glitch ~0.25 detik: geser kiri-kanan dikit + kedip, plus satu garis scan periwinkle nyapu dari atas ke bawah. Kalo `prefers-reduced-motion`, dua-duanya jadi fade biasa. Perspective cuma dipasang selama rotateY belum 0, biar pas diem transform-nya `none` dan teks gak buram.
- 9e, favicon + gambar preview link. Favicon `app/icon.svg` (buku kebuka emas `#e4c58d` di kotak navy, digambar sendiri), gantiin `favicon.ico` bawaan create-next-app yang dihapus. Gambar preview 1200×630 di `app/og/route.tsx` (statis, dibikin pas build): navy kayak latar monitor, "Hanashiro Yuriku" kecil, "As I’ve Written" Cormorant gede, garis emas + bintang SVG, tagline miring. Didaftarin manual lewat `metadata.openGraph` + `twitter` (kartu gede) di `app/layout.tsx`. Font Cormorant TTF (OFL) disimpen di `assets/fonts/` karena `ImageResponse` gabisa pake woff2 dari next/font.
  - Kenapa bukan `app/opengraph-image.tsx`: loader metadata Next versi webpack (`next-metadata-route-loader.js`, dipake `npm run dev`) nyisipin path file ke string kutip satu tanpa di-escape, jadi patah gara-gara tanda kutip di nama folder "As I've Written" dan seluruh halaman error 500. Kalo Next udah benerin ini (atau foldernya gak ada kutipnya), boleh dipindah balik ke file konvensi.
  - `metadataBase` diset ke `https://dionisius.seleniasync.com` (deploy di Vercel, domain dari Cloudflare) di `app/layout.tsx`. Kalo domainnya ganti, ubah di situ.
- Fix setelah rilis, tombol bab Chronicles di HP (`components/ExperienceApp.tsx`): di HP dua halaman ditumpuk, jadi dulu "Previous" ada di halaman atas dan › di bawah gambar. Sekarang di HP tombol › (bulat, sama kayak di desktop) pindah ke baris yang sama dengan "Previous" dan titik bab gak ditampilin, dan baris titik + › di halaman kanan cuma tampil di layar lebar.
- Fix setelah rilis, halaman Contents di HP: "CONTENTS" versi Cormorant kapital (9c) lebih lebar, jadi gambar bab terbaru di kanan atas kedorong keluar halaman. Di HP judulnya dikecilin (`text-[1.6rem]`, jarak huruf `0.06em`), gambarnya `w-20` di bawah 640px, dan gambarnya `shrink-0` biar gak pernah kegencet.
- Nama di judul tab (`metadata.title`) dan gambar preview link diganti dari "Hanashiro Yuriku" jadi "Dionisius Geovanni Caesario". UID di pojok desktop tetap HanashiroYuriku.
- Fix setelah rilis, kartu Contact di HP (`components/ContactApp.tsx`): dulu nilainya boleh patah di huruf mana aja (`overflow-wrap:anywhere`), jadi muncul "@d.geovannicaesari / o". Sekarang di bawah `md` teksnya `text-xs`, cuma boleh turun baris di spasi atau sebelum "@" (dipasangin `<wbr>`), dan panah kirim (hiasan) disembunyiin biar teksnya dapet ruang. Desktop tetap satu baris + dipotong kayak sebelumnya.
- Polish Projects setelah rilis (`components/ProjectsApp.tsx` + `ProjectsApp.module.css`):
  - Progress bar gemeter pas mode error (`.shake`, 85–99%: tiap 3 detik gemeter ~0.3 detik ±2px; `.shakeHard`, 100%: tiap 1.6 detik ~0.4 detik ±3px). Mati kalo `prefers-reduced-motion`.
  - Kotak judul project jadi hologram (`.holo`): latar tembus pandang biru (merah pas error), garis atas-bawah nyala, garis scan halus, teks terang + glow + pecah warna cyan/merah 1px, pita cahaya nyapu pelan, sesekali kedip redup. Reduced motion: tampilan tetap, sapuan + kedip dimatiin.
  - Progress bar juga jadi hologram (`.holoBar`, `.holoPercent`, `.holoFill`): warnanya tetap abu -> biru -> merah tapi dikirim lewat CSS variable `--bar`. Isi bar tembus pandang dengan ujung kanan nyala, garis scan di atas seluruh bar, bingkai nyala tipis, angka persen glow + pecah warna, pita cahaya nyapu kiri -> kanan. Mode error: isinya ditebelin + glow dikuatin. Kedipnya digeser 2.5 detik biar gak barengan sama kotak judul. Animasi kedip ditaruh di isi + kotak persen (bukan di wadah) karena wadahnya udah dipake animasi gemeter.
  - Warna bar: transisi biru -> merah sekarang selesai di 85% (`ERROR_FROM`), bukan 100%. Jadi begitu masuk mode error bar-nya langsung merah penuh, gak keunguan lagi. Ungu cuma lewat sebentar di 66–84%.
- Fix scrollbar seragam + lebar judul Projects di HP:
  - Dulu ada 2 gaya: style lama v1 (`::-webkit-scrollbar` cyan 8px) di `globals.css` dan class inline per komponen. Browser yang baca properti standar dapet yang baru, yang fallback ke webkit (sebagian HP) dapet yang lama. Sekarang satu tema di `globals.css` (`@layer base`, biar utility masih bisa nimpa): tipis, jempol biru pucat `rgba(196,210,255,.35)`, track transparan, diset lewat properti standar **dan** `::-webkit-scrollbar` dari CSS variable yang sama.
  - Panel kertas (Recap di Resume, Colophon) pakai class `.scroll-paper` (jempol emas). Class scrollbar inline di `GlassPanel`, `ColophonPanel`, `ResumeApp` dihapus.
  - Judul Projects kadang 296px kadang 304px di HP: di layout HP yang scroll itu wadah `SystemWindow`, dan scrollbar klasik 8px cuma muncul kalo isinya panjang. Sekarang `ProjectsApp` pasang `data-stable-gutter`, dan `SystemWindow` nyediain tempat scrollbar terus (`scrollbar-gutter: stable`) cuma di layout HP lewat variant baru `mobile` (kebalikan `md` custom; `not-md:` gak jalan buat `md` custom). Desktop gak kena.
  - Ternyata yang dimaksud pemilik itu **tinggi** kotak judul di desktop/laptop layar pendek (mis. 1920×1080 skala 150% = viewport ~1280×633). Isi panel kiri (judul + 4 section + Previous/Next) gak muat, dan karena flex, kotak judul yang kegencet jadi ~29px. Project yang section-nya 3 (gak ada Gallery) tetap 44px, makanya keliatan beda-beda. Fix: kotak judul + navigasi `shrink-0`, di `md:short` jarak tombol section + navigasi dirapetin (4 section muat di 633), dan kalo tetep gak muat (tinggi ~500) panel kirinya yang di-scroll.
Tahap 10, Constellation.exe (keputusan pemilik 2026-12-09):
- Node otomatis dari kolom `tech` di `data/projects.ts` (diolah di `data/constellation.ts`). Tech yang dipake ≥2 project jadi node utama di cincin luar (maks 12; sekarang pas 12: MySQL, Golang, Laravel, PHP, .NET, C#, Fiber, Flutter, PostgreSQL, React, Tailwind CSS, TypeScript), urut paling sering dipake; kalo seri, yang paling baru dipake menang (posisi project pertamanya di `projects.ts`), baru abjad kalo masih seri. Awalnya seri langsung abjad, tapi itu bisa bikin skill yang masih aktif kedepak (mis. nambah tech ke-13 dengan 2 project bakal ngedepak TypeScript cuma karena abjadnya paling belakang, padahal dipake di project terbaru). Efeknya posisi node di cincin bisa geser kalo ada project baru, isi 12 node-nya yang dijaga. Sisanya jadi bintang kecil di dalem cincin (namanya muncul pas hover). Nambah project = petanya ikut berubah, gak ada data dobel.
- Pusat: medali emas berlogo buku kebuka (sama kayak favicon), bukan foto.
- Klik project di panel (10b) langsung buka Projects di project itu. ↩/Esc dari situ balik ke peta; kalo Projects dibuka dari desktop tetap balik ke desktop.
- Nama `Constellation.exe`, hint `// skills`, mode OS (font mono). Video PV tetap diputer di HP (keputusan pemilik).
- 10a: `components/ConstellationApp.tsx` + `ConstellationApp.module.css`, SVG viewBox -500..500. Isinya cahaya biru, cincin berlapis, cincin bergerigi luar yang muter pelan (240 detik), garis emas melengkung dari pusat ke node (kayak lengan spiral), node berbingkai emas dobel berisi logo tech satu warna emas. Semua node ukurannya sama (jari-jari 36, kayak potret di referensi); awalnya ukurannya ikut jumlah project, tapi bedanya nanggung dan malah keliatan gak rapi, jadi jumlah project cukup di tooltip + panel 10b. Logo diambil dari Simple Icons (CC0), cuma path 10 logo yang kepake disalin ke `data/techIcons.ts` (gak nambah dependency). C# sama Fiber gak ada di Simple Icons, jadi digambar monogram teks ("C#", "Fi"). Logo sengaja satu warna (bukan warna asli brand) biar peta seragam kayak potret berbingkai emas di referensi. Label node setengah atas ditaruh di atas node biar gak nabrak bintang kecil. Bintang kecil kelap-kelip sambil melayang pelan di lintasan lonjong kecil (~8 unit, 9–15 detik, start + arah beda-beda biar gak serempak; sengaja gak muterin peta biar gak pusing + tetep gampang di-hover). Garis lengan ditebelin (2.5) + tiap garis dikasih 2 checkpoint (manik navy berbingkai emas) di t=0.45 sama 0.75 kurvanya, kayak sambungan di lengan referensi. Di latar ada angka 8 tegak (lemniskat) dari 4 helai pita (ide pemilik, terinspirasi gambar promo yang dikirim pemilik; bentuknya digambar sendiri dari rumus lemniskat Bernoulli, gayanya gak dijiplak): 2 emas + 1 biru periwinkle + 1 pink `#f4a7c8` (permintaan pemilik), ketebalannya berubah (tipis di ujung, tebel deket silangan), tiap helai beda lebar/miring dikit banget, jadi nempel kayak satu ikatan pita yang sesekali saling silang (awalnya bedanya gede, tapi kerasa kejauhan). Medali buku pas di titik silang + cahaya putih-emas di belakangnya. Muter pelan berlawanan arah cincin luar (360 detik), sesekali rebah jadi ∞. Kalo warnanya gak cocok, opsi berikutnya pelangi. (Sebelumnya sempet dicoba rasi jam pasir, tapi bentuk bersudutnya kerasa ganjal di peta yang serba bundar.) Reduced motion: semua animasi mati. Peta selalu ngisi sisa ruang window (lebar + tinggi) dan ngecil sendiri, jadi di layar pendek kayak HP landscape gak perlu di-scroll. Ikon desktop `ConstellationIcon` + grid desktop 4+3 (ditarik dari 10c, soalnya grid 3 kolom bikin ikon jadi 3 baris dan menu harus di-scroll di layar 1920×1080 scaling 150%). Gridnya 8 kolom, tiap ikon makan 2, ikon ke-5 mulai di kolom 2 biar baris bawah ketengah. HP portrait (2 kolom, ikon ke-7 sendirian) + HP landscape (6+1) masih nunggu 10c.
- 10b: node utama bisa diklik / dipilih pake keyboard (Tab + Enter/Spasi, ada cincin fokus putus-putus). Node kepilih dapet cahaya emas + cincin denyut, garis + checkpoint-nya terang, sisanya meredup. Bintang kecil juga bisa diklik (panel isi 1 project) tapi gak masuk urutan Tab biar gak kebanyakan. Di bawah info `// 12 stars...` ada baris petunjuk emas `// tap any star, big or small, to see its projects` (ide pemilik), biar pengunjung tau bintangnya bisa ditekan. Batal pilih: klik node yang sama, klik area kosong, tombol ×, atau Esc. Esc dipasang di fase capture + distop, jadi kalo ada node kepilih Esc batal pilih dulu, Esc berikutnya baru nutup window. Panel kaca di kanan setinggi window kayak laci samping (desktop, `md:w-80 lg:w-96`, peta geser ke kiri; judul "Skill Constellation" pindah ke kolom peta, soalnya kalo judulnya melebar penuh, panelnya keliatan nggantung di bawah judul) / numpuk dari bawah (HP, sementara; nutupin separuh peta, dirapiin di 10c): logo/monogram, nama, "used in N projects", daftar project (terbaru duluan) dengan tombol "Open →". Klik = window pindah ke Projects.wav langsung di project itu (`ProjectsApp` dapet prop `initialProjectId`). `page.tsx` nyimpen `mapLink` (project + tech asal); selama keisi, ↩/Esc di Projects balik ke peta dengan node yang sama masih kepilih (`ConstellationApp` dapet prop `initialTech`). Buka app dari desktop = `mapLink` direset, jadi Projects dari desktop tetep balik ke desktop. `SystemWindow` sekarang di-key pake id app, jadi pindah peta ↔ Projects ikut muter animasi tutup + buka.
- Temuan, belum dikerjain (keputusan pemilik: biarin dulu): node utama maks 12, tapi bintang kecil gak dibatasin (semua tech di luar 12 besar, sekarang 17 dari 29 tech), disebar rata di cincin tengah. Perkiraan masih lega sampe ~30 bintang kecil; lewat dari itu bakal mepet, numpuk sama garis lengan + checkpoint, dan susah ditekan (apalagi di HP). Solusi kalo udah deket 30: bagi bintang kecil ke 2 lapis cincin (dalem + luar), bukan dibatesin jumlahnya, biar tiap tech tetep punya bintang yang bisa ditekan.
- 10b-2 (berikutnya): zoom (slider − ○ + kayak referensi, 1×–2,5×, scroll mouse) + geser peta pas di-zoom. Pinch di HP masuk 10c.
- Temuan, belum dikerjain: `MusicPlayer.tsx` dari dulu punya 2 warning lint `react-hooks/exhaustive-deps` (effect ganti lagu + effect video). Logika audio sengaja gak disentuh di 9a.

## Temuan di kode

Bug:
- ✅ (tahap 0) `app/page.tsx` sekitar baris 40: komentar `//` di dalam JSX ikut kerender sebagai teks. Udah diganti ke `{/* */}`.
- ✅ (tahap 7) `components/EpilogueText.tsx`: tinggi kutipan beda-beda bikin 6 ikon menu di desktop naik-turun tiap kutipan ganti. Sekarang semua kutipan ditumpuk di satu sel grid (yang nggak aktif `invisible`), jadi tinggi areanya tetap setinggi kutipan terpanjang.
- ✅ (tahap 0) `components/ProjectsApp.tsx` sekitar baris 187: titik indikator "Visual System" nggak kelihatan waktu project punya gambar. Udah dikasih `bg-cyan-400` + glow.

Konten:
- `data/projects.ts` (Columbina, proj-10): deskripsi bilang unit test dan Docker belum ada, tapi daftar `features` menyantumkan keduanya. Tanyakan pemilik mana yang benar.
- `components/ProfileApp.tsx`: bio masih menyebut "Golang, PowerBI, and Next.js", padahal stack utama sekarang C#/.NET. Tanyakan pemilik.
- `data/song.ts` + `public/audio/shatter-the-gods-rown.mp3`: typo nama file ("crown").
- ✅ (tahap 3) `components/ProjectsApp.tsx`: teks "Go to Repositori" sekarang "Open Repository".
- ✅ (tahap 5) `components/ExperienceApp.tsx`: tombol kiri berlabel NEXT tapi memanggil `handlePrev`. Sekarang bab urut dari yang lama, "Previous" mundur dan "›" maju.

Lint: kondisi awal v1 ada 13 error dan 8 warning, tapi `next build` tetap lolos. Dirapikan waktu tahap yang menyentuh file-nya, jangan sekaligus:
- `react/no-unescaped-entities` (`'` dan `"` di teks JSX): ✅ ProfileApp beres di tahap 4, ✅ ResumeApp di tahap 6. Sisa: app lain yang belum disentuh.
- `react-hooks/set-state-in-effect`: ✅ ProjectsApp beres di tahap 3 (reset index gambar sekarang terjadi di `goTo`, bukan di effect). Yang di MusicPlayer (portal node) ✅ udah beres di tahap 2: wadah video sekarang dikirim dari page lewat callback ref.
- `react-hooks/exhaustive-deps` di MusicPlayer: sengaja dibiarkan. Kalau `isPlaying` dimasukkan ke deps, audio bakal di-load ulang tiap play/pause. Perbaikan yang bener butuh refactor alur audio, jadi dikerjakan terpisah kalau pemilik minta.
- `@next/next/no-img-element`: lihat bagian Performa.

Dependency (dicatat 2026-12-08, sengaja belum ditangani atas keputusan pemilik): `npm audit` melaporkan 20 vulnerability.
- 18 cuma ada di tooling dev/build (ESLint, Babel, PostCSS, browserslist, cross-spawn, dll.). Nggak ikut ke situs produksi, risikonya rendah.
- `next` (critical, kebanyakan DoS di Server Components) dan `sharp` (high, libvips) **ikut jalan di produksi** lewat image optimizer. Situsnya full static, jadi paparannya kecil, tapi **jangan ditunda lama**. Usulan: naik patch `next` 16.x sebagai tugas kecil tersendiri setelah tahap 1. **Update: dikerjakan sendiri oleh pemilik di laptopnya**, agent nggak perlu menyentuh ini.
- Install script `sharp` dan `unrs-resolver` belum di-approve npm (`npm install-scripts approve`), tapi build tetap jalan.

Performa (dikerjakan bareng tahap terkait, jangan diselipkan):
- ✅ (dicek 2026-12-09, gak perlu diubah) Video PV total sekitar 83 MB, dan `MusicPlayer.tsx` udah memanggil `load()` sebelum musik diputar. Diukur pakai Chrome headless (hitung byte jaringan lewat CDP): sebelum play cuma ~0,19 MB yang keambil, karena default `preload` video itu `metadata`. Waktu diputar, video di-stream sedikit-sedikit (~3 MB di 6 detik pertama), bukan diunduh utuh. Nambahin `preload="none"` gak ngasih beda, jadi gak dipasang. Yang masih makan kuota: selama musik diputar di HP, video tetap ikut di-stream padahal cuma tampil 15% opacity. Diputusin pemilik: video tetap ada di HP (yang buka cuma yang iseng).
- ✅ `<img>` → `next/image`: `ProfileApp` (tahap 4), `ExperienceApp` (tahap 5), `ResumeApp` (tahap 6).
- `app/page.tsx`: texture stardust diambil dari transparenttextures.com (situs eksternal). Sebaiknya di-host sendiri atau dibuat pakai CSS.
- `next.config.ts`: `allowedDevOrigins` di-hardcode ke IP LAN `192.168.1.42`.
