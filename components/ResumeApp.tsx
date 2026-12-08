'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Award, Download, ExternalLink, History } from 'lucide-react';
import { resumeTimeline } from '@/data/resume';
import { BookSpread } from './BookSpread';
import ImageViewer from './ImageViewer';

// data urutannya dari yang terbaru, Mem nyeritain dari awal: index 0 = paling lama
const lines = [...resumeTimeline].reverse();

const CV = {
  EN: '/cv/CV - EN.pdf',
  ID: '/cv/CV - ID.pdf',
} as const;
type CvLang = keyof typeof CV;

const TYPE_MS = 22;

export default function ResumeApp() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [isRecap, setIsRecap] = useState(false);
  const [lang, setLang] = useState<CvLang>('EN');
  const [isCertOpen, setIsCertOpen] = useState(false);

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
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-[radial-gradient(ellipse_at_top,#1d2347_0%,#0b0e1f_55%,#05060d_100%)] p-3 md:p-8 md:short:p-4 select-none">
      <BookSpread
        trim="gold"
        left={
          <div className="relative h-full flex flex-col items-center px-6 py-6 md:px-10 md:py-8 md:short:py-5">
            <SunMotif className="absolute -top-6 -left-6 w-36 md:w-48 text-[#c2a878]/25 pointer-events-none" />

            {/* Mem melayang + kilau bintang */}
            <div className="relative flex-1 w-full min-h-56 md:min-h-0 flex items-center justify-center">
              {['top-[12%] left-[18%]', 'top-[22%] right-[16%]', 'bottom-[18%] left-[12%]', 'bottom-[26%] right-[20%]'].map((pos, i) => (
                <motion.span
                  key={pos}
                  className={`absolute ${pos} text-[#d9b46a] text-sm md:text-lg`}
                  animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
                  aria-hidden
                >
                  ✦
                </motion.span>
              ))}
              <motion.div
                className="relative w-[70%] max-w-80 phone-land:max-w-44 aspect-square drop-shadow-[0_12px_18px_rgba(90,60,30,0.25)]"
                animate={reduceMotion ? undefined : { rotate: [0, -3, 3, 0], y: [0, -6, 0] }}
                transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
              >
                <Image src="/mem.webp" alt="Mem" fill sizes="(min-width: 768px) 320px, 60vw" className="object-contain" priority />
              </motion.div>
            </div>
            <p className="text-xs md:text-sm italic text-[#8b6b4a] text-center">&ldquo;Mem has helped write this down for you!&rdquo;</p>

            {/* Switch bahasa CV + download: di HP numpuk di tengah dengan lebar sama, di desktop sejajar di kiri bawah */}
            <div className="mt-4 md:short:mt-2 w-full max-w-60 md:max-w-none flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-2">
              <button
                type="button"
                onClick={() => setLang(lang === 'EN' ? 'ID' : 'EN')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#7a5636] text-[#f8f4e6] text-sm font-bold shadow-sm hover:bg-[#5f4129] transition-colors"
                aria-label={`Switch CV language, currently ${lang}`}
              >
                <Diamond /> <span className="[text-box:trim-both_cap_alphabetic]">Switch CV</span>
                <span className="px-1.5 py-1 rounded bg-[#f8f4e6]/20 text-[11px] tracking-wider [text-box:trim-both_cap_alphabetic]">{lang}</span>
              </button>
              <a
                href={CV[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 md:py-1.5 rounded-full border border-[#7a5636] text-[#7a5636] text-sm font-bold hover:bg-[#7a5636] hover:text-[#f8f4e6] transition-colors"
              >
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        }
        right={
          <div className="relative h-full flex flex-col px-6 py-6 md:px-10 md:py-8 md:short:py-5 text-[#4a3b32]">
            {/* judul di antara dua garis + tombol Recap; di HP tombolnya turun ke baris sendiri biar gak kepotong */}
            <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-3">
              <div className="flex items-center gap-3 w-full md:w-auto md:flex-1">
                <span className="flex-1 h-px bg-[#8b6b4a]/60" />
                <h2 className="font-(family-name:--font-cormorant) text-lg sm:text-xl md:text-[1.6rem] md:short:text-[1.4rem] font-semibold uppercase tracking-[0.12em] text-[#3d2e25] whitespace-nowrap">Echoes of the Past</h2>
                <span className="flex-1 h-px bg-[#8b6b4a]/60" />
              </div>
              <button
                type="button"
                onClick={() => setIsRecap(!isRecap)}
                className="shrink-0 flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#d9bc82] text-[#5c3d22] text-xs md:text-sm font-bold shadow-sm hover:bg-[#e6cb92] transition-colors"
              >
                <History size={14} /> {isRecap ? 'Back' : 'Recap'}
              </button>
            </div>

            <div className="relative flex-1 min-h-0 mt-5 md:short:mt-3 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isRecap ? (
                  // --- Recap: semua baris sekaligus dari yang terbaru, klik buat lompat (i tetap index asli di `lines`) ---
                  <motion.ol
                    key="recap"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="max-h-full overflow-y-auto pr-2 space-y-2 [scrollbar-width:thin] [scrollbar-color:#c2a878_transparent]"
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
                  // --- kotak dialog Mem ---
                  <motion.div
                    key="dialog"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="relative rounded-lg border border-[#c2a878] bg-[#f8f4e6] shadow-[0_6px_18px_rgba(90,60,30,0.12)] px-5 pt-4 pb-14 md:px-6 md:pt-5"
                  >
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
                      className="absolute right-3 bottom-3 flex items-center gap-2 px-4 py-2 rounded-full bg-[#7a5636] text-[#f8f4e6] text-xs md:text-sm font-bold shadow-sm hover:bg-[#5f4129] transition-colors"
                    >
                      <span className="[text-box:trim-both_cap_alphabetic]">{isDone && isLast ? 'From the start' : 'Continue'}</span> <Diamond />
                    </button>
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
  return <span className="w-1.5 h-1.5 rotate-45 bg-[#e9c98a] shrink-0" aria-hidden />;
}

// siluet matahari bersinar buat sudut halaman (dibikin sendiri)
function SunMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="currentColor">
        <circle cx="50" cy="50" r="16" />
        {Array.from({ length: 16 }, (_, i) => (
          <polygon key={i} points={i % 2 ? '50,22 47.5,30 52.5,30' : '50,8 46.5,29 53.5,29'} transform={`rotate(${i * 22.5} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}
