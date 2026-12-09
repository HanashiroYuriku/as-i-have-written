'use client';

import { motion } from 'framer-motion';
import { ArrowRightLeft, ChevronRight } from 'lucide-react';
import { BookCloud, BookSpread } from './BookSpread';
import { afterword, type AfterwordLink, type DeskAppId } from '@/data/book';

// halaman penutup mode buku (ADR 0002): kiri = penutup + tanda tangan, kanan = "Continue the story".
// link ke app (Contact, Projects, Constellation) pindah ke meja terus buka app-nya; CV langsung diunduh

interface AfterwordAppProps {
  onOpenApp?: (id: DeskAppId) => void;
}

const ROW =
  'group w-full flex items-center gap-4 px-3 py-3.5 md:py-4 text-left rounded-md border-b border-dashed border-[#c2a878]/60 transition-colors hover:bg-[#e4c58d]/25 focus-visible:outline-2 focus-visible:outline-[#b5583a]';

function LinkRow({ link, onOpenApp }: { link: AfterwordLink; onOpenApp?: (id: DeskAppId) => void }) {
  const { icon: Icon, label, hint } = link;
  const body = (
    <>
      <span className="shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-[#c2a878] bg-[#f6f0e1] flex items-center justify-center text-[#b5583a] transition group-hover:border-[#b5583a]">
        <Icon className="w-5 h-5" strokeWidth={1.6} />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-serif text-base md:text-lg font-bold text-[#3d2e25] leading-tight">{label}</span>
        <span className="block text-xs md:text-sm text-[#8b6b4a]">{hint}</span>
      </span>
      {/* ⇄ = kebuka di meja (pindah mode), › = langsung */}
      {'app' in link ? (
        <span className="shrink-0 flex items-center text-[#8b6b4a] group-hover:text-[#b5583a]" title="Opens on The Author's Desk">
          <ArrowRightLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden />
          <span className="sr-only">(opens on The Author&apos;s Desk)</span>
        </span>
      ) : (
        <ChevronRight className="shrink-0 w-5 h-5 text-[#8b6b4a] group-hover:text-[#b5583a] transition group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />
      )}
    </>
  );

  if ('app' in link) {
    return (
      <button type="button" onClick={() => onOpenApp?.(link.app)} className={ROW}>
        {body}
      </button>
    );
  }
  return (
    <a href={link.href} download={link.download || undefined} className={ROW}>
      {body}
    </a>
  );
}

export default function AfterwordApp({ onOpenApp }: AfterwordAppProps) {
  return (
    // latar kosmik gelap di belakang buku, sama kayak Profile
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-[radial-gradient(ellipse_at_top,#1d2347_0%,#0b0e1f_55%,#05060d_100%)] p-3 md:p-8 md:short:p-4">
      <BookSpread
        left={
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-full flex flex-col justify-center px-6 py-8 md:px-12 md:py-10 md:short:py-6 text-[#4a3b32]"
          >
            <BookCloud className="absolute top-4 right-6 w-28 md:w-40 text-[#8b6b4a]/10 pointer-events-none" />

            <p className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-[#b5583a]">Afterword</p>
            <h1 className="mt-2 font-(family-name:--font-cormorant) text-3xl md:text-5xl md:short:text-4xl font-semibold leading-tight text-[#3d2e25] text-balance">
              {afterword.status}
            </h1>
            <div className="mt-3 mb-6 md:short:mb-4 flex items-center gap-2" aria-hidden>
              <span className="h-0.5 w-16 bg-[#b5583a]" />
              <span className="text-[#b5583a] text-xs">✦</span>
            </div>

            {afterword.paragraphs.map((p) => (
              <p key={p} className="mb-4 text-sm md:text-base leading-relaxed text-[#5c4b3f] font-medium">
                {p}
              </p>
            ))}

            {/* tanda tangan */}
            <div className="mt-6 md:mt-auto md:pt-6">
              <p className="font-serif italic text-sm text-[#8b6b4a]">With gratitude,</p>
              <p className="mt-1 font-(family-name:--font-signature) text-4xl md:text-5xl md:short:text-4xl leading-tight text-[#8b6b4a]">
                {afterword.signature}
              </p>
            </div>
          </motion.div>
        }
        right={
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative h-full flex flex-col justify-center px-5 py-8 md:px-12 md:py-10 md:short:py-6"
          >
            <BookCloud className="absolute bottom-3 left-1/2 -translate-x-1/2 w-3/4 text-[#8b6b4a]/10 pointer-events-none" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <h2 className="font-(family-name:--font-cormorant) text-2xl md:text-3xl font-semibold uppercase tracking-[0.15em] text-[#3d2e25]">
                  Continue the story
                </h2>
                <span className="flex-1 h-px bg-[#c2a878]/60" aria-hidden />
              </div>

              <ul className="flex flex-col">
                {afterword.links.map((link) => (
                  <li key={link.label}>
                    <LinkRow link={link} onOpenApp={onOpenApp} />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        }
      />
    </div>
  );
}
