import { allPaths } from '@/lib/routes';

// satu route buat semua URL (daftarnya di lib/routes.ts), semuanya dibikin statis pas build.
// URL di luar daftar = 404
export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths.map((path) => ({ slug: path.split('/').filter(Boolean) }));
}

// tampilannya diurus HomeShell di layout, ngikut URL
export default function Page() {
  return null;
}
