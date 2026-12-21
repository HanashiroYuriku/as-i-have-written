'use client';

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Orbit, PenLine } from 'lucide-react';
import { CrumbContent } from './Breadcrumb';
import ScreenParticles from '@/components/ScreenParticles';
import { RewardButton } from '@/components/MonitorFrame';
import styles from './HubCover.module.css';

// hub sampul buku, layar penuh di luar monitor (ref: screenshot hub di hsr-reference bagian 8, keputusan di ADR 0002).
// langit malam + siluet jauh + lantai air ungu, buku perak berdiri miring di tengah.
// semua bentuk digambar sendiri pake SVG/CSS, cuma komposisi + suasananya yang ngikut referensi

export type HubMode = 'book' | 'os';

// tinggi buku (--bh) ngikut tinggi layar. lebar + tebel buku diitung dari situ di CSS
// layar lebar digedein (52vh -> 60vh) biar kayak referensi yang bukunya ngisi sebagian besar tinggi layar (12f)
const BOOK_SIZE = '[--bh:min(42vh,24rem)] md:[--bh:min(60vh,40rem)] phone-land:[--bh:min(58vh,20rem)]';

// kristal biru nyala di hub (posisi % layar, lebar px, miring derajat). kiri bawah kayak referensi (12f)
const HUB_CRYSTALS = [
  // dur = lama sekali naik-turun (detik), delay negatif biar gak barengan
  { left: '2%', top: '47%', w: 18, rot: -35, dur: 8.5, delay: -2 },
  { left: '5%', top: '70%', w: 26, rot: -62, dur: 10, delay: -6.5 },
  { left: '19%', top: '66%', w: 14, rot: 20, dur: 7.5, delay: -4 },
  { left: '23%', top: '50%', w: 10, rot: -10, dur: 7, delay: -1 },
  { left: '84%', top: '78%', w: 12, rot: 30, dur: 9, delay: -5 },
];

const NAVY = '#0d1747';
const SILVER = '#dfe5f2';
const CX = 150;
const CY = 205;

const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
};
const fmt = (n: number) => n.toFixed(1);

// cincin gerhana: 18 bulatan, bayangannya geser dari kiri ke kanan.
// tengah urutan = gerhana total (ketutup penuh, sisa cincin korona tipis)
const ECLIPSES = Array.from({ length: 18 }, (_, i) => {
  const p = polar(80, i * 20);
  const t = i / 17; // 0..1 keliling
  const shift = (t * 2 - 1) * 16; // -16..16: bayangan lewat dari kiri ke kanan
  return { ...p, shift, total: Math.abs(shift) < 2.5 };
});

// sinar matahari: belah ketupat tipis, panjang-pendek selang-seling
const RAYS = Array.from({ length: 16 }, (_, i) => {
  const deg = i * 22.5;
  const long = i % 2 === 0;
  const tip = polar(long ? 52 : 36, deg);
  const l = polar(15, deg - (long ? 7 : 9));
  const r = polar(15, deg + (long ? 7 : 9));
  const base = polar(10, deg);
  return `${fmt(base.x)},${fmt(base.y)} ${fmt(l.x)},${fmt(l.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(r.x)},${fmt(r.y)}`;
});

// bintang kecil di panel sampul (posisi dari rumus, bukan random, biar sama tiap render)
const COVER_STARS = Array.from({ length: 26 }, (_, i) => ({
  x: 44 + ((i * 53) % 212),
  y: 76 + ((i * 89) % 272),
  r: 0.6 + ((i * 7) % 3) * 0.35,
}));

// bintang di langit background
// (pake sin biar nyebar acak tapi tetep deterministik, rumus kelipatan biasa malah bikin kolom-kolom)
const hash = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};
const SKY_STARS = Array.from({ length: 70 }, (_, i) => ({
  x: hash(i + 1) * 100,
  y: hash(i + 101) * 58,
  r: 0.5 + ((i * 13) % 4) * 0.3,
  o: 0.3 + ((i * 17) % 6) * 0.1,
}));

// siluet background (viewBox 1600x220, bawahnya nempel garis air). digambar tangan, sengaja gak rata
const FAR_RIDGE =
  'M0 220 V142 Q50 120 104 130 T214 110 Q262 98 318 121 T432 112 Q486 131 544 124 L604 148 Q700 138 764 151 L862 144 Q958 128 1042 137 T1182 117 Q1252 103 1322 121 T1462 109 Q1532 98 1600 118 V220Z';
const LEFT_RUINS =
  'M0 220 V160 L28 151 L50 134 L68 138 L94 110 L103 114 L126 86 L139 92 L163 71 L176 80 L194 97 L212 93 L235 118 L260 113 L287 139 L318 135 L349 157 L390 162 L430 183 L468 191 L500 220Z';
// pilar jembatan (x) + tinggi dek di situ (makin ke kanan makin tinggi, kesan perspektif). pilar ke-3 runtuh
const PIERS = [
  { x: 1068, y: 150 },
  { x: 1136, y: 146 },
  { x: 1212, y: 142, broken: true },
  { x: 1282, y: 138 },
  { x: 1364, y: 134 },
  { x: 1446, y: 130 },
];
// dek: ujung kirinya patah gerigi, ada celah di atas pilar yang runtuh
const AQUEDUCT_DECK =
  'M1040 168 L1048 156 L1056 160 L1062 148 L1136 144 L1180 141 L1186 152 L1192 146 L1198 156 L1204 158 L1204 168 L1180 168 L1180 160 L1062 164 Z ' +
  'M1226 150 L1232 142 L1240 146 L1246 139 L1446 128 L1478 127 L1478 140 L1446 142 L1246 152 Z';
// tiap bentang: pilar (agak lancip ke bawah) + lengkungan di antaranya
const AQUEDUCT_SPANS = PIERS.flatMap((p, i) => {
  const pier = p.broken
    ? `M${p.x - 9} 220 L${p.x - 7} 186 L${p.x - 2} 180 L${p.x + 3} 188 L${p.x + 7} 183 L${p.x + 9} 220 Z`
    : `M${p.x - 10} 220 L${p.x - 7} ${p.y + 12} L${p.x + 7} ${p.y + 12} L${p.x + 10} 220 Z`;
  const next = PIERS[i + 1];
  if (!next || p.broken || next.broken) return [pier];
  // spandrel: bidang di antara dek sama lengkungan (atas rata ke dek, bawah melengkung)
  const yb = Math.max(p.y, next.y) + 40;
  const ctrl = 2 * (Math.min(p.y, next.y) + 16) - yb;
  return [pier, `M${p.x} ${p.y + 10} L${next.x} ${next.y + 10} L${next.x} ${yb} Q${(p.x + next.x) / 2} ${ctrl} ${p.x} ${yb} Z`];
});
// menara reruntuhan di ujung kanan, puncaknya gerigi
const TOWER = 'M1480 220 L1482 74 L1489 66 L1495 70 L1501 50 L1509 58 L1516 42 L1524 60 L1531 64 L1534 220 Z M1474 92 H1540 V99 H1474 Z';

// serpihan kelopak sakura pink menyala di belakang buku (ref: kelopak lepas, bukan bunga utuh).
// kelopaknya ngumpul di "arus" (garis miring): kiri ngalir sekitar cakrawala, kanan naik ke kanan atas,
// plus beberapa nyebar jarang. koordinat di viewBox 1600x500 yang bawahnya nempel garis air
const PETAL_STREAMS = [
  { x1: 120, y1: 470, x2: 700, y2: 400, width: 70, count: 30 },
  { x1: 920, y1: 330, x2: 1560, y2: 150, width: 90, count: 34 },
  { x1: 60, y1: 120, x2: 1560, y2: 40, width: 200, count: 14 },
];
const PETALS = PETAL_STREAMS.flatMap((st, si) =>
  Array.from({ length: st.count }, (_, i) => {
    const n = si * 100 + i;
    const t = hash(n + 7);
    return {
      x: st.x1 + (st.x2 - st.x1) * t + (hash(n + 61) - 0.5) * 40,
      y: st.y1 + (st.y2 - st.y1) * t + (hash(n + 53) - 0.5) * st.width,
      s: 6 + hash(n + 91) * 9,
      rot: hash(n + 13) * 360,
      o: 0.5 + hash(n + 29) * 0.5,
    };
  }),
);
// versi hub: satu garis kelopak nyerong dari kiri bawah ke kanan atas, ngalir searah garisnya.
// digambar rata dulu di bidang 1600x200 (garisnya di tengah), nanti bidangnya yang dimiringin.
// dua lapis di garis yang sama: deket (gede, cepet) + jauh (kecil, agak nyebar, lebih pelan), biar ada kedalaman
const PETAL_LANES = [
  { count: 34, width: 110, size: 5, dur: 85 },
  { count: 38, width: 70, size: 8, dur: 60 },
].map((lane, li) => ({
  ...lane,
  petals: Array.from({ length: lane.count }, (_, i) => {
    const n = 500 + li * 100 + i;
    return {
      x: ((i + hash(n + 7)) / lane.count) * 1600,
      // dua angka acak dijumlah = kebanyakan ngumpul di tengah garis, makin ke pinggir makin jarang
      y: 100 + (hash(n + 53) + hash(n + 61) - 1) * lane.width,
      s: lane.size + hash(n + 91) * 6,
      rot: hash(n + 13) * 360,
      o: 0.5 + hash(n + 29) * 0.5,
    };
  }),
}));
// satu kelopak sakura (ujungnya belah dikit), pangkalnya di (0,0), panjangnya 1 satuan ke atas
const PETAL_PATH = 'M0 0 C-0.5 -0.3 -0.45 -0.85 -0.12 -1 L0 -0.86 L0.12 -1 C0.45 -0.85 0.5 -0.3 0 0Z';

// bintang 4 sudut (dipake di medali + atas panel)
const sparkle = (x: number, y: number, s: number) =>
  `M${x} ${y - s} L${x + s * 0.22} ${y - s * 0.22} L${x + s} ${y} L${x + s * 0.22} ${y + s * 0.22} L${x} ${y + s} L${x - s * 0.22} ${y + s * 0.22} L${x - s} ${y} L${x - s * 0.22} ${y - s * 0.22}Z`;

// muka depan sampul
function CoverArt() {
  return (
    <svg viewBox="0 0 300 420" className="w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="hub-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6f8fc" />
          <stop offset="0.4" stopColor="#c9d0e2" />
          <stop offset="0.7" stopColor="#e9edf6" />
          <stop offset="1" stopColor="#9aa4c2" />
        </linearGradient>
        <linearGradient id="hub-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1442" />
          <stop offset="0.5" stopColor="#1b2d78" />
          <stop offset="1" stopColor="#0a1238" />
        </linearGradient>
        <linearGradient id="hub-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeec6" />
          <stop offset="0.5" stopColor="#d9b46a" />
          <stop offset="1" stopColor="#a77f3a" />
        </linearGradient>
        <radialGradient id="hub-sunglow">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.3" stopColor="#cfe0ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#7d9cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hub-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.2" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hub-panel">
          <rect x="34" y="66" width="232" height="294" rx="6" />
        </clipPath>
      </defs>

      {/* sampul perak */}
      <rect x="0" y="0" width="300" height="420" rx="6" fill="url(#hub-silver)" />
      <rect x="6" y="6" width="288" height="408" rx="4" fill="none" stroke="#8e98b8" strokeOpacity="0.6" />

      {/* pita atas: deretan lengkungan kecil kayak serambi berpilar */}
      <rect x="22" y="14" width="256" height="40" rx="3" fill="#2a3670" fillOpacity="0.15" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 30 + i * 27.5;
        return <path key={i} d={`M${x} 50 V28 a9 9 0 0 1 18 0 V50 Z`} fill={NAVY} fillOpacity="0.55" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.8" />;
      })}
      <line x1="22" y1="58" x2="278" y2="58" stroke="#8e98b8" strokeWidth="1.2" />

      {/* panel tengah biru malam */}
      <rect x="34" y="66" width="232" height="294" rx="6" fill="url(#hub-night)" />
      <g clipPath="url(#hub-panel)">
        {COVER_STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#dfe7ff" fillOpacity="0.7" />
        ))}
        {/* garis pilar tipis di sisi panel */}
        {[48, 252].map((x) => (
          <g key={x} stroke={SILVER} strokeOpacity="0.35" strokeWidth="0.8">
            <line x1={x} y1="80" x2={x} y2="346" />
            <line x1={x + (x < 150 ? 6 : -6)} y1="96" x2={x + (x < 150 ? 6 : -6)} y2="330" />
          </g>
        ))}
      </g>
      <rect x="34" y="66" width="232" height="294" rx="6" fill="none" stroke={SILVER} strokeWidth="2" />
      <rect x="40" y="72" width="220" height="282" rx="4" fill="none" stroke={SILVER} strokeOpacity="0.45" strokeWidth="0.8" />

      {/* bintang kecil di atas lambang */}
      <path d={sparkle(CX, 92, 9)} fill="#f4f8ff" />

      {/* lambang: cincin gerhana + matahari bintang */}
      <circle cx={CX} cy={CY} r="96" fill="none" stroke={SILVER} strokeOpacity="0.75" strokeWidth="1.4" />
      <circle cx={CX} cy={CY} r="64" fill="none" stroke={SILVER} strokeOpacity="0.6" strokeWidth="1" />
      {ECLIPSES.map((e, i) => (
        <g key={i}>
          <circle cx={fmt(e.x)} cy={fmt(e.y)} r="8.5" fill="#e8eeff" />
          {/* bayangan bulan, warnanya sama kayak panel biar keliatan kepotong */}
          <circle cx={fmt(e.x + e.shift)} cy={fmt(e.y)} r="8.5" fill="#13205c" />
          {e.total && <circle cx={fmt(e.x)} cy={fmt(e.y)} r="9.6" fill="none" stroke="#e8eeff" strokeOpacity="0.85" strokeWidth="0.9" />}
        </g>
      ))}
      <circle cx={CX} cy={CY} r="58" fill="url(#hub-sunglow)" opacity="0.55" />
      <g fill="#f4f8ff">
        {RAYS.map((pts, i) => (
          <polygon key={i} points={pts} />
        ))}
      </g>
      <circle cx={CX} cy={CY} r="13" fill="#ffffff" />
      <circle cx={CX} cy={CY} r="17" fill="none" stroke="#ffffff" strokeOpacity="0.6" />

      {/* ornamen bawah: setengah matahari + deretan bulatan */}
      <g stroke={SILVER} strokeOpacity="0.8" fill="none" strokeWidth="1.2">
        <path d="M118 342 a32 32 0 0 1 64 0" />
        {Array.from({ length: 7 }, (_, i) => {
          const a = ((-90 + (i - 3) * 22) * Math.PI) / 180;
          return <line key={i} x1={fmt(150 + 36 * Math.cos(a))} y1={fmt(342 + 36 * Math.sin(a))} x2={fmt(150 + 46 * Math.cos(a))} y2={fmt(342 + 46 * Math.sin(a))} />;
        })}
      </g>
      {[96, 123, 150, 177, 204].map((x) => (
        <circle key={x} cx={x} cy="388" r="7" fill={NAVY} fillOpacity="0.5" stroke="#8e98b8" strokeWidth="1" />
      ))}

      {/* tutup sudut emas kanan atas + kanan bawah, medali bintang + bulan sabit */}
      <path d="M232 0 H294 a6 6 0 0 1 6 6 V68 L284 60 V16 H240 Z" fill="url(#hub-gold)" stroke="#8a6a2e" strokeWidth="0.8" />
      <circle cx="270" cy="30" r="14" fill="url(#hub-gold)" stroke="#8a6a2e" />
      <path d={sparkle(270, 30, 9)} fill="#fff8e1" />
      <path d="M232 420 H294 a6 6 0 0 0 6 -6 V352 L284 360 V404 H240 Z" fill="url(#hub-gold)" stroke="#8a6a2e" strokeWidth="0.8" />
      <circle cx="270" cy="390" r="14" fill="url(#hub-gold)" stroke="#8a6a2e" />
      <path d="M275 381 a10 10 0 1 0 0 18 a7.5 7.5 0 1 1 0 -18 Z" fill="#fff8e1" />

      {/* kilau logam */}
      <rect x="0" y="0" width="300" height="420" rx="6" fill="url(#hub-sheen)" />
    </svg>
  );
}

// buku 3D: kotak 6 muka (depan = SVG sampul, sisanya div), miringnya diatur CSS + posisi kursor.
// open = sampulnya kebuka (animasi masuk mode buku, 11c)
function Book3D({ open = false }: { open?: boolean }) {
  return (
    <div className={styles.scene}>
      <div className={`${styles.body} ${open ? styles.open : ''}`}>
        <div className={`${styles.face} ${styles.back}`} />
        <div className={`${styles.face} ${styles.spine}`} />
        <div className={`${styles.face} ${styles.pagesRight}`} />
        <div className={`${styles.face} ${styles.pagesTop}`} />
        <div className={`${styles.face} ${styles.pagesBottom}`} />
        <div className={`${styles.face} ${styles.firstPage}`} />
        <div className={`${styles.face} ${styles.front}`}>
          <div className={styles.coverOut}>
            <CoverArt />
          </div>
          <div className={styles.coverIn} />
        </div>
      </div>
    </div>
  );
}

// pantulan buku di air: miringnya sama persis kayak buku asli (kelas scene + body yang sama, ikut ngelirik kursor juga),
// terus sampulnya dicerminin di pinggir bawah buku. jadi selalu nempel, gak ada celah / geser
function BookReflection() {
  return (
    <div className={styles.scene}>
      <div className={styles.body}>
        <div className={`${styles.face} ${styles.reflection}`}>
          <CoverArt />
        </div>
      </div>
    </div>
  );
}

// sekumpulan kelopak + glow pink-ungunya (feGaussianBlur dobel, warnanya dikuatin lewat drop-shadow)
function Petals({ petals }: { petals: typeof PETALS }) {
  return (
    <g filter="url(#hub-bloom)" className="drop-shadow-[0_0_6px_rgba(255,110,200,0.9)]">
      {petals.map((p, i) => (
        <path
          key={i}
          d={PETAL_PATH}
          transform={`translate(${fmt(p.x)} ${fmt(p.y)}) rotate(${fmt(p.rot)}) scale(${fmt(p.s)} ${fmt(p.s * 1.5)})`}
          fill="url(#hub-petal)"
          opacity={fmt(p.o)}
        />
      ))}
    </g>
  );
}

// background: langit, siluet jauh, lantai air. garis cakrawala di --horizon (dipasang sama yang make).
// dipake juga di mode buku
// drift = kelopaknya satu garis yang ngalir (hub aja). di mode buku + meja diem, biar gak ganggu yang lagi baca
export function Backdrop({ drift = false }: { drift?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* langit */}
      <div className="absolute inset-0 bg-[linear-gradient(#070a26_0%,#141a52_28%,#3a2f86_52%,#6a4cb0_var(--horizon),#2b2068_calc(var(--horizon)+0.1%),#120c34_100%)]" />
      <svg className="absolute inset-x-0 top-0 w-full h-(--horizon)" preserveAspectRatio="none" viewBox="0 0 100 58">
        {SKY_STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.12} fill="#fff" fillOpacity={s.o} />
        ))}
      </svg>
      {/* cahaya ungu-pink di cakrawala */}
      <div className="absolute left-[8%] top-[calc(var(--horizon)-22%)] w-[30vw] h-[30vh] rounded-full bg-[#7d5cff]/25 blur-3xl" />
      <div className="absolute right-[6%] top-[calc(var(--horizon)-26%)] w-[34vw] h-[32vh] rounded-full bg-[#ff7ad9]/20 blur-3xl" />

      {/* siluet jauh, dua lapis biar ada kedalaman. semuanya sengaja gak rata/gak simetris biar gak kaku */}
      <svg className="absolute inset-x-0 bottom-[calc(100%-var(--horizon))] w-full h-[24vh]" viewBox="0 0 1600 220" preserveAspectRatio="xMidYMax slice">
        {/* lapis jauh: punggung gunung samar, agak blur */}
        <path d={FAR_RIDGE} fill="#3b2c80" fillOpacity="0.55" style={{ filter: 'blur(1.5px)' }} />
        <g fill="#1c154c" fillOpacity="0.92">
          {/* kiri: tebing berbatu + reruntuhan miring + pilar patah */}
          <path d={LEFT_RUINS} />
          <path d="M214 220 V126 L219 121 L223 127 L228 119 V220 Z" />
          <path d="M246 220 V140 L250 134 L256 142 V220 Z" />
          {/* kanan: jembatan air yang udah runtuh sebagian */}
          <path d={AQUEDUCT_DECK} />
          {AQUEDUCT_SPANS.map((d, i) => (
            <path key={i} d={d} />
          ))}
          <path d={TOWER} />
          <path d="M1015 220 L1022 196 L1040 190 L1052 204 L1068 200 L1080 220 Z" />
        </g>
      </svg>
      {/* kabut tipis di garis cakrawala biar siluetnya nyatu sama air */}
      <div className="absolute inset-x-0 bottom-[calc(100%-var(--horizon))] h-[7vh] bg-linear-to-t from-[#6a4cb0]/55 to-transparent" />

      {/* serpihan kelopak sakura pink menyala di belakang buku */}
      <div className="absolute left-[18%] right-[18%] top-[calc(var(--horizon)-30%)] h-[30%] rounded-full bg-[#ff5fb0]/15 blur-3xl" />
      <svg className="absolute inset-x-0 bottom-[calc(100%-var(--horizon))] w-full h-[42vh]" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="hub-petal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#ffd3ec" />
            <stop offset="1" stopColor="#ff7cc4" />
          </linearGradient>
          <filter id="hub-bloom" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {!drift && <Petals petals={PETALS} />}
      </svg>
      {/* garis kelopak yang ngalir: titik tengah garisnya di sini, terus dimiringin. --pl = panjang satu bidang (dilebihin dikit
          dari layar soalnya miring). tiap lapis digambar dua kali sebelahan, digeser pas satu bidang, jadi muternya gak putus.
          yang digeser lapisan jadinya (glow-nya udah kegambar), bukan kelopaknya satu-satu, biar enteng */}
      {drift && (
        <div className="absolute left-1/2 top-[calc(var(--horizon)-var(--pl)*0.11)] -rotate-[11.5deg] [--pl:max(107vw,144vh)]">
          {PETAL_LANES.map((lane) => (
            <div
              key={lane.dur}
              className={`absolute flex left-[calc(var(--pl)*-1.5)] top-[calc(var(--pl)*-0.0625)] ${styles.drift}`}
              style={{ animationDuration: `${lane.dur}s` }}
            >
              {[0, 1].map((copy) => (
                <svg key={copy} className="shrink-0 w-(--pl) h-auto overflow-visible" viewBox="0 0 1600 200">
                  <Petals petals={lane.petals} />
                </svg>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* lantai air: kilau garis horizontal + pantulan cahaya */}
      <div className="absolute inset-x-0 top-(--horizon) bottom-0 bg-[radial-gradient(ellipse_45%_30%_at_50%_0%,rgba(190,150,255,0.35),transparent_70%)]" />
      <div className="absolute inset-x-0 top-(--horizon) h-px bg-linear-to-r from-transparent via-[#e5d9ff]/80 to-transparent" />
      {[8, 18, 32].map((t, i) => (
        <div
          key={t}
          className={`absolute h-px bg-linear-to-r from-transparent via-[#cdb8ff]/40 to-transparent ${styles.ripple}`}
          style={{ top: `calc(var(--horizon) + ${t}%)`, left: `${10 + i * 8}%`, right: `${10 + i * 8}%`, animationDelay: `${-i * 2.3}s` }}
        />
      ))}
    </div>
  );
}

interface HubCoverProps {
  onSelect: (mode: HubMode) => void;
  onReward: () => void;
}

const ENTRIES: { mode: HubMode; name: string; hint: string; icon: typeof BookOpen; ready: boolean }[] = [
  { mode: 'book', name: "As I've Written", hint: '// read it as a book', icon: BookOpen, ready: true },
  { mode: 'os', name: "The Author's Desk", hint: '// explore every file', icon: Orbit, ready: true },
];

// berapa lama animasi keluar hub jalan sebelum layar tujuan dipasang (11c).
// buku: sampul keburu kebuka dulu, sisanya nyambung sama fade keluar hub di page.tsx
const LEAVE_DELAY: Record<HubMode, number> = { book: 560, os: 240 };

export default function HubCover({ onSelect, onReward }: HubCoverProps) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  // mode tujuan selama animasi keluar jalan (null = hub lagi diem)
  const [leaving, setLeaving] = useState<HubMode | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // zoom buku pas dibuka: maksimal 1.15, tapi bentangan dua halamannya harus muat di layar (HP portrait sempit)
  const bookRef = useRef<HTMLButtonElement>(null);
  const [openScale, setOpenScale] = useState(1.15);
  useEffect(() => () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  }, []);

  // pilih mode: mainin animasi keluar dulu, baru pindah layar. reduced motion = langsung pindah
  const go = (mode: HubMode) => {
    if (leaving) return;
    if (reduceMotion) {
      onSelect(mode);
      return;
    }
    const bookWidth = bookRef.current?.getBoundingClientRect().width;
    if (mode === 'book' && bookWidth) setOpenScale(Math.min(1.15, (window.innerWidth * 0.94) / (bookWidth * 2)));
    setLeaving(mode);
    leaveTimer.current = setTimeout(() => onSelect(mode), LEAVE_DELAY[mode]);
  };
  // elemen pinggir (menu, status, Author's Reward) ilang duluan, apa pun tujuannya
  const fadeAside = leaving ? 'opacity-0 transition-opacity duration-300' : 'transition-opacity duration-300';

  // buku ngelirik dikit ke arah kursor: posisi kursor (-1..1) ditaro di CSS var, rotasinya diitung di CSS.
  // lewat CSS var (bukan state) biar gak render ulang tiap gerak. cuma mouse; sentuhan + reduced motion = diem
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !rootRef.current) return;
    const r = rootRef.current.getBoundingClientRect();
    rootRef.current.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    rootRef.current.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onPointerLeave = () => {
    rootRef.current?.style.setProperty('--mx', '0');
    rootRef.current?.style.setProperty('--my', '0');
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`${BOOK_SIZE} [--horizon:58%] md:[--horizon:64%] phone-land:[--horizon:64%] relative w-full h-full overflow-hidden text-white select-none ${leaving ? 'pointer-events-none' : ''}`}
    >
      <Backdrop drift />
      {/* hiasan khusus hub (Backdrop dipake juga mode buku + meja), layar lebar aja (12f):
          lingkaran orbit tipis gede di langit ngelilingin buku + kristal biru nyala di kiri bawah (ref) */}
      <div className="hidden md:block absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute left-1/2 top-[calc(var(--horizon)-var(--bh)*0.3)] -translate-x-1/2 -translate-y-1/2 size-[min(118vh,92vw)] rounded-full border border-[#c9d4ff]/14" />
        <div className="absolute left-1/2 top-[calc(var(--horizon)-var(--bh)*0.3)] -translate-x-1/2 -translate-y-1/2 size-[min(96vh,76vw)] rounded-full border border-dashed border-[#c9d4ff]/8" />
        {HUB_CRYSTALS.map((c, i) => (
          <svg
            key={i}
            viewBox="0 0 10 30"
            className={`absolute drop-shadow-[0_0_8px_rgba(110,190,255,0.95)] ${styles.hubCrystal}`}
            style={{ left: c.left, top: c.top, width: c.w, rotate: `${c.rot}deg`, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
          >
            <path d="M5 0 9 11 5 30 1 11Z" fill="url(#hub-crystal)" />
            <path d="M5 0 5 30 1 11Z" fill="#ffffff" fillOpacity="0.35" />
          </svg>
        ))}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="hub-crystal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e6f7ff" />
              <stop offset="0.5" stopColor="#7fc8ff" />
              <stop offset="1" stopColor="#3a6dff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <ScreenParticles />

      {/* --- KIRI ATAS: logo (di hub cuma nama buku, kayak referensi) --- */}
      {/* jarak aman poni + HP miring bar-nya dirampingin, samain sama mode buku + meja (12f) */}
      <header className={`absolute top-0 inset-x-0 z-20 h-[calc(3.5rem+env(safe-area-inset-top))] phone-land:h-[calc(2.75rem+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:px-8 flex items-center gap-3 ${fadeAside}`}>
        <CrumbContent />
      </header>

      {/* --- ISI: buku selalu berdiri di garis air (--horizon). layar lebar + HP landscape: pilihan mode kiri atas,
             status kanan bawah (posisinya ngikut referensi). HP portrait: dua-duanya di bawah garis air --- */}
      <div className="relative z-10 h-full">
        {/* buku + pantulan. wadah luarnya yang ditengahin (bukan motion.div), soalnya transform dipake animasi masuk */}
        {/* layar lebar: buku turun nyelup ke air (alasnya di bawah cakrawala) kayak referensi, biar muat walau digedein (12f) */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%-var(--horizon)-2%)] md:bottom-[calc(100%-var(--horizon)-12%)]">
          {/* masuk: naik dikit + muncul. keluar ke buku: maju (gede) sambil sampulnya kebuka; keluar ke meja: mundur + pudar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={
              leaving === 'book'
                ? { opacity: 1, y: 0, scale: openScale, transition: { duration: 0.6, ease: [0.45, 0, 0.2, 1] } }
                : leaving === 'os'
                  ? { opacity: 0, y: 10, scale: 0.96, transition: { duration: 0.3, ease: 'easeIn' } }
                  : { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: 'easeOut' } }
            }
            className="relative flex flex-col items-center"
          >
            {/* pantulan: numpuk pas di posisi buku, digambar duluan biar sambungannya ketutup buku */}
            <div className={`absolute inset-0 pointer-events-none ${fadeAside}`} aria-hidden>
              <BookReflection />
            </div>
            {/* glow-nya di wadah luar: filter di elemen 3D-nya sendiri bikin bukunya jadi gepeng */}
            {/* bukunya bisa diklik = buka mode buku (sama kayak entri "As I've Written") */}
            <button
              ref={bookRef}
              type="button"
              onClick={() => go('book')}
              aria-label="Open the book"
              className="relative block cursor-pointer rounded drop-shadow-[0_0_34px_rgba(170,190,255,0.5)] transition-[filter] hover:drop-shadow-[0_0_44px_rgba(190,205,255,0.75)] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8fa6ff]"
            >
              <Book3D open={leaving === 'book'} />
            </button>
          </motion.div>
        </div>

        {/* pilih mode */}
        <motion.nav
          aria-label="Choose how to read"
          initial={{ opacity: 0, x: -12 }}
          animate={
            leaving
              ? { opacity: 0, x: -12, transition: { duration: 0.25, ease: 'easeIn' } }
              : { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.25, ease: 'easeOut' } }
          }
          className="absolute left-[12%] top-[calc(var(--horizon)+4%)] flex flex-col gap-3 md:left-[13%] md:top-[28%] md:gap-6 phone-land:left-[7%] phone-land:top-[26%]"
        >
          {ENTRIES.map(({ mode, name, hint, icon: Icon, ready }) => (
            <button
              key={mode}
              type="button"
              onClick={() => ready && go(mode)}
              disabled={!ready}
              className="group flex items-center gap-3 min-h-11 text-left focus-visible:outline-none disabled:cursor-default"
            >
              <span
                className={`shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-full border-2 flex items-center justify-center bg-[#141a4a]/80 transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-[#8fa6ff] ${
                  ready ? 'border-white/85 text-white group-hover:shadow-[0_0_18px_rgba(200,215,255,0.7)]' : 'border-white/30 text-white/40'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={1.6} />
              </span>
              <span className="min-w-0">
                <span className={`block font-serif text-lg md:text-2xl font-semibold leading-tight drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] ${ready ? 'text-white' : 'text-white/45'}`}>
                  {name}
                </span>
                <span className={`block font-mono text-[10px] md:text-xs ${ready ? 'text-[#c9d4ff]/85' : 'text-white/35'}`}>
                  {ready ? hint : `${hint} · coming soon`}
                </span>
              </span>
            </button>
          ))}
        </motion.nav>

        {/* status cerita (ganti "sudah tamat" di referensi: kariernya masih jalan) */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={
            leaving
              ? { opacity: 0, x: 12, transition: { duration: 0.25, ease: 'easeIn' } }
              : { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.4, ease: 'easeOut' } }
          }
          className="absolute right-[10%] top-[calc(var(--horizon)+22%)] flex items-center gap-3 md:right-[12%] md:top-[60%] phone-land:right-[6%] phone-land:top-[58%]"
        >
          <span className="text-right">
            <span className="block font-serif text-base md:text-xl font-semibold leading-tight drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              This story is still
              <br />
              being written…
            </span>
            <span className="block mt-1 h-px w-40 md:w-56 ml-auto bg-linear-to-l from-white/70 to-transparent" />
          </span>
          <span className="shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full border-2 border-white/85 bg-[#141a4a]/80 flex items-center justify-center shadow-[0_0_16px_rgba(170,190,255,0.5)]">
            <PenLine className="w-5 h-5" strokeWidth={1.6} />
          </span>
        </motion.div>
      </div>

      {/* --- KIRI BAWAH: Author's Reward + UID, sama kayak di monitor --- */}
      {/* di HP dikecilin biar gak nabrak status */}
      <div className={fadeAside}>
        {/* jarak aman home bar + pinggir HP miring (12f) */}
        <RewardButton onClick={onReward} className="flex absolute z-20 left-[max(1rem,env(safe-area-inset-left))] bottom-[calc(1.5rem+env(safe-area-inset-bottom))] scale-75 origin-bottom-left md:scale-100 md:left-8 md:bottom-8" />
        <p className="absolute z-20 left-[max(1rem,env(safe-area-inset-left))] bottom-[calc(0.25rem+env(safe-area-inset-bottom))] font-mono text-[10px] tracking-wide text-slate-400">UID: HanashiroYuriku</p>
      </div>
    </div>
  );
}
