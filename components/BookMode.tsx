'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { Backdrop } from '@/components/HubCover';
import { CrumbContent } from '@/components/Breadcrumb';
import { ModePill } from '@/components/MonitorFrame';
import type { DeskAppId } from '@/data/book';
import type { BookSection } from '@/lib/routes';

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

// pena bulu pink yang nyembul di belakang pinggir kanan buku (ref: bulu gede di balik sampul). digambar sendiri:
// tangkai + bulu gradasi putih -> pink -> ungu, serat tipis, sama beberapa kilau bintang
function Quill({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 420" className={className} aria-hidden>
      <defs>
        <linearGradient id="quill-vane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4fb" />
          <stop offset="0.38" stopColor="#f6a9cf" />
          <stop offset="0.75" stopColor="#b9a3f0" />
          <stop offset="1" stopColor="#8c7fe0" />
        </linearGradient>
      </defs>
      <path
        d="M92 8C128 70 134 190 104 290C92 330 72 350 58 352C44 300 40 200 56 120C64 70 78 30 92 8Z"
        fill="url(#quill-vane)"
        fillOpacity="0.78"
      />
      <g stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" fill="none">
        <path d="M70 300 100 268M74 250 112 214M78 200 118 160M83 150 116 110M87 100 108 66" />
        <path d="M66 300 50 262M70 250 48 206M74 200 50 152M79 150 58 108M85 100 68 64" />
      </g>
      <path d="M52 415C58 300 72 150 92 8" fill="none" stroke="#fffaf2" strokeWidth="2.2" strokeLinecap="round" />
      <g fill="#ffffff">
        <path d="M108 120q1.4 5 6 6-4.6 1-6 6-1.4-5-6-6 4.6-1 6-6Z" />
        <path d="M62 220q1 3.6 4.4 4.4-3.4.8-4.4 4.4-1-3.6-4.4-4.4 3.4-.8 4.4-4.4Z" opacity="0.8" />
        <path d="M100 250q.8 2.8 3.4 3.4-2.6.6-3.4 3.4-.8-2.8-3.4-3.4 2.6-.6 3.4-3.4Z" opacity="0.7" />
      </g>
    </svg>
  );
}

// tab panah terakota yang nempel di pojok bawah buku (ref: pil oranye "‹·" / "·›" di tepi buku).
// isinya cuma panah, tujuan halamannya ada di aria-label + tooltip
// onHint: dipanggil pas tab disorot (hover/fokus) / dilepas, buat ngangkat sudut kertas di halaman (13c)
function PageTab({ dir, label, onClick, onHint, className = '' }: { dir: 'prev' | 'next'; label: string; onClick: () => void; onHint?: (on: boolean) => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => onHint?.(true)}
      onMouseLeave={() => onHint?.(false)}
      onFocus={() => onHint?.(true)}
      onBlur={() => onHint?.(false)}
      aria-label={label}
      title={label}
      className={`${className} items-center justify-center rounded-full bg-linear-to-b from-[#e3845a] to-[#b5583a] text-[#fff4e8] ring-1 ring-[#7a3a22] shadow-[0_4px_14px_rgba(0,0,0,0.45),inset_0_0_0_2px_rgba(255,236,214,0.5)] transition hover:brightness-110 hover:shadow-[0_0_16px_rgba(227,132,90,0.7),inset_0_0_0_2px_rgba(255,236,214,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8fa6ff]`}
    >
      <svg viewBox="0 0 28 16" className={`w-7 h-4 ${dir === 'next' ? '-scale-x-100' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 2.5 3.5 8 9 13.5" />
        <path d="M3.5 8h13" />
        <circle cx="22.5" cy="8" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    </button>
  );
}

// yang bisa dipake halaman buat ngomong ke luar (sekarang cuma Afterword: buka app di meja)
interface PageContext {
  onOpenApp: (id: DeskAppId) => void;
}

// urutan baca. nambah bagian = tambah baris di sini + id-nya di BOOK_SECTIONS (lib/routes.ts, buat URL).
// mark = angka di breadcrumb (kosong = cuma nama), glyph = gambar medalinya, render = isi halamannya
const SECTIONS = [
  { id: 'dedication', label: 'Dedication', mark: '', glyph: StarGlyph, render: () => <DedicationApp /> },
  { id: 'prologue', label: 'Prologue', mark: 'I', glyph: SunriseGlyph, render: () => <ProfileApp /> },
  { id: 'chapters', label: 'Chapters', mark: 'II', glyph: OpenBookGlyph, render: () => <ExperienceApp /> },
  { id: 'epilogue', label: 'Epilogue', mark: 'III', glyph: CrescentGlyph, render: () => <ResumeApp /> },
  { id: 'afterword', label: 'Afterword', mark: '', glyph: QuillGlyph, render: ({ onOpenApp }: PageContext) => <AfterwordApp onOpenApp={onOpenApp} /> },
] as const satisfies readonly { id: BookSection; [key: string]: unknown }[];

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

// reduced motion: fade aja (selain itu halaman dibalik, lihat data-flip / data-flip-m)
const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

// layar lebar (sama persis kayak varian md: di globals.css): lembar kiri/kanan dibalik di jilidan (13b).
// HP: halamannya numpuk atas-bawah, jadi satu halaman utuh yang dibalik, engselnya di pinggir kiri (13c)
const WIDE_QUERY = '(min-width: 48rem) and (min-height: 30rem)';
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
// harus sama sama durasi di globals.css: --flip-half x 2 (layar lebar), --flip-m (HP)
const FLIP_MS = 1100;
const FLIP_M_MS = 800;
// lompat lewat medali (mis. Dedication -> Epilogue): lembar kosong tambahan yang ikut kebalik, maksimal segini
const MAX_SKIP_LEAVES = 3;

// tebel tumpukan kertas kiri-kanan ngikut posisi baca: makin ke belakang, kiri makin tebel
const stackStyle = (i: number) => {
  const read = i / (SECTIONS.length - 1);
  return { '--stack-l': `${3 + read * 6}px`, '--stack-r': `${9 - read * 6}px` } as React.CSSProperties;
};

interface BookModeProps {
  section: BookSection;
  // bagian yang kebuka asalnya dari URL, dipegang HomeShell
  onSectionChange: (section: BookSection) => void;
  onHome: () => void;
  onDesk: () => void;
  // link di Afterword: pindah ke meja + buka app itu
  onOpenApp: (id: DeskAppId) => void;
}

export default function BookMode({ section, onSectionChange, onHome, onDesk, onOpenApp }: BookModeProps) {
  const reduceMotion = useReducedMotion();
  const index = Math.max(0, SECTIONS.findIndex((s) => s.id === section));
  const current = SECTIONS[index];
  const prev = SECTIONS[index - 1];
  const next = SECTIONS[index + 1];

  const isWide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE_QUERY).matches, () => false);
  // reduced motion: gak ada yang dibalik, fade aja
  const flipMode = !reduceMotion;

  // bagian yang lagi dibalik: dicatet pas render (bukan di effect) begitu index dari HomeShell berubah,
  // jadi bagian lama + baru langsung kepasang bareng di render yang sama.
  // wide dicatet di awal, biar kalo layar diputer pas lagi muter animasinya gak ganti di tengah jalan
  const [shown, setShown] = useState(index);
  const [flip, setFlip] = useState<{ from: number; dir: 1 | -1; wide: boolean } | null>(null);
  if (index !== shown) {
    setShown(index);
    setFlip(flipMode ? { from: shown, dir: index > shown ? 1 : -1, wide: isWide } : null);
  }
  useEffect(() => {
    if (!flip) return;
    const t = window.setTimeout(() => setFlip(null), flip.wide ? FLIP_MS : FLIP_M_MS);
    return () => window.clearTimeout(t);
  }, [flip]);

  // tab panah lagi disorot: sudut kertas di sisi itu keangkat dikit, ngasih tau halamannya bisa dibalik (layar lebar)
  const [curl, setCurl] = useState<'next' | 'prev' | null>(null);

  // chunk semua app buku dimuat duluan, biar halaman yang dituju udah ada isinya pas lembarnya dibalik
  useEffect(() => {
    void import('@/components/ProfileApp');
    void import('@/components/ExperienceApp');
    void import('@/components/ResumeApp');
    void import('@/components/DedicationApp');
    void import('@/components/AfterwordApp');
  }, []);

  const goTo = (i: number) => {
    // selama lembar masih muter, klik lain dicuekin
    if (flip || i === index || !SECTIONS[i]) return;
    onSectionChange(SECTIONS[i].id);
  };

  // urutan di array penting: key yang sama di array yang sama = app-nya gak dipasang ulang (state + scroll aman)
  const mounted = flip ? [flip.from, index] : [index];
  // berapa lembar kosong tambahan yang ikut kebalik (lompat > 1 bagian, layar lebar aja)
  const skip = flip?.wide ? Math.min(Math.abs(index - flip.from) - 1, MAX_SKIP_LEAVES) : 0;

  return (
    // data-book-mode: latar gelap app buku (.book-stage) dibuang, jadi yang keliatan di belakang buku langit hub
    <div data-book-mode className="[--horizon:58%] md:[--horizon:64%] phone-land:[--horizon:64%] relative w-full h-full overflow-hidden text-white">
      {/* latar hub dipake ulang, digelapin biar halamannya yang jadi fokus */}
      <Backdrop />
      <div className="absolute inset-0 bg-[#050816]/60" aria-hidden />

      {/* --- BAR ATAS: logo + posisi baca. diklik / Esc = balik ke sampul --- */}
      {/* HP: jarak aman poni (atas) + pinggir pas dimiringin. HP miring: bar-nya dirampingin biar halaman dapet tempat (11c-2) */}
      <header className="absolute top-0 inset-x-0 z-30 h-[calc(3.5rem+env(safe-area-inset-top))] phone-land:h-[calc(2.75rem+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:px-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onHome}
          aria-label={`Back to cover. Current: ${current.label}`}
          title="Back to cover (Esc)"
          className="group flex items-center gap-3 min-w-0 min-h-11 text-left rounded focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
        >
          <CrumbContent title={current.mark ? `${current.mark}. ${current.label}` : current.label} />
        </button>

        {/* pil ke meja. beda sama di meja, di sini nongkrong di bar atas (semua ukuran):
            kalo nempel di pinggir kanan halaman, dia nutupin isi app buku (tab Contents Chronicles dll.) */}
        <ModePill compact label="The Author's Desk" title="Explore every file" onClick={onDesk} className="md:hidden" />
        <ModePill label="The Author's Desk" title="Explore every file" onClick={onDesk} className="hidden md:flex" />
      </header>

      {/* --- HALAMAN: posisinya sama kayak bingkai monitor di meja, biar pindah mode gak loncat.
             pas mode buku kebuka (dari hub / meja), bukunya muncul kayak sampul kebuka: muter dikit terus rata (11c) --- */}
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotateY: -12 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={reduceMotion ? { duration: 0.2 } : { duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        // perspective cuma dipasang selama masih muter, kalo udah diem transform-nya 'none' biar teks gak buram
        transformTemplate={({ rotateY }, generated) => (parseFloat(String(rotateY ?? 0)) ? `perspective(1600px) ${generated}` : generated)}
        // HP miring: bar bawah ilang (halaman turun sampe bawah), kiri-kanan disisain buat tab panah
        className="absolute z-10 top-[calc(3.5rem+env(safe-area-inset-top))] bottom-[calc(3.5rem+env(safe-area-inset-bottom))] inset-x-2 md:inset-x-[6%] md:bottom-[calc(5%+2.5rem)] phone-land:top-[calc(2.75rem+env(safe-area-inset-top))] phone-land:bottom-[calc(0.5rem+env(safe-area-inset-bottom))] phone-land:inset-x-[calc(3.5rem+max(env(safe-area-inset-left),env(safe-area-inset-right)))]"
      >
        {/* pena bulu di belakang pinggir kanan buku: separuhnya ketutup halaman, sisanya nyembul ke kanan (layar lebar aja) */}
        <Quill className="hidden md:block absolute -right-18 -top-6 h-[82%] w-auto rotate-[8deg] pointer-events-none drop-shadow-[0_0_14px_rgba(246,169,207,0.45)]" />

        {/* bayangan buku (16b): satu lapisan diem di luar wadah halaman, jadi gak kepotong overflow dan gak ikut dibalik.
            inset-nya = posisi sampul di BookSpread (padding app dikurangi sampul yang nongol). di HP atasnya diturunin,
            soalnya di Chapters ada baris tab di atas buku. bayangan bawaan sampul dimatiin lewat --cover-drop (globals.css) */}
        <div
          data-book-shadow
          aria-hidden
          className="absolute inset-x-1 top-16 bottom-1 md:inset-x-3 md:inset-y-4 md:short:inset-x-1 md:short:inset-y-1.5 rounded-[18px] md:rounded-[22px] pointer-events-none shadow-[0_2px_5px_rgba(2,4,16,0.7),0_14px_22px_-6px_rgba(2,4,16,0.65),0_34px_48px_-14px_rgba(2,4,16,0.75)]"
        />

        {/* isolate: z-index di dalem app (mis. tab bab Chronicles) dikurung di halaman, jadi gak nimpa label medali.
            gak ada kotak/bingkai lagi: bukunya sendiri (sampul + halaman) yang jadi bingkai, kayak referensi */}
        {/* selama dibalik, overflow dilepas biar lembar yang keangkat (jadi lebih gede karena perspektif) gak kepotong */}
        {/* data-curl: sudut kertas yang keangkat pas tab panah disorot (globals.css), dimatiin selama dibalik */}
        {/* cek prev/next juga: tab-nya bisa ilang (halaman terakhir) tanpa sempet mouseleave */}
        <div data-curl={!flip && ((curl === 'next' && next) || (curl === 'prev' && prev)) ? curl! : undefined} className={`relative isolate w-full h-full ${flip ? 'overflow-visible' : 'overflow-hidden'}`}>
          {flipMode ? (
            mounted.map((i) => {
              const s = SECTIONS[i];
              const leaving = flip !== null && i === flip.from;
              const role = flip === null ? undefined : `${leaving ? 'out' : 'in'}-${flip.dir === 1 ? 'fwd' : 'back'}`;
              return (
                <section
                  key={s.id}
                  aria-label={leaving ? undefined : s.label}
                  aria-hidden={leaving || undefined}
                  inert={leaving || undefined}
                  // layar lebar: data-flip (lembar kiri/kanan). HP: data-flip-m (satu halaman utuh)
                  data-flip={flip?.wide ? role : undefined}
                  data-flip-m={flip && !flip.wide ? role : undefined}
                  data-skip={leaving && skip > 0 ? skip : undefined}
                  style={stackStyle(i)}
                  className="absolute inset-0"
                >
                  <div className="relative h-full overflow-y-auto">{s.render({ onOpenApp })}</div>
                </section>
              );
            })
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.section
                key={current.id}
                aria-label={current.label}
                variants={fadeVariants}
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
          )}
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

        {/* tab panah di pojok bawah buku, separuh nyembul keluar halaman (layar lebar). di HP ada di bar bawah */}
        {prev && (
          <PageTab dir="prev" label={`Previous: ${prev.label}`} onClick={() => goTo(index - 1)} onHint={(on) => setCurl(on ? 'prev' : null)} className="hidden md:flex absolute z-20 left-0 -translate-x-1/2 bottom-2 h-12 w-32" />
        )}
        {next && (
          <PageTab dir="next" label={`Next: ${next.label}`} onClick={() => goTo(index + 1)} onHint={(on) => setCurl(on ? 'next' : null)} className="hidden md:flex absolute z-20 right-0 translate-x-1/2 bottom-2 h-12 w-32" />
        )}

        {/* HP miring: tab panah berdiri di kiri-kanan halaman (bar bawah diilangin biar halaman lebih tinggi) */}
        {prev && (
          <PageTab dir="prev" label={`Previous: ${prev.label}`} onClick={() => goTo(index - 1)} className="hidden phone-land:flex absolute z-20 right-full mr-1.5 top-1/2 -translate-y-1/2 h-16 w-11" />
        )}
        {next && (
          <PageTab dir="next" label={`Next: ${next.label}`} onClick={() => goTo(index + 1)} className="hidden phone-land:flex absolute z-20 left-full ml-1.5 top-1/2 -translate-y-1/2 h-16 w-11" />
        )}
      </motion.div>

      {/* --- BAR BAWAH: titik posisi (+ tab panah di HP) --- */}
      <nav
        aria-label="Pages"
        // HP: tinggi bar + jarak aman home bar. HP miring: diumpetin, gantinya tab panah di samping halaman
        className="absolute z-20 bottom-0 inset-x-2 h-[calc(3.5rem+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] md:inset-x-[6%] md:h-auto md:bottom-[5%] phone-land:hidden flex items-center justify-between gap-1 md:gap-3"
      >
        <div className="flex-1 min-w-0">
          {prev && <PageTab dir="prev" label={`Previous: ${prev.label}`} onClick={() => goTo(index - 1)} className="flex md:hidden h-11 w-14" />}
        </div>

        {/* titik posisi. di HP sekaligus jadi daftar isinya (tab kanan cuma muncul di layar lebar).
            di HP titiknya tetep kecil, tapi area tapnya 44×44 biar gampang dipencet jari */}
        <div className="flex items-center gap-1 mobile:gap-0">
          {SECTIONS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={s.label}
              aria-current={i === index ? 'page' : undefined}
              className="p-1.5 mobile:p-0 mobile:size-11 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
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
          {next && <PageTab dir="next" label={`Next: ${next.label}`} onClick={() => goTo(index + 1)} className="flex md:hidden h-11 w-14" />}
        </div>
      </nav>
    </div>
  );
}
