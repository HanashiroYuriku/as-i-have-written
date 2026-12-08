'use client';

import { useId } from 'react';
import Image from 'next/image';
import type { ChapterArtKey, ChapterCover as Cover } from '@/data/experiences';

// sampul bab: ilustrasi SVG bawaan atau gambar sendiri dari data
export function ChapterCover({ cover, alt, sizes }: { cover: Cover; alt: string; sizes: string }) {
  if ('src' in cover) {
    return <Image src={cover.src} alt={alt} fill sizes={sizes} className="object-cover" />;
  }
  return <ChapterArt name={cover.art} />;
}

// gaya lukisan vas Yunani, dibikin sendiri (bukan aset game):
// clay  = figur hitam di atas tanah liat terakota
// night = figur terakota di atas latar gelap berbintang
type Tone = 'clay' | 'night';
interface Ink {
  fig: string; // warna figur
  line: string; // garis detail "goresan" di dalam figur
  gold: string; // aksen kecil
}

const TONES: Record<Tone, { bg: [string, string]; ink: Ink }> = {
  clay: { bg: ['#d27a45', '#a9502a'], ink: { fig: '#1f1510', line: '#e8c49a', gold: '#f0c869' } },
  night: { bg: ['#1a2145', '#2e3b6c'], ink: { fig: '#cf7444', line: '#1f1510', gold: '#f0c869' } },
};

// selang-seling biar tiap bab tetap beda
const CHAPTER_TONE: Record<ChapterArtKey, Tone> = {
  kumon: 'clay',
  robotics: 'night',
  java: 'clay',
  sar: 'night',
  lecturer: 'clay',
  backend: 'night',
};

const STARS = [[12, 12], [24, 30], [84, 14], [90, 34], [70, 8], [8, 48], [92, 60], [16, 70], [40, 8]];

export function ChapterArt({ name }: { name: ChapterArtKey }) {
  const id = useId();
  const tone = CHAPTER_TONE[name];
  const { bg, ink } = TONES[tone];

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bg[0]} />
          <stop offset="1" stopColor={bg[1]} />
        </linearGradient>
        {/* motif kunci Yunani (meander) buat pita bawah */}
        <pattern id={`${id}-key`} x="0" y="88" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 9 H8.5 V1.5 H2.5 V6.5 H6 V4" fill="none" stroke={ink.line} strokeWidth="1.1" />
        </pattern>
      </defs>

      <rect width="100" height="100" fill={`url(#${id}-bg)`} />

      {tone === 'night' && (
        <g fill="#f6e7c1">
          {STARS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 0.9 : 0.5} opacity={i % 2 ? 0.6 : 0.9} />
          ))}
        </g>
      )}

      {/* lingkaran matahari + sinar di belakang figur */}
      <circle cx="50" cy="46" r="30" fill="#f6e7c1" opacity="0.1" />
      <g fill="#f6e7c1" opacity="0.08">
        {Array.from({ length: 16 }, (_, i) => (
          <polygon key={i} points="50,46 48.6,6 51.4,6" transform={`rotate(${i * 22.5} 50 46)`} />
        ))}
      </g>

      {SUBJECTS[name](ink)}

      {/* garis tanah + pita meander */}
      <rect x="0" y="84" width="100" height="1.6" fill={ink.fig} />
      <rect x="0" y="87" width="100" height="11" fill={ink.fig} />
      <rect x="0" y="87" width="100" height="11" fill={`url(#${id}-key)`} />
      <rect x="1" y="1" width="98" height="98" fill="none" stroke={ink.gold} strokeOpacity="0.45" strokeWidth="0.8" />
    </svg>
  );
}

// ranting laurel (sisi kiri), sisi kanan tinggal dicerminin
function Laurel({ ink, mirror = false }: { ink: Ink; mirror?: boolean }) {
  const leaves = [[28, 76], [24, 68], [22, 60], [22, 52], [24, 44], [27, 37]];
  return (
    <g transform={mirror ? 'translate(100 0) scale(-1 1)' : undefined} fill={ink.fig}>
      <path d="M31 82 Q18 62 28 33" fill="none" stroke={ink.fig} strokeWidth="1.4" />
      {leaves.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x - 3} cy={y} rx="1.8" ry="4" transform={`rotate(-40 ${x - 3} ${y})`} />
          <ellipse cx={x + 2.5} cy={y - 3} rx="1.8" ry="4" transform={`rotate(35 ${x + 2.5} ${y - 3})`} />
        </g>
      ))}
    </g>
  );
}

// roda gigi kecil
function Gear({ cx, cy, r, ink }: { cx: number; cy: number; r: number; ink: Ink }) {
  return (
    <g fill={ink.fig}>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={cx - 1.6} y={cy - r - 2.6} width="3.2" height="4" transform={`rotate(${i * 45} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r * 0.35} fill={ink.line} />
    </g>
  );
}

const SUBJECTS: Record<ChapterArtKey, (ink: Ink) => React.ReactNode> = {
  // I · Kumon: lempeng batu bersempoa + angka, diapit ranting laurel
  kumon: (ink) => (
    <g>
      <Laurel ink={ink} />
      <Laurel ink={ink} mirror />
      <path d="M34 84 V38 Q34 25 50 25 Q66 25 66 38 V84 Z" fill={ink.fig} />
      <text x="50" y="37" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={ink.gold} fontFamily="serif">1+2=3</text>
      <g stroke={ink.line} strokeWidth="0.9">
        <rect x="38" y="42" width="24" height="34" fill="none" />
        {[50, 59, 68].map((y) => (
          <line key={y} x1="38" y1={y} x2="62" y2={y} />
        ))}
      </g>
      <g fill={ink.line}>
        {[[41, 50], [44.5, 50], [56, 50], [44, 59], [52, 59], [55.5, 59], [59, 59], [41, 68], [48, 68], [51.5, 68]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.6" ry="2.2" />
        ))}
      </g>
    </g>
  ),

  // II · Robotics: Talos, raksasa perunggu (robot pertama di mitos Yunani) + roda gigi
  robotics: (ink) => (
    <g>
      <Gear cx={24} cy={30} r={7} ink={ink} />
      <Gear cx={80} cy={56} r={5} ink={ink} />
      <g fill={ink.fig}>
        {/* jambul helm + kepala */}
        <path d="M43 15 Q50 7 59 12 L56 18 Q50 14 45 18 Z" />
        <circle cx="50" cy="22" r="6" />
        <rect x="47.5" y="27" width="5" height="4" />
        {/* badan berzirah */}
        <path d="M38 31 H62 L60 56 H40 Z" />
        <path d="M38 32 L29 50 L32.5 52 L41 37 Z" />
        <path d="M62 32 L70 47 L66.5 49 L59 37 Z" />
        {/* rok zirah + kaki */}
        <path d="M40 56 H60 L62 64 H38 Z" />
        <path d="M42 64 H48.5 L47.5 82 H41 Z" />
        <path d="M51.5 64 H58 L59 82 H52.5 Z" />
        <rect x="39.5" y="81" width="9" height="3" />
        <rect x="51.5" y="81" width="9" height="3" />
      </g>
      {/* tombak */}
      <line x1="73" y1="14" x2="64" y2="84" stroke={ink.fig} strokeWidth="1.6" />
      <polygon points="73.6,8 75.6,16 71,15.4" fill={ink.fig} />
      {/* goresan detail: celah helm, otot dada, sabuk, lipatan rok */}
      <g stroke={ink.line} strokeWidth="0.8" fill="none">
        <path d="M46 21 H54" />
        <path d="M43 38 Q47 42 50 38 Q53 42 57 38" />
        <path d="M41 50 H59" />
        {[43, 47, 51, 55, 59].map((x) => (
          <line key={x} x1={x} y1="57" x2={x + 0.4} y2="63" />
        ))}
        <path d="M43 70 H47 M53 70 H57" />
      </g>
      {/* urat tunggal Talos + paku di pergelangan kaki */}
      <path d="M50 31 V56 M55 64 V80" stroke={ink.gold} strokeWidth="0.7" />
      <circle cx="55" cy="80.5" r="1" fill={ink.gold} />
      <circle cx="52" cy="21" r="0.9" fill={ink.gold} />
    </g>
  ),

  // III · Java: amphora yang mengepul, perutnya bertuliskan { }
  java: (ink) => (
    <g>
      <g stroke={ink.line} strokeWidth="1.2" fill="none" opacity="0.85" strokeLinecap="round">
        <path d="M45 18 Q41 13 45 9 Q49 5 45 1" />
        <path d="M50 18 Q46 12 50 8 Q54 4 50 0" />
        <path d="M55 18 Q51 13 55 9 Q59 5 55 1" />
      </g>
      <path d="M44 28 Q33 26 35 42" fill="none" stroke={ink.fig} strokeWidth="2.6" />
      <path d="M56 28 Q67 26 65 42" fill="none" stroke={ink.fig} strokeWidth="2.6" />
      <rect x="41" y="19" width="18" height="3.5" rx="1" fill={ink.fig} />
      <path d="M44 22 H56 V26 Q56 30 60 32 Q73 38 71 56 Q69 72 57 80 L58 84 H42 L43 80 Q31 72 29 56 Q27 38 40 32 Q44 30 44 26 Z" fill={ink.fig} />
      <g stroke={ink.line} strokeWidth="0.8" fill="none">
        <path d="M33 42 Q50 46 67 42" />
        <path d="M33 45 Q50 49 67 45" />
        <path d="M31 66 Q50 71 69 66" />
        <path d="M34 70 L37 73 L40 70 L43 73 L46 70 L49 73 L52 70 L55 73 L58 70 L61 73 L64 70 L66 72" />
      </g>
      <text x="50" y="61" textAnchor="middle" fontSize="12" fontWeight="700" fill={ink.gold} fontFamily="monospace">{'{ }'}</text>
    </g>
  ),

  // IV · SAR: labirin Daedalus sebagai arena + benang Ariadne nuntun ke robot di tengah
  sar: (ink) => (
    <g>
      <rect x="20" y="18" width="60" height="60" rx="2" fill={ink.fig} />
      <g stroke={ink.line} strokeWidth="1.6" fill="none" strokeLinecap="square">
        <path d="M46 74 H24 V22 H76 V74 H54" />
        <path d="M30 34 V28 H70 V68 H30 V42" />
        <path d="M64 46 V34 H36 V62 H64 V54" />
      </g>
      <path d="M50 86 V71 H27 V38 H33 V31 H67 V50 H58" fill="none" stroke={ink.gold} strokeWidth="0.9" strokeDasharray="2 1.4" />
      {/* robot kecil beroda rantai */}
      <rect x="44" y="45" width="12" height="7" rx="1.5" fill={ink.gold} />
      <rect x="43" y="52" width="14" height="3" rx="1.5" fill={ink.line} />
      <circle cx="50" cy="42" r="2.4" fill={ink.gold} />
      <path d="M55 46 L59 41" stroke={ink.gold} strokeWidth="1.2" />
    </g>
  ),

  // V · Assistant Lecturer: cendekiawan bergulungan di serambi + pohon zaitun yang bercabang kayak pohon biner
  lecturer: (ink) => (
    <g>
      {/* pilar serambi */}
      <g fill={ink.fig}>
        <rect x="10" y="22" width="12" height="3" />
        <rect x="12" y="25" width="8" height="57" />
        <rect x="10" y="81" width="12" height="3" />
      </g>
      <g stroke={ink.line} strokeWidth="0.6">
        <line x1="14.5" y1="27" x2="14.5" y2="80" />
        <line x1="17.5" y1="27" x2="17.5" y2="80" />
      </g>
      {/* cendekiawan berjubah */}
      <g fill={ink.fig}>
        <circle cx="40" cy="30" r="5" />
        <path d="M33 38 Q40 34 47 38 L51 84 H29 Z" />
      </g>
      <g stroke={ink.line} strokeWidth="0.7" fill="none">
        <path d="M36 42 Q39 60 34 82" />
        <path d="M42 42 Q46 62 44 82" />
      </g>
      {/* gulungan naskah */}
      <rect x="41" y="45" width="17" height="6" rx="3" fill={ink.gold} />
      <g stroke={ink.fig} strokeWidth="0.6">
        <line x1="44" y1="47" x2="55" y2="47" />
        <line x1="44" y1="49" x2="52" y2="49" />
      </g>
      {/* pohon zaitun = pohon biner */}
      <g stroke={ink.fig} strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M74 84 V62" />
        <path d="M74 62 L66 50 M74 62 L82 50" />
        <path d="M66 50 L62 40 M66 50 L70 40 M82 50 L78 40 M82 50 L86 40" />
      </g>
      {[[74, 62], [66, 50], [82, 50], [62, 39], [70, 39], [78, 39], [86, 39]].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3" ry="2.4" fill={ink.fig} stroke={ink.line} strokeWidth="0.6" />
      ))}
    </g>
  ),

  // VI · Backend Intern: kuil berpilar = rak server, api oracle di puncak = cache
  backend: (ink) => (
    <g>
      <path d="M50 4 Q57 12 53 17 Q56 19 50 22 Q44 19 47 17 Q43 12 50 4 Z" fill={ink.gold} />
      <g fill={ink.fig}>
        <path d="M17 40 L50 23 L83 40 Z" />
        <rect x="19" y="40" width="62" height="5" />
        {[23, 37, 51, 65].map((x) => (
          <rect key={x} x={x} y="45" width="12" height="33" />
        ))}
        <rect x="16" y="78" width="68" height="3" />
        <rect x="13" y="81" width="74" height="3" />
      </g>
      <circle cx="50" cy="34" r="3" fill="none" stroke={ink.line} strokeWidth="0.8" />
      <g stroke={ink.line} strokeWidth="0.7">
        {[23, 37, 51, 65].map((x) => (
          <g key={x}>
            <line x1={x + 3} y1="47" x2={x + 3} y2="76" />
            <line x1={x + 9} y1="47" x2={x + 9} y2="76" />
            {[52, 62, 72].map((y) => (
              <line key={y} x1={x + 3} y1={y} x2={x + 9} y2={y} />
            ))}
          </g>
        ))}
      </g>
      {/* lampu status server di tiap pilar */}
      <g fill={ink.gold}>
        {[23, 37, 51, 65].flatMap((x) => [49, 59, 69].map((y) => <circle key={`${x}-${y}`} cx={x + 6} cy={y} r="0.9" />))}
      </g>
    </g>
  ),
};
