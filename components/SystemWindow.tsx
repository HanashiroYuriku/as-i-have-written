'use client';

import { useEffect } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

// 'book' = app bertema buku (Profile, Chronicles, Resume), 'os' = app bertema terminal (Projects, Contact, Display)
export type WindowVariant = 'book' | 'os';

interface SystemWindowProps {
  title: string; // dipake buat aria-label, judul yang keliatan ada di breadcrumb MonitorFrame
  variant: WindowVariant;
  onClose: () => void;
  children: React.ReactNode;
}

// buku: kayak sampul kebuka dari tengah, muter dikit terus rata
const bookVariants: Variants = {
  initial: { opacity: 0, scale: 0.92, rotateY: -14, rotateZ: -1 },
  animate: { opacity: 1, scale: 1, rotateY: 0, rotateZ: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.95, rotateY: 10, transition: { duration: 0.25, ease: 'easeIn' } },
};

// os: glitch singkat, geser kiri-kanan dikit + kedip, total ~0.25 detik
const osVariants: Variants = {
  initial: { opacity: 0, x: 0 },
  animate: {
    opacity: [0, 1, 0.55, 1],
    x: [8, -5, 3, 0],
    transition: { duration: 0.25, times: [0, 0.35, 0.65, 1], ease: 'linear' },
  },
  exit: {
    opacity: [1, 0.5, 0],
    x: [0, -6, 4],
    transition: { duration: 0.2, ease: 'linear' },
  },
};

// reduced motion: fade biasa aja
const fadeVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

// app dibuka penuh di dalam layar monitor (bukan modal), kayak di game
export default function SystemWindow({ title, variant, onClose, children }: SystemWindowProps) {
  const reduceMotion = useReducedMotion();

  // Esc = balik ke desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const variants = reduceMotion ? fadeVariants : variant === 'book' ? bookVariants : osVariants;

  return (
    <motion.section
      aria-label={title}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      // perspective biar rotateY buku keliatan 3D. cuma dipasang selama animasi jalan,
      // kalo udah diem transform-nya balik 'none' biar teks gak buram
      transformTemplate={({ rotateY }, generated) => (parseFloat(String(rotateY ?? 0)) ? `perspective(1400px) ${generated}` : generated)}
      className="absolute inset-0 z-40 bg-slate-950 overflow-hidden"
    >
      {/* app yang scroll-nya numpang di sini (Projects di HP) pasang data-stable-gutter,
          biar tempat scrollbar selalu disediain dan lebar isinya gak loncat pas scrollbar muncul/ilang */}
      <div className="relative h-full overflow-y-auto mobile:has-data-stable-gutter:[scrollbar-gutter:stable]">
        {children}
      </div>

      {/* garis scan yang nyapu dari atas ke bawah sekali pas app OS kebuka */}
      {variant === 'os' && !reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(transparent,rgba(143,166,255,0.28)_70%,rgba(200,215,255,0.7)_92%,transparent)] mix-blend-screen"
          initial={{ y: '-100%', opacity: 1 }}
          animate={{ y: '110vh', opacity: [1, 1, 0] }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      )}
    </motion.section>
  );
}
