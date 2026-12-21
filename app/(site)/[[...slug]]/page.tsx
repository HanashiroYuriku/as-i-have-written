import type { Metadata } from 'next';
import { allPaths, parsePath, titleOf } from '@/lib/routes';

// satu route buat semua URL (daftarnya di lib/routes.ts), semuanya dibikin statis pas build.
// URL di luar daftar = 404
export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths.map((path) => ({ slug: path.split('/').filter(Boolean) }));
}

// judul pas halaman pertama dibuka. abis itu, pas pindah-pindah, judulnya diganti HomeShell
export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug = [] } = await params;
  return { title: titleOf(parsePath(slug.join('/'))) };
}

// tampilannya diurus HomeShell di layout, ngikut URL
export default function Page() {
  return null;
}
