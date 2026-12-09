'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { BookOpenText, ChevronLeft, ChevronRight } from 'lucide-react';
import { Backdrop } from '@/components/HubCover';
import { ModePill } from '@/components/MonitorFrame';
import type { DeskAppId } from '@/data/book';

// mode buku "As I've Written" (ADR 0002): layar penuh kayak hub, isinya app buku yang udah ada dibaca berurutan.
// daftar isi = medali bergambar di kanan halaman (HP: titik di bar bawah). pindah halaman lewat medali / ‹ ›.
// sengaja gak pake panah keyboard: Chronicles + Resume udah make ←/→ di dalem app-nya

const ProfileApp = dynamic(() => import('@/components/ProfileApp'));
const ExperienceApp = dynamic(() => import('@/components/ExperienceApp'));
const ResumeApp = dynamic(() => import('@/components/ResumeApp'));
const DedicationApp = dynamic(() => import('@/components/DedicationApp'));
const AfterwordApp = dynamic(() => import('@/components/AfterwordApp'));

const GOLD = '#e4c58d';

// gambar di tengah medali, garis tipis di kotak 24x24 (digambar sendiri, segaya sama sampul).
// urutannya kayak perjalanan sehari: bintang (pembuka) -> matahari terbit -> buku kebuka -> bulan sabit -> pena (penutup)
const StarGlyph = (
  <>
    <path d="M12 3.5Q13.1 10.9 20.5 12 13.1 13.1 12 20.5 10.9 13.1 3.5 12 10.9 10.9 12 3.5Z" />
    <path d="M18.5 4.6v2.2M17.4 5.7h2.2" />
  </>
);
const QuillGlyph = (
  <>
    <path d="M19.8 4.2C12.6 4.6 8.3 9.4 7.2 16.4" />
    <path d="M19.8 4.2c.6 6.6-4.2 11-11.4 11.6" />
    <path d="M15.4 7.6 11.8 8.4M13.6 11 10 11.4M7.2 16.4 5.6 20" />
    <path d="M10 20.2h8" />
  </>
);
const SunriseGlyph = (
  <>
    <path d="M3 16.5H21M8 19.5H16" />
    <path d="M7 16.5a5 5 0 0 1 10 0" />
    <path d="M12 8.6V6.4M7.3 10.9 5.8 9.4M16.7 10.9l1.5-1.5M4.9 13.9l-1.6-.5M19.1 13.9l1.6-.5" />
  </>
);
const OpenBookGlyph = (
  <>
    <path d="M12 7.2C9.6 5.8 6.6 5.6 4 6.6v11.2c2.6-1 5.6-.8 8 .7 2.4-1.5 5.4-1.7 8-.7V6.6c-2.6-1-5.6-.8-8 .6Z" />
    <path d="M12 7.2v11.3M6.5 9.6c1.3-.3 2.6-.2 3.8.3M6.5 12.4c1.3-.3 2.6-.2 3.8.3M13.7 9.9c1.2-.5 2.5-.6 3.8-.3" />
  </>
);
const CrescentGlyph = (
  <>
    <path d="M14.8 4.6a7.6 7.6 0 1 0 5 11.4 6.1 6.1 0 1 1-5-11.4Z" />
    <path d="M18.2 5.2v2.6M16.9 6.5h2.6" />
  </>
);

// yang bisa dipake halaman buat ngomong ke luar (sekarang cuma Afterword: buka app di meja)
interface PageContext {
  onOpenApp: (id: DeskAppId) => void;
}

// urutan baca. nambah bagian = tambah baris di sini.
// mark = angka di breadcrumb (kosong = cuma nama), glyph = gambar medalinya, render = isi halamannya
const SECTIONS = [
  { id: 'dedication', label: 'Dedication', mark: '', glyph: StarGlyph, render: () => <DedicationApp /> },
  { id: 'prologue', label: 'Prologue', mark: 'I', glyph: SunriseGlyph, render: () => <ProfileApp /> },
  { id: 'chapters', label: 'Chapters', mark: 'II', glyph: OpenBookGlyph, render: () => <ExperienceApp /> },
  { id: 'epilogue', label: 'Epilogue', mark: 'III', glyph: CrescentGlyph, render: () => <ResumeApp /> },
  { id: 'afterword', label: 'Afterword', mark: '', glyph: QuillGlyph, render: ({ onOpenApp }: PageContext) => <AfterwordApp onOpenApp={onOpenApp} /> },
] as const;

// medali daftar isi: cincin emas + cincin titik-titik + gambar di tengah (ngikut tutup sudut emas di sampul)
function Medal({ glyph, active }: { glyph: React.ReactNode; active: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className="block w-full h-full overflow-visible" aria-hidden>
      <circle cx="24" cy="24" r="22.5" fill={active ? '#232d6b' : '#0b1024'} fillOpacity="0.92" stroke={GOLD} strokeOpacity={active ? 1 : 0.55} strokeWidth="1.2" />
      <circle cx="24" cy="24" r="19.6" fill="none" stroke={GOLD} strokeOpacity={active ? 0.85 : 0.4} strokeWidth="1.5" strokeDasharray="0.01 3.42" strokeLinecap="round" />
      <circle cx="24" cy="24" r="16.8" fill="none" stroke={GOLD} strokeOpacity={active ? 0.6 : 0.3} strokeWidth="0.7" />
      <g
        transform="translate(12 12)"
        fill="none"
        stroke={active ? '#ffffff' : GOLD}
        strokeOpacity={active ? 1 : 0.8}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyph}
      </g>
    </svg>
  );
}

export type BookSection = (typeof SECTIONS)[number]['id'];
export const FIRST_SECTION: BookSection = SECTIONS[0].id;

// geser + memudar searah bacaan: maju = halaman baru dateng dari kanan, mundur = dari kiri
const pageVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -48, transition: { duration: 0.2, ease: 'easeIn' } }),
};

// reduced motion: fade aja
const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

interface BookModeProps {
  section: BookSection;
  // arah dikirim balik biar animasinya tau geser ke mana (state-nya dipegang page.tsx, biar keinget selama sesi)
  onSectionChange: (section: BookSection, dir: 1 | -1) => void;
  dir: 1 | -1;
  onHome: () => void;
  onDesk: () => void;
  // link di Afterword: pindah ke meja + buka app itu
  onOpenApp: (id: DeskAppId) => void;
}

export default function BookMode({ section, onSectionChange, dir, onHome, onDesk, onOpenApp }: BookModeProps) {
  const reduceMotion = useReducedMotion();
  const index = Math.max(0, SECTIONS.findIndex((s) => s.id === section));
  const current = SECTIONS[index];
  const prev = SECTIONS[index - 1];
  const next = SECTIONS[index + 1];

  const goTo = (i: number) => {
    if (i === index || !SECTIONS[i]) return;
    onSectionChange(SECTIONS[i].id, i > index ? 1 : -1);
  };

  return (
    <div className="[--horizon:58%] md:[--horizon:64%] phone-land:[--horizon:64%] relative w-full h-full overflow-hidden text-white">
      {/* latar hub dipake ulang, digelapin biar halamannya yang jadi fokus */}
      <Backdrop />
      <div className="absolute inset-0 bg-[#050816]/60" aria-hidden />

      {/* --- BAR ATAS: logo + posisi baca. diklik / Esc = balik ke sampul --- */}
      <header className="absolute top-0 inset-x-0 z-30 h-14 px-4 md:px-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onHome}
          aria-label={`Back to cover. Current: ${current.label}`}
          title="Back to cover (Esc)"
          className="group flex items-center gap-3 min-w-0 text-left rounded focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
        >
          <BookOpenText className="w-7 h-7 text-[#e4c58d] shrink-0 transition group-hover:drop-shadow-[0_0_8px_rgba(228,197,141,0.8)]" strokeWidth={1.5} />
          <span className="leading-tight min-w-0">
            <span className="block font-mono text-[11px] tracking-wide text-[#e4c58d]">As I&apos;ve Written</span>
            <span className="block font-mono text-[13px] sm:text-sm md:text-base font-medium text-white truncate">
              {current.mark && `${current.mark}. `}
              {current.label}
            </span>
          </span>
        </button>

        {/* pil ke meja. beda sama di meja, di sini nongkrong di bar atas (semua ukuran):
            kalo nempel di pinggir kanan halaman, dia nutupin isi app buku (tab Contents Chronicles dll.) */}
        <ModePill compact label="The Author's Desk" title="Explore every file" onClick={onDesk} className="md:hidden" />
        <ModePill label="The Author's Desk" title="Explore every file" onClick={onDesk} className="hidden md:flex" />
      </header>

      {/* --- HALAMAN: posisinya sama kayak bingkai monitor di meja, biar pindah mode gak loncat --- */}
      <div className="absolute z-10 top-14 bottom-14 inset-x-2 md:inset-x-[6%] md:bottom-[calc(5%+2.5rem)]">
        {/* isolate: z-index di dalem app (mis. tab bab Chronicles) dikurung di halaman, jadi gak nimpa label medali */}
        <div className="relative isolate w-full h-full overflow-hidden border border-white/40 bg-slate-950 shadow-[0_0_40px_rgba(129,140,248,0.25)]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.section
              key={current.id}
              aria-label={current.label}
              custom={dir}
              variants={reduceMotion ? fadeVariants : pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              <div className="relative h-full overflow-y-auto">
                {current.render({ onOpenApp })}
              </div>
            </motion.section>
          </AnimatePresence>
        </div>

        {/* daftar isi: medali disambung benang emas kayak pita pembatas buku, nempel di kanan halaman (layar lebar aja) */}
        <nav aria-label="Table of contents" className="hidden md:flex absolute z-10 left-full top-[16%] ml-2 flex-col items-center gap-4">
          <span aria-hidden className="absolute left-1/2 -translate-x-1/2 -top-6 -bottom-6 w-px bg-linear-to-b from-transparent via-[#e4c58d]/60 to-transparent" />
          {SECTIONS.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={s.label}
                aria-current={active ? 'page' : undefined}
                className={`group relative w-11 h-11 rounded-full transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8fa6ff] ${
                  active
                    ? 'scale-[1.2] drop-shadow-[0_0_10px_rgba(228,197,141,0.65)]'
                    : 'hover:scale-[1.08] hover:drop-shadow-[0_0_8px_rgba(228,197,141,0.45)]'
                }`}
              >
                <Medal glyph={s.glyph} active={active} />
                {/* nama bagian cuma nongol pas hover / fokus: kalo selalu tampil, dia nutupin tab bab Chronicles.
                    bagian yang lagi kebuka udah ketulis di breadcrumb kiri atas */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-full border border-[#e4c58d]/45 bg-[#0b1024] px-3 shadow-[0_2px_10px_rgba(0,0,0,0.5)] py-0.5 font-serif text-sm text-white opacity-0 translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* --- BAR BAWAH: ‹ sebelumnya · titik posisi · berikutnya › --- */}
      <nav
        aria-label="Pages"
        className="absolute z-20 bottom-0 inset-x-2 h-14 md:inset-x-[6%] md:h-auto md:bottom-[5%] flex items-center justify-between gap-3"
      >
        <div className="flex-1 min-w-0">
          {prev && (
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label={`Previous: ${prev.label}`}
              className="flex items-center gap-1 py-1.5 pr-2 font-mono text-xs md:text-sm text-white/80 hover:text-white rounded focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
            >
              <ChevronLeft className="w-5 h-5 shrink-0" strokeWidth={1.6} />
              <span className="truncate">Previous</span>
            </button>
          )}
        </div>

        {/* titik posisi. di HP sekaligus jadi daftar isinya (tab kanan cuma muncul di layar lebar) */}
        <div className="flex items-center gap-1">
          {SECTIONS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={s.label}
              aria-current={i === index ? 'page' : undefined}
              className="p-1.5 rounded-full focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
            >
              <span
                className={`block rounded-full transition-all ${
                  i === index ? 'w-5 h-2 bg-white shadow-[0_0_8px_rgba(200,215,255,0.8)]' : 'w-2 h-2 bg-white/35'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex-1 min-w-0 flex justify-end">
          {next && (
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label={`Next: ${next.label}`}
              className="flex items-center gap-1 py-1.5 pl-2 font-mono text-xs md:text-sm text-white/80 hover:text-white rounded focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
            >
              <span className="truncate">
                <span className="hidden sm:inline">Next: </span>
                {next.label}
              </span>
              <ChevronRight className="w-5 h-5 shrink-0" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
