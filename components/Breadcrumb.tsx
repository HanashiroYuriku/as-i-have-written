// breadcrumb kiri atas (hub, meja, mode buku): emblem emas + dua baris teks.
// ref: logo emas kecil + "Seperti yang Kutulis" emas di atas, nama layar putih di bawah.
// font tetep mono (aturan mode OS, keputusan pemilik), cuma ukurannya digedein biar senada sama referensi

// emblem: simpul ∞ + bintang kecil melayang di atas buku kebuka. digambar sendiri,
// nyambung sama pita ∞ di peta Constellation + buku kebuka di favicon
export function AuthorEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M16 3v3.4M14.3 4.7h3.4" />
      <path d="M16 12.5c-2.4-3.4-7.8-3.4-7.8 0s5.4 3.4 7.8 0 7.8-3.4 7.8 0-5.4 3.4-7.8 0Z" strokeWidth="1.7" />
      <path d="M16 20.6c-2.8-1.6-6.4-1.8-10-.6v7.6c3.6-1.2 7.2-1 10 .6 2.8-1.6 6.4-1.8 10-.6V20c-3.6-1.2-7.2-1-10 .6Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M16 20.6v7.6" />
    </svg>
  );
}

interface CrumbProps {
  // baris bawah (nama layar / app). kosong = cuma satu baris "As I've Written" (hub)
  title?: string;
  // di HP judul panjang boleh dua baris (meja); di mode buku cukup dipotong
  wrap?: boolean;
}

// isi breadcrumb aja, pembungkusnya (button / div) diatur yang make
export function CrumbContent({ title, wrap = false }: CrumbProps) {
  return (
    <>
      <AuthorEmblem className="w-8 h-8 md:w-9 md:h-9 phone-land:w-7 phone-land:h-7 shrink-0 text-[#e4c58d] drop-shadow-[0_0_6px_rgba(228,197,141,0.45)] transition group-hover:drop-shadow-[0_0_10px_rgba(228,197,141,0.9)]" />
      {title === undefined ? (
        <span className="font-mono text-sm md:text-lg font-medium text-white">As I&apos;ve Written</span>
      ) : (
        <span className="block leading-tight min-w-0">
          {/* HP miring: bar atasnya dirampingin, jadi baris kecil ini diumpetin, cukup judulnya (11c-2) */}
          <span className="block phone-land:hidden font-mono text-[11px] md:text-[13px] tracking-wide text-[#e4c58d]">As I&apos;ve Written</span>
          <span className={`block font-mono text-[13px] sm:text-sm md:text-lg font-medium text-white ${wrap ? 'text-balance md:truncate' : 'truncate'}`}>
            {title}
          </span>
        </span>
      )}
    </>
  );
}
