// ikon desktop gaya ilustrasi dua warna (putih + biru periwinkle), dibikin sendiri (bukan aset game)

const W = '#f4f6ff'; // putih
const B = '#8fa6ff'; // biru periwinkle
const D = '#2a2f5c'; // detail gelap

type IconProps = { className?: string };

function Svg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {children}
    </svg>
  );
}

// Dionisius.exe: kartu potret + pena bulu
export function ProfileIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="8" y="6" width="27" height="36" rx="3" fill={W} />
      <rect x="12" y="10" width="19" height="18" rx="2" fill={B} />
      <circle cx="21.5" cy="17" r="4" fill={W} />
      <path d="M14 28 Q21.5 20 29 28 Z" fill={W} />
      <rect x="13" y="32" width="17" height="2.4" rx="1.2" fill={B} />
      <rect x="16" y="36.5" width="11" height="2.4" rx="1.2" fill={B} opacity="0.6" />
      <path d="M42 5 Q30 13 31.5 30 L29.5 37 L31.5 37.5 L34 31 Q45 20 42 5 Z" fill={B} stroke={D} strokeWidth="1" strokeLinejoin="round" />
      <path d="M41 8 Q35 18 31.8 34" fill="none" stroke={W} strokeWidth="1" />
    </Svg>
  );
}

// Chronicles.exe: buku terbuka + lambang bintang
export function ChroniclesIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 38 Q14.5 35 24 40.5 Q33.5 35 43 38 V42 Q33.5 39 24 44 Q14.5 39 5 42 Z" fill={B} />
      <path d="M24 13 Q15 8 6 11 V37 Q15 34 24 39.5 Z" fill={W} />
      <path d="M24 13 Q33 8 42 11 V37 Q33 34 24 39.5 Z" fill={W} />
      <path d="M24 13 V39.5" stroke={D} strokeWidth="1.2" opacity="0.5" />
      <g fill={B}>
        <rect x="9.5" y="17" width="11" height="2" rx="1" transform="rotate(-6 15 18)" />
        <rect x="9.5" y="22" width="11" height="2" rx="1" transform="rotate(-6 15 23)" />
        <rect x="9.5" y="27" width="8" height="2" rx="1" transform="rotate(-6 13.5 28)" />
      </g>
      <circle cx="33" cy="24" r="6" fill={B} />
      <path d="M33 19.5 L34.3 22.7 L37.5 24 L34.3 25.3 L33 28.5 L31.7 25.3 L28.5 24 L31.7 22.7 Z" fill={W} />
    </Svg>
  );
}

// Projects.wav: folder + gelombang suara
export function ProjectsIcon({ className }: IconProps) {
  const bars = [[13, 6], [17, 11], [21, 15], [25, 9], [29, 13], [33, 7]];
  return (
    <Svg className={className}>
      <path d="M5 13 Q5 11 7 11 H17 L20.5 14.5 H41 Q43 14.5 43 16.5 V20 H5 Z" fill={B} />
      <path d="M5 18.5 H43 V38 Q43 41 40 41 H8 Q5 41 5 38 Z" fill={W} />
      <g fill={B}>
        {bars.map(([x, h]) => (
          <rect key={x} x={x} y={29.5 - h / 2} width="2.6" height={h} rx="1.3" />
        ))}
      </g>
    </Svg>
  );
}

// CV-Resume.exe: dokumen + pita penghargaan
export function ResumeIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M10 5 H29 L37 13 V42 Q37 43 36 43 H11 Q10 43 10 42 Z" fill={W} />
      <path d="M29 5 V13 H37 Z" fill={B} />
      <g fill={B}>
        <rect x="14" y="16" width="14" height="2.4" rx="1.2" />
        <rect x="14" y="21" width="18" height="2.4" rx="1.2" />
        <rect x="14" y="26" width="11" height="2.4" rx="1.2" opacity="0.6" />
      </g>
      <polygon points="31,38 29,46 33,44 35,46 35,38" fill={B} stroke={D} strokeWidth="0.8" strokeLinejoin="round" />
      <polygon points="35,38 35,46 37,44 41,46 39,38" fill={B} stroke={D} strokeWidth="0.8" strokeLinejoin="round" />
      <circle cx="35" cy="35" r="6" fill={B} stroke={D} strokeWidth="0.8" />
      <path d="M35 31.5 L36 34 L38.5 35 L36 36 L35 38.5 L34 36 L31.5 35 L34 34 Z" fill={W} />
    </Svg>
  );
}

// Transmission.exe: amplop bersegel + sinyal
export function ContactIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="5" y="15" width="34" height="25" rx="2.5" fill={W} />
      <path d="M6 16.5 L22 29 L38 16.5" fill="none" stroke={B} strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="22" cy="29" r="4.6" fill={B} />
      <path d="M20 29 H24 M22 27 V31" stroke={W} strokeWidth="1.4" strokeLinecap="round" />
      <g fill="none" stroke={B} strokeWidth="2.4" strokeLinecap="round">
        <path d="M37 9 Q41 9 41 13" />
        <path d="M37 4 Q46 4 46 13" />
      </g>
      <circle cx="37.5" cy="12.5" r="1.8" fill={B} />
    </Svg>
  );
}

// Display.exe: monitor dengan pemandangan bulan
export function DisplayIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4" y="7" width="40" height="27" rx="2.5" fill={W} />
      <rect x="7.5" y="10.5" width="33" height="20" rx="1.2" fill={B} />
      <circle cx="32" cy="16.5" r="3.4" fill={W} />
      <path d="M7.5 30.5 L17 20 L24 27 L29 22.5 L40.5 30.5 Z" fill={D} opacity="0.55" />
      <rect x="21" y="34" width="6" height="5" fill={B} />
      <rect x="14" y="39" width="20" height="3" rx="1.5" fill={W} />
    </Svg>
  );
}

// Constellation.exe: lingkaran orbit + bintang yang disambung garis
export function ConstellationIcon({ className }: IconProps) {
  const dots: [number, number, number][] = [[24, 5.5, 3.4], [41.5, 20, 3], [35, 40, 3.4], [12, 39, 3], [6.5, 18, 2.6]];
  return (
    <Svg className={className}>
      <circle cx="24" cy="24" r="17" fill="none" stroke={B} strokeWidth="2" strokeDasharray="3 3" />
      <g stroke={W} strokeWidth="1.4" opacity="0.85">
        {dots.map(([x, y]) => (
          <line key={`${x}-${y}`} x1="24" y1="24" x2={x} y2={y} />
        ))}
      </g>
      <circle cx="24" cy="24" r="7" fill={W} />
      <path d="M24 19.5 L25.3 22.7 L28.5 24 L25.3 25.3 L24 28.5 L22.7 25.3 L19.5 24 L22.7 22.7 Z" fill={B} />
      {dots.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={B} stroke={W} strokeWidth="1.2" />
      ))}
    </Svg>
  );
}
