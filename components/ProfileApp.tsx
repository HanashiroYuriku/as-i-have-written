'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookCloud, BookSpread } from './BookSpread';
import { BookBrazier, KneelingFigure } from './BookOrnaments';

const techStack = [
  { name: 'Golang', isCore: true },
  { name: 'C#', isCore: true },
  { name: '.NET', isCore: true },
  { name: 'MySQL', isCore: true },
  { name: 'PostgreSQL', isCore: true },
  { name: 'Redis', isCore: true },
  { name: 'Docker', isCore: true },
  { name: 'Next.js', isCore: true },
  { name: 'Laravel', isCore: false },
  { name: 'PHP', isCore: false },
  { name: 'TypeScript', isCore: false },
  { name: 'PowerBI', isCore: false },
  { name: 'Tableau', isCore: false },
];

const PHOTO = '/profile-pict-ayaka.jpeg';

// medali di lengkungan atas kartu: duduk pas di garis bingkai (titik-titiknya diambil dari kurva bingkai),
// yang tengah paling gede
const ARCH_MEDALS = [
  { x: 9, y: 23, r: 4.6 },
  { x: 33, y: 13.6, r: 5.4 },
  { x: 60, y: 6.5, r: 7 },
  { x: 87, y: 13.6, r: 5.4 },
  { x: 111, y: 23, r: 4.6 },
];

// bintang 4 ujung (lengkung ke dalem)
function sparkle(cx: number, cy: number, r: number) {
  const k = r * 0.28;
  return `M${cx} ${cy - r}Q${cx + k} ${cy - k} ${cx + r} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + r}Q${cx - k} ${cy + k} ${cx - r} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - r}Z`;
}


export default function ProfileApp() {
  return (
    // latar kosmik gelap di belakang buku
    <div className="w-full h-full overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden book-stage p-3 md:p-8 md:short:p-4">
      <BookSpread
        left={
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-full flex flex-col justify-center-safe px-6 py-8 md:px-12 md:py-10 md:compact:py-6 md:overflow-y-auto [scrollbar-width:thin] text-[#4a3b32]"
          >
            {/* justify-center-safe + overflow-y-auto: kalo isinya tetep gamuat, jadi bisa discroll, bukan kepotong atas-bawah */}
            {/* awan samar di pojok halaman + pilar berapi kepotong di tepi kiri + orang berlutut di bawahnya
                (ditaruh di belakang teks, cukup pudar biar gak ganggu baca; HP diumpetin) */}
            <BookCloud className="absolute top-4 right-6 w-28 md:w-40 text-[#8b6b4a]/10 pointer-events-none" />
            <BookBrazier className="hidden md:block absolute -left-[7%] bottom-0 h-[86%] text-[#8b6b4a]/10 pointer-events-none" />
            <KneelingFigure className="hidden md:block absolute bottom-0 left-[14%] h-[9%] text-[#8b6b4a]/10 pointer-events-none" />

            {/* font serif + gaya "Hi, I'm" ikut versi v1 atas permintaan pemilik */}
            <p className="text-lg md:text-xl font-serif text-[#8b6b4a] mb-2 tracking-widest uppercase">Hi, I&apos;m</p>
            <h1 className="text-3xl md:text-5xl md:compact:text-4xl font-bold font-serif leading-tight text-[#3d2e25]">
              Dionisius Geovanni<br />Caesario
            </h1>
            <div className="mt-3 mb-6 md:compact:mb-4 flex items-center gap-2" aria-hidden>
              <span className="h-0.5 w-16 bg-[#b5583a]" />
              <span className="text-[#b5583a] text-xs">✦</span>
            </div>

            <p className="text-sm md:text-base leading-relaxed mb-8 md:compact:mb-5 text-[#5c4b3f] font-medium">
              I am an Informatics graduate from Universitas Atma Jaya Yogyakarta.
              With a strong focus on backend development, I&apos;ve worked with technologies like
              Golang, C#, .NET, and Next.js. I enjoy learning new things
              and solving complex problems.
            </p>

            <div className="mt-auto">
              <div className="flex items-center gap-3 mb-3">
                <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#8b6b4a]">Tech Arsenal</p>
                <span className="flex-1 h-px bg-[#c2a878]/60" />
              </div>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1 rounded-sm text-xs font-bold cursor-default transition-colors ${
                      tech.isCore
                        ? 'bg-[#e4c58d]/60 border border-[#c2a878] text-[#3d2e25]'
                        : 'border border-[#c2a878]/60 text-[#5c4b3f] hover:border-[#b5583a]'
                    }`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        }
        right={
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative h-full flex items-center justify-center px-6 py-8 md:p-6"
          >
            {/* pilar berapi kepotong di tepi kanan + orang berlutut di pojok bawah + awan (ref: Penulis Penciptaan).
                di HP diumpetin, cuma awan */}
            <BookBrazier className="hidden md:block absolute -right-[4%] bottom-0 h-[86%] -scale-x-100 text-[#8b6b4a]/15 pointer-events-none" />
            <KneelingFigure className="hidden md:block absolute bottom-0 right-[3%] h-[10%] -scale-x-100 text-[#8b6b4a]/15 pointer-events-none" />
            <BookCloud className="absolute bottom-3 left-1/2 -translate-x-1/2 w-3/4 text-[#8b6b4a]/10 pointer-events-none" />

            {/* kartu gaya tarot: bingkai garis runcing di belakang → kartu hologram → foto + ornamen */}
            <div className="relative w-60 md:w-auto md:h-[88%] md:max-h-124 aspect-2/3">
              {/* bingkai garis emas di belakang kartu, atasnya runcing kayak lengkungan art-nouveau */}
              <svg viewBox="0 0 120 180" preserveAspectRatio="none" className="absolute inset-0 w-full h-full text-[#a8916a] pointer-events-none" aria-hidden>
                <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
                  <path vectorEffect="non-scaling-stroke" strokeWidth="1.5" d="M3 172 V34 Q3 24 14 21 Q40 14 52 6 Q60 0 68 6 Q80 14 106 21 Q117 24 117 34 V172 Q117 179 110 179 H10 Q3 179 3 172 Z" />
                  <path vectorEffect="non-scaling-stroke" strokeWidth="1" d="M6 171 V35 Q6 27 16 24.5 Q42 17.5 54 9.5 Q60 4.5 66 9.5 Q78 17.5 104 24.5 Q114 27 114 35 V171 Q114 176 109 176 H11 Q6 176 6 171 Z" />
                </g>
              </svg>

              {/* kartu: tepi hologram tipis */}
              <div className="absolute left-[8%] right-[8%] top-[16%] bottom-[2.5%] rounded-sm p-0.75 bg-[linear-gradient(135deg,#f6c9d6,#c4e4f2,#efe2b4,#d4c0f0,#bfe8dc,#f6c9d6)] shadow-[0_10px_28px_rgba(90,60,30,0.35)]">
                <div className="relative w-full h-full bg-[#f8f4e6] p-1.5">
                  <div className="relative w-full h-full overflow-hidden border border-[#c2a878]">
                    <Image
                      src={PHOTO}
                      alt="Dionisius Geovanni"
                      fill
                      sizes="(min-width: 768px) 320px, 240px"
                      className="object-cover"
                    />

                    {/* semua ornamen di atas foto */}
                    <div className="absolute inset-0 pointer-events-none" aria-hidden>
                      {/* langit terakota di bagian atas kartu */}
                      <div className="absolute inset-x-0 top-0 h-[45%] bg-linear-to-b from-[#b5583a]/70 via-[#b5583a]/25 to-transparent" />
                    </div>
                  </div>
                </div>
              </div>

              {/* ornamen di atas kartu (tahap 12c, ref: kartu art-nouveau): medali di sepanjang lengkungan, kenop + garis
                  tingkat di sisi biar bingkainya kebaca kayak pilar, bulu melengkung di dua pojok bawah.
                  koordinatnya sama kayak bingkai di belakang (120x180), wadahnya aspect 2/3 jadi gak gepeng */}
              <svg viewBox="0 0 120 180" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" aria-hidden>
                {ARCH_MEDALS.map((m) => (
                  <g key={m.x}>
                    <circle cx={m.x} cy={m.y} r={m.r} fill="#f8f4e6" stroke="#a8916a" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
                    <circle cx={m.x} cy={m.y} r={m.r * 0.72} fill="none" stroke="#a8916a" strokeOpacity="0.6" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                    <path d={sparkle(m.x, m.y, m.r * 0.55)} fill="#b5583a" />
                  </g>
                ))}
                {[3, 117].map((x) => (
                  <g key={x} stroke="#a8916a" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
                    <path vectorEffect="non-scaling-stroke" d={`M${x - 3} 40H${x + 3}M${x - 3} 42.5H${x + 3}M${x - 3} 167H${x + 3}M${x - 3} 169.5H${x + 3}`} />
                    <circle cx={x} cy="104" r="2.6" fill="#f8f4e6" vectorEffect="non-scaling-stroke" />
                  </g>
                ))}
                {[false, true].map((flip) => (
                  <g key={String(flip)} transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
                    <path d="M5 178Q-1 152 16 138Q13 160 5 178Z" fill="#e9dcc0" stroke="#a8916a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    <path d="M5 178Q9 158 16 138" fill="none" stroke="#a8916a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    <path d="M10 175Q8 160 22 150Q19 166 10 175Z" fill="#e9dcc0" fillOpacity="0.85" stroke="#a8916a" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                  </g>
                ))}
              </svg>
            </div>
          </motion.div>
        }
      />
    </div>
  );
}
