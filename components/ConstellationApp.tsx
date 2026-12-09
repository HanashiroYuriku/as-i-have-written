'use client';

import { mainStars, minorStars } from '@/data/constellation';
import { projects } from '@/data/projects';
import styles from './ConstellationApp.module.css';

// Constellation.exe: peta skill gaya konstelasi (ref: Flame-Chaser di hsr-reference bagian 8).
// semua bentuk digambar sendiri pake SVG. koordinat pake viewBox -500..500, titik (0,0) = pusat peta.

const GOLD = '#e4c58d';
const GOLD_DIM = '#c2a878';
const BLUE = '#8fa6ff';

// jari-jari cincin
const R_INNER = 125; // cincin putus-putus di sekitar medali
const R_MID = 245; // cincin tengah, tempat bintang kecil
const R_NODES = 360; // cincin node utama
const R_TICKS = 458; // cincin bergerigi paling luar

// posisi di cincin. sudut 0 = jam 12, muter searah jarum jam
const polar = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: r * Math.cos(rad), y: r * Math.sin(rad) };
};

// semua node ukurannya sama (kayak potret di referensi). jumlah project-nya ada di tooltip + panel
const NODE_R = 36;

// bintang 4 sudut, dipake buat bintang kecil
const sparkle = (size: number) =>
  `M0 ${-size} L${size * 0.22} ${-size * 0.22} L${size} 0 L${size * 0.22} ${size * 0.22} L0 ${size} L${-size * 0.22} ${size * 0.22} L${-size} 0 L${-size * 0.22} ${-size * 0.22} Z`;

const CHECKPOINT_T = [0.45, 0.75];

const stars = mainStars.map((star, i) => {
  const angle = (360 / mainStars.length) * i;
  const pos = polar(R_NODES, angle);
  // garis emas dari pusat melengkung ke node: titik kontrolnya digeser 28 derajat biar kayak lengan spiral
  const ctrl = polar(R_NODES * 0.55, angle - 28);
  // checkpoint (manik emas) di sepanjang garis: titik di kurva bezier pas t tertentu.
  // t kecil ketutup medali, jadi mulai dari 0.45 (~jari-jari 170) sama 0.75 (~jari-jari 275)
  const checkpoints = CHECKPOINT_T.map((t) => ({
    x: 2 * (1 - t) * t * ctrl.x + t * t * pos.x,
    y: 2 * (1 - t) * t * ctrl.y + t * t * pos.y,
  }));
  return { ...star, ...pos, r: NODE_R, checkpoints, path: `M0 0 Q${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${pos.x.toFixed(1)} ${pos.y.toFixed(1)}` };
});

// angka 8 tegak (lemniskat) di latar, medali buku pas di titik silangnya.
// digambar dari rumus lemniskat Bernoulli versi tegak, ujung atas/bawahnya di jari-jari LEMNI_A.
const LEMNI_A = 430;

// satu helai pita: kurva angka 8 yang ketebalannya berubah (tipis di ujung, tebel deket silangan).
// sx = lebar lengkungan, sy = tinggi, tilt = miring (derajat), biar 3 helai gak numpuk persis dan keliatan njalin
const ribbon = (sx: number, sy: number, tilt: number, wMin: number, wMax: number) => {
  const N = 240;
  const rad = (tilt * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const pts = Array.from({ length: N }, (_, i) => {
    const t = (2 * Math.PI * i) / N;
    const d = 1 + Math.sin(t) ** 2;
    const X = (sx * LEMNI_A * Math.sin(t) * Math.cos(t)) / d;
    const Y = (sy * LEMNI_A * Math.cos(t)) / d;
    // makin deket pusat (Y kecil) makin tebel
    const near = 1 - Math.min(1, Math.abs(Y) / (LEMNI_A * sy));
    return { x: X * cos - Y * sin, y: X * sin + Y * cos, w: wMin + (wMax - wMin) * near ** 2 };
  });
  // geser tiap titik ke kiri/kanan arah jalannya kurva -> dua garis tepi pita
  const left: string[] = [];
  const right: string[] = [];
  pts.forEach((p, i) => {
    const prev = pts[(i - 1 + N) % N];
    const next = pts[(i + 1) % N];
    const len = Math.hypot(next.x - prev.x, next.y - prev.y) || 1;
    const nx = -(next.y - prev.y) / len;
    const ny = (next.x - prev.x) / len;
    left.push(`${(p.x + (nx * p.w) / 2).toFixed(1)} ${(p.y + (ny * p.w) / 2).toFixed(1)}`);
    right.push(`${(p.x - (nx * p.w) / 2).toFixed(1)} ${(p.y - (ny * p.w) / 2).toFixed(1)}`);
  });
  return {
    // pita = daerah di antara dua garis tepi (diisi pake fill-rule evenodd)
    fill: `M${left.join(' L')} Z M${right.join(' L')} Z`,
    // garis tengahnya, dipake buat cahaya tipis di sekitar pita
    line: `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')} Z`,
  };
};

// 4 helai: 2 emas + 1 biru periwinkle (warna aksen peta) + 1 pink. kalo gak cocok, opsi berikutnya pelangi
const infinityRibbons = [
  // bedanya sengaja dikit banget biar 3 helai nempel kayak satu ikatan pita, cuma sesekali saling silang
  { ...ribbon(1.35, 1, 0, 1, 9), color: GOLD, opacity: 0.32 },
  { ...ribbon(1.42, 0.99, 1.2, 0.8, 6), color: '#f3dcae', opacity: 0.22 },
  { ...ribbon(1.28, 1.01, -1.2, 0.8, 7), color: BLUE, opacity: 0.3 },
  // helai pink (permintaan pemilik), nyelip di antara emas sama biru
  { ...ribbon(1.31, 1.005, -0.5, 0.8, 6.5), color: '#f4a7c8', opacity: 0.3 },
];

// bintang kecil disebar di antara node utama, selang-seling dua jarak biar gak kaku
const dust = minorStars.map((star, i) => {
  const angle = (360 / minorStars.length) * i + 9;
  const pos = polar(i % 2 ? R_MID + 30 : R_MID - 20, angle);
  return {
    ...star,
    ...pos,
    delay: `${((i * 0.73) % 4).toFixed(2)}s`,
    // melayang: durasi 9-15 detik, start di titik lintasan yang beda + arah selang-seling biar gak serempak
    driftDuration: `${(9 + ((i * 1.7) % 6)).toFixed(1)}s`,
    driftDelay: `-${((i * 2.3) % 9).toFixed(1)}s`,
    driftDirection: i % 2 ? 'reverse' : 'normal',
  } as const;
});

export default function ConstellationApp() {
  return (
    <div className="relative h-full flex flex-col overflow-hidden font-mono text-white bg-[radial-gradient(ellipse_at_center,#1d2a6b_0%,#0d1336_62%,#080b22_100%)]">
      <header className="relative z-1 px-4 pt-4 md:px-6 md:pt-5">
        <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/90">Skill Constellation</p>
        <p className="mt-1 text-[10px] md:text-xs text-[#8fa6ff]/80">
          {`// ${mainStars.length} stars from ${projects.length} projects · tech used in 2+ projects`}
        </p>
      </header>

      <div className="flex-1 min-h-0 flex items-center justify-center p-2 md:p-4">
        <svg
          viewBox="-500 -500 1000 1000"
          // ngisi sisa ruang (lebar + tinggi). gambarnya tetep bulet karena preserveAspectRatio default = meet,
          // jadi di layar pendek (HP landscape) petanya ngecil, gak bikin window di-scroll
          className="w-full h-full"
          role="img"
          aria-label={`Skill constellation: ${mainStars.map((s) => `${s.name} (${s.projectIds.length} projects)`).join(', ')}`}
        >
          <defs>
            <radialGradient id="cst-glow">
              <stop offset="0" stopColor="#4a63d8" stopOpacity="0.45" />
              <stop offset="0.6" stopColor="#2a3a9a" stopOpacity="0.15" />
              <stop offset="1" stopColor="#2a3a9a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cst-node" cx="0.4" cy="0.35">
              <stop offset="0" stopColor="#3b4f9e" />
              <stop offset="1" stopColor="#141c4a" />
            </radialGradient>
            <radialGradient id="cst-core">
              <stop offset="0" stopColor="#fff6e0" stopOpacity="0.55" />
              <stop offset="0.45" stopColor={GOLD} stopOpacity="0.18" />
              <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* cahaya biru di belakang + cincin berlapis */}
          <circle r="480" fill="url(#cst-glow)" />
          <g fill="none" stroke={BLUE}>
            <circle r={R_INNER} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 8" />
            <circle r={R_MID} strokeOpacity="0.25" strokeWidth="1" />
            <circle r={R_NODES} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle r={R_NODES + 12} strokeOpacity="0.15" strokeWidth="1" />
          </g>

          {/* cincin bergerigi paling luar, muter pelan */}
          <g className={styles.orbit} stroke={BLUE} strokeOpacity="0.35">
            <circle r={R_TICKS} fill="none" strokeWidth="1" />
            {Array.from({ length: 72 }, (_, i) => {
              const long = i % 6 === 0;
              const a = polar(R_TICKS, i * 5);
              const b = polar(R_TICKS - (long ? 16 : 7), i * 5);
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={long ? 2 : 1} />;
            })}
          </g>

          {/* cahaya putih-emas di titik silang angka 8, ngintip dari belakang medali */}
          <circle r="190" fill="url(#cst-core)" />

          {/* angka 8 dari 4 helai pita, muter pelan berlawanan arah cincin luar (sesekali rebah jadi ∞) */}
          <g className={styles.infinity} aria-hidden>
            {/* lingkaran gak keliatan: jaga pusat muternya tetep di (0,0) */}
            <circle r="470" fill="none" />
            {infinityRibbons.map((r, i) => (
              <g key={i}>
                {/* cahaya tipis: garis tengah yang lebar + transparan banget, lebih ringan dari filter blur pas muter */}
                <path d={r.line} fill="none" stroke={r.color} strokeOpacity={r.opacity * 0.18} strokeWidth="16" strokeLinejoin="round" />
                <path d={r.fill} fill={r.color} fillOpacity={r.opacity} fillRule="evenodd" />
              </g>
            ))}
          </g>

          {/* garis emas pusat -> node */}
          <g fill="none" stroke={GOLD_DIM} strokeOpacity="0.6" strokeWidth="2.5">
            {stars.map((s) => (
              <path key={s.name} d={s.path} />
            ))}
          </g>

          {/* checkpoint di tiap garis: manik navy berbingkai emas + titik emas di tengah (ref: sambungan di lengan Flame-Chaser) */}
          <g>
            {stars.flatMap((s) =>
              s.checkpoints.map((c, i) => (
                <g key={`${s.name}-${i}`} transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`}>
                  <circle r="6" fill="#0c1330" stroke={GOLD} strokeWidth="1.5" />
                  <circle r="2" fill={GOLD} />
                </g>
              )),
            )}
          </g>

          {/* bintang kecil: tech yang cuma dipake satu project. nama lengkapnya muncul pas hover (title) */}
          <g>
            {dust.map((d) => (
              <g key={d.name} transform={`translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})`}>
                {/* g dalem yang melayang; translate posisi tetep di g luar biar gak ketimpa animasi */}
                <g
                  className={styles.drift}
                  style={{ animationDuration: d.driftDuration, animationDelay: d.driftDelay, animationDirection: d.driftDirection }}
                >
                  <title>{`${d.name} · ${d.projectIds.length} project`}</title>
                  <circle r="12" fill="transparent" />
                  <path d={sparkle(7)} fill="#dfe6ff" className={styles.twinkle} style={{ animationDelay: d.delay }} />
                </g>
              </g>
            ))}
          </g>

          {/* node utama: lingkaran bingkai emas dobel, logo tech emas di dalem, nama tech di sebelah luar */}
          {stars.map((s) => (
            <g key={s.name} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`}>
              <title>{`${s.name} · ${s.projectIds.length} projects`}</title>
              <circle r={s.r + 7} fill="none" stroke={GOLD} strokeOpacity="0.35" strokeWidth="1" />
              <circle r={s.r} fill="url(#cst-node)" stroke={GOLD} strokeWidth="2.5" />
              {s.icon ? (
                // logo 24x24 diskalain jadi ~1.1x jari-jari node, ditaruh di tengah
                <path d={s.icon} fill={GOLD} transform={`scale(${((s.r * 1.1) / 24).toFixed(3)}) translate(-12 -12)`} />
              ) : (
                // gak ada logonya: monogram teks (C# tetep "C#", sisanya 2 huruf depan)
                <text y={s.r * 0.27} textAnchor="middle" fill={GOLD} fontSize={s.r * 0.75} fontWeight="700">
                  {s.name.length <= 3 ? s.name : s.name.slice(0, 2)}
                </text>
              )}
              {/* label selalu ke arah luar: node setengah atas labelnya di atas node, setengah bawah di bawah.
                  kalo semuanya di bawah, label node atas jatuh ke dalem dan nabrak bintang kecil */}
              <text
                y={s.y < -1 ? -(s.r + 16) : s.r + 30}
                textAnchor="middle"
                fill="#f4f6ff"
                fontSize="22"
                fontWeight="600"
                letterSpacing="0.5"
                style={{ paintOrder: 'stroke', stroke: '#0b1030', strokeWidth: 6, strokeLinejoin: 'round' }}
              >
                {s.name}
              </text>
            </g>
          ))}

          {/* medali emas di pusat: logo buku kebuka (sama kayak favicon, digambar sendiri) + sinar */}
          <g>
            {Array.from({ length: 8 }, (_, i) => {
              const a = polar(96, i * 45 + 22.5);
              const b = polar(i % 2 ? 108 : 118, i * 45 + 22.5);
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={GOLD} strokeWidth="2" strokeLinecap="round" />;
            })}
            <circle r="88" fill="#0c1330" stroke={GOLD} strokeWidth="3" />
            <circle r="77" fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="1" />
            <g transform="scale(2.1) translate(-32 -32)" fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
              <path d="M32 19.5C26.5 15.5 19 14.5 11 15.5v30c8-1 15.5 0 21 4 5.5-4 13-5 21-4v-30c-8-1-15.5 0-21 4z" strokeWidth="2.6" />
              <path d="M32 19.5v29.5" strokeWidth="2.2" />
              <path d="M17 24.5c3.5-.4 7 0 10 1.4M17 31c3.5-.4 7 0 10 1.4M37 25.9c3-1.4 6.5-1.8 10-1.4M37 32.4c3-1.4 6.5-1.8 10-1.4" strokeWidth="1.6" opacity=".75" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
