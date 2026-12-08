// ornamen buku "As I've Written": bingkai dua halaman + pilar + awan.
// dipake Profile (tahap 4), rencananya dipake ulang Chronicles (tahap 5)

interface BookSpreadProps {
  left?: React.ReactNode;
  right?: React.ReactNode;
  // isi yang membentang di dua halaman (mis. Contents di Chronicles). kalo diisi, left/right diabaikan
  full?: React.ReactNode;
  // terracotta = pita polos (Profile), gold = pita emas bergerigi (Chronicles)
  trim?: 'terracotta' | 'gold';
}

// deretan gerigi kecil di pita emas, dibikin dari lingkaran yang diulang
const SCALLOP = 'absolute inset-x-8 h-3 bg-[radial-gradient(circle_at_50%_50%,#f6e7c1_38%,#a5844f_42%,transparent_46%)] bg-size-[14px_12px] bg-repeat-x pointer-events-none';

// buku kebuka: pita atas-bawah, ✦ di sudut, lipatan di tengah. di HP halamannya numpuk atas-bawah
export function BookSpread({ left, right, full, trim = 'terracotta' }: BookSpreadProps) {
  const isGold = trim === 'gold';

  return (
    <div className={`relative w-full md:h-full rounded-[14px] px-1.5 md:px-2 py-6 md:py-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${isGold ? 'bg-linear-to-b from-[#d8bb80] via-[#c7a467] to-[#b8955a]' : 'bg-[#b5583a]'}`}>
      {isGold && (
        <>
          <span className={`${SCALLOP} top-1.5 md:top-2`} aria-hidden />
          <span className={`${SCALLOP} bottom-1.5 md:bottom-2`} aria-hidden />
        </>
      )}

      {/* ✦ di keempat sudut pita */}
      {['top-1 left-3', 'top-1 right-3', 'bottom-1 left-3', 'bottom-1 right-3'].map((pos) => (
        <span key={pos} className={`absolute ${pos} text-[#f8f4e6] text-base md:text-lg leading-none select-none`} aria-hidden>✦</span>
      ))}

      <div className="relative md:h-full rounded-[10px] overflow-hidden bg-[#ece5d3] bg-[radial-gradient(rgba(139,107,74,0.12)_1px,transparent_1px)] bg-size-[18px_18px] flex flex-col md:flex-row shadow-[inset_0_0_40px_rgba(90,60,30,0.15)]">
        {/* lipatan tengah buku */}
        <div className="hidden md:block absolute left-1/2 inset-y-0 w-12 -translate-x-1/2 bg-linear-to-r from-transparent via-[#8b6b4a]/15 to-transparent pointer-events-none z-10" />
        {full !== undefined ? (
          <div className="relative flex-1 min-h-0">{full}</div>
        ) : (
          <>
            <div className="relative flex-1 min-h-0">{left}</div>
            <div className="relative flex-1 min-h-0 border-t md:border-t-0 border-[#d3c5af]">{right}</div>
          </>
        )}
      </div>
    </div>
  );
}

// siluet pilar Yunani (warna ikut text-*). balik arah pake -scale-x-100
export function BookPillar({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 300" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <g fill="currentColor">
        <rect x="0" y="0" width="60" height="10" />
        <rect x="6" y="10" width="48" height="8" />
        <rect x="10" y="18" width="40" height="252" />
        <rect x="4" y="270" width="52" height="10" />
        <rect x="0" y="280" width="60" height="20" />
      </g>
      {/* alur tiang */}
      <g stroke="#ece5d3" strokeOpacity="0.55" strokeWidth="2">
        <line x1="19" y1="24" x2="19" y2="264" />
        <line x1="27" y1="24" x2="27" y2="264" />
        <line x1="35" y1="24" x2="35" y2="264" />
        <line x1="43" y1="24" x2="43" y2="264" />
      </g>
    </svg>
  );
}

// awan flat dengan "ekor" panjang kayak di halaman buku game
export function BookCloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 60" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M20 50 Q18 32 42 32 Q46 12 74 16 Q92 2 116 14 Q140 8 150 30 Q178 28 182 50 Z M0 50 H200 V54 H0 Z"
      />
    </svg>
  );
}
