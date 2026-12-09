'use client';

import { motion } from 'framer-motion';
import { BookCloud, BookPillar, BookSpread } from './BookSpread';
import { dedication } from '@/data/book';

// halaman pembuka mode buku (ADR 0002). ref: halaman dedikasi di hsr-reference bagian 8 —
// medali bulat bertulisan "didedikasikan untuk …" + pilar di tepi. dua figur yang ngangkat tangan diganti
// dua ranting laurel yang condong ke medali (gak pake gambar orang). semua digambar sendiri pake SVG

const GOLD = '#a8916a';
const TERRACOTTA = '#b5583a';

// ranting laurel: batang lengkung (kurva kuadrat) + daun selang-seling kiri-kanan, makin ke ujung makin kecil.
// diitung sekali di sini biar gak ngitung ulang tiap render
const STEM = { p0: [80, 215], p1: [4, 150], p2: [56, 10] } as const;
function onStem(t: number) {
  const { p0, p1, p2 } = STEM;
  const u = 1 - t;
  const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
  const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
  // turunan = arah batang di titik itu
  const dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}
const LEAVES = Array.from({ length: 12 }, (_, i) => {
  const t = 0.1 + i * 0.075;
  const side = i % 2 === 0 ? 1 : -1;
  const { x, y, angle } = onStem(t);
  const scale = 1 - t * 0.45;
  // daun nempel di samping batang, ujungnya miring ke arah atas batang
  const rad = ((angle + 90 * side) * Math.PI) / 180;
  return {
    cx: x + Math.cos(rad) * 7 * scale,
    cy: y + Math.sin(rad) * 7 * scale,
    rot: angle + 90 + side * 38,
    rx: 4.4 * scale,
    ry: 11.5 * scale,
  };
});
const TIP = onStem(1);

function Laurel({ className = '' }: { className?: string }) {
  const { p0, p1, p2 } = STEM;
  return (
    <svg viewBox="0 0 100 220" className={className} aria-hidden>
      <path d={`M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {LEAVES.map((l, i) => (
        <ellipse key={i} cx={l.cx.toFixed(2)} cy={l.cy.toFixed(2)} rx={l.rx.toFixed(2)} ry={l.ry.toFixed(2)} transform={`rotate(${l.rot.toFixed(1)} ${l.cx.toFixed(2)} ${l.cy.toFixed(2)})`} fill="currentColor" />
      ))}
      <ellipse cx={TIP.x} cy={TIP.y - 6} rx="3.4" ry="8" transform={`rotate(${(TIP.angle + 90).toFixed(1)} ${TIP.x} ${TIP.y})`} fill="currentColor" />
    </svg>
  );
}

// medali-medali kecil di sepanjang lengkungan atas medali besar (kayak referensi)
const BEADS = Array.from({ length: 8 }, (_, i) => {
  const a = ((-160 + i * 20) * Math.PI) / 180; // -160..-20 derajat: simetris, tengah atas (-90) kosong buat bintang
  return { x: 200 + Math.cos(a) * 184, y: 200 + Math.sin(a) * 184 };
});
// sinar tipis di sekeliling cincin
const RAYS = Array.from({ length: 36 }, (_, i) => {
  const a = (i * 10 * Math.PI) / 180;
  const r2 = i % 2 === 0 ? 172 : 165;
  return { x1: 200 + Math.cos(a) * 157, y1: 200 + Math.sin(a) * 157, x2: 200 + Math.cos(a) * r2, y2: 200 + Math.sin(a) * r2 };
});

function sparkle(cx: number, cy: number, r: number) {
  const k = r * 0.28;
  return `M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r}Z`;
}

function DedicationMedal() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden>
      <g stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round">
        {RAYS.map((r, i) => (
          <line key={i} x1={r.x1.toFixed(2)} y1={r.y1.toFixed(2)} x2={r.x2.toFixed(2)} y2={r.y2.toFixed(2)} />
        ))}
      </g>
      {BEADS.map((b, i) => (
        <g key={i}>
          <circle cx={b.x.toFixed(2)} cy={b.y.toFixed(2)} r="10" fill="#ece5d3" stroke={GOLD} strokeWidth="1.5" />
          <circle cx={b.x.toFixed(2)} cy={b.y.toFixed(2)} r="4" fill={TERRACOTTA} fillOpacity="0.75" />
        </g>
      ))}
      <path d={sparkle(200, 16, 15)} fill={TERRACOTTA} />
      {/* badan medali: cincin tebel + cincin titik + cincin tipis */}
      <circle cx="200" cy="200" r="150" fill="#f6f0e1" stroke={GOLD} strokeWidth="3" />
      <circle cx="200" cy="200" r="141" fill="none" stroke={GOLD} strokeOpacity="0.7" strokeWidth="2.4" strokeDasharray="0.01 7.4" strokeLinecap="round" />
      <circle cx="200" cy="200" r="132" fill="none" stroke={GOLD} strokeOpacity="0.5" strokeWidth="1" />
      {/* bulan sabit kecil di bawah, nyambung ke tema gerhana di sampul */}
      <path d="M206 318a14 14 0 1 1-12-24 11 11 0 1 0 12 24Z" fill={GOLD} fillOpacity="0.7" />
    </svg>
  );
}

export default function DedicationApp() {
  return (
    // latar kosmik gelap di belakang buku, sama kayak Profile
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-[radial-gradient(ellipse_at_top,#1d2347_0%,#0b0e1f_55%,#05060d_100%)] p-3 md:p-8 md:short:p-4">
      <BookSpread
        full={
          // HP: tinggi minimal = sisa layar (bar atas+bawah, padding, pita buku) biar halamannya gak nyisain kosong di bawah
          <div className="relative h-full min-h-[max(30rem,calc(100dvh-11.5rem))] md:min-h-0 flex items-center justify-center px-6 py-10 md:py-8 overflow-hidden">
            {/* pilar di tepi kiri-kanan + awan rendah (HP: pilarnya diumpetin) */}
            <BookPillar className="hidden md:block absolute left-[6%] bottom-6 h-[78%] text-[#8b6b4a]/14 pointer-events-none" />
            <BookPillar className="hidden md:block absolute right-[6%] bottom-6 h-[78%] -scale-x-100 text-[#8b6b4a]/14 pointer-events-none" />
            <BookCloud className="absolute bottom-2 left-[8%] w-1/3 text-[#8b6b4a]/10 pointer-events-none" />
            <BookCloud className="absolute bottom-5 right-[6%] w-1/4 -scale-x-100 text-[#8b6b4a]/10 pointer-events-none" />
            <BookCloud className="absolute top-6 left-[18%] w-1/5 text-[#8b6b4a]/8 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-square w-[min(74vw,20rem)] md:w-auto md:h-[80%] md:max-h-120"
            >
              {/* ranting laurel nyondong ke medali dari bawah (gantiin dua figur di referensi) */}
              {/* HP: halamannya sempit, laurel bakal kepotong, jadi diumpetin */}
              <Laurel className="hidden md:block absolute -left-[22%] -bottom-[6%] h-[62%] text-[#a8916a]/75" />
              <Laurel className="hidden md:block absolute -right-[22%] -bottom-[6%] h-[62%] -scale-x-100 text-[#a8916a]/75" />

              <DedicationMedal />

              <div className="absolute inset-[22%] flex flex-col items-center justify-center text-center">
                <p className="font-serif text-[9px] sm:text-[11px] md:text-xs uppercase tracking-[0.3em] text-[#8b6b4a] text-balance">{dedication.lead}</p>
                <span className="my-2 md:my-3 h-px w-10 md:w-14 bg-[#b5583a]/70" aria-hidden />
                <p className="font-(family-name:--font-cormorant) italic font-semibold leading-snug text-lg sm:text-xl md:text-2xl lg:text-[1.9rem] text-[#3d2e25] text-balance">
                  {dedication.line}
                </p>
              </div>
            </motion.div>
          </div>
        }
      />
    </div>
  );
}
