import type { Metadata } from 'next';
import Link from 'next/link';
import { Backdrop } from '@/components/HubCover';
import { DESK, HUB, pathOf } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Page not found | Dionisius Geovanni Caesario',
};

// tepi kiri kertas yang kesobek dari jilidan: jarak masuknya (px) dari atas ke bawah.
// angkanya ditulis tangan (bukan acak) biar bentuknya sama terus
const TEAR = [9, 3, 12, 6, 15, 8, 2, 11, 5, 17, 10, 4, 13, 7, 1, 10, 16, 6, 12, 3, 9, 14, 5, 11, 2, 8, 15, 7, 12, 4, 10];
const TORN_EDGE = `polygon(100% 0, 100% 100%, ${TEAR.map((x, i) => `${x}px ${(100 - (i / (TEAR.length - 1)) * 100).toFixed(2)}%`).join(', ')})`;

const BUTTON =
  'inline-flex items-center justify-center min-h-11 px-6 rounded-full text-sm md:text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5583a]';

// 404 (15b-3): halaman yang gak pernah ditulis. sengaja di luar HomeShell, jadi gak lewat loader
export default function NotFound() {
  return (
    <main className="relative w-full h-dvh overflow-hidden bg-[#060918] [--horizon:64%]">
      <Backdrop />
      <div className="absolute inset-0 bg-[#050816]/45" aria-hidden />

      {/* min-h-full + overflow: di layar pendek (HP miring) kertasnya tetep bisa di-scroll sampe tombol */}
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center px-5 py-8 phone-land:py-4">
          {/* bayangannya di pembungkus, soalnya clip-path ikut motong bayangan elemennya sendiri */}
          <div className="w-full max-w-xl -rotate-[1.2deg] drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]">
            <div
              className="relative bg-[#ece5d3] bg-[radial-gradient(rgba(139,107,74,0.12)_1px,transparent_1px)] bg-size-[18px_18px] pl-10 pr-7 py-10 md:pl-16 md:pr-12 md:py-14 phone-land:py-6 text-center text-[#4a3b32]"
              style={{ clipPath: TORN_EDGE }}
            >
              {/* sisi jilidan lebih gelap, kayak bekas lipatan buku */}
              <div className="absolute inset-y-0 left-0 w-16 bg-linear-to-r from-[#8b6b4a]/35 to-transparent" aria-hidden />

              <p className="relative text-xs uppercase tracking-[0.3em] font-bold text-[#b5583a]">404</p>
              <h1 className="relative mt-3 font-(family-name:--font-cormorant) text-[2rem] md:text-5xl phone-land:text-3xl font-semibold leading-tight text-balance text-[#3d2e25]">
                This page was never written
              </h1>
              <div className="relative my-4 phone-land:my-2 flex items-center justify-center gap-2 text-[#b5583a]" aria-hidden>
                <span className="h-px w-14 bg-[#b5583a]/70" />
                <span className="text-xs">✦</span>
                <span className="h-px w-14 bg-[#b5583a]/70" />
              </div>
              <p className="relative text-sm md:text-base italic text-[#5c4b3f]">The page you&apos;re looking for isn&apos;t in this book.</p>

              {/* baris yang belum ditulis: garis kosong, sama goresan tinta yang berhenti di ujung pena */}
              <svg viewBox="0 -14 400 110" className="relative block w-full mt-3 mb-6 phone-land:hidden" fill="none" strokeLinecap="round" aria-hidden>
                <path d="M4 40H396M4 66H396M4 92H396" stroke="#c2a878" strokeOpacity="0.55" />
                <path d="M10 36c7-13 13-13 11-3s6 6 11-3 9-6 7 1 7 5 12-2 10-7 9 0 8 5 14-2 12-7 11 0 9 4 16-1 13-6 13 0 10 3 18-1" stroke="#4a3b32" strokeWidth="1.8" strokeLinejoin="round" />
                {/* pena bulu, ujungnya pas di akhir goresan */}
                <g strokeLinejoin="round" transform="translate(-9 -5)">
                  <path d="M150 21C158 8 174 0 196-4C194 10 182 20 160 24Z" fill="#b5583a" fillOpacity="0.85" />
                  <path d="M141 31C152 18 168 8 196-4" stroke="#7a3a22" strokeWidth="1.6" />
                </g>
              </svg>

              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 phone-land:mt-4">
                <Link href={pathOf(HUB)} className={`${BUTTON} bg-[#b5583a] text-[#fff4e8] hover:bg-[#9c4a30]`}>
                  Back to the cover
                </Link>
                <Link href={pathOf(DESK)} className={`${BUTTON} border border-[#8b6b4a]/60 text-[#4a3b32] hover:bg-[#c2a878]/25`}>
                  Open The Author&apos;s Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
