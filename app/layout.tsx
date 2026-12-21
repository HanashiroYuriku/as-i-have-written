import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, JetBrains_Mono, Noto_Sans, Space_Grotesk } from "next/font/google";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";
import "./globals.css";

// font di-host sendiri lewat next/font, dipake lewat CSS variable.
// yang di-preload cuma yang dipake loader (15c-3). "subsets" itu daftar yang di-preload aja, huruf lain tetep ada
// dan baru diunduh kalo kepake
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const notoSans = Noto_Sans({ subsets: ["latin", "cyrillic", "greek"], variable: "--font-noto-sans" });
// miring cuma dipake slide Hindi di loader
const notoSansItalic = Noto_Sans({ subsets: ["devanagari"], style: "italic", variable: "--font-noto-sans-italic" });
// serif klasik buat judul bernuansa buku cerita. gak dipake loader + sampul, jadi dimuat belakangan sama HomeShell
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  preload: false,
});
// font tulisan tangan buat tanda tangan (mis. di panel Colophon)
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-signature", preload: false });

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
      className={`h-full antialiased ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSans.variable} ${notoSansItalic.variable} ${cormorant.variable} ${greatVibes.variable}`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}