import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// gambar preview pas link web dibagiin (WhatsApp, Discord, LinkedIn, dll.), dibikin sekali pas build.
// sengaja pake route handler biasa, bukan file opengraph-image.tsx: loader metadata Next versi webpack
// (dipake `npm run dev`) gak nge-escape path, jadi patah gara-gara tanda kutip di nama folder "As I've Written".
// didaftarin ke <head> lewat metadata.openGraph di app/layout.tsx
export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

const GOLD = '#e4c58d';
const CREAM = '#f3ead6';

// garis emas tipis yang pudar ke ujung, dipake di kiri-kanan bintang
const line = (dir: 'left' | 'right') => (
  <div style={{ width: 170, height: 2, background: `linear-gradient(to ${dir}, ${GOLD}, rgba(228,197,141,0))` }} />
);

export async function GET() {
  // ImageResponse gak bisa pake woff2 dari next/font, jadi Cormorant TTF-nya dibaca langsung dari assets/fonts
  const [semiBold, italic] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/CormorantGaramond-SemiBold.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/CormorantGaramond-Italic.ttf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          // navy sama kayak latar di luar bingkai monitor
          background: 'linear-gradient(#060918 0%, #0c1330 55%, #2c3a68 100%)',
          fontFamily: 'Cormorant',
          position: 'relative',
        }}
      >
        {/* bingkai tipis di dalam, kayak bingkai monitor */}
        <div style={{ position: 'absolute', top: 28, left: 28, right: 28, bottom: 28, border: '1px solid rgba(219,230,255,0.25)', display: 'flex' }} />

        <div style={{ fontSize: 30, letterSpacing: 10, color: GOLD, textTransform: 'uppercase', fontWeight: 600 }}>Dionisius Geovanni Caesario</div>

        <div style={{ marginTop: 18, fontSize: 112, fontWeight: 600, color: CREAM, letterSpacing: 2 }}>As I&rsquo;ve Written</div>

        {/* ornamen: garis - bintang - garis */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 22 }}>
          {line('left')}
          {/* bintang 4 sudut digambar pake svg, soalnya glyph ✦ gak ada di Cormorant */}
          <svg width="34" height="34" viewBox="0 0 24 24">
            <path d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" fill={GOLD} />
          </svg>
          {line('right')}
        </div>

        <div style={{ marginTop: 26, fontSize: 40, fontStyle: 'italic', color: 'rgba(243,234,214,0.85)' }}>
          A Story About Tomorrow, Dedicated to You
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Cormorant', data: semiBold, style: 'normal', weight: 600 },
        { name: 'Cormorant', data: italic, style: 'italic', weight: 400 },
      ],
    },
  );
}
