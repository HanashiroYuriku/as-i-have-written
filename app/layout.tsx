import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

// font di-host sendiri lewat next/font, dipake lewat CSS variable (sekarang baru dipake loader)
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const notoSans = Noto_Sans({
  subsets: ["latin", "cyrillic", "greek", "devanagari"],
  style: ["normal", "italic"],
  variable: "--font-noto-sans",
});

export const metadata: Metadata = {
  title: "As I've Written | Hanashiro Yuriku",
  description: "Dionisius Geovanni Caesario's personal profile website, showcasing projects, skills, and contact information in a unique terminal-inspired design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSans.variable}`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}