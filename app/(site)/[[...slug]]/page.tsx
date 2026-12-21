import type { Metadata } from 'next';
import BeforeShell from '@/components/BeforeShell';
import PageText from '@/components/PageText';
import { allPaths, parsePath, titleOf } from '@/lib/routes';

type Props = { params: Promise<{ slug?: string[] }> };

// satu route buat semua URL (daftarnya di lib/routes.ts), semuanya dibikin statis pas build.
// URL di luar daftar = 404
export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths.map((path) => ({ slug: path.split('/').filter(Boolean) }));
}

const routeOf = async (params: Props['params']) => parsePath(((await params).slug ?? []).join('/'));

// judul pas halaman pertama dibuka. abis itu, pas pindah-pindah, judulnya diganti HomeShell
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: titleOf(await routeOf(params)) };
}

// tampilannya diurus HomeShell di layout, ngikut URL. di sini cuma versi teksnya
export default async function Page({ params }: Props) {
  return (
    <BeforeShell>
      <PageText route={await routeOf(params)} />
    </BeforeShell>
  );
}
