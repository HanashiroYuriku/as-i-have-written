'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, ChevronLeft, ChevronRight, Expand, Infinity as InfinityIcon } from 'lucide-react';
import { experiences } from '@/data/experiences';
import { BookSpread } from './BookSpread';
import { StatuePedestal } from './BookOrnaments';
import { ChapterCover } from './ChapterArt';
import ImageViewer from './ImageViewer';
import { useOverlay } from '@/lib/useOverlay';

// data urutannya dari yang terbaru, buku dibaca dari yang paling lama: Bab I = pengalaman pertama
const chapters = [...experiences].reverse();

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const toRoman = (n: number) => ROMAN[n - 1] ?? String(n);

const pageVariants: Variants = {
  initial: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 30 : -30 }),
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -30 : 30, transition: { duration: 0.2 } }),
};

// isi satu halaman yang animasinya ganti tiap pindah bab
function Page({ id, direction, className, children }: { id: string; direction: number; className: string; children: React.ReactNode }) {
  return (
    <AnimatePresence custom={direction} mode="wait">
      <motion.div key={id} custom={direction} variants={pageVariants} initial="initial" animate="animate" exit="exit" className={className}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default function ExperienceApp() {
  // null = halaman Contents, angka = index bab di `chapters`
  const [chapter, setChapter] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  useOverlay(isViewerOpen, setIsViewerOpen); // Back = tutup gambarnya aja

  const openChapter = (index: number | null) => {
    setDirection((index ?? -1) >= (chapter ?? -1) ? 1 : -1);
    setChapter(index);
    setImageIndex(0);
    setIsViewerOpen(false);
  };

  // panah kiri/kanan buat pindah bab (viewer gambar nahan event-nya sendiri waktu kebuka)
  useEffect(() => {
    if (chapter === null) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.key === 'ArrowLeft' ? chapter - 1 : e.key === 'ArrowRight' ? chapter + 1 : null;
      if (target === null || target < 0 || target >= chapters.length) return;
      setDirection(target > chapter ? 1 : -1);
      setChapter(target);
      setImageIndex(0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chapter]);

  const pageKey = chapter === null ? 'contents' : `chapter-${chapter}`;
  const current = chapter === null ? null : chapters[chapter];
  const latest = chapters.length - 1;

  return (
    // latar kosmik gelap di belakang buku.
    // mode buku (book:): padding disamain sama app buku lain + kolom tab kanan dibuang, biar posisi + ukuran bukunya
    // sama persis, jadi pas halaman dibalik sampulnya nyambung di jilidan (13a). tab bab gantinya nyelip di pinggir halaman
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden book-stage p-3 md:px-8 md:pt-11 md:pb-6 md:short:pt-10 md:short:pb-3 book:md:p-8 book:md:short:p-4">
      <div className="relative md:h-full md:pr-11 book:md:pr-0">
        {/* tab terakota "Contents" yang nempel di tepi atas buku */}
        {/* data-book-extra: di luar buku, diumpetin selama animasi balik halaman mode buku (globals.css) */}
        <button
          type="button"
          data-book-extra
          onClick={() => openChapter(null)}
          className={`hidden md:flex absolute z-20 -top-8 right-28 h-12 book:md:short:-top-4 book:md:short:h-8 px-6 pt-1.5 items-start rounded-t-md text-sm font-bold tracking-wide shadow-md transition-colors ${
            chapter === null ? 'bg-[#c4653f] text-[#fbeee0]' : 'bg-[#a9583a] text-[#f0d9c4] hover:bg-[#c4653f]'
          }`}
        >
          Contents
        </button>

        {/* tab bulat bab: di desktop numpuk di sisi kanan buku, di HP jadi baris di atas buku */}
        <nav data-book-extra className="flex gap-1 sm:gap-1.5 mb-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:mb-0 md:flex-col md:gap-2 md:absolute md:z-20 md:right-0 book:md:-right-6 book:md:short:-right-2 md:top-10 md:short:top-8 md:w-14" aria-label="Chapters">
          <ChapterTab active={chapter === null} onClick={() => openChapter(null)} label="Contents">
            <BookOpen size={16} />
          </ChapterTab>
          {chapters.map((c, i) => (
            <ChapterTab key={c.id} active={chapter === i} onClick={() => openChapter(i)} label={`Chapter ${toRoman(i + 1)}`}>
              <span className="font-bold">{toRoman(i + 1)}</span>
            </ChapterTab>
          ))}
        </nav>

        {/* data-book-holder: z-10 ini dilepas selama balik halaman mode buku, biar lapisan buku bisa diurutin bareng bagian lain (globals.css) */}
        <div data-book-holder className="relative z-10 md:h-full">
          <BookSpread
            trim="gold"
            full={
              current === null ? (
                // --- Contents: membentang di dua halaman, judul + highlight di atas, deretan sampul bab di bawah ---
                <Page id="contents" direction={direction} className="relative h-full flex flex-col px-5 py-5 pl-7 md:pl-[15%] md:pr-10 md:py-7 md:short:py-4 text-[#4a3b32]">
                  <span className="absolute left-0 inset-y-0 w-2.5 md:w-4 bg-[#b5583a]" aria-hidden />
                  {/* alas tinggi dengan dua figur di atasnya (ref: patung di pinggir Daftar Isi, tahap 12c) */}
                  <StatuePedestal className="hidden md:block absolute left-[2.5%] bottom-0 h-[86%] text-[#8b6b4a]/16 pointer-events-none" />

                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-[#b5583a]">Chronicles</p>
                      {/* judul buku pake Cormorant kapital, sama kayak "Echoes of the Past" + "See You Tomorrow".
                          di HP ukuran + jarak hurufnya dikecilin, kalo nggak gambar bab terbaru di kanan kedorong keluar halaman */}
                      <h1 className="font-(family-name:--font-cormorant) text-[1.6rem] sm:text-3xl md:text-5xl md:short:text-4xl font-semibold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-[#3d2e25]">Contents</h1>
                      <p className="mt-1 text-xs md:text-sm italic text-[#8b6b4a]">From the first page to the latest.</p>
                    </div>

                    {/* highlight: bab terbaru, lebih gede di kanan atas */}
                    <div className="shrink-0 flex items-end gap-3">
                      <div className="hidden sm:block text-right">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#b5583a]">Latest · Chapter {toRoman(latest + 1)}</p>
                        <p className="max-w-40 text-xs font-bold leading-snug text-[#3d2e25]">{chapters[latest].title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openChapter(latest)}
                        className="group relative w-20 sm:w-24 md:w-36 md:short:w-28 aspect-square border-2 border-[#a8916a] bg-[#f8f4e6] p-1.5 shadow-md transition-transform hover:-translate-y-1"
                        aria-label={`Open chapter ${toRoman(latest + 1)}: ${chapters[latest].title}`}
                      >
                        <div className="relative w-full h-full overflow-hidden border border-[#c2a878]">
                          <ChapterCover cover={chapters[latest].cover} alt={chapters[latest].title} sizes="150px" />
                        </div>
                      </button>
                    </div>
                  </div>

                  <span className="block mt-3 h-px bg-[#b5583a]/70" aria-hidden />

                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-5 content-center pt-4 md:short:pt-3">
                    {chapters.map((c, i) => (
                      <button key={c.id} type="button" onClick={() => openChapter(i)} className="group text-left transition-transform hover:-translate-y-1">
                        <div className="relative aspect-square border border-[#a8916a] bg-[#f8f4e6] p-0.75 shadow-sm">
                          <div className="relative w-full h-full overflow-hidden border border-[#c2a878]">
                            <ChapterCover cover={c.cover} alt={c.title} sizes="(min-width: 768px) 12vw, 45vw" />
                          </div>
                          <span className="absolute top-1 left-1.5 text-2xl md:text-3xl md:short:text-2xl font-bold text-[#f8f4e6] [text-shadow:0_1px_3px_rgba(20,12,8,0.6)]">{toRoman(i + 1)}</span>
                        </div>
                        <p className="mt-1.5 text-[9px] md:text-[10px] text-[#b5583a] truncate">{c.period}</p>
                        <p className="min-h-[2.5em] text-xs md:text-sm md:short:text-xs font-bold leading-snug text-[#3d2e25] line-clamp-2 group-hover:text-[#b5583a] transition-colors">{c.title}</p>
                        <span className="block mt-1 h-0.5 bg-[#8b6b4a]/50" />
                      </button>
                    ))}
                  </div>
                </Page>
              ) : undefined
            }
            left={
              current && (
              <Page id={`${pageKey}-l`} direction={direction} className="relative h-full flex flex-col px-6 py-6 md:px-10 md:py-8 md:short:py-5 text-[#4a3b32]">
                {/* --- halaman cerita kiri: label bab, judul, isi --- */}
                  <>
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <span className="px-4 py-0.5 rounded-full bg-[#d9bc82] text-[#5c3d22] text-xs font-bold tracking-widest">
                        Chapter {toRoman(chapter! + 1)}
                      </span>
                      <p className="mt-3 text-xs md:text-sm tracking-wide text-[#8b6b4a]">{current.period}</p>
                      {/* judul bab: Cormorant juga, tapi huruf biasa (bukan kapital) karena judulnya panjang-panjang. ukurannya digedein dikit soalnya huruf kecil Cormorant emang lebih kecil */}
                      <h1 className="mt-1 font-(family-name:--font-cormorant) text-[1.75rem] md:text-[2.4rem] md:short:text-[1.9rem] font-semibold leading-tight text-[#3d2e25]">{current.title}</h1>
                      <div className="my-3 flex items-center gap-2 text-[#8b6b4a]" aria-hidden>
                        <span className="h-px w-14 bg-[#8b6b4a]" />
                        <InfinityIcon size={14} />
                        <span className="h-px w-14 bg-[#8b6b4a]" />
                      </div>
                      <p className="italic font-medium text-[#a14a2f] mb-4 md:short:mb-2">{current.role}</p>
                      <div className="space-y-2.5 md:short:space-y-1.5 max-w-md text-sm md:text-base md:short:text-sm leading-relaxed text-[#5c4b3f]">
                        {current.description.map((desc, i) => (
                          <p key={i}>{desc}</p>
                        ))}
                      </div>
                    </div>

                    {/* di HP halaman kanan ada di bawah, jadi tombol › ikut ke baris ini biar sejajar sama Previous (titik bab gak ditampilin di HP) */}
                    <div className="mt-5 md:short:mt-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openChapter(chapter! - 1)}
                        disabled={chapter === 0}
                        className="flex items-center gap-1 pl-2 pr-4 py-1.5 rounded-full bg-[#c4653f] text-[#fbeee0] text-sm font-bold shadow-sm transition-opacity hover:bg-[#b5583a] disabled:opacity-35 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft size={16} /> Previous
                      </button>
                      <button
                        type="button"
                        onClick={() => openChapter(chapter! + 1)}
                        disabled={chapter === latest}
                        className="md:hidden shrink-0 w-9 h-9 rounded-full bg-[#c4653f] text-[#fbeee0] flex items-center justify-center shadow-sm hover:bg-[#b5583a] disabled:opacity-35 disabled:cursor-not-allowed"
                        aria-label="Next chapter"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </>
              </Page>
              )
            }
            right={
              current && (
              <Page id={`${pageKey}-r`} direction={direction} className="relative h-full flex flex-col px-6 py-6 md:px-10 md:py-8 md:short:py-5">
                {/* --- halaman cerita kanan: dokumentasi + caption --- */}
                  <>
                    <div className="flex-1 min-h-56 md:min-h-0 flex flex-col items-center justify-center">
                      {/* tepi gambar dipudarin biar kayak ilustrasi di kertas */}
                      <div className="relative w-full flex-1 min-h-0 max-h-96 mask-[radial-gradient(ellipse_at_center,black_62%,transparent_92%)]">
                        <AnimatePresence mode="wait">
                          <motion.div key={imageIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-0">
                            <Image src={current.images[imageIndex].src} alt={current.images[imageIndex].caption} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain p-4" />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="mt-2 flex items-center gap-3">
                        {current.images.length > 1 && (
                          <button type="button" onClick={() => setImageIndex((imageIndex - 1 + current.images.length) % current.images.length)} className="p-1 text-[#8b6b4a] hover:text-[#b5583a]" aria-label="Previous image">
                            <ChevronLeft size={16} />
                          </button>
                        )}
                        <p className="text-sm italic text-[#a14a2f] underline decoration-[#c2a878] underline-offset-4">{current.images[imageIndex].caption}</p>
                        {current.images.length > 1 && (
                          <button type="button" onClick={() => setImageIndex((imageIndex + 1) % current.images.length)} className="p-1 text-[#8b6b4a] hover:text-[#b5583a]" aria-label="Next image">
                            <ChevronRight size={16} />
                          </button>
                        )}
                        <button type="button" onClick={() => setIsViewerOpen(true)} className="p-1 text-[#8b6b4a] hover:text-[#b5583a]" aria-label="View image fullscreen">
                          <Expand size={15} />
                        </button>
                      </div>
                    </div>

                    {/* titik bab di tengah, tombol › di kanan. cuma di layar lebar, di HP tombol › udah pindah ke baris Previous */}
                    <div className="hidden md:flex mt-5 md:short:mt-3 items-center justify-between">
                      <span className="w-9" />
                      <div className="flex gap-1.5" aria-hidden>
                        {chapters.map((c, i) => (
                          <span key={c.id} className={`w-1.5 h-1.5 rounded-full ${i === chapter ? 'bg-[#b5583a] scale-125' : 'bg-[#8b6b4a]/30'}`} />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openChapter(chapter! + 1)}
                        disabled={chapter === latest}
                        className="w-9 h-9 rounded-full bg-[#c4653f] text-[#fbeee0] flex items-center justify-center shadow-sm hover:bg-[#b5583a] disabled:opacity-35 disabled:cursor-not-allowed"
                        aria-label="Next chapter"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </>
              </Page>
              )
            }
          />
        </div>
      </div>

      <AnimatePresence>
        {isViewerOpen && current && (
          <ImageViewer
            title={`Chapter ${toRoman(chapter! + 1)}`}
            images={current.images.map((img) => img.src)}
            index={imageIndex}
            onChange={setImageIndex}
            onClose={() => setIsViewerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// tab bulat krem. di desktop bentuknya "lidah" yang nongol dari balik buku, yang aktif lebih nonjol
function ChapterTab({ active, onClick, label, children }: { active: boolean; onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full md:w-14 md:h-11 md:short:h-9 book:md:short:w-11 book:md:short:pl-2 md:rounded-l-none md:rounded-r-full md:pl-3 flex items-center justify-center text-sm border shadow-sm transition-all ${
        active
          ? 'bg-[#f8f4e6] text-[#b5583a] border-[#c2a878] md:translate-x-2'
          : 'bg-[#e6dcc6] text-[#6b5848] border-[#c9b896] hover:bg-[#f3ead6]'
      }`}
    >
      {children}
    </button>
  );
}
