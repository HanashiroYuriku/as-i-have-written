'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRightLeft, Gift, Undo2 } from 'lucide-react';
import { CrumbContent } from './Breadcrumb';
import styles from './MonitorFrame.module.css';

// layar monitor nyala / padam kayak CRT (11c): nyala = garis tipis horizontal melebar ke atas-bawah + kilatan,
// padam = kebalikannya (dempet jadi garis terus ilang). kalo udah nyala transform-nya balik 'none',
// jadi gak ganggu elemen fixed di dalem app
const screenPower: Variants = {
  on: {
    opacity: [0, 1, 1],
    scaleY: [0.004, 0.004, 1],
    scaleX: [0.25, 1, 1],
    transition: { duration: 0.55, times: [0, 0.35, 1], ease: 'easeOut', delay: 0.12 },
  },
  off: {
    opacity: [1, 1, 0],
    scaleY: [1, 0.004, 0.004],
    scaleX: [1, 1, 0],
    transition: { duration: 0.4, times: [0, 0.55, 1], ease: 'easeIn' },
  },
};
const screenFlash: Variants = {
  on: { opacity: [0, 0.55, 0], transition: { duration: 0.6, times: [0, 0.4, 1], delay: 0.12 } },
  off: { opacity: 0, transition: { duration: 0 } },
};
// reduced motion: fade aja
const screenFade: Variants = {
  on: { opacity: 1, transition: { duration: 0.2 } },
  off: { opacity: 0, transition: { duration: 0.15 } },
};

// kotak piksel glitch di luar bingkai (posisi + ukuran + kapan nyala)
const PIXELS = [
  { top: '9%', left: '1.2%', w: 26, h: 10, delay: 0 },
  { top: '22%', left: '2.5%', w: 12, h: 12, delay: 1.2 },
  { top: '40%', left: '0.8%', w: 30, h: 8, delay: 2.6 },
  { top: '12%', right: '1.5%', w: 34, h: 10, delay: 0.6 },
  { top: '34%', right: '2.2%', w: 14, h: 14, delay: 1.9 },
  { top: '58%', right: '0.9%', w: 24, h: 8, delay: 3.1 },
  { top: '2%', left: '42%', w: 40, h: 6, delay: 2.2 },
  { bottom: '1.5%', left: '30%', w: 10, h: 10, delay: 1.5 },
];

// tombol bulat Author's Reward (buka panel Colophon). dipake di bingkai monitor + hub sampul buku.
// posisi + display (flex/hidden) diatur dari luar lewat className
export function RewardButton({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`${className} flex-col items-center gap-1 group`}>
      {/* outline titik-titik di luar cincin, kayak tombol Imbalan Penulis di referensi (12f) */}
      <span className="w-16 h-16 rounded-full border-2 border-[#7aa2ff] bg-[#1c2a5e]/90 outline-2 outline-dotted outline-offset-4 outline-[#c9d4ff]/55 flex items-center justify-center shadow-[0_0_18px_rgba(122,162,255,0.6)] transition group-hover:shadow-[0_0_26px_rgba(122,162,255,0.9)]">
        <Gift className="w-8 h-8 text-white" strokeWidth={1.5} />
      </span>
      <span className="px-2 py-0.5 font-mono text-xs text-white bg-[#0b1024]/85 border-b border-white/60">Author&apos;s Reward</span>
    </button>
  );
}

// pil "⇄ Open '...'" buat pindah sisi (ref: pil di pinggir kanan desktop + sampul buku). dipake di desktop + mode buku.
// compact = versi HP yang nongkrong di bar atas. posisi + display diatur dari luar lewat className
export function ModePill({ label, onClick, title, compact = false, className = '' }: { label: string; onClick: () => void; title?: string; compact?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`${className} ${
        compact
          ? 'shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 min-h-11 text-[11px] phone-land:w-11 phone-land:px-0'
          : 'items-center gap-2.5 pl-4 pr-5 py-2 text-xs backdrop-blur-sm shadow-[0_0_18px_rgba(0,0,0,0.4)] transition hover:border-white/70 hover:shadow-[0_0_18px_rgba(160,180,255,0.45)]'
      } rounded-full border border-white/35 bg-[#0b1024]/85 font-mono text-white text-left focus-visible:outline-2 focus-visible:outline-[#8fa6ff]`}
    >
      <ArrowRightLeft className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} shrink-0`} strokeWidth={1.6} />
      {/* satu baris, gak boleh patah (permintaan pemilik). HP miring: tinggal ikon ⇄, tulisannya cuma buat screen reader */}
      <span className={`whitespace-nowrap ${compact ? 'phone-land:sr-only' : ''}`}>Open &ldquo;{label}&rdquo;</span>
    </button>
  );
}

interface MonitorFrameProps {
  title: string;          // baris kedua breadcrumb: tagline atau nama app
  isAppOpen: boolean;
  onBack: () => void;
  onReward: () => void;
  // balik ke hub sampul buku lewat klik logo + breadcrumb kiri atas. kosong = lagi di hub, logonya cuma hiasan
  onHome?: () => void;
  // layar nyala cuma pas lagi di meja. pindah ke/dari hub atau mode buku = animasi nyala / padam
  poweredOn?: boolean;
  children: React.ReactNode; // isi layar monitor
}

// "casing" mode OS ala As I've Written: breadcrumb di atas, bingkai monitor, dekorasi di luarnya
export default function MonitorFrame({ title, isAppOpen, onBack, onReward, onHome, poweredOn = true, children }: MonitorFrameProps) {
  const reduceMotion = useReducedMotion();
  const power = poweredOn ? 'on' : 'off';
  // di HP judul panjang boleh jadi dua baris (masih muat di h-14), di desktop cukup dipotong
  const crumb = <CrumbContent title={title} wrap />;
  return (
    <>
      {/* --- LATAR DI LUAR BINGKAI (ref: ruangan gelap di atas, awan putih kebiruan + lantai keramik terang di bawah) --- */}
      <div className="fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(#050816_0%,#0b1230_38%,#2a3670_62%,#9aa8dc_86%,#dfe6ff_100%)]">
        {/* lantai keramik: grid garis dimiringin pake perspective, pudar ke atas */}
        <div className="absolute inset-x-0 bottom-0 h-[34vh] perspective-[600px] [mask-image:linear-gradient(to_top,black_35%,transparent)]" aria-hidden>
          <div className="absolute -inset-x-1/2 bottom-0 h-[180%] origin-bottom transform-[rotateX(68deg)] bg-[linear-gradient(rgba(90,110,180,0.45)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(90,110,180,0.45)_1.5px,transparent_1.5px)] bg-size-[110px_110px] bg-[#e6ecff]/60" />
        </div>
        {/* awan: beberapa gumpalan blur numpuk di kiri-kanan bawah + pantulan terang di tengah bawah */}
        <div className="absolute -bottom-[10vh] -left-[12vw] w-[42vw] h-[62vh] rounded-full bg-white/70 blur-3xl" />
        <div className="absolute bottom-[18vh] -left-[6vw] w-[22vw] h-[30vh] rounded-full bg-[#dbe6ff]/45 blur-3xl" />
        <div className="absolute -bottom-[10vh] -right-[12vw] w-[42vw] h-[62vh] rounded-full bg-white/70 blur-3xl" />
        <div className="absolute bottom-[22vh] -right-[6vw] w-[22vw] h-[30vh] rounded-full bg-[#dbe6ff]/45 blur-3xl" />
        <div className="absolute -bottom-[8vh] left-1/4 right-1/4 h-[18vh] rounded-full bg-white/55 blur-3xl" />
        <div className="hidden md:block" aria-hidden>
          {PIXELS.map(({ w, h, delay, ...pos }, i) => (
            <span key={i} className={styles.pixel} style={{ ...pos, width: w, height: h, animationDelay: `${delay}s` }} />
          ))}
        </div>
      </div>

      {/* --- BAR ATAS: breadcrumb + tombol kembali --- */}
      {/* jarak aman poni + pinggir HP miring sama kayak mode buku; HP miring bar-nya dirampingin (11c-2) */}
      <header className="absolute top-0 inset-x-0 z-30 h-[calc(3.5rem+env(safe-area-inset-top))] phone-land:h-[calc(2.75rem+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:px-8 flex items-center justify-between">
        {/* logo = halaman utama: diklik balik ke sampul buku (gantinya tombol ✕ di referensi, permintaan pemilik) */}
        {onHome ? (
          <button
            type="button"
            onClick={onHome}
            aria-label={`Back to cover. Current: ${title}`}
            title="Back to cover (Esc)"
            className="group flex items-center gap-3 min-w-0 min-h-11 text-left rounded focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
          >
            {crumb}
          </button>
        ) : (
          <div className="flex items-center gap-3 min-w-0">{crumb}</div>
        )}

        {/* versi HP dari pil ke sampul buku */}
        {!isAppOpen && onHome && <ModePill compact label="As I've Written" onClick={onHome} className="md:hidden" />}

        {isAppOpen && (
          <button
            onClick={onBack}
            aria-label="Back to desktop"
            title="Back (Esc)"
            className="p-2 text-white/90 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition"
          >
            <Undo2 className="w-7 h-7" strokeWidth={1.5} />
          </button>
        )}
      </header>

      {/* --- BINGKAI MONITOR: garis luar + garis dalam --- */}
      <div className="absolute z-10 top-[calc(3.5rem+env(safe-area-inset-top))] phone-land:top-[calc(2.75rem+env(safe-area-inset-top))] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] md:inset-x-[6%] md:bottom-[5%] border border-white/60 p-1 md:p-1.5 bg-white/8 shadow-[0_0_40px_rgba(129,140,248,0.25)]">
        {/* siku tebel di dua sudut berlawanan (ref: garis bingkai yang lebih tebel di kanan atas + kiri bawah) */}
        <span className="hidden md:block absolute -top-1 -right-1 w-20 h-14 border-t-[3px] border-r-[3px] border-white/85 pointer-events-none" aria-hidden />
        <span className="hidden md:block absolute -bottom-1 -left-1 w-20 h-14 border-b-[3px] border-l-[3px] border-white/85 pointer-events-none" aria-hidden />
        <div className="relative w-full h-full overflow-hidden border border-white/25 bg-[#070512]">
          {/* initial={false}: pas pertama ke-mount langsung di keadaan sekarang, gak animasi */}
          <motion.div initial={false} animate={power} variants={reduceMotion ? screenFade : screenPower} className="absolute inset-0">
            {children}
            <div className={`${styles.scanlines} z-6`} />
          </motion.div>
          {!reduceMotion && (
            <motion.div
              initial={false}
              animate={power}
              variants={screenFlash}
              className="absolute inset-0 z-50 pointer-events-none bg-[#dfe6ff] mix-blend-screen"
              aria-hidden
            />
          )}
        </div>
      </div>

      {/* --- TOMBOL BULAT KIRI BAWAH (buka panel Colophon), cuma di layar lebar & pas di desktop. di HP ada versi kecilnya di bar bawah --- */}
      {!isAppOpen && <RewardButton onClick={onReward} className="hidden md:flex absolute z-20 left-[calc(6%-36px)] bottom-[calc(5%-6px)]" />}

      {/* --- PIL PINDAH KE SAMPUL BUKU, nempel di pinggir kanan bingkai (ref: "⇄ Buka 'Seperti yang Kutulis'" di desktop).
             lebih keliatan daripada cuma Esc / klik logo. di HP pindah ke bar atas, soalnya bingkainya mepet layar --- */}
      {!isAppOpen && onHome && (
        <ModePill label="As I've Written" title="Back to cover (Esc)" onClick={onHome} className="hidden md:flex absolute z-20 right-2 top-[calc(3.5rem+4%)]" />
      )}

      {/* lantainya terang, jadi teksnya gelap (dulu abu muda, gak kebaca di atas lantai) */}
      <p className="hidden md:block absolute z-20 left-4 bottom-1 font-mono text-[10px] tracking-wide text-[#3f4a78]">
        UID: HanashiroYuriku
      </p>
    </>
  );
}
