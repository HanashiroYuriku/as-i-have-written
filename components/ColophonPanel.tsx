'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { colophon } from '@/data/colophon';

// panel "Author's Reward": halaman penutup buku (colophon) yang muncul di atas desktop, bukan app baru
export default function ColophonPanel({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Esc = tutup. capture + stopPropagation: app yang kebuka di belakangnya gak ikut ketutup. fokus awal ke dialognya (bukan tombol ✕, biar nggak muncul lingkaran fokus), Tab lanjut ke isinya
  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      onClose();
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#070512]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="colophon-title"
        initial={{ y: 12, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 12, scale: 0.97 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-full flex flex-col rounded-xl p-1.5 outline-none bg-linear-to-b from-[#d8bb80] via-[#c7a467] to-[#b8955a] shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
      >
        {/* isi ikut nyusut di dalam bingkai (flex + min-h-0), kalo nggak muat baru di-scroll */}
        <div className="relative min-h-0 overflow-y-auto rounded-lg bg-[#ece5d3] bg-[radial-gradient(rgba(139,107,74,0.12)_1px,transparent_1px)] bg-size-[18px_18px] px-6 py-6 md:px-10 md:short:py-4 text-[#4a3b32] text-center scroll-paper">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full text-[#8b6b4a] hover:bg-[#c2a878]/25 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#c2a878]"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          {/* pr/pl biar judul panjangnya nggak nabrak tombol ✕ */}
          <h2 id="colophon-title" className="px-8 font-(family-name:--font-cormorant) text-2xl md:text-[2rem] md:short:text-[1.7rem] font-semibold uppercase tracking-[0.12em] leading-tight text-[#3d2e25]">
            See You Tomorrow
          </h2>
          <div className="my-3 flex items-center justify-center gap-2 text-[#b5583a]" aria-hidden>
            <span className="h-px w-14 bg-[#b5583a]/70" />
            <span className="text-xs">✦</span>
            <span className="h-px w-14 bg-[#b5583a]/70" />
          </div>

          <p className="text-sm md:text-base md:short:text-sm italic leading-relaxed text-[#5c4b3f]">{colophon.thanks}</p>
          {/* tanda tangan pake font tulisan tangan */}
          <p className="mt-1 font-(family-name:--font-signature) text-3xl md:text-4xl md:short:text-3xl leading-tight text-[#8b6b4a]">{colophon.signature}</p>

          <div className="mt-5 pt-4 md:short:mt-3 md:short:pt-3 border-t border-[#c2a878]/60">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8b6b4a]">This edition</p>
            <p className="mt-1 text-sm text-[#3d2e25]">Version {colophon.version}</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-1.5" aria-label="Built with">
              {colophon.stack.map((tech) => (
                <li key={tech} className="px-2.5 py-0.5 rounded-sm border border-[#c2a878] text-xs font-semibold text-[#5c4b3f]">
                  {tech}
                </li>
              ))}
            </ul>
            <a
              href={colophon.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#b5583a] underline underline-offset-4 decoration-[#c2a878] hover:text-[#8b3f26]"
            >
              Read the source <ExternalLink size={14} />
            </a>
          </div>

          <div className="mt-5 pt-4 md:short:mt-3 md:short:pt-3 border-t border-[#c2a878]/60">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8b6b4a]">A note</p>
            <p className="mt-2 text-xs leading-relaxed text-[#6b5848]">{colophon.disclaimer}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
