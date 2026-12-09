// siluet latar halaman buku (tahap 12c): pilar berapi, orang berlutut, orang ngangkat tangan, dua figur di atas alas.
// ref: halaman Dedikasi / Penulis Penciptaan / Daftar Isi di game. semuanya digambar sendiri bergaya lukisan vas Yunani
// (figur generik berjubah, flat satu warna), bukan jiplakan bentuk dari game.
// warnanya ngikut text-* (currentColor), jadi tinggal dikasih warna coklat pudar dari yang make. balik arah pake -scale-x-100

// pilar bertingkat + mangkuk api di atasnya, asapnya ngegulung ke atas
export function BookBrazier({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 340" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <g fill="currentColor">
        {/* asap: tiga gulungan yang makin tipis ke atas */}
        <path d="M44 92C30 84 30 70 42 64C52 59 50 48 40 44C52 44 60 54 54 64C48 72 54 82 64 82C58 90 52 94 44 92Z" />
        <path d="M40 56C30 48 34 34 46 32C54 30 54 22 48 16C60 20 62 32 54 38C48 42 48 50 52 54C48 57 44 58 40 56Z" opacity="0.8" />
        <path d="M50 26C44 20 46 10 54 8C58 7 58 3 56 0C64 4 64 12 58 16C55 18 55 22 57 24C55 26 52 27 50 26Z" opacity="0.6" />
        {/* mangkuk + kaki */}
        <path d="M10 98H80Q78 116 58 120H32Q12 116 10 98Z" />
        <path d="M38 120H52L56 130H34Z" />
        {/* kepala pilar bertingkat */}
        <rect x="16" y="130" width="58" height="8" />
        <rect x="20" y="138" width="50" height="6" />
        <rect x="24" y="144" width="42" height="5" />
        {/* badan pilar */}
        <rect x="27" y="149" width="36" height="160" />
        {/* kaki pilar */}
        <rect x="22" y="309" width="46" height="9" />
        <rect x="16" y="318" width="58" height="22" />
      </g>
      {/* alur tiang + garis tingkat, warnanya kertas biar keliatan "dipahat" */}
      <g stroke="#ece5d3" strokeOpacity="0.6" strokeWidth="2">
        <path d="M35 154V304M43 154V304M51 154V304M59 154V304" />
        <path d="M16 324H74" />
      </g>
    </svg>
  );
}

// orang berlutut sujud, kepala ke kiri nyentuh tanah, tangan lurus ke depan
export function KneelingFigure({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <g fill="currentColor">
        <circle cx="24" cy="48" r="8" />
        {/* punggung melengkung dari leher ke pinggul, jubah turun ke lutut */}
        <path d="M30 44C42 28 64 18 84 20C100 22 108 34 108 50L110 70H74C68 64 58 62 48 64C42 60 36 54 30 44Z" />
        {/* lengan lurus ke depan sampe tanah */}
        <path d="M34 50C30 58 22 64 6 66L4 70H30C38 66 44 60 46 56Z" />
        {/* telapak kaki di belakang */}
        <path d="M106 62L118 66V70H104Z" />
      </g>
    </svg>
  );
}

// orang berdiri melangkah, dua tangan ngangkat ke kanan atas (ke arah medali). ngadep kanan
export function ReachingFigure({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 210" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <g fill="currentColor">
        {/* kepala nengadah, agak di belakang bahu biar lengannya keliatan keluar dari bahu */}
        <ellipse cx="36" cy="46" rx="9" ry="10" transform="rotate(25 36 46)" />
        <path d="M38 54L46 60L40 64L34 58Z" />
        {/* dua lengan dari bahu ke kanan atas */}
        <path d="M46 60L76 14Q80 10 84 13L85 17L58 68Z" />
        <path d="M52 66L88 26Q92 23 95 27L94 31L62 74Z" />
        {/* badan + jubah, kaki depan melangkah */}
        <path d="M32 60C26 76 28 96 32 116C26 146 20 176 14 210H54C56 186 58 164 60 142L70 210H86C82 170 74 128 64 100C66 84 64 70 58 62C50 58 40 56 32 60Z" />
      </g>
      {/* lipatan jubah */}
      <g stroke="#ece5d3" strokeOpacity="0.45" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M38 122C36 150 32 176 28 204M48 120C48 146 46 176 44 204" />
      </g>
    </svg>
  );
}

// figur berdiri berjubah buat patung di atas alas. scroll = tangan nyodorin gulungan ke depan
function Statue({ x, scroll = false, flip = false }: { x: number; scroll?: boolean; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0)${flip ? ' scale(-1 1)' : ''}`}>
      <circle cx="0" cy="14" r="9" />
      <path d="M-11 28Q0 23 11 28L15 64L11 64L16 150H-16L-11 64L-15 64Z" />
      {/* tangan ke depan */}
      <path d="M8 34L28 50L26 55L6 44Z" />
      {scroll && <rect x="24" y="44" width="8" height="26" rx="2" />}
    </g>
  );
}

// alas tinggi (kayak pilar persegi) dengan dua figur di atasnya, satu nyodorin gulungan ke yang lain.
// ref: patung di pinggir halaman Daftar Isi
export function StatuePedestal({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 440" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <g fill="currentColor">
        <Statue x={42} flip />
        <Statue x={98} scroll flip />
        {/* tutup alas bertingkat */}
        <rect x="8" y="150" width="124" height="12" />
        <rect x="16" y="162" width="108" height="8" />
        {/* badan alas */}
        <rect x="24" y="170" width="92" height="236" />
        {/* kaki alas */}
        <rect x="16" y="406" width="108" height="10" />
        <rect x="6" y="416" width="128" height="24" />
      </g>
      {/* hiasan dipahat di badan alas: bintang di lingkaran + lengkungan pintu */}
      <g fill="none" stroke="#ece5d3" strokeOpacity="0.6" strokeWidth="2.4">
        <rect x="34" y="182" width="72" height="212" />
        <circle cx="70" cy="232" r="22" />
        <path d="M70 214Q72.5 229.5 88 232Q72.5 234.5 70 250Q67.5 234.5 52 232Q67.5 229.5 70 214Z" />
        <path d="M48 394V320A22 22 0 0 1 92 320V394" />
      </g>
    </svg>
  );
}
