'use client';

import { Volume1 } from 'lucide-react';

// panel kaca gaya "Catatan Admin": awan ungu-pink-biru blur + scanline, judul putih di tengah atas.
// dipake Contact sama Display (Colophon pake gaya halaman buku)
// className buat atur hal yang nurun ke judul + isi (mis. font-mono di Contact)
export function GlassPanel({ title, subtitle, backdrop, className = '', children }: { title: string; subtitle?: string; backdrop?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#141432] text-slate-100 ${className}`}>
      {/* latar: bisa diganti (mis. wallpaper aktif di Display), defaultnya awan blur */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {backdrop ?? (
          <>
            <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[70%] rounded-full bg-[#8a5bd6]/45 blur-[90px]" />
            <div className="absolute top-[10%] right-[-15%] w-[55%] h-[65%] rounded-full bg-[#e78ac0]/30 blur-[100px]" />
            <div className="absolute bottom-[-25%] left-[20%] w-[70%] h-[60%] rounded-full bg-[#5b8fe0]/35 blur-[100px]" />
          </>
        )}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_4px)]" />
      </div>

      {/* kaca: bingkai tipis putih + blur */}
      <div className="relative h-full p-3 md:p-8 md:short:p-4">
        <div className="relative h-full flex flex-col rounded-md border border-white/25 bg-white/6 backdrop-blur-md shadow-[0_10px_40px_rgba(10,8,40,0.45)]">
          <header className="shrink-0 pt-5 pb-3 md:pt-6 md:short:pt-4 text-center px-4">
            <h2 className="text-xl md:text-2xl font-semibold tracking-[0.2em] uppercase text-white drop-shadow">{title}</h2>
            {subtitle && <p className="mt-1 text-xs md:text-sm text-slate-200/70">{subtitle}</p>}
            <div className="mx-auto mt-3 h-px w-40 bg-linear-to-r from-transparent via-white/60 to-transparent" aria-hidden />
          </header>
          {/* scrollbar tipis putih di kanan, kayak referensi */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 md:px-10 pb-6 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.35)_transparent]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// satu blok baris ">>>": ikon speaker kecil di kiri, garis vertikal nyambung ke blok berikutnya
export function GlassBlock({ heading, last = false, children }: { heading: string; last?: boolean; children: React.ReactNode }) {
  return (
    <section className="relative pl-8 md:pl-10 pb-5">
      {!last && <span className="absolute left-2.75 md:left-3.25 top-7 bottom-0 w-px bg-white/25" aria-hidden />}
      <span className="absolute left-0 top-0.5 w-6 h-6 md:w-7 md:h-7 rounded-full border border-white/40 bg-white/10 flex items-center justify-center" aria-hidden>
        <Volume1 size={13} className="-scale-x-100 text-white/85" />
      </span>
      <h3 className="text-sm md:text-base font-semibold text-white/90 mb-2">
        <span className="font-mono text-white/50 mr-2">&gt;&gt;&gt;</span>
        {heading}
      </h3>
      <div className="space-y-1.5">{children}</div>
    </section>
  );
}

// kelas buat baris di dalam blok: yang aktif/di-hover dapet bingkai persegi tipis
export const glassRow = (active = false) =>
  `flex items-center gap-3 w-full px-3 py-2 text-left border transition-colors ${
    active ? 'border-white/70 bg-white/12' : 'border-transparent hover:border-white/50 hover:bg-white/8'
  }`;
