'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { loaderSlides, LOADER_SLIDE_MS, type LoaderSlide } from '@/data/loader';
import styles from './Preloader.module.css';

const LAST_INDEX = loaderSlides.length - 1;

// warna noise piksel, ambil dari palet Amphoreus
const NOISE_COLORS = [
  [244, 152, 184], // pink kelopak
  [103, 232, 249], // cyan
  [129, 140, 248], // indigo
  [236, 229, 211], // krem
  [255, 255, 255],
];

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// canvas kecil 96x54 yang digambar ulang tiap frame, terus di-stretch jadi kotak-kotak piksel
function NoiseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    const image = ctx.createImageData(96, 54);
    let frame = 0;

    const draw = () => {
      for (let i = 0; i < image.data.length; i += 4) {
        // kebanyakan piksel pucat, sisanya warna acak biar gak terlalu rame
        const [r, g, b] = Math.random() < 0.55
          ? [233, 233, 239]
          : NOISE_COLORS[(Math.random() * NOISE_COLORS.length) | 0];
        image.data[i] = r;
        image.data[i + 1] = g;
        image.data[i + 2] = b;
        image.data[i + 3] = 255;
      }
      ctx.putImageData(image, 0, 0);
      frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvasRef} width={96} height={54} aria-hidden />;
}

function SlideContent({ slide }: { slide: LoaderSlide }) {
  switch (slide.variant) {
    case 'grid':
      return (
        <div className={styles.gridText} aria-hidden>
          {Array.from({ length: 60 }, (_, i) => <span key={i}>{slide.text}</span>)}
        </div>
      );
    case 'noise':
      return (
        <>
          <NoiseCanvas />
          <div className={styles.noiseLabel}>{slide.text}</div>
        </>
      );
    case 'slice':
      // data-text dipake ::before/::after buat bikin irisan glitch
      return <div className={styles.sliceText} data-text={slide.text}>{slide.text}</div>;
    case 'paper':
      return <div className={styles.paperText}>{slide.text}</div>;
    case 'terminal':
      return (
        <div className={styles.terminalText}>
          {slide.text}<span className={styles.cursor}>_</span>
        </div>
      );
    case 'gradient':
      return <div className={styles.gradientText}>{slide.text}</div>;
    case 'rgb':
      return <div className={styles.rgbText}>{slide.text}</div>;
    case 'crt':
      return (
        <div className={styles.crtScreen}>
          <div className={styles.crtText}>{slide.text}</div>
        </div>
      );
    case 'end': {
      // kata terakhir dikasih warna aksen, mis. "Hello, " + "World!"
      const cut = slide.text.lastIndexOf(' ') + 1;
      return (
        <div className={styles.endText}>
          {slide.text.slice(0, cut)}<span className={styles.accent}>{slide.text.slice(cut)}</span>
        </div>
      );
    }
  }
}

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  // kalo user matiin animasi di OS-nya, langsung lompat ke slide terakhir
  const [index, setIndex] = useState(() => (prefersReducedMotion() ? LAST_INDEX : 0));
  // pas di-skip, slide dibekuin biar gak lanjut ganti-ganti selama animasi fade keluar
  const [isSkipped, setIsSkipped] = useState(false);

  const skip = () => {
    setIsSkipped(true);
    onComplete();
  };

  useEffect(() => {
    if (isSkipped) return;
    const hold = loaderSlides[index].hold ?? 1;
    const timer = setTimeout(() => {
      if (index === LAST_INDEX) onComplete();
      else setIndex(index + 1);
    }, LOADER_SLIDE_MS * hold);
    return () => clearTimeout(timer);
  }, [index, isSkipped, onComplete]);

  const slide = loaderSlides[index];

  return (
    <motion.div
      onClick={skip}
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-50 cursor-pointer overflow-hidden bg-black ${styles.stage}`}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
    >
      {/* potongan keras: slide lama langsung diganti tanpa fade, key bikin animasi CSS-nya mulai ulang */}
      <div key={index} lang={slide.lang} dir={slide.dir} className={`${styles.slide} ${styles[slide.variant]}`}>
        <SlideContent slide={slide} />
      </div>

      <div className={styles.bar} style={{ width: `${(index / LAST_INDEX) * 100}%` }} />

      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-sm bg-black/50 px-3 py-1 text-[10px] md:text-xs text-slate-300 uppercase tracking-[0.2em] animate-pulse">
        [ Click anywhere to bypass ]
      </div>
    </motion.div>
  );
}
