// ornamen buku "As I've Written": bingkai dua halaman + pilar + awan.
// dipake Profile (tahap 4), rencananya dipake ulang Chronicles (tahap 5)

interface BookSpreadProps {
  left?: React.ReactNode;
  right?: React.ReactNode;
  // isi yang membentang di dua halaman (mis. Contents di Chronicles). kalo diisi, left/right diabaikan
  full?: React.ReactNode;
  // terracotta = pita polos (Profile), gold = pita emas bergerigi (Chronicles)
  trim?: 'terracotta' | 'gold';
  // leaves = pita bawah dibikin tebel + motif daun (ref: halaman Dedikasi). cuma buat trim terracotta, layar lebar
  band?: 'leaves';
  // triangles = latar halaman pola segitiga kecil, gantiin titik-titik (ref: halaman Mem)
  pattern?: 'triangles';
}

// motif daun di pita bawah: daun miring selang-seling + garis krem di atas-bawahnya, ubin 30x18
const LEAF_TILE = (() => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='30' height='18'>` +
    `<path d='M0 1.5H30M0 16.5H30' stroke='#f3e6d3' stroke-width='1.2'/>` +
    `<path d='M3 13Q8 3 19 4.5Q13 12 3 13Z' fill='#f3e6d3'/>` +
    `<path d='M18 13Q23 8 29 8.5Q26 12.5 18 13Z' fill='#f3e6d3' fill-opacity='0.55'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

// pola gulungan di pita emas (ref: lingkaran yang disambung ombak): satu ubin = lingkaran bertitik + separuh ombak
// di kanan + separuh di kiri, jadi kalo diulang ombaknya nyambung mulus antar ubin. digambar dua lapis (coklat tebel
// di bawah, krem tipis di atas) biar keliatan timbul kayak emas yang diukir
const SCROLL_TILE = (() => {
  const shape = (stroke: string, width: number) =>
    `<g fill='none' stroke='${stroke}' stroke-width='${width}' stroke-linecap='round'>` +
    `<circle cx='11' cy='7' r='4.1'/><path d='M15.4 7Q18.7 2.6 22 7M0 7Q3.3 11.4 6.6 7'/></g>`;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='22' height='14'>` +
    shape('#7a5a2e', 2.6) +
    shape('#f6e7c1', 1.3) +
    `<circle cx='11' cy='7' r='1.3' fill='#f6e7c1'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

// segitiga kecil ngadep bawah, selang-seling tiap baris, ubin 44x44
const TRIANGLE_TILE = (() => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'>` +
    `<path d='M8 9h7l-3.5 5zM30 31h7l-3.5 5z' fill='#8b6b4a' fill-opacity='0.16'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

const SCROLL_BAND = 'absolute inset-x-8 h-3.5 bg-size-[22px_14px] bg-repeat-x pointer-events-none';

// tutup sudut emas di sampul (bentuk L + kipas sinar + manik), digambar buat sudut kiri atas, sudut lain dibalik.
// segaya sama tutup sudut di buku hub, bukan jiplakan ornamen game
function CoverCorner({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`absolute w-12 h-12 md:w-16 md:h-16 pointer-events-none ${className}`} aria-hidden>
      <defs>
        <linearGradient id="cover-corner-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e2ad" />
          <stop offset="0.5" stopColor="#d4ae6a" />
          <stop offset="1" stopColor="#9c7840" />
        </linearGradient>
      </defs>
      <path d="M2 2H62Q58 9 50 10H18Q10 10 10 18V50Q9 58 2 62Z" fill="url(#cover-corner-gold)" stroke="#7a5a2e" strokeWidth="1" />
      <path d="M10 44A34 34 0 0 1 44 10" fill="none" stroke="#f7e2ad" strokeWidth="1.2" strokeOpacity="0.85" />
      <g stroke="#7a5a2e" strokeWidth="1" strokeLinecap="round">
        <path d="M6 6 21 14M6 6 14 21M6 6 18 18" />
      </g>
      <circle cx="6" cy="6" r="3.2" fill="#fff4d6" stroke="#7a5a2e" strokeWidth="1" />
    </svg>
  );
}

// buku kebuka: pita atas-bawah, ✦ di sudut, lipatan di tengah, duduk di atas sampul biru berbingkai sudut emas
// (ref: sampul keliatan di pinggir buku, kayak buku tebel yang dibuka). di HP halamannya numpuk atas-bawah
export function BookSpread({ left, right, full, trim = 'terracotta', band, pattern }: BookSpreadProps) {
  const isGold = trim === 'gold';
  const hasLeaves = band === 'leaves' && !isGold;

  // kertas dipasang per lembar (bukan sekali di wadah halaman), biar tiap lembar bisa dibalik sendiri di mode buku (13b).
  // bayangan dalem per lembar sekalian bikin pinggir deket lipatan agak gelap, kayak kertas yang melengkung ke jilidan
  const paper = `bg-[#ece5d3] ${pattern ? 'bg-size-[44px_44px]' : 'bg-[radial-gradient(rgba(139,107,74,0.12)_1px,transparent_1px)] bg-size-[18px_18px]'} shadow-[inset_0_0_40px_rgba(90,60,30,0.15)]`;
  const paperStyle = pattern ? { backgroundImage: TRIANGLE_TILE } : undefined;

  return (
    <div className="relative w-full md:h-full">
      {/* sampul: nongol dikit di sekeliling buku, ngisi padding app (makanya inset-nya ngikut padding terkecil).
          data-book-cover / data-book-trim / data-pages / data-page / data-leaf = pegangan CSS animasi balik halaman (globals.css) */}
      <div
        data-book-cover
        className="absolute -inset-2 md:-inset-x-5 md:-inset-y-4 md:short:-inset-x-3 md:short:-inset-y-2.5 rounded-[18px] md:rounded-[22px] bg-linear-to-br from-[#33468f] via-[#202c63] to-[#141b42] shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(228,197,141,0.45),inset_0_0_0_4px_rgba(20,27,66,0.9),inset_0_0_0_5px_rgba(228,197,141,0.25)]"
        aria-hidden
      >
        <CoverCorner className="-top-1 -left-1" />
        <CoverCorner className="-top-1 -right-1 -scale-x-100" />
        <CoverCorner className="-bottom-1 -left-1 -scale-y-100" />
        <CoverCorner className="-bottom-1 -right-1 -scale-100" />
      </div>

      <div className={`relative w-full md:h-full px-1.5 md:px-2 py-6 md:py-7 ${hasLeaves ? 'md:pb-16 md:short:pb-12' : ''}`}>
        {/* tumpukan kertas di pinggir luar kiri-kanan (layar lebar): garis krem tipis berlapis kayak tebel buku.
            tebelnya dari --stack-l / --stack-r: di mode buku ngikut posisi baca, di meja sama rata */}
        <span aria-hidden className="hidden md:block absolute right-full top-3 bottom-3 w-[var(--stack-l,6px)] rounded-l-[3px] bg-[repeating-linear-gradient(90deg,#f4ecd9_0_2px,#c9b48f_2px_3px)] shadow-[-2px_2px_4px_rgba(0,0,0,0.35)]" />
        <span aria-hidden className="hidden md:block absolute left-full top-3 bottom-3 w-[var(--stack-r,6px)] rounded-r-[3px] bg-[repeating-linear-gradient(270deg,#f4ecd9_0_2px,#c9b48f_2px_3px)] shadow-[2px_2px_4px_rgba(0,0,0,0.35)]" />

        {/* pita (terakota / emas) dipisah jadi lapisan sendiri di belakang halaman: pas balik halaman, pita bagian lama
            memudar di atas pita bagian baru, jadi warnanya ganti pelan-pelan, bukan kebelah di jilidan */}
        <div
          data-book-trim
          data-leaves={hasLeaves || undefined}
          aria-hidden
          className={`absolute inset-0 rounded-[14px] shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${isGold ? 'bg-linear-to-b from-[#d8bb80] via-[#c7a467] to-[#b8955a]' : 'bg-[#b5583a]'}`}
        >
          {/* pita daun: nempel pas di bawah halaman, sisa pita di bawahnya terakota polos */}
          {hasLeaves && (
            <span
              className="hidden md:block absolute inset-x-1.5 md:inset-x-2 bottom-[calc(4rem-1.375rem)] md:short:bottom-[calc(3rem-1.375rem)] h-4.5 bg-size-[30px_18px] bg-repeat-x pointer-events-none"
              style={{ backgroundImage: LEAF_TILE }}
            />
          )}
          {isGold && (
            <>
              <span className={`${SCROLL_BAND} top-1.25 md:top-1.75`} style={{ backgroundImage: SCROLL_TILE }} />
              <span className={`${SCROLL_BAND} bottom-1.25 md:bottom-1.75`} style={{ backgroundImage: SCROLL_TILE }} />
            </>
          )}

          {/* ✦ di keempat sudut pita */}
          {['top-1 left-3', 'top-1 right-3', 'bottom-1 left-3', 'bottom-1 right-3'].map((pos) => (
            <span key={pos} className={`absolute ${pos} text-[#f8f4e6] text-base md:text-lg leading-none select-none`}>✦</span>
          ))}
        </div>

        <div data-pages className="relative md:h-full rounded-[10px] overflow-hidden flex flex-col md:flex-row">
          {/* lipatan tengah buku: cekungan gelap + garis jilidan + dua kilap tipis di lengkungan kertas */}
          <div data-gutter aria-hidden className="hidden md:block absolute left-1/2 inset-y-0 w-16 -translate-x-1/2 bg-linear-to-r from-transparent via-[#5c4128]/22 to-transparent pointer-events-none z-10">
            <span className="absolute left-1/2 inset-y-0 w-px -translate-x-1/2 bg-[#5c4128]/45" />
            <span className="absolute left-[calc(50%-9px)] inset-y-0 w-0.5 bg-[#fff8e6]/35 blur-[1px]" />
            <span className="absolute left-[calc(50%+8px)] inset-y-0 w-0.5 bg-[#fff8e6]/35 blur-[1px]" />
          </div>
          {/* lembar kosong tambahan pas lompat lewat medali (mode buku, 13c): numpuk di bawah lembar yang dibalik,
              ikut keangkat satu-satu, cuma nongol selama dibalik. urutannya kebalik (3, 2, 1) biar lembar 1 yang paling atas */}
          {[3, 2, 1].map((n) => (
            <span key={n} data-extra-leaf={n} aria-hidden className={`hidden absolute inset-y-0 w-1/2 ${paper}`} style={paperStyle} />
          ))}
          {full !== undefined ? (
            <>
              <div data-page="full" className={`relative flex-1 min-h-0 rounded-[10px] ${paper}`} style={paperStyle}>{full}</div>
              {/* lembar kosong buat animasi balik halaman isi yang membentang dua halaman (cuma nongol pas lagi dibalik) */}
              <span data-leaf aria-hidden className={`hidden absolute inset-y-0 w-1/2 z-20 ${paper}`} style={paperStyle} />
            </>
          ) : (
            <>
              <div data-page="left" className={`relative flex-1 min-h-0 rounded-t-[10px] md:rounded-tr-none md:rounded-l-[10px] ${paper}`} style={paperStyle}>{left}</div>
              <div data-page="right" className={`relative flex-1 min-h-0 border-t md:border-t-0 border-[#d3c5af] rounded-b-[10px] md:rounded-bl-none md:rounded-r-[10px] ${paper}`} style={paperStyle}>{right}</div>
            </>
          )}
        </div>
      </div>
    </div>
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
