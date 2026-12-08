'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ImageViewerProps {
  title: string;
  images: string[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

// viewer gambar layar penuh (dipake Projects + Profile). dirender ke body (portal) biar bisa nutup satu halaman penuh.
// bungkus pake <AnimatePresence> di pemanggil biar animasi keluarnya jalan
export default function ImageViewer({ title, images, index, onChange, onClose }: ImageViewerProps) {
  const total = images.length;

  // pake capture + stopPropagation: Esc cuma nutup viewer (bukan app yang lagi kebuka),
  // panah ganti gambar (bukan ganti project dll.)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && total > 1) onChange((index + 1) % total);
      else if (e.key === 'ArrowLeft' && total > 1) onChange((index - 1 + total) % total);
      else return;
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [index, total, onChange, onClose]);

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal
      aria-label={`${title} image viewer`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-100 bg-[#050816]/90 backdrop-blur-sm text-white select-none"
    >
      {/* bingkai garis tipis kayak layar monitor */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-4 md:inset-x-[6vw] md:inset-y-[6vh] border border-white/40 p-1.5"
      >
        <div className="relative w-full h-full border border-white/20 bg-[#070b1d]/60">
          <Image
            key={images[index]}
            src={images[index]}
            alt={`${title} visual ${index + 1}`}
            fill
            sizes="90vw"
            className="object-contain p-2 md:p-4"
          />

          <button
            onClick={onClose}
            aria-label="Close viewer"
            className="absolute top-2 right-2 p-2 bg-[#070b1d]/80 border border-white/40 hover:bg-white/20 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {total > 1 && (
            <>
              <button
                onClick={() => onChange((index - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-3 bg-[#070b1d]/80 border border-white/40 hover:bg-white/20 transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => onChange((index + 1) % total)}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-[#070b1d]/80 border border-white/40 hover:bg-white/20 transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 text-xs tracking-widest bg-[#070b1d]/80 border border-white/20 whitespace-nowrap">
            {total > 1 ? `${title} · IMG ${index + 1}/${total}` : title}
          </span>
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
