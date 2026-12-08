'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookCloud, BookPillar, BookSpread } from './BookSpread';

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


export default function ProfileApp() {
  return (
    // latar kosmik gelap di belakang buku
    <div className="w-full h-full overflow-y-auto md:overflow-hidden bg-[radial-gradient(ellipse_at_top,#1d2347_0%,#0b0e1f_55%,#05060d_100%)] p-3 md:p-8 md:short:p-4">
      <BookSpread
        left={
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-full flex flex-col justify-center px-6 py-8 md:px-12 md:py-10 md:short:py-6 text-[#4a3b32]"
          >
            {/* awan samar di pojok halaman */}
            <BookCloud className="absolute top-4 right-6 w-28 md:w-40 text-[#8b6b4a]/10 pointer-events-none" />

            <p className="text-lg md:text-2xl md:short:text-xl font-medium italic text-[#b5583a] mb-1">Hi, I&apos;m</p>
            <h1 className="text-3xl md:text-5xl md:short:text-4xl font-bold leading-tight text-[#3d2e25]">
              Dionisius Geovanni<br />Caesario
            </h1>
            <div className="mt-3 mb-6 md:short:mb-4 flex items-center gap-2" aria-hidden>
              <span className="h-0.5 w-16 bg-[#b5583a]" />
              <span className="text-[#b5583a] text-xs">✦</span>
            </div>

            <p className="text-sm md:text-base leading-relaxed mb-8 md:short:mb-5 text-[#5c4b3f] font-medium">
              I am an Informatics graduate from Universitas Atma Jaya Yogyakarta.
              With a strong focus on backend development, I&apos;ve worked with technologies like
              Golang, PowerBI, and Next.js. I enjoy learning new things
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
            {/* pilar + awan samar di belakang kartu, di HP pilarnya diumpetin */}
            <BookPillar className="hidden md:block absolute left-[8%] bottom-6 h-[70%] text-[#8b6b4a]/12 pointer-events-none" />
            <BookPillar className="hidden md:block absolute right-[8%] bottom-6 h-[70%] -scale-x-100 text-[#8b6b4a]/12 pointer-events-none" />
            <BookCloud className="absolute bottom-3 left-1/2 -translate-x-1/2 w-3/4 text-[#8b6b4a]/10 pointer-events-none" />

            {/* kartu gaya tarot: bingkai garis runcing di belakang → kartu hologram → foto + ornamen */}
            <div className="relative w-60 md:w-auto md:h-[88%] md:max-h-124 aspect-2/3">
              {/* bingkai garis emas di belakang kartu, atasnya runcing kayak lengkungan art-nouveau */}
              <svg viewBox="0 0 120 180" preserveAspectRatio="none" className="absolute inset-0 w-full h-full text-[#a8916a] pointer-events-none" aria-hidden>
                <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
                  <path vectorEffect="non-scaling-stroke" strokeWidth="1.5" d="M3 172 V34 Q3 24 14 21 Q40 14 52 6 Q60 0 68 6 Q80 14 106 21 Q117 24 117 34 V172 Q117 179 110 179 H10 Q3 179 3 172 Z" />
                  <path vectorEffect="non-scaling-stroke" strokeWidth="1" d="M6 171 V35 Q6 27 16 24.5 Q42 17.5 54 9.5 Q60 4.5 66 9.5 Q78 17.5 104 24.5 Q114 27 114 35 V171 Q114 176 109 176 H11 Q6 176 6 171 Z" />
                </g>
                <circle cx="60" cy="3.2" r="1.6" fill="currentColor" />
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

                      {/* pilar garis di sisi bawah kartu */}
                      {['left-[5%]', 'right-[5%]'].map((side) => (
                        <div key={side} className={`absolute ${side} top-[52%] bottom-[4%] w-1.5 flex justify-between`}>
                          <span className="w-px bg-[#f8f4e6]/85" />
                          <span className="w-px bg-[#f8f4e6]/85" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        }
      />
    </div>
  );
}
