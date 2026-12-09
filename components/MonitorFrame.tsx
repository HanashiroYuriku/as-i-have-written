'use client';

import { ArrowRightLeft, BookOpenText, Gift, Undo2 } from 'lucide-react';
import styles from './MonitorFrame.module.css';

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
      <span className="w-16 h-16 rounded-full border-2 border-[#7aa2ff] bg-[#1c2a5e]/90 flex items-center justify-center shadow-[0_0_18px_rgba(122,162,255,0.6)] transition group-hover:shadow-[0_0_26px_rgba(122,162,255,0.9)]">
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
          ? 'shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-[11px]'
          : 'items-center gap-2.5 pl-4 pr-5 py-2 text-xs backdrop-blur-sm shadow-[0_0_18px_rgba(0,0,0,0.4)] transition hover:border-white/70 hover:shadow-[0_0_18px_rgba(160,180,255,0.45)]'
      } rounded-full border border-white/35 bg-[#0b1024]/85 font-mono text-white text-left focus-visible:outline-2 focus-visible:outline-[#8fa6ff]`}
    >
      <ArrowRightLeft className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} shrink-0`} strokeWidth={1.6} />
      {/* satu baris, gak boleh patah (permintaan pemilik) */}
      <span className="whitespace-nowrap">Open &ldquo;{label}&rdquo;</span>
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
  children: React.ReactNode; // isi layar monitor
}

// "casing" mode OS ala As I've Written: breadcrumb di atas, bingkai monitor, dekorasi di luarnya
export default function MonitorFrame({ title, isAppOpen, onBack, onReward, onHome, children }: MonitorFrameProps) {
  const crumb = (
    <>
      <BookOpenText className="w-7 h-7 text-[#e4c58d] shrink-0 transition group-hover:drop-shadow-[0_0_8px_rgba(228,197,141,0.8)]" strokeWidth={1.5} />
      <div className="leading-tight min-w-0">
        <p className="font-mono text-[11px] tracking-wide text-[#e4c58d]">As I&apos;ve Written</p>
        {/* di HP judul panjang boleh jadi dua baris (masih muat di h-14), di desktop cukup dipotong */}
        <p className="font-mono text-[13px] sm:text-sm md:text-base font-medium text-white text-balance md:truncate">{title}</p>
      </div>
    </>
  );
  return (
    <>
      {/* --- LATAR DI LUAR BINGKAI: atas gelap, bawah awan terang --- */}
      <div className="fixed inset-0 z-0 bg-[linear-gradient(#060918_0%,#0c1330_55%,#2c3a68_100%)]">
        <div className="absolute -bottom-24 -left-24 w-[45vw] h-[40vh] rounded-full bg-[#dbe6ff]/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[45vw] h-[40vh] rounded-full bg-[#dbe6ff]/25 blur-3xl" />
        <div className="hidden md:block" aria-hidden>
          {PIXELS.map(({ w, h, delay, ...pos }, i) => (
            <span key={i} className={styles.pixel} style={{ ...pos, width: w, height: h, animationDelay: `${delay}s` }} />
          ))}
        </div>
      </div>

      {/* --- BAR ATAS: breadcrumb + tombol kembali --- */}
      <header className="absolute top-0 inset-x-0 z-30 h-14 px-4 md:px-8 flex items-center justify-between">
        {/* logo = halaman utama: diklik balik ke sampul buku (gantinya tombol ✕ di referensi, permintaan pemilik) */}
        {onHome ? (
          <button
            type="button"
            onClick={onHome}
            aria-label={`Back to cover. Current: ${title}`}
            title="Back to cover (Esc)"
            className="group flex items-center gap-3 min-w-0 text-left rounded focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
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
      <div className="absolute z-10 top-14 bottom-3 inset-x-3 md:inset-x-[6%] md:bottom-[5%] border border-white/50 p-1 md:p-1.5 bg-white/5 shadow-[0_0_40px_rgba(129,140,248,0.25)]">
        <div className="relative w-full h-full overflow-hidden border border-white/25 bg-[#070512]">
          {children}
          <div className={`${styles.scanlines} z-6`} />
        </div>
      </div>

      {/* --- TOMBOL BULAT KIRI BAWAH (buka panel Colophon), cuma di layar lebar & pas di desktop. di HP ada versi kecilnya di bar bawah --- */}
      {!isAppOpen && <RewardButton onClick={onReward} className="hidden md:flex absolute z-20 left-[calc(6%-36px)] bottom-[calc(5%-6px)]" />}

      {/* --- PIL PINDAH KE SAMPUL BUKU, nempel di pinggir kanan bingkai (ref: "⇄ Buka 'Seperti yang Kutulis'" di desktop).
             lebih keliatan daripada cuma Esc / klik logo. di HP pindah ke bar atas, soalnya bingkainya mepet layar --- */}
      {!isAppOpen && onHome && (
        <ModePill label="As I've Written" title="Back to cover (Esc)" onClick={onHome} className="hidden md:flex absolute z-20 right-2 top-[calc(3.5rem+4%)]" />
      )}

      <p className="hidden md:block absolute z-20 left-4 bottom-1 font-mono text-[10px] tracking-wide text-slate-400">
        UID: HanashiroYuriku
      </p>
    </>
  );
}
