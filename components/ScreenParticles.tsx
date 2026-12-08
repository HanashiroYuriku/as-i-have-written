import type { CSSProperties } from 'react';
import styles from './MonitorFrame.module.css';

// posisi dibikin dari rumus index (bukan Math.random) biar hasilnya sama tiap render
const PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 6 + ((i * 5) % 7),
  duration: 9 + ((i * 7) % 8),
  delay: -((i * 1.3) % 12), // delay negatif biar pas awal kelopak udah nyebar, gak mulai bareng dari atas
  drift: (i % 2 ? 1 : -1) * (8 + ((i * 3) % 10)),
}));

const CRYSTALS = [
  { top: '18%', left: '8%', rot: '-25deg', delay: 0 },
  { top: '64%', left: '14%', rot: '30deg', delay: 1.5 },
  { top: '30%', left: '88%', rot: '15deg', delay: 0.8 },
  { top: '72%', left: '80%', rot: '-40deg', delay: 2.2 },
  { top: '46%', left: '52%', rot: '60deg', delay: 3 },
];

// kelopak + kristal yang melayang di dalam layar monitor (dekorasi doang)
export default function ScreenParticles() {
  return (
    <div className="absolute inset-0 z-3 overflow-hidden pointer-events-none" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          // di HP separuh kelopak disembunyiin biar gak berat
          className={`${styles.petal} ${i % 2 ? 'hidden md:block' : ''}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.6,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}vw`,
          } as CSSProperties}
        />
      ))}
      {CRYSTALS.map((c, i) => (
        <span
          key={i}
          className={styles.crystal}
          style={{ top: c.top, left: c.left, animationDelay: `${c.delay}s`, '--rot': c.rot } as CSSProperties}
        />
      ))}
    </div>
  );
}
