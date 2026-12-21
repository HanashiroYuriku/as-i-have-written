'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Award, Download, ExternalLink, History } from 'lucide-react';
import { resumeTimeline } from '@/data/resume';
import { BookCloud, BookSpread } from './BookSpread';
import ImageViewer from './ImageViewer';
import { useOverlay } from '@/lib/useOverlay';

// data urutannya dari yang terbaru, Mem nyeritain dari awal: index 0 = paling lama
const lines = [...resumeTimeline].reverse();

const CV = {
  EN: '/cv/CV - EN.pdf',
  ID: '/cv/CV - ID.pdf',
} as const;
type CvLang = keyof typeof CV;

const TYPE_MS = 22;

// kilau bintang garis di halaman kiri: [posisi, ukuran]
const SPARKLES = [
  ['top-[9%] right-[30%]', 'w-4'],
  ['top-[16%] right-[14%]', 'w-6'],
  ['top-[46%] left-[5%]', 'w-8'],
  ['bottom-[30%] right-[10%]', 'w-5'],
] as const;

export default function ResumeApp() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [isRecap, setIsRecap] = useState(false);
  const [lang, setLang] = useState<CvLang>('EN');
  const [isCertOpen, setIsCertOpen] = useState(false);
  useOverlay(isCertOpen, setIsCertOpen); // Back = tutup gambarnya aja

  const line = lines[index];
  // deskripsi ditampilin kayak kutipan (gaya v1), tanda kutipnya ikut "diketik"
  const quoted = `“${line.content}”`;
  const total = quoted.length;
  // kalo reduced motion, teksnya langsung muncul semua
  const shown = reduceMotion ? total : typed;
  const isDone = shown >= total;
  const isLast = index === lines.length - 1;

  // efek mengetik: tambah satu huruf tiap TYPE_MS
  useEffect(() => {
    if (reduceMotion || typed >= total) return;
    const t = setTimeout(() => setTyped(typed + 1), TYPE_MS);
    return () => clearTimeout(t);
  }, [typed, total, reduceMotion]);

  const goTo = (i: number) => {
    setIndex(i);
    setTyped(0);
    setIsCertOpen(false);
  };

  // Continue: kalo masih ngetik → selesain dulu, kalo udah → baris berikutnya (abis yang terakhir balik ke awal)
  const advance = () => {
    if (!isDone) {
      setTyped(total);
      return;
    }
    goTo(isLast ? 0 : index + 1);
  };

  // Enter / panah kanan = Continue (viewer sertifikat nahan event-nya sendiri waktu kebuka)
  useEffect(() => {
    if (isRecap) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== 'ArrowRight') return;
      // kalo fokus lagi di tombol/link, biarin Enter jalan normal buat elemen itu
      if ((e.target as HTMLElement).closest('button, a, input, textarea')) return;
      e.preventDefault();
      if (typed < total && !reduceMotion) setTyped(total);
      else {
        setIndex(index === lines.length - 1 ? 0 : index + 1);
        setTyped(0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isRecap, typed, total, index, reduceMotion]);

  return (
    // latar kosmik gelap di belakang buku
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden book-stage p-3 md:p-8 md:short:p-4 select-none">
      <BookSpread
        trim="gold"
        pattern="triangles"
        left={
          <div className="relative h-full flex flex-col items-center md:items-start px-6 py-6 md:px-10 md:py-8 md:short:py-5">
            {/* kilau bintang garis, kedip pelan */}
            {SPARKLES.map(([pos, size], i) => (
              <motion.span
                key={pos}
                className={`hidden md:block absolute ${pos} ${size} text-[#a88d62]`}
                animate={reduceMotion ? undefined : { opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.7 }}
                aria-hidden
              >
                <Sparkle />
              </motion.span>
            ))}

            {/* Mem: di HP di tengah atas, di layar lebar dibikin gede ngisi hampir setinggi halaman (ref) */}
            <motion.div
              className="relative w-[58%] max-w-56 phone-land:max-w-28 md:absolute md:w-auto md:max-w-none md:top-[3%] md:bottom-[3%] md:left-[12%] drop-shadow-[0_10px_14px_rgba(90,60,30,0.18)] pointer-events-none"
              animate={reduceMotion ? undefined : { rotate: [0, -1.5, 1.5, 0], y: [0, -8, 0] }}
              transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
            >
              {/* lebar ngikut tinggi lewat rasio asli gambar (di layar lebar tingginya dari top/bottom) */}
              <Image src="/mem.webp" alt="Mem" width={250} height={384} sizes="(min-width: 768px) 560px, 60vw" className="w-full h-auto md:h-full md:w-auto" priority />
            </motion.div>

            {/* Switch bahasa CV + download: di HP numpuk di tengah dengan lebar sama, di desktop sejajar di kiri bawah numpuk di atas Mem */}
            <div className="relative z-10 mt-4 md:mt-auto w-full max-w-60 md:max-w-none flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-2 md:gap-3">
              <button
                type="button"
                onClick={() => setLang(lang === 'EN' ? 'ID' : 'EN')}
                className="relative flex items-center h-10 md:h-11 md:short:h-10 w-full md:w-72 md:short:w-60 rounded-full bg-[#a3804e] text-[#fbf5e6] outline-1 outline-offset-2 outline-[#a3804e] shadow-[0_3px_8px_rgba(90,60,30,0.22)] hover:bg-[#8f6f42] transition-colors"
                aria-label={`Switch CV language, currently ${lang}`}
              >
                {/* kenop putih geser kiri (EN) / kanan (ID) */}
                <motion.span
                  layout={!reduceMotion}
                  transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  className={`absolute top-1 bottom-1 w-14 rounded-full bg-[#fbf5e6] flex items-center justify-center ${lang === 'EN' ? 'left-1' : 'right-1'}`}
                  aria-hidden
                >
                  <SwitchGlyph />
                </motion.span>
                <span className={`flex-1 text-center text-sm font-bold tracking-wide [text-box:trim-both_cap_alphabetic] ${lang === 'EN' ? 'pl-14' : 'pr-14'}`}>
                  Switch CV · {lang}
                </span>
              </button>
              <a
                href={CV[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 md:py-2 rounded-full border border-[#8f6f42] bg-[#ece5d3]/85 text-[#7a5636] text-sm font-bold hover:bg-[#8f6f42] hover:text-[#f8f4e6] transition-colors"
              >
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        }
        right={
          <div className="relative h-full flex flex-col px-6 py-6 md:px-10 md:py-8 md:short:py-5 text-[#4a3b32]">
            {/* latar samar: matahari bercincin kepotong di kanan atas, piramida di kanan bawah, awan di kiri bawah */}
            <SunMotif className="hidden md:block absolute -top-6 -right-24 w-80 md:short:w-64 text-[#c2a878]/18 pointer-events-none" />
            <Pyramid className="hidden md:block absolute bottom-0 right-[3%] w-[48%] text-[#c2a878]/18 pointer-events-none" />
            <BookCloud className="hidden md:block absolute bottom-[12%] left-[4%] w-44 text-[#c2a878]/20 pointer-events-none" />

            {/* judul + garis bawah ber-belah-ketupat, tombol Recap di kanan; di HP tombolnya turun ke baris sendiri */}
            <div className="relative flex flex-wrap md:flex-nowrap items-start justify-center gap-3">
              <div className="w-full md:w-auto md:flex-1 text-center">
                <h2 className="font-(family-name:--font-cormorant) text-lg sm:text-xl md:text-[1.6rem] md:short:text-[1.4rem] font-semibold uppercase tracking-[0.12em] text-[#3d2e25] whitespace-nowrap">Echoes of the Past</h2>
                <div className="mt-1 flex items-center gap-2" aria-hidden>
                  <span className="flex-1 h-px bg-[#8b6b4a]/50" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#a88d62]" />
                  <span className="flex-1 h-px bg-[#8b6b4a]/50" />
                </div>
                <p className="mt-2 text-xs md:text-sm italic text-[#8b6b4a]">&ldquo;Mem has helped write this down for you!&rdquo;</p>
              </div>
              <button
                type="button"
                onClick={() => setIsRecap(!isRecap)}
                className="shrink-0 md:mt-0.5 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#c9a465] text-[#fdf8ec] border-2 border-[#f1e2bf] outline-1 outline-[#b38f57] text-xs md:text-sm font-bold shadow-sm hover:bg-[#b8935a] transition-colors"
              >
                <History size={14} /> {isRecap ? 'Back' : 'Recap'}
              </button>
            </div>

            <div className="relative flex-1 min-h-0 mt-5 md:short:mt-3 flex flex-col justify-center md:pb-[12%] md:short:pb-[6%]">
              <AnimatePresence mode="wait">
                {isRecap ? (
                  // --- Recap: semua baris sekaligus dari yang terbaru, klik buat lompat (i tetap index asli di `lines`) ---
                  <motion.ol
                    key="recap"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="max-h-full overflow-y-auto pr-2 space-y-2 scroll-paper"
                  >
                    {lines.map((l, i) => ({ l, i })).reverse().map(({ l, i }) => (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => {
                            goTo(i);
                            setIsRecap(false);
                          }}
                          className={`w-full text-left rounded-md border px-3 py-2 transition-colors ${
                            i === index ? 'bg-[#f8f4e6] border-[#b5583a]/60' : 'bg-[#f8f4e6]/60 border-[#c2a878]/50 hover:bg-[#f8f4e6]'
                          }`}
                        >
                          <span className="flex items-center gap-2 text-[11px] font-bold text-[#b5583a]">
                            {l.date}
                            {l.certificateSrc && <Award size={12} className="text-[#8b6b4a]" />}
                          </span>
                          <span className="block font-serif italic text-xs md:text-sm leading-snug text-[#5c4b3f]">&ldquo;{l.content}&rdquo;</span>
                        </button>
                      </li>
                    ))}
                  </motion.ol>
                ) : (
                  // --- kotak dialog Mem: bingkai krem tebel, bahu melengkung di dua sudut atas, liontin bintang di sisi ---
                  <motion.div
                    key="dialog"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="relative"
                  >
                    {/* kubah samar ngintip di belakang kotak */}
                    <svg viewBox="0 0 160 56" className="hidden md:block absolute -top-11 left-[5%] w-40 text-[#c2a878]/25" aria-hidden>
                      <path d="M0 56A80 56 0 0 1 160 56Z" fill="currentColor" />
                    </svg>

                    <div className="relative p-1.5 md:p-2 bg-[#e4d8c0] shadow-[0_8px_20px_rgba(90,60,30,0.14)]">
                      <div className="relative bg-[#f8f4e6] border border-[#cbb894] px-5 pt-7 pb-14 md:px-9 md:pt-9">
                        <DialogShoulder className="absolute -top-px -left-px" />
                        <DialogShoulder className="absolute -top-px -right-px -scale-x-100" />
                        <Pendant className="hidden md:block absolute left-3 top-8" />
                        <Pendant className="hidden md:block absolute right-3 top-8" />

                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-xs md:text-sm font-bold text-[#b5583a]">{line.date}</span>
                          <span className="text-[11px] tracking-widest text-[#8b6b4a]">
                            {index + 1} / {lines.length}
                          </span>
                        </div>

                        {/* teks penuh dipake buat jaga tinggi kotak, yang kelihatan cuma bagian yang udah "diketik" */}
                        <p className="relative font-serif italic text-sm md:text-base leading-relaxed text-[#3d2e25]" aria-live="polite">
                          <span className="invisible">{quoted}</span>
                          <span className="absolute inset-0">
                            {quoted.slice(0, shown)}
                            {!isDone && <span className="inline-block w-1.5 h-4 align-middle bg-[#8b6b4a]/60 animate-pulse ml-0.5" aria-hidden />}
                          </span>
                        </p>

                        {/* sertifikat muncul kalo baris ini punya */}
                        {line.certificateSrc && isDone && (
                          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => setIsCertOpen(true)}
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#c2a878] text-[#8b6b4a] hover:bg-[#c2a878] hover:text-[#f8f4e6] transition-colors"
                            >
                              <Award size={13} /> Certificate
                            </button>
                            {line.certificateUrl && (
                              <a
                                href={line.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-[#8b6b4a] hover:text-[#b5583a] underline underline-offset-2"
                              >
                                Verify <ExternalLink size={12} />
                              </a>
                            )}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={advance}
                          className="absolute right-3 bottom-3 md:right-4 flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#a3804e] text-[#fbf5e6] text-xs md:text-sm font-bold shadow-sm hover:bg-[#8f6f42] transition-colors"
                        >
                          <span className="[text-box:trim-both_cap_alphabetic]">{isDone && isLast ? 'From the start' : 'Continue'}</span> <Diamond />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        }
      />

      <AnimatePresence>
        {isCertOpen && line.certificateSrc && (
          <ImageViewer
            title={`Certificate · ID: ${line.certificateId ?? '-'}`}
            images={[line.certificateSrc]}
            index={0}
            onChange={() => {}}
            onClose={() => setIsCertOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// belah ketupat kecil di tombol coklat. pake CSS biar ukurannya pas, karakter ◆ punya ruang kosong bawaan.
// teks di sebelahnya dipangkas pake text-box (cap → baseline) biar tengahnya sejajar sama tengah huruf, bukan tengah kotak baris
function Diamond() {
  return <span className="w-1.5 h-1.5 rotate-45 bg-[#f1dcae] shrink-0" aria-hidden />;
}

// ikon di kenop Switch: belah ketupat diapit dua panah kecil (tanda bisa digeser)
function SwitchGlyph() {
  return (
    <svg viewBox="0 0 24 12" className="w-6 h-3 text-[#a3804e]" aria-hidden>
      <path fill="currentColor" d="M12 1 17 6 12 11 7 6ZM5 6 1.5 3V9ZM19 6 22.5 3V9Z" />
    </svg>
  );
}

// bintang empat sudut, cuma garis
function Sparkle() {
  return (
    <svg viewBox="0 0 20 20" className="w-full h-auto" aria-hidden>
      <path d="M10 1C10.8 7.4 12.6 9.2 19 10C12.6 10.8 10.8 12.6 10 19C9.2 12.6 7.4 10.8 1 10C7.4 9.2 9.2 7.4 10 1Z" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

// bahu melengkung di sudut atas kotak dialog (warna bingkai, garis tepi ngikut lengkungannya). dibalik buat kanan
function DialogShoulder({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 24" className={`w-20 md:w-28 h-auto ${className}`} aria-hidden>
      <path d="M0 0H110C96 0 93 21 68 21H0Z" fill="#e4d8c0" />
      <path d="M110 0.5C96 0.5 93 21 68 21H0" fill="none" stroke="#cbb894" strokeWidth="1" />
    </svg>
  );
}

// liontin di sisi dalam kotak dialog: bintang kecil + garis turun + titik
function Pendant({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 44" className={`w-2.5 h-11 text-[#b39a72] ${className}`} aria-hidden>
      <path d="M5 0C5.4 3.4 6.6 4.6 10 5C6.6 5.4 5.4 6.6 5 10C4.6 6.6 3.4 5.4 0 5C3.4 4.6 4.6 3.4 5 0Z" fill="currentColor" />
      <path d="M5 11V38" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="5" cy="40.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

// matahari bercincin (ref: halaman Mem): sinar selang-seling panjang-pendek + dua cincin + inti
function SunMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="currentColor">
        {Array.from({ length: 16 }, (_, i) => (
          <polygon key={i} points={i % 2 ? '50,18 47.5,27 52.5,27' : '50,4 46.5,26 53.5,26'} transform={`rotate(${i * 22.5} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="6" />
      </g>
      <g fill="none" stroke="currentColor">
        <circle cx="50" cy="50" r="21" strokeWidth="4" />
        <circle cx="50" cy="50" r="13" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

// piramida samar: satu sisi lebih gelap biar keliatan tiga dimensi
function Pyramid({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 90" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <polygon points="0,90 100,0 200,90" fill="currentColor" />
      <polygon points="100,0 200,90 128,90" fill="currentColor" />
    </svg>
  );
}
