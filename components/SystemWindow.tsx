'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface SystemWindowProps {
  title: string; // dipake buat aria-label, judul yang keliatan ada di breadcrumb MonitorFrame
  onClose: () => void;
  children: React.ReactNode;
}

// app dibuka penuh di dalam layar monitor (bukan modal), kayak di game
export default function SystemWindow({ title, onClose, children }: SystemWindowProps) {
  // Esc = balik ke desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.section
      aria-label={title}
      initial={{ opacity: 0, filter: 'brightness(1.8)' }}
      animate={{ opacity: 1, filter: 'brightness(1)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0 z-40 bg-slate-950 overflow-hidden"
    >
      <div className="relative h-full overflow-y-auto">
        {children}
      </div>
    </motion.section>
  );
}
