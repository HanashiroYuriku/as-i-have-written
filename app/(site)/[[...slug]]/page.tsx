import type { Metadata } from 'next';
import BeforeShell from '@/components/BeforeShell';
import PageText from '@/components/PageText';
import { allPaths, parsePath } from '@/lib/routes';
import { metadataOf, personJsonLd } from '@/lib/seo';

type Props = { params: Promise<{ slug?: string[] }> };

// satu route buat semua URL (daftarnya di lib/routes.ts), semuanya dibikin statis pas build.
// URL di luar daftar = 404
export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths.map((path) => ({ slug: path.split('/').filter(Boolean) }));
}

const routeOf = async (params: Props['params']) => parsePath(((await params).slug ?? []).join('/'));

// judul, deskripsi, + preview link pas halaman pertama dibuka. abis itu, pas pindah-pindah, judulnya diganti HomeShell
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadataOf(await routeOf(params));
}

// tampilannya diurus HomeShell di layout, ngikut URL. di sini cuma versi teksnya
export default async function Page({ params }: Props) {
  const route = await routeOf(params);
  const isAboutPerson = route.screen === 'hub' || (route.screen === 'os' && route.app === 'profile');

  return (
    <>
      {/* "<" di-escape biar isinya gak bisa nutup tag script */}
      {isAboutPerson && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }} />
      )}
      <BeforeShell>
        <PageText route={route} />
      </BeforeShell>
    </>
  );
}
