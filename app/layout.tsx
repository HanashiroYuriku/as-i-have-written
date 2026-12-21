import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, JetBrains_Mono, Noto_Sans, Space_Grotesk } from "next/font/google";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";
import "./globals.css";

// font di-host sendiri lewat next/font, dipake lewat CSS variable (sekarang baru dipake loader)
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const notoSans = Noto_Sans({
  subsets: ["latin", "cyrillic", "greek", "devanagari"],
  style: ["normal", "italic"],
  variable: "--font-noto-sans",
});
// serif klasik buat judul bernuansa buku cerita (mis. "Days With You" di Mem.exe)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
// font tulisan tangan buat tanda tangan (mis. di panel Colophon)
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-signature" });

// judul, deskripsi, + preview link tiap halaman ada di lib/seo.ts. di sini cuma yang berlaku buat semua (termasuk 404)
export const metadata: Metadata = {
  // dipake buat bikin URL absolut (canonical + gambar preview /og)
  metadataBase: new URL(SITE_URL),
  description: SITE_DESCRIPTION,
  // biar di X/Twitter gambarnya tampil gede
  twitter: { card: 'summary_large_image', images: ['/og'] },
};

// viewportFit cover: halaman boleh ngisi sampe ke balik poni / home bar HP,
// jarak amannya diatur sendiri pake env(safe-area-inset-*) di bar atas/bawah (11c-2)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#050816',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSans.variable} ${cormorant.variable} ${greatVibes.variable}`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}