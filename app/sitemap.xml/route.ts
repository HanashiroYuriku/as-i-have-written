import { sitemapUrls } from '@/lib/seo';

// sengaja route handler biasa, bukan app/sitemap.ts. alasannya sama kayak app/og/route.tsx:
// loader metadata Next versi webpack (npm run dev) patah gara-gara tanda kutip di nama folder "As I've Written"
export const dynamic = 'force-static';

export function GET() {
  const urls = sitemapUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
