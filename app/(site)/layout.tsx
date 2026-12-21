import HomeShell from '@/components/HomeShell';

// shell-nya dipasang di layout, bukan di page: layout gak dipasang ulang pas URL-nya ganti,
// jadi musik + posisi buku aman walaupun Back ditekan abis refresh
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HomeShell />
      {children}
    </>
  );
}
