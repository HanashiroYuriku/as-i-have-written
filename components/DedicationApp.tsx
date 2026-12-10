'use client';

import { motion } from 'framer-motion';
import { BookCloud, BookSpread } from './BookSpread';
import { BookBrazier, KneelingFigure, ReachingFigure } from './BookOrnaments';
import { dedication } from '@/data/book';

// halaman pembuka mode buku (ADR 0002). ref: halaman Dedikasi di game: medali bulat bertulisan "didedikasikan untuk …",
// dua orang ngangkat tangan ke medali, orang-orang berlutut di bawah, pilar berapi di tepi, pita bawah bermotif daun.
// semua digambar sendiri pake SVG (figurnya siluet Yunani generik, tahap 12c; sebelumnya figurnya diganti laurel)

const GOLD = '#a8916a';
const INK = 'text-[#8b6b4a]/16';

// pita zigzag di antara dua cincin medali (ref: pita bermotif ombak/segitiga ngelilingin medali).
// satu titik dalem + satu titik luar per langkah, diitung sekali
const ZIGZAG = (() => {
  const steps = 40;
  const pts: string[] = [];
  for (let i = 0; i <= steps * 2; i++) {
    const a = (i * Math.PI) / steps - Math.PI / 2;
    const r = i % 2 === 0 ? 134 : 146;
    pts.push(`${(200 + Math.cos(a) * r).toFixed(2)} ${(200 + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
})();

function sparkle(cx: number, cy: number, r: number) {
  const k = r * 0.28;
  return `M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r}Z`;
}

function DedicationMedal() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden>
      {/* ujung belah ketupat di atas + bawah, kenop bulat di kiri + kanan (kayak engsel) */}
      <path d="M200 26L212 48H188Z" fill={GOLD} />
      <path d="M200 374L212 352H188Z" fill={GOLD} />
      {[42, 358].map((x) => (
        <circle key={x} cx={x} cy="200" r="9" fill="#f6f0e1" stroke={GOLD} strokeWidth="2.5" />
      ))}

      {/* badan medali: cincin luar tebel, pita zigzag, cincin dalem */}
      <circle cx="200" cy="200" r="156" fill="#f6f0e1" stroke={GOLD} strokeWidth="3.5" />
      <circle cx="200" cy="200" r="150" fill="none" stroke={GOLD} strokeOpacity="0.6" strokeWidth="1.2" />
      <path d={ZIGZAG} fill="none" stroke={GOLD} strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="200" cy="200" r="130" fill="#f8f3e6" stroke={GOLD} strokeWidth="2.5" />
    </svg>
  );
}

export default function DedicationApp() {
  return (
    // latar kosmik gelap di belakang buku, sama kayak Profile
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden book-stage p-3 md:p-8 md:short:p-4">
      <BookSpread
        band="leaves"
        full={
          // HP: tinggi minimal = sisa layar (bar atas+bawah, padding, pita buku) biar halamannya gak nyisain kosong di bawah
          <div className="relative h-full min-h-[max(30rem,calc(100dvh-11.5rem))] md:min-h-0 flex items-center justify-center px-6 py-10 md:py-8 overflow-hidden">
            {/* --- latar: pilar berapi kepotong di tepi, awan, orang berlutut di bawah (HP: cuma awan) --- */}
            <BookBrazier className={`hidden md:block absolute -left-[2%] bottom-0 h-[86%] ${INK} pointer-events-none`} />
            <BookBrazier className={`hidden md:block absolute -right-[2%] bottom-0 h-[86%] -scale-x-100 ${INK} pointer-events-none`} />
            <BookCloud className="absolute top-[8%] left-[10%] w-1/4 text-[#8b6b4a]/12 pointer-events-none" />
            <BookCloud className="absolute top-[40%] right-[8%] w-1/5 -scale-x-100 text-[#8b6b4a]/10 pointer-events-none" />
            <KneelingFigure className={`hidden md:block absolute bottom-0 left-[9%] h-[11%] ${INK} pointer-events-none`} />
            <KneelingFigure className={`hidden md:block absolute bottom-0 left-[20%] h-[11%] ${INK} pointer-events-none`} />
            <KneelingFigure className={`hidden md:block absolute bottom-0 right-[9%] h-[11%] -scale-x-100 ${INK} pointer-events-none`} />
            <KneelingFigure className={`hidden md:block absolute bottom-0 right-[20%] h-[11%] -scale-x-100 ${INK} pointer-events-none`} />

            {/* kilau bintang kecil di kanan atas medali */}
            <svg viewBox="0 0 60 60" className="hidden md:block absolute left-[57%] top-[16%] w-12 text-[#a8916a]/70 pointer-events-none" aria-hidden>
              <path d={sparkle(20, 22, 12)} fill="currentColor" />
              <path d={sparkle(44, 34, 6)} fill="currentColor" />
              <circle cx="14" cy="48" r="2" fill="currentColor" />
            </svg>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="@container relative aspect-square w-[min(74vw,20rem)] md:w-auto md:h-[80%] md:max-h-120"
            >
              {/* dua orang ngangkat tangan ke medali dari bawah kiri-kanan (HP: halamannya sempit, diumpetin) */}
              <ReachingFigure className="hidden md:block absolute -left-[30%] -bottom-[16%] h-[66%] text-[#8b6b4a]/22" />
              <ReachingFigure className="hidden md:block absolute -right-[30%] -bottom-[16%] h-[66%] -scale-x-100 text-[#8b6b4a]/22" />

              <DedicationMedal />
              <BookCloud className="absolute left-1/2 top-[30%] -translate-x-1/2 w-1/2 text-[#8b6b4a]/8 pointer-events-none" />

              {/* ukuran teks pake cqw (lebar medali), jadi kalo medalinya mengecil di layar pendek, teksnya ikut ngecil & gak tumpah ke cincin */}
              <div className="absolute inset-x-[24%] inset-y-[25%] flex flex-col items-center justify-center text-center">
                <p className="font-serif text-[clamp(8px,2.9cqw,0.75rem)] uppercase tracking-[0.3em] text-[#8b6b4a] text-balance">{dedication.lead}</p>
                <span className="my-[3cqw] h-px w-[12cqw] bg-[#b5583a]/70" aria-hidden />
                <p className="font-(family-name:--font-cormorant) italic font-semibold leading-snug text-[clamp(1rem,7.2cqw,1.9rem)] text-[#3d2e25] text-balance">
                  {dedication.line}
                </p>
              </div>
            </motion.div>
          </div>
        }
      />
    </div>
  );
}
